import{j as e,b as c}from"./vendor-react-core-ChRuzK86.js";import{F as x,P as u,T as h}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{g as b,ao as v,am as S,az as E,k as C,j as w,D as f,s as I,V as O,a9 as j,e as A,a3 as R,J as P,a4 as L}from"./vendor-icons-DglONwLN.js";const D=[{question:"What is the primary difference between `break` and `continue` statements inside a Java loop?",answer:"The `break` statement immediately terminates the entire loop and transfers control to the statement following the loop. In contrast, the `continue` statement skips only the remaining statements of the current iteration and jumps directly to the loop's next iteration (evaluating the update/condition).",marks:2,hint:"Break ends the entire loop; continue skips only the current pass."},{question:`What is the output of the following Java snippet?
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        break;
    }
    System.out.print(i + " ");
}`,options:["1 2 ","1 2 4 5 ","1 2 3 ","3 4 5 "],correctAnswer:0,explanation:"When i becomes 3, the break statement executes, terminating the loop immediately. Output is '1 2 '.",marks:1},{question:`What is the output of the following Java snippet?
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }
    System.out.print(i + " ");
}`,options:["1 2 4 5 ","1 2 ","1 2 3 4 5 ","3 "],correctAnswer:0,explanation:"When i is 3, continue skips the print statement and jumps to i++ (i becomes 4). 3 is omitted. Output: '1 2 4 5 '.",marks:1},{question:"Where does the `continue` statement jump to in a `while` loop versus a `for` loop?",answer:"In a `for` loop, `continue` jumps to the loop update expression (e.g., `i++`). In a `while` loop, `continue` jumps directly to the Boolean test condition header `while(condition)`.",marks:2,hint:"Think about where the counter increment is located in while vs for."},{question:"What danger exists when using `continue` inside a `while` loop?",options:["If the increment statement (e.g. `i++`) is placed after `continue`, it is skipped, resulting in an accidental infinite loop.","The program immediately throws a NullPointerException.","The continue statement is illegal in while loops.","It terminates the JVM."],correctAnswer:0,explanation:"If variable incrementation is placed below continue inside a while body, jumping over it leaves the variable unchanged, causing an infinite loop.",marks:1},{question:"Which keyword can be used to exit both loops and `switch` statements?",options:["break","continue","return","exit"],correctAnswer:0,explanation:"The break keyword is valid in both loop constructs (for, while, do-while) and switch-case blocks.",marks:1},{question:`Predict the output of the nested loop:
for (int r = 1; r <= 2; r++) {
    for (int c = 1; c <= 3; c++) {
        if (c == 2) break;
        System.out.print(r + "" + c + " ");
    }
}`,options:["11 21 ","11 12 21 22 ","11 22 ","11 12 13 "],correctAnswer:0,explanation:"When c == 2, break terminates the INNER loop only. For r=1: prints 11, breaks. For r=2: prints 21, breaks. Output: '11 21 '.",marks:2}],U=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 5: LOOP CONTROL JUMP STATEMENTS: BREAK AND CONTINUE\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. WHAT ARE JUMP STATEMENTS?\r
--------------------------------------------------------------------------------\r
Jump statements in Java unconditionally alter the normal sequential flow of \r
execution within iterative structures and control blocks. The two primary jump \r
statements used inside loops are:\r
1. \`break\` statement\r
2. \`continue\` statement\r
\r
2. THE \`BREAK\` STATEMENT\r
--------------------------------------------------------------------------------\r
* Purpose: Terminate the loop immediately.\r
* Behavior: When encountered, Java instantly breaks out of the innermost enclosing \r
  loop (or switch block) and passes control to the first statement outside.\r
* Example:\r
    for (int i = 1; i <= 10; i++) {\r
        if (i == 4) break;\r
        System.out.print(i + " ");\r
    }\r
    Output: 1 2 3 (Loop stops completely at i = 4).\r
\r
3. THE \`CONTINUE\` STATEMENT\r
--------------------------------------------------------------------------------\r
* Purpose: Skip the remaining statements in the current iteration only.\r
* Behavior: When encountered, Java skips whatever code remains in the loop body \r
  for that specific pass and jumps directly to the next iteration:\r
  - In a \`for\` loop: Jumps to the update expression (e.g. \`i++\`).\r
  - In a \`while\` / \`do-while\` loop: Jumps to the condition evaluation.\r
* Example:\r
    for (int i = 1; i <= 5; i++) {\r
        if (i == 3) continue;\r
        System.out.print(i + " ");\r
    }\r
    Output: 1 2 4 5 (Only 3 is skipped).\r
\r
4. COMPARISON TABLE: BREAK VS CONTINUE\r
--------------------------------------------------------------------------------\r
Feature               | \`break\` Statement               | \`continue\` Statement\r
----------------------|---------------------------------|--------------------------------\r
Scope of Effect       | Terminates the ENTIRE loop      | Skips ONLY the CURRENT iteration\r
Where it Jumps        | Outside the loop structure      | To the loop update/condition\r
Applicability         | Valid in loops AND switch       | Valid ONLY inside loops\r
Post-Jump Action      | Loop never runs again           | Next iteration begins\r
\r
5. THE CRITICAL WHILE-LOOP CONTINUE TRAP\r
--------------------------------------------------------------------------------\r
DANGER: In a \`while\` loop, if you place the increment statement \`i++\` AFTER \r
the \`continue\` statement, it will be skipped, causing an infinite loop!\r
\r
WRONG:\r
    int i = 1;\r
    while (i <= 5) {\r
        if (i == 3) continue; // Infinite loop! i remains 3 forever!\r
        System.out.println(i);\r
        i++;\r
    }\r
\r
CORRECT:\r
    int i = 1;\r
    while (i <= 5) {\r
        if (i == 3) {\r
            i++;              // Must increment BEFORE continue!\r
            continue;\r
        }\r
        System.out.println(i);\r
        i++;\r
    }\r
================================================================================\r
`,M=()=>{const[n,m]=c.useState("break"),[r,p]=c.useState(3),l=6,d=[];for(let t=1;t<=l;t++){if(t===r){if(n==="break"){d.push({iter:t,action:"BREAK executed! Entire loop terminated.",status:"break"});break}else if(n==="continue"){d.push({iter:t,action:"CONTINUE executed! Iteration skipped.",status:"continue"});continue}}d.push({iter:t,action:`Printed: "${t}"`,status:"printed",val:t})}const i=d.filter(t=>t.status==="printed").map(t=>t.val);return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-2",children:[e.jsx(v,{className:"w-3.5 h-3.5"})," Control Flow Interruption Simulator"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"`break` (Loop Termination) vs `continue` (Iteration Skip)"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"Java Jump Statement Diagnostics"})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 mb-6 bg-slate-950/80 p-5 rounded-2xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2",children:"Select Jump Statement to Test:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"none",label:"No Jump"},{id:"break",label:"break;"},{id:"continue",label:"continue;"}].map(t=>e.jsx("button",{onClick:()=>m(t.id),className:`py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer font-mono ${n===t.id?t.id==="break"?"bg-rose-500 text-slate-950 shadow-md shadow-rose-950":t.id==="continue"?"bg-sky-500 text-slate-950 shadow-md shadow-sky-950":"bg-emerald-500 text-slate-950":"bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"}`,children:t.label},t.id))})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2",children:["Trigger Condition Value (`if (i == ",r,")`):"]}),e.jsx("input",{type:"range",min:"1",max:"6",value:r,onChange:t=>p(Number(t.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono mt-1",children:[e.jsx("span",{children:"i=1"}),e.jsx("span",{children:"i=2"}),e.jsx("span",{children:"i=3"}),e.jsx("span",{children:"i=4"}),e.jsx("span",{children:"i=5"}),e.jsx("span",{children:"i=6"})]})]})]}),e.jsxs("div",{className:"grid lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-6 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Generated Java Execution Code:"}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:`for (int i = 1; i <= 6; i++) {
    if (i == ${r}) {
        ${n==="break"?"break; // Terminates entire loop":n==="continue"?"continue; // Skips current iteration":"// Normal execution"}
    }
    System.out.print(i + " ");
}`}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-wider",children:"Console Output Result:"}),e.jsx("div",{className:"font-mono text-base font-bold text-emerald-400",children:i.length>0?i.join(" ")+" ":e.jsx("span",{className:"text-rose-400 text-xs",children:"No output produced"})})]})]}),e.jsxs("div",{className:"lg:col-span-6 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Step-by-Step Loop Event Log:"}),e.jsx("div",{className:"space-y-2 max-h-60 overflow-y-auto pr-1",children:d.map((t,s)=>e.jsxs("div",{className:`p-2.5 rounded-xl border text-xs flex items-center justify-between ${t.status==="break"?"bg-rose-500/10 border-rose-500/30 text-rose-300 font-bold":t.status==="continue"?"bg-sky-500/10 border-sky-500/30 text-sky-300 font-bold":"bg-slate-900/80 border-slate-800 text-slate-300"}`,children:[e.jsxs("span",{children:["Pass i = ",t.iter]}),e.jsx("span",{children:t.action})]},s))})]})]})]})},B=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 5"]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:["Loop Control Jump Statements: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"break"})," and ",e.jsx("code",{className:"text-sky-400 font-mono",children:"continue"})]}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Understand how jump statements alter iterative loops, explore the contrasting effects of terminating an entire loop versus skipping a single iteration, and master while-loop continue precautions."})]}),e.jsx(M,{}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(v,{className:"w-5 h-5 text-rose-400"}),"The `break` Statement"]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Causes immediate termination of the innermost enclosing loop or switch block. No further iterations are attempted. Control is transferred to the line immediately after the loop closing brace."})]}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"w-5 h-5 text-sky-400"}),"The `continue` Statement"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Bypasses the rest of the statements in the current iteration only. In a for loop, it jumps to the update expression (e.g. ",e.jsx("code",{className:"text-white font-mono",children:"i++"}),"). In a while loop, it jumps to the condition check."]})]})]}),e.jsx(x,{title:"Frequently Asked Questions • Break and Continue",questions:D}),e.jsx(u,{content:U,title:"CBSE Class XII IT 802 – Jump Statements Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 5 Note (.txt)",downloadFileName:"003_004_topic5_note.txt"}),e.jsx(h,{note:"Remember: In a while loop, never place your variable increment after a continue statement without incrementing first! Otherwise, your program will get stuck in an infinite loop because the variable value never changes. — Sukanta Hui"})]})}),ee=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),_=[{question:"What causes an infinite loop in Java?",answer:"An infinite loop occurs when the loop's test condition remains permanently true because the loop control variable is either never updated, updated in the wrong direction (e.g. incrementing when decrementing is needed), or when the termination condition is mathematically impossible to reach.",marks:2,hint:"Think about why a condition never becomes false."},{question:"Which of the following creates an infinite loop in Java?",options:["int i = 1; while (i > 0) { i++; }","for (int i = 10; i >= 1; i--) { System.out.print(i); }","int k = 5; do { k--; } while (k > 0);",'while (false) { System.out.print("Hi"); }'],correctAnswer:0,explanation:"With i=1 and i++, i is 1, 2, 3... which is always > 0, creating an infinite loop (until integer overflow).",marks:1},{question:"What happens if you write `while (true)` in Java without a `break` statement?",options:["The loop runs indefinitely until the program is forcefully terminated.","The program generates a compile-time error.","The JVM automatically terminates it after 1000 iterations.","It throws an OutOfMemoryError immediately."],correctAnswer:0,explanation:"`while(true)` creates an intentional indefinite loop that executes endlessly unless an internal break, return, or exception interrupts it.",marks:1},{question:`Predict the output of the code:
int x = 10;
while (x >= 4) {
    System.out.print(x + " ");
    x -= 3;
}`,options:["10 7 4 ","10 7 4 1 ","10 7 ","Infinite loop"],correctAnswer:0,explanation:"Pass 1: prints 10, x becomes 7. Pass 2: prints 7, x becomes 4. Pass 3: prints 4, x becomes 1. 1 >= 4 is false. Loop ends. Output: '10 7 4 '.",marks:2},{question:"What is an unreachable code compile error in Java loops?",answer:"If a loop condition is a constant compile-time false, such as `while (false) { ... }`, the Java compiler flags any statements inside the body as 'unreachable code' and refuses to compile.",marks:2,hint:"Java compiler detects code that can never possibly run."}],W=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 6: PREVENTING INFINITE LOOPS & TRACING DECREMENTING LOOP VARIABLES\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. WHAT IS AN INFINITE LOOP?\r
--------------------------------------------------------------------------------\r
An infinite loop is an execution cycle that never terminates naturally because \r
its continuation condition remains perpetually \`true\`.\r
\r
2. THE THREE MAJOR CAUSES OF UNINTENDED INFINITE LOOPS\r
--------------------------------------------------------------------------------\r
1. Omission of the Update Statement:\r
   int i = 1;\r
   while (i <= 5) {\r
       System.out.println(i); // Forgetting i++ causes i to stay 1 forever.\r
   }\r
\r
2. Updating in the Wrong Direction:\r
   int i = 5;\r
   while (i >= 1) {\r
       System.out.println(i);\r
       i++; // Incrementing instead of decrementing moves i away from termination.\r
   }\r
\r
3. Premature Semicolon on Entry-Controlled Loops:\r
   int k = 1;\r
   while (k <= 5); // Empty body runs endlessly while k is 1\r
   {\r
       k++;\r
   }\r
\r
3. INTENTIONAL INFINITE LOOPS WITH GUARD BREAKS\r
--------------------------------------------------------------------------------\r
In modern software engineering (event loops, server daemons, sensor polling), \r
infinite loops are created intentionally using \`while (true)\` or \`for (;;)\` \r
and terminated via internal guarded \`break\` conditions:\r
\r
    Scanner sc = new Scanner(System.in);\r
    while (true) {\r
        System.out.print("Enter command (or 'quit'): ");\r
        String cmd = sc.next();\r
        if (cmd.equalsIgnoreCase("quit")) {\r
            System.out.println("Terminating session.");\r
            break; // Guarded exit\r
        }\r
    }\r
\r
4. DECREMENTING CONTROL VARIABLE TRACING FORMULA\r
--------------------------------------------------------------------------------\r
When tracing loops with \`x -= step\` or \`--x\`:\r
* Check the start value.\r
* Determine step size (e.g. subtracting 3 each time).\r
* Verify whether the condition is inclusive (\`>=\`) or exclusive (\`>\`).\r
* Record the exact moment the variable drops below the threshold.\r
================================================================================\r
`,F=()=>{const[n,m]=c.useState("correct"),[r,p]=c.useState(8),[l,d]=c.useState(2),i={isInfinite:n!=="correct",reason:n==="wrong"?"Updating in wrong direction: incrementing increases distance from lower boundary.":n==="none"?"Missing update: variable remains constant, condition is perpetually true.":"Safe: decrement progresses variable towards condition termination."},t=[];if(n==="correct"){let s=r;for(;s>=2&&t.length<10;)t.push(s),s-=l}return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-2",children:[e.jsx(E,{className:"w-3.5 h-3.5"})," Loop Termination & Safety Analyzer"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Detecting Infinite Loops & Decrement Tracing"})]}),e.jsx("div",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800",children:"Static Analysis & Loop Invariant Check"})]}),e.jsx("div",{className:"grid sm:grid-cols-3 gap-3 mb-6",children:[{id:"correct",label:"1. Safe Decrement (x -= step)",color:"border-emerald-500 bg-emerald-500/10 text-emerald-400"},{id:"wrong",label:"2. Wrong Direction (x += step)",color:"border-rose-500 bg-rose-500/10 text-rose-400"},{id:"none",label:"3. Missing Update (x unmodified)",color:"border-amber-500 bg-amber-500/10 text-amber-400"}].map(s=>e.jsx("button",{onClick:()=>m(s.id),className:`p-3 rounded-xl border text-xs font-bold transition text-left cursor-pointer ${n===s.id?`${s.color} shadow-lg shadow-black/40`:"bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800/40"}`,children:s.label},s.id))}),e.jsxs("div",{className:"grid lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-6 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Simulated Java Code Snippet:"}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:`int x = ${r};
while (x >= 2) {
    System.out.print(x + " ");
    ${n==="correct"?`x -= ${l}; // Moves towards termination`:n==="wrong"?`x += ${l}; // ❌ WRONG: increases infinitely!`:"// ❌ BUG: Forgotten update!"}
}`}),e.jsxs("div",{className:`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${i.isInfinite?"bg-rose-500/10 border-rose-500/30 text-rose-300":"bg-emerald-500/10 border-emerald-500/30 text-emerald-300"}`,children:[i.isInfinite?e.jsx(C,{className:"w-5 h-5 shrink-0 text-rose-400 mt-0.5"}):e.jsx(w,{className:"w-5 h-5 shrink-0 text-emerald-400 mt-0.5"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block font-bold mb-0.5",children:i.isInfinite?"⚠️ CRITICAL: Infinite Loop Detected":"✅ SAFE: Normal Termination Guaranteed"}),e.jsx("span",{className:"text-[11px] leading-relaxed opacity-90",children:i.reason})]})]})]}),e.jsxs("div",{className:"lg:col-span-6 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2",children:"Loop Output Stream:"}),n==="correct"?e.jsx("div",{className:"p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-sm text-emerald-400 flex flex-wrap gap-2",children:t.map((s,a)=>e.jsx("span",{className:"px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded",children:s},a))}):e.jsxs("div",{className:"p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 font-mono text-xs space-y-1",children:[e.jsx("div",{children:"💥 High CPU Utilization (100%)"}),e.jsx("div",{children:"Process frozen: condition (x >= 2) never becomes false!"})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400",children:["💡 ",e.jsx("strong",{children:"Board Tip:"}),' If a question asks "How many times does this loop run?", look for update direction. If updating moves away from condition, answer is ',e.jsx("strong",{children:"Infinite times"}),"."]})]})]})]})},J=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 6"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Preventing Infinite Loops & Tracing Decrementing Loop Variables"}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Identify and avoid the three most common causes of accidental infinite loops, explore intentional while(true) loops with guarded break statements, and trace step-decrementing loop variables."})]}),e.jsx(F,{}),e.jsx(x,{title:"Frequently Asked Questions • Loop Termination & Safety",questions:_}),e.jsx(u,{content:W,title:"CBSE Class XII IT 802 – Loop Safety Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 6 Note (.txt)",downloadFileName:"003_004_topic6_note.txt"}),e.jsx(h,{note:"Whenever you encounter a while loop in the exam paper, check the increment/decrement line first! If the condition checks `x >= 1` but the body has `x++`, it will never stop. That's a classic 1-mark objective trap. — Sukanta Hui"})]})}),te=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})),q=[{question:"What is the primary purpose of the Module 003_004 Revision Document?",answer:"To provide a consolidated, quick-reference guide on iterative loops (while, do-while), output prediction techniques, dry-run tables, and infinite loop prevention for CBSE Class XII IT (802) students.",marks:2,hint:"Think about rapid board examination revision."},{question:"Which loop guarantees that its body is executed at least once regardless of the condition?",options:["do-while loop","while loop","for loop","enhanced for loop"],correctAnswer:0,explanation:"The do-while loop evaluates its condition at the bottom (exit point), guaranteeing at least one execution.",marks:1},{question:"Which of the following creates an infinite loop in Java?",options:["int i = 5; while (i >= 1) { System.out.print(i); i++; }","int i = 5; while (i >= 1) { System.out.print(i); i--; }","int i = 1; while (i <= 5) { i++; }","for (int i = 0; i < 5; i++) {}"],correctAnswer:0,explanation:"Incrementing i when checking i >= 1 moves the value further away from 0, resulting in an infinite loop.",marks:1}],T=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 7: DOWNLOADABLE DOCUMENTS & REVISION PACK\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
This document provides printable materials and revision checklists for:\r
1. Java Iterative Statements (while and do-while loops).\r
2. Step-by-step output prediction dry-run tables.\r
3. Common examiner traps, semicolon errors, and jump statement edge cases.\r
\r
Use the download buttons in Topic 7 to save these reference materials offline.\r
================================================================================\r
`,H=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
MASTER REVISION SUMMARY & BOARD EXAMINATION CHEATSHEET\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. CORE CONCEPTS SUMMARY\r
--------------------------------------------------------------------------------\r
* Loop Components: Initialization, Condition, Body, Update Expression.\r
* Entry-Controlled (while, for): Condition tested BEFORE body. Min runs: 0.\r
* Exit-Controlled (do-while): Condition tested AFTER body. Min runs: 1.\r
* Semicolon Alert: \`do { ... } while(condition);\` MUST have a semicolon.\r
  \`while(condition);\` creates an empty body loop!\r
\r
2. DRY RUNNING OUTPUT PREDICTION (CBSE FAVORITE)\r
--------------------------------------------------------------------------------\r
Snippet:\r
    int num = 5;\r
    do {\r
        System.out.println(num + 2);\r
        --num;\r
    } while (num >= 2);\r
\r
Output:\r
7\r
6\r
5\r
4\r
\r
Final value of num: 1\r
\r
3. JUMP STATEMENTS\r
--------------------------------------------------------------------------------\r
* \`break;\`: Terminates the entire enclosing loop immediately.\r
* \`continue;\`: Skips the remaining statements in the current iteration only.\r
\r
4. 10-POINT EXAM CHECKLIST\r
--------------------------------------------------------------------------------\r
1. Entry-controlled vs Exit-controlled differences.\r
2. Semicolon rules on while vs do-while.\r
3. Output prediction of decrementing loops.\r
4. Division (\`/ 10\`) vs Modulus (\`% 10\`) in digit extraction.\r
5. Why Scanner requires \`import java.util.Scanner;\`.\r
6. Break statement behavior in loops and switch cases.\r
7. Continue statement mechanics and while-loop increment traps.\r
8. Detecting infinite loops from incorrect update expressions.\r
9. Guaranteed execution of do-while loop (1 time).\r
10. Converting while loops to for loops and do-while loops.\r
================================================================================\r
`,V=()=>{const[n,m]=c.useState({}),r=[{id:1,text:"Entry vs Exit Controlled: Know that while/for evaluate at entry (min 0 runs), whereas do-while evaluates at exit (min 1 run)."},{id:2,text:"Mandatory Semicolon: Remember that 'do { ... } while(cond);' strictly requires a terminating semicolon."},{id:3,text:"Empty Body While Trap: Understand that 'while(cond);' executes an empty body and easily leads to an infinite loop."},{id:4,text:"Digit Extraction Math: Master 'n % 10' for extracting digits and 'n / 10' for reducing multi-digit integers."},{id:5,text:"Scanner Input Blueprint: Remember 'import java.util.Scanner;' and 'sc.nextInt()' for reading numeric values."},{id:6,text:"Reverse Loop Variables: In N to 1 loops, remember that the variable decrements ('i--') and condition is 'i >= 1'."},{id:7,text:"Break vs Continue: 'break' kills the whole loop; 'continue' skips only the remaining statements of the current iteration."},{id:8,text:"While Continue Trap: When using continue in while loops, update the variable BEFORE calling continue."},{id:9,text:"Trace Table Accuracy: Record variable values, print outputs, decrements, and condition evaluations in clear columns."},{id:10,text:"Infinite Loop Recognition: Detect missing updates or increments in loops expecting decrements."}],p=t=>{m(s=>({...s,[t]:!s[t]}))},l=Object.values(n).filter(Boolean).length,d=Math.round(l/r.length*100),i=(t,s)=>{const a=document.createElement("a"),o=new Blob([s],{type:"text/plain;charset=utf-8"});a.href=URL.createObjectURL(o),a.download=t,document.body.appendChild(a),a.click(),document.body.removeChild(a)};return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8 mb-12",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-wider uppercase",children:[e.jsx(f,{className:"w-4 h-4"}),e.jsx("span",{children:"Master Revision & Download Center"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-black text-white mt-1",children:"Downloadable Revision Sheets & 10-Point CBSE Exam Checklist"})]}),e.jsx("div",{className:"text-xs font-mono px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300",children:"Module 003_004 Master Revision Pack"})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 w-fit",children:e.jsx(I,{className:"w-5 h-5"})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Master Revision Cheatsheet (.txt)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Complete theoretical summary of while, do-while, loop tracing tables, digit extraction, and jump statement mechanics."})]}),e.jsxs("button",{onClick:()=>i("003_004_iterative_loops_master_summary.txt",H),className:"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-950/40",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Download Master Cheatsheet"]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 w-fit",children:e.jsx(O,{className:"w-5 h-5"})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Top 10 Exam Golden Rules (.txt)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"High-yield exam review sheet highlighting the top 10 CBSE examiner favorite traps, semicolon errors, and output tracing formulas."})]}),e.jsxs("button",{onClick:()=>i("003_004_loop_exam_golden_rules.txt",T),className:"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-sky-950/40",children:[e.jsx(f,{className:"w-3.5 h-3.5"})," Download Golden Rules"]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 w-fit",children:e.jsx(j,{className:"w-5 h-5"})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Printable Reference Card"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Quick print-ready revision sheet for last-minute revision before practical lab tests and board examinations."})]}),e.jsxs("button",{onClick:()=>window.print(),className:"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-emerald-950/40",children:[e.jsx(j,{className:"w-3.5 h-3.5"})," Print Revision Pack"]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("h4",{className:"text-sm font-bold text-white flex items-center gap-2",children:[e.jsx(A,{className:"w-4 h-4 text-emerald-400"}),"10-Point CBSE IT (802) Exam Readiness Checklist"]}),e.jsxs("span",{className:"text-xs font-mono text-emerald-400 font-bold",children:[l," / ",r.length," Completed (",d,"%)"]})]}),e.jsx("div",{className:"w-full bg-slate-900 h-2 rounded-full overflow-hidden",children:e.jsx("div",{className:"bg-emerald-500 h-full transition-all duration-300 rounded-full",style:{width:`${d}%`}})}),e.jsx("div",{className:"grid gap-2.5 pt-2",children:r.map(t=>e.jsxs("div",{onClick:()=>p(t.id),className:`p-3 rounded-xl border text-xs flex items-start gap-3 cursor-pointer transition ${n[t.id]?"bg-emerald-500/10 border-emerald-500/30 text-slate-200":"bg-slate-900/60 border-slate-800/80 text-slate-400 hover:bg-slate-900"}`,children:[e.jsx("div",{className:"mt-0.5",children:n[t.id]?e.jsx(w,{className:"w-4 h-4 text-emerald-400 shrink-0"}):e.jsx(R,{className:"w-4 h-4 text-slate-600 shrink-0"})}),e.jsx("span",{className:"leading-relaxed",children:t.text})]},t.id))})]})]})},$=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 7"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Downloadable Documents & Revision Center"}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Access downloadable summary sheets, top 10 CBSE examination tips, and an interactive 10-point checklist for Module 003_004."})]}),e.jsx(V,{}),e.jsx(x,{title:"Frequently Asked Questions • Module 003_004 Downloads & Checklist",questions:q}),e.jsx(u,{content:T,title:"CBSE Class XII IT 802 – Module 003_004 Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 7 Note (.txt)",downloadFileName:"003_004_topic7_note.txt"}),e.jsx(h,{note:"Make sure to download the Master Revision Cheatsheet before your exam! Re-read the dry run tables and output tracing rules for loops with decrements and jump statements. — Sukanta Hui"})]})}),ne=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),G=[{question:`Predict the output of the following Java code:
int k = 1;
do {
    System.out.print((k * 4) + " ");
    k++;
} while (k <= 4);`,options:["4 8 12 16 ","4 8 12 ","1 2 3 4 ","4 8 12 16 20 "],correctAnswer:0,explanation:`Pass 1: k=1 -> prints 4, k becomes 2 (2<=4 true).
Pass 2: k=2 -> prints 8, k becomes 3 (3<=4 true).
Pass 3: k=3 -> prints 12, k becomes 4 (4<=4 true).
Pass 4: k=4 -> prints 16, k becomes 5 (5<=4 false).
Output: '4 8 12 16 '.`,marks:2},{question:`What is the output of the loop below?
int x = 20;
while (x > 5) {
    if (x == 14) break;
    x -= 3;
}
System.out.println(x);`,options:["14","20","17","11"],correctAnswer:0,explanation:"x starts at 20 -> 20 != 14, x becomes 17 -> 17 != 14, x becomes 14 -> 14 == 14, break triggers. Loop exits. System.out.println(x) prints 14.",marks:2},{question:`How many times does the statement \`System.out.println("Hello");\` execute?
int a = 5;
do {
    System.out.println("Hello");
    a--;
} while (a > 5);`,options:["1 time","0 times","5 times","Infinite times"],correctAnswer:0,explanation:"In do-while, the body executes once first. 'Hello' is printed, a becomes 4. Then 4 > 5 is tested (false). The loop terminates after exactly 1 execution.",marks:1},{question:`What is the output of:
int sum = 0;
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    sum += i;
}
System.out.println(sum);`,options:["9","15","6","0"],correctAnswer:0,explanation:"When i is even (2, 4), continue skips the sum. For odd i (1, 3, 5), sum += i evaluates to 1 + 3 + 5 = 9.",marks:2},{question:`What is the result of the following Java snippet?
int n = 876;
int count = 0;
while (n > 0) {
    count++;
    n /= 10;
}
System.out.println(count);`,options:["3","876","21","0"],correctAnswer:0,explanation:"The loop divides by 10 three times (876 -> 87 -> 8 -> 0), counting the total number of digits, which is 3.",marks:2}],K=`================================================================================\r
CBSE CLASS XII INFORMATION TECHNOLOGY (SUBJECT CODE: 802)\r
MODULE 003_004: ITERATIVE LOOPS & OUTPUT PREDICTION\r
TOPIC 8: PRACTICE YOUR SKILL HERE (INTERACTIVE CHALLENGE WORKSPACE)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. HANDS-ON CODING & DRILLS\r
--------------------------------------------------------------------------------\r
This practice lab contains interactive problem sets to test:\r
1. Predicting exact outputs for complex nested while/do-while expressions.\r
2. Converting between for, while, and do-while loops.\r
3. Calculating sum of series, factorials, and digit counting.\r
4. Implementing guard conditions with break and continue.\r
\r
2. LAB EXERCISE QUESTIONS\r
--------------------------------------------------------------------------------\r
Exercise 1:\r
Write a program to display the sum of all even integers between 1 and 50 using \r
a while loop.\r
\r
Exercise 2:\r
Write a program to count how many digits are present in an input integer N \r
using a while loop.\r
\r
Exercise 3:\r
Trace the output of:\r
    int x = 1, y = 5;\r
    while (++x < --y) {\r
        System.out.println(x + " " + y);\r
    }\r
================================================================================\r
`,X=()=>{const[n,m]=c.useState(0),[r,p]=c.useState({}),[l,d]=c.useState({}),i=[{id:0,title:"Challenge 1: Do-While Output Prediction",code:`int num = 6;
do {
    System.out.print((num * 2) + " ");
    num -= 2;
} while (num >= 2);`,options:["12 8 4 ","12 8 4 0 ","12 10 8 6 ","12 8 "],correct:0,explanation:`Pass 1: num=6 -> prints 12, num becomes 4 (4>=2 true).
Pass 2: num=4 -> prints 8, num becomes 2 (2>=2 true).
Pass 3: num=2 -> prints 4, num becomes 0 (0>=2 false).
Final Output: '12 8 4 '.`},{id:1,title:"Challenge 2: Break in Decrementing While Loop",code:`int x = 15;
while (x > 0) {
    if (x == 9) break;
    x -= 3;
}
System.out.println(x);`,options:["9","15","12","0"],correct:0,explanation:"x starts at 15 -> becomes 12 -> becomes 9 -> x == 9 matches, break exits loop. Final println(x) outputs 9."},{id:2,title:"Challenge 3: Digit Count Logic",code:`int n = 45902;
int count = 0;
while (n > 0) {
    count++;
    n = n / 10;
}
System.out.println(count);`,options:["5","4","45902","20"],correct:0,explanation:"Number 45902 has 5 digits. The loop runs 5 times as n reduces by /10 each time until n=0. Output is 5."}],t=i[n],s=a=>{p(o=>({...o,[n]:a})),d(o=>({...o,[n]:!0}))};return e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-12",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2",children:[e.jsx(P,{className:"w-3.5 h-3.5"})," Interactive Skill Assessment Arena"]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"CBSE IT (802) Loop Mastery & Output Challenge"})]}),e.jsx("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs",children:i.map((a,o)=>e.jsxs("button",{onClick:()=>m(o),className:`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${n===o?"bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-950":"text-slate-400 hover:text-white"}`,children:["Task ",o+1]},a.id))})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-5",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"w-4 h-4 text-emerald-400"})," ",t.title]}),e.jsx("pre",{className:"text-xs font-mono text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed",children:t.code}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Select the exact console output:"}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-2.5",children:t.options.map((a,o)=>{const k=r[n]===o,N=t.correct===o,y=l[n];let g="bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-850";return y&&(N?g="bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold":k&&(g="bg-rose-500/10 border-rose-500/40 text-rose-300")),e.jsxs("button",{onClick:()=>s(o),className:`p-3 rounded-xl border text-xs font-mono text-left transition cursor-pointer flex items-center justify-between ${g}`,children:[e.jsx("span",{children:a}),y&&N&&e.jsx(w,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},o)})})]}),l[n]&&e.jsxs("div",{className:`p-4 rounded-xl border text-xs space-y-1 ${r[n]===t.correct?"bg-emerald-500/10 border-emerald-500/30 text-emerald-300":"bg-amber-500/10 border-amber-500/30 text-amber-300"}`,children:[e.jsx("strong",{className:"block font-bold",children:r[n]===t.correct?"🎉 Excellent! Correct Answer.":"💡 Solution Walkthrough:"}),e.jsx("p",{className:"whitespace-pre-line font-mono text-[11px] leading-relaxed text-slate-300",children:t.explanation})]})]})]})},Y=()=>e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-12",children:[e.jsxs("div",{className:"space-y-4 border-b border-slate-800 pb-8",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:[e.jsx(b,{className:"w-3.5 h-3.5"})," Module 003_004 • Topic 8"]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Practice your Skill here: Iterative Loops & Output Prediction"}),e.jsx("p",{className:"text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed",children:"Test your understanding with authentic CBSE examination output tracing challenges, loop conversion drills, and comprehensive MCQs."})]}),e.jsx(X,{}),e.jsx(x,{title:"Frequently Asked Questions • Loop Practice & Board Challenges",questions:G}),e.jsx(u,{content:K,title:"CBSE Class XII IT 802 – Practice Lab Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 8 Note (.txt)",downloadFileName:"003_004_topic8_note.txt"}),e.jsx(h,{note:"Well done on completing Module 003_004! You are now fully equipped to trace loops, predict outputs, write while-loops with Scanner, and prevent infinite loop traps in your CBSE Class XII IT (802) board exam. — Sukanta Hui"})]})}),se=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));export{ee as T,te as a,ne as b,se as c};
