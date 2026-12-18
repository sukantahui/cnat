import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as i}from"./study-icse-java-9-conditional-statements-g0-Dneh9KwX.js";import{m as a}from"./vendor-mermaid-BaGmSIeK.js";import{l as r,t as o,k as d,j as c}from"./vendor-icons-DglONwLN.js";import{P as m}from"./study-icse-java-9-for-loop-g1-Ds-tIg56.js";import{p as h}from"./study-icse-java-9-while-do-while-shared-4UdrJCJS.js";const x=`
@keyframes fadeSlideUp {
  0%{opacity:0; transform:translateY(16px);}
  100%{opacity:1; transform:translateY(0);}
}
`;class p extends l.Component{constructor(s){super(s),this.state={mounted:!1}}componentDidMount(){this.setState({mounted:!0}),a.initialize({startOnLoad:!1,securityLevel:"loose",theme:"default"}),setTimeout(()=>{a.run({nodes:document.querySelectorAll(".mermaid")})},0)}render(){const s=this.state.mounted?"motion-safe:animate-[fadeSlideUp_0.6s_ease-out_forwards]":"opacity-0",t="rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white/80 dark:bg-slate-900/80 hover:shadow-lg transition-all duration-300";return e.jsxs("section",{className:"max-w-6xl mx-auto px-6 py-12 leading-relaxed text-slate-700 dark:text-slate-300",children:[e.jsx("style",{children:x}),e.jsx("h1",{className:`text-3xl font-semibold text-slate-900 dark:text-white mb-6 ${s}`,children:"Iterative Constructs – while Loop"}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[120ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2 mb-2 text-slate-900 dark:text-white",children:[e.jsx(r,{size:18})," What is a while loop?"]}),e.jsxs("p",{children:["A ",e.jsx("strong",{children:"while loop"})," executes a block of code repeatedly as long as the given condition remains ",e.jsx("strong",{children:"true"}),". The condition is checked ",e.jsx("em",{children:"before"})," the loop body runs."]}),e.jsxs("p",{className:"mt-2",children:["Example: In Barrackpore coaching centre, Ritaja keeps checking the attendance list ",e.jsx("em",{children:"while"})," students are still entering the room."]})]}),e.jsx("div",{className:`${t} mb-10 ${s} animation-delay-[240ms]`,children:e.jsx("div",{className:"mermaid",children:`
flowchart TD
  A["Start"] → B["Check Condition"]
  B ──→|True| C["Execute Statements"]
  C → D["Update Variable"]
  D → B
  B ──→|False| E["Exit Loop"]
`})}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[360ms]`,children:[e.jsx("p",{className:"font-medium text-slate-900 dark:text-white",children:"Prototype / Signature:"}),e.jsx("code",{className:"block mt-1",children:"while(condition) { statements; }"}),e.jsxs("ul",{className:"list-disc pl-5 mt-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Return type:"})," none"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," repeat unknown number of times"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When to use:"})," when iteration count is not fixed"]})]})]}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[480ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 1 – Print numbers from 1 to 5"}),e.jsx(i,{code:`int i = 1;
while(i <= 5){
  System.out.print(i + " ");
  i++;
}`})]}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[600ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 2 – Sum of digits"}),e.jsx(i,{code:`int n = 248, sum = 0;
while(n > 0){
  sum += n % 10;
  n = n / 10;
}`})]}),e.jsxs("div",{className:`${t} mb-10 ${s} animation-delay-[720ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 3 – Reverse a number"}),e.jsx(i,{code:`int n = 1234, rev = 0;
while(n > 0){
  rev = rev * 10 + (n % 10);
  n = n / 10;
}`})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[840ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(o,{size:18})," Hint"]}),e.jsx("p",{children:"Think about what will happen if the update statement is removed."})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[960ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(d,{size:18})," Common Pitfalls"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Forgetting to update loop variable → infinite loop"}),e.jsx("li",{children:"Wrong condition causing zero execution"}),e.jsx("li",{children:"Not initializing variables"})]})]}),e.jsxs("div",{className:`${t} border-l-4 border-sky-400 ${s} animation-delay-[1080ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(c,{size:18})," Mini Checklist"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Initialization done"}),e.jsx("li",{children:"Condition meaningful"}),e.jsx("li",{children:"Update included"})]})]})]})}}const T=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`
@keyframes fadeSlideUp {
  0%{opacity:0; transform:translateY(16px);}
  100%{opacity:1; transform:translateY(0);}
}
`;class j extends l.Component{constructor(s){super(s),this.state={mounted:!1}}componentDidMount(){this.setState({mounted:!0}),a.initialize({startOnLoad:!1,securityLevel:"loose",theme:"default"}),setTimeout(()=>{a.run({nodes:document.querySelectorAll(".mermaid")})},0)}render(){const s=this.state.mounted?"motion-safe:animate-[fadeSlideUp_0.6s_ease-out_forwards]":"opacity-0",t="rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white/80 dark:bg-slate-900/80 hover:shadow-lg transition-all duration-300";return e.jsxs("section",{className:"max-w-6xl mx-auto px-6 py-12 leading-relaxed text-slate-700 dark:text-slate-300",children:[e.jsx("style",{children:u}),e.jsx("h1",{className:`text-3xl font-semibold text-slate-900 dark:text-white mb-6 ${s}`,children:"Iterative Constructs – do-while Loop"}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[120ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2 mb-2 text-slate-900 dark:text-white",children:[e.jsx(r,{size:18})," What is a do-while loop?"]}),e.jsxs("p",{children:["A ",e.jsx("strong",{children:"do-while loop"})," is similar to the while loop, but the condition is checked ",e.jsx("em",{children:"after"})," the loop body executes. Therefore, the loop body is guaranteed to run at least once."]}),e.jsx("p",{className:"mt-2",children:"Example: Abhronila at Ichapur always shows the menu at least once, even if the user immediately chooses to exit."})]}),e.jsx("div",{className:`${t} mb-10 ${s} animation-delay-[240ms]`,children:e.jsx("div",{className:"mermaid",children:`
flowchart TD
  A["Start"] → B["Execute Statements"]
  B → C["Check Condition"]
  C ──→|True| B
  C ──→|False| D["Exit Loop"]
`})}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[360ms]`,children:[e.jsx("p",{className:"font-medium text-slate-900 dark:text-white",children:"Prototype / Signature:"}),e.jsx("code",{className:"block mt-1",children:"do { statements; } while(condition);"}),e.jsxs("ul",{className:"list-disc pl-5 mt-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Return type:"})," none"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," execute at least once"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When to use:"})," menu-driven programs"]})]})]}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[480ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 1 – Print numbers 1 to 5"}),e.jsx(i,{code:`int i = 1;
do{
  System.out.print(i + " ");
  i++;
}while(i <= 5);`})]}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[600ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 2 – Menu shown at least once"}),e.jsx(i,{code:`int choice;
do{
  System.out.println("1. Add");
  System.out.println("2. Exit");
  choice = 2;
}while(choice != 2);`})]}),e.jsxs("div",{className:`${t} mb-10 ${s} animation-delay-[720ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 3 – Reverse digits using do-while"}),e.jsx(i,{code:`int n = 120, rev = 0;
do{
  rev = rev * 10 + (n % 10);
  n = n / 10;
}while(n > 0);`})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[840ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(o,{size:18})," Hint"]}),e.jsx("p",{children:"Observe carefully how do-while behaves when the condition is false initially."})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[960ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(d,{size:18})," Common Pitfalls"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Missing semicolon after while(condition)"}),e.jsx("li",{children:"Assuming it behaves like while loop"}),e.jsx("li",{children:"Forgetting update statement"})]})]}),e.jsxs("div",{className:`${t} border-l-4 border-sky-400 ${s} animation-delay-[1080ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(c,{size:18})," Mini Checklist"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Body executes at least once"}),e.jsx("li",{children:"Condition placed at bottom"}),e.jsx("li",{children:"Update present"})]})]})]})}}const E=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),b=`
@keyframes fadeSlideUp {
  0%{opacity:0; transform:translateY(16px);}
  100%{opacity:1; transform:translateY(0);}
}
`;class f extends l.Component{constructor(s){super(s),this.state={mounted:!1}}componentDidMount(){this.setState({mounted:!0}),a.initialize({startOnLoad:!1,securityLevel:"loose",theme:"default"}),setTimeout(()=>{a.run({nodes:document.querySelectorAll(".mermaid")})},0)}render(){const s=this.state.mounted?"motion-safe:animate-[fadeSlideUp_0.6s_ease-out_forwards]":"opacity-0",t="rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white/80 dark:bg-slate-900/80 hover:shadow-lg transition-all duration-300";return e.jsxs("section",{className:"max-w-6xl mx-auto px-6 py-12 leading-relaxed text-slate-700 dark:text-slate-300",children:[e.jsx("style",{children:b}),e.jsx("h1",{className:`text-3xl font-semibold text-slate-900 dark:text-white mb-6 ${s}`,children:"Difference between while and do-while Loop"}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[120ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2 mb-2 text-slate-900 dark:text-white",children:[e.jsx(r,{size:18})," Core Concept"]}),e.jsxs("p",{children:["The main difference between ",e.jsx("strong",{children:"while"})," and ",e.jsx("strong",{children:"do-while"}),"loops lies in ",e.jsx("em",{children:"when the condition is checked"}),"."]}),e.jsxs("p",{className:"mt-2",children:["In Shyamnagar centre, Swadeep checks the attendance sheet first before allowing students inside – that is like a ",e.jsx("strong",{children:"while loop"}),". But in Barrackpore lab, Devangshu always displays the menu at least once – that is like a ",e.jsx("strong",{children:"do-while loop"}),"."]})]}),e.jsx("div",{className:`${t} mb-10 ${s} animation-delay-[240ms]`,children:e.jsx("div",{className:"mermaid",children:`
flowchart LR
  A["while Loop"] → B["Check Condition"]
  B ──→|True| C["Execute Body"]
  C → B
  B ──→|False| D["Exit"]

  E["do-while Loop"] → F["Execute Body"]
  F → G["Check Condition"]
  G ──→|True| F
  G ──→|False| H["Exit"]
`})}),e.jsx("div",{className:`${t} mb-8 ${s} animation-delay-[360ms]`,children:e.jsxs("table",{className:"w-full text-sm border border-slate-700",children:[e.jsx("thead",{className:"bg-slate-800 text-slate-200",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2 border",children:"while Loop"}),e.jsx("th",{className:"p-2 border",children:"do-while Loop"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 border",children:"Condition checked first"}),e.jsx("td",{className:"p-2 border",children:"Condition checked later"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 border",children:"May execute zero times"}),e.jsx("td",{className:"p-2 border",children:"Executes at least once"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 border",children:"No semicolon after block"}),e.jsx("td",{className:"p-2 border",children:"Semicolon required"})]})]})]})}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[480ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 1 – while loop with false condition"}),e.jsx(i,{code:`int i = 10;
while(i < 5){
  System.out.print(i);
}`})]}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[600ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 2 – do-while with false condition"}),e.jsx(i,{code:`int i = 10;
do{
  System.out.print(i);
}while(i < 5);`})]}),e.jsxs("div",{className:`${t} mb-10 ${s} animation-delay-[720ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Example 3 – Menu system"}),e.jsx(i,{code:`int choice;
do{
  System.out.println("1. Continue");
  System.out.println("2. Exit");
  choice = 2;
}while(choice != 2);`})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[840ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(o,{size:18})," Hint"]}),e.jsx("p",{children:"Try changing the condition so that it becomes false from the beginning."})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[960ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(d,{size:18})," Common Pitfalls"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Forgetting semicolon in do-while"}),e.jsx("li",{children:"Assuming both behave same"}),e.jsx("li",{children:"Wrong loop choice for menu programs"})]})]}),e.jsxs("div",{className:`${t} border-l-4 border-sky-400 ${s} animation-delay-[1080ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(c,{size:18})," Mini Checklist"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Use while when execution may be zero times"}),e.jsx("li",{children:"Use do-while for menu-driven programs"}),e.jsx("li",{children:"Remember semicolon in do-while"})]})]})]})}}const _=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),y=`
@keyframes fadeSlideUp {
  0%{opacity:0; transform:translateY(16px);}
  100%{opacity:1; transform:translateY(0);}
}
`;class g extends l.Component{constructor(s){super(s),this.state={mounted:!1}}componentDidMount(){this.setState({mounted:!0}),a.initialize({startOnLoad:!1,securityLevel:"loose",theme:"default"}),setTimeout(()=>{a.run({nodes:document.querySelectorAll(".mermaid")})},0)}render(){const s=this.state.mounted?"motion-safe:animate-[fadeSlideUp_0.6s_ease-out_forwards]":"opacity-0",t="rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white/80 dark:bg-slate-900/80 hover:shadow-lg transition-all duration-300";return e.jsxs("section",{className:"max-w-6xl mx-auto px-6 py-12 leading-relaxed text-slate-700 dark:text-slate-300",children:[e.jsx("style",{children:y}),e.jsx("h1",{className:`text-3xl font-semibold text-slate-900 dark:text-white mb-6 ${s}`,children:"Jump Statements – break and continue"}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[120ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2 mb-2 text-slate-900 dark:text-white",children:[e.jsx(r,{size:18})," What are Jump Statements?"]}),e.jsxs("p",{children:["Jump statements allow you to ",e.jsx("strong",{children:"change the normal flow"}),"of a loop. The most commonly used jump statements are",e.jsx("strong",{children:" break"})," and ",e.jsx("strong",{children:"continue"}),"."]}),e.jsxs("p",{className:"mt-2",children:["Example: At Naihati centre, Swadeep stops checking answer sheets as soon as he finds a wrong format – that is like ",e.jsx("strong",{children:"break"}),". But Abhronila skips absent students and continues attendance – that is like ",e.jsx("strong",{children:"continue"}),"."]})]}),e.jsx("div",{className:`${t} mb-10 ${s} animation-delay-[240ms]`,children:e.jsx("div",{className:"mermaid",children:`
flowchart TD
  A["Loop Start"] → B["Check Condition"]
  B ──→|True| C["Execute Body"]
  C → D{"break ?"}
  D ──→|Yes| E["Exit Loop"]
  D ──→|No| F{"continue ?"}
  F ──→|Yes| B
  F ──→|No| G["Next Statement"]
  G → B
  B ──→|False| E
`})}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[360ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"break Statement"}),e.jsxs("p",{className:"mb-2",children:[e.jsx("strong",{children:"Prototype / Signature:"})," ",e.jsx("code",{children:"break;"}),e.jsx("br",{}),e.jsx("strong",{children:"Purpose:"})," Immediately terminate the loop."]}),e.jsx(i,{code:`for(int i=1;i<=10;i++){
  if(i==5)
    break;
  System.out.print(i + " ");
}`})]}),e.jsxs("div",{className:`${t} mb-6 ${s} animation-delay-[480ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"continue Statement"}),e.jsxs("p",{className:"mb-2",children:[e.jsx("strong",{children:"Prototype / Signature:"})," ",e.jsx("code",{children:"continue;"}),e.jsx("br",{}),e.jsx("strong",{children:"Purpose:"})," Skip current iteration and move to next."]}),e.jsx(i,{code:`for(int i=1;i<=5;i++){
  if(i==3)
    continue;
  System.out.print(i + " ");
}`})]}),e.jsxs("div",{className:`${t} mb-10 ${s} animation-delay-[600ms]`,children:[e.jsx("h3",{className:"font-medium text-slate-900 dark:text-white mb-2",children:"Real-World Example"}),e.jsx(i,{code:`for(int roll=1; roll<=10; roll++){
  if(roll==6)  // student absent
    continue;
  if(roll==9)  // fire drill!
    break;
  System.out.println("Checked roll " + roll);
}`})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[720ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(o,{size:18})," Hint"]}),e.jsx("p",{children:"Try placing break and continue inside different conditions."})]}),e.jsxs("div",{className:`${t} mb-8 ${s} animation-delay-[840ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(d,{size:18})," Common Pitfalls"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"Using break when continue is needed"}),e.jsx("li",{children:"Placing break outside loop → compiler error"}),e.jsx("li",{children:"Forgetting that continue skips remaining statements"})]})]}),e.jsxs("div",{className:`${t} border-l-4 border-sky-400 ${s} animation-delay-[960ms]`,children:[e.jsxs("h2",{className:"flex items-center gap-2",children:[e.jsx(c,{size:18})," Mini Checklist"]}),e.jsxs("ul",{className:"list-disc pl-5",children:[e.jsx("li",{children:"break exits loop completely"}),e.jsx("li",{children:"continue skips only current iteration"}),e.jsx("li",{children:"Use carefully to avoid logic errors"})]})]})]})}}const z=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));class N extends l.Component{render(){return e.jsx(m,{title:"ICSE Class IX – Java Project Work (BlueJ)",subtitle:"These projects are designed strictly according to the ICSE Class IX Java syllabus and are ideal for practical exams and viva preparation.",teacherNote:"Students should explain the conceptual examples in viva and then convert them into complete BlueJ programs during practical exams.",projects:h.projects})}}const B=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{T,E as a,_ as b,z as c,B as d};
