import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as h,P as m,T as u}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{F as D}from"./vendor-monaco-BTXDUMke.js";import{B as W,L as H,aa as J,ab as B,P as F,R as U,M as V,a as q,C as z,D as G}from"./vendor-icons-DglONwLN.js";const x=({initialCode:s="",title:t=null})=>{const n=a=>(a||"").replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\"),[r,i]=o.useState(n(s)),[b,d]=o.useState(""),[v,g]=o.useState([]),[w,j]=o.useState(240),[f,C]=o.useState(!1),[S,E]=o.useState(!0),[T]=o.useState(14),[N]=o.useState("vs-dark"),[k]=o.useState(!0),A=o.useRef(null);o.useEffect(()=>{i(n(s))},[s]);const M=a=>{A.current=a,a.onDidContentSizeChange(()=>{const l=Math.max(a.getContentHeight(),180);j(l),a.layout()})},I=()=>{d(""),g([]);const a=[],l=console.log,p=console.error,y=c=>typeof c=="object"?JSON.stringify(c,null,2):String(c);console.log=(...c)=>{a.push({type:"log",message:c.map(y).join(" ")}),l(...c)},console.error=(...c)=>{a.push({type:"error",message:c.map(y).join(" ")}),p(...c)};try{new Function(r)(),g(a)}catch(c){d(c.message)}console.log=l,console.error=p},O=()=>{try{new Function(r),d("No syntax errors ✔️")}catch(a){d(a.message)}},R=()=>{try{const a=window.prettier,l=window.prettierPlugins?.babel;if(!a||!l){d("Prettier not loaded");return}const p=a.format(r,{parser:"babel",plugins:[l]});i(p),d("")}catch(a){d("Format Error: "+a.message)}},P=()=>{i(n(s)),d(""),g([])},L=()=>{const a=new Blob([r],{type:"text/plain"}),l=URL.createObjectURL(a),p=document.createElement("a");p.href=l,p.download="snippet.js",p.click(),URL.revokeObjectURL(l)};return e.jsxs("div",{className:`border border-slate-700 rounded-xl bg-slate-900 ${f?"fixed inset-0 z-[9999] p-4":""}`,children:[e.jsxs("div",{className:"flex justify-between items-center bg-slate-800 px-3 py-2 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2 text-slate-300",children:[e.jsx(W,{size:14}),t&&e.jsx("span",{className:"font-semibold",children:t})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsxs("button",{onClick:()=>E(!S),className:"px-2 py-1 bg-indigo-600 rounded text-white flex items-center gap-1",children:[e.jsx(H,{size:14})," Lines"]}),e.jsxs("button",{onClick:R,className:"px-2 py-1 bg-sky-600 rounded text-white flex items-center gap-1",children:[e.jsx(J,{size:14})," Format"]}),e.jsxs("button",{onClick:O,className:"px-2 py-1 bg-amber-600 rounded text-white flex items-center gap-1",children:[e.jsx(B,{size:14})," Lint"]}),e.jsxs("button",{onClick:I,className:"px-2 py-1 bg-emerald-600 rounded text-white flex items-center gap-1",children:[e.jsx(F,{size:14})," Run"]}),e.jsxs("button",{onClick:P,className:"px-2 py-1 bg-gray-600 rounded text-white flex items-center gap-1",children:[e.jsx(U,{size:14})," Reset"]}),e.jsxs("button",{onClick:()=>C(!f),className:"px-2 py-1 bg-purple-600 rounded text-white flex items-center gap-1",children:[f?e.jsx(V,{size:14}):e.jsx(q,{size:14}),"Full"]}),e.jsxs("button",{onClick:()=>navigator.clipboard.writeText(r),className:"px-2 py-1 bg-slate-600 rounded text-white flex items-center gap-1",children:[e.jsx(z,{size:14})," Copy"]}),e.jsxs("button",{onClick:L,className:"px-2 py-1 bg-teal-600 rounded text-white flex items-center gap-1",children:[e.jsx(G,{size:14})," Save"]})]})]}),e.jsx(D,{language:"javascript",value:r,onChange:(a="")=>i(a),height:w,theme:N,onMount:M,options:{fontSize:T,minimap:{enabled:!1},lineNumbers:S?"on":"off",scrollBeyondLastLine:!1,padding:{top:18,bottom:18}}}),b&&e.jsxs("div",{className:"bg-red-900/40 border-t border-red-700 px-3 py-2 text-red-300 text-xs",children:["⚠ ",b]}),k&&e.jsxs("div",{className:"bg-black border-t border-slate-700 px-3 py-2 h-40 overflow-auto text-xs",children:[e.jsx("p",{className:"text-slate-400 mb-1",children:"Console Output:"}),v.length===0&&e.jsx("p",{className:"text-slate-600",children:"No output yet."}),v.map((a,l)=>e.jsx("pre",{className:`whitespace-pre-wrap ${a.type==="error"?"text-red-400":"text-green-300"}`,children:a.message},l))]})]})},_=[{question:"What is JavaScript and who invented it?",shortAnswer:"JavaScript is a high-level, single-threaded, multi-paradigm programming language created by Brendan Eich in 1995.",explanation:"Brendan Eich developed JavaScript in May 1995 at Netscape. It was standardized as ECMAScript (ECMA-262) in 1997 and has evolved into the universal programming language for the web, servers, and cross-platform desktop/mobile applications.",hint:"Think: 1995 Netscape, Mocha → LiveScript → JavaScript.",level:"basic",codeExample:"console.log('JavaScript Engine:', typeof globalThis !== 'undefined');"},{question:"Where can JavaScript execute today?",shortAnswer:"In web browsers (Chrome, Safari, Firefox), server runtimes (Node.js, Deno, Bun), and mobile/desktop frameworks (React Native, Electron).",explanation:"JavaScript runtimes exist across all major platforms. In browsers, engines like V8 and SpiderMonkey execute scripts. On servers and CLI tools, Node.js, Deno, and Bun provide OS and file system access.",hint:"Browser engines, server runtimes, desktop/mobile frameworks.",level:"basic",codeExample:`const isBrowser = typeof window !== 'undefined';
console.log(isBrowser ? 'Running in Browser' : 'Running on Server');`},{question:"What is the relationship between JavaScript and ECMAScript?",shortAnswer:"ECMAScript is the official specification; JavaScript is the most popular dialect and implementation of that standard.",explanation:"ECMAScript (ECMA-262 standard maintained by the TC39 committee) defines the language syntax, semantics, and built-in objects. JavaScript, ActionScript, and JScript are implementations of ECMAScript.",hint:"ECMAScript = the rulebook specification; JavaScript = the actual running engine implementation.",level:"basic",codeExample:"// ES6+ syntax compliant with ECMA-262\nconst greet = (name = 'Swadeep') => `Hello, ${name}!`;"},{question:"What is the V8 engine and how does its JIT pipeline work?",shortAnswer:"V8 is Google's open-source C++ JavaScript engine combining the Ignition bytecode interpreter and TurboFan optimizing JIT compiler.",explanation:"V8 parses JS code into an AST, interprets it into Ignition bytecode for fast startup, collects runtime type feedback via Inline Caches, and optimizes hot functions into machine code with TurboFan.",hint:"V8 = Parser → Ignition Interpreter → TurboFan JIT Optimizer.",level:"intermediate",codeExample:`function add(a, b) { return a + b; }
// TurboFan optimizes this monomorphic call site
add(10, 20);`},{question:"How does the Call Stack differ from the Memory Heap in JavaScript?",shortAnswer:"The Call Stack handles execution context frames and primitive values (LIFO); the Memory Heap dynamically allocates objects and closures.",explanation:"Primitive data types (number, string, boolean, etc.) are stored directly in stack frames. Reference types (objects, arrays, functions) are stored in the heap, and the stack stores pointer addresses referencing the heap.",hint:"Stack = fast, linear execution frames; Heap = dynamic, garbage-collected object store.",level:"intermediate",codeExample:`let num = 42; // Stack
const user = { name: 'Tuhina' }; // Heap object, stack holds memory address pointer`},{question:"Why is JavaScript single-threaded, and how does it prevent UI freezing?",shortAnswer:"JS has one call stack, but handles asynchronous non-blocking I/O using the browser/Node event loop and worker threads.",explanation:"JavaScript executes one statement at a time on its main thread. Asynchronous tasks (timers, fetch requests, UI events) are delegated to browser Web APIs or Libuv thread pools, returning callbacks to the event loop task queues.",hint:"Single call stack + Event loop delegation to background worker threads.",level:"intermediate",codeExample:`console.log('Start');
setTimeout(() => console.log('Async Callback'), 100);
console.log('End');`},{question:"What is 'globalThis' and why was it introduced in ES2020?",shortAnswer:"'globalThis' provides a unified, cross-platform reference to the global object across all JavaScript runtimes.",explanation:"Prior to ES2020, developers had to check 'window' for browsers, 'self' for Web Workers, and 'global' for Node.js. 'globalThis' standardizes global context access in any environment.",hint:"Universal global variable name standard in ES2020.",level:"intermediate",codeExample:`globalThis.__APP_VERSION__ = '2.5.0';
console.log(globalThis.__APP_VERSION__);`},{question:"What happens when you access 'window' inside a Node.js script?",shortAnswer:"A ReferenceError: window is not defined exception is thrown.",explanation:"Node.js does not have a browser window or DOM tree. Its top-level global object is 'global'. Attempting to reference 'window' without declaration throws an uncaught ReferenceError.",hint:"Node has 'global', not 'window'.",level:"intermediate",codeExample:`try {
  console.log(window);
} catch (err) {
  console.log('Caught expected error:', err.name); // ReferenceError
}`},{question:"What is the difference between a Microtask and a Macrotask in the Event Loop?",shortAnswer:"Microtasks (Promises, queueMicrotask) execute immediately after the current script and before the next Macrotask (setTimeout).",explanation:"At the end of each task execution, the JavaScript engine drains the entire Microtask Queue before yielding to rendering or picking the next task from the Macrotask (Task) Queue.",hint:"Microtasks (Promises) always run BEFORE Macrotasks (Timers).",level:"advanced",codeExample:`setTimeout(() => console.log('Macrotask'), 0);
Promise.resolve().then(() => console.log('Microtask'));
// Logs 'Microtask' first, then 'Macrotask'`},{question:"How does V8's Inline Caching (IC) optimize property lookups?",shortAnswer:"IC caches the memory offset of object properties based on their hidden classes (Shapes/Maps).",explanation:"When an object property is repeatedly accessed at the same call site with the same shape, V8 caches the memory offset in machine code, bypassing dictionary lookups for near-instant C++ speed.",hint:"Monomorphic shapes allow direct memory offset reads.",level:"advanced",codeExample:`function getAge(user) { return user.age; }
// Monomorphic: same shape { age, name }
getAge({ age: 21, name: 'Abhronila' });`},{question:"What is JIT Deoptimization (Deopt) in V8 TurboFan?",shortAnswer:"When runtime types violate TurboFan's optimized assumptions, V8 bails out and falls back to Ignition bytecode.",explanation:"If TurboFan compiled a function assuming arguments are always 31-bit small integers (SMI), passing a floating point or string forces V8 to deoptimize and re-evaluate via Ignition.",hint:"Polymorphism or type shape switching causes deoptimization.",level:"advanced",codeExample:`function compute(x) { return x * 2; }
compute(10); // TurboFan optimizes for Integer
compute('text'); // Forces Deoptimization bailout!`},{question:"What is the difference between Node.js, Deno, and Bun?",shortAnswer:"Node is the classic V8/Libuv runtime; Deno is secure-by-default with native TS; Bun is built in Zig on JavaScriptCore for ultra-fast startup.",explanation:"Node.js (created 2009 by Ryan Dahl) uses CommonJS/ESM and V8. Deno (2018 by Ryan Dahl) uses Rust/Tokio and V8 with strict permissions. Bun (2022 by Jarred Sumner) uses WebKit's JavaScriptCore for blazing performance.",hint:"Node (V8+C++), Deno (V8+Rust), Bun (JSC+Zig).",level:"advanced",codeExample:"console.log(typeof Bun !== 'undefined' ? 'Bun' : typeof Deno !== 'undefined' ? 'Deno' : 'Node/Browser');"},{question:"What is Garbage Collection in JavaScript and how does Mark-and-Sweep work?",shortAnswer:"The engine automatically frees memory by marking reachable root objects and sweeping away unreachable objects.",explanation:"The V8 Garbage Collector starts from roots (global window, current stack frames) and traverses all references. Objects not reachable from any root are swept and reclaimed into free memory lists.",hint:"Roots → Reachable Graph → Mark & Sweep unreachable memory.",level:"advanced",codeExample:`let obj = { data: 'temp' };
obj = null; // Original heap object is now unreachable and eligible for GC`},{question:"How do primitive values behave regarding mutability in JavaScript?",shortAnswer:"All primitive values in JavaScript are immutable; variables holding primitives are reassigned, not mutated in-place.",explanation:"Strings, numbers, booleans, symbols, and bigints cannot have their underlying bytes mutated in place. Methods like str.toUpperCase() return a new string rather than changing the original.",hint:"Primitives cannot be mutated; only re-assigned.",level:"basic",codeExample:`let str = 'hello';
str.toUpperCase();
console.log(str); // Still 'hello'`},{question:"What are the 8 fundamental data types in modern JavaScript (ES2024)?",shortAnswer:"7 primitives (Undefined, Null, Boolean, Number, BigInt, String, Symbol) and 1 reference type (Object).",explanation:"ECMAScript formal specification defines 7 primitive types and Object (which includes Arrays, Functions, Dates, RegExps, Maps, Sets, and custom class instances).",hint:"7 primitives + 1 reference type (Object).",level:"basic",codeExample:`const types = [undefined, null, true, 42, 100n, 'text', Symbol('id'), {}];
console.log(types.map(v => typeof v));`},{question:"What is the difference between dynamic typing and static typing?",shortAnswer:"JavaScript is dynamically typed; variable types are checked at runtime and can hold any value over time.",explanation:"In statically typed languages (TypeScript, Java, Rust), variable types are enforced during compilation. In JavaScript, variables hold untyped references to typed runtime values.",hint:"Dynamic = runtime type binding; Static = compile-time type verification.",level:"basic",codeExample:`let val = 10; // Number
val = 'Barrackpore'; // Valid in dynamically typed JS`},{question:"How does JavaScript handle concurrency without multi-threading on the main stack?",shortAnswer:"Through the Event Loop, asynchronous callback queues, and Web Worker threads for CPU-heavy tasks.",explanation:"The main thread executes the Call Stack and delegates async events (DOM, Timers, Network) to the browser/host. For true multi-core parallel computation, Web Workers or Node Worker Threads are spawned.",hint:"Event Loop for async I/O; Web Workers for true background multi-threading.",level:"expert",codeExample:`// Spawning a background thread
// const worker = new Worker('worker.js');`},{question:"What is the ECMAScript TC39 committee and its 5-stage proposal process?",shortAnswer:"TC39 governs JS evolution through Stage 0 (Strawperson) to Stage 4 (Finished Standard).",explanation:"TC39 consists of academics, browser vendors, and tech leaders. Proposals progress through Stage 0 (Idea), Stage 1 (Proposal), Stage 2 (Draft), Stage 3 (Candidate), and Stage 4 (Approved for yearly ECMAScript release).",hint:"TC39 Stages: 0 (Idea) → 1 → 2 → 3 (Candidate) → 4 (Finished Standard).",level:"expert",codeExample:"// Stage 4 features land in standard yearly releases like ES2024 / ES2025"},{question:"What is a Memory Leak in JavaScript and how can it occur if GC is automatic?",shortAnswer:"Memory is leaked when unneeded objects remain referenced by active roots (e.g. forgotten event listeners or global closures).",explanation:"The Garbage Collector cannot free memory that is still referenced by roots. Common causes include unremoved DOM event listeners, uncleared setInterval timers, and detached DOM nodes stored in global variables.",hint:"Active root references prevent Garbage Collection.",level:"expert",codeExample:`const leakedArray = [];
setInterval(() => leakedArray.push(new Array(1000).fill('*')), 50);`},{question:"What is QuickJS and where is it used compared to V8?",shortAnswer:"QuickJS is a lightweight, small-footprint C-based JavaScript engine designed for embedded systems and WASM sandboxes.",explanation:"While V8 is optimized for high-performance JIT execution with high memory overhead, Fabrice Bellard's QuickJS is complete ES2023 compliant with an ultra-small binary size (<1MB) suitable for IoT microcontrollers and secure sandboxes.",hint:"QuickJS = ultra-lightweight embedded C engine; V8 = heavy enterprise JIT compiler.",level:"expert",codeExample:"// QuickJS runs complete ES2023 in microcontrollers with mere kilobytes of RAM"},{question:"How does 'typeof null' return 'object' and why hasn't it been fixed?",shortAnswer:"It is an infamous historical bug from JS 1.0; fixing it would break backward compatibility across millions of legacy websites.",explanation:"In JavaScript 1.0, values were represented with a type tag in memory. The type tag for objects was 000, and null was represented as a NULL pointer (0x00), triggering the object type branch. TC39 rejected proposals to fix it to preserve the web.",hint:"Historical type tag bug preserved for backward compatibility.",level:"intermediate",codeExample:`console.log(typeof null); // 'object'
console.log(null === null); // true`},{question:"How does the 'debugger' statement work in JavaScript?",shortAnswer:"The 'debugger' keyword invokes any available debugging functionality, pausing execution if DevTools is open.",explanation:"When DevTools is open, encountering 'debugger' pauses JS execution right at that line, opening the Sources tab and allowing developers to inspect variable scope and step through frames.",hint:"Programmatic breakpoint in source code.",level:"basic",codeExample:`function testDebug(val) {
  // debugger; // Pauses execution when DevTools is active
  return val * 2;
}`},{question:"What is Hermes and why does React Native use it over V8 or JSC?",shortAnswer:"Hermes is an open-source JS engine optimized by Meta for fast mobile startup, Bytecode pre-compilation (AOT), and low memory footprint.",explanation:"Unlike browser engines that parse source at runtime, Hermes pre-compiles JavaScript into optimized Bytecode ahead of time (AOT) during app building, slashing Time-To-Interactive (TTI) on mobile devices.",hint:"Hermes = Bytecode AOT compilation for mobile React Native apps.",level:"expert",codeExample:"// Hermes compiles React Native bundles to binary bytecode ahead of time"},{question:"What is the difference between client-side JavaScript and server-side JavaScript?",shortAnswer:"Client-side JS runs in user browsers with DOM/Web APIs; server-side JS runs on servers with OS, database, and filesystem access.",explanation:"Client-side JS focuses on UI rendering, event listeners, and client state. Server-side JS (Node.js, Deno, Bun) handles HTTP web servers, database connections, background worker queues, and filesystem I/O.",hint:"Client = DOM & Web APIs; Server = OS, Filesystem & Network Sockets.",level:"basic",codeExample:`// Client: document.title = 'Hello';
// Server: fs.writeFileSync('log.txt', 'Hello');`},{question:"What is the role of the Libuv library in Node.js?",shortAnswer:"Libuv is a multi-platform C library that powers Node.js's non-blocking asynchronous I/O and Event Loop.",explanation:"While V8 executes JavaScript code and memory management, Libuv provides the cross-platform Event Loop, Thread Pool (for filesystem and DNS lookups), child processes, and asynchronous network sockets.",hint:"V8 = JS Engine; Libuv = Asynchronous I/O and Event Loop engine.",level:"expert",codeExample:"// Libuv handles fs.readFile and network sockets asynchronously in Node.js"}],$=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [0]: What is JavaScript and Where It Runs?\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- Definition: JavaScript is a high-level, dynamically typed, multi-paradigm, \r
  single-threaded, prototype-based programming language with first-class functions \r
  and a non-blocking asynchronous event loop concurrency model.\r
- History & Origin: Created in May 1995 by Brendan Eich at Netscape Communications \r
  under the initial code name "Mocha", subsequently named "LiveScript", and finally \r
  renamed to "JavaScript". Standardized by Ecma International under the formal \r
  ECMAScript (ECMA-262) technical specification.\r
- Where It Runs (Execution Hosts):\r
  1. Client-Side Web Browsers: Google Chrome, Microsoft Edge, Mozilla Firefox, \r
     Apple Safari, Opera, Brave.\r
  2. Server-Side & Headless Runtimes: Node.js (V8 + Libuv), Deno (V8 + Tokio), \r
     Bun (JavaScriptCore + Zig).\r
  3. Mobile & Desktop Cross-Platform Engines: React Native (Hermes), Electron \r
     (V8/Chromium), Tauri (Webview2 / WebKit).\r
  4. Embedded & IoT Microcontrollers: QuickJS, Duktape, Espruino.\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- Modern JIT (Just-In-Time) Compiler Pipeline (e.g. Google V8):\r
  1. Lexical Analysis & Tokenizer: Source code is scanned into stream of syntactic tokens.\r
  2. Parser: Tokens are validated into an AST (Abstract Syntax Tree).\r
  3. Ignition Interpreter: AST is compiled into concise, register-based Ignition Bytecode.\r
  4. Type Profiling & Inline Caching (IC): Gathers runtime type feedback at call sites.\r
  5. TurboFan JIT Optimizer: Frequently executed "hot code" bytecodes are compiled into \r
     highly optimized native machine code.\r
  6. Deoptimization: If speculative type assumptions fail (e.g., number passes string), \r
     TurboFan bails out back to Ignition bytecode.\r
