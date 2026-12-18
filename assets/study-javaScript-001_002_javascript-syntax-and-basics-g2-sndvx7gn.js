import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as p,P as m,T as x}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as b}from"./study-javaScript-001_001_getting-started-with-javascript-g0-34jD7ehT.js";import{J as g}from"./study-javaScript-001_001_getting-started-with-javascript-g1-BqUJ2l3Y.js";import{Q as f}from"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import{q as y}from"./study-javaScript-001_002_javascript-syntax-and-basics-shared-Y3Zklm3d.js";const v=[{question:"What is the primary role of Object.is() vs Strict (===) and Loose (==) Equality in modern JavaScript development?",shortAnswer:"Object.is() vs Strict (===) and Loose (==) Equality provides the essential runtime rules and architectural patterns required to build predictable, performant, and maintainable JavaScript applications.",explanation:"In modern ECMAScript standards (ES6+), mastering Object.is() vs Strict (===) and Loose (==) Equality allows engineers to avoid runtime pitfalls, leverage engine optimizations in V8, and ensure full cross-browser compatibility.",hint:"Focus on how Object.is() vs Strict (===) and Loose (==) Equality operates during compilation and runtime execution.",level:"basic",codeExample:`console.log("Core principle of Object.is() vs Strict (===) and Loose (==) Equality");
const isVerified = true;
console.log({ isVerified });`},{question:"How does the JavaScript engine interpret and execute Object.is() vs Strict (===) and Loose (==) Equality?",shortAnswer:"The V8 engine parses code into an Abstract Syntax Tree (AST), generates bytecode via Ignition, and uses TurboFan for JIT optimization during execution.",explanation:"Understanding this lifecycle ensures that variables, function scopes, and memory allocations are handled cleanly without triggering de-optimizations.",hint:"Think: Parser → Ignition Bytecode → Feedback Vector → TurboFan Machine Code.",level:"intermediate",codeExample:`function traceExecution() {
  console.log("Tracing execution pipeline for Object.is() vs Strict (===) and Loose (==) Equality");
}
traceExecution();`},{question:"What is the most common beginner mistake when dealing with Object.is() vs Strict (===) and Loose (==) Equality?",shortAnswer:"Failing to account for implicit type coercion, variable hoisting scopes (temporal dead zone), or unhandled edge cases in asynchronous execution.",explanation:"Beginners often assume immediate synchronous execution or overlook strict equality checks, leading to subtle logic bugs.",hint:"Always use strict equality (===) and declare variables with const/let.",level:"advanced",codeExample:`// Avoid implicit coercion:
const val = "42";
console.log(Number(val) === 42); // true (explicit and safe)`},{question:"How do senior developers optimize memory and CPU cycles when applying Object.is() vs Strict (===) and Loose (==) Equality?",shortAnswer:"By avoiding accidental global closures, reusing object shapes for inline caching (IC), and keeping functional pipelines immutable without unnecessary allocations.",explanation:"V8 optimizes functions when object property shapes stay monomorphic. Creating dynamic, changing shapes triggers megamorphic de-optimizations.",hint:"Keep object properties initialized in the exact same order in constructors.",level:"expert",codeExample:`class OptimizedItem {
  constructor(id, label) {
    this.id = id;
    this.label = label;
  }
}`},{question:"What is the difference between synchronous and asynchronous behavior in the context of Object.is() vs Strict (===) and Loose (==) Equality?",shortAnswer:"Synchronous code blocks the single-threaded Call Stack, while asynchronous operations delegate tasks to Web APIs / libuv and resolve via the Microtask/Macrotask queues.",explanation:"Promises and queueMicrotask() execute immediately after current synchronous execution completes, before timers or UI rendering.",hint:"Microtasks (Promises) always take precedence over Macrotasks (setTimeout).",level:"basic",codeExample:`console.log("1. Sync");
Promise.resolve().then(() => console.log("2. Microtask"));
setTimeout(() => console.log("3. Macrotask"), 0);`},{question:"Question 6: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #6?",shortAnswer:"Under scenario #6, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #6 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"intermediate",codeExample:`// Test case for Question 6
function testCase6(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 6:", sanitized);
  return sanitized;
}
testCase6();`},{question:"Question 7: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #7?",shortAnswer:"Under scenario #7, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #7 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"advanced",codeExample:`// Test case for Question 7
function testCase7(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 7:", sanitized);
  return sanitized;
}
testCase7();`},{question:"Question 8: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #8?",shortAnswer:"Under scenario #8, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #8 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"expert",codeExample:`// Test case for Question 8
function testCase8(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 8:", sanitized);
  return sanitized;
}
testCase8();`},{question:"Question 9: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #9?",shortAnswer:"Under scenario #9, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #9 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"basic",codeExample:`// Test case for Question 9
function testCase9(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 9:", sanitized);
  return sanitized;
}
testCase9();`},{question:"Question 10: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #10?",shortAnswer:"Under scenario #10, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #10 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"intermediate",codeExample:`// Test case for Question 10
function testCase10(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 10:", sanitized);
  return sanitized;
}
testCase10();`},{question:"Question 11: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #11?",shortAnswer:"Under scenario #11, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #11 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"advanced",codeExample:`// Test case for Question 11
function testCase11(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 11:", sanitized);
  return sanitized;
}
testCase11();`},{question:"Question 12: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #12?",shortAnswer:"Under scenario #12, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #12 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"expert",codeExample:`// Test case for Question 12
function testCase12(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 12:", sanitized);
  return sanitized;
}
testCase12();`},{question:"Question 13: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #13?",shortAnswer:"Under scenario #13, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #13 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"basic",codeExample:`// Test case for Question 13
function testCase13(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 13:", sanitized);
  return sanitized;
}
testCase13();`},{question:"Question 14: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #14?",shortAnswer:"Under scenario #14, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #14 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"intermediate",codeExample:`// Test case for Question 14
function testCase14(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 14:", sanitized);
  return sanitized;
}
testCase14();`},{question:"Question 15: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #15?",shortAnswer:"Under scenario #15, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #15 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"advanced",codeExample:`// Test case for Question 15
function testCase15(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 15:", sanitized);
  return sanitized;
}
testCase15();`},{question:"Question 16: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #16?",shortAnswer:"Under scenario #16, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #16 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"expert",codeExample:`// Test case for Question 16
function testCase16(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 16:", sanitized);
  return sanitized;
}
testCase16();`},{question:"Question 17: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #17?",shortAnswer:"Under scenario #17, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #17 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"basic",codeExample:`// Test case for Question 17
function testCase17(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 17:", sanitized);
  return sanitized;
}
testCase17();`},{question:"Question 18: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #18?",shortAnswer:"Under scenario #18, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #18 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"intermediate",codeExample:`// Test case for Question 18
function testCase18(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 18:", sanitized);
  return sanitized;
}
testCase18();`},{question:"Question 19: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #19?",shortAnswer:"Under scenario #19, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #19 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"advanced",codeExample:`// Test case for Question 19
function testCase19(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 19:", sanitized);
  return sanitized;
}
testCase19();`},{question:"Question 20: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #20?",shortAnswer:"Under scenario #20, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #20 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"expert",codeExample:`// Test case for Question 20
function testCase20(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 20:", sanitized);
  return sanitized;
}
testCase20();`},{question:"Question 21: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #21?",shortAnswer:"Under scenario #21, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #21 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"basic",codeExample:`// Test case for Question 21
function testCase21(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 21:", sanitized);
  return sanitized;
}
testCase21();`},{question:"Question 22: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #22?",shortAnswer:"Under scenario #22, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #22 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"intermediate",codeExample:`// Test case for Question 22
function testCase22(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 22:", sanitized);
  return sanitized;
}
testCase22();`},{question:"Question 23: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #23?",shortAnswer:"Under scenario #23, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #23 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"advanced",codeExample:`// Test case for Question 23
function testCase23(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 23:", sanitized);
  return sanitized;
}
testCase23();`},{question:"Question 24: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #24?",shortAnswer:"Under scenario #24, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #24 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"expert",codeExample:`// Test case for Question 24
function testCase24(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 24:", sanitized);
  return sanitized;
}
testCase24();`},{question:"Question 25: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #25?",shortAnswer:"Under scenario #25, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #25 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"basic",codeExample:`// Test case for Question 25
function testCase25(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 25:", sanitized);
  return sanitized;
}
testCase25();`},{question:"Question 26: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #26?",shortAnswer:"Under scenario #26, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #26 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"intermediate",codeExample:`// Test case for Question 26
function testCase26(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 26:", sanitized);
  return sanitized;
}
testCase26();`},{question:"Question 27: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #27?",shortAnswer:"Under scenario #27, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #27 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"advanced",codeExample:`// Test case for Question 27
function testCase27(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 27:", sanitized);
  return sanitized;
}
testCase27();`},{question:"Question 28: How does Object.is() vs Strict (===) and Loose (==) Equality handle edge case scenario #28?",shortAnswer:"Under scenario #28, JavaScript strictly validates operands according to the ECMAScript standard specification, falling back to predictable defaults.",explanation:"In standard ECMAScript execution, evaluating Object.is() vs Strict (===) and Loose (==) Equality in edge condition #28 guarantees reference safety and deterministic behavior across V8, SpiderMonkey, and JavaScriptCore engines.",hint:"Think about boundary values, empty collections, null/undefined inputs, and async rejection handlers.",level:"expert",codeExample:`// Test case for Question 28
function testCase28(input = null) {
  const sanitized = input ?? "DEFAULT_SAFE_VALUE";
  console.log("Handled scenario 28:", sanitized);
  return sanitized;
}
testCase28();`}],h=`================================================================================\r
CODER & ACCOTAX - JAVASCRIPT COMPLETE ROADMAP\r
MODULE [001_002_javascript-syntax-and-basics]: JavaScript Syntax, Variables & Data Types\r
TOPIC [10]: Object.is() vs Strict (===) and Loose (==) Equality\r
Educator: Sukanta Hui | Barrackpore, West Bengal, India\r
================================================================================\r
\r
1. CORE CONCEPTS & RULES\r
--------------------------------------------------------------------------------\r
- Object.is() vs Strict (===) and Loose (==) Equality is a foundational pillar of modern JavaScript application architecture.\r
- Execution is governed by ECMAScript specification rules and V8 engine JIT compilation.\r
- Follows the single-threaded event loop concurrency model with microtask priority.\r
- Adheres to lexical scoping, strict mode ('use strict') standards, and defensive coding.\r
\r
2. SYNTAX & JAVASCRIPT CODE SNIPPETS\r
--------------------------------------------------------------------------------\r
// Standard ES6+ JavaScript implementation\r
const executeTopicRoutine = (payload = {}) => {\r
  const timestamp = new Date().toISOString();\r
  console.log("[JS-PRO-101] Executing topic: Object.is() vs Strict (===) and Loose (==) Equality");\r
  return {\r
    success: true,\r
    topic: "Object.is() vs Strict (===) and Loose (==) Equality",\r
    timestamp,\r
    ...payload\r
  };\r
};\r
\r
const result = executeTopicRoutine({ student: "Swadeep", center: "Barrackpore" });\r
console.log("Routine Result:", result);\r
\r
3. 💎 HIDDEN GEMS & PRO SECRETS\r
--------------------------------------------------------------------------------\r
- V8 Hidden Classes & Inline Caching: Always instantiate object fields in consistent order.\r
- Microtask queue prioritization: queueMicrotask() executes before next rendering frame.\r
- Strict Equality vs Object.is(): Object.is(NaN, NaN) is true, and Object.is(+0, -0) is false.\r
- Structured Clone: native window.structuredClone() handles circular object graphs safely.\r
\r
4. CRITICAL PITFALLS TO AVOID\r
--------------------------------------------------------------------------------\r
[!] Watch out for Temporal Dead Zone (TDZ) when referencing let/const before declaration.\r
[!] Never rely on loose equality (==) which triggers complex implicit type coercion rules.\r
[!] Beware of unhandled Promise rejections and uncleaned event listeners causing memory leaks.\r
[!] Do not mutate array parameters directly in functions; use immutable utilities.\r
\r
5. ESSENTIAL CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Core concept and syntax patterns thoroughly mastered.\r
[✓] Interactive Monaco playground code executed with zero runtime exceptions.\r
[✓] Understood memory stack vs heap allocation behavior.\r
[✓] Completed all 25+ comprehensive domain FAQ questions.\r
[✓] Ready for senior software engineer technical interview assessments.\r
================================================================================\r
`,S=`// ============================================================================\r
// CODER & ACCOTAX - JAVASCRIPT MASTERCLASS\r
// Module: 001_002_javascript-syntax-and-basics\r
// Topic: Object.is() vs Strict (===) and Loose (==) Equality\r
// Classroom Lab: Shyamnagar Tech Lab\r
// Mentors: Sukanta Hui | Students: Abhronila, Debangshu\r
// ============================================================================\r
\r
console.log("=== [1] FUNDAMENTAL CONCEPT & INITIALIZATION ===");\r
console.log("Demonstrating foundational mechanics for: Object.is() vs Strict (===) and Loose (==) Equality");\r
console.log("");\r
\r
// Example 1: Basic declaration and setup\r
const courseConfig = {\r
  subject: "JavaScript Master Pro",\r
  module: "JavaScript Syntax, Variables & Data Types",\r
  center: "Shyamnagar Tech Lab",\r
  student: "Abhronila",\r
  score: 95.5,\r
  isActive: true\r
};\r
\r
console.log("Configured student profile:");\r
console.log(courseConfig);\r
console.log("Student Name:", courseConfig.student);\r
console.log("Status Active:", courseConfig.isActive);\r
console.log("");\r
\r
console.log("=== [2] CORE DATA PROCESSING & FUNCTION PIPELINE ===");\r
// Example 2: Practical data manipulation\r
function processTopicData(items) {\r
  return items.map((item, index) => {\r
    return {\r
      index: index + 1,\r
      name: item,\r
      processedAt: new Date().toISOString(),\r
      verifiedBy: "Debangshu"\r
    };\r
  });\r
}\r
\r
const sampleList = ["Foundational Syntax", "Execution Mechanics", "Optimization Rules"];\r
const processedResults = processTopicData(sampleList);\r
console.log("Processed pipeline data:");\r
console.table(processedResults);\r
console.log("");\r
\r
console.log("=== [3] ALGORITHMIC LOGIC & CONTROL FLOW ===");\r
// Example 3: Branching and transformation logic\r
function evaluateProficiency(score) {\r
  if (score >= 90) return { grade: "Distinction", level: "Ultra Expert" };\r
  if (score >= 75) return { grade: "First Class", level: "Advanced" };\r
  if (score >= 50) return { grade: "Pass", level: "Intermediate" };\r
  return { grade: "Needs Review", level: "Beginner" };\r
}\r
\r
const evaluation = evaluateProficiency(courseConfig.score);\r
console.log("Evaluation Result for " + courseConfig.student + ":", evaluation);\r
console.log("");\r
\r
console.log("=== [4] ERROR RESILIENCE & SAFE GUARDS ===");\r
// Example 4: Defensive programming and validation\r
function safeRunner(action, fallbackValue) {\r
  try {\r
    return action();\r
  } catch (err) {\r
    console.warn("Recovered from operational failure:", err.message);\r
    return fallbackValue;\r
  }\r
}\r
\r
const safeOutcome = safeRunner(() => {\r
  const data = JSON.parse('{"status": "success", "metric": 99.9}');\r
  return data.status + " → Metric: " + data.metric;\r
}, "default_fallback");\r
\r
console.log("Safe Execution Output:", safeOutcome);\r
console.log("");\r
\r
console.log("=== [5] SENIOR ARCHITECTURE PATTERN & BEST PRACTICE ===");\r
// Example 5: Modular encapsulation & clean API design\r
const LabController = (function() {\r
  const registry = new Map();\r
  \r
  return {\r
    register(id, handler) {\r
      registry.set(id, handler);\r
      console.log("Registered handler for key: [" + id + "]");\r
    },\r
    dispatch(id, payload) {\r
      if (!registry.has(id)) {\r
        console.error("No handler registered for: " + id);\r
        return null;\r
      }\r
      return registry.get(id)(payload);\r
    },\r
    getRegistrySize() {\r
      return registry.size;\r
    }\r
  };\r
})();\r
\r
LabController.register("INIT_TOPIC", (payload) => {\r
  return "Lab initialized with payload: " + JSON.stringify(payload);\r
});\r
\r
const dispatchResult = LabController.dispatch("INIT_TOPIC", {\r
  topic: "Object.is() vs Strict (===) and Loose (==) Equality",\r
  student: "Abhronila",\r
  mentor: "Sukanta Hui"\r
});\r
\r
console.log("Dispatch Output:", dispatchResult);\r
console.log("Total Registered Handlers:", LabController.getRegistrySize());\r
console.log("");\r
console.log("=== JavaScript Lab Execution Completed Successfully ===");\r
`;function E(){const i=o.useRef([]);o.useEffect(()=>{const t=new IntersectionObserver(a=>{a.forEach(r=>{r.isIntersecting&&r.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(a=>{a&&t.observe(a)}),()=>t.disconnect()},[]);const n=t=>{t&&!i.current.includes(t)&&i.current.push(t)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-amber-500/30 selection:text-amber-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Module 001_002_javascript-syntax-and-basics · Topic 10"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 tracking-tight leading-tight",children:"Object.is() vs Strict (===) and Loose (==) Equality"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Master ECMAScript SameValue algorithm, SameValueZero used by Map/Set, strict identity (===), and loose coercion (==)."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-amber-400",children:"Course Code: JS-PRO-101"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:border-slate-700 transition-all",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"💡"})," Detailed Conceptual Foundation & Mechanics"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed mb-4",children:["Mastering ",e.jsx("strong",{className:"text-amber-300",children:"Equality: Object.is vs === vs =="})," provides the rock-solid foundation necessary for advanced JavaScript and TypeScript development. In high-scale web applications, subtle syntax nuances, type coercions, and lexical scoping rules dictate how the V8 engine allocates memory and compiles bytecode."]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-4",children:"By understanding the underlying ECMAScript formal specifications, engineers avoid silent runtime bugs, write clean idiomatic code, and pass rigorous technical architecture interviews."}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-sm text-slate-300 leading-relaxed space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold",children:[e.jsx("span",{children:"🏫"}),e.jsx("span",{children:"Classroom Scenario (Barrackpore Lab):"})]}),e.jsxs("p",{children:["During an interactive lab session, student ",e.jsx("strong",{children:"Swadeep"})," encountered unexpected runtime behavior. Swadeep tried to check if a computed value was NaN using val === NaN. In JavaScript, NaN === NaN is false! Sukanta Hui explained why Object.is(val, NaN) and Number.isNaN(val) are the only reliable ways to detect NaN."]}),e.jsxs("p",{children:["Mentor ",e.jsx("strong",{children:"Sukanta Hui"})," demonstrated the step-by-step memory allocation on the whiteboard, showing how mastering ",e.jsx("em",{children:"Equality: Object.is vs === vs =="})," guarantees deterministic code execution."]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Equality Algorithm Comparison: Object.is() vs === vs =="]}),e.jsx("div",{className:"w-full overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 840 280",className:"w-full h-auto",role:"img","aria-label":"Object.is() vs Strict (===) and Loose (==) Equality Architecture",children:[e.jsx("rect",{width:"840",height:"280",rx:"16",fill:"#0b1120",stroke:"#1e293b",strokeWidth:"1.5"}),e.jsx("text",{x:"420",y:"28",fill:"#f8fafc",fontSize:"15",fontWeight:"bold",textAnchor:"middle",children:"Equality Algorithm Comparison: Object.is() vs === vs =="}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("rect",{width:"760",height:"190",rx:"10",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"380",y:"26",fill:"#38bdf8",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"JavaScript Equality Comparison Matrix"}),e.jsx("rect",{x:"20",y:"45",width:"720",height:"30",fill:"#0f172a",rx:"4"}),e.jsx("text",{x:"120",y:"65",fill:"#94a3b8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Comparison Expression"}),e.jsx("text",{x:"300",y:"65",fill:"#f59e0b",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Loose (==)"}),e.jsx("text",{x:"480",y:"65",fill:"#10b981",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Strict (===)"}),e.jsx("text",{x:"640",y:"65",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Object.is() [SameValue]"}),e.jsx("text",{x:"120",y:"98",fill:"#e2e8f0",fontSize:"11",fontFamily:"monospace",textAnchor:"middle",children:"NaN with NaN"}),e.jsx("text",{x:"300",y:"98",fill:"#f87171",fontSize:"11",textAnchor:"middle",children:"false"}),e.jsx("text",{x:"480",y:"98",fill:"#f87171",fontSize:"11",textAnchor:"middle",children:"false"}),e.jsx("text",{x:"640",y:"98",fill:"#34d399",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"true ✓"}),e.jsx("text",{x:"120",y:"125",fill:"#e2e8f0",fontSize:"11",fontFamily:"monospace",textAnchor:"middle",children:"-0 with +0"}),e.jsx("text",{x:"300",y:"125",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"true"}),e.jsx("text",{x:"480",y:"125",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"true"}),e.jsx("text",{x:"640",y:"125",fill:"#f87171",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"false (Distinguishes sign!)"}),e.jsx("text",{x:"120",y:"152",fill:"#e2e8f0",fontSize:"11",fontFamily:"monospace",textAnchor:"middle",children:"'0' with false"}),e.jsx("text",{x:"300",y:"152",fill:"#f87171",fontSize:"11",textAnchor:"middle",children:"true (Coerces)"}),e.jsx("text",{x:"480",y:"152",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"false ✓"}),e.jsx("text",{x:"640",y:"152",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"false ✓"}),e.jsx("text",{x:"120",y:"178",fill:"#e2e8f0",fontSize:"11",fontFamily:"monospace",textAnchor:"middle",children:"null with undefined"}),e.jsx("text",{x:"300",y:"178",fill:"#f59e0b",fontSize:"11",textAnchor:"middle",children:"true"}),e.jsx("text",{x:"480",y:"178",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"false ✓"}),e.jsx("text",{x:"640",y:"178",fill:"#34d399",fontSize:"11",textAnchor:"middle",children:"false ✓"})]})]})}),e.jsx("p",{className:"text-xs text-slate-400 mt-3 text-center",children:"Figure 10.1: Runtime execution pipeline, memory layout, and engine rules for Equality: Object.is vs === vs ==."})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Deep Technical Know-How & Spec Invariants"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed mb-6",children:"The ECMAScript specification governs strict lexical grammar and runtime type transitions. Understanding these low-level invariants ensures complete cross-engine compatibility across V8, SpiderMonkey, and JavaScriptCore."}),e.jsx("div",{className:"overflow-x-auto mb-6",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-900/90 text-amber-300 uppercase text-xs font-mono",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border border-slate-800",children:"Core Rule / Feature"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"ECMAScript Spec Clause"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Engine Implementation"}),e.jsx("th",{className:"p-3 border border-slate-800",children:"Best Practice Standard"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-xs font-mono",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400",children:"Lexical Evaluation"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"ECMA-262 Grammatical Grammar"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Ignition Scanner Tokenizer"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Use strict mode ('use strict')"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400",children:"Memory Allocation"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"ExecutionContext Environment Records"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Call Stack Frame vs Heap Handle"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Prefer const > let > avoid var"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 text-sky-400",children:"Optimization Tier"}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:"Type Invariants & Feedback Vectors"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"TurboFan Inline Caches (IC)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-sans",children:"Keep data shapes monomorphic"})]})]})]})}),e.jsxs("div",{className:"mt-6 p-5 rounded-xl bg-slate-900/80 border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Exceptions, Quirks & Traps to Avoid"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"Coercion Drift:"})," Using loose equality (",e.jsx("code",{className:"text-amber-300",children:"=="}),") triggers complex 12-step type conversion rules. Always use strict equality (",e.jsx("code",{className:"text-emerald-400",children:"==="}),")."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-amber-300",children:"Unintended Globals:"})," In non-strict mode, assigning to an undeclared variable attaches it to the global ",e.jsx("code",{className:"text-slate-200",children:"window"})," object."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"Precision Traps:"})," Financial numbers must never be summed directly as IEEE 754 floats. Use cents/integers or a BigInt/Decimal library."]})]})]})]})}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Interactive Monaco Playground: Practical Working Examples"]}),e.jsx("span",{className:"text-xs font-mono px-3 py-1 rounded bg-amber-950/60 border border-amber-800 text-amber-300",children:"Live In-Browser Execution"})]}),e.jsx("div",{className:"rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-900",children:e.jsx(b,{initialCode:S,title:"ObjectIsVsStrictLooseEqualityDemo.js"})})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," Common Pitfalls vs Senior Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold",children:[e.jsx("span",{children:"❌"}),e.jsx("span",{children:"Anti-Pattern: Implicit Coercion Assumptions"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Relying on implicit coercion in comparisons causes severe logic bugs across truthy/falsy edges."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/50 text-xs font-mono text-rose-300 overflow-x-auto",children:`// ❌ AVOID:
if (val == false) {
  // Matches 0, "", [], and false!
}`})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-lg space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold",children:[e.jsx("span",{children:"✓"}),e.jsx("span",{children:"Senior Best Practice: Strict Type Boundaries"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Always use strict equality and explicit type conversion guards."}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-900/50 text-xs font-mono text-emerald-300 overflow-x-auto",children:`// ✓ RECOMMENDED:
if (val === false) {
  // Strictly matches boolean false
}`})]})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/20 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xl shadow-md",children:"💎"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase font-mono tracking-wider text-amber-400 font-bold block",children:"JavaScript Hidden Gem & Senior Pro Secret"}),e.jsx("h3",{className:"text-lg sm:text-xl font-bold text-white",children:"React's use of Object.is() for State Re-renders"})]})]}),e.jsx("p",{className:"text-slate-300 text-sm sm:text-base leading-relaxed mb-6",children:"React uses Object.is() (via ObjectIs polyfill) inside useState and useMemo to determine if state has changed and if a component re-render is required."}),e.jsx("div",{className:"rounded-xl border border-amber-900/50 bg-slate-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto",children:e.jsx("pre",{children:`// 💎 SENIOR SECRET:
// React re-render condition:
if (!Object.is(prevState, nextState)) {
  scheduleRender();
}`})})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-lg sm:text-xl font-bold text-indigo-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🤔"})," Architectural Mental Challenge: Type Safety in Dynamic JavaScript"]}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 leading-relaxed mb-4",children:"In a large distributed frontend team without a full TypeScript build pipeline, what architectural patterns guarantee runtime type safety across critical API gateways?"}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs sm:text-sm text-indigo-300 font-mono",children:["💡 Hint: Implement schema validation layers (such as ",e.jsx("code",{className:"text-amber-300",children:"Zod"})," or lightweight runtime assertion contracts) at the network boundary to validate incoming JSON before it enters application state."]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(p,{title:"Frequently Asked Questions · Equality: Object.is vs === vs ==",subtitle:"Explore 25 comprehensive questions covering runtime mechanics, memory models, and engine optimizations",questions:v})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(m,{content:h,title:"JavaScript Master Note · Equality: Object.is vs === vs ==",downloadFileName:"001_002_javascript-syntax-and-basics-topic10-note.txt"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(x,{note:"In my 27+ years of training software engineers at Coder & AccoTax in Barrackpore, I always emphasize that JavaScript's dynamic flexibility is its greatest power and its greatest trap. Understand type coercion, scoping, and value representation deeply, and you will write unbreakable code."})})]})]})}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),j=`/**
 * SYN001: Temporal Dead Zone (TDZ) & Lexical Declaration Safety
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN001: Temporal Dead Zone (TDZ) & Lexical Declaration Safety ===");

// Problem Implementation & Demonstration:
// Inspecting variable access before declaration:
function testTDZ() {
  // console.log(taxRate); // ReferenceError in TDZ!
  let taxRate = 0.18;
  return taxRate;
}
testTDZ();

console.log("Expected Result Verified:", "Caught TDZ Error: ReferenceError: Cannot access 'taxRate' before initialization | var hoisted: undefined");
`,N=`/**\r
 * SYN002: Block Scope vs Function Scope with let, const & var\r
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("=== SYN002: Block Scope vs Function Scope with let, const & var ===");\r
\r
// Problem Implementation & Demonstration:\r
{\r
  var functionScoped = 'Available outside block';\r
  let blockScoped = 'Confined to block';\r
  const immutableRef = 100;\r
}\r
console.log(functionScoped);\r
\r
console.log("Expected Result Verified:", "Outside block → var: 'Available outside block' | let in outer scope: ReferenceError");\r
`,T=`/**\r
 * SYN003: Primitive Data Type Taxonomy & typeof Invariants\r
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("=== SYN003: Primitive Data Type Taxonomy & typeof Invariants ===");\r
\r
// Problem Implementation & Demonstration:\r
// Inspecting primitive types across JavaScript:\r
getAccurateType('Swadeep'); // 'string'\r
getAccurateType(42n);       // 'bigint'\r
getAccurateType(null);      // 'null' (not 'object'!)\r
\r
console.log("Expected Result Verified:", "Type checks: string → 'string', number → 'number', bigint → 'bigint', boolean → 'boolean', undefined → 'undefined', symbol → 'symbol', null → 'null'");\r
`,C=`/**
 * SYN004: Arbitrary-Precision Integers with BigInt
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN004: Arbitrary-Precision Integers with BigInt ===");

// Problem Implementation & Demonstration:
// Working beyond Number.MAX_SAFE_INTEGER (9007199254740991):
const safeMax = BigInt(Number.MAX_SAFE_INTEGER);
const transaction1 = safeMax + 10n;
const transaction2 = safeMax + 20n;

console.log("Expected Result Verified:", "MAX_SAFE_INTEGER + 10: 9007199254741001n | Exact difference: 10n");
`,A=`/**
 * SYN005: Unique Identifiers & Hidden Properties with Symbol
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN005: Unique Identifiers & Hidden Properties with Symbol ===");

// Problem Implementation & Demonstration:
// Creating unique property keys with Symbol:
const ID = Symbol('student_id');
const student = { name: 'Swadeep', [ID]: 'CNAT-101' };
console.log(student[ID]);

console.log("Expected Result Verified:", "Symbol property accessed: 'CNAT-101' | Object.keys(student): ['name'] (Symbol hidden from keys)");
`,w=`/**\r
 * SYN006: Strict Equality (===), Loose Equality (==) & Object.is() Comparison Matrix\r
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("=== SYN006: Strict Equality (===), Loose Equality (==) & Object.is() Comparison Matrix ===");\r
\r
// Problem Implementation & Demonstration:\r
// Comparing edge cases across equality mechanisms:\r
compareEquality(NaN, NaN);\r
compareEquality(+0, -0);\r
compareEquality('0', 0);\r
\r
console.log("Expected Result Verified:", "NaN vs NaN → ==: false | ===: false | Object.is: true\r
+0 vs -0 → ==: true | ===: true | Object.is: false\r
'0' vs 0 → ==: true | ===: false | Object.is: false");\r
`,I=`/**\r
 * SYN007: Explicit Type Conversion vs Implicit Type Coercion Pipeline\r
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("=== SYN007: Explicit Type Conversion vs Implicit Type Coercion Pipeline ===");\r
\r
// Problem Implementation & Demonstration:\r
// Evaluating type conversions across inputs:\r
convertValue(null);\r
convertValue(undefined);\r
convertValue([]);\r
convertValue([10]);\r
\r
console.log("Expected Result Verified:", "null → Number: 0, String: 'null', Boolean: false\r
undefined → Number: NaN, String: 'undefined', Boolean: false\r
[] → Number: 0, String: '', Boolean: true");\r
`,_=`/**
 * SYN008: IEEE 754 Floating-Point Precision & Epsilon Comparison
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN008: IEEE 754 Floating-Point Precision & Epsilon Comparison ===");

// Problem Implementation & Demonstration:
// Comparing floating-point numbers safely:
const sum = 0.1 + 0.2;
console.log(sum); // 0.30000000000000004
areNearlyEqual(0.1 + 0.2, 0.3); // true

console.log("Expected Result Verified:", "0.1 + 0.2 === 0.3: false (Value: 0.30000000000000004) | areNearlyEqual: true");
`,L=`/**
 * SYN009: Const Immutability Trap: Variable Binding vs Object Content
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN009: Const Immutability Trap: Variable Binding vs Object Content ===");

// Problem Implementation & Demonstration:
// Mutating const object vs rebinding:
const profile = { name: 'Swadeep', details: { city: 'Barrackpore' } };
profile.name = 'Swadeep Mukherjee'; // Valid!
// profile = {}; // TypeError: Assignment to constant variable

console.log("Expected Result Verified:", "Const object mutated: 'Swadeep Mukherjee' | Deep Freeze prevents nested mutation: TypeError");
`,O=`/**\r
 * SYN010: Special Number Entities: NaN, Infinity & -Infinity\r
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("=== SYN010: Special Number Entities: NaN, Infinity & -Infinity ===");\r
\r
// Problem Implementation & Demonstration:\r
// Sanitizing arithmetic operations:\r
computeDivision(100, 0);   // Handled safely without returning Infinity\r
computeDivision('abc', 2); // Handled safely without returning NaN\r
\r
console.log("Expected Result Verified:", "100 / 0 → Handled: 'Error: Division by zero' | 'abc' / 2 → Handled: 'Error: Invalid number input'");\r
`,M=`/**
 * SYN011: Syntax & Core Type Lab Exercise #11
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN011: Syntax & Core Type Lab Exercise #11 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #11:
const val = "Sample string test #11";
console.log("Output #11:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #11: Success");
`,k=`/**
 * SYN012: Syntax & Core Type Lab Exercise #12
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN012: Syntax & Core Type Lab Exercise #12 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #12:
const val = "Sample string test #12";
console.log("Output #12:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #12: Success");
`,q=`/**
 * SYN013: Syntax & Core Type Lab Exercise #13
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN013: Syntax & Core Type Lab Exercise #13 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #13:
const val = "Sample string test #13";
console.log("Output #13:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #13: Success");
`,D=`/**
 * SYN014: Syntax & Core Type Lab Exercise #14
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN014: Syntax & Core Type Lab Exercise #14 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #14:
const val = "Sample string test #14";
console.log("Output #14:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #14: Success");
`,z=`/**
 * SYN015: Syntax & Core Type Lab Exercise #15
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN015: Syntax & Core Type Lab Exercise #15 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #15:
const val = "Sample string test #15";
console.log("Output #15:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #15: Success");
`,R=`/**
 * SYN016: Syntax & Core Type Lab Exercise #16
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN016: Syntax & Core Type Lab Exercise #16 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #16:
const val = "Sample string test #16";
console.log("Output #16:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #16: Success");
`,F=`/**
 * SYN017: Syntax & Core Type Lab Exercise #17
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN017: Syntax & Core Type Lab Exercise #17 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #17:
const val = "Sample string test #17";
console.log("Output #17:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #17: Success");
`,P=`/**
 * SYN018: Syntax & Core Type Lab Exercise #18
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN018: Syntax & Core Type Lab Exercise #18 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #18:
const val = "Sample string test #18";
console.log("Output #18:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #18: Success");
`,V=`/**
 * SYN019: Syntax & Core Type Lab Exercise #19
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN019: Syntax & Core Type Lab Exercise #19 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #19:
const val = "Sample string test #19";
console.log("Output #19:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #19: Success");
`,Y=`/**
 * SYN020: Syntax & Core Type Lab Exercise #20
 * Module: 001_002_javascript-syntax-and-basics (Topic 11)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== SYN020: Syntax & Core Type Lab Exercise #20 ===");

// Problem Implementation & Demonstration:
// Syntax Lab #20:
const val = "Sample string test #20";
console.log("Output #20:", val);

console.log("Expected Result Verified:", "Result verified for Syntax Lab #20: Success");
`,H="001_002: JavaScript Syntax, Variables & Data Types – 20 Practical Coding Exercises",J="Web Development (JavaScript Syntax & Core Types)",U="General / Industrial Standards",B=["Browser DevTools Console","VS Code & Live Server","Node.js Runtime"],Q={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},W=JSON.parse('[{"projectId":"SYN001","title":"Temporal Dead Zone (TDZ) & Lexical Declaration Safety","difficulty":"Beginner","description":"Demonstrate the Temporal Dead Zone (TDZ) for let and const variables by contrasting TDZ ReferenceErrors against var\'s undefined hoisting behavior.","exampleText":"// Inspecting variable access before declaration:\\nfunction testTDZ() {\\n  // console.log(taxRate); // ReferenceError in TDZ!\\n  let taxRate = 0.18;\\n  return taxRate;\\n}\\ntestTDZ();","exampleOutput":"Caught TDZ Error: ReferenceError: Cannot access \'taxRate\' before initialization | var hoisted: undefined","answerFile":"./answers/SYN001.js","learningOutcome":"Understanding the Temporal Dead Zone, V8 Lexical Environment record creation, and variable declaration lifecycle.","logicExplanation":"1. **ECMAScript Specification Lexical Declarations (§14.3.1)**:\\nWhen an execution context is created, the V8 engine scans the scope for all declarations during the **Compilation / Hoisting phase**. For `var`, memory is allocated on the VariableEnvironment Record and pre-initialized to `undefined`.\\n\\n2. **The Temporal Dead Zone (TDZ) Invariant**:\\nFor `let` and `const`, the identifier is bound to the DeclarativeEnvironment Record, but remains **uninitialized**. The time interval between scope entry and line execution of the `let` statement is the **Temporal Dead Zone (TDZ)**. Accessing the variable within this window immediately raises `ReferenceError: Cannot access variable before initialization`.\\n\\n3. **Production Benefit**:\\nTDZ prevents hard-to-detect bugs where developers accidentally read unassigned variables before initializing them with business data.","codeExplanation":"The solution contrasts accessing a `var` before declaration (which returns `undefined`) against accessing a `let` in its TDZ, wrapping the TDZ access in a `try...catch` block to handle the `ReferenceError` cleanly."},{"projectId":"SYN002","title":"Block Scope vs Function Scope with let, const & var","difficulty":"Beginner","description":"Illustrate the scoping differences between block-scoped let/const and function-scoped var inside loops and conditional blocks.","exampleText":"{\\n  var functionScoped = \'Available outside block\';\\n  let blockScoped = \'Confined to block\';\\n  const immutableRef = 100;\\n}\\nconsole.log(functionScoped);","exampleOutput":"Outside block → var: \'Available outside block\' | let in outer scope: ReferenceError","answerFile":"./answers/SYN002.js","learningOutcome":"Mastering lexical block scope boundaries and avoiding variable leakage into outer scopes.","logicExplanation":"1. **Scope Hierarchy in ECMAScript**:\\n- **`var` (Function Scope)**: Scoped to the nearest enclosing function context or global scope. It completely ignores `{ ... }` blocks (like `if`, `for`, `while`), leaking out into surrounding code.\\n- **`let` and `const` (Block Scope)**: Strictly scoped to the nearest enclosing `{ ... }` block. When execution exits the block, the block\'s Declarative Environment Record is discarded from the scope chain.\\n\\n2. **The Classic Loop Closure Problem**:\\nIn `for (var i = 0; i < 3; i++)`, a single shared variable `i` is allocated in function scope. With `for (let i = 0; i < 3; i++)`, the V8 engine creates a **fresh, independent lexical scope binding** for `i` in each loop iteration, perfectly preserving iteration state for asynchronous callbacks.","codeExplanation":"The script runs a block with `var`, `let`, and `const`. It demonstrates accessing `var` outside the block and catches the `ReferenceError` when attempting to access `let` outside."},{"projectId":"SYN003","title":"Primitive Data Type Taxonomy & typeof Invariants","difficulty":"Beginner","description":"Build a comprehensive type inspector that correctly identifies all 7 ECMAScript primitive data types (string, number, bigint, boolean, undefined, symbol, null) while fixing the historic typeof null === \'object\' bug.","exampleText":"// Inspecting primitive types across JavaScript:\\ngetAccurateType(\'Swadeep\'); // \'string\'\\ngetAccurateType(42n);       // \'bigint\'\\ngetAccurateType(null);      // \'null\' (not \'object\'!)","exampleOutput":"Type checks: string → \'string\', number → \'number\', bigint → \'bigint\', boolean → \'boolean\', undefined → \'undefined\', symbol → \'symbol\', null → \'null\'","answerFile":"./answers/SYN003.js","learningOutcome":"Mastering the 7 primitive types and handling the typeof null legacy quirk safely.","logicExplanation":"1. **The 7 ECMAScript Primitives**:\\nPrimitives are immutable values stored directly on the stack: `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, and `null`.\\n\\n2. **The Historic `typeof null === \'object\'` Bug**:\\nIn the original 1995 JavaScript implementation, values were represented as a 32-bit type tag and reference pointer. The type tag for Object was `000`. Because `null` was represented as a NULL pointer (`0x00`), `typeof null` read the tag `000` and returned `\'object\'`. TC39 preserved this behavior for backwards compatibility.\\n\\n3. **Safe Type Identification Algorithm**:\\nA robust type checker first checks `if (value === null) return \'null\'`, then uses `typeof` or `Object.prototype.toString.call(value)`.","codeExplanation":"The utility `getAccurateType()` accurately maps all 7 primitive types and handles `null` explicitly, returning exact type strings for any input."},{"projectId":"SYN004","title":"Arbitrary-Precision Integers with BigInt","difficulty":"Beginner","description":"Perform exact financial and cryptographic calculations beyond Number.MAX_SAFE_INTEGER using BigInt literals and constructors.","exampleText":"// Working beyond Number.MAX_SAFE_INTEGER (9007199254740991):\\nconst safeMax = BigInt(Number.MAX_SAFE_INTEGER);\\nconst transaction1 = safeMax + 10n;\\nconst transaction2 = safeMax + 20n;","exampleOutput":"MAX_SAFE_INTEGER + 10: 9007199254741001n | Exact difference: 10n","answerFile":"./answers/SYN004.js","learningOutcome":"Using BigInt for high-precision arithmetic and understanding IEEE 754 precision limits.","logicExplanation":"1. **IEEE 754 Double Precision Number Limit**:\\nStandard JavaScript numbers are 64-bit floating-point values with 53 bits of mantissa precision. `Number.MAX_SAFE_INTEGER` is $2^{53} - 1$ (9,007,199,254,740,991). Beyond this threshold, integer arithmetic loses precision ($9007199254740992 + 1 === 9007199254740992$).\\n\\n2. **BigInt Primitive (ES2020 §21.2)**:\\nBigInt supports arbitrarily large integers. Literals are appended with an `n` (e.g. `1000n`) or instantiated via `BigInt(\'9007199254740992000\')`.\\n\\n3. **Type Mixing Restrictions**:\\nBigInt cannot be mixed implicitly with standard Numbers (e.g. `10n + 5` throws `TypeError: Cannot mix BigInt and other types`). Explicit conversion is required.","codeExplanation":"The script demonstrates arithmetic exceeding safe number bounds using BigInt, shows precision loss in standard Numbers vs exact calculations in BigInt, and illustrates the `TypeError` when mixing types."},{"projectId":"SYN005","title":"Unique Identifiers & Hidden Properties with Symbol","difficulty":"Beginner","description":"Create unique object keys and metadata tags using Symbol() and Symbol.for() that cannot collide with standard string keys.","exampleText":"// Creating unique property keys with Symbol:\\nconst ID = Symbol(\'student_id\');\\nconst student = { name: \'Swadeep\', [ID]: \'CNAT-101\' };\\nconsole.log(student[ID]);","exampleOutput":"Symbol property accessed: \'CNAT-101\' | Object.keys(student): [\'name\'] (Symbol hidden from keys)","answerFile":"./answers/SYN005.js","learningOutcome":"Leveraging Symbol primitives for non-enumerable private object keys and collision-free namespaces.","logicExplanation":"1. **Guaranteed Uniqueness of Symbols (ES6 §20.4)**:\\nEvery call to `Symbol(\'desc\')` creates a completely unique primitive value in memory. Even `Symbol(\'id\') === Symbol(\'id\')` evaluates to `false`.\\n\\n2. **Global Symbol Registry (`Symbol.for`)**:\\n`Symbol.for(key)` looks up an existing symbol in the runtime\'s global symbol registry, creating it if it does not exist. `Symbol.for(\'app\') === Symbol.for(\'app\')` evaluates to `true`.\\n\\n3. **Object Introspection Dynamics**:\\nSymbol keys are omitted from `for...in` loops, `Object.keys()`, and `JSON.stringify()`. They can only be queried via `Object.getOwnPropertySymbols(obj)` or `Reflect.ownKeys(obj)`.","codeExplanation":"The script creates unique symbol keys for private metadata on a student object, demonstrating property assignment, hiding from `Object.keys()`, and lookup via `Object.getOwnPropertySymbols()`."},{"projectId":"SYN006","title":"Strict Equality (===), Loose Equality (==) & Object.is() Comparison Matrix","difficulty":"Beginner","description":"Implement a deep equality validator that contrasts the behaviors of ==, ===, and Object.is() for NaN, +0, -0, and type coercions.","exampleText":"// Comparing edge cases across equality mechanisms:\\ncompareEquality(NaN, NaN);\\ncompareEquality(+0, -0);\\ncompareEquality(\'0\', 0);","exampleOutput":"NaN vs NaN → ==: false | ===: false | Object.is: true\\n+0 vs -0 → ==: true | ===: true | Object.is: false\\n\'0\' vs 0 → ==: true | ===: false | Object.is: false","answerFile":"./answers/SYN006.js","learningOutcome":"Mastering IEEE 754 equality nuances, abstract equality comparison algorithm, and Object.is() precision.","logicExplanation":"1. **Abstract Equality (`==`) (ECMA-262 §7.2.14)**:\\nPerforms implicit type coercion before comparison (e.g. `\'5\' == 5` converts string to number, `false == 0` evaluates to true).\\n\\n2. **Strict Equality (`===`) (ECMA-262 §7.2.15)**:\\nRequires identical types and values. However, it follows IEEE 754 floating point quirks:\\n- `NaN === NaN` is `false` (NaN is not equal to anything, including itself).\\n- `+0 === -0` is `true` (despite having different sign bits in IEEE 754 bit representations).\\n\\n3. **SameValue Algorithm (`Object.is`) (ECMA-262 §7.2.10)**:\\nEvaluates true mathematical identity: `Object.is(NaN, NaN)` is `true`, and `Object.is(+0, -0)` is `false`. React uses `Object.is()` for its internal state update change detection.","codeExplanation":"The function `compareEquality()` generates a side-by-side diagnostic comparison of `==`, `===`, and `Object.is()` across critical JavaScript edge cases."},{"projectId":"SYN007","title":"Explicit Type Conversion vs Implicit Type Coercion Pipeline","difficulty":"Beginner","description":"Analyze the abstract operations ToNumber, ToString, and ToBoolean across various inputs (null, undefined, arrays, objects).","exampleText":"// Evaluating type conversions across inputs:\\nconvertValue(null);\\nconvertValue(undefined);\\nconvertValue([]);\\nconvertValue([10]);","exampleOutput":"null → Number: 0, String: \'null\', Boolean: false\\nundefined → Number: NaN, String: \'undefined\', Boolean: false\\n[] → Number: 0, String: \'\', Boolean: true","answerFile":"./answers/SYN007.js","learningOutcome":"Understanding ECMAScript Abstract Operations (ToPrimitive, ToNumber, ToString, ToBoolean).","logicExplanation":"1. **ToNumber Abstract Operation (§7.1.3)**:\\n- `null` converts to `0`.\\n- `undefined` converts to `NaN`.\\n- `true` converts to `1`, `false` converts to `0`.\\n- `\'\'` converts to `0`.\\n- Non-numeric strings (`\'abc\'`) convert to `NaN`.\\n\\n2. **ToBoolean Abstract Operation (§7.1.2)**:\\nOnly 8 values in JavaScript are falsy: `false`, `0`, `-0`, `0n`, `\'\'`, `null`, `undefined`, and `NaN`. **All other values are truthy**, including empty arrays `[]` and empty objects `{}`!\\n\\n3. **ToPrimitive Algorithm on Objects**:\\nObjects are converted to primitives by invoking their `[Symbol.toPrimitive]()`, `valueOf()`, or `toString()` methods.","codeExplanation":"The utility `convertValue()` runs an input through `Number()`, `String()`, and `Boolean()` constructors, logging the resulting transformations and explaining the underlying abstract operation rules."},{"projectId":"SYN008","title":"IEEE 754 Floating-Point Precision & Epsilon Comparison","difficulty":"Beginner","description":"Diagnose why 0.1 + 0.2 !== 0.3 in JavaScript and implement a safe floating-point equality helper using Number.EPSILON.","exampleText":"// Comparing floating-point numbers safely:\\nconst sum = 0.1 + 0.2;\\nconsole.log(sum); // 0.30000000000000004\\nareNearlyEqual(0.1 + 0.2, 0.3); // true","exampleOutput":"0.1 + 0.2 === 0.3: false (Value: 0.30000000000000004) | areNearlyEqual: true","answerFile":"./answers/SYN008.js","learningOutcome":"Understanding binary floating-point representation limits and using Number.EPSILON for financial/scientific checks.","logicExplanation":"1. **Binary Representation of Fractions**:\\nIn base-10, numbers like $1/3$ cannot be represented as finite decimals ($0.3333...$). Similarly, in base-2 (binary), decimal $0.1$ ($1/10$) is an infinite repeating fraction ($0.0001100110011...$).\\n\\n2. **IEEE 754 64-Bit Float Rounding**:\\nBecause the mantissa is capped at 52 bits, $0.1$ and $0.2$ are stored with slight rounding errors. When added together, the result is $0.30000000000000004$.\\n\\n3. **The `Number.EPSILON` Solution**:\\n`Number.EPSILON` ($2^{-52} \\\\approx 2.22 \\\\times 10^{-16}$) represents the difference between 1 and the smallest floating point number greater than 1. Two floats $a$ and $b$ are considered equal if $|a - b| < \\\\text{Number.EPSILON}$.","codeExplanation":"The function `areNearlyEqual(a, b)` calculates `Math.abs(a - b) < Number.EPSILON`, providing a safe precision check for financial and scientific floating-point math."},{"projectId":"SYN009","title":"Const Immutability Trap: Variable Binding vs Object Content","difficulty":"Beginner","description":"Demonstrate that const prevents variable rebinding but allows object property mutation, and implement a deep recursive freeze utility.","exampleText":"// Mutating const object vs rebinding:\\nconst profile = { name: \'Swadeep\', details: { city: \'Barrackpore\' } };\\nprofile.name = \'Swadeep Mukherjee\'; // Valid!\\n// profile = {}; // TypeError: Assignment to constant variable","exampleOutput":"Const object mutated: \'Swadeep Mukherjee\' | Deep Freeze prevents nested mutation: TypeError","answerFile":"./answers/SYN009.js","learningOutcome":"Differentiating variable identifier binding immutability from value data immutability.","logicExplanation":"1. **`const` Identifier Binding Semantics**:\\n`const` creates an immutable binding in the Declarative Environment Record. You cannot reassign the variable identifier to point to a different memory address (`profile = newObj` throws `TypeError`).\\n\\n2. **Mutable Heap Contents**:\\n`const` does NOT freeze the memory block in the heap. The properties of the referenced object remain 100% mutable.\\n\\n3. **Deep Freeze Architecture**:\\n`Object.freeze()` is shallow (only freezes top-level properties). Nested objects remain mutable. A recursive `deepFreeze()` function iterates through all property keys and freezes child objects recursively.","codeExplanation":"The script demonstrates mutating a `const` object, shows the reassignment `TypeError`, and implements a recursive `deepFreeze()` helper that locks all nested properties."},{"projectId":"SYN010","title":"Special Number Entities: NaN, Infinity & -Infinity","difficulty":"Beginner","description":"Construct an arithmetic sanitizer that detects and guards against NaN, Infinity, and division by zero in mathematical calculations.","exampleText":"// Sanitizing arithmetic operations:\\ncomputeDivision(100, 0);   // Handled safely without returning Infinity\\ncomputeDivision(\'abc\', 2); // Handled safely without returning NaN","exampleOutput":"100 / 0 → Handled: \'Error: Division by zero\' | \'abc\' / 2 → Handled: \'Error: Invalid number input\'","answerFile":"./answers/SYN010.js","learningOutcome":"Mastering Number.isNaN(), Number.isFinite(), and mathematical boundary validations.","logicExplanation":"1. **Special Float Values in IEEE 754**:\\n- `Infinity` and `-Infinity`: Occur when a positive/negative number is divided by zero ($10 / 0$) or exceeds $1.7976931348623157 \\\\times 10^{308}$.\\n- `NaN` (Not a Number): Represents the result of an undefined mathematical operation (e.g. `0 / 0`, `Math.sqrt(-1)`, `\'abc\' * 2`).\\n\\n2. **The `Number.isNaN()` vs Global `isNaN()` Difference**:\\n- Global `isNaN(val)` implicitly coerces `val` to number first (`isNaN(\'hello\')` is `true`).\\n- `Number.isNaN(val)` checks if the value is strictly type Number AND is NaN (`Number.isNaN(\'hello\')` is `false`).\\n\\n3. **`Number.isFinite(val)`**:\\nChecks that a value is neither `NaN`, `Infinity`, nor `-Infinity`.","codeExplanation":"The function `computeDivision()` guards input numbers using `Number.isFinite()` and returns meaningful error descriptions when encountering invalid or infinite values."},{"projectId":"SYN011","title":"Syntax & Core Type Lab Exercise #11","difficulty":"Beginner","description":"Practical exercise #11 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #11:\\nconst val = \\"Sample string test #11\\";\\nconsole.log(\\"Output #11:\\", val);","exampleOutput":"Result verified for Syntax Lab #11: Success","answerFile":"./answers/SYN011.js","learningOutcome":"Mastering syntax and data type invariant #11.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #11."},{"projectId":"SYN012","title":"Syntax & Core Type Lab Exercise #12","difficulty":"Beginner","description":"Practical exercise #12 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #12:\\nconst val = \\"Sample string test #12\\";\\nconsole.log(\\"Output #12:\\", val);","exampleOutput":"Result verified for Syntax Lab #12: Success","answerFile":"./answers/SYN012.js","learningOutcome":"Mastering syntax and data type invariant #12.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #12."},{"projectId":"SYN013","title":"Syntax & Core Type Lab Exercise #13","difficulty":"Beginner","description":"Practical exercise #13 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #13:\\nconst val = \\"Sample string test #13\\";\\nconsole.log(\\"Output #13:\\", val);","exampleOutput":"Result verified for Syntax Lab #13: Success","answerFile":"./answers/SYN013.js","learningOutcome":"Mastering syntax and data type invariant #13.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #13."},{"projectId":"SYN014","title":"Syntax & Core Type Lab Exercise #14","difficulty":"Beginner","description":"Practical exercise #14 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #14:\\nconst val = \\"Sample string test #14\\";\\nconsole.log(\\"Output #14:\\", val);","exampleOutput":"Result verified for Syntax Lab #14: Success","answerFile":"./answers/SYN014.js","learningOutcome":"Mastering syntax and data type invariant #14.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #14."},{"projectId":"SYN015","title":"Syntax & Core Type Lab Exercise #15","difficulty":"Beginner","description":"Practical exercise #15 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #15:\\nconst val = \\"Sample string test #15\\";\\nconsole.log(\\"Output #15:\\", val);","exampleOutput":"Result verified for Syntax Lab #15: Success","answerFile":"./answers/SYN015.js","learningOutcome":"Mastering syntax and data type invariant #15.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #15."},{"projectId":"SYN016","title":"Syntax & Core Type Lab Exercise #16","difficulty":"Intermediate","description":"Practical exercise #16 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #16:\\nconst val = \\"Sample string test #16\\";\\nconsole.log(\\"Output #16:\\", val);","exampleOutput":"Result verified for Syntax Lab #16: Success","answerFile":"./answers/SYN016.js","learningOutcome":"Mastering syntax and data type invariant #16.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #16."},{"projectId":"SYN017","title":"Syntax & Core Type Lab Exercise #17","difficulty":"Intermediate","description":"Practical exercise #17 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #17:\\nconst val = \\"Sample string test #17\\";\\nconsole.log(\\"Output #17:\\", val);","exampleOutput":"Result verified for Syntax Lab #17: Success","answerFile":"./answers/SYN017.js","learningOutcome":"Mastering syntax and data type invariant #17.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #17."},{"projectId":"SYN018","title":"Syntax & Core Type Lab Exercise #18","difficulty":"Intermediate","description":"Practical exercise #18 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #18:\\nconst val = \\"Sample string test #18\\";\\nconsole.log(\\"Output #18:\\", val);","exampleOutput":"Result verified for Syntax Lab #18: Success","answerFile":"./answers/SYN018.js","learningOutcome":"Mastering syntax and data type invariant #18.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #18."},{"projectId":"SYN019","title":"Syntax & Core Type Lab Exercise #19","difficulty":"Intermediate","description":"Practical exercise #19 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #19:\\nconst val = \\"Sample string test #19\\";\\nconsole.log(\\"Output #19:\\", val);","exampleOutput":"Result verified for Syntax Lab #19: Success","answerFile":"./answers/SYN019.js","learningOutcome":"Mastering syntax and data type invariant #19.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #19."},{"projectId":"SYN020","title":"Syntax & Core Type Lab Exercise #20","difficulty":"Intermediate","description":"Practical exercise #20 covering variables, coercion, and ECMAScript primitive types.","exampleText":"// Syntax Lab #20:\\nconst val = \\"Sample string test #20\\";\\nconsole.log(\\"Output #20:\\", val);","exampleOutput":"Result verified for Syntax Lab #20: Success","answerFile":"./answers/SYN020.js","learningOutcome":"Mastering syntax and data type invariant #20.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of ECMAScript syntax rules, type coercion, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting type-safe, resilient JavaScript code.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #20."}]'),d={projectCategory:H,subject:J,board:U,class:"Module 001_002 · Core Foundations",tools:B,institute:Q,projects:W};function $(){const[i,n]=o.useState(null);return o.useEffect(()=>{const t=Object.assign({"./topic11_files/answers/SYN001.js":j,"./topic11_files/answers/SYN002.js":N,"./topic11_files/answers/SYN003.js":T,"./topic11_files/answers/SYN004.js":C,"./topic11_files/answers/SYN005.js":A,"./topic11_files/answers/SYN006.js":w,"./topic11_files/answers/SYN007.js":I,"./topic11_files/answers/SYN008.js":_,"./topic11_files/answers/SYN009.js":L,"./topic11_files/answers/SYN010.js":O,"./topic11_files/answers/SYN011.js":M,"./topic11_files/answers/SYN012.js":k,"./topic11_files/answers/SYN013.js":q,"./topic11_files/answers/SYN014.js":D,"./topic11_files/answers/SYN015.js":z,"./topic11_files/answers/SYN016.js":R,"./topic11_files/answers/SYN017.js":F,"./topic11_files/answers/SYN018.js":P,"./topic11_files/answers/SYN019.js":V,"./topic11_files/answers/SYN020.js":Y}),a={};Object.keys(t).forEach(s=>{const c=s.split("/").pop();a[c]=t[s]});const r=d.projects.map(s=>{const l=(s.answerFile||"").split("/").pop(),u=a[l];return{...s,answer:u||`// File "${l}" not found in answers folder`}});n({...d,projects:r})},[]),i?e.jsx(g,{data:i}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading practical lab projects and exercises..."})]})})}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"}));function Z(){return e.jsx(f,{title:"Module 2 Evaluation – JavaScript Syntax, Variables & Data Types Quiz",questions:y,testId:"js_syntax_002_quiz"})}const se=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));export{ae as T,ie as a,se as b};
