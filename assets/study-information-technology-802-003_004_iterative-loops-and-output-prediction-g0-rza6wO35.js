import{j as e,b as d}from"./vendor-react-core-ChRuzK86.js";import{F as h,P as u,T as b}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{g as f,aj as y,e as S,h as E,k as g,j as I,bD as k,c0 as j,ad as w,bq as C,c as v,P as O,x as T,b as A}from"./vendor-icons-DglONwLN.js";import{J as R}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const P=[{question:"What is the primary difference between an entry-controlled loop and an exit-controlled loop in Java?",answer:"In an entry-controlled loop (such as for and while), the test condition is evaluated before executing the loop body; if the condition is false initially, the body does not execute at all. In an exit-controlled loop (such as do-while), the loop body executes first, and the condition is evaluated at the bottom, guaranteeing at least one execution.",marks:2,hint:"Think about where the test condition is checked (top vs bottom)."},{question:"Which loop in Java is an exit-controlled loop?",options:["for loop","while loop","do-while loop","enhanced for-each loop"],correctAnswer:2,explanation:"The do-while loop is the only exit-controlled loop in Java because its Boolean condition is checked after the execution of the statements in the loop body.",marks:1},{question:"How many times will a while loop execute if its test condition is initially false?",options:["0 times","1 time","Infinite times","Compilation error"],correctAnswer:0,explanation:"Because the while loop evaluates its condition at the entry point before running the body, an initially false condition causes zero executions.",marks:1},{question:"How many times will a do-while loop execute if its test condition is initially false?",options:["0 times","1 time","2 times","Infinite times"],correctAnswer:1,explanation:"A do-while loop executes the body first before checking the condition at the exit point, so it always executes at least once regardless of the condition.",marks:1},{question:"State the syntax of the while loop and do-while loop in Java.",answer:`Syntax of while loop:
while (condition) {
    // body of loop
}

Syntax of do-while loop:
do {
    // body of loop
} while (condition); // Note the mandatory semicolon at the end.`,marks:2,hint:"Remember the semicolon after while(condition) in do-while."},{question:`What is the output of the following Java snippet?
int x = 10;
while (x < 10) {
    System.out.print(x + " ");
    x++;
}`,options:["10","No output is produced","10 11","Compilation error"],correctAnswer:1,explanation:"The initial condition 10 < 10 is false, so the while loop body is never entered and no output is printed.",marks:1},{question:`What is the output of the following Java snippet?
int x = 10;
do {
    System.out.print(x + " ");
    x++;
} while (x < 10);`,options:["No output","10 ","10 11 ","Infinite loop"],correctAnswer:1,explanation:"The do block executes once, printing '10 ' and incrementing x to 11. Then the condition 11 < 10 is evaluated to false, terminating the loop.",marks:1},{question:"Which of the following loops is best suited when the exact number of iterations is known in advance?",options:["do-while loop","while loop","for loop","infinite loop"],correctAnswer:2,explanation:"The for loop is typically used for counter-controlled loops where the number of iterations is fixed and known beforehand.",marks:1},{question:"What happens if you omit the semicolon after while(condition) in a do-while statement?",options:["Runtime exception","Syntax / Compilation error","The loop becomes infinite","It executes normally"],correctAnswer:1,explanation:"In Java, the closing while(condition); of a do-while loop requires a terminating semicolon. Omitting it causes a compilation error (';' expected).",marks:1},{question:"What is the role of the loop update expression (increment/decrement)?",answer:"The update expression modifies the loop control variable on each iteration, eventually causing the loop condition to evaluate to false and preventing an infinite loop.",marks:2,hint:"It moves the loop towards its termination condition."},{question:"What is the minimum number of times an entry-controlled loop executes?",options:["0 times","1 time","Depends on JVM","-1 times"],correctAnswer:0,explanation:"An entry-controlled loop (while/for) can execute a minimum of 0 times if the test condition evaluates to false at the start.",marks:1},{question:"What is the minimum number of times an exit-controlled loop executes?",options:["0 times","1 time","Infinite times","2 times"],correctAnswer:1,explanation:"An exit-controlled loop (do-while) executes at least 1 time because testing occurs at the exit point.",marks:1},{question:`Predict the output of the following code:
int a = 1;
while(a <= 5) {
    if (a == 3) {
        a += 2;
        continue;
    }
    System.out.print(a + " ");
    a++;
}`,options:["1 2 4 5 ","1 2 5 ","1 2 ","1 2 3 4 5 "],correctAnswer:1,explanation:"For a=1: prints 1, a becomes 2. For a=2: prints 2, a becomes 3. For a=3: a becomes 5, continue jumps to condition (5 <= 5 true). For a=5: prints 5, a becomes 6. Loop terminates. Output: '1 2 5 '.",marks:2},{question:"Which of the following statements is TRUE regarding while vs do-while?",options:["Both while and do-while are entry-controlled loops.","while evaluates the condition at entry; do-while evaluates at exit.","do-while cannot use break or continue statements.","while loop requires a semicolon after the condition."],correctAnswer:1,explanation:"The while loop tests at entry, whereas the do-while loop tests at exit.",marks:1},{question:"Explain why menu-driven programs are frequently implemented using do-while loops.",answer:"Menu-driven programs require the user interface menu to be displayed at least once for the user to make an initial selection, and then repeat based on the user's choice. Since do-while guarantees at least one execution, it is the ideal control structure for interactive CLI menus.",marks:2,hint:"The menu must show up before asking for the first choice."}],L=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 0: CONCEPT OF ITERATION IN JAVA: ENTRY-CONTROLLED VS EXIT-CONTROLLED LOOPS\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. WHAT IS AN ITERATIVE STATEMENT (LOOP)?\r
--------------------------------------------------------------------------------\r
In Java programming, iterative statements (or loops) allow a set of instructions \r
to be executed repeatedly as long as a specified Boolean condition evaluates to true.\r
Once the condition evaluates to false, program execution resumes immediately \r
after the loop structure.\r
\r
The four key components of any loop are:\r
1. Initialization: Setting the starting value of the loop control variable.\r
2. Test Condition: The Boolean expression evaluated to decide repetition.\r
3. Body of the Loop: The set of executable statements inside the loop.\r
4. Update Expression: Modifying the loop control variable (increment/decrement) \r
   to progress toward termination.\r