- Execution Context Memory Model:\r
  * Call Stack: Stores execution context frames, primitive values (numbers, booleans, \r
    small strings, null, undefined, symbols, bigints), and reference pointers.\r
  * Memory Heap: Large unstructured memory region where objects, arrays, functions, \r
    closures, and DOM nodes are allocated dynamically.\r
- Global Scope Standardization:\r
  * ES2020 introduced 'globalThis', unifying 'window' (Browser), 'self' (Web Worker), \r
    and 'global' (Node.js).\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] ReferenceError: window is not defined: Thrown when executing browser-specific \r
    APIs in server-side Node.js / Bun runtimes.\r
[!] ReferenceError: process is not defined: Thrown when executing Node-specific \r
    APIs directly inside standard browser window threads.\r
[!] Call Stack Freezing: Because JS is single-threaded, running long synchronous \r
    CPU loops (e.g., while(true) {}) completely starves the event loop, freezing UI rendering.\r
[!] Primitive Value Immutability: Primitives cannot hold custom attached properties. \r
    (e.g., let n = 10; n.flag = true; console.log(n.flag) → undefined).\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- globalThis Universal Standard (ES2020): Access the global execution environment \r
  consistently across Node.js, Deno, Bun, Browser tabs, and Web Workers.\r
- V8 DevTools Console Magic: In Chrome DevTools, $0 refers to currently inspected DOM element, \r
  $_ evaluates to the last evaluated expression, and console.table() outputs tabular data.\r
- Engine Monomorphism Secret: TurboFan optimizes function calls up to 100x faster if \r
  passed object arguments maintain identical hidden class property shapes and order.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Universal Host Environment Detector\r
const isServer = typeof window === "undefined";\r
const isBrowser = !isServer;\r
console.log("Environment:", isServer ? "Server/Node" : "Client/Browser");\r
\r
Example 2: Safe Cross-Runtime Global Object Access\r
const globalRoot = typeof globalThis !== "undefined" ? globalThis : \r
                   typeof window !== "undefined" ? window : global;\r
\r
Example 3: Event Loop Microtask vs Macrotask Order\r
console.log("1. Sync Callstack");\r
setTimeout(() => console.log("3. Macrotask Timer"), 0);\r
Promise.resolve().then(() => console.log("2. Microtask Promise"));\r
\r
Example 4: Memory Reference Mutation Trap\r
const original = { student: "Swadeep", center: "Barrackpore" };\r
const clone = Object.assign({}, original); // Shallow clone avoids mutation\r
clone.student = "Tuhina";\r
console.log(original.student); // "Swadeep" preserved\r
\r
Example 5: Non-Blocking Chunked Processing\r
function processLargeDataAsync(data, callback) {\r
  setTimeout(() => {\r
    const processed = data.map(x => x * 2);\r
    callback(processed);\r
  }, 0);\r
}\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+-------------------+----------------------+--------------------+--------------------+\r
| Runtime / Engine  | Host Platform        | Global Object      | Core I/O Model     |\r
+-------------------+----------------------+--------------------+--------------------+\r
| Google V8         | Chrome, Edge, Node   | window / global    | Event Loop / Libuv |\r
| SpiderMonkey      | Mozilla Firefox      | window             | Gecko Event Loop   |\r
| JavaScriptCore    | Apple Safari, Bun    | window / globalThis| WebKit RunLoop/Zig |\r
| Node.js           | Backend Server / OS  | global / globalThis| Libuv ThreadPool   |\r
| Deno / Bun        | Modern Cloud / Edge  | globalThis         | Tokio / Zig async  |\r
+-------------------+----------------------+--------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: Is JavaScript an interpreted or compiled language?\r
A1: JavaScript uses Just-In-Time (JIT) compilation. The engine parses source to AST, \r
    generates bytecode via an interpreter (Ignition), and optimizes hot code to machine \r
    instructions (TurboFan).\r
\r
Q2: Why is JavaScript single-threaded, and how does it handle concurrency?\r
A2: JavaScript has a single Call Stack and executes one instruction at a time. It achieves \r
    concurrency through an asynchronous Event Loop with Web APIs/Libuv offloading tasks.\r
\r
Q3: What is the difference between Call Stack and Memory Heap?\r
A3: Call Stack stores execution contexts and primitive values in LIFO order; Memory Heap \r
    allocates dynamic objects, arrays, and closures with garbage collection.\r
\r
Q4: What is 'globalThis' and why was it introduced in ES2020?\r
A4: 'globalThis' provides a universal standard to reference the global scope regardless of \r
    whether code is running in a browser, Node.js, or Web Worker.\r
