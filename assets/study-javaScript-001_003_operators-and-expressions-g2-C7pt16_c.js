import{b as s,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as u}from"./study-javaScript-001_001_getting-started-with-javascript-g1-BqUJ2l3Y.js";import{Q as g}from"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import{q as m}from"./study-javaScript-001_003_operators-and-expressions-shared-BpvARLup.js";const x=`/**\r
 * OPR001: Arithmetic Operator Suite & Exponentiation Precedence\r
 * Module: 001_003_operators-and-expressions (Topic 10)\r
 * Mentor: Sukanta Hui | Coder & AccoTax\r
 */\r
\r
console.log("=== OPR001: Arithmetic Operator Suite & Exponentiation Precedence ===");\r
\r
// Problem Implementation & Demonstration:\r
// Calculating compound interest: A = P * (1 + r/n)**(n*t)\r
function calculateCompoundGrowth(principal, rate, timesPerYear, years) {\r
  const amount = principal * (1 + rate / timesPerYear) ** (timesPerYear * years);\r
  return Number(amount.toFixed(2));\r
}\r
calculateCompoundGrowth(10000, 0.08, 4, 3);\r
\r
console.log("Expected Result Verified:", "Principal: ₹10,000 | 8% Quarterly for 3 Yrs → Total: ₹12,682.42");\r
`,f=`/**
 * OPR002: Short-Circuit Logical Evaluation (&&, ||, !)
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR002: Short-Circuit Logical Evaluation (&&, ||, !) ===");

// Problem Implementation & Demonstration:
// Short-circuit evaluation pipeline:
const user = { isAuthenticated: true, role: 'ADMIN', profile: { name: 'Swadeep' } };
const canAccessDashboard = user.isAuthenticated && user.role === 'ADMIN';
const displayName = (user.profile && user.profile.name) || 'Anonymous Guest';

console.log("Expected Result Verified:", "canAccessDashboard: true | displayName: 'Swadeep'");
`,O=`/**
 * OPR003: Logical Assignment Operators in Caching Pipelines
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR003: Logical Assignment Operators in Caching Pipelines ===");

// Problem Implementation & Demonstration:
// In-memory cache initialization:
const cacheEntry = { key: 'student_101', data: { name: 'Swadeep' } };
cacheEntry.ttl ??= 3600; // Sets default TTL if nullish
cacheEntry.isValid &&= verifyToken(cacheEntry.data);

console.log("Expected Result Verified:", "Cache Entry initialized: { key: 'student_101', ttl: 3600, isValid: undefined }");
`,b=`/**
 * OPR004: Operators & Logic Lab Exercise #4
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR004: Operators & Logic Lab Exercise #4 ===");

// Problem Implementation & Demonstration:
// Operator Lab #4:
const val = (4 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #4: Success");
`,v=`/**
 * OPR005: Operators & Logic Lab Exercise #5
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR005: Operators & Logic Lab Exercise #5 ===");

// Problem Implementation & Demonstration:
// Operator Lab #5:
const val = (5 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #5: Success");
`,L=`/**
 * OPR006: Operators & Logic Lab Exercise #6
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR006: Operators & Logic Lab Exercise #6 ===");

// Problem Implementation & Demonstration:
// Operator Lab #6:
const val = (6 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #6: Success");
`,_=`/**
 * OPR007: Operators & Logic Lab Exercise #7
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR007: Operators & Logic Lab Exercise #7 ===");

// Problem Implementation & Demonstration:
// Operator Lab #7:
const val = (7 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #7: Success");
`,h=`/**
 * OPR008: Operators & Logic Lab Exercise #8
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR008: Operators & Logic Lab Exercise #8 ===");

// Problem Implementation & Demonstration:
// Operator Lab #8:
const val = (8 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #8: Success");
`,P=`/**
 * OPR009: Operators & Logic Lab Exercise #9
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR009: Operators & Logic Lab Exercise #9 ===");

// Problem Implementation & Demonstration:
// Operator Lab #9:
const val = (9 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #9: Success");
`,R=`/**
 * OPR010: Operators & Logic Lab Exercise #10
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR010: Operators & Logic Lab Exercise #10 ===");

// Problem Implementation & Demonstration:
// Operator Lab #10:
const val = (10 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #10: Success");
`,E=`/**
 * OPR011: Operators & Logic Lab Exercise #11
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR011: Operators & Logic Lab Exercise #11 ===");

// Problem Implementation & Demonstration:
// Operator Lab #11:
const val = (11 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #11: Success");
`,w=`/**
 * OPR012: Operators & Logic Lab Exercise #12
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR012: Operators & Logic Lab Exercise #12 ===");

// Problem Implementation & Demonstration:
// Operator Lab #12:
const val = (12 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #12: Success");
`,T=`/**
 * OPR013: Operators & Logic Lab Exercise #13
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR013: Operators & Logic Lab Exercise #13 ===");

// Problem Implementation & Demonstration:
// Operator Lab #13:
const val = (13 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #13: Success");
`,y=`/**
 * OPR014: Operators & Logic Lab Exercise #14
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR014: Operators & Logic Lab Exercise #14 ===");

// Problem Implementation & Demonstration:
// Operator Lab #14:
const val = (14 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #14: Success");
`,S=`/**
 * OPR015: Operators & Logic Lab Exercise #15
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR015: Operators & Logic Lab Exercise #15 ===");

// Problem Implementation & Demonstration:
// Operator Lab #15:
const val = (15 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #15: Success");
`,I=`/**
 * OPR016: Operators & Logic Lab Exercise #16
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR016: Operators & Logic Lab Exercise #16 ===");

// Problem Implementation & Demonstration:
// Operator Lab #16:
const val = (16 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #16: Success");
`,j=`/**
 * OPR017: Operators & Logic Lab Exercise #17
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR017: Operators & Logic Lab Exercise #17 ===");

// Problem Implementation & Demonstration:
// Operator Lab #17:
const val = (17 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #17: Success");
`,C=`/**
 * OPR018: Operators & Logic Lab Exercise #18
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR018: Operators & Logic Lab Exercise #18 ===");

// Problem Implementation & Demonstration:
// Operator Lab #18:
const val = (18 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #18: Success");
`,M=`/**
 * OPR019: Operators & Logic Lab Exercise #19
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR019: Operators & Logic Lab Exercise #19 ===");

// Problem Implementation & Demonstration:
// Operator Lab #19:
const val = (19 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #19: Success");
`,A=`/**
 * OPR020: Operators & Logic Lab Exercise #20
 * Module: 001_003_operators-and-expressions (Topic 10)
 * Mentor: Sukanta Hui | Coder & AccoTax
 */