\r
2. CLASSIFICATION OF LOOPS IN JAVA\r
--------------------------------------------------------------------------------\r
Java provides two broad categories of loops based on where the condition is tested:\r
\r
A. ENTRY-CONTROLLED LOOPS (Pre-Test Loops):\r
   - Definition: The condition is tested BEFORE executing the loop body.\r
   - Examples: \`for\` loop and \`while\` loop.\r
   - Minimum Executions: 0 (Zero) times. If the initial test is false, the body \r
     never runs.\r
   - Ideal For: When the loop execution is conditional upon initial validation.\r
\r
B. EXIT-CONTROLLED LOOPS (Post-Test Loops):\r
   - Definition: The body is executed FIRST, and the condition is evaluated AFTER.\r
   - Example: \`do-while\` loop.\r
   - Minimum Executions: 1 (One) time guaranteed, even if the condition is false.\r
   - Ideal For: Interactive menu-driven console systems, validation prompts.\r
\r
3. COMPARISON TABLE: ENTRY-CONTROLLED VS EXIT-CONTROLLED\r
--------------------------------------------------------------------------------\r
Feature               | Entry-Controlled (while / for) | Exit-Controlled (do-while)\r
----------------------|--------------------------------|-----------------------------\r
Condition Placement   | Top / Before loop body         | Bottom / After loop body\r
Minimum Iterations    | 0                              | 1\r
Syntax Termination    | No semicolon after while(...)  | Semicolon mandatory (\`while(...);\`)\r
Execution when False  | Body is bypassed entirely      | Body runs once, then stops\r
Typical Applications  | Data processing, math loops   | Menu selection, input retry\r
\r
4. CBSE BOARD EXAM QUICK POINTERS\r
--------------------------------------------------------------------------------\r
* Division vs Modulus: Always distinguish \`x / 10\` (removes last digit) from \`x % 10\` \r
  (extracts last digit).\r
* Semicolon Alert: \`while (x < 5);\` creates an empty loop body, whereas \r
  \`do { ... } while (x < 5);\` MUST end with a semicolon.\r
================================================================================\r
`,D=()=>{const[s,x]=d.useState(10),[t,c]=d.useState(10),[o,i]=d.useState("both"),a=[];let n=s;for(;n<t&&a.length<10;)a.push(`Iteration ${a.length+1}: wVal = ${n} (prints ${n})`),n++;const m=[];let r=s,p=0;do p++,m.push(`Iteration ${p}: dVal = ${r} (prints ${r})`),r++;while(r<t&&p<10);return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2",children:[e.jsx(y,{className:"w-3.5 h-3.5"})," Interactive Loop Execution Simulator"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Entry-Controlled (While) vs Exit-Controlled (Do-While)"})]}),e.jsx("div",{className:"flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs",children:["both","while","dowhile"].map(l=>e.jsx("button",{onClick:()=>i(l),className:`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer capitalize ${o===l?"bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-950":"text-slate-400 hover:text-white"}`,children:l==="both"?"Compare Both":l==="while"?"While Only":"Do-While Only"},l))})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 mb-8 bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[e.jsx("label",{className:"font-semibold text-slate-200",children:"Initial Variable Value (x):"}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold text-sm",children:s})]}),e.jsx("input",{type:"range",min:"0",max:"15",value:s,onChange:l=>x(Number(l.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono mt-1",children:[e.jsx("span",{children:"0"}),e.jsx("span",{children:"5"}),e.jsx("span",{children:"10"}),e.jsx("span",{children:"15"})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400 mb-2",children:[e.jsx("label",{className:"font-semibold text-slate-200",children:"Condition Limit (x < Limit):"}),e.jsx("span",{className:"font-mono text-cyan-400 font-bold text-sm",children:t})]}),e.jsx("input",{type:"range",min:"0",max:"15",value:t,onChange:l=>c(Number(l.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono mt-1",children:[e.jsx("span",{children:"0"}),e.jsx("span",{children:"5"}),e.jsx("span",{children:"10"}),e.jsx("span",{children:"15"})]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[(o==="both"||o==="while")&&e.jsxs("div",{className:"bg-slate-950 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20",children:"Entry-Controlled (`while`)"}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Executions: ",e.jsx("strong",{className:"text-sky-300",children:a.length})]})]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 mb-4 overflow-x-auto",children:`int x = ${s};
while (x < ${t}) {
    System.out.print(x + " ");
    x++;
}`}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Console Output Stream:"}),a.length===0?e.jsxs("div",{className:"p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2",children:[e.jsx(g,{className:"w-4 h-4 shrink-0"}),e.jsxs("span",{children:["Condition initially FALSE (",s," < ",t,"). Body skipped (0 iterations)."]})]}):e.jsx("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono space-y-1 max-h-36 overflow-y-auto",children:a.map((l,N)=>e.jsxs("div",{className:"text-emerald-400",children:["✓ ",l]},N))})]})]}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-200",children:"Rule:"})," Checks ",e.jsx("code",{className:"text-sky-300",children:"x < limit"})," first. If false, executes 0 times."]})]}),(o==="both"||o==="dowhile")&&e.jsxs("div",{className:"bg-slate-950 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20",children:"Exit-Controlled (`do-while`)"}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Executions: ",e.jsx("strong",{className:"text-amber-300",children:m.length})]})]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 mb-4 overflow-x-auto",children:`int x = ${s};
do {
    System.out.print(x + " ");
    x++;
} while (x < ${t});`}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Console Output Stream:"}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono space-y-1 max-h-36 overflow-y-auto",children:m.map((l,N)=>e.jsxs("div",{className:"text-amber-400",children:["✓ ",l]},N))}),s>=t&&e.jsxs("div",{className:"p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2 mt-2",children:[e.jsx(I,{className:"w-4 h-4 shrink-0"}),e.jsxs("span",{children:["Guaranteed 1 run occurred before checking (",s+1," < ",t,")."]})]})]})]}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-200",children:"Rule:"})," Executes body first, then verifies condition. Minimum 1 run."]})]})]})]})},q=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 0"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Concept of Iteration in Java: Entry-Controlled vs Exit-Controlled Loops"}),e.jsxs("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:["Understand how iterative statements enable repeated execution in Java programs, how conditions are evaluated, and the critical architectural contrast between entry-controlled (",e.jsx("code",{className:"text-emerald-400",children:"while"}),", ",e.jsx("code",{className:"text-emerald-400",children:"for"}),") and exit-controlled (",e.jsx("code",{className:"text-amber-400",children:"do-while"}),") loops."]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(y,{className:"w-5 h-5 text-emerald-400"}),"1. The 4 Essential Pillars of Any Loop"]}),e.jsx("p",{className:"text-slate-300 text-sm leading-relaxed",children:"Every iterative structure in Java relies on four fundamental parts to control execution flow correctly:"}),e.jsxs("ul",{className:"space-y-2.5 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-2 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-emerald-400",children:"1. Initialization:"}),e.jsxs("span",{children:["Sets the initial state of the loop control variable (e.g., ",e.jsx("code",{className:"text-slate-200 font-mono",children:"int i = 1;"}),")."]})]}),e.jsxs("li",{className:"flex items-start gap-2 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-400",children:"2. Test Condition:"}),e.jsxs("span",{children:["Boolean expression evaluated before or after the loop body (e.g., ",e.jsx("code",{className:"text-slate-200 font-mono",children:"i <= 10"}),")."]})]}),e.jsxs("li",{className:"flex items-start gap-2 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-amber-400",children:"3. Loop Body:"}),e.jsx("span",{children:"Executable statements repeatedly executed while condition remains true."})]}),e.jsxs("li",{className:"flex items-start gap-2 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-rose-400",children:"4. Update Expression:"}),e.jsx("span",{children:"Increments or decrements the control variable towards termination."})]})]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"w-5 h-5 text-cyan-400"}),"2. Key Structural Differences"]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:["The primary differentiator is ",e.jsx("strong",{children:"when the test expression is evaluated"}),":"]}),e.jsxs("div",{className:"space-y-3 text-xs",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-200",children:[e.jsx("strong",{className:"block text-sky-400 text-sm mb-1 font-semibold",children:"Entry-Controlled (Pre-Test)"}),"Condition checked before loop body executes. If condition is false on first test, loop body executes exactly ",e.jsx("strong",{children:"0 times"}),"."]}),e.jsxs("div",{className:"p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200",children:[e.jsx("strong",{className:"block text-amber-400 text-sm mb-1 font-semibold",children:"Exit-Controlled (Post-Test)"}),"Condition checked after loop body executes. Even if condition is false at the start, body executes at least ",e.jsx("strong",{children:"1 time"}),"."]})]})]})]}),e.jsx(D,{}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(E,{className:"w-5 h-5 text-purple-400"}),"Comprehensive CBSE Board Exam Comparison"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 bg-slate-950 text-slate-200",children:[e.jsx("th",{className:"p-3 font-semibold",children:"Evaluation Criteria"}),e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Entry-Controlled (while, for)"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Exit-Controlled (do-while)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 font-mono",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-sans font-medium text-white",children:"Condition Evaluation Point"}),e.jsx("td",{className:"p-3 text-sky-300",children:"At entry point (before loop body)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"At exit point (after loop body)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-sans font-medium text-white",children:"Minimum Iteration Count"}),e.jsx("td",{className:"p-3 text-sky-300",children:"0 (Zero times)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"1 (One time)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-sans font-medium text-white",children:"Syntax Semicolon Requirement"}),e.jsx("td",{className:"p-3 text-sky-300",children:"No semicolon: while(cond) { }"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Mandatory semicolon: while(cond);"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 font-sans font-medium text-white",children:"Primary Real-World Use Case"}),e.jsx("td",{className:"p-3 text-sky-300 font-sans",children:"Array traversals, mathematical calculations"}),e.jsx("td",{className:"p-3 text-amber-300 font-sans",children:"Interactive CLI menus, input validation retries"})]})]})]})})]}),e.jsx(h,{title:"Frequently Asked Questions • Iterative Loops in Java",questions:P}),e.jsx(u,{content:L,title:"CBSE Class XII IT 802 – Loops Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 0 Note (.txt)",downloadFileName:"003_004_topic0_note.txt"}),e.jsx(b,{note:"In CBSE Class XII IT (802), board questions frequently test edge-case outputs where a loop condition is false at the start. Remember: while executes 0 times, but do-while executes once! Always check the terminating semicolon in do-while(condition); — Sukanta Hui"})]})}),oe=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),B=[{question:"Why is the `do-while` loop classified as an exit-controlled loop in Java?",answer:"The `do-while` loop is classified as an exit-controlled (or post-test) loop because the test condition is evaluated at the bottom of the loop body (exit point). Therefore, the body of the loop executes unconditionally at least once before the condition is ever checked.",marks:2,hint:"Recall where the boolean condition appears in the do-while syntax."},{question:"What is guaranteed when using a `do-while` loop in Java?",options:["The loop will execute at least once.","The loop will never produce an infinite loop.","The loop runs faster than a for loop.","The loop does not require loop control variables."],correctAnswer:0,explanation:"Because condition evaluation occurs at the exit point, a do-while loop is guaranteed to execute at least one time under all circumstances.",marks:1},{question:`What is the output of the following Java snippet?
int n = 100;
do {
    System.out.println("Executed!");
} while (n < 10);`,options:["Executed! (printed once)","No output","Compilation error","Infinite loop"],correctAnswer:0,explanation:"The body prints 'Executed!' first, and then checks 100 < 10 (which is false), terminating the loop after 1 execution.",marks:1},{question:"State the mandatory syntax requirement at the end of a `do-while` loop that is NOT required for a `while` loop.",answer:"A do-while loop requires a terminating semicolon (;) after the closing parenthesis of the while condition: `do { ... } while (condition);`. Omitting this semicolon causes a compile-time syntax error.",marks:2,hint:"Think about the punctuation mark at the very end of do-while."},{question:"Which real-world application is the prime candidate for a `do-while` loop?",options:["Iterating through fixed array indexes from 0 to N-1","Interactive menu-driven programs where the options menu must be shown at least once to the user","Infinite server listener with no user prompt","Matrix multiplication"],correctAnswer:1,explanation:"Interactive menu-driven systems require displaying the menu at least once before receiving the user's choice, making do-while the natural design choice.",marks:1},{question:"What error occurs if the semicolon at the end of `while(condition)` in a do-while loop is omitted?",options:["Syntax / Compile-time error: ';' expected","NullPointerException","ArrayIndexOutOfBoundsException","Logic warning but code runs"],correctAnswer:0,explanation:"The Java compiler strictly requires a semicolon to terminate a do-while statement.",marks:1},{question:`Predict the output of the code:
int c = 1;
do {
    System.out.print(c * 3 + " ");
    c++;
} while (c <= 3);`,options:["3 6 9 ","3 6 ","1 2 3 ","3 6 9 12 "],correctAnswer:0,explanation:"Iteration 1: prints 1*3=3, c becomes 2 (2<=3 true). Iteration 2: prints 2*3=6, c becomes 3 (3<=3 true). Iteration 3: prints 3*3=9, c becomes 4 (4<=3 false). Output: '3 6 9 '.",marks:2},{question:"Can a `do-while` loop contain a `break` statement?",options:["Yes, `break` immediately terminates the do-while loop.","No, `break` is only allowed in switch statements.","No, `break` only works in while loops.","Yes, but only if inside an inner for loop."],correctAnswer:0,explanation:"A break statement inside a do-while loop immediately exits the loop, transferring control to the first statement following the loop.",marks:1},{question:`Convert the following while loop into an equivalent do-while loop:
int x = 5;
while (x > 0) {
    System.out.println(x);
    x--;
}`,answer:`int x = 5;
if (x > 0) {
    do {
        System.out.println(x);
        x--;
    } while (x > 0);
}
(Note: When converting a while loop that might not run if initially false, enclosing in an if check guarantees identical behavior; when the initial state is known to be true (x=5), the plain do-while is:
int x = 5;
do {
    System.out.println(x);
    x--;
} while (x > 0);)`,marks:3,hint:"Pay attention to initial variable value validity."},{question:"How does Java execute a do-while loop step-by-step?",answer:`1. Control enters the loop directly without checking any condition.
2. All statements inside the loop body are executed.
3. The Boolean expression in while(condition) is evaluated.
4. If true, control jumps back to the top of the do block.
5. If false, the loop terminates and execution continues after the semicolon.`,marks:3,hint:"List the sequence from entry to condition evaluation."}],M=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 1: WHY DO-WHILE IS CALLED AN EXIT-CONTROLLED LOOP (GUARANTEED 1 EXECUTION)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. THE ARCHITECTURE OF DO-WHILE IN JAVA\r
--------------------------------------------------------------------------------\r
The \`do-while\` loop in Java is structured so that control enters the body of \r
the loop immediately upon reaching the \`do\` keyword. The statements within the \r
body execute unconditionally during the first pass.\r
\r
Only after reaching the bottom of the loop does Java evaluate the Boolean \r
expression specified within the \`while (condition);\` clause.\r
\r
2. SYNTAX AND ESSENTIAL RULES\r
--------------------------------------------------------------------------------\r
Syntax:\r
    do {\r
        // Loop body statements\r
        // Update expression (e.g., x++, x--)\r
    } while (boolean_condition);   <--- MANDATORY SEMICOLON (;)\r
\r
Key Rules:\r
1. Guaranteed Execution: Executes at least 1 time, regardless of whether \r
   the condition evaluates to true or false on the initial pass.\r
2. Semicolon Requirement: Unlike \`for\` and \`while\` loops, omitting the semicolon \r
   at the end of \`while(condition);\` causes a compilation error (';' expected).\r
3. Variable Scope: Variables declared inside the \`do { ... }\` block are NOT \r
   visible inside the \`while(...)\` condition. The loop control variable must \r
   be declared before the \`do\` keyword.\r
\r
3. WHY DO-WHILE IS CALLED "EXIT-CONTROLLED"\r
--------------------------------------------------------------------------------\r
* Entry-Controlled: The guard/gatekeeper stands at the ENTRY. You cannot enter \r
  unless the password (condition) is true.\r
* Exit-Controlled: You enter freely once. The guard/gatekeeper stands at the \r
  EXIT. You are only allowed to RE-ENTER if the condition remains true.\r
\r
4. REAL-WORLD USE CASE: INTERACTIVE MENU SYSTEMS\r
--------------------------------------------------------------------------------\r
In software development (such as ATM software, school billing systems, or \r
terminal menus), the user must see the options at least once before entering \r
a choice.\r
\r
Example:\r
    int choice;\r
    do {\r
        System.out.println("1. Deposit Cash");\r
        System.out.println("2. Withdraw Cash");\r
        System.out.println("3. Exit");\r
        System.out.print("Enter your choice: ");\r
        choice = scanner.nextInt();\r
    } while (choice != 3);\r
\r
5. CBSE BOARD EXAM TRAPS\r
--------------------------------------------------------------------------------\r
* Initial False Condition:\r
    int k = 20;\r
    do {\r
        System.out.print(k + " ");\r
    } while (k < 10);\r
    Output: 20 (Executed exactly once, despite 20 < 10 being false).\r
================================================================================\r
`,W=()=>{const[s,x]=d.useState(1234),[t,c]=d.useState(1234),[o,i]=d.useState(1),[a,n]=d.useState("ready"),m=Number(s)===Number(t);return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2",children:[e.jsx(j,{className:"w-3.5 h-3.5"})," ATM PIN Verification & Exit-Gate Simulator"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Why Do-While Guarantees At Least One Unconditional Run"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"Post-Test Evaluation Architecture"})]}),e.jsxs("div",{className:"grid lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2",children:[e.jsx(C,{className:"w-4 h-4"})," ATM Terminal Verification Loop"]}),e.jsxs("div",{className:"space-y-3 bg-slate-900/80 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Target Correct PIN:"}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:"1234"})]}),e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("label",{className:"text-slate-400",children:"User Entered PIN:"}),e.jsx("input",{type:"number",value:s,onChange:r=>x(Number(r.target.value)),className:"w-24 bg-slate-950 text-amber-300 font-mono text-center font-bold px-2 py-1 rounded border border-slate-700 text-xs"})]})]}),e.jsxs("div",{className:"space-y-2 text-xs",children:[e.jsxs("div",{className:"p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"font-bold text-emerald-400 font-mono",children:"STEP 1:"}),e.jsxs("span",{children:["Control enters ",e.jsx("code",{className:"bg-emerald-950/60 px-1 rounded text-emerald-200",children:"do { ... }"})," without asking for credentials. PIN prompt executes once!"]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-start gap-2.5",children:[e.jsx("span",{className:"font-bold text-amber-400 font-mono",children:"STEP 2:"}),e.jsxs("span",{children:["User entered ",e.jsx("strong",{className:"font-mono",children:s}),". Now condition ",e.jsx("code",{className:"bg-amber-950/60 px-1 rounded text-amber-200",children:"while (pin != 1234);"})," is evaluated."]})]}),e.jsxs("div",{className:`p-3 rounded-lg border flex items-start gap-2.5 ${m?"bg-sky-500/10 border-sky-500/20 text-sky-300":"bg-rose-500/10 border-rose-500/20 text-rose-300"}`,children:[e.jsx("span",{className:"font-bold font-mono",children:"STEP 3:"}),e.jsx("span",{children:m?"Condition is FALSE (1234 != 1234 is false). Loop terminates cleanly. Access Granted!":`Condition is TRUE (${s} != 1234). Gate permits RE-ENTRY into loop body for retry.`})]})]})]}),e.jsxs("div",{className:"pt-3 border-t border-slate-800/80 text-[11px] text-slate-400",children:["💡 Notice how the prompt runs before the password check! That is why ATM / Login screens use ",e.jsx("code",{className:"text-amber-400",children:"do-while"}),"."]})]}),e.jsxs("div",{className:"lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2",children:[e.jsx(w,{className:"w-4 h-4 text-sky-400"})," Java Production Code"]}),e.jsx("span",{className:"text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:"CBSE IT 802 Standard"})]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:`int pin;
Scanner sc = new Scanner(System.in);

do {
    System.out.print("Enter 4-Digit Security PIN: ");
    pin = sc.nextInt();   // Executed at least ONCE!
    
    if (pin != 1234) {
        System.out.println("❌ Incorrect PIN! Try again.");
    }
} while (pin != 1234);  // <--- Mandatory Semicolon

System.out.println("✅ Access Granted! Welcome.");`}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1",children:[e.jsxs("strong",{className:"text-amber-400 flex items-center gap-1.5 font-bold",children:[e.jsx(g,{className:"w-3.5 h-3.5"})," Mandatory Semicolon (;) Requirement:"]}),e.jsxs("p",{className:"text-[11px] leading-relaxed text-amber-200/90",children:["In Java, writing ",e.jsx("code",{className:"text-white font-mono font-bold",children:"} while(cond);"})," requires a closing semicolon. Leaving it out produces compile-time error: ",e.jsx("span",{className:"font-mono text-rose-300",children:`"error: ';' expected"`}),"."]})]})]})]})]})},U=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 1"]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-amber-400 font-mono",children:"do-while"})," is Called an Exit-Controlled Loop"]}),e.jsxs("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:["Master the post-test loop architecture in Java, explore why condition testing occurs after the body executes, and understand why ",e.jsx("code",{className:"text-amber-400",children:"do-while"})," is guaranteed to execute at least once in all scenarios."]})]}),e.jsx(W,{}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("div",{className:"p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl w-fit",children:e.jsx(k,{className:"w-5 h-5"})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"1. Unconditional First Pass"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Upon entering the ",e.jsx("code",{className:"text-emerald-400",children:"do"})," block, Java does not evaluate any Boolean expression. Statements execute directly, ensuring initialization and display tasks occur without hindrance."]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("div",{className:"p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl w-fit",children:e.jsx(j,{className:"w-5 h-5"})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"2. Exit Gatekeeper"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["The test condition in ",e.jsx("code",{className:"text-amber-400",children:"while (condition);"})," acts as an exit-gate check. If true, control loops back up to ",e.jsx("code",{className:"text-emerald-400",children:"do"}),"; if false, it leaves immediately."]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("div",{className:"p-3 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-xl w-fit",children:e.jsx(w,{className:"w-5 h-5"})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"3. Variable Scoping Trap"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Any variable declared inside the ",e.jsx("code",{className:"text-sky-400",children:"do { ... }"})," block cannot be referenced inside the ",e.jsx("code",{className:"text-amber-400",children:"while(...)"})," condition. Always declare control variables outside!"]})]})]}),e.jsx(h,{title:"Frequently Asked Questions • Do-While Exit-Controlled Loop",questions:B}),e.jsx(u,{content:M,title:"CBSE Class XII IT 802 – Do-While Architecture Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 1 Note (.txt)",downloadFileName:"003_004_topic1_note.txt"}),e.jsx(b,{note:"Remember this golden rule for CBSE IT 802 exams: When the examiner writes a code snippet where the initial condition is FALSE (e.g. k=50; while(k<10); vs do{...}while(k<10);), the while loop prints NOTHING (0 times), while the do-while loop prints EXACTLY ONCE! — Sukanta Hui"})]})}),ae=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),F=[{question:"What is indefinite iteration, and why is the `while` loop ideal for it?",answer:"Indefinite iteration refers to a scenario where the exact number of loop repetitions cannot be predetermined before execution, but depends dynamically on a runtime state or user input (e.g., reading data until end-of-file or until the user enters -1). The `while` loop is ideal because it repeats strictly based on a boolean condition rather than a fixed step counter.",marks:2,hint:"Think about scenarios like reading until a sentinel value like -1 is entered."},{question:"What is the syntax of a standard `while` loop in Java?",answer:`while (boolean_expression) {
    // statements in loop body
    // update statement
}`,marks:2,hint:"Notice that while does not take a terminating semicolon after its parentheses."},{question:"What happens if a semicolon is placed immediately after the `while` condition, such as `while (x < 10);`?",options:["The loop body becomes an empty statement (null statement); if x is not updated inside the condition, it creates an infinite loop.","It causes a compilation syntax error.","It runs normally and ignores the semicolon.","The program immediately terminates with code 0."],correctAnswer:0,explanation:"A semicolon after while(cond); terminates the while statement with an empty body. If cond is true and x is not updated, it loops infinitely on the empty statement.",marks:1},{question:`What is the output of the following Java snippet?
int count = 1;
while (count <= 4) {
    System.out.print(count * 2 + " ");
    count += 2;
}`,options:["2 6 ","2 4 6 8 ","2 6 10 ","Compilation error"],correctAnswer:0,explanation:"For count=1: prints 2, count becomes 3. For count=3: prints 6, count becomes 5. 5 <= 4 is false. Loop terminates. Output: '2 6 '.",marks:2},{question:"What is a sentinel value in while loop programming?",options:["A special designated input value used to signal the termination of loop processing (e.g. entering -1 to stop entering marks).","A syntax error thrown by the Java compiler.","The initial starting value of a loop variable.","A reserved keyword in Java like goto."],correctAnswer:0,explanation:"A sentinel value is a dummy value (like -1 or 999) entered by the user to indicate that no more data is to be processed.",marks:1},{question:`Predict the output of the following code:
int n = 5432;
int sum = 0;
while (n > 0) {
    sum += n % 10;
    n = n / 10;
}
System.out.println(sum);`,options:["14","10","2345","5432"],correctAnswer:0,explanation:"In each iteration, n % 10 extracts the last digit (2, 3, 4, 5) and n / 10 removes it. The sum of digits = 2 + 3 + 4 + 5 = 14.",marks:2},{question:"Which loop construct is best used when processing elements until a boolean condition turns false?",options:["while loop","switch case","if-else statement","break statement"],correctAnswer:0,explanation:"The while loop is the fundamental pre-test boolean-driven loop designed for indefinite conditional repetition.",marks:1},{question:`What is the result of the following while loop?
int i = 0;
while (i < 5) {
    System.out.print(i + " ");
}`,options:["Prints '0 ' infinitely because variable 'i' is never updated inside the loop.","Prints '0 1 2 3 4 '","Prints '0 ' once and terminates.","Compilation error"],correctAnswer:0,explanation:"Because i is never incremented, i remains 0 forever, keeping 0 < 5 permanently true and resulting in an infinite loop.",marks:1},{question:"Write a while loop in Java to reverse an integer number `num = 1234`.",answer:`int num = 1234, rev = 0;
while (num != 0) {
    int digit = num % 10;
    rev = (rev * 10) + digit;
    num = num / 10;
}
System.out.println("Reversed: " + rev);`,marks:3,hint:"Use % 10 to get the last digit and * 10 to shift places."},{question:"Can a while loop have multiple conditions in its header?",options:["Yes, conditions can be combined using logical operators (&&, ||, !).","No, while loop only supports a single relational operator.","Yes, but only with commas separating conditions.","No, only for loops allow logical operators."],correctAnswer:0,explanation:"Any valid boolean expression, including compound expressions with && and ||, is valid in the while condition header.",marks:1}],J=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 2: THE WHILE LOOP: SYNTAX, EXECUTION FLOW, AND INDEFINITE ITERATION\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. WHAT IS A WHILE LOOP?\r
--------------------------------------------------------------------------------\r
The \`while\` loop is an entry-controlled loop in Java that evaluates a Boolean \r
expression before every iteration. If the condition is true, the statements \r
within the block execute; if false, the loop terminates immediately.\r
\r
2. SYNTAX AND CONTROL FLOW\r
--------------------------------------------------------------------------------\r
Syntax:\r
    while (boolean_expression) {\r
        // Statements to execute repeatedly\r
        // Variable update expression\r
    }\r
\r
Execution Steps:\r
1. Java evaluates \`boolean_expression\`.\r
2. If \`true\`, the body statements execute sequentially.\r
3. The control variable is modified (incremented/decremented).\r
4. Flow loops back to step 1 to re-evaluate \`boolean_expression\`.\r
5. If \`false\` at any evaluation, control exits to the statement following \`}\`.\r
\r
3. DEFINITE VS INDEFINITE ITERATION\r
--------------------------------------------------------------------------------\r
* Definite Iteration: The exact number of iterations is known before entering \r
  the loop (e.g., repeating 10 times from i = 1 to 10). \`for\` loop is most popular.\r
* Indefinite Iteration: The number of iterations cannot be predicted in advance \r
  because it depends on real-time inputs or runtime conditions (e.g., reading until \r
  sentinel value \`-1\` or extracting digits until \`num == 0\`). \`while\` loop is best.\r
\r
4. CLASSIC ALGORITHMS USING WHILE LOOPS\r
--------------------------------------------------------------------------------\r
A. Sum of Digits Extraction:\r
   int n = 582, sum = 0;\r
   while (n > 0) {\r
       sum += (n % 10);  // Extracts last digit (2, then 8, then 5)\r
       n = n / 10;       // Removes last digit (58, then 5, then 0)\r
   }\r
   Result: sum = 15.\r
\r
B. Number Reversal Algorithm:\r
   int num = 481, rev = 0;\r
   while (num != 0) {\r
       int rem = num % 10;\r
       rev = (rev * 10) + rem;\r
       num = num / 10;\r
   }\r
   Result: rev = 184.\r
\r
5. COMMON TRAPS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
1. Accidental Semicolon: \`while (x < 10); { x++; }\` creates an infinite loop \r
   on the empty statement because \`x++\` is never reached.\r
2. Missing Update: Forgetting \`x++\` or \`x--\` leaves the condition permanently \r
   true, freezing the application.\r
================================================================================\r
`,_=()=>{const[s,x]=d.useState(4827);let t=Math.abs(Number(s))||0;const c=[];let o=0,i=0,a=1;for(;t>0&&c.length<10;){const n=t%10,m=Math.floor(t/10);o+=n,i=i*10+n,c.push({iter:a++,currentN:t,extractedDigit:n,nextN:m,runningSum:o,runningRev:i}),t=m}return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-2",children:[e.jsx(v,{className:"w-3.5 h-3.5"})," Indefinite Iteration Workbench"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Digit Extraction & Number Reversal using While Loop"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"`while (n > 0)` Mathematical Traversal"})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-slate-800 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1",children:["Test Integer Number (",e.jsx("code",{className:"text-sky-400 font-mono",children:"int n"}),"):"]}),e.jsx("span",{className:"text-xs text-slate-400",children:"Enter any multi-digit number to trace step-by-step loop iterations:"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:s,onChange:n=>x(Math.min(9999999,Math.max(1,Number(n.target.value)))),className:"w-36 bg-slate-900 text-sky-300 font-mono font-bold text-base px-3 py-2 rounded-xl border border-slate-700 text-center focus:outline-none focus:border-sky-500"}),e.jsx("button",{onClick:()=>x(Math.floor(1e3+Math.random()*9e3)),className:"px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition",children:"Random"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{className:"font-semibold text-slate-200 uppercase tracking-wider",children:["Iteration Trace Matrix (",c.length," Steps Executed)"]}),e.jsxs("span",{children:["Final Sum: ",e.jsx("strong",{className:"text-emerald-400 font-mono",children:o})," | Reversed: ",e.jsx("strong",{className:"text-purple-400 font-mono",children:i})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left text-slate-300 border-collapse bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 bg-slate-900/90 text-slate-200 font-mono",children:[e.jsx("th",{className:"p-3 font-semibold",children:"Iter"}),e.jsx("th",{className:"p-3 font-semibold text-sky-400",children:"Condition (n > 0)"}),e.jsx("th",{className:"p-3 font-semibold text-amber-400",children:"Extract (n % 10)"}),e.jsx("th",{className:"p-3 font-semibold text-rose-400",children:"Reduce (n = n / 10)"}),e.jsx("th",{className:"p-3 font-semibold text-emerald-400",children:"Running Sum"}),e.jsx("th",{className:"p-3 font-semibold text-purple-400",children:"Running Reverse"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/80 font-mono",children:[c.map(n=>e.jsxs("tr",{className:"hover:bg-slate-900/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:n.iter}),e.jsxs("td",{className:"p-3 text-sky-300",children:[n.currentN," > 0 (true)"]}),e.jsx("td",{className:"p-3 text-amber-300 font-bold bg-amber-500/5",children:n.extractedDigit}),e.jsx("td",{className:"p-3 text-rose-300",children:n.nextN}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:n.runningSum}),e.jsx("td",{className:"p-3 text-purple-300 font-bold",children:n.runningRev})]},n.iter)),e.jsxs("tr",{className:"bg-slate-900/60 font-sans",children:[e.jsx("td",{className:"p-3 font-bold text-slate-400",children:"Exit"}),e.jsx("td",{className:"p-3 font-mono text-red-400 font-bold",children:"0 > 0 (false)"}),e.jsx("td",{colSpan:"4",className:"p-3 text-slate-400 italic",children:"Condition is false. Loop terminates immediately and resumes below closing brace."})]})]})]})})]})]})},V=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 2"]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-sky-400 font-mono",children:"while"})," Loop: Syntax, Execution Flow & Indefinite Iteration"]}),e.jsxs("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:["Master the entry-controlled ",e.jsx("code",{className:"text-sky-400 font-mono",children:"while"})," loop in Java. Learn how indefinite iteration works, explore digit extraction, reverse algorithms, and sentinel input handling."]})]}),e.jsx(_,{}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(w,{className:"w-5 h-5 text-sky-400"}),"Standard Syntax Blueprint"]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:`// 1. Initialization before loop
int count = 1;

// 2. Pre-Test Condition
while (count <= 5) {
    // 3. Executable Body
    System.out.println("Step " + count);
    
    // 4. Update Expression
    count++;
}`}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["If ",e.jsx("code",{className:"text-sky-300 font-mono",children:"count <= 5"})," is initially false (e.g. ",e.jsx("code",{className:"text-slate-200",children:"count = 10"}),"), the body is bypassed completely with 0 executions."]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(g,{className:"w-5 h-5 text-amber-400"}),"Critical CBSE Exam Traps"]}),e.jsxs("div",{className:"space-y-3 text-xs",children:[e.jsxs("div",{className:"p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200",children:[e.jsx("strong",{className:"block text-red-400 font-semibold mb-0.5",children:"Trap 1: Semicolon after while"}),e.jsx("code",{className:"text-white font-mono",children:"while(i < 10); { i++; }"})," creates an empty infinite loop because the body with ",e.jsx("code",{className:"text-white",children:"i++"})," is detached."]}),e.jsxs("div",{className:"p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-200",children:[e.jsx("strong",{className:"block text-amber-400 font-semibold mb-0.5",children:"Trap 2: Division vs Modulus"}),e.jsx("code",{className:"text-white font-mono",children:"n / 10"})," removes the last digit (582 / 10 = 58), while ",e.jsx("code",{className:"text-white font-mono",children:"n % 10"})," extracts the last digit (582 % 10 = 2)."]})]})]})]}),e.jsx(h,{title:"Frequently Asked Questions • Java While Loop",questions:F}),e.jsx(u,{content:J,title:"CBSE Class XII IT 802 – While Loop Mastery Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 2 Note (.txt)",downloadFileName:"003_004_topic2_note.txt"}),e.jsx(b,{note:"Whenever you solve digit-based problems in Java (like Armstrong numbers, Palindromes, or Sum of Digits), a while(n > 0) loop with n % 10 and n / 10 is your standard tool. Never forget to divide n by 10, or your program will loop infinitely! — Sukanta Hui"})]})}),re=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),H=[{question:"Write the complete Java code using a `while` loop to print numbers from N down to 1, where N is taken as user input.",answer:`import java.util.Scanner;
public class ReverseCount {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter N: ");
        int n = sc.nextInt();
        int i = n;
        while (i >= 1) {
            System.out.print(i + " ");
            i--;
        }
    }
}`,marks:4,hint:"Initialize i = n, condition i >= 1, decrement i-- inside loop."},{question:"Which package must be imported in Java to use the `Scanner` class?",options:["java.util.Scanner","java.io.Scanner","java.lang.Scanner","java.net.Scanner"],correctAnswer:0,explanation:"The Scanner class resides in the java.util utility package.",marks:1},{question:"Which Scanner method is used to read an integer from the standard console input?",options:["scanner.nextInt()","scanner.readInt()","scanner.getInteger()","scanner.parseInteger()"],correctAnswer:0,explanation:"nextInt() is the standard method in java.util.Scanner to read integer tokens.",marks:1},{question:'If user inputs N = 5, what is the output of the decrementing while loop `int i = n; while(i >= 1) { System.out.print(i + " "); i--; }`?',options:["5 4 3 2 1 ","1 2 3 4 5 ","5 4 3 2 1 0 ","4 3 2 1 "],correctAnswer:0,explanation:"The loop starts at 5, prints 5 4 3 2 1 and stops when i becomes 0 (0 >= 1 is false).",marks:1},{question:"What will happen if the loop decrement statement `i--;` is omitted in the N down to 1 program?",options:["The program will print N repeatedly in an infinite loop because variable i never decreases.","The loop will terminate after 1 execution.","A compilation syntax error will occur.","Variable i will automatically decrease by default."],correctAnswer:0,explanation:"Without i--, variable i retains its initial value, keeping i >= 1 permanently true and resulting in an infinite loop.",marks:1},{question:"What happens if the user inputs a negative number (e.g. N = -5) in `int i = n; while (i >= 1) { ... }`?",options:["The loop body executes 0 times and produces no output because -5 >= 1 is false initially.","The program crashes with NegativeInputException.","It prints numbers down to -infinity.","It prints -5."],correctAnswer:0,explanation:"Because while is an entry-controlled loop, the condition -5 >= 1 is false at the first check, skipping the body entirely.",marks:1},{question:"How can you modify the loop to print only EVEN numbers from N down to 2?",answer:`int i = (n % 2 == 0) ? n : n - 1;
while (i >= 2) {
    System.out.print(i + " ");
    i -= 2;
}`,marks:2,hint:"Start at the highest even integer <= N, and step down by 2 (i -= 2)."},{question:"What is the difference between `System.out.print()` and `System.out.println()` in Java loops?",options:["print() outputs on the same line, while println() appends a newline character after printing.","println() only accepts strings, print() only accepts numbers.","print() cannot be used inside loops.","There is no difference."],correctAnswer:0,explanation:"System.out.print() keeps the console cursor on the same line, while System.out.println() moves the cursor to the beginning of the next line.",marks:1}],X=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 3: WRITING JAVA PROGRAMS TO PRINT NUMBERS FROM N TO 1 (SCANNER INPUT)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. PROBLEM SPECIFICATION\r
--------------------------------------------------------------------------------\r
Write a Java program to accept an integer N from the user via the keyboard \r
and display all natural numbers from N down to 1 in descending order using \r
a \`while\` loop.\r
\r
2. STEP-BY-STEP ALGORITHM\r
--------------------------------------------------------------------------------\r
Step 1: Import the \`java.util.Scanner\` package.\r
Step 2: Create a Scanner object attached to \`System.in\`.\r
Step 3: Prompt the user and read \`N\` using \`sc.nextInt()\`.\r
Step 4: Initialize the loop counter variable \`int i = N\`.\r
Step 5: Set up the while loop condition: \`while (i >= 1)\`.\r
Step 6: Inside the loop, print the value of \`i\` followed by a space.\r
Step 7: Decrement the counter variable: \`i--\` (or \`i = i - 1\`).\r
Step 8: After the loop terminates, close the scanner object.\r
\r
3. JAVA SOURCE CODE BLUEPRINT\r
--------------------------------------------------------------------------------\r
import java.util.Scanner;\r
\r
public class PrintNto1 {\r
    public static void main(String[] args) {\r
        Scanner sc = new Scanner(System.in);\r
        System.out.print("Enter positive number N: ");\r
        int n = sc.nextInt();\r
        \r
        int current = n;\r
        while (current >= 1) {\r
            System.out.print(current + " ");\r
            current--; // Decrement towards base condition\r
        }\r
        System.out.println();\r
        sc.close();\r
    }\r
}\r
\r
4. TRACING TABLE FOR N = 5\r
--------------------------------------------------------------------------------\r
Iteration | Current Variable (i) | Test (i >= 1) | Printed Output | Updated (i--)\r
----------|----------------------|---------------|----------------|---------------\r
1         | 5                    | 5 >= 1 (True) | 5              | 4\r
2         | 4                    | 4 >= 1 (True) | 4              | 3\r
3         | 3                    | 3 >= 1 (True) | 3              | 2\r
4         | 2                    | 2 >= 1 (True) | 2              | 1\r
5         | 1                    | 1 >= 1 (True) | 1              | 0\r
6         | 0                    | 0 >= 1 (False)| (Terminates)   | -\r
\r
Final Console Output: 5 4 3 2 1\r
\r
5. COMMON BOARD EXAM QUESTIONS\r
--------------------------------------------------------------------------------\r
* What happens if N <= 0?\r
  The test \`i >= 1\` evaluates to false immediately on the first pass, resulting \r
  in 0 executions and no printed numbers.\r
* Convert to for-loop:\r
  for (int i = n; i >= 1; i--) { System.out.print(i + " "); }\r
================================================================================\r
`,Y=`import java.util.Scanner;\r
\r
/**\r
 * CBSE Class XII Information Technology (802)\r
 * Practical Program: Print Numbers from N down to 1 using a while loop\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
public class PrintNto1 {\r
    public static void main(String[] args) {\r
        Scanner scanner = new Scanner(System.in);\r
        \r
        System.out.print("Enter starting positive integer N: ");\r
        int n = scanner.nextInt();\r
        \r
        System.out.println("\\n--- Counting Down from " + n + " to 1 ---");\r
        \r
        // Loop initialization with N\r
        int current = n;\r
        \r
        // Pre-test condition: repeat while current is >= 1\r
        while (current >= 1) {\r
            System.out.print(current + " ");\r
            // Decrement loop control variable\r
            current--;\r
        }\r
        \r
        System.out.println("\\nCountdown Complete!");\r
        scanner.close();\r
    }\r
}\r
`,$=()=>{const[s,x]=d.useState(6),[t,c]=d.useState("all"),o=[];let i=s;for(;i>=1&&o.length<20;)(t==="all"||t==="even"&&i%2===0||t==="odd"&&i%2!==0)&&o.push(i),i--;return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2",children:[e.jsx(O,{className:"w-3.5 h-3.5"})," Countdown Workbench"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"N to 1 Reverse Countdown Console Simulation"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"`int i = n; while (i >= 1) { i--; }`"})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 mb-6 bg-slate-950/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2",children:["Starting Value N: ",e.jsx("span",{className:"font-mono text-emerald-400 text-sm font-bold",children:s})]}),e.jsx("input",{type:"range",min:"1",max:"15",value:s,onChange:a=>x(Number(a.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono mt-1",children:[e.jsx("span",{children:"1"}),e.jsx("span",{children:"5"}),e.jsx("span",{children:"10"}),e.jsx("span",{children:"15"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2",children:"Filter Sequence:"}),e.jsx("div",{className:"flex gap-2",children:[{id:"all",label:"All Numbers"},{id:"even",label:"Even Only"},{id:"odd",label:"Odd Only"}].map(a=>e.jsx("button",{onClick:()=>c(a.id),className:`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium transition cursor-pointer ${t===a.id?"bg-emerald-500 text-slate-950 font-bold":"bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"}`,children:a.label},a.id))})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2",children:[e.jsx(T,{className:"w-4 h-4 text-emerald-400"})," Standard Console Output"]}),e.jsxs("span",{className:"text-xs text-slate-500 font-mono",children:["Total Printed: ",e.jsx("strong",{className:"text-emerald-300",children:o.length})," items"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-sm text-emerald-400 flex flex-wrap gap-2 items-center",children:[o.map((a,n)=>e.jsx("span",{className:"px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-white font-bold",children:a},n)),o.length===0&&e.jsx("span",{className:"text-slate-500 italic",children:"No numbers generated."})]})]})]})},z=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 3"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Writing Java Programs to Print Numbers from N to 1 using a While Loop"}),e.jsxs("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:["Learn how to accept integer inputs with the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Scanner"})," class and execute countdown iterations from N down to 1 using a decrementing while loop."]})]}),e.jsx($,{}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(w,{className:"w-5 h-5 text-sky-400"}),"Complete Executable Java Program"]}),e.jsx(R,{fileModule:Y,title:"PrintNto1.java",highlightLines:[16,17,18,19,20]})]}),e.jsx(h,{title:"Frequently Asked Questions • Reverse While Loop Programs",questions:H}),e.jsx(u,{content:X,title:"CBSE Class XII IT 802 – N to 1 Program Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 3 Note (.txt)",downloadFileName:"003_004_topic3_note.txt"}),e.jsx(b,{note:"In countdown programs, remember that the loop control variable decreases (i--), and the condition uses greater-than-or-equal-to (i >= 1). If you accidentally write i <= 1 with i=5, the condition evaluates to false immediately and prints nothing! — Sukanta Hui"})]})}),ie=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"})),G=[{question:`Predict the exact output of the following Java code:
int num = 5;
do {
    System.out.println(num + 2);
    --num;
} while (num >= 2);`,options:[`7
6
5
4`,`7
6
5
4
3`,`5
4
3
2`,`7
6
5`],correctAnswer:0,explanation:`Pass 1: num=5 -> prints 5+2=7 -> num becomes 4 -> 4>=2 (true).
Pass 2: num=4 -> prints 4+2=6 -> num becomes 3 -> 3>=2 (true).
Pass 3: num=3 -> prints 3+2=5 -> num becomes 2 -> 2>=2 (true).
Pass 4: num=2 -> prints 2+2=4 -> num becomes 1 -> 1>=2 (false, loop stops).
Output is 7, 6, 5, 4 on new lines.`,marks:2},{question:`What is the final value of variable \`num\` after the loop terminates in:
int num = 5;
do {
    System.out.println(num + 2);
    --num;
} while (num >= 2);`,options:["1","2","0","4"],correctAnswer:0,explanation:"During the 4th iteration, --num reduces 2 to 1. The test 1 >= 2 fails and the loop ends with num equal to 1.",marks:1},{question:`Predict the output of the following do-while loop:
int a = 10;
do {
    System.out.print(a + " ");
    a -= 3;
} while (a > 2);`,options:["10 7 4 ","10 7 4 1 ","10 7 ","7 4 1 "],correctAnswer:0,explanation:`Pass 1: a=10 -> prints 10, a becomes 7 (7>2 true).
Pass 2: a=7 -> prints 7, a becomes 4 (4>2 true).
Pass 3: a=4 -> prints 4, a becomes 1 (1>2 false, terminates).
Output: '10 7 4 '.`,marks:2},{question:`Predict the output of the following do-while loop with prefix increment:
int p = 1;
do {
    System.out.print((++p * 2) + " ");
} while (p <= 3);`,options:["4 6 8 ","2 4 6 ","4 6 ","4 6 8 10 "],correctAnswer:0,explanation:`Pass 1: p=1 -> ++p becomes 2 -> prints 2*2=4 -> condition 2<=3 true.
Pass 2: p=2 -> ++p becomes 3 -> prints 3*2=6 -> condition 3<=3 true.
Pass 3: p=3 -> ++p becomes 4 -> prints 4*2=8 -> condition 4<=3 false (terminates).
Output: '4 6 8 '.`,marks:2},{question:`What is the output if the initial condition in do-while is already false?
int z = 1;
do {
    System.out.print(z * 5 + " ");
    z++;
} while (z > 10);`,options:["5 ","No output","5 10 ","Infinite loop"],correctAnswer:0,explanation:"The do body runs once unconditionally, printing 1*5=5 and incrementing z to 2. The test 2 > 10 is false, so it terminates after printing '5 '.",marks:1},{question:"Explain the difference in output between prefix decrement (`--num`) and postfix decrement (`num--`) inside a print statement.",answer:"`System.out.print(--num)` decrements `num` by 1 BEFORE passing the value to `print()`. `System.out.print(num--)` passes the CURRENT value of `num` to `print()` first, and decrements `num` by 1 AFTER printing.",marks:2,hint:"Prefix = change then use; Postfix = use then change."}],K=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 4: STEP-BY-STEP OUTPUT PREDICTION OF DO-WHILE LOOPS\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. MASTERING DRY RUN & TRACE TABLES\r
--------------------------------------------------------------------------------\r
In CBSE Class XII IT 802 board examinations, output prediction questions test \r
your ability to perform an exact step-by-step dry run (manual trace) of variables \r
across each loop iteration.\r
\r
2. DETAILED TRACE OF THE CLASSIC CBSE QUESTION\r
--------------------------------------------------------------------------------\r
Code Snippet:\r
    int num = 5;\r
    do {\r
        System.out.println(num + 2);\r
        --num;\r
    } while (num >= 2);\r