================================================================================\r
`,Q=`/**\r
 * Topic 0 Demo: What is JavaScript and Where It Runs?\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 0: WHAT IS JAVASCRIPT & WHERE IT RUNS");\r
console.log("==================================================");\r
\r
// ─── 1. RUNTIME ENVIRONMENT DETECTION ────────────────────────────\r
console.log("");\r
console.log("1. Runtime Environment Detection:");\r
\r
function detectJavaScriptRuntime() {\r
  const isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined";\r
  const isNode = typeof process !== "undefined" && process.versions && process.versions.node;\r
  const isDeno = typeof Deno !== "undefined";\r
  const isBun = typeof Bun !== "undefined";\r
  const isWebWorker = typeof importScripts === "function" && typeof WorkerGlobalScope !== "undefined";\r
\r
  let runtime = "Unknown Runtime";\r
  let engine = "Unknown Engine";\r
  let globalObjName = "globalThis";\r
\r
  if (isBun) {\r
    runtime = "Bun (JavaScriptCore based high-performance runtime)";\r
    engine = "JavaScriptCore (WebKit)";\r
  } else if (isDeno) {\r
    runtime = "Deno (Secure V8 runtime with native TS)";\r
    engine = "V8 (Google)";\r
  } else if (isNode) {\r
    runtime = "Node.js (Server-side V8 runtime)";\r
    engine = "V8 (Google)";\r
  } else if (isBrowser) {\r
    runtime = "Web Browser Window Context";\r
    engine = navigator.userAgent.includes("Chrome") ? "V8 (Blink)" : \r
             navigator.userAgent.includes("Firefox") ? "SpiderMonkey (Gecko)" : \r
             navigator.userAgent.includes("Safari") ? "JavaScriptCore (Nitro)" : "Browser Engine";\r
  } else if (isWebWorker) {\r
    runtime = "Dedicated Web Worker Thread";\r
  }\r
\r
  return {\r
    environment: runtime,\r
    underlyingEngine: engine,\r
    hasWindow: typeof window !== "undefined",\r
    hasProcess: typeof process !== "undefined",\r
    globalUnifiedObject: typeof globalThis !== "undefined" ? "globalThis supported (ES2020)" : "Legacy Global"\r
  };\r
}\r
\r
const runtimeInfo = detectJavaScriptRuntime();\r
console.log("Current Execution Host:");\r
console.table([runtimeInfo]);\r
\r
// ─── 2. V8 MEMORY LAYOUT: CALL STACK (PRIMITIVES) VS HEAP (OBJECTS) ─\r
console.log("");\r
console.log("2. V8 Memory Layout: Primitives vs Reference Allocation:");\r
\r
// Primitive stored directly on the execution Call Stack (immutable value)\r
let studentRoll = 101;\r
let copyRoll = studentRoll;\r
copyRoll = 102; // Modifying copy does NOT affect original\r
\r
// Reference type allocated in the Memory Heap (stack holds pointer address)\r
const studentProfile = {\r
  name: "Swadeep",\r
  center: "Barrackpore Lab",\r
  course: "JS-PRO-101",\r
  skills: ["HTML5", "CSS3"]\r
};\r
\r
// Copying reference pointer (points to the SAME heap address)\r
const profileAlias = studentProfile;\r
profileAlias.skills.push("JavaScript ES2024");\r
\r
console.log("Stack Primitive Comparison → studentRoll:", studentRoll, "| copyRoll:", copyRoll);\r
console.log("Heap Object Mutation Effect → Original studentProfile.skills:", studentProfile.skills);\r
console.log("Are pointers pointing to identical memory address?:", studentProfile === profileAlias);\r
\r
// ─── 3. SINGLE-THREADED CONCURRENCY & THE EVENT LOOP ─────────────\r
console.log("");\r
console.log("3. Single-Threaded Concurrency (Event Loop Tick):");\r
\r
console.log("[Tick 1] Synchronous script execution starts on Call Stack");\r
\r
// Asynchronous Macrotask scheduled to Web APIs / Libuv timer thread\r
setTimeout(() => {\r
  console.log("[Tick 4] Macrotask Timer callback executed after call stack cleared");\r
}, 0);\r
\r
// Asynchronous Microtask scheduled to Microtask Queue (higher priority than timers)\r
Promise.resolve().then(() => {\r
  console.log("[Tick 3] Microtask Promise resolved (runs BEFORE Macrotask)");\r
});\r
\r
console.log("[Tick 2] Synchronous script execution finishes on Call Stack");\r
\r
// ─── 4. PLATFORM API DIVERGENCE (BROWSER VS NODE APIS) ────────────\r
console.log("");\r
console.log("4. Platform Host API Simulation & Feature Detection:");\r
\r
function verifyPlatformCapabilities() {\r
  const capabilities = [\r
    { capability: "DOM Access (document.getElementById)", supported: typeof document !== "undefined" },\r
    { capability: "Local Storage (window.localStorage)", supported: typeof localStorage !== "undefined" },\r
    { capability: "File System I/O (fs.readFile)", supported: typeof process !== "undefined" && typeof require !== "undefined" },\r
    { capability: "Fetch Web API (fetch)", supported: typeof fetch === "function" },\r
    { capability: "Crypto Subtle API (crypto.subtle)", supported: typeof crypto !== "undefined" && typeof crypto.subtle !== "undefined" },\r
    { capability: "Timer Functions (setTimeout/setInterval)", supported: typeof setTimeout === "function" }\r
  ];\r
\r
  console.table(capabilities);\r
}\r
\r
verifyPlatformCapabilities();\r
\r
// ─── 5. UNIVERSAL JAVASCRIPT & globalThis CROSS-RUNTIME PATTERN ───\r
console.log("");\r
console.log("5. Senior Cross-Runtime Universal Context Accessor:");\r
\r
const UniversalContext = (function() {\r
  // ES2020 globalThis standardization resolves window / self / global differences\r
  const root = (function() {\r
    if (typeof globalThis !== "undefined") return globalThis;\r
    if (typeof self !== "undefined") return self;\r
    if (typeof window !== "undefined") return window;\r
    if (typeof global !== "undefined") return global;\r
    throw new Error("Unable to locate global execution context");\r
  })();\r
\r
  return {\r
    setGlobal(key, val) {\r
      root[key] = val;\r
    },\r
    getGlobal(key) {\r
      return root[key];\r
    }\r
  };\r
})();\r
\r
UniversalContext.setGlobal("__STUDENT_LAB_SESSION__", {\r
  student: "Swadeep",\r
  center: "Barrackpore Lab",\r
  status: "Active"\r
});\r
\r
console.log("Retrieved from Universal Context:", UniversalContext.getGlobal("__STUDENT_LAB_SESSION__"));\r
console.log("");\r
console.log("✓ All 5 Topic 0 practical examples executed successfully.");\r
`;function K(){const s=o.useRef([]);o.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const t=n=>{n&&!s.current.includes(n)&&s.current.push(n)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 0"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"What is JavaScript and Where It Runs?"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Deconstruct the fundamental architecture of the world's most widely deployed language. Explore the V8 engine compilation pipeline, memory allocation models, and host execution environments from web browsers to cloud runtimes."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Conceptual Foundation"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["JavaScript is a high-level, dynamically typed, multi-paradigm, prototype-based language designed with first-class functions and single-threaded asynchronous non-blocking event loop concurrency. Created in May 1995 by Brendan Eich at Netscape in just 10 days, it was formally standardized under the ",e.jsx("strong",{className:"text-amber-300",children:"ECMAScript (ECMA-262)"})," specification and has evolved from a simple client-side browser script into the universal foundation of modern software engineering."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Unlike purely interpreted languages, modern JavaScript executes via ",e.jsx("strong",{className:"text-sky-300",children:"Just-In-Time (JIT) compilation"})," engines (such as Google V8, Apple JavaScriptCore, and Mozilla SpiderMonkey). Code is parsed into an Abstract Syntax Tree (AST), translated into bytecode by an interpreter (e.g. V8 Ignition), profiled with runtime type feedback, and compiled into native C++-speed machine instructions by optimizing compilers (e.g. V8 TurboFan)."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Barrackpore Lab):"})]}),e.jsxs("p",{children:["During a lab session at our Barrackpore center, student ",e.jsx("strong",{children:"Swadeep"})," copied code meant for Node.js into a browser script and wondered why ",e.jsx("code",{children:"process.env"})," threw a ",e.jsx("code",{children:"ReferenceError"}),". Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated on the whiteboard that while the JavaScript core syntax is identical, the host environment supplies different APIs: browsers provide ",e.jsx("code",{children:"window"}),", ",e.jsx("code",{children:"document"}),", and Web APIs, whereas server runtimes like Node.js and Bun supply ",e.jsx("code",{children:"process"}),", ",e.jsx("code",{children:"fs"}),", and operating system sockets."]})]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," JavaScript V8 Engine & Host Runtime Architecture"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 280",className:"w-full h-auto",role:"img","aria-label":"JavaScript Engine JIT & Memory Architecture",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"v8Grad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"optGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"heapGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#8b5cf6",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#5b21b6",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"280",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"V8 Engine Execution Pipeline & Host Environment Interop"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{width:"460",height:"210",rx:"12",fill:"#1e293b",stroke:"#f59e0b",strokeWidth:"1.5"}),e.jsx("text",{x:"230",y:"24",fill:"#fbbf24",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Google V8 Engine (ECMA-262 Core)"}),e.jsx("rect",{x:"20",y:"40",width:"120",height:"50",rx:"8",fill:"#0f172a",stroke:"#38bdf8"}),e.jsx("text",{x:"80",y:"60",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"1. Lexer & Parser"}),e.jsx("text",{x:"80",y:"78",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Source → AST Tree"}),e.jsx("path",{d:"M 140 65 L 165 65",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"170",y:"40",width:"120",height:"50",rx:"8",fill:"#0f172a",stroke:"#f59e0b"}),e.jsx("text",{x:"230",y:"60",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"2. Ignition"}),e.jsx("text",{x:"230",y:"78",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Fast Bytecode Stream"}),e.jsx("path",{d:"M 290 65 L 315 65",stroke:"#10b981",strokeWidth:"2"}),e.jsx("rect",{x:"320",y:"40",width:"120",height:"50",rx:"8",fill:"url(#optGrad)",stroke:"#10b981"}),e.jsx("text",{x:"380",y:"60",fill:"#ecfdf5",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"3. TurboFan JIT"}),e.jsx("text",{x:"380",y:"78",fill:"#d1fae5",fontSize:"9",textAnchor:"middle",children:"Optimized Machine Code"}),e.jsx("rect",{x:"20",y:"105",width:"200",height:"85",rx:"8",fill:"#0f172a",stroke:"#64748b"}),e.jsx("text",{x:"120",y:"125",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"Call Stack (Primitives & Frames)"}),e.jsx("text",{x:"120",y:"145",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:'let student = "Swadeep"'}),e.jsx("text",{x:"120",y:"165",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"let roll = 101 (LIFO Stack)"}),e.jsx("rect",{x:"240",y:"105",width:"200",height:"85",rx:"8",fill:"url(#heapGrad)",stroke:"#a855f7"}),e.jsx("text",{x:"340",y:"125",fill:"#f3e8ff",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"Memory Heap (Objects / GC)"}),e.jsx("text",{x:"340",y:"145",fill:"#e9d5ff",fontSize:"9",textAnchor:"middle",children:'{ course: "JS-PRO-101" }'}),e.jsx("text",{x:"340",y:"165",fill:"#c084fc",fontSize:"9",textAnchor:"middle",children:"Garbage Collector (Mark & Sweep)"})]}),e.jsxs("g",{transform:"translate(520, 50)",children:[e.jsx("rect",{width:"300",height:"210",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"150",y:"24",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Host Execution Environments"}),e.jsx("rect",{x:"15",y:"40",width:"270",height:"68",rx:"8",fill:"#0f172a",stroke:"#0ea5e9"}),e.jsx("text",{x:"25",y:"58",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"🌐 Web Browser (Client Host)"}),e.jsx("text",{x:"25",y:"75",fill:"#94a3b8",fontSize:"9",children:"Global: window · document · DOM Tree"}),e.jsx("text",{x:"25",y:"90",fill:"#64748b",fontSize:"9",children:"Web APIs: fetch(), localStorage, WebSockets"}),e.jsx("rect",{x:"15",y:"120",width:"270",height:"70",rx:"8",fill:"#0f172a",stroke:"#10b981"}),e.jsx("text",{x:"25",y:"138",fill:"#34d399",fontSize:"11",fontWeight:"bold",children:"🟢 Node.js / Deno / Bun (Server Host)"}),e.jsx("text",{x:"25",y:"155",fill:"#94a3b8",fontSize:"9",children:"Global: global / globalThis · process"}),e.jsx("text",{x:"25",y:"170",fill:"#64748b",fontSize:"9",children:"OS APIs: fs (Filesystem), net, crypto, streams"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.1: Complete architectural relationship between ECMAScript core V8 compilation and Host Platform APIs."})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Deep Technical Know-How, Spec Invariants & Mechanics"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-6",children:["Under the ECMAScript 2024 (ECMA-262) specification, JavaScript execution is governed by discrete ",e.jsx("strong",{className:"text-amber-300",children:"Execution Contexts"}),", containing an ",e.jsx("em",{children:"Environment Record"}),", a ",e.jsx("em",{children:"Lexical Environment"}),", and dynamic memory bindings. When executing, the engine distinguishes fundamentally between primitive stack values and reference heap structures."]}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Execution Phase / Layer"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"ECMAScript Spec Rule"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Runtime / V8 Engine Behavior"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Developer Best Practice"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"1. Parsing & AST Generation"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Source text converted to tokens and verified against formal grammar"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Eager parsing for top-level code; lazy parsing for nested function bodies"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Avoid massive monolithic files; leverage modular tree-shakable ES modules"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"2. Ignition Bytecode Execution"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Evaluates opcodes and mutates Lexical Environments in execution frame"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Populates Inline Caches (ICs) with property shape feedback"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Initialize object fields in consistent order to preserve monomorphic shapes"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"3. TurboFan JIT Optimization"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Inlines function call sites and eliminates redundant type assertions"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Compiles hot loops into direct x86/ARM64 assembly instructions"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Keep functions small, pure, and avoid passing mixed primitive types"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"4. Garbage Collection (GC)"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Reclaims memory unreachable from root execution objects"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Scavenger algorithm for Young Generation; Mark-Sweep-Compact for Old Gen"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Clean up timers, DOM event listeners, and avoid global variable leaks"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Exceptions, Quirks & Runtime Pitfalls to Know"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"ReferenceError on Host APIs:"})," Attempting to access ",e.jsx("code",{children:"window"})," in Node.js or ",e.jsx("code",{children:"process"})," in browser scripts throws an unrecoverable ",e.jsx("code",{children:"ReferenceError"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Single-Threaded CPU Starvation:"})," Running heavy synchronous loops blocks the Call Stack, preventing browser paint cycles and freezing the user interface."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:'typeof null === "object":'})," An infamous legacy bug from JavaScript 1.0 that persists to preserve web backward compatibility."]})]})]})]})}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(x,{initialCode:Q,title:"WhatIsJavascriptAndWhereItRunsDemo.js"})})]}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Hardcoding Host Global Objects"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Directly accessing ",e.jsx("code",{children:"window"})," or ",e.jsx("code",{children:"global"})," makes libraries and utility modules non-portable across Next.js SSR, Web Workers, or Node.js services."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: Crashes in Node.js / SSR
function getSessionToken() {
  return window.localStorage.getItem("token"); // ReferenceError in SSR!
}`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: Universal Environment Guard"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Use ",e.jsx("code",{children:"globalThis"})," or defensive type guards to inspect available runtime host capabilities before execution."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Safe Universal Guard
function getSessionToken() {
  if (typeof globalThis.localStorage !== "undefined") {
    return globalThis.localStorage.getItem("token");
  }
  return null; // Safe fallback for server-side
}`})]})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"Universal globalThis & DevTools Memory Profiling"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["Standardized in ES2020, ",e.jsx("code",{children:"globalThis"})," guarantees access to the root context across browsers, Node.js, Deno, Bun, and Web Workers. Additionally, in Chrome DevTools, you can inspect hidden V8 properties using ",e.jsx("code",{children:"console.table()"})," and examine live object references with precision."]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Universal Environment Feature Map
const runtimeCapabilities = {
  isBrowser: typeof window !== "undefined",
  isNode: typeof process !== "undefined" && !!process.versions?.node,
  hasCrypto: typeof globalThis.crypto?.subtle !== "undefined",
  engine: navigator?.userAgent?.includes("Chrome") ? "V8" : "Other"
};
console.table(runtimeCapabilities);`})})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:"If JavaScript is strictly single-threaded, how can a high-traffic Node.js server handle 50,000 concurrent HTTP requests without getting blocked by the first slow database query?"}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:"💡 Hint: Think about the separation between V8 JavaScript execution and the Libuv C++ asynchronous threadpool that manages kernel epoll/kqueue network events!"})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(h,{title:"Frequently Asked Questions · What is JavaScript and Where It Runs?",subtitle:"Explore 25+ comprehensive questions from basic engine concepts to enterprise architecture",questions:_})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(m,{content:$,title:"JavaScript Master Note · What is JavaScript and Where It Runs?",downloadFileName:"001_001_getting-started-with-javascript-topic0-note.txt"})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(u,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I have seen that understanding where JavaScript executes and how V8 manages memory transforms students from syntax coders into genuine system architects. Master the difference between the Call Stack and Memory Heap before writing complex state logic."})})]})]})}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})),X=[{question:"What is the primary role of JavaScript in the frontend web triad?",shortAnswer:"JavaScript provides behavior, dynamic interactivity, and logic, while HTML gives structure and CSS gives presentation.",explanation:"HTML creates the semantic DOM hierarchy, CSS styles visual layouts, and JavaScript handles user events, state mutations, asynchronous API requests, and dynamic DOM updates.",hint:"Structure (HTML) + Style (CSS) + Behavior (JS).",level:"basic",codeExample:`// HTML: <button id='btn'>Click</button>
document.getElementById('btn').onclick = () => alert('Clicked!');`},{question:"What is a Single Page Application (SPA)?",shortAnswer:"A web application that loads a single HTML page and dynamically updates content without full-page reloads.",explanation:"SPAs intercept link clicks, use client-side routing (History API) to change the view, and fetch lightweight JSON data via AJAX/Fetch, resulting in desktop-like fluidity.",hint:"Single initial HTML load + client-side routing and DOM updates.",level:"basic",codeExample:`window.history.pushState({}, '', '/dashboard');
// Render dashboard component dynamically`},{question:"How did AJAX transform web user experience in the early 2000s?",shortAnswer:"It allowed browsers to exchange data with servers in the background without reloading the webpage.",explanation:"Introduced via XMLHttpRequest (and now modern Fetch API), AJAX enabled instant search suggestions, real-time feeds, and interactive maps without white-screen page refreshes.",hint:"Asynchronous JavaScript and XML = background data loading.",level:"basic",codeExample:"fetch('/api/data').then(res => res.json()).then(data => console.log(data));"},{question:"What is the difference between client-side rendering (CSR) and server-side rendering (SSR)?",shortAnswer:"CSR generates HTML in the browser using JS; SSR renders HTML on the server and delivers ready content to the browser.",explanation:"CSR sends an empty HTML shell and large JS bundle, rendering UI on client device. SSR generates full HTML on the server for faster First Contentful Paint (FCP) and optimal SEO.",hint:"CSR = browser builds DOM; SSR = server sends pre-built HTML.",level:"intermediate",codeExample:"// Next.js SSR executes server-side, returning fully rendered HTML markup"},{question:"What is DOM Hydration in modern full-stack frameworks?",shortAnswer:"Hydration is the process of attaching JavaScript event listeners and reactive state to pre-rendered server HTML.",explanation:"When server-rendered HTML arrives, it is static. Hydration runs client-side JS to bind event handlers, initialize virtual DOM trees, and activate interactive state.",hint:"Making static server HTML interactive with client JS.",level:"intermediate",codeExample:"// React: hydrateRoot(document.getElementById('root'), <App />);"},{question:"What is Progressive Web App (PWA) architecture?",shortAnswer:"PWAs use Service Workers, Web App Manifests, and caching to provide offline-capable, app-like web experiences.",explanation:"PWAs can be installed on home screens, work without internet connectivity via Cache Storage API, and receive background push notifications.",hint:"Web app + Service Worker caching + Installable manifest.",level:"intermediate",codeExample:"navigator.serviceWorker.register('/sw.js').then(() => console.log('PWA active'));"},{question:"Why should sensitive credentials never be placed in client-side JavaScript?",shortAnswer:"Because client JS executes on user machines and can be inspected, extracted, or tampered with in DevTools.",explanation:"All code, variables, and network calls delivered to browsers are fully readable in DevTools Sources and Network tabs. Private keys must remain secure on backend servers.",hint:"Client code is public; private secrets must stay on the server.",level:"basic",codeExample:`// ❌ NEVER DO THIS:
const STRIPE_SECRET_KEY = 'sk_live_12345'; // Exposed to all users!`},{question:"How does JavaScript manage state in complex enterprise web applications?",shortAnswer:"Through centralized stores (Redux, Zustand, Signals) enforcing unidirectional data flow and reactive re-renders.",explanation:"Unidirectional data flow ensures UI is a pure projection of state. Actions dispatch state updates, and subscribed components re-render predictably.",hint:"Action → State Mutation → Reactive UI Re-render.",level:"advanced",codeExample:"const store = { state: { count: 0 }, set(fn) { this.state = fn(this.state); } };"},{question:"What is Cross-Site Scripting (XSS) and how does modern JS mitigate it?",shortAnswer:"XSS is code injection where attackers execute malicious scripts in victims' browsers; mitigated by sanitizing inputs and using textContent.",explanation:"Directly setting element.innerHTML with untrusted user input can execute attacker scripts. Using textContent, DOMPurify, and Content Security Policy (CSP) prevents XSS.",hint:"Use textContent instead of innerHTML for untrusted strings.",level:"advanced",codeExample:`const el = document.createElement('div');
el.textContent = userInput; // 100% safe against XSS injection`},{question:"What is WebAssembly (WASM) and how does it collaborate with JavaScript?",shortAnswer:"WASM is a binary instruction format allowing C++/Rust code to run in browsers alongside JavaScript at near-native speed.",explanation:"JavaScript orchestrates the DOM and UI, while WASM handles compute-heavy workloads like 3D gaming, video transcoding, physics simulations, and client-side AI.",hint:"JS manages UI/DOM; WASM accelerates heavy math/computation.",level:"expert",codeExample:"WebAssembly.instantiateStreaming(fetch('module.wasm')).then(obj => obj.instance.exports.fastMath());"},{question:"What is the purpose of the Shadow DOM in Web Components?",shortAnswer:"Shadow DOM provides encapsulated DOM trees and scoped CSS styles isolated from the main document.",explanation:"It prevents global CSS rules and querySelectors from leaking into or altering custom component internals, creating reusable, bulletproof widgets.",hint:"Scoped styles + isolated DOM tree inside custom elements.",level:"advanced",codeExample:`const shadow = customElement.attachShadow({ mode: 'closed' });
shadow.innerHTML = '<style>p{color:red}</style><p>Scoped</p>';`},{question:"What is WebSockets and how does it differ from traditional HTTP in JS?",shortAnswer:"WebSockets provide persistent, full-duplex, bidirectional communication channels over a single TCP connection.",explanation:"HTTP requires client request-response cycles. WebSockets allow servers to push real-time updates (chat, stock tickers, collaborative whiteboards) instantly to clients.",hint:"HTTP = request/response; WebSocket = continuous two-way stream.",level:"intermediate",codeExample:`const socket = new WebSocket('wss://api.coder.com/stream');
socket.onmessage = (e) => console.log('Live data:', e.data);`},{question:"What is the 'Same-Origin Policy' (SOP) in browser JavaScript?",shortAnswer:"A core security mechanism that restricts scripts on one origin from accessing data on another origin.",explanation:"Origin is defined as protocol + domain + port. SOP prevents a malicious site on evil.com from reading banking cookies or fetching private data from mybank.com.",hint:"Same Protocol + Same Host + Same Port.",level:"intermediate",codeExample:"// Fetching cross-origin requires CORS headers from the remote server"},{question:"What is CORS (Cross-Origin Resource Sharing)?",shortAnswer:"An HTTP-header-based mechanism allowing servers to specify which external origins can access their resources.",explanation:"When a browser makes a cross-origin fetch, the server responds with Access-Control-Allow-Origin headers. If permitted, browser JS receives the response.",hint:"Access-Control-Allow-Origin header configures cross-origin access.",level:"intermediate",codeExample:"// Server header: Access-Control-Allow-Origin: *"},{question:"What is the Critical Rendering Path (CRP) in web browsers?",shortAnswer:"The sequence of steps browsers take to convert HTML, CSS, and JS into visible screen pixels.",explanation:"CRP involves parsing HTML to DOM, CSS to CSSOM, combining into Render Tree, calculating Layout coordinates (Reflow), and Painting pixels.",hint:"DOM + CSSOM → Render Tree → Layout → Paint → Composite.",level:"advanced",codeExample:"// Minimizing DOM mutations reduces reflows and improves 60fps frame rate"},{question:"How do Web Workers prevent CPU-intensive JavaScript from freezing UI animations?",shortAnswer:"Web Workers run scripts on background OS threads completely separate from the main browser UI thread.",explanation:"Because the main thread handles user clicks and 60fps paints, running heavy loops on a Web Worker ensures the user interface remains silky smooth.",hint:"Main thread = UI/DOM; Worker thread = Heavy background computation.",level:"advanced",codeExample:`const worker = new Worker('heavy-calc.js');
worker.postMessage({ data: [1, 2, 3] });
worker.onmessage = (e) => console.log('Result:', e.data);`},{question:"What is Tree-Shaking in modern JavaScript bundlers (Vite/Rollup)?",shortAnswer:"Dead code elimination that removes unused exports from the final production bundle.",explanation:"By relying on static ES Module syntax (import/export), bundlers analyze the dependency graph and discard unreferenced functions, shrinking bundle size.",hint:"Eliminates unused code during production build.",level:"advanced",codeExample:"import { usedFunction } from './utils'; // unusedFunction in utils.js is tree-shaken away"},{question:"What is the Virtual DOM and why do libraries like React use it?",shortAnswer:"An in-memory lightweight representation of the real DOM used to batch and minimize costly browser reflows.",explanation:"Mutating the real DOM triggers layout recalculations. Virtual DOM diffing (Reconciliation) computes minimal patch sets and applies updates in batches.",hint:"Lightweight in-memory DOM tree → Diffing → Batched real DOM patch.",level:"intermediate",codeExample:"const vNode = { type: 'h1', props: { className: 'title' }, children: 'Hello' };"},{question:"What is Client-Side Routing and how does HTML5 History API enable it?",shortAnswer:"Navigating between views by updating URL via history.pushState() without triggering full server page reloads.",explanation:"history.pushState() and window.onpopstate allow JavaScript to change the browser URL and history stack, rendering corresponding UI components instantaneously.",hint:"history.pushState() changes URL; JS renders matching route view.",level:"intermediate",codeExample:"window.history.pushState({ page: 2 }, 'Page 2', '/page2');"},{question:"What is Micro-Frontend architecture in enterprise JavaScript?",shortAnswer:"An architectural style where independently deliverable frontend apps are composed into a unified host shell.",explanation:"Similar to backend microservices, large frontend codebases are split across domain teams (e.g. Cart, Checkout, Profile), using Module Federation to load dynamically.",hint:"Independent frontend apps loaded into one unified web platform.",level:"expert",codeExample:"// Webpack / Vite Module Federation enables dynamic remote module imports"},{question:"What are Server-Sent Events (SSE) and when are they preferred over WebSockets?",shortAnswer:"A unidirectional persistent HTTP connection where servers push real-time text events to clients with auto-reconnect.",explanation:"SSE is simpler than WebSockets for one-way streams (stock feeds, AI LLM token streaming, notifications) because it uses standard HTTP with native EventSource API.",hint:"SSE = Server-to-Client stream over standard HTTP.",level:"advanced",codeExample:`const sse = new EventSource('/stream');
sse.onmessage = (e) => console.log('Token:', e.data);`},{question:"What is the role of JavaScript in Mobile App development via React Native?",shortAnswer:"JS drives application logic and state, communicating across a bridge/JSI to invoke native iOS and Android UI widgets.",explanation:"Instead of running in a webview, React Native uses the JavaScript engine (Hermes) to control native platform views (UIView on iOS, android.view.View on Android).",hint:"JS logic controls 100% native platform mobile UI components.",level:"intermediate",codeExample:"// React Native JSX renders real native platform UI widgets"},{question:"What is Desktop Application development with JavaScript (Electron / Tauri)?",shortAnswer:"Packaging web technologies (HTML, CSS, JS) with desktop runtime bindings to create cross-platform desktop software.",explanation:"Electron bundles Chromium and Node.js (used by VS Code, Slack, Discord). Tauri pairs webview frontends with lightweight Rust backends for minimal memory footprint.",hint:"Web technologies + Native OS windowing wrapper = Desktop App.",level:"intermediate",codeExample:"// VS Code is built entirely with TypeScript, JavaScript, and Electron!"},{question:"What is Cross-Site Request Forgery (CSRF) and how is it prevented in modern web apps?",shortAnswer:"An attack that tricks authenticated users into submitting unwanted commands; mitigated by SameSite cookies and CSRF tokens.",explanation:"Using SameSite=Lax/Strict cookie attributes prevents browsers from automatically attaching session cookies to cross-origin requests, blocking CSRF attempts.",hint:"SameSite cookies + Anti-CSRF tokens in custom headers.",level:"advanced",codeExample:"// Set-Cookie: session=123; SameSite=Strict; Secure; HttpOnly"},{question:"How does JavaScript enable real-time collaborative applications like Google Docs or Figma?",shortAnswer:"Using WebSockets/WebRTC combined with CRDTs (Conflict-Free Replicated Data Types) or Operational Transformation (OT).",explanation:"Clients broadcast keystroke operations via WebSockets; OT algorithms or CRDT data structures resolve concurrent multi-user edits deterministically without conflicts.",hint:"WebSockets + CRDT / Operational Transformation algorithms.",level:"expert",codeExample:"// Collaborative state syncs automatically across remote clients"}],Y=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [1]: Role of JavaScript in Modern Web Development\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- The Core Role: JavaScript provides the dynamic behavioral layer of the web platform,\r
  transforming static document representations (HTML/CSS) into responsive, stateful, \r
  and reactive software applications.\r
- Evolution of the Web Landscape:\r
  * Web 1.0 (1990s): Simple static HTML pages with minimal scripting (e.g. form validation).\r
  * Web 2.0 (2000s): AJAX (Asynchronous JavaScript and XML) introduced seamless background \r
    data fetching without full-page reloads.\r
  * Modern Web (2015+): Single Page Applications (SPAs), Progressive Web Apps (PWAs), \r
    Server-Side Rendering (SSR / Next.js), and Full-Stack Unified JavaScript.\r
- Spheres of Impact:\r
  1. Frontend User Experience: Real-time UI updates, animations, client routing, forms.\r
  2. Asynchronous Communications: REST APIs, GraphQL queries, WebSockets, WebRTC audio/video.\r
  3. Universal Application Deployment: Web, Mobile (React Native), Desktop (Electron/Tauri), \r
     Cloud Serverless Functions, Edge Compute (Cloudflare Workers).\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- The Client-Server Decoupling Paradigm:\r
  * Traditional Server-Rendered: Every link click triggers full HTTP round-trip, full HTML \r
    parsing, CSSOM recalculation, and layout re-paint.\r
  * Modern SPA Architecture: Initial shell is loaded once; subsequent user actions fetch \r
    lightweight JSON payloads and mutate the in-memory DOM tree dynamically.\r
- State-Driven UI Lifecycle:\r
  State → Transformation Function → Virtual DOM / DOM Operations → Painted Pixels.\r
- Security Invariants:\r
  * Same-Origin Policy (SOP): Restricts scripts from accessing resources across origins.\r
  * Content Security Policy (CSP): Mitigates Cross-Site Scripting (XSS) attacks.\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] Client-Side Security Exposure: Never store sensitive API secrets, database credentials, \r
    or private cryptographic keys in client-side JavaScript code.\r
[!] SEO & Hydration Mismatch: Search engine crawlers and client hydration can fail if client \r
    DOM state differs from pre-rendered SSR HTML.\r
[!] Unhandled Async Errors: Unhandled promise rejections in async event listeners can leave \r
    the UI in a permanent pending/disabled state.\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- Micro-Frontend & Island Architecture: Splitting monolithic SPAs into isolated, \r
  independently deployed JavaScript applications that hydrate on demand.\r
- Web Worker Offloading: Offload heavy data processing (cryptography, image editing, \r
  vector calculations) to background threads, maintaining a silky-smooth 60fps UI.\r
- Tree-Shaking with ES Modules: Static import/export syntax allows modern bundlers \r
  (Vite, Rollup) to eliminate unused code from client bundles automatically.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Dynamic DOM Node Creation\r
const card = document.createElement("div");\r
card.className = "p-4 bg-slate-900 text-amber-400 rounded-xl";\r
card.textContent = "Welcome to Coder & AccoTax Lab";\r
\r
Example 2: Asynchronous REST Fetch with Loading States\r
async function loadUserData(userId) {\r
  try {\r
    const res = await fetch(\`/api/users/\${userId}\`);\r
    if (!res.ok) throw new Error("HTTP Error " + res.status);\r
    return await res.json();\r
  } catch (err) {\r
    console.error("API Fetch Failed:", err.message);\r
    return null;\r
  }\r
}\r
\r
Example 3: Event-Driven State Publisher\r
class EventBroker {\r
  constructor() { this.events = {}; }\r
  on(name, fn) { (this.events[name] = this.events[name] || []).push(fn); }\r
  emit(name, data) { (this.events[name] || []).forEach(fn => fn(data)); }\r
}\r
\r
Example 4: Form Input Sanitization\r
function sanitize(input) {\r
  return String(input).replace(/[&<>"']/g, char => ({\r
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'\r
  }[char]));\r
}\r
\r
Example 5: Local Storage Wrapper with Expiry\r
function setWithExpiry(key, value, ttlMs) {\r
  const item = { value, expiry: Date.now() + ttlMs };\r
  localStorage.setItem(key, JSON.stringify(item));\r
}\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+----------------------+--------------------+--------------------+--------------------+\r
| Architecture Paradigm| Rendering Location | Data Protocol      | Primary Advantage  |\r
+----------------------+--------------------+--------------------+--------------------+\r
| Multi-Page App (MPA) | Backend Server     | Full HTML Pages    | Simplicity & SEO   |\r
| Single-Page App (SPA)| Client Browser     | JSON over REST/WS  | App-Like Smooth UI |\r
| Server-Side (SSR)    | Server + Hydration | HTML + JSON Bundle | Fast First Content |\r
| Static Site (SSG)    | Build-Time Server  | Static HTML / JS   | Maximum CDN Speed  |\r
+----------------------+--------------------+--------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: What is the primary role of JavaScript in modern frontend web development?\r
A1: JavaScript provides dynamic client-side interactivity, state management, asynchronous \r
    data communication with backend APIs, and DOM manipulation.\r
\r
Q2: How did AJAX revolutionize web development?\r
A2: AJAX enabled web pages to send and receive data asynchronously from a web server in the \r
    background without requiring full-page reloads.\r
\r
Q3: What is the difference between an SPA and a traditional MPA?\r
A3: An MPA requests a full HTML document on every page transition; an SPA loads one shell \r
    and updates the DOM dynamically using client-side routing and JSON APIs.\r
\r
Q4: What is client-side hydration in modern SSR frameworks (Next.js / Nuxt)?\r
A4: Hydration is the process where client-side JavaScript attaches event listeners and state \r
    to the static HTML pre-rendered by the server.\r
================================================================================\r
`,Z=`/**\r
 * Topic 1 Demo: Role of JavaScript in Modern Web Development\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 1: ROLE OF JS IN MODERN WEB ARCHITECTURE");\r
console.log("==================================================");\r
\r
// ─── 1. REACTIVE UI STATE & DYNAMIC DOM SIMULATION ───────────────\r
console.log("");\r
console.log("1. Reactive UI State & Dynamic Component Model:");\r
\r
class ReactiveComponent {\r
  constructor(initialState = {}) {\r
    this.state = initialState;\r
    this.subscribers = [];\r
  }\r
\r
  subscribe(callback) {\r
    this.subscribers.push(callback);\r
  }\r
\r
  setState(newState) {\r
    this.state = { ...this.state, ...newState };\r
    this.subscribers.forEach(cb => cb(this.state));\r
  }\r
}\r
\r
const userCard = new ReactiveComponent({\r
  student: "Tuhina",\r
  center: "Barrackpore Lab",\r
  points: 120,\r
  isLoggedIn: true\r
});\r
\r
userCard.subscribe((state) => {\r
  console.log("State Transition ->", \`\${state.student} (\${state.center}) has \${state.points} points. Logged In: \${state.isLoggedIn}\`);\r
});\r
\r
userCard.setState({ points: 150 });\r
userCard.setState({ points: 200, center: "Naihati Lab" });\r
\r
// ─── 2. ASYNCHRONOUS API DATA STREAM & ERROR BOUNDARY ────────────\r
console.log("");\r
console.log("2. Client-Server Asynchronous Data Pipeline:");\r
\r
function simulateFetchCourseData(courseId) {\r
  console.log(\`Initiating asynchronous network request for Course ID: \${courseId}...\`);\r
  \r
  return new Promise((resolve, reject) => {\r
    setTimeout(() => {\r
      if (courseId === "JS-PRO-101") {\r
        resolve({\r
          status: 200,\r
          course: "JavaScript Ultra Expert",\r
          enrolledCount: 45,\r
          mentor: "Sukanta Hui",\r
          topicsCovered: ["V8 Internals", "DOM Engine", "Async Architectures"]\r
        });\r
      } else {\r
        reject(new Error(\`Course \${courseId} not found in Barrackpore registry\`));\r
      }\r
    }, 50);\r
  });\r
}\r
\r
simulateFetchCourseData("JS-PRO-101")\r
  .then(data => {\r
    console.log("Async API Response Received:");\r
    console.table([data]);\r
  })\r
  .catch(err => console.error("Network Fetch Error:", err.message));\r
\r
// ─── 3. FORM VALIDATION & SANITIZATION RULE ENGINE ───────────────\r
console.log("");\r
console.log("3. Enterprise Client-Side Validation Engine:");\r
\r
function validateStudentRegistration(payload) {\r
  const errors = [];\r
\r
  if (!payload.name || payload.name.trim().length < 3) {\r
    errors.push("Name must contain at least 3 alphabetic characters");\r
  }\r
  if (!payload.email || !payload.email.includes("@")) {\r
    errors.push("Valid email address required");\r
  }\r
  if (typeof payload.age !== "number" || payload.age < 15 || payload.age > 70) {\r
    errors.push("Age must be a valid number between 15 and 70");\r
  }\r
\r
  return {\r
    isValid: errors.length === 0,\r
    errors: errors,\r
    sanitized: errors.length === 0 ? {\r
      name: payload.name.trim(),\r
      email: payload.email.toLowerCase().trim(),\r
      age: payload.age,\r
      center: payload.center || "Barrackpore"\r
    } : null\r
  };\r
}\r
\r
const validTest = validateStudentRegistration({ name: "  Abhronila ", email: "ABHRONILA@CODER.COM", age: 21, center: "Ichapur" });\r
const invalidTest = validateStudentRegistration({ name: "Su", email: "invalid-email", age: 12 });\r
\r
console.log("Validation Passed Case:", validTest);\r
console.log("Validation Failed Case:", invalidTest);\r
\r
// ─── 4. CLIENT-SIDE ROUTING & STATE DISPATCH ENGINE ──────────────\r
console.log("");\r
console.log("4. SPA Client-Side Routing & View Dispatcher:");\r
\r
const Router = {\r
  routes: {},\r
  register(path, handler) {\r
    this.routes[path] = handler;\r
  },\r
  navigate(path, params = {}) {\r
    console.log(\`[SPA Router] Navigating to '\${path}' without full page reload\`);\r
    if (this.routes[path]) {\r
      return this.routes[path](params);\r
    }\r
    return \`404: View '\${path}' not found\`;\r
  }\r
};\r
\r
Router.register("/dashboard", (params) => \`Loaded Dashboard for \${params.user || 'Guest'}\`);\r
Router.register("/study/javascript", (params) => \`Loaded Topic: \${params.topic || 'Getting Started'}\`);\r
\r
console.log(Router.navigate("/dashboard", { user: "Swadeep" }));\r
console.log(Router.navigate("/study/javascript", { topic: "001_001 Module" }));\r
\r
// ─── 5. OFFLINE-FIRST CLIENT STORAGE PERSISTENCE MODEL ───────────\r
console.log("");\r
console.log("5. Offline Cache & Storage Synchronization Model:");\r
\r
class OfflineStorageManager {\r
  constructor(storageKey) {\r
    this.storageKey = storageKey;\r
    this.memoryCache = new Map();\r
  }\r
\r
  save(key, data) {\r
    const record = { data, savedAt: new Date().toISOString() };\r
    this.memoryCache.set(key, record);\r
    console.log(\`Cached item '\${key}' for instant offline recovery.\`);\r
  }\r
\r
  get(key) {\r
    return this.memoryCache.get(key) || null;\r
  }\r
}\r
\r
const offlineCache = new OfflineStorageManager("APP_OFFLINE_CACHE");\r
offlineCache.save("last_topic", { id: 0, name: "What is JavaScript" });\r
console.log("Retrieved Cached State:", offlineCache.get("last_topic"));\r
\r
console.log("");\r
console.log("✓ All 5 Topic 1 practical examples executed successfully.");\r
`;function ee(){const s=o.useRef([]);o.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const t=n=>{n&&!s.current.includes(n)&&s.current.push(n)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 1"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"Role of JavaScript in Modern Web Development"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Understand how JavaScript powers modern Single Page Applications (SPAs), reactive state rendering, asynchronous cloud communications, and universal multi-platform architectures."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Architectural Role"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-4",children:"In modern web engineering, JavaScript is the dynamic behavioral engine that brings static HTML documents and CSS stylesheets to life. Rather than merely validating form fields as it did in the 1990s, JavaScript today orchestrates the entire application lifecycle: client-side routing, optimistic UI updates, real-time bidirectional WebSocket messaging, progressive caching, and offline synchronization."}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["With the rise of ",e.jsx("strong",{className:"text-sky-300",children:"Single Page Applications (SPAs)"})," and hybrid Server-Side Rendering (SSR) frameworks like Next.js, JavaScript executes ubiquitously on both client browsers and cloud edge servers. The application state lives in memory, allowing users to interact with enterprise dashboards, maps, and real-time feeds without the jarring white-screen flickers of traditional multi-page reloads."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Naihati Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Tuhina"})," asked why modern websites feel as smooth and snappy as native desktop software like VS Code. Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated how JavaScript intercepts user navigation via the ",e.jsx("code",{children:"HTML5 History API"}),", fetches lightweight JSON payloads over ",e.jsx("code",{children:"fetch()"})," in the background, and dynamically patches only the modified sections of the DOM without re-downloading entire HTML pages."]})]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Traditional MPA vs Modern JavaScript SPA Architecture"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"MPA vs SPA Architecture",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"spaGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#0369a1",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"mpaGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#881337",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"Evolution: Multi-Page Web vs Modern Dynamic JavaScript Architecture"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{width:"375",height:"190",rx:"12",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("text",{x:"187",y:"24",fill:"#fb7185",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Traditional MPA (Server Round-Trip)"}),e.jsx("rect",{x:"20",y:"42",width:"335",height:"35",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"64",fill:"#fda4af",fontSize:"11",children:"1. User Clicks Link → Full HTTP Request to Server"}),e.jsx("rect",{x:"20",y:"85",width:"335",height:"35",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"107",fill:"#fda4af",fontSize:"11",children:"2. Full Page HTML/CSS Re-parsed (White Screen Flash)"}),e.jsx("rect",{x:"20",y:"128",width:"335",height:"42",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"146",fill:"#f43f5e",fontSize:"10",fontWeight:"bold",children:"❌ Consequence: High latency, lost client state & heavy load"}),e.jsx("text",{x:"30",y:"161",fill:"#94a3b8",fontSize:"9",children:"Entire DOM discarded and rebuilt on every click"})]}),e.jsxs("g",{transform:"translate(445, 50)",children:[e.jsx("rect",{width:"375",height:"190",rx:"12",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"187",y:"24",fill:"#38bdf8",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Modern SPA (Client-Side JS State Engine)"}),e.jsx("rect",{x:"20",y:"42",width:"335",height:"35",rx:"6",fill:"#0f172a",stroke:"#0284c7"}),e.jsx("text",{x:"30",y:"64",fill:"#7dd3fc",fontSize:"11",children:"1. User Clicks Link → Intercepted by JS Router"}),e.jsx("rect",{x:"20",y:"85",width:"335",height:"35",rx:"6",fill:"#0f172a",stroke:"#0284c7"}),e.jsx("text",{x:"30",y:"107",fill:"#7dd3fc",fontSize:"11",children:"2. Asynchronous JSON Fetch + Targeted DOM Mutation"}),e.jsx("rect",{x:"20",y:"128",width:"335",height:"42",rx:"6",fill:"url(#spaGrad)",stroke:"#0369a1"}),e.jsx("text",{x:"30",y:"146",fill:"#f0f9ff",fontSize:"10",fontWeight:"bold",children:"✓ Benefit: Instant navigation, zero flicker & cached state"}),e.jsx("text",{x:"30",y:"161",fill:"#bae6fd",fontSize:"9",children:"Maintains 60fps buttery smooth desktop app experience"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.2: Contrast between server-side page cycling and modern JavaScript reactive state management."})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Core Ecosystem Roles & Production Technical Stack"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"JavaScript serves as the unifying language across all architectural tiers of the modern web stack. By mastering the core runtime primitives, engineers can architect solutions spanning micro-frontends, serverless backends, and offline-first mobile apps."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Domain / Tier"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Primary Role of JavaScript"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Industry Technologies"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Key Engineering Metric"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"1. Frontend UI / SPA"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Reactive state management, Virtual DOM diffing & component orchestration"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"React 19, Vite, Tailwind CSS, Vue, Svelte"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Time To Interactive (TTI) < 1.5s"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"2. Server-Side / APIs"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"High-throughput REST/GraphQL microservices & SSR rendering"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Node.js, Fastify, Express, Next.js, Bun"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"High concurrent I/O throughput"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"3. Mobile & Desktop"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Single codebase driving native iOS/Android views & desktop windows"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"React Native, Electron, Tauri, Capacitor"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"90%+ cross-platform code reuse"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"4. Real-Time Streaming"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Bidirectional peer-to-peer data channels & binary media streams"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"WebSockets, WebRTC, Server-Sent Events (SSE)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Sub-50ms latency synchronization"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Security & Architectural Caveats"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Client Secrets Exposure:"})," Never bundle private database connection strings or secret API keys in client JavaScript."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"XSS Vulnerabilities:"})," Using ",e.jsx("code",{children:"innerHTML"})," with unescaped user data allows malicious script injection. Always prefer ",e.jsx("code",{children:"textContent"})," or DOM sanitizers."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Over-Hydration Overhead:"})," Sending massive JavaScript bundles for simple static content degrades mobile performance. Use selective hydration or static site generation where appropriate."]})]})]})]})}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(x,{initialCode:Z,title:"RoleOfJavascriptInModernWebDevelopmentDemo.js"})})]}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Synchronous Blocking Data Processing"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Executing heavy array calculations on the main UI thread causes frame drops and makes input buttons completely unresponsive."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: Freezes the UI on large datasets
function processTransactions(items) {
  for (let i = 0; i &lt; 5000000; i++) {
    // Heavy CPU calculation on main thread!
  }
}`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: Chunked / Worker Asynchronous Task"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Offload heavy computation to dedicated Web Workers or chunk tasks using ",e.jsx("code",{children:"requestIdleCallback"})," to preserve 60fps UI responsiveness."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Non-blocking worker offloading
const worker = new Worker("worker.js");
worker.postMessage({ items: dataset });
worker.onmessage = (e) =&gt; updateUI(e.data); // Smooth!`})]})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"AbortSignal.timeout() for Resilient API Resilience"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["Standardized in modern JavaScript, ",e.jsx("code",{children:"AbortSignal.timeout(ms)"})," allows you to automatically cancel hanging network requests and teardown event listeners without cumbersome ",e.jsx("code",{children:"setTimeout"})," cleanup boilerplate."]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Instant 3-Second Timeout with Native AbortSignal
async function fetchWithDeadline(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
  return await res.json();
}`})})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:"Why do enterprise web architectures (like Netflix or Airbnb) increasingly choose Server-Side Rendering (SSR) or Static Site Generation (SSG) over pure Client-Side Rendering (CSR) for initial page loads?"}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:"💡 Hint: Focus on Core Web Vitals (Largest Contentful Paint - LCP), search engine web crawler indexing, and mobile cellular data bandwidth savings!"})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(h,{title:"Frequently Asked Questions · Role of JavaScript in Modern Web Development",subtitle:"Explore 25+ comprehensive questions on SPAs, SSR, security, and full-stack architectures",questions:X})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(m,{content:Y,title:"JavaScript Master Note · Role of JavaScript in Modern Web Development",downloadFileName:"001_001_getting-started-with-javascript-topic1-note.txt"})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(u,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I emphasize that learning JavaScript is not just learning syntax — it is mastering the universal runtime that connects user interfaces to databases, cloud functions, and mobile devices. Understand the client-server boundary deeply."})})]})]})}const be=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})),te=[{question:"What are the roles of HTML, CSS, and JavaScript in web applications?",shortAnswer:"HTML provides structure, CSS handles styling and layout, and JavaScript provides dynamic behavior and logic.",explanation:"HTML builds the semantic document tree (DOM), CSS dictates presentation and responsiveness, and JavaScript manages state, user events, and asynchronous data updates.",hint:"Structure (HTML) + Style (CSS) + Behavior (JavaScript).",level:"basic",codeExample:`// HTML: <h1 id='title'>Hello</h1>
// CSS: #title { color: #f59e0b; }
// JS: document.getElementById('title').textContent = 'Welcome';`},{question:"What is the Critical Rendering Path (CRP)?",shortAnswer:"The sequence of steps the browser takes to parse HTML/CSS and paint pixels on screen.",explanation:"CRP consists of DOM construction → CSSOM construction → Render Tree creation → Layout calculation → Paint → GPU Composite.",hint:"DOM + CSSOM → Render Tree → Layout → Paint.",level:"intermediate",codeExample:"// Optimizing the CRP ensures First Contentful Paint (FCP) occurs under 1 second"},{question:"What is the difference between <script>, <script defer>, and <script async>?",shortAnswer:"Normal scripts block HTML parsing; defer executes after parsing in order; async executes the moment downloaded without order.",explanation:"Default scripts block parsing immediately. Defer downloads in parallel and executes after DOM parsing completes. Async downloads in parallel and executes immediately upon download.",hint:"Defer = in-order after DOM parse; Async = instant execution without order.",level:"intermediate",codeExample:`<!-- Preferred modern script tag -->
<script src='app.js' defer><\/script>`},{question:"Why does placing scripts at the bottom of <body> or using 'defer' prevent errors?",shortAnswer:"It ensures the DOM elements already exist before the JavaScript code tries to access them.",explanation:"If a script runs in <head> without defer, document.getElementById() returns null, causing TypeError when attaching event listeners.",hint:"DOM elements must exist before JS querySelectors find them.",level:"basic",codeExample:`// Head without defer:
document.getElementById('btn').onclick = ...; // TypeError: null has no properties`},{question:"What is Layout Thrashing (Forced Synchronous Layout)?",shortAnswer:"When JavaScript alternates reading and writing layout properties, forcing continuous costly browser reflows.",explanation:"Reading element.offsetHeight right after setting element.style.width forces the browser to synchronously recalculate layout on the spot, causing UI stutter.",hint:"Alternating DOM reads and DOM writes in a tight loop.",level:"advanced",codeExample:"// Bad: for (let el of items) { el.style.width = el.offsetWidth + 10 + 'px'; }"},{question:"How does DocumentFragment optimize DOM insertion performance?",shortAnswer:"It allows batching multiple DOM nodes off-screen and appending them in a single reflow operation.",explanation:"Appending 100 elements directly to the document triggers up to 100 reflows. Appending them to a DocumentFragment and inserting the fragment triggers only 1 reflow.",hint:"Off-screen DOM container that evaporates upon insertion.",level:"intermediate",codeExample:`const frag = document.createDocumentFragment();
frag.appendChild(el1);
frag.appendChild(el2);
parent.appendChild(frag);`},{question:"What is the Render Tree in browser engine architecture?",shortAnswer:"The combination of DOM and CSSOM containing only visible elements that require layout and paint.",explanation:"Elements with display: none and <head> tags are excluded from the Render Tree because they do not occupy visual space or pixels.",hint:"Visible DOM nodes + matching CSSOM style rules.",level:"advanced",codeExample:"// display: none removes nodes from the Render Tree; visibility: hidden remains in Render Tree"},{question:"What is the difference between Reflow and Repaint?",shortAnswer:"Reflow recalculates geometry/layout; Repaint redraws colors/pixels without changing element dimensions.",explanation:"Changing width, margin, or font-size triggers Reflow + Repaint. Changing background-color or color triggers only Repaint (which is significantly cheaper).",hint:"Reflow = geometry change; Repaint = visual color/border change.",level:"intermediate",codeExample:`el.style.color = 'blue'; // Repaint only
el.style.width = '200px'; // Reflow + Repaint`},{question:"How do CSS Custom Properties (Variables) interact with JavaScript?",shortAnswer:"JS can dynamically read and mutate CSS variables at runtime using getPropertyValue and setProperty.",explanation:"Mutating root CSS variables allows instantaneous, zero-reflow theme switching across entire web applications with pure CSS cascade reactivity.",hint:"document.documentElement.style.setProperty('--color', val).",level:"intermediate",codeExample:"document.documentElement.style.setProperty('--primary', '#38bdf8');"},{question:"What is the DOMContentLoaded event versus the window.onload event?",shortAnswer:"DOMContentLoaded fires when HTML/DOM is parsed; load fires after all images, styles, and subresources finish loading.",explanation:"DOMContentLoaded is ideal for initializing UI scripts quickly. Window load waits for all heavy external assets (images, stylesheets, iframes) to complete.",hint:"DOMContentLoaded = DOM ready; load = All images & assets ready.",level:"basic",codeExample:"document.addEventListener('DOMContentLoaded', () => console.log('DOM is ready!'));"},{question:"What is CSS Specificity and how does element.style override stylesheet rules?",shortAnswer:"Inline styles set by JS have a specificity score of (1,0,0,0), overriding IDs, classes, and tag selectors.",explanation:"To override an inline style from external CSS, the !important directive is required. Best practice is to toggle CSS class names rather than setting inline styles.",hint:"Inline JS style > ID selector > Class selector > Tag selector.",level:"intermediate",codeExample:"el.classList.add('active'); // Better than el.style.color = 'red'"},{question:"How do modern UI libraries (React/Vue) prevent manual DOM manipulation?",shortAnswer:"By maintaining state-driven declarative component trees that automatically reconcile and patch the DOM.",explanation:"Instead of manually writing getElementById and appendChild, developers update component state, and the framework updates the corresponding DOM nodes automatically.",hint:"UI = f(State). Frameworks handle DOM reconciliation.",level:"basic",codeExample:`const [count, setCount] = useState(0);
// React reconciles DOM when count changes`},{question:"What is the transform and opacity CSS optimization for 60fps animations?",shortAnswer:"They trigger neither Reflow nor Repaint; the browser composites them directly on the GPU.",explanation:"Animating top/left triggers expensive Reflow on CPU main thread. Animating transform: translate() runs on GPU compositor thread, guaranteeing 60fps.",hint:"Animate transform and opacity for GPU hardware acceleration.",level:"advanced",codeExample:`/* 60fps hardware accelerated */
.card { transform: translateY(-10px); transition: transform 0.3s; }`},{question:"What is the CSSOM (CSS Object Model)?",shortAnswer:"The browser's internal tree representation of CSS rules and computed selector styles.",explanation:"Like the DOM for HTML, the CSSOM maps all stylesheets, media queries, and rules to calculate the exact computed style for each element.",hint:"The tree structure of CSS rules used to style DOM elements.",level:"advanced",codeExample:`const computed = window.getComputedStyle(element);
console.log(computed.backgroundColor);`},{question:"What is Event-Driven Architecture in the browser?",shortAnswer:"JavaScript registers listeners that react to user inputs, timers, or network responses asynchronously.",explanation:"The browser waits idle until an event (click, keydown, scroll, fetch response) is pushed to the event loop, triggering registered callback functions.",hint:"Publish/Subscribe event model between user and DOM.",level:"basic",codeExample:"window.addEventListener('resize', () => console.log('Viewport resized'));"},{question:"What is the difference between element.innerHTML and element.textContent?",shortAnswer:"innerHTML parses strings as HTML tags (security risk); textContent sets raw text safely without HTML parsing.",explanation:"textContent is faster, causes no HTML tokenization, and is immune to Cross-Site Scripting (XSS) attacks.",hint:"textContent = safe raw text; innerHTML = parsed HTML markup.",level:"basic",codeExample:"el.textContent = '<b>Not Bold</b>'; // Displays raw tag text safely"},{question:"What is the difference between visibility: hidden and display: none?",shortAnswer:"visibility: hidden retains physical layout space; display: none removes the element from the Render Tree completely.",explanation:"display: none triggers a reflow and paint when toggled. visibility: hidden triggers only a repaint because layout geometry remains identical.",hint:"display: none = no layout space; visibility: hidden = invisible but keeps space.",level:"basic",codeExample:"// display: none removes from Render Tree; visibility: hidden preserves box dimensions"},{question:"What are CSS Houdini Paint Worklets?",shortAnswer:"JavaScript code that hooks directly into the browser's native rendering engine to draw custom CSS backgrounds.",explanation:"Houdini APIs allow developers to extend CSS with custom procedural graphics and layouts executed directly on the render pipeline.",hint:"Custom procedural graphics running in the browser paint pipeline.",level:"expert",codeExample:"CSS.paintWorklet.addModule('my-paint-worklet.js');"},{question:"What is requestAnimationFrame and why is it preferred over setInterval for animations?",shortAnswer:"It synchronizes animation callbacks with the browser's native display refresh rate (typically 60Hz/120Hz).",explanation:"requestAnimationFrame automatically pauses when browser tabs are inactive, eliminating CPU waste and screen tearing associated with setInterval.",hint:"Synchronized with monitor V-Sync and display refresh cycle.",level:"advanced",codeExample:`function animate() {
  updatePosition();
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);`},{question:"How does the 'async' attribute handle script dependency order?",shortAnswer:"It does not guarantee order; whichever script finishes downloading first executes first.",explanation:"If scriptB.js depends on scriptA.js and both are loaded with async, scriptB may execute before scriptA if it finishes downloading earlier, causing reference errors.",hint:"Async scripts execute out of order based on network download speed.",level:"intermediate",codeExample:"<!-- If script2 depends on script1, DO NOT use async! Use defer instead. -->"},{question:"What is the BEM (Block Element Modifier) CSS naming methodology in JS components?",shortAnswer:"A structured naming convention that creates modular, collision-free CSS class names (e.g. .card__title--active).",explanation:"BEM clarifies component relationships and prevents specificity wars when toggling modifier classes with JavaScript.",hint:"Block__Element--Modifier naming pattern.",level:"basic",codeExample:"card.classList.toggle('card__header--highlighted');"},{question:"What is CSS Modules / Scoped CSS in modern build tools?",shortAnswer:"Build-time tooling that generates unique hashed class names to guarantee zero CSS style leakage across components.",explanation:"Instead of global class names, Vite/Webpack hash classes (e.g. .title_a8f3b), allowing components to use simple class names without collisions.",hint:"Scoped component styles with build-time class name hashing.",level:"intermediate",codeExample:`import styles from './Card.module.css';
card.className = styles.header;`},{question:"What is a 'Pure CSS' vs 'JS-Driven' Animation tradeoff?",shortAnswer:"CSS animations are declarative and GPU-optimized; JS animations allow dynamic physics, spring math, and runtime interaction.",explanation:"Simple transitions should be handled by CSS for maximum frame rate; complex gesture-driven drag or canvas physics require JavaScript.",hint:"CSS = declarative GPU transitions; JS = complex stateful physics animations.",level:"intermediate",codeExample:"/* CSS handles simple hover transitions effortlessly */"},{question:"What is progressive enhancement versus graceful degradation?",shortAnswer:"Progressive enhancement starts with basic HTML/CSS and adds JS features; graceful degradation builds for modern JS with fallbacks.",explanation:"Progressive enhancement ensures all users have access to core content even if JavaScript fails or is disabled in the browser.",hint:"Build solid HTML/CSS base → Enhance with JS superpowers.",level:"basic",codeExample:"// Functional HTML form works without JS; enhanced with AJAX when JS is active"},{question:"What is the Role of Accessibility (A11y) when JavaScript modifies the DOM?",shortAnswer:"JS must manage focus, keyboard navigation, and ARIA live regions so screen readers recognize dynamic updates.",explanation:"When injecting dynamic modals or error toasts, JavaScript must set aria-live, manage tabindex, and trap keyboard focus for assistive technologies.",hint:"Dynamic DOM updates must update ARIA attributes and focus state.",level:"advanced",codeExample:`el.setAttribute('aria-expanded', 'true');
el.focus();`}],ne=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [2]: How HTML, CSS, and JavaScript Work Together\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- The Web Platform Triad:\r
  1. HTML (HyperText Markup Language): The structural skeleton defining elements, \r
     semantics, forms, tables, and document hierarchies.\r
  2. CSS (Cascading Style Sheets): The presentation layer defining colors, typography, \r
     flexbox/grid layouts, responsive breakpoints, and animations.\r
  3. JavaScript: The dynamic behavioral engine intercepting user interactions, mutating \r
     the DOM/CSSOM trees, handling business logic, and fetching data over network streams.\r
- The Critical Rendering Path (CRP):\r
  * Step 1: HTML bytes → Tokens → Nodes → DOM (Document Object Model) Tree.\r
  * Step 2: CSS bytes → Tokens → Nodes → CSSOM (CSS Object Model) Tree.\r
  * Step 3: DOM + CSSOM are combined into the Render Tree (visible elements only).\r
  * Step 4: Layout (Reflow) calculates precise geometry (x, y, width, height) of each box.\r
  * Step 5: Paint (Rasterization) fills pixels with colors, borders, images, and text.\r
  * Step 6: Composite merges distinct GPU layers onto the physical display.\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- Script Loading Mechanics:\r
  * Default (<script src="app.js">): HTML parser pauses immediately, downloads the script, \r
    compiles and executes it, and only then resumes HTML parsing.\r
  * Defer (<script src="app.js" defer>): Downloads in parallel with HTML parsing. \r
    Executes in guaranteed document order immediately after HTML parsing completes \r
    (before DOMContentLoaded).\r
  * Async (<script src="app.js" async>): Downloads in parallel with HTML parsing. \r
    Executes the exact moment download completes (can execute out of order).\r
- Layout Thrashing (Forced Synchronous Layout):\r
  Occurs when JS queries layout geometry (e.g. offsetHeight, getBoundingClientRect) \r
  immediately after modifying DOM styles, forcing the browser to compute Layout on the fly.\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] TypeError: Cannot read properties of null (reading 'addEventListener'): \r
    Thrown when a script placed in the HTML <head> attempts to access DOM elements \r
    before the parser has constructed them. Fix with 'defer' or 'DOMContentLoaded'.\r
[!] Flash of Unstyled Content (FOUC): Caused by executing DOM/CSS mutations after the \r
    initial paint.\r
[!] CSS Specificity Collisions: JS inline styles (element.style.color = "red") possess \r
    higher specificity than external CSS classes, making them difficult to override.\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- CSS Houdini Typed OM: Bypasses string-based style manipulation using CSSUnitValue \r
  (e.g., el.attributeStyleMap.set('opacity', CSS.number(0.5))), boosting animation performance.\r
- CSS Custom Property Reactivity: Mutate CSS variables directly in JS via \r
  document.documentElement.style.setProperty('--primary-color', '#f59e0b') for zero-reflow theming.\r
- DocumentFragment Batching: Assemble multiple DOM elements in an off-screen fragment \r
  before appending to the live document, reducing reflows to exactly 1.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Safe DOM Access with DOMContentLoaded\r
document.addEventListener("DOMContentLoaded", () => {\r
  const btn = document.getElementById("submit-btn");\r
  btn.addEventListener("click", () => console.log("Submitted"));\r
});\r
\r
Example 2: Batch DOM Injection via DocumentFragment\r
const fragment = document.createDocumentFragment();\r
["Swadeep", "Tuhina", "Abhronila"].forEach(name => {\r
  const li = document.createElement("li");\r
  li.textContent = name;\r
  fragment.appendChild(li);\r
});\r
document.getElementById("student-list").appendChild(fragment);\r
\r
Example 3: CSS Variable Dynamic Theming\r
function setAccentTheme(hexColor) {\r
  document.documentElement.style.setProperty("--accent-theme", hexColor);\r
}\r
\r
Example 4: Preventing Layout Thrashing\r
// Batch all reads first\r
const heights = cards.map(c => c.offsetHeight);\r
// Batch all writes\r
cards.forEach((c, i) => c.style.height = \`\${heights[i] + 10}px\`);\r
\r
Example 5: ClassList Toggle for State-Driven CSS\r
function toggleModal(isOpen) {\r
  const modal = document.getElementById("auth-modal");\r
  modal.classList.toggle("opacity-100", isOpen);\r
  modal.classList.toggle("pointer-events-none", !isOpen);\r
}\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+--------------------+---------------------+--------------------+--------------------+\r
| Script Attribute   | Download Timeline   | Execution Timing   | Blocks HTML Parser?|\r
+--------------------+---------------------+--------------------+--------------------+\r
| Default <script>   | Blocks Parsing      | Immediately        | YES (Full Pause)   |\r
| <script defer>     | Parallel (Async)    | After DOM Parsed   | NO                 |\r
| <script async>     | Parallel (Async)    | Instant on Load    | Only During Exec   |\r
| <script type=module| Parallel (Async)    | Deferred by default| NO                 |\r
+--------------------+---------------------+--------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: What is the difference between Reflow (Layout) and Repaint?\r
A1: Reflow recalculates the geometric dimensions and positions of elements on the page; \r
    Repaint redraws pixels (colors, visibility, backgrounds) without altering geometry.\r
\r
Q2: Why should scripts generally use the 'defer' attribute?\r
A2: 'defer' allows HTML parsing to complete without blocking, executes scripts in guaranteed \r
    order, and ensures the DOM is fully constructed before script evaluation.\r
\r
Q3: What causes 'Layout Thrashing' and how do you fix it?\r
A3: Alternating between reading layout properties (offsetWidth) and writing styles (style.width) \r
    in a loop; fix by batching all reads first, then batching all writes.\r
\r
Q4: What is the DOM and CSSOM?\r
A4: DOM (Document Object Model) is the tree representation of HTML elements; CSSOM is the tree \r
    representation of CSS rules and computed cascade styles.\r
================================================================================\r
`,re=`/**\r
 * Topic 2 Demo: How HTML, CSS, and JavaScript Work Together\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 2: HTML, CSS & JS TRIAD & RENDER ENGINE");\r
console.log("==================================================");\r
\r
// ─── 1. VIRTUAL DOM TREE CONSTRUCTION & STYLING ENGINE ───────────\r
console.log("");\r
console.log("1. Virtual DOM Tree Node Construction & CSS Mapping:");\r
\r
function createVirtualElement(tag, attributes = {}, styles = {}, children = []) {\r
  return {\r
    tag,\r
    attributes,\r
    styles,\r
    children,\r
    renderToString() {\r
      const styleAttr = Object.entries(this.styles)\r
        .map(([k, v]) => \`\${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: \${v}\`)\r
        .join("; ");\r
      \r
      const attrStr = Object.entries(this.attributes)\r
        .map(([k, v]) => \`\${k}="\${v}"\`)\r
        .join(" ");\r
\r
      const renderedChildren = this.children\r
        .map(c => typeof c === "string" ? c : c.renderToString())\r
        .join("");\r
\r
      return \`<\${this.tag} \${attrStr} style="\${styleAttr}">\${renderedChildren}</\${this.tag}>\`;\r
    }\r
  };\r
}\r
\r
const uiCard = createVirtualElement(\r
  "div",\r
  { id: "student-card-1", class: "lab-card" },\r
  { backgroundColor: "#0f172a", color: "#f59e0b", padding: "16px", borderRadius: "12px" },\r
  [\r
    createVirtualElement("h2", {}, { fontSize: "20px", margin: "0" }, ["Student: Swadeep"]),\r
    createVirtualElement("p", {}, { color: "#94a3b8" }, ["Center: Barrackpore Lab · Status: Active"])\r
  ]\r
);\r
\r
console.log("Constructed Virtual DOM Markup:");\r
console.log(uiCard.renderToString());\r
\r
// ─── 2. SCRIPT EXECUTION TIMELINE: NORMAL VS ASYNC VS DEFER ──────\r
console.log("");\r
console.log("2. Script Loading & Execution Timeline Simulator:");\r
\r
function simulateScriptLoadingStrategies() {\r
  const timeline = [\r
    {\r
      mode: "Classic <script>",\r
      htmlParsing: "Paused immediately while script downloads & executes",\r
      domReadyEffect: "Blocks DOM parsing (Render Blocking)",\r
      executionOrder: "Strict sequential document order",\r
      bestUse: "Legacy inline dependencies"\r
    },\r
    {\r
      mode: "<script defer>",\r
      htmlParsing: "Continues in parallel without interruption",\r
      domReadyEffect: "Executes right before DOMContentLoaded event",\r
      executionOrder: "Guaranteed document order across all deferred scripts",\r
      bestUse: "Standard production scripts that need full DOM access"\r
    },\r
    {\r
      mode: "<script async>",\r
      htmlParsing: "Continues in parallel during download, pauses briefly to execute",\r
      domReadyEffect: "Executes the instant downloaded (non-deterministic timing)",\r
      executionOrder: "First-come-first-served (no guaranteed order)",\r
      bestUse: "Independent analytics / tracking scripts (Google Analytics)"\r
    }\r
  ];\r
\r
  console.table(timeline);\r
}\r
\r
simulateScriptLoadingStrategies();\r
\r
// ─── 3. DYNAMIC CLASSLIST & THEME TOGGLE ENGINE ──────────────────\r
console.log("");\r
console.log("3. Dynamic ClassList & Theme Mutation Controller:");\r
\r
class ThemeController {\r
  constructor(initialTheme = "dark") {\r
    this.currentTheme = initialTheme;\r
    this.classes = new Set(["font-sans", "selection:bg-amber-500/30"]);\r
    this.applyTheme(initialTheme);\r
  }\r
\r
  applyTheme(theme) {\r
    this.currentTheme = theme;\r
    if (theme === "dark") {\r
      this.classes.delete("bg-white");\r
      this.classes.delete("text-slate-900");\r
      this.classes.add("bg-slate-950");\r
      this.classes.add("text-slate-100");\r
    } else {\r
      this.classes.delete("bg-slate-950");\r
      this.classes.delete("text-slate-100");\r
      this.classes.add("bg-white");\r
      this.classes.add("text-slate-900");\r
    }\r
    console.log(\`Theme switched to '\${theme}'. Active Root Classes:\`, Array.from(this.classes).join(" "));\r
  }\r
\r
  toggle() {\r
    this.applyTheme(this.currentTheme === "dark" ? "light" : "dark");\r
  }\r
}\r
\r
const themeEngine = new ThemeController("dark");\r
themeEngine.toggle();\r
themeEngine.toggle();\r
\r
// ─── 4. REFLOW & REPAINT BATCHER (AVOIDING LAYOUT THRASHING) ─────\r
console.log("");\r
console.log("4. Layout Thrashing Elimination (Batching DOM Reads/Writes):");\r
\r
// Bad Pattern: Alternating read and write triggers multiple synchronous reflows\r
function simulateLayoutThrashing(elementCount) {\r
  let simulatedReflowCount = 0;\r
  for (let i = 0; i < elementCount; i++) {\r
    // Read (querying geometry)\r
    const read = i * 10;\r
    // Write (mutating style immediately)\r
    simulatedReflowCount++; // Browser forced to recalculate layout\r
  }\r
  return simulatedReflowCount;\r
}\r
\r
// Good Pattern: Read all metrics first, then batch all DOM writes together\r
function simulateBatchedOperations(elementCount) {\r
  const reads = [];\r
  // Phase 1: Batch Reads\r
  for (let i = 0; i < elementCount; i++) {\r
    reads.push(i * 10);\r
  }\r
  // Phase 2: Batch Writes (Single reflow trigger)\r
  const singleReflowCount = 1;\r
  return { readsCompleted: reads.length, reflowsTriggered: singleReflowCount };\r
}\r
\r
console.log("Layout Thrashing Reflows (5 iterations):", simulateLayoutThrashing(5));\r
console.log("Optimized Batched Result:", simulateBatchedOperations(5));\r
\r
// ─── 5. DATA-DRIVEN COMPONENT RENDERER ───────────────────────────\r
console.log("");\r
console.log("5. Data-Driven Dynamic Student Grid Renderer:");\r
\r
const studentDataset = [\r
  { id: 101, name: "Swadeep", city: "Barrackpore", grade: "A+" },\r
  { id: 102, name: "Tuhina", city: "Naihati", grade: "A+" },\r
  { id: 103, name: "Abhronila", city: "Ichapur", grade: "A" }\r
];\r
\r
function renderStudentTable(students) {\r
  return students.map(s => {\r
    return {\r
      "Roll ID": s.id,\r
      "Candidate Name": s.name,\r
      "Training Center": s.city + " Lab",\r
      "Assessment Grade": s.grade,\r
      "Verification Status": "Certified (Coder & AccoTax)"\r
    };\r
  });\r
}\r
\r
console.log("Rendered Component Table:");\r
console.table(renderStudentTable(studentDataset));\r
\r
console.log("");\r
console.log("✓ All 5 Topic 2 practical examples executed successfully.");\r
`;function se(){const s=o.useRef([]);o.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const t=n=>{n&&!s.current.includes(n)&&s.current.push(n)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 2"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"How HTML, CSS, and JavaScript Work Together"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Master the Critical Rendering Path (CRP). Discover how the browser engine parses HTML into the DOM, CSS into the CSSOM, builds the Render Tree, computes Layout (Reflow), and coordinates with JavaScript for silky smooth 60fps execution."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & The Rendering Pipeline"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["A web application is a harmonious collaboration between three foundational pillars: ",e.jsx("strong",{className:"text-amber-300",children:"HTML (Semantic Structure)"}),", ",e.jsx("strong",{className:"text-sky-300",children:"CSS (Visual Presentation)"}),", and ",e.jsx("strong",{className:"text-emerald-300",children:"JavaScript (Dynamic Behavior)"}),". When a browser receives network bytes, it transforms raw text into structured object models: the DOM (Document Object Model) and the CSSOM (CSS Object Model)."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["JavaScript acts as the controller of these trees. It queries DOM nodes, reads computed geometry from the CSSOM, listens to user events, and applies targeted mutations. Understanding how script execution influences the ",e.jsx("strong",{className:"text-amber-300",children:"Critical Rendering Path"})," (and how loading attributes like ",e.jsx("code",{children:"defer"})," and ",e.jsx("code",{children:"async"})," operate) prevents common pitfalls like layout thrashing and render blocking."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Ichapur Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Abhronila"})," created an interactive button in the ",e.jsx("code",{children:"<head>"})," of an HTML document and received a confusing error: ",e.jsx("code",{children:"TypeError: Cannot read properties of null (reading 'addEventListener')"}),". Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," stepped through the browser parsing order to show that because the HTML parser had not yet encountered the ",e.jsx("code",{children:"<body>"}),", the button node did not exist in the DOM tree when the script ran. Adding the ",e.jsx("code",{children:"defer"})," attribute immediately solved the problem by delaying execution until DOM parsing completed."]})]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," The Critical Rendering Path (CRP) Architecture"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"Critical Rendering Path Pipeline",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"crpGrad1",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#b45309",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"crpGrad2",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#0284c7",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"crpGrad3",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"Browser Critical Rendering Path (CRP) & JavaScript Interaction"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{width:"130",height:"60",rx:"8",fill:"url(#crpGrad1)",stroke:"#f59e0b"}),e.jsx("text",{x:"65",y:"26",fill:"#fef3c7",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"HTML Bytes"}),e.jsx("text",{x:"65",y:"44",fill:"#fef3c7",fontSize:"10",textAnchor:"middle",children:"→ DOM Tree"})]}),e.jsxs("g",{transform:"translate(30, 130)",children:[e.jsx("rect",{width:"130",height:"60",rx:"8",fill:"url(#crpGrad2)",stroke:"#38bdf8"}),e.jsx("text",{x:"65",y:"26",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"CSS Bytes"}),e.jsx("text",{x:"65",y:"44",fill:"#e0f2fe",fontSize:"10",textAnchor:"middle",children:"→ CSSOM Tree"})]}),e.jsxs("g",{transform:"translate(200, 90)",children:[e.jsx("rect",{width:"150",height:"60",rx:"8",fill:"#1e293b",stroke:"#fbbf24",strokeWidth:"1.5"}),e.jsx("text",{x:"75",y:"24",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"JavaScript Engine"}),e.jsx("text",{x:"75",y:"42",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Mutates DOM & CSSOM"})]}),e.jsxs("g",{transform:"translate(390, 90)",children:[e.jsx("rect",{width:"130",height:"60",rx:"8",fill:"#1e293b",stroke:"#a855f7"}),e.jsx("text",{x:"65",y:"26",fill:"#d8b4fe",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Render Tree"}),e.jsx("text",{x:"65",y:"44",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"Visible Nodes Only"})]}),e.jsxs("g",{transform:"translate(560, 90)",children:[e.jsx("rect",{width:"110",height:"60",rx:"8",fill:"#1e293b",stroke:"#ec4899"}),e.jsx("text",{x:"55",y:"26",fill:"#f472b6",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Layout (Reflow)"}),e.jsx("text",{x:"55",y:"44",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:"x, y, w, h boxes"})]}),e.jsxs("g",{transform:"translate(710, 90)",children:[e.jsx("rect",{width:"110",height:"60",rx:"8",fill:"url(#crpGrad3)",stroke:"#10b981"}),e.jsx("text",{x:"55",y:"26",fill:"#ecfdf5",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Paint & Raster"}),e.jsx("text",{x:"55",y:"44",fill:"#d1fae5",fontSize:"9",textAnchor:"middle",children:"GPU Screen Pixels"})]}),e.jsx("path",{d:"M 160 80 L 200 110",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("path",{d:"M 160 160 L 200 130",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("path",{d:"M 350 120 L 390 120",stroke:"#fbbf24",strokeWidth:"2"}),e.jsx("path",{d:"M 520 120 L 560 120",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("path",{d:"M 670 120 L 710 120",stroke:"#ec4899",strokeWidth:"2"})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.3: The Critical Rendering Path showing how JavaScript interlocks with HTML and CSS compilation."})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Technical Specifications & Script Loading Rules"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-6",children:["When the browser encounters a ",e.jsx("code",{children:"<script>"})," tag, its execution behavior depends critically on whether ",e.jsx("code",{children:"defer"}),", ",e.jsx("code",{children:"async"}),", or module semantics are specified."]}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Script Strategy"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Download Behavior"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Execution Phase"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Recommended Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"Classic <script>"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Blocks HTML Parser completely during network download"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Executes immediately on spot"}),e.jsx("td",{className:"p-3 text-slate-400 font-sans",children:"Legacy scripts or scripts at end of <body>"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"<script defer>"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Downloads in parallel in background without blocking"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Executes in strict document order after DOM parsing"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Gold standard for all application bundle scripts"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"<script async>"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Downloads in parallel in background without blocking"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Executes immediately the moment downloaded (out of order)"}),e.jsx("td",{className:"p-3 text-sky-400 font-sans",children:"Independent analytics & tracking widgets"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-purple-400 font-bold",children:'<script type="module">'}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Downloads in parallel; deferred by default"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Strict mode scoped; executes after DOMContentLoaded"}),e.jsx("td",{className:"p-3 text-purple-400 font-sans",children:"Modern ES Module architectures with import/export"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls in DOM / CSS Interaction"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Layout Thrashing:"})," Querying geometry (",e.jsx("code",{children:"offsetWidth"}),") right after changing styles in a loop forces the engine into repeated synchronous reflows."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Flash of Unstyled Content (FOUC):"})," Injecting critical layout CSS via asynchronous JS causes a visible layout jump during page load."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Inline Style Specificity Wars:"})," Setting styles directly via ",e.jsx("code",{children:"el.style.color"})," overrides stylesheet rules, making dark mode transitions difficult."]})]})]})]})}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(x,{initialCode:re,title:"HowHtmlCssAndJavascriptWorkTogetherDemo.js"})})]}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Multiple Reflow Injections"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Appending elements one-by-one inside a loop forces the browser to recalculate layout on every iteration."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: 100 separate DOM reflows!
for (let i = 0; i < 100; i++) {
  const item = document.createElement("li");
  item.textContent = "Student " + i;
  list.appendChild(item); // Costly reflow!
}`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: DocumentFragment Batching"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Assemble items off-screen inside a ",e.jsx("code",{children:"DocumentFragment"})," and perform a single atomic DOM insertion."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Exactly 1 atomic DOM reflow
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
  const item = document.createElement("li");
  item.textContent = "Student " + i;
  fragment.appendChild(item);
}
list.appendChild(fragment); // Single reflow!`})]})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"CSS Variable Reactivity via documentElement.style.setProperty"})]})]}),e.jsx("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:"Instead of manually updating hundreds of DOM element inline styles, senior frontend engineers update root CSS custom properties. The browser recalculates styles across the entire tree efficiently with zero layout thrashing."}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Instant Dynamic Theming across the whole app
function applyUserBrandTheme(primaryHex, accentHex) {
  const root = document.documentElement;
  root.style.setProperty("--brand-primary", primaryHex);
  root.style.setProperty("--brand-accent", accentHex);
}`})})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:["Why do CSS animations on ",e.jsx("code",{children:"transform"})," and ",e.jsx("code",{children:"opacity"})," run smoothly at 60fps even when heavy JavaScript code is busy calculating on the main CPU thread?"]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:["💡 Hint: ",e.jsx("code",{children:"transform"})," and ",e.jsx("code",{children:"opacity"})," bypass both the Layout and Paint phases, running directly on the GPU Compositor thread!"]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(h,{title:"Frequently Asked Questions · How HTML, CSS, and JavaScript Work Together",subtitle:"Explore 25+ comprehensive questions on CRP, Reflow, Repaint, and script loading",questions:te})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(m,{content:ne,title:"JavaScript Master Note · How HTML, CSS, and JavaScript Work Together",downloadFileName:"001_001_getting-started-with-javascript-topic2-note.txt"})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(u,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I always teach students that writing high-performance JavaScript requires understanding the browser engine. Learn how the Critical Rendering Path works, and you will never write code that causes layout thrashing or stuttering animations."})})]})]})}const ve=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),ae=[{question:"Why should developers use a local HTTP server like Live Server instead of opening files directly via file:/// protocol?",shortAnswer:"Live Server provides a valid HTTP origin required for Fetch API, ES Modules, Service Workers, and WebSocket live reload.",explanation:"Opening files via file:/// assigns a null origin, triggering browser CORS security blocks whenever scripts attempt to fetch data or import ES modules.",hint:"file:// blocks CORS and ES module imports; http:// allows full Web API access.",level:"basic",codeExample:`// file:///path/index.html → Fetch fails with CORS error
// http://127.0.0.1:5500/index.html → Fetch succeeds!`},{question:"What is Visual Studio Code (VS Code) and why is it preferred for JavaScript development?",shortAnswer:"VS Code is a lightweight, extensible open-source editor with native JavaScript/TypeScript IntelliSense and debugging.",explanation:"Created by Microsoft, VS Code integrates an interactive terminal, Git version control, rich extensions (ESLint, Prettier, Live Server), and V8 debugging.",hint:"Microsoft open-source IDE with built-in JS IntelliSense and extension ecosystem.",level:"basic",codeExample:"// VS Code features automatic parameter hints and code completions"},{question:"How does the Live Server extension work under the hood?",shortAnswer:"It starts a local Node.js HTTP server and injects a WebSocket script into served HTML for automatic page reloads.",explanation:"When you save a file in VS Code, Live Server detects the change on disk and broadcasts a reload signal over the WebSocket connection to the browser.",hint:"Local HTTP server + WebSocket reload signal on file save.",level:"intermediate",codeExample:"<!-- Live Server injects this WebSocket reload snippet automatically -->"},{question:"What is the difference between Prettier and ESLint?",shortAnswer:"Prettier handles code formatting (style, indentation); ESLint analyzes code quality and catches bugs/anti-patterns.",explanation:"Prettier reformats code on save (semicolons, single vs double quotes). ESLint enforces syntax rules (no unused variables, no-var, strict equality).",hint:"Prettier = formatting aesthetics; ESLint = code correctness & bug prevention.",level:"basic",codeExample:"// ESLint warning: 'let x = 10' (never reassigned, use const instead)"},{question:"How do you open DevTools in modern web browsers?",shortAnswer:"Press F12, or press Ctrl + Shift + I (Windows/Linux) or Cmd + Option + I (macOS).",explanation:"Right-clicking anywhere on a webpage and selecting 'Inspect' also opens DevTools directly focused on that specific DOM element.",hint:"F12 or Ctrl + Shift + I.",level:"basic",codeExample:"// Opens Elements, Console, Sources, Network, and Memory tabs"},{question:"What is the function of the DevTools Console tab?",shortAnswer:"It serves as an interactive REPL to evaluate JavaScript expressions and view console output and runtime errors.",explanation:"Developers use the Console tab to execute ad-hoc code, inspect live object memory references, test functions, and diagnose script exceptions.",hint:"Read-Eval-Print-Loop (REPL) sandbox inside the browser.",level:"basic",codeExample:"console.log('Testing from DevTools Console');"},{question:"What is the function of the DevTools Network tab?",shortAnswer:"It monitors all incoming and outgoing network requests (HTML, CSS, JS, images, API calls) and their latency.",explanation:"The Network tab displays HTTP status codes (200, 404, 500), payload headers, response bodies, file sizes, and waterfall load timings.",hint:"Inspects HTTP requests, response headers, status codes, and latency waterfalls.",level:"intermediate",codeExample:"// Inspect fetch('/api/users') status code and JSON payload"},{question:"What is the function of the DevTools Sources tab?",shortAnswer:"It allows developers to view source files, set breakpoints, step through execution, and inspect scope variables.",explanation:"In the Sources tab, you can click on line numbers to pause execution at breakpoints, inspect Call Stack frames, and watch variable values change live.",hint:"Source code viewer, breakpoint manager, and step-through debugger.",level:"intermediate",codeExample:"// Setting a breakpoint pauses execution before the line runs"},{question:"What is a Hard Refresh (Ctrl + Shift + R) and why is it useful?",shortAnswer:"It forces the browser to bypass its local cache and re-download fresh HTML, CSS, and JS files from the server.",explanation:"During development, browsers often cache old script files. A hard refresh guarantees you are executing the exact latest code saved on disk.",hint:"Bypasses browser cache to fetch fresh script files.",level:"basic",codeExample:"// Shortcut: Ctrl + Shift + R (Windows) or Cmd + Shift + R (Mac)"},{question:"What are DevTools Local Overrides?",shortAnswer:"A feature allowing developers to edit JS/CSS files inside DevTools and persist the changes across page refreshes.",explanation:"DevTools saves your modified files into a selected local folder on your hard drive, allowing live debugging and prototyping without switching back to VS Code.",hint:"Persists browser DevTools edits to a local disk folder.",level:"advanced",codeExample:"// Sources tab → Overrides → Select folder for local persistence"},{question:"What is the purpose of the .vscode/settings.json file in a team repository?",shortAnswer:"It enforces identical editor configurations (tab spacing, format on save, linters) for all developers on the project.",explanation:"Committing workspace settings prevents git diff noise caused by different team members using conflicting tab sizes or formatting rules.",hint:"Repository-level VS Code editor configuration.",level:"intermediate",codeExample:'{\\n  \\"editor.tabSize\\": 2,\\n  \\"editor.formatOnSave\\": true\\n}'},{question:"What is Node.js and why is it needed in a frontend developer environment?",shortAnswer:"Node.js runs modern development toolchains: package managers (npm/pnpm), bundlers (Vite), and linters (ESLint).",explanation:"Even for purely client-side web development, Node.js powers development servers, transpilers (Babel/SWC), CSS preprocessors (Tailwind), and build pipelines.",hint:"Runtime engine powering npm, Vite, bundlers, and dev servers.",level:"intermediate",codeExample:"// $ npm install -D vite tailwindcss eslint"},{question:"What is npm (Node Package Manager)?",shortAnswer:"The default package manager and online registry for sharing and installing reusable JavaScript libraries.",explanation:"npm manages dependencies specified in package.json, allowing developers to install libraries (React, Lodash, Tailwind) with a single CLI command.",hint:"Dependency manager and package ecosystem for JavaScript.",level:"basic",codeExample:"// $ npm install lodash-es"},{question:"What is Emmet in VS Code?",shortAnswer:"A built-in productivity tool that expands shorthand CSS-like abbreviations into full HTML/CSS structures.",explanation:"Typing '!' and pressing Tab creates an HTML5 document skeleton. Typing 'ul>li*3' generates an unordered list with three list items instantly.",hint:"Shorthand syntax expansion for rapid HTML and CSS authoring.",level:"basic",codeExample:"// 'ul>li.item*3' expands to <ul> with 3 <li class='item'> tags"},{question:"What is the integrated terminal in VS Code?",shortAnswer:"A built-in command-line interface inside the editor running PowerShell, Bash, or Zsh.",explanation:"Opened via Ctrl + ~ (backtick), it lets developers run Git commands, npm scripts, and dev servers without switching between windows.",hint:"Ctrl + tilde (backtick) opens the terminal directly inside VS Code.",level:"basic",codeExample:"// Shortcut: Ctrl + tilde (backtick)"},{question:"How do you inspect mobile responsive layouts using Chrome DevTools?",shortAnswer:"Click the 'Toggle Device Toolbar' icon (Ctrl + Shift + M) to simulate mobile viewports and touch gestures.",explanation:"Device Mode allows testing viewport dimensions (iPhone, iPad, Pixel), throttling network speeds (3G/4G), and simulating CPU throttling.",hint:"Ctrl + Shift + M activates mobile device emulation.",level:"basic",codeExample:"// Simulates mobile screens, touch events, and slow 3G cellular networks"},{question:"What is the difference between 127.0.0.1 and localhost?",shortAnswer:"127.0.0.1 is the IPv4 loopback IP address; localhost is the domain name mapped to that loopback IP.",explanation:"Both point to your local machine, but localhost requires a DNS hosts file lookup, whereas 127.0.0.1 connects directly via IP.",hint:"127.0.0.1 = direct loopback IP; localhost = hostname alias.",level:"intermediate",codeExample:"// http://localhost:5500 and http://127.0.0.1:5500 connect to same local server"},{question:"What is the DevTools Lighthouse tab used for?",shortAnswer:"An automated audit tool that benchmarks Performance, Accessibility (A11y), Best Practices, and SEO.",explanation:"Lighthouse generates detailed scores (0-100) and actionable recommendations to optimize Core Web Vitals, page speed, and semantic markup.",hint:"Automated audit tool for Performance, SEO, and Accessibility.",level:"intermediate",codeExample:"// Generates a performance report card with Core Web Vitals metrics"},{question:"How does the 'Disable Cache' checkbox in the DevTools Network tab help during development?",shortAnswer:"It prevents the browser from loading cached assets as long as DevTools remains open.",explanation:"Checking this box guarantees every script and stylesheet is fetched fresh from the server on every reload while debugging.",hint:"Forces fresh asset downloads while DevTools is open.",level:"basic",codeExample:"// Network tab → Check 'Disable Cache'"},{question:"What is Git integration in VS Code?",shortAnswer:"Built-in visual Source Control interface for staging, committing, branching, and pushing code to GitHub.",explanation:"VS Code highlights added, modified, and deleted lines in the gutter and provides side-by-side diff views for resolving merge conflicts.",hint:"Source Control panel on the left sidebar.",level:"basic",codeExample:"// Visual Git commit, branch, and diff viewer"},{question:"What is an .editorconfig file?",shortAnswer:"A cross-IDE configuration file defining coding styles (indent size, charset, end-of-line) across different text editors.",explanation:"Helps maintain consistent styling between developers using VS Code, Sublime Text, WebStorm, or Vim on the same project.",hint:"Cross-editor standard configuration file.",level:"intermediate",codeExample:`[*]
indent_style = space
indent_size = 2
end_of_line = lf`},{question:"What is the DevTools Application / Storage tab used for?",shortAnswer:"Inspecting and modifying client-side storage: LocalStorage, SessionStorage, IndexedDB, Cookies, and Cache Storage.",explanation:"Developers can view stored JSON keys, clear cookies, test storage quotas, and inspect Service Worker registration statuses.",hint:"Manages LocalStorage, Cookies, IndexedDB, and Service Workers.",level:"intermediate",codeExample:"// Clear site data or inspect active JWT tokens in LocalStorage"},{question:"What is the purpose of JavaScript Source Maps (.map files)?",shortAnswer:"Maps minified/transpiled production code back to original human-readable source files for debugging in DevTools.",explanation:"When code is bundled with Vite or Babel, Source Maps allow DevTools to show exact line numbers and variables in your original TypeScript/ES6 files.",hint:"Translates minified bundle lines back to original source code in DevTools.",level:"advanced",codeExample:"//# sourceMappingURL=bundle.js.map"},{question:"How do you debug asynchronous code with async/await in VS Code debugger?",shortAnswer:"Set a breakpoint inside the async function and use 'Step Over' (F10) to trace promise resolution linearly.",explanation:"The VS Code debugger pauses before the await expression and resumes at the next line once the promise fulfills, making async debugging intuitive.",hint:"Set breakpoint → F10 Step Over through await expressions.",level:"advanced",codeExample:`async function load() {
  const res = await fetch(url); // Breakpoint pauses here
  const data = await res.json();
}`},{question:"What are Keyboard Shortcuts in VS Code that 10x developer productivity?",shortAnswer:"Ctrl+P (Quick Open file), Ctrl+Shift+F (Global Search), Alt+Up/Down (Move line), Ctrl+D (Multi-select word).",explanation:"Mastering editor navigation shortcuts eliminates repetitive mouse movements and accelerates code editing and refactoring.",hint:"Ctrl+P (open file), Ctrl+D (multi-cursor), Alt+Arrows (move line).",level:"basic",codeExample:"// Multi-cursor editing with Ctrl+D saves hours of refactoring time"}],oe=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [3]: Setting Up Environment: Browser, VS Code & Live Server\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- Purpose: Modern software engineering requires a standardized, deterministic, and \r
  efficient development setup.\r
- Core Developer Tooling Components:\r
  1. Visual Studio Code (VS Code): Industry-standard code editor with powerful IntelliSense, \r
     integrated terminal, debugging engine, and extensions ecosystem.\r
  2. Web Browsers & DevTools: Google Chrome / Microsoft Edge for running code, testing \r
     Console output, inspecting the DOM tree, and profiling network performance.\r
  3. Live Server Extension (Ritwick Dey): Local HTTP development server providing \r
     instant automatic reload over WebSocket connections upon file saves.\r
  4. Code Quality Tooling: Prettier (code formatter) and ESLint (static analysis linter).\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- Why file:// Protocol Fails Modern Web Development:\r
  * Security Origin (Origin: null): Browsers isolate local files opened via file:/// \r
    with a null origin, blocking cross-origin AJAX/Fetch requests.\r
  * ES Modules Blocked: <script type="module"> fails under file:// due to strict CORS rules.\r
  * Web Workers & Service Workers: Require a valid HTTP/HTTPS origin (e.g. http://127.0.0.1:5500).\r
- How Live Server Operates Internally:\r
  * Spawns a local Node.js HTTP server listening on port 5500.\r
  * Injects a lightweight client-side WebSocket script tag into every served HTML document.\r
  * Watches local disk files for changes via file system change watchers (fs.watch).\r
  * Upon file save, sends a reload message over the WebSocket, instructing the browser \r
    to reload the page without manual F5 refreshes.\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] CORS policy: Cross origin requests are only supported for protocol schemes: http, data, https.\r
    Occurs when attempting to fetch local JSON files from a file:/// URL. Fix: Use Live Server.\r
[!] Browser Cache Stale Script Trap: Browsers may serve cached versions of .js files. \r
    Use Hard Reload (Ctrl + Shift + R / Cmd + Shift + R) or Disable Cache in DevTools Network tab.\r
[!] Port Conflict: If port 5500 is occupied, Live Server automatically binds to 5501 or 5502.\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- VS Code Workspace Settings (.vscode/settings.json): Commit project-specific editor \r
  settings (tabSize: 2, formatOnSave: true) to ensure consistent code styles across all team members.\r
- DevTools Local Overrides: Edit and persist JavaScript and CSS changes directly inside \r
  Chrome DevTools without switching back to your editor.\r
- Emmet Abbreviations: Type '!' in an empty HTML file in VS Code to generate an instant, \r
  accessible HTML5 boilerplate.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Recommended VS Code settings.json\r
{\r
  "editor.tabSize": 2,\r
  "editor.formatOnSave": true,\r
  "editor.defaultFormatter": "esbenp.prettier-vscode",\r
  "files.autoSave": "afterDelay"\r
}\r
\r
Example 2: Recommended VS Code extensions.json\r
{\r
  "recommendations": [\r
    "ritwickdey.liveserver",\r
    "dbaeumer.vscode-eslint",\r
    "esbenp.prettier-vscode",\r
    "xabikos.javascriptsnippets"\r
  ]\r
}\r
\r
Example 3: Verifying HTTP Origin in JS\r
if (window.location.protocol === "file:") {\r
  console.warn("⚠️ Warning: Running via file://. Please launch via Live Server!");\r
}\r
\r
Example 4: Environment Variable Ingestion Simulation\r
const API_BASE = window.location.hostname === "localhost" \r
  ? "http://localhost:5000/api" \r
  : "https://api.codernaccotax.co.in/api";\r
\r
Example 5: DevTools Console Shortcut Checks\r
// In Chrome DevTools:\r
// $0 → returns currently selected DOM element\r
// $_ → returns result of last evaluated expression\r
// console.clear() → clears all console logs\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+----------------------+--------------------+---------------------+--------------------+\r
| Environment Mode     | Protocol           | CORS & Fetch Support| Live Reload Support|\r
+----------------------+--------------------+---------------------+--------------------+\r
| Local File Explorer  | file:///           | ❌ BLOCKED (null)   | ❌ Manual F5 only  |\r
| VS Code Live Server  | http://127.0.0.1   | ✓ Full Support      | ✓ WebSocket Auto   |\r
| Node.js CLI          | node app.js        | N/A (Direct OS IO)  | ✓ --watch mode     |\r
| Production Server    | https://...        | ✓ Secure Strict CORS| N/A (CDN / Cache)  |\r
+----------------------+--------------------+---------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: Why is Live Server necessary instead of double-clicking an HTML file?\r
A1: Live Server runs a local HTTP web server, allowing ES Modules, Fetch API, and CORS \r
    requests to function properly without browser security blocks.\r
\r
Q2: What is the purpose of Prettier and ESLint in a JavaScript project?\r
A2: Prettier enforces consistent code formatting (spacing, quotes, indentation); ESLint catches \r
    syntax errors, undeclared variables, and anti-patterns.\r
\r
Q3: What causes a CORS error when loading local files?\r
A3: The browser treats file:/// URLs as having an opaque 'null' origin, which violates the \r
    Same-Origin Policy for XMLHttpRequests and Fetch calls.\r
\r
Q4: What is DevTools and how do you open it?\r
A4: DevTools is the built-in browser developer suite for debugging; opened via F12, \r
    Ctrl + Shift + I (Windows), or Cmd + Option + I (Mac).\r
================================================================================\r
`,ie=`/**\r
 * Topic 3 Demo: Setting Up Environment: Browser, VS Code & Live Server\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 3: ENVIRONMENT SETUP & DEV WORKFLOW");\r
console.log("==================================================");\r
\r
// ─── 1. ENVIRONMENT CAPABILITY & RUNTIME CONFIG INSPECTOR ────────\r
console.log("");\r
console.log("1. Developer Environment Inspection:");\r
\r
function inspectDevelopmentEnvironment() {\r
  const isBrowser = typeof window !== "undefined";\r
  const userAgent = isBrowser ? navigator.userAgent : "Node.js Environment";\r
  const protocol = isBrowser && window.location ? window.location.protocol : "CLI";\r
  \r
  return {\r
    executionHost: isBrowser ? "Client Browser" : "Headless / Server Runtime",\r
    protocolType: protocol,\r
    isLocalServer: protocol.startsWith("http"),\r
    isDangerousFileProtocol: protocol === "file:",\r
    languageVersion: "ECMAScript 2024 / ESNext Supported",\r
    userAgentSnippet: userAgent.slice(0, 45) + "..."\r
  };\r
}\r
\r
console.log("Dev Environment Configuration Matrix:");\r
console.table([inspectDevelopmentEnvironment()]);\r
\r
// ─── 2. PROTOCOL SECURITY & CORS RESTRICTIONS (file:// vs http://) ──\r
console.log("");\r
console.log("2. Protocol Limitations Analysis (file:// vs http://localhost):");\r
\r
function analyzeProtocolSecurity(protocol) {\r
  const features = [\r
    { feature: "CORS Fetch Requests", fileProtocol: "❌ BLOCKED (CORS Error)", httpLocalServer: "✓ ALLOWED" },\r
    { feature: "ES Module (import/export)", fileProtocol: "❌ BLOCKED (Origin null)", httpLocalServer: "✓ ALLOWED" },\r
    { feature: "Service Workers / PWAs", fileProtocol: "❌ BLOCKED (Secure context required)", httpLocalServer: "✓ ALLOWED (localhost exception)" },\r
    { feature: "LocalStorage Persistence", fileProtocol: "⚠️ Unstable origin mapping", httpLocalServer: "✓ ISOLATED PER PORT" },\r
    { feature: "Live Reload (WebSockets)", fileProtocol: "❌ NOT SUPPORTED", httpLocalServer: "✓ SUPPORTED (Live Server)" }\r
  ];\r
\r
  console.table(features);\r
}\r
\r
analyzeProtocolSecurity();\r
\r
// ─── 3. LIVE SERVER WEBSOCKET HOT RELOAD SIMULATION ─────────────\r
console.log("");\r
console.log("3. VS Code Live Server WebSocket Sync Simulation:");\r
\r
class LiveServerSimulator {\r
  constructor(port = 5500) {\r
    this.port = port;\r
    this.clients = [];\r
    this.active = true;\r
    console.log(\`[Live Server] Serving at http://127.0.0.1:\${port}/\`);\r
  }\r
\r
  connectClient(clientName) {\r
    this.clients.push(clientName);\r
    console.log(\`[Live Server] Client '\${clientName}' connected via WebSocket\`);\r
  }\r
\r
  triggerFileChange(fileName) {\r
    console.log(\`[Live Server] File mutation detected on '\${fileName}'. Broadcasting reload signal...\`);\r
    this.clients.forEach(client => {\r
      console.log(\` → Hot Reload dispatched to browser client: \${client}\`);\r
    });\r
  }\r
}\r
\r
const devServer = new LiveServerSimulator(5500);\r
devServer.connectClient("Chrome DevTools (Swadeep)");\r
devServer.connectClient("Edge Browser (Tuhina)");\r
devServer.triggerFileChange("index.html");\r
\r
// ─── 4. CODE QUALITY & FORMATTING LINTER RULE VALIDATOR ──────────\r
console.log("");\r
console.log("4. VS Code ESLint & Prettier Code Rule Validator:");\r
\r
function validateCodeFormatting(codeSnippet) {\r
  const issues = [];\r
  \r
  if (codeSnippet.includes("var ")) {\r
    issues.push("ESLint rule: 'no-var' violated. Use 'let' or 'const' instead.");\r
  }\r
  if (!codeSnippet.endsWith(";")) {\r
    issues.push("Prettier rule: Missing terminating semicolon.");\r
  }\r
  if (codeSnippet.includes("==") && !codeSnippet.includes("===")) {\r
    issues.push("ESLint rule: 'eqeqeq' violated. Use strict equality '==='.");\r
  }\r
\r
  return {\r
    code: codeSnippet,\r
    status: issues.length === 0 ? "PASSED (Clean Production Quality)" : "FAILED (Linter Warnings)",\r
    warnings: issues\r
  };\r
}\r
\r
console.log("Testing Code Snippet 1:", validateCodeFormatting("var x = 10 == 10"));\r
console.log("Testing Code Snippet 2:", validateCodeFormatting("const student = 'Abhronila';"));\r
\r
// ─── 5. MULTI-ENVIRONMENT CONFIGURATION LOADER ───────────────────\r
console.log("");\r
console.log("5. Enterprise Multi-Environment Config Dispatcher:");\r
\r
function loadEnvironmentConfig(envName) {\r
  const configs = {\r
    development: {\r
      apiUrl: "http://localhost:5000/api",\r
      enableDebugLogs: true,\r
      center: "Barrackpore Lab (Dev Sandbox)"\r
    },\r
    staging: {\r
      apiUrl: "https://staging.codernaccotax.co.in/api",\r
      enableDebugLogs: true,\r
      center: "Naihati QA Testbed"\r
    },\r
    production: {\r
      apiUrl: "https://api.codernaccotax.co.in/api",\r
      enableDebugLogs: false,\r
      center: "Production High-Availability Cluster"\r
    }\r
  };\r
\r
  const selected = configs[envName] || configs.development;\r
  console.log(\`Loaded Environment Profile: [\${envName.toUpperCase()}]\`);\r
  console.table([selected]);\r
  return selected;\r
}\r
\r
loadEnvironmentConfig("development");\r
\r
console.log("");\r
console.log("✓ All 5 Topic 3 practical examples executed successfully.");\r
`;function le(){const s=o.useRef([]);o.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const t=n=>{n&&!s.current.includes(n)&&s.current.push(n)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 3"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"Setting Up Environment: Browser, VS Code & Live Server"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Construct a world-class professional development workspace. Configure Visual Studio Code, Prettier, ESLint, Chrome DevTools, and master why local HTTP servers are strictly required over direct file opening."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Developer Environment"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["A high-productivity engineering workflow rests on three interconnected tools: an intelligent code editor (",e.jsx("strong",{className:"text-amber-300",children:"VS Code"}),"), a modern browser with an advanced debugging engine (",e.jsx("strong",{className:"text-sky-300",children:"Chrome/Edge DevTools"}),"), and a local HTTP development server (",e.jsx("strong",{className:"text-emerald-300",children:"Live Server"}),")."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Many beginners make the mistake of double-clicking an HTML file, launching it with the ",e.jsx("code",{children:"file:///"})," protocol. This causes browsers to assign an opaque ",e.jsx("code",{children:"null"})," origin, which immediately blocks ES Module ",e.jsx("code",{children:"import/export"})," statements, Fetch API calls, and Web Workers due to Cross-Origin Resource Sharing (CORS) security rules. Live Server resolves this by spawning an internal HTTP server at ",e.jsx("code",{children:"http://127.0.0.1:5500"})," and injecting a WebSocket live reload listener."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Shyamnagar Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Debangshu"})," was building an ES module with ",e.jsx("code",{children:"import { utils } from './utils.js'"})," and got a red console error: ",e.jsx("em",{children:`"Access to script at 'file:///...' from origin 'null' has been blocked by CORS policy"`}),". Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated right-clicking the HTML file in VS Code and selecting ",e.jsx("strong",{children:'"Open with Live Server"'}),", instantly giving the project a proper HTTP origin and enabling hot-reloading on every file save."]})]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Live Server WebSocket Hot-Reload & Origin Architecture"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"Live Server vs File Protocol Architecture",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"lsGrad1",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"lsGrad2",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#881337",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"Development Protocol Comparison: file:/// vs Live Server (http://127.0.0.1:5500)"}),e.jsxs("g",{transform:"translate(30, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#fb7185",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"❌ Direct File Protocol (file:///)"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"35",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"62",fill:"#fca5a5",fontSize:"11",children:"Origin: null (CORS Security Violation)"}),e.jsx("rect",{x:"20",y:"85",width:"330",height:"35",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"107",fill:"#fca5a5",fontSize:"11",children:"ES Module imports & Fetch API: BLOCKED"}),e.jsx("rect",{x:"20",y:"130",width:"330",height:"35",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"152",fill:"#fca5a5",fontSize:"11",children:"Live Reload: ❌ Manual F5 required on every edit"})]}),e.jsxs("g",{transform:"translate(450, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"✓ VS Code Live Server (http://127.0.0.1:5500)"}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"35",rx:"6",fill:"#0f172a",stroke:"#059669"}),e.jsx("text",{x:"30",y:"62",fill:"#6ee7b7",fontSize:"11",children:"Origin: http://127.0.0.1:5500 (Valid HTTP Origin)"}),e.jsx("rect",{x:"20",y:"85",width:"330",height:"35",rx:"6",fill:"#0f172a",stroke:"#059669"}),e.jsx("text",{x:"30",y:"107",fill:"#6ee7b7",fontSize:"11",children:"ES Modules, Fetch, LocalStorage: ✓ 100% Working"}),e.jsx("rect",{x:"20",y:"130",width:"330",height:"35",rx:"6",fill:"url(#lsGrad1)",stroke:"#047857"}),e.jsx("text",{x:"30",y:"152",fill:"#ecfdf5",fontSize:"11",fontWeight:"bold",children:"Live Reload: ✓ Instant reload over WebSocket on save"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.4: Protocol security architecture explaining why local HTTP servers are mandatory for JavaScript engineering."})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Essential VS Code Configuration & Extension Stack"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"Setting up standard workspace configurations eliminates code formatting conflicts across development teams."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Tool / Extension"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Identifier"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Core Responsibility"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Recommended Setting"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-amber-400 font-bold",children:"Live Server"}),e.jsx("td",{className:"p-3 text-slate-400",children:"ritwickdey.LiveServer"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Local HTTP server with WebSocket hot-reloading"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Port: 5500, Custom Browser: Chrome"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"Prettier Formatter"}),e.jsx("td",{className:"p-3 text-slate-400",children:"esbenp.prettier-vscode"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Enforces deterministic indentation, quotes, and commas"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:'"editor.formatOnSave": true'})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-purple-400 font-bold",children:"ESLint Linter"}),e.jsx("td",{className:"p-3 text-slate-400",children:"dbaeumer.vscode-eslint"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Catches syntax bugs, undeclared variables, and code smells"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:'"eslint.validate": ["javascript"]'})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"JavaScript Snippets"}),e.jsx("td",{className:"p-3 text-slate-400",children:"xabikos.JavaScriptSnippets"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Accelerates authoring of ES6+ syntax patterns"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"clg → console.log(), nfn → Named function"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Environment Gotchas & Fixes"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Stale Browser Cache:"})," Browsers often serve cached JavaScript files. Always check ",e.jsx("strong",{children:'"Disable Cache"'})," in the DevTools Network tab while developing."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Live Server Port Collisions:"})," If port 5500 is occupied, Live Server silently shifts to 5501 or 5502. Ensure your API CORS whitelist accounts for dynamic ports."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Windows Line Endings (CRLF vs LF):"})," Configure Git and VS Code to use standard ",e.jsx("code",{children:"LF"})," line endings to avoid unexpected git diff churn."]})]})]})]})}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(x,{initialCode:ie,title:"SettingUpEnvironmentBrowserVsCodeLiveServerDemo.js"})})]}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Opening via file:/// Explorer"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Double-clicking files opens them with ",e.jsx("code",{children:"file:///"}),", which breaks ES Modules and Fetch calls due to null origin security blocks."]}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: file:///C:/Users/app/index.html
// Throws: CORS policy: Cross origin requests are only supported for http, https...`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: Serving via Local HTTP Loopback"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Always launch through Live Server or a local HTTP development server for complete Web API compliance and live reloading."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: http://127.0.0.1:5500/index.html
// Full Fetch, ES Module import/export, and LocalStorage capabilities enabled!`})]})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"VS Code Multi-Cursor Mastery & Emmet HTML Generation"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["In VS Code, pressing ",e.jsx("code",{children:"Ctrl + D"})," (or ",e.jsx("code",{children:"Cmd + D"}),") selects the next occurrence of the current word for simultaneous multi-line editing. In HTML files, typing ",e.jsx("code",{children:"!"})," and pressing ",e.jsx("code",{children:"Tab"})," generates a complete accessible HTML5 boilerplate in a fraction of a second."]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Emmet HTML Expansion Shorthand
// Type: 'ul.student-list>li.student-item*3{Student $}' + Tab
// Generates:
// <ul class="student-list">
//   <li class="student-item">Student 1</li>
//   <li class="student-item">Student 2</li>
//   <li class="student-item">Student 3</li>
// </ul>`})})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:"Why do modern web build tools (like Vite) use native ES Modules in development to provide sub-10ms hot-reloads, while traditional tools like Webpack had to rebuild massive bundled files on every save?"}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:["💡 Hint: Vite serves source code over native browser ES Module imports (",e.jsx("code",{children:'type="module"'}),"), letting the browser handle dependency graphs on demand without bundling!"]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(h,{title:"Frequently Asked Questions · Setting Up Environment: Browser, VS Code & Live Server",subtitle:"Explore 25+ comprehensive questions on IDE setups, DevTools shortcuts, and local HTTP servers",questions:ae})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(m,{content:oe,title:"JavaScript Master Note · Setting Up Environment: Browser, VS Code & Live Server",downloadFileName:"001_001_getting-started-with-javascript-topic3-note.txt"})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(u,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I have found that engineers who master their development environment code twice as fast with half the bugs. Configure your VS Code with formatOnSave and always launch your projects through Live Server."})})]})]})}const Se=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),ce=[{question:"What are the four primary ways to execute JavaScript?",shortAnswer:"1. DevTools Console, 2. Inline <script>, 3. External .js file, 4. ES Modules (<script type='module'>).",explanation:"DevTools is used for testing; inline scripts embed code in HTML; external scripts provide caching and maintainability; ES Modules offer scoped imports/exports.",hint:"Console, inline tags, external files, and ES module scripts.",level:"basic",codeExample:`<script src='app.js'><\/script>
<script type='module' src='main.js'><\/script>`},{question:"Why are external JavaScript files preferred over inline scripts?",shortAnswer:"They allow browser caching, clean separation of concerns, and reuse across multiple pages.",explanation:"External scripts can be minified, bundled, and cached by browsers and CDNs, reducing bandwidth and boosting page load speeds across multiple page visits.",hint:"Browser caching, cleaner HTML, and cross-page reusability.",level:"basic",codeExample:"<script src='bundle.js' defer><\/script>"},{question:"How does <script type='module'> differ from a standard <script> tag?",shortAnswer:"Modules have their own lexical scope, use strict mode by default, support import/export, and defer automatically.",explanation:"Unlike classic scripts that leak variables to window, top-level variables in an ES module are private to that module. They are also deferred by default.",hint:"Scoped variables, strict mode by default, and automatic defer.",level:"intermediate",codeExample:`<script type='module'>
  import { init } from './app.js';
  init();
<\/script>`},{question:"What does the browser DevTools Console REPL stand for?",shortAnswer:"Read-Eval-Print-Loop: Reads input, evaluates code, prints output, loops for next command.",explanation:"The Console REPL executes single or multi-line JavaScript statements within the active page's execution context, allowing instant testing.",hint:"Read → Eval → Print → Loop.",level:"basic",codeExample:"// Type in DevTools console: 10 + 20 → Outputs 30"},{question:"What is the 'nomodule' attribute used for on script tags?",shortAnswer:"It serves as a fallback script for legacy browsers that do not support modern ES modules.",explanation:"Modern browsers ignore scripts with nomodule and execute type='module'. Older browsers ignore type='module' and execute the nomodule fallback.",hint:"Fallback mechanism for legacy browsers without ES module support.",level:"intermediate",codeExample:`<script type='module' src='modern.js'><\/script>
<script nomodule src='legacy-fallback.js'><\/script>`},{question:"What is dynamic import() and when should you use it?",shortAnswer:"An asynchronous function that loads JavaScript modules on demand at runtime returning a Promise.",explanation:"Dynamic imports allow code-splitting, lazy-loading heavy components or charts only when a user clicks a button or navigates to a specific route.",hint:"Lazy-loading modules at runtime via Promise-based import().",level:"advanced",codeExample:`const module = await import('./heavyChart.js');
module.renderChart();`},{question:"What is the global scope pollution problem with classic scripts?",shortAnswer:"Variables declared with 'var' or function declarations attach directly to window, causing naming collisions.",explanation:"If two independent third-party scripts declare var config = {}, the second script overwrites the first. ES Modules and closures solve this problem.",hint:"Global window property collisions caused by var and top-level functions.",level:"intermediate",codeExample:`// Classic script:
var username = 'Swadeep';
console.log(window.username); // 'Swadeep' (Pollutes global window!)`},{question:"What is the purpose of the 'crossorigin' attribute on script tags?",shortAnswer:"Configures CORS credentials when loading external scripts from third-party CDNs.",explanation:"Adding crossorigin='anonymous' allows error logging in window.onerror with complete stack traces instead of generic 'Script error'.",hint:"Enables detailed error traces for third-party CDN scripts.",level:"advanced",codeExample:"<script src='https://cdn.example.com/lib.js' crossorigin='anonymous'><\/script>"},{question:"What is Subresource Integrity (SRI) in script tags?",shortAnswer:"A security feature that verifies the cryptographic hash of a CDN script before executing it.",explanation:"SRI uses the integrity attribute (e.g. integrity='sha384-...') to ensure that if a CDN is compromised, modified malicious code is blocked from running.",hint:"Cryptographic hash verification for external CDN scripts.",level:"advanced",codeExample:"<script src='lib.js' integrity='sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC' crossorigin='anonymous'><\/script>"},{question:"How does the browser evaluate multi-line code in DevTools Console?",shortAnswer:"Press Shift + Enter to create a new line without executing; press Enter on the final line to execute.",explanation:"Shift + Enter inserts a physical newline character, allowing developers to write complete multi-line functions, loops, and object literals.",hint:"Shift + Enter for newlines; Enter to execute.",level:"basic",codeExample:"// Shift + Enter creates clean multi-line code blocks in DevTools Console"},{question:"What is the difference between synchronous script execution and asynchronous script execution?",shortAnswer:"Synchronous halts HTML parsing until script completes; asynchronous downloads in background without pausing parsing.",explanation:"Synchronous scripts block the UI thread during download and execution. Asynchronous scripts (defer/async) permit continuous rendering.",hint:"Sync blocks HTML parser; async downloads in parallel.",level:"basic",codeExample:`<script src='app.js'><\/script> <!-- Sync -->
<script src='app.js' defer><\/script> <!-- Async download -->`},{question:"How can JavaScript inject another script dynamically at runtime?",shortAnswer:"By creating a <script> DOM element, setting its src, and appending it to document.head.",explanation:"Dynamic script injection is used by analytics tools, ad networks, and polyfills to load resources conditionally on the fly.",hint:"document.createElement('script') → appendChild(head).",level:"intermediate",codeExample:`const s = document.createElement('script');
s.src = 'widget.js';
document.head.appendChild(s);`},{question:"What is the $_ variable in Chrome DevTools Console?",shortAnswer:"A magic variable that returns the evaluated result of the previous console expression.",explanation:"If you run 25 * 4 (output 100), running $_ + 50 in the next console line yields 150 without re-typing.",hint:"$_ evaluates to the last returned console result.",level:"intermediate",codeExample:`> 25 * 4
< 100
> $_ + 50
< 150`},{question:"What is the $0 variable in Chrome DevTools Console?",shortAnswer:"A magic variable referencing the currently selected DOM node in the Elements panel.",explanation:"Clicking an element in the Elements tab and typing $0.style.color = 'red' in the Console mutates that specific element immediately.",hint:"$0 points to the currently inspected DOM element.",level:"basic",codeExample:"> $0.textContent = 'Updated via $0';"},{question:"What is the 'clear()' command in DevTools Console?",shortAnswer:"A utility function that clears all accumulated logs and outputs from the console panel.",explanation:"Typing clear() or pressing Ctrl + L (Windows) / Cmd + K (Mac) clears the console screen.",hint:"clear() or Ctrl + L clears the console.",level:"basic",codeExample:"> clear(); // Clears all console messages"},{question:"What happens if an external script tag has a syntax error?",shortAnswer:"The engine fails to compile that specific script, throws a SyntaxError, and continues parsing the rest of HTML.",explanation:"Syntax errors prevent that single script file from executing. Other independent scripts loaded separately will still attempt execution.",hint:"Compilation fails for that file; SyntaxError is logged.",level:"intermediate",codeExample:"// SyntaxError in file1.js does not prevent file2.js from executing"},{question:"How do you detect if a script is running inside a Web Worker or main thread?",shortAnswer:"Check if typeof window === 'undefined' and typeof importScripts === 'function'.",explanation:"Web Workers do not have access to the window object or DOM, but they do have self and WorkerGlobalScope.",hint:"Web Workers lack window and document objects.",level:"advanced",codeExample:"const isWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;"},{question:"What is the purpose of document.currentScript?",shortAnswer:"Returns the <script> element whose script is currently being processed by the browser.",explanation:"Useful for scripts that need to inspect their own data attributes (e.g. data-api-key) or identify their host CDN URL dynamically.",hint:"References the currently executing <script> tag.",level:"advanced",codeExample:"const apiKey = document.currentScript.getAttribute('data-api-key');"},{question:"What is the difference between IIFE and ES Modules for code privacy?",shortAnswer:"IIFE uses function closures to hide variables; ES Modules have native file-level lexical scope isolation.",explanation:"Before ES6, IIFE was the only way to avoid global scope pollution. ES Modules provide cleaner, standardized file-level encapsulation natively.",hint:"IIFE = function closure scope; ES Module = native file scope.",level:"intermediate",codeExample:`(function() { var secret = 1; })(); // IIFE
// vs ES Module: const secret = 1; (Private to file)`},{question:"What is Content Security Policy (CSP) and how does it restrict script execution?",shortAnswer:"An HTTP header that restricts which script sources, CDNs, and inline scripts are permitted to run in the browser.",explanation:"CSP mitigates XSS by blocking unauthorized inline <script> tags and disallowing eval() unless explicit nonces or hashes are provided.",hint:"HTTP header defining whitelisted script execution domains.",level:"expert",codeExample:"// Header: Content-Security-Policy: script-src 'self' https://trusted-cdn.com"},{question:"What is code minification and how does it impact script loading performance?",shortAnswer:"Removing whitespace, comments, and shortening variable names to reduce file download size over the network.",explanation:"Minified files (e.g. app.min.js) are up to 70% smaller, resulting in faster download times and reduced mobile cellular data consumption.",hint:"Shrinks file size by stripping whitespace and mangling identifiers.",level:"basic",codeExample:"// function add(a,b){return a+b} (Minified)"},{question:"What is Gzip / Brotli compression for JavaScript assets?",shortAnswer:"HTTP server-level byte compression algorithms that shrink script transfers by up to 80%.",explanation:"The web server compresses .js files into Brotli (.br) or Gzip (.gz), and the browser decompresses them automatically upon receipt.",hint:"Server-to-client HTTP byte compression.",level:"intermediate",codeExample:"// Content-Encoding: br (Brotli compression)"},{question:"How do modern build tools like Vite bundle JavaScript scripts for production?",shortAnswer:"They tree-shake unused code, transpile modern syntax, bundle modules, and inject content-hashed filenames.",explanation:"Vite outputs production assets with content hashes (e.g. app-8f3a1.js) to enable immutable long-term browser cache headers.",hint:"Tree-shaking + bundling + content-hashed cache busting.",level:"advanced",codeExample:"<!-- Built asset: <script src='/assets/app-9a7b2.js'><\/script> -->"},{question:"What happens when you pass a function to window.onerror?",shortAnswer:"It registers a global exception handler that catches uncaught runtime errors across the entire webpage.",explanation:"window.onerror receives the error message, source URL, line number, column number, and error object, allowing automated error tracking.",hint:"Global error logging hook in browser.",level:"advanced",codeExample:"window.onerror = (msg, url, line) => console.log('Global Error:', msg, line);"},{question:"What is the unhandledrejection event in browser JavaScript?",shortAnswer:"An event fired when a JavaScript Promise is rejected without an attached .catch() handler.",explanation:"Listening for unhandledrejection prevents silent async failures and allows developers to log unhandled Promise errors to monitoring servers.",hint:"Catches unhandled Promise rejections globally.",level:"advanced",codeExample:"window.addEventListener('unhandledrejection', (e) => console.error('Unhandled Promise:', e.reason));"}],de=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_001_getting-started-with-javascript]: Getting Started with JavaScript\r
TOPIC [4]: Running JavaScript in Browser Console & Script Files\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. TOPIC OVERVIEW & DETAILED CONCEPT DISCUSSION\r
--------------------------------------------------------------------------------\r
- Execution Pathways for JavaScript:\r
  1. Browser DevTools Console: A live REPL (Read-Eval-Print-Loop) for testing statements, \r
     inspecting DOM elements, and debugging runtime states instantly.\r
  2. Inline Scripts (<script> ... <\/script>): Embedding executable JS code directly inside \r
     the HTML document body or head.\r
  3. External Scripts (<script src="app.js"><\/script>): Referencing separate .js source \r
     files stored on disk or CDNs, allowing browser caching and clean separation of concerns.\r
  4. ES Modules (<script type="module" src="main.js">): Modern JavaScript module systems \r
     supporting native 'import' and 'export' syntax with strict mode enabled by default.\r
\r
2. IN-DEPTH TECHNICAL KNOW-HOW & ENGINE RUNTIME MECHANICS\r
--------------------------------------------------------------------------------\r
- Script Parsing & Execution Lifecycle:\r
  * Document Parsing Interruption: In classic <script>, the HTML parser halts completely \r
    while the browser fetches and executes the script.\r
  * Scope Isolation:\r
    - Classic scripts pollute the global 'window' namespace with var declarations and \r
      top-level function names.\r
    - ES Modules (type="module") possess their own file-level lexical scope; variables \r
      never leak into the global window object.\r
  * Execution Context Stack: Top-level scripts create the Global Execution Context (GEC), \r
    allocating global lexical environments and binding variables.\r
\r
3. EXCEPTIONS, CORNER CASES, COERCIONS & QUIRKS\r
--------------------------------------------------------------------------------\r
[!] TypeError: Cannot read properties of null: Occurs when a script in <head> queries \r
    DOM elements before the HTML parser has built the <body>. Fix: Use 'defer'.\r
[!] CORS block on file:// with ES Modules: <script type="module"> cannot load local files \r
    when opened directly from file explorer. Fix: Launch with Live Server (HTTP).\r
[!] Console Persistence: Code run in the DevTools Console is temporary and vanishes \r
    upon page reload unless preserved via DevTools Local Overrides.\r
\r
4. 💎 SPECIAL LANGUAGE FEATURES & SENIOR PRO SECRETS\r
--------------------------------------------------------------------------------\r
- Dynamic import() Function: Dynamically load JavaScript modules on demand at runtime \r
  (e.g., const { chart } = await import('./chart.js')) for massive bundle size reductions.\r
- DevTools $_ and $0 Magic: In the Console tab, $_ returns the value of the last evaluated \r
  expression, and $0 references the currently inspected DOM node.\r
- Script nomodule Fallback: Provide modern bundles to modern browsers (<script type="module">) \r
  and legacy bundles (<script nomodule>) to older browsers seamlessly.\r
\r
5. PRACTICAL ENTERPRISE USE-CASES & CODE EXAMPLES\r
--------------------------------------------------------------------------------\r
Example 1: Dynamic Script Injection\r
function injectScript(url) {\r
  return new Promise((resolve, reject) => {\r
    const script = document.createElement("script");\r
    script.src = url;\r
    script.onload = () => resolve(\`Loaded \${url}\`);\r
    script.onerror = () => reject(new Error(\`Failed to load \${url}\`));\r
    document.head.appendChild(script);\r
  });\r
}\r
\r
Example 2: ES Module Import / Export\r
// mathUtils.js:\r
export const add = (a, b) => a + b;\r
// app.js:\r
import { add } from "./mathUtils.js";\r
console.log("Sum:", add(10, 20));\r
\r
Example 3: Safe DOM Ready Listener\r
if (document.readyState === "loading") {\r
  document.addEventListener("DOMContentLoaded", initApp);\r
} else {\r
  initApp();\r
}\r
\r
Example 4: DevTools Console Tabular Profiling\r
const students = [\r
  { name: "Swadeep", lab: "Barrackpore", grade: "A+" },\r
  { name: "Tuhina", lab: "Naihati", grade: "A+" }\r
];\r
console.table(students, ["name", "grade"]);\r
\r
Example 5: Modern Dynamic Import with Async/Await\r
async function loadAnalytics() {\r
  const module = await import("./analytics.js");\r
  module.trackPageView("/home");\r
}\r
\r
6. COMPARATIVE SPECIFICATION CHEAT-SHEET\r
--------------------------------------------------------------------------------\r
+----------------------+--------------------+---------------------+--------------------+\r
| Execution Method     | Scope Encapsulation| Browser Caching     | Default Strict Mode|\r
+----------------------+--------------------+---------------------+--------------------+\r
| DevTools Console     | Global (window)    | ❌ None             | ❌ Sloppy by default|\r
| Inline <script>      | Global (window)    | ❌ Inlined in HTML  | ❌ Needs 'use strict|\r
| External .js file    | Global (window)    | ✓ Full HTTP Caching | ❌ Needs 'use strict|\r
| <script type=module> | ✓ Module Scoped    | ✓ Full HTTP Caching | ✓ STRICT BY DEFAULT|\r
+----------------------+--------------------+---------------------+--------------------+\r
\r
7. INTERVIEW & VIVA QUICK-FIRE KNOWLEDGE POINTS\r
--------------------------------------------------------------------------------\r
Q1: What are the advantages of external script files over inline scripts?\r
A1: External files enable browser HTTP caching, clean separation of concerns, easier \r
    code maintenance, and reuse across multiple HTML pages.\r
\r
Q2: How do ES Modules (<script type="module">) differ from classic scripts?\r
A2: ES Modules are scoped to the file (no global pollution), execute in strict mode by default, \r
    support import/export, and are deferred automatically without blocking HTML parsing.\r
\r
Q3: What is the DevTools Console REPL?\r
A3: Read-Eval-Print-Loop: It reads the user's input expression, evaluates it via the V8 engine, \r
    prints the result to the console, and loops waiting for the next input.\r
\r
Q4: What happens if an external script fails to load (404 error)?\r
A4: The browser fires an 'error' event on the script tag, logs a 404 network error in the Console, \r
    and halts execution of that script without crashing other independent scripts.\r
================================================================================\r
`,pe=`/**\r
 * Topic 4 Demo: Running JavaScript in Browser Console & Script Files\r
 * Module: 001_001_getting-started-with-javascript\r
 * Educator: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("==================================================");\r
console.log("TOPIC 4: RUNNING JS IN CONSOLE & SCRIPT FILES");\r
console.log("==================================================");\r
\r
// ─── 1. SCRIPT EXECUTION CONTEXT LIFECYCLE TRACKER ───────────────\r
console.log("");\r
console.log("1. Script Lifecycle & Execution Order Tracker:");\r
\r
const executionLog = [];\r
\r
function recordExecutionPhase(phaseName, description) {\r
  const entry = {\r
    timestamp: new Date().toISOString().split("T")[1].replace("Z", ""),\r
    phase: phaseName,\r
    detail: description,\r
    context: typeof window !== "undefined" ? "Browser Window" : "Node.js Environment"\r
  };\r
  executionLog.push(entry);\r
  console.log(\`[\${entry.timestamp}] \${phaseName}: \${description}\`);\r
}\r
\r
recordExecutionPhase("PARSING", "Initial HTML parser encounters <script> tag");\r
recordExecutionPhase("COMPILING", "V8 engine tokenizes and compiles script to bytecode");\r
recordExecutionPhase("EXECUTING", "Top-level synchronous JavaScript statements execute");\r
\r
// ─── 2. ES MODULE SCOPE VS GLOBAL SCOPE ENCAPSULATION ────────────\r
console.log("");\r
console.log("2. Scope Encapsulation: Classic Script vs ES Module:");\r
\r
// Classic script attaches to global window (Global Pollution)\r
// In ES Module (type="module"), top-level variables remain module-scoped!\r
const ModuleScopeSimulator = (function() {\r
  const privateModuleSecret = "BarrackporeLab_Encrypted_Key_2026";\r
  const publicApi = {\r
    courseName: "JS-PRO-101",\r
    getPublicGreeting: (name) => \`Welcome \${name} to Module Scope Sandbox!\`\r
  };\r
\r
  return {\r
    publicApi,\r
    isPrivateAccessible: typeof privateModuleSecret !== "undefined"\r
  };\r
})();\r
\r
console.log("Exported Public API:", ModuleScopeSimulator.publicApi);\r
console.log("Can outer scope access privateModuleSecret directly?:", typeof privateModuleSecret === "undefined" ? "NO (Protected by Lexical Closure)" : "YES");\r
\r
// ─── 3. PROMISE-BASED DYNAMIC SCRIPT INJECTION LOADER ────────────\r
console.log("");\r
console.log("3. Dynamic Script Injection Pipeline Simulation:");\r
\r
function simulateDynamicScriptLoader(scriptUrl, timeoutMs = 1000) {\r
  console.log(\`Requesting dynamic script injection for: '\${scriptUrl}'\`);\r
  \r
  return new Promise((resolve, reject) => {\r
    const isMockSuccess = !scriptUrl.includes("broken-cdn");\r
    setTimeout(() => {\r
      if (isMockSuccess) {\r
        resolve({\r
          url: scriptUrl,\r
          status: "LOADED_AND_EVALUATED",\r
          executionDurationMs: 42,\r
          exports: { plugin: "ChartJS_Mock", version: "4.4.0" }\r
        });\r
      } else {\r
        reject(new Error(\`Network error 404 loading script: \${scriptUrl}\`));\r
      }\r
    }, 60);\r
  });\r
}\r
\r
simulateDynamicScriptLoader("https://cdn.coder.com/libs/chart.js")\r
  .then(res => {\r
    console.log("Dynamic Script Load Success:");\r
    console.table([res]);\r
  })\r
  .catch(err => console.error("Script Load Failed:", err.message));\r
\r
// ─── 4. DEVTOOLS CONSOLE REPL EXPRESSION EVALUATOR ───────────────\r
console.log("");\r
console.log("4. Console REPL Expression Evaluator Simulation:");\r
\r
function evaluateConsoleExpression(exprString) {\r
  console.log(\`Evaluating in Console REPL: > \${exprString}\`);\r
  try {\r
    // Simulating safe evaluation of pure expressions\r
    const result = new Function(\`return (\${exprString});\`)();\r
    return { expression: exprString, output: result, type: typeof result };\r
  } catch (err) {\r
    return { expression: exprString, error: err.message, status: "Evaluation Error" };\r
  }\r
}\r
\r
const repl1 = evaluateConsoleExpression("2 + 2 * 10");\r
const repl2 = evaluateConsoleExpression("[1, 2, 3].map(x => x ** 2)");\r
const repl3 = evaluateConsoleExpression("({ student: 'Swadeep', roll: 101 })");\r
\r
console.table([repl1, repl2, repl3]);\r
\r
// ─── 5. SCRIPT STRATEGY BENCHMARK & COMPARISON ───────────────────\r
console.log("");\r
console.log("5. Script Loading Strategy Feature Matrix:");\r
\r
const strategyMatrix = [\r
  { method: "DevTools Console", idealFor: "Ad-hoc debugging & quick testing", persistence: "Temporary (Lost on reload)" },\r
  { method: "Inline <script>", idealFor: "Critical bootstrapping scripts", persistence: "Embedded in HTML" },\r
  { method: "External .js file", idealFor: "Clean separation & browser caching", persistence: "Cached HTTP resource" },\r
  { method: "Module <script type=module>", idealFor: "Modern modular architecture (ESM)", persistence: "Scoped & Deferred by default" }\r
];\r
\r
console.table(strategyMatrix);\r
\r
console.log("");\r
console.log("✓ All 5 Topic 4 practical examples executed successfully.");\r
`;function he(){const s=o.useRef([]);o.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&i.target.classList.add("is-visible")})},{threshold:.08});return s.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const t=n=>{n&&!s.current.includes(n)&&s.current.push(n)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_001_getting-started-with-javascript · Topic 4"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"Running JavaScript in Browser Console & Script Files"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Deconstruct the four execution environments of modern JavaScript. Explore the DevTools REPL, inline scripts, external script files, and modular ES6 architectures with file-level lexical scope isolation."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Discussion & Execution Paradigms"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["JavaScript can be invoked through multiple execution pathways: the interactive ",e.jsx("strong",{className:"text-amber-300",children:"DevTools Console (REPL)"}),", inline ",e.jsx("code",{children:"<script>"})," elements, external cached ",e.jsx("code",{children:".js"})," files, and modern ",e.jsxs("strong",{className:"text-sky-300",children:["ES Modules (",e.jsx("code",{children:'type="module"'}),")"]}),"."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["In classic scripts, variables declared with ",e.jsx("code",{children:"var"})," and top-level function declarations pollute the global ",e.jsx("code",{children:"window"})," object, creating risky namespace collisions in large multi-library applications. ES Modules eliminate this vulnerability by enforcing a private, file-level lexical environment, strict mode by default, and asynchronous parallel loading."]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Barrackpore Lab):"})]}),e.jsxs("p",{children:["Student ",e.jsx("strong",{children:"Swadeep"})," imported two third-party scripts in a classic HTML file and noticed that both scripts declared a global variable called ",e.jsx("code",{children:"config"}),", overwriting each other and crashing the app. Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," showed how refactoring to modern ES modules (",e.jsx("code",{children:'<script type="module">'}),") completely encapsulates file-level variables, preventing global namespace contamination."]})]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Global Window Pollution vs ES Module Scope Isolation"]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 850 260",className:"w-full h-auto",role:"img","aria-label":"Scope Isolation in Script Execution",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"modGrad1",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.2"})]}),e.jsxs("linearGradient",{id:"modGrad2",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f43f5e",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#881337",stopOpacity:"0.2"})]})]}),e.jsx("rect",{width:"850",height:"260",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("text",{x:"425",y:"30",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"Script Execution Context: Classic Script vs Modern ES Module"}),e.jsxs("g",{transform:"translate(30, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#fb7185",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:'❌ Classic Script: <script src="app.js">'}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"40",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"58",fill:"#fca5a5",fontSize:"11",children:'var user = "Swadeep";'}),e.jsx("text",{x:"30",y:"72",fill:"#94a3b8",fontSize:"9",children:"Attaches directly to global window.user"}),e.jsx("rect",{x:"20",y:"90",width:"330",height:"75",rx:"6",fill:"#0f172a",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"112",fill:"#f43f5e",fontSize:"10",fontWeight:"bold",children:"Global Pollution & Collision Risk:"}),e.jsx("text",{x:"30",y:"130",fill:"#94a3b8",fontSize:"9",children:"Script 2 can accidentally overwrite window.user"}),e.jsx("text",{x:"30",y:"148",fill:"#94a3b8",fontSize:"9",children:"Sloppy mode by default; blocks HTML parser"})]}),e.jsxs("g",{transform:"translate(450, 55)",children:[e.jsx("rect",{width:"370",height:"180",rx:"12",fill:"#1e293b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"185",y:"24",fill:"#34d399",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:'✓ ES Module: <script type="module">'}),e.jsx("rect",{x:"20",y:"40",width:"330",height:"40",rx:"6",fill:"#0f172a",stroke:"#059669"}),e.jsx("text",{x:"30",y:"58",fill:"#6ee7b7",fontSize:"11",children:'const user = "Swadeep"; export { user };'}),e.jsx("text",{x:"30",y:"72",fill:"#94a3b8",fontSize:"9",children:"Encapsulated in private module scope"}),e.jsx("rect",{x:"20",y:"90",width:"330",height:"75",rx:"6",fill:"url(#modGrad1)",stroke:"#047857"}),e.jsx("text",{x:"30",y:"112",fill:"#ecfdf5",fontSize:"10",fontWeight:"bold",children:"✓ True Lexical Encapsulation & Safety:"}),e.jsx("text",{x:"30",y:"130",fill:"#d1fae5",fontSize:"9",children:"Zero window pollution; strict mode by default"}),e.jsx("text",{x:"30",y:"148",fill:"#d1fae5",fontSize:"9",children:"Deferred automatically; explicit import/export contracts"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 1.5: Lexical scope isolation comparison between classic scripts and modern ES Modules."})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Technical Comparison of Execution Methods"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"Choosing the right execution vehicle determines application security, caching strategy, and modularity."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Execution Method"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Scope Lifetime"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Browser Caching"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Production Fitness"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono text-xs",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-amber-400 font-bold",children:"DevTools Console"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Transient (lost on tab refresh)"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"None"}),e.jsx("td",{className:"p-3 text-slate-400 font-sans",children:"Debugging & testing only"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"Inline <script>"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Global window scope pollution"}),e.jsx("td",{className:"p-3 text-rose-400 font-sans",children:"Re-downloaded on every page load"}),e.jsx("td",{className:"p-3 text-slate-400 font-sans",children:"Avoid (except critical config boots)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400 font-bold",children:"External .js File"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Global window scope unless wrapped"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Full HTTP CDN Caching"}),e.jsx("td",{className:"p-3 text-sky-400 font-sans",children:"Good for standard bundled scripts"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:'<script type="module">'}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Strict Module Lexical Scope"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Full HTTP CDN Caching"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Industry Gold Standard (Vite / ESM)"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Execution Traps"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"CORS Failure on Local Modules:"})," Loading ",e.jsx("code",{children:'<script type="module">'})," over ",e.jsx("code",{children:"file:///"})," triggers a CORS security rejection. Always serve via Live Server."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Third-Party Variable Collisions:"})," Legacy scripts using ",e.jsx("code",{children:"var"})," at top-level overwrite window properties silently without throwing errors in non-strict mode."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Order-of-Execution Race Conditions:"})," Using ",e.jsx("code",{children:"async"})," on interdependent scripts can cause reference errors if a child script loads before its parent."]})]})]})]})}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: 5+ Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(x,{initialCode:pe,title:"RunningJavascriptInBrowserConsoleScriptFilesDemo.js"})})]}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Global Namespace Pollution"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Declaring variables globally in classic scripts creates naming collisions and untraceable state mutations across modules."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID: Pollutes window.currentUser
var currentUser = { name: "Swadeep" };
function login() { /* ... */ }`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Pro: ES Module Explicit Exports"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Keep state local to the module and explicitly export only the minimal required public API contract."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED: Scoped and clean
const currentUser = { name: "Swadeep" };
export function getCurrentUser() {
  return { ...currentUser };
}`})]})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"Dynamic import() for On-Demand Lazy Loading"})]})]}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:["Instead of loading heavy analytics or visualization libraries on page load, use the native ",e.jsx("code",{children:"import()"})," statement to fetch and evaluate modules on the fly when the user requests them."]}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR PRO SECRET: Lazy Loading Module on Button Click
async function renderAnalyticsDashboard() {
  const { ChartEngine } = await import("./heavyChartModule.js");
  const chart = new ChartEngine("#dashboard-canvas");
  chart.render();
}`})})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Think About This..."]}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:"If an external CDN script is hijacked by an attacker, how can a website use Subresource Integrity (SRI) to guarantee that the browser will automatically refuse to execute the compromised code?"}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:["💡 Hint: The browser compares the cryptographic SHA-384 hash of the downloaded bytes against the ",e.jsx("code",{children:"integrity"})," attribute hash in the HTML ",e.jsx("code",{children:"<script>"})," tag!"]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(h,{title:"Frequently Asked Questions · Running JavaScript in Browser Console & Script Files",subtitle:"Explore 25+ comprehensive questions on scripts, ES Modules, dynamic imports, and SRI security",questions:ce})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(m,{content:de,title:"JavaScript Master Note · Running JavaScript in Browser Console & Script Files",downloadFileName:"001_001_getting-started-with-javascript-topic4-note.txt"})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(u,{note:"In my 27+ years of mentoring engineers at Coder & AccoTax in Barrackpore, I always advise moving away from monolithic global scripts. Learn to architect your applications using ES Modules with explicit import/export contracts for clean, maintainable, and bug-free codebases."})})]})]})}const ye=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"}));export{x as J,fe as T,be as a,ve as b,Se as c,ye as d};