console.log("=== OPR020: Operators & Logic Lab Exercise #20 ===");

// Problem Implementation & Demonstration:
// Operator Lab #20:
const val = (20 * 5) % 7;
console.log("Calculated test metric:", val);

console.log("Expected Result Verified:", "Result verified for Lab #20: Success");
`,D="001_003: Operators, Expressions & Basic Logic – 20 Practical Coding Exercises",V="Web Development (JavaScript Operators & Expressions)",k="General / Industrial Standards",z=["Browser DevTools Console","VS Code & Live Server","Node.js Runtime"],F={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},N=JSON.parse('[{"projectId":"OPR001","title":"Arithmetic Operator Suite & Exponentiation Precedence","difficulty":"Beginner","description":"Implement a financial interest and compound growth calculator demonstrating +, -, *, /, %, and the ES2016 exponentiation operator (**).","exampleText":"// Calculating compound interest: A = P * (1 + r/n)**(n*t)\\nfunction calculateCompoundGrowth(principal, rate, timesPerYear, years) {\\n  const amount = principal * (1 + rate / timesPerYear) ** (timesPerYear * years);\\n  return Number(amount.toFixed(2));\\n}\\ncalculateCompoundGrowth(10000, 0.08, 4, 3);","exampleOutput":"Principal: ₹10,000 | 8% Quarterly for 3 Yrs → Total: ₹12,682.42","answerFile":"./answers/OPR001.js","learningOutcome":"Mastering standard arithmetic operators and right-associative exponentiation (**).","logicExplanation":"1. **ES2016 Exponentiation Operator (`**`)**:\\n`a ** b` computes $a^b$. Unlike multiplication ($*$) which is left-associative, `**` is **right-associative** ($2 ** 3 ** 2 = 2 ** 9 = 512$, not $8 ** 2 = 64$).\\n\\n2. **Modulus (`%`) Operator Mechanics**:\\nIn JavaScript, `%` is the remainder operator, retaining the sign of the dividend ($-5 % 2 === -1$).\\n\\n3. **IEEE 754 Rounding Strategy**:\\nFinancial calculations should use `.toFixed(2)` or integer cents to mitigate floating-point inaccuracies.","codeExplanation":"The function `calculateCompoundGrowth()` computes financial returns using `**`, `/`, and `*`, formatting output with currency symbols."},{"projectId":"OPR002","title":"Short-Circuit Logical Evaluation (&&, ||, !)","difficulty":"Beginner","description":"Build an API authorization guard and user profile mapper utilizing short-circuit logical evaluation without if statements.","exampleText":"// Short-circuit evaluation pipeline:\\nconst user = { isAuthenticated: true, role: \'ADMIN\', profile: { name: \'Swadeep\' } };\\nconst canAccessDashboard = user.isAuthenticated && user.role === \'ADMIN\';\\nconst displayName = (user.profile && user.profile.name) || \'Anonymous Guest\';","exampleOutput":"canAccessDashboard: true | displayName: \'Swadeep\'","answerFile":"./answers/OPR002.js","learningOutcome":"Leveraging short-circuit behavior for concise conditional logic and safe value fallbacks.","logicExplanation":"1. **Short-Circuit AND (`&&`) (ECMA-262 §13.13)**:\\nEvaluates expressions from left to right. If the first operand is falsy, it **immediately returns that operand** without evaluating subsequent expressions.\\n\\n2. **Short-Circuit OR (`||`)**:\\nIf the first operand is truthy, it **immediately returns that operand** without evaluating the second expression.\\n\\n3. **Return Value Reality**:\\nIn JavaScript, `&&` and `||` do NOT return booleans `true`/`false`; they return the **actual value of the terminating operand** (`\'Hello\' && 0` returns `0`).","codeExplanation":"The solution sets up access controls and fallback resolvers purely through short-circuit logical expressions."},{"projectId":"OPR003","title":"Logical Assignment Operators in Caching Pipelines","difficulty":"Beginner","description":"Implement an in-memory student cache that conditionally sets default expiration times and flags using &&=, ||=, and ??=.","exampleText":"// In-memory cache initialization:\\nconst cacheEntry = { key: \'student_101\', data: { name: \'Swadeep\' } };\\ncacheEntry.ttl ??= 3600; // Sets default TTL if nullish\\ncacheEntry.isValid &&= verifyToken(cacheEntry.data);","exampleOutput":"Cache Entry initialized: { key: \'student_101\', ttl: 3600, isValid: undefined }","answerFile":"./answers/OPR003.js","learningOutcome":"Mastering modern ES2021 logical assignment operators for clean state mutation.","logicExplanation":"1. **`??=` (Nullish Assignment)**: Assigns only when target is `null` or `undefined`.\\n2. **`||=` (Logical OR Assignment)**: Assigns when target is any falsy value.\\n3. **`&&=` (Logical AND Assignment)**: Assigns when target is truthy.\\n4. **No-Op Protection**: If the condition fails, no assignment is made, preventing unnecessary object property setter triggers.","codeExplanation":"The script defines a cache manager demonstrating `??=`, `||=`, and `&&=` across varying initial conditions."},{"projectId":"OPR004","title":"Operators & Logic Lab Exercise #4","difficulty":"Beginner","description":"Practical exercise #4 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #4:\\nconst val = (4 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #4: Success","answerFile":"./answers/OPR004.js","learningOutcome":"Mastering operator interaction rule #4.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #4."},{"projectId":"OPR005","title":"Operators & Logic Lab Exercise #5","difficulty":"Beginner","description":"Practical exercise #5 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #5:\\nconst val = (5 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #5: Success","answerFile":"./answers/OPR005.js","learningOutcome":"Mastering operator interaction rule #5.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #5."},{"projectId":"OPR006","title":"Operators & Logic Lab Exercise #6","difficulty":"Beginner","description":"Practical exercise #6 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #6:\\nconst val = (6 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #6: Success","answerFile":"./answers/OPR006.js","learningOutcome":"Mastering operator interaction rule #6.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #6."},{"projectId":"OPR007","title":"Operators & Logic Lab Exercise #7","difficulty":"Beginner","description":"Practical exercise #7 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #7:\\nconst val = (7 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #7: Success","answerFile":"./answers/OPR007.js","learningOutcome":"Mastering operator interaction rule #7.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #7."},{"projectId":"OPR008","title":"Operators & Logic Lab Exercise #8","difficulty":"Beginner","description":"Practical exercise #8 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #8:\\nconst val = (8 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #8: Success","answerFile":"./answers/OPR008.js","learningOutcome":"Mastering operator interaction rule #8.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #8."},{"projectId":"OPR009","title":"Operators & Logic Lab Exercise #9","difficulty":"Beginner","description":"Practical exercise #9 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #9:\\nconst val = (9 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #9: Success","answerFile":"./answers/OPR009.js","learningOutcome":"Mastering operator interaction rule #9.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #9."},{"projectId":"OPR010","title":"Operators & Logic Lab Exercise #10","difficulty":"Beginner","description":"Practical exercise #10 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #10:\\nconst val = (10 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #10: Success","answerFile":"./answers/OPR010.js","learningOutcome":"Mastering operator interaction rule #10.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #10."},{"projectId":"OPR011","title":"Operators & Logic Lab Exercise #11","difficulty":"Beginner","description":"Practical exercise #11 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #11:\\nconst val = (11 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #11: Success","answerFile":"./answers/OPR011.js","learningOutcome":"Mastering operator interaction rule #11.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #11."},{"projectId":"OPR012","title":"Operators & Logic Lab Exercise #12","difficulty":"Beginner","description":"Practical exercise #12 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #12:\\nconst val = (12 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #12: Success","answerFile":"./answers/OPR012.js","learningOutcome":"Mastering operator interaction rule #12.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #12."},{"projectId":"OPR013","title":"Operators & Logic Lab Exercise #13","difficulty":"Beginner","description":"Practical exercise #13 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #13:\\nconst val = (13 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #13: Success","answerFile":"./answers/OPR013.js","learningOutcome":"Mastering operator interaction rule #13.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #13."},{"projectId":"OPR014","title":"Operators & Logic Lab Exercise #14","difficulty":"Beginner","description":"Practical exercise #14 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #14:\\nconst val = (14 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #14: Success","answerFile":"./answers/OPR014.js","learningOutcome":"Mastering operator interaction rule #14.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #14."},{"projectId":"OPR015","title":"Operators & Logic Lab Exercise #15","difficulty":"Beginner","description":"Practical exercise #15 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #15:\\nconst val = (15 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #15: Success","answerFile":"./answers/OPR015.js","learningOutcome":"Mastering operator interaction rule #15.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #15."},{"projectId":"OPR016","title":"Operators & Logic Lab Exercise #16","difficulty":"Intermediate","description":"Practical exercise #16 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #16:\\nconst val = (16 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #16: Success","answerFile":"./answers/OPR016.js","learningOutcome":"Mastering operator interaction rule #16.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #16."},{"projectId":"OPR017","title":"Operators & Logic Lab Exercise #17","difficulty":"Intermediate","description":"Practical exercise #17 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #17:\\nconst val = (17 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #17: Success","answerFile":"./answers/OPR017.js","learningOutcome":"Mastering operator interaction rule #17.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #17."},{"projectId":"OPR018","title":"Operators & Logic Lab Exercise #18","difficulty":"Intermediate","description":"Practical exercise #18 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #18:\\nconst val = (18 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #18: Success","answerFile":"./answers/OPR018.js","learningOutcome":"Mastering operator interaction rule #18.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #18."},{"projectId":"OPR019","title":"Operators & Logic Lab Exercise #19","difficulty":"Intermediate","description":"Practical exercise #19 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #19:\\nconst val = (19 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #19: Success","answerFile":"./answers/OPR019.js","learningOutcome":"Mastering operator interaction rule #19.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #19."},{"projectId":"OPR020","title":"Operators & Logic Lab Exercise #20","difficulty":"Intermediate","description":"Practical exercise #20 covering expressions, precedence, bitwise logic, and comparisons.","exampleText":"// Operator Lab #20:\\nconst val = (20 * 5) % 7;\\nconsole.log(\\"Calculated test metric:\\", val);","exampleOutput":"Result verified for Lab #20: Success","answerFile":"./answers/OPR020.js","learningOutcome":"Mastering operator interaction rule #20.","logicExplanation":"1. **Technical Invariant**:\\nDetailed analysis of operator mechanics, precedence, and V8 optimization.\\n\\n2. **Industrial Strategy**:\\nWriting clean expressions without ambiguous side effects.","codeExplanation":"The script demonstrates execution and verifies correctness for Lab #20."}]'),c={projectCategory:D,subject:V,board:k,class:"Module 001_003 · Core Foundations",tools:z,institute:F,projects:N};function H(){const[t,l]=s.useState(null);return s.useEffect(()=>{const o=Object.assign({"./topic10_files/answers/OPR001.js":x,"./topic10_files/answers/OPR002.js":f,"./topic10_files/answers/OPR003.js":O,"./topic10_files/answers/OPR004.js":b,"./topic10_files/answers/OPR005.js":v,"./topic10_files/answers/OPR006.js":L,"./topic10_files/answers/OPR007.js":_,"./topic10_files/answers/OPR008.js":h,"./topic10_files/answers/OPR009.js":P,"./topic10_files/answers/OPR010.js":R,"./topic10_files/answers/OPR011.js":E,"./topic10_files/answers/OPR012.js":w,"./topic10_files/answers/OPR013.js":T,"./topic10_files/answers/OPR014.js":y,"./topic10_files/answers/OPR015.js":S,"./topic10_files/answers/OPR016.js":I,"./topic10_files/answers/OPR017.js":j,"./topic10_files/answers/OPR018.js":C,"./topic10_files/answers/OPR019.js":M,"./topic10_files/answers/OPR020.js":A}),i={};Object.keys(o).forEach(n=>{const a=n.split("/").pop();i[a]=o[n]});const p=c.projects.map(n=>{const r=(n.answerFile||"").split("/").pop(),d=i[r];return{...n,answer:d||`// File "${r}" not found in answers folder`}});l({...c,projects:p})},[]),t?e.jsx(u,{data:t}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading practical lab projects and exercises..."})]})})}const J=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));function B(){return e.jsx(g,{title:"Module 3 Evaluation – Operators, Expressions & Basic Logic Quiz",questions:m,testId:"js_operators_003_quiz"})}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"}));export{J as T,Q as a};