\r
Detailed Dry Run Matrix:\r
--------------------------------------------------------------------------------\r
Pass | Initial (num) | Printed Expression (num + 2) | Decrement (--num) | Condition (num >= 2)\r
-----|---------------|------------------------------|-------------------|---------------------\r
1    | 5             | 5 + 2 = 7                    | 4                 | 4 >= 2 -> TRUE (Loop repeats)\r
2    | 4             | 4 + 2 = 6                    | 3                 | 3 >= 2 -> TRUE (Loop repeats)\r
3    | 3             | 3 + 2 = 5                    | 2                 | 2 >= 2 -> TRUE (Loop repeats)\r
4    | 2             | 2 + 2 = 4                    | 1                 | 1 >= 2 -> FALSE (Loop TERMINATES)\r
\r
Final Console Output:\r
7\r
6\r
5\r
4\r
\r
Final Value of variable \`num\`: 1\r
\r
3. DRY RUN METHODOLOGY FOR EXAM SUCCESS\r
--------------------------------------------------------------------------------\r
1. Always draw a 4-column trace table:\r
   Column 1: Iteration / Pass Number\r
   Column 2: Value of Variables at Start of Pass\r
   Column 3: Value Printed by \`System.out.print\` / \`println\`\r
   Column 4: Boolean Result of the Condition at Exit\r
\r
2. Pay special attention to:\r
   - \`println\` vs \`print\`: \`println\` puts each output on a NEW line!\r
   - Prefix vs Postfix: \`--x\` changes immediately; \`x--\` changes after.\r
   - Exact relational operators: \`>=\` includes the boundary value; \`>\` excludes it.\r
================================================================================\r
`,Q=()=>{const[s,x]=d.useState(5),[t,c]=d.useState(2),[o,i]=d.useState(2),a=[];let n=s,m=1;do{const r=n+t,p=n-1,l=p>=o;a.push({pass:m++,currN:n,printedVal:r,afterN:p,condText:`${p} >= ${o}`,isTrue:l}),n=p}while(n>=o&&a.length<15);return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-2",children:[e.jsx(A,{className:"w-3.5 h-3.5"})," CBSE Board Tracing Visualizer"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Step-by-Step Do-While Output Prediction Engine"})]}),e.jsxs("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:["`do { System.out.println(num + ",t,"); --num; } while(num >= ",o,");`"]})]}),e.jsxs("div",{className:"grid sm:grid-cols-3 gap-4 mb-6 bg-slate-950/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1",children:["Initial `num`: ",e.jsx("span",{className:"font-mono text-purple-400 font-bold",children:s})]}),e.jsx("input",{type:"range",min:"2",max:"10",value:s,onChange:r=>x(Number(r.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1",children:["Added Offset (`+ ",t,"`): ",e.jsx("span",{className:"font-mono text-sky-400 font-bold",children:t})]}),e.jsx("input",{type:"range",min:"0",max:"5",value:t,onChange:r=>c(Number(r.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1",children:["Condition Boundary (`>= ",o,"`): ",e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:o})]}),e.jsx("input",{type:"range",min:"1",max:"5",value:o,onChange:r=>i(Number(r.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"})]})]}),e.jsxs("div",{className:"grid lg:grid-cols-12 gap-6",children:[e.jsx("div",{className:"lg:col-span-8 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left text-slate-300 border-collapse bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 bg-slate-900 text-slate-200 font-mono",children:[e.jsx("th",{className:"p-3",children:"Pass"}),e.jsx("th",{className:"p-3 text-purple-400",children:"Entry (num)"}),e.jsxs("th",{className:"p-3 text-emerald-400 font-bold",children:["Printed (num+",t,")"]}),e.jsx("th",{className:"p-3 text-amber-400",children:"After (--num)"}),e.jsxs("th",{className:"p-3 text-sky-400",children:["Exit Test (num >= ",o,")"]}),e.jsx("th",{className:"p-3",children:"Action"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 font-mono",children:a.map(r=>e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-bold text-white",children:r.pass}),e.jsx("td",{className:"p-3 text-purple-300",children:r.currN}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold text-sm bg-emerald-500/5",children:r.printedVal}),e.jsx("td",{className:"p-3 text-amber-300",children:r.afterN}),e.jsx("td",{className:"p-3 text-sky-300",children:r.condText}),e.jsx("td",{className:"p-3",children:r.isTrue?e.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:"Loop Repeats"}):e.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20",children:"Terminates"})})]},r.pass))})]})}),e.jsxs("div",{className:"lg:col-span-4 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2",children:[e.jsx(T,{className:"w-4 h-4"})," Standard Console Output"]}),e.jsx("div",{className:"p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-emerald-300 text-sm space-y-1",children:a.map((r,p)=>e.jsx("div",{className:"font-bold",children:r.printedVal},p))})]}),e.jsxs("div",{className:"text-xs text-slate-400 bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-white block mb-1",children:"Final Variable State:"}),e.jsxs("code",{className:"text-amber-400 font-mono font-bold text-sm",children:["num = ",a[a.length-1]?.afterN]})]})]})]})]})},Z=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 4"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Step-by-Step Output Prediction of Do-While Loops"}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Master the precise methodology for solving CBSE Class XII IT 802 output tracing problems involving decrement operators, arithmetic print statements, and loop boundary checks."})]}),e.jsx(Q,{}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(v,{className:"w-5 h-5 text-purple-400"}),"The 4-Step Dry Run Formula"]}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-2 text-xs text-slate-300 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Record the starting value"})," of the variable before entering the loop."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Evaluate the print statement"})," with current variable values."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Apply the decrement or increment"})," to update the variable state."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test the Boolean condition"})," with the UPDATED variable value to decide repetition."]})]})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(g,{className:"w-5 h-5 text-amber-400"}),"Common Student Misconceptions"]}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300",children:[e.jsxs("li",{className:"p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Mistake:"})," Assuming condition tests the OLD value of ",e.jsx("code",{className:"text-slate-200",children:"num"}),".",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"Fact:"})," The condition in ",e.jsx("code",{className:"text-slate-200 font-mono",children:"while(num >= 2)"})," tests the NEW value after ",e.jsx("code",{className:"text-slate-200 font-mono",children:"--num"}),"."]}),e.jsxs("li",{className:"p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Mistake:"})," Confusing ",e.jsx("code",{className:"text-slate-200",children:"println"})," with ",e.jsx("code",{className:"text-slate-200",children:"print"}),".",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"Fact:"})," ",e.jsx("code",{className:"text-slate-200",children:"println"})," produces output on separate lines."]})]})]})]}),e.jsx(h,{title:"Frequently Asked Questions • Do-While Output Prediction",questions:G}),e.jsx(u,{content:K,title:"CBSE Class XII IT 802 – Do-While Output Trace Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 4 Note (.txt)",downloadFileName:"003_004_topic4_note.txt"}),e.jsx(b,{note:"In exams, always write down the trace table neatly on the rough sheet before writing the final output. In the classic question (num=5, println(num+2), --num, while(num>=2)), students often mistakenly write 3 as the last output, but the loop terminates when num becomes 1, so the outputs are 7, 6, 5, 4! — Sukanta Hui"})]})}),le=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));export{oe as T,ae as a,re as b,ie as c,le as d};
