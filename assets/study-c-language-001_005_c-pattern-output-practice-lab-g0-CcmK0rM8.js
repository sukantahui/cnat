import{b as i,j as e}from"./vendor-react-core-ChRuzK86.js";import{C as xe}from"./study-excel-001_001_getting-started-with-excel-g1-DiqHv-Q4.js";import{x as H,j as P,b as k,_ as ge,l as be,g as Y,ae as we,af as X,E as V,K as $,ag as J,h as ye,u as Q,V as ve,p as K,C as Z,ah as Ce,ai as Ne,k as Ie,Q as _e,t as Te}from"./vendor-icons-DglONwLN.js";import{Q as Ae}from"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import{T as Ee}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{C as te}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";function Se(a){const d=[...a];for(let s=d.length-1;s>0;s--){const h=Math.floor(Math.random()*(s+1));[d[s],d[h]]=[d[h],d[s]]}return d}function re({data:a}){const[d,s]=i.useState([]),[h,v]=i.useState("all"),[c,b]=i.useState(""),[u,w]=i.useState("browse"),[j,ie]=i.useState(10),[C,B]=i.useState(!1),[L,q]=i.useState([]),[ae,F]=i.useState(null),[oe,D]=i.useState(null),[_,T]=i.useState({}),[A,E]=i.useState([]),[S,x]=i.useState({}),[se,R]=i.useState({}),y=i.useMemo(()=>a&&Array.isArray(a.questions)?a.questions:[],[a]),N=i.useMemo(()=>y.filter(n=>{const r=h==="all"||n.difficulty?.toLowerCase()===h.toLowerCase(),t=(n.question||"").toLowerCase(),p=(n.code||"").toLowerCase(),f=(n.explanation||"").toLowerCase(),o=c.toLowerCase().trim(),l=!o||t.includes(o)||p.includes(o)||f.includes(o);return r&&l}),[y,h,c]),g=i.useMemo(()=>u==="quiz"?C?L:[]:N,[u,C,L,N]),I=i.useMemo(()=>{const n={all:y.length,beginner:0,moderate:0,intermediate:0,advanced:0};return y.forEach(r=>{const t=(r.difficulty||"").toLowerCase();n[t]!==void 0&&n[t]++}),n},[y]),O=i.useMemo(()=>{let n=0,r=0;return Object.values(S).forEach(t=>{t.status==="correct"&&n++,(t.status==="correct"||t.status==="close"||t.status==="incorrect")&&r++}),{correct:n,checked:r}},[S]);if(!a||!a.questions)return e.jsx("div",{className:"p-8 text-center text-rose-400 bg-rose-950/20 border border-rose-900/30 rounded-2xl",children:e.jsx("p",{className:"font-semibold",children:"No questions found in this practice set."})});const W=n=>{s(r=>r.includes(n)?r.filter(t=>t!==n):[...r,n])},le=()=>{const n=g.map(t=>t.id),r=n.every(t=>d.includes(t));s(r?t=>t.filter(p=>!n.includes(p)):t=>Array.from(new Set([...t,...n])))},de=()=>{const n=g.map(t=>t.id),r=n.every(t=>A.includes(t));E(r?t=>t.filter(p=>!n.includes(p)):t=>Array.from(new Set([...t,...n])))},U=()=>{const n=Se(N),r=j==="all"?n.length:Number(j);q(n.slice(0,r)),B(!0),s([]),x({})},ce=()=>{B(!1),q([]),s([]),T({}),x({}),R({})},ue=()=>{s([]),T({}),x({}),E([]),R({})},z=n=>{const t=(_[n.id]??"").trim(),p=(n.output||"").trim();if(!t){x(l=>({...l,[n.id]:{status:"empty",message:"Please write your predicted console output above before checking!"}}));return}if(t===p){x(l=>({...l,[n.id]:{status:"correct",message:"🎉 Exact Match! Your prediction is 100% accurate!"}}));return}const f=l=>l.replace(/\r\n/g,`
`).split(`
`).map(m=>m.trimEnd()).join(`
`).trim();if(f(t)===f(p)){x(l=>({...l,[n.id]:{status:"correct",message:"🎉 Match! (Normalized line endings & trailing whitespace match expected output)"}}));return}const o=l=>l.replace(/\s+/g," ").trim().toLowerCase();if(o(t)===o(p)){x(l=>({...l,[n.id]:{status:"close",message:"⚠️ Very Close! The token values match, but check your exact spaces, commas, or newlines."}}));return}x(l=>({...l,[n.id]:{status:"incorrect",message:"❌ Output Mismatch. Compare your prediction with the expected output or study the teacher breakdown."}}))},pe=n=>{T(r=>{const t={...r};return delete t[n],t}),x(r=>{const t={...r};return delete t[n],t}),R(r=>{const t={...r};return delete t[n],t})},fe=(n,r)=>{navigator.clipboard.writeText(r),F(n),setTimeout(()=>F(null),2e3)},me=(n,r)=>{navigator.clipboard.writeText(r),D(n),setTimeout(()=>D(null),2e3)},he=(n="")=>{const r=n.toLowerCase();return r==="beginner"||r==="easy"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30":r==="moderate"||r==="medium"?"bg-amber-500/10 text-amber-400 border-amber-500/30":r==="intermediate"?"bg-sky-500/10 text-sky-400 border-sky-500/30":"bg-purple-500/10 text-purple-400 border-purple-500/30"};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 font-sans p-3 sm:p-6 lg:p-8 space-y-8 rounded-2xl border border-slate-800 shadow-2xl",children:[e.jsxs("header",{className:"relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 p-6 sm:p-8 border border-sky-500/20 shadow-xl",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32"}),e.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6",children:[e.jsxs("div",{className:"flex items-start sm:items-center gap-4",children:[e.jsx("div",{className:"flex-shrink-0 p-3 rounded-2xl bg-slate-900/90 border border-sky-500/40 shadow-lg shadow-sky-500/10",children:e.jsx("img",{src:a.subjectLogo?.path||"/logos/c.svg",alt:a.subjectLogo?.alt||"C Logo",className:"w-12 h-12 sm:w-14 sm:h-14 object-contain filter drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]",onError:n=>{n.target.style.display="none"}})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1.5",children:[e.jsxs("span",{className:"bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1",children:[e.jsx(H,{className:"w-3 h-3 text-sky-400"}),"Output Practice Lab"]}),e.jsx("span",{className:"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold",children:a.class||"All Levels"}),e.jsx("span",{className:"bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold",children:a.board||"Technical & University Standard"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:a.topic}),e.jsxs("p",{className:"text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed",children:[a.subject," · Predict code execution mentally, enter output into the interactive Prediction Pad, and verify against real C compiler results."]})]})]}),e.jsxs("div",{className:"flex flex-wrap md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-800",children:[e.jsxs("div",{className:"text-left md:text-right",children:[e.jsx("span",{className:"text-[11px] uppercase tracking-wider text-slate-400 font-semibold block",children:"Total Questions"}),e.jsx("span",{className:"text-2xl sm:text-3xl font-black text-sky-400 font-mono",children:y.length})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[O.checked>0&&e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-purple-500/30 text-xs text-purple-300",children:[e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{children:"Predicted Correct:"}),e.jsxs("strong",{className:"text-emerald-400 font-mono",children:[O.correct," / ",O.checked]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-300",children:[e.jsx(k,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{children:"Revealed:"}),e.jsxs("strong",{className:"text-emerald-400 font-mono",children:[d.length," / ",y.length]})]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4",children:[e.jsxs("div",{className:"relative flex-1",children:[e.jsx(ge,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"}),e.jsx("input",{type:"text",value:c,onChange:n=>b(n.target.value),placeholder:"Search by keyword, code, operator, or logic (e.g. increment, modulo, division, loop)...",className:"w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition"}),c&&e.jsx("button",{onClick:()=>b(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white bg-slate-800 px-1.5 py-0.5 rounded",children:"Clear"})]}),e.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto",children:[e.jsxs("button",{onClick:()=>w("browse"),className:`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition ${u==="browse"?"bg-sky-600 text-white shadow-md shadow-sky-600/30":"text-slate-400 hover:text-slate-200"}`,children:[e.jsx(be,{className:"w-3.5 h-3.5"}),e.jsxs("span",{children:["Browse All (",N.length,")"]})]}),e.jsxs("button",{onClick:()=>w("quiz"),className:`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition ${u==="quiz"?"bg-purple-600 text-white shadow-md shadow-purple-600/30":"text-slate-400 hover:text-slate-200"}`,children:[e.jsx(Y,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Self-Test Quiz"})]})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/60",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsxs("span",{className:"text-xs text-slate-400 font-medium mr-1 flex items-center gap-1",children:[e.jsx(we,{className:"w-3 h-3 text-slate-400"}),"Level:"]}),[{id:"all",label:"All Levels",count:I.all},{id:"beginner",label:"Beginner",count:I.beginner},{id:"moderate",label:"Moderate",count:I.moderate},{id:"intermediate",label:"Intermediate",count:I.intermediate},{id:"advanced",label:"Advanced",count:I.advanced}].map(n=>e.jsxs("button",{onClick:()=>v(n.id),className:`px-3 py-1 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5 ${h===n.id?"bg-sky-500/20 border-sky-500/50 text-sky-300":"bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:[e.jsx("span",{children:n.label}),n.count>0&&e.jsx("span",{className:`text-[10px] px-1.5 py-0.2 rounded-full ${h===n.id?"bg-sky-500/40 text-sky-200":"bg-slate-800 text-slate-400"}`,children:n.count})]},n.id))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("button",{onClick:de,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-purple-500/40 hover:border-purple-400 text-purple-300 hover:text-white transition",title:"Expand or collapse Prediction Pads for all active questions",children:[e.jsx(X,{className:"w-3.5 h-3.5 text-purple-400"}),e.jsx("span",{children:g.length>0&&g.every(n=>A.includes(n.id))?"Close All Pads":"Open All Pads"})]}),u==="browse"&&e.jsx("button",{onClick:le,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition",children:g.length>0&&g.every(n=>d.includes(n.id))?e.jsxs(e.Fragment,{children:[e.jsx(V,{className:"w-3.5 h-3.5 text-rose-400"}),e.jsx("span",{children:"Hide All"})]}):e.jsxs(e.Fragment,{children:[e.jsx(k,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{children:"Reveal All"})]})}),(d.length>0||Object.keys(_).length>0||A.length>0)&&e.jsxs("button",{onClick:ue,className:"flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 hover:border-rose-800 text-slate-400 hover:text-rose-300 transition",title:"Reset all revealed answers and prediction pads",children:[e.jsx($,{className:"w-3 h-3"}),e.jsx("span",{children:"Reset All"})]})]})]}),u==="quiz"&&e.jsxs("div",{className:"bg-purple-950/20 border border-purple-800/40 p-4 rounded-xl flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs text-purple-200 font-semibold",children:"Quiz Size:"}),e.jsxs("select",{value:j,onChange:n=>ie(n.target.value),disabled:C,className:"bg-slate-950 border border-purple-500/40 text-purple-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-purple-400",children:[e.jsx("option",{value:5,children:"5 Questions"}),e.jsx("option",{value:10,children:"10 Questions"}),e.jsx("option",{value:15,children:"15 Questions"}),e.jsx("option",{value:20,children:"20 Questions"}),e.jsxs("option",{value:"all",children:["All Available (",N.length,")"]})]})]}),C?e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:U,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-900/40 border border-purple-500/30 text-purple-300 hover:bg-purple-900/60 transition",children:[e.jsx(J,{className:"w-3 h-3"}),e.jsx("span",{children:"Reshuffle"})]}),e.jsxs("button",{onClick:ce,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition",children:[e.jsx($,{className:"w-3 h-3"}),e.jsx("span",{children:"Exit Quiz"})]})]}):e.jsxs("button",{onClick:U,className:"flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/30 transition transform active:scale-95",children:[e.jsx(J,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Generate Shuffled Practice Quiz"})]})]})]}),g.length>0&&e.jsxs("section",{className:"bg-slate-900/40 border border-slate-800/60 p-3 sm:p-4 rounded-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-2.5",children:[e.jsxs("span",{className:"text-xs text-slate-400 font-semibold flex items-center gap-1.5",children:[e.jsx(ye,{className:"w-3.5 h-3.5 text-sky-400"}),"Quick Question Jump Index:"]}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Click any number to jump directly"})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:g.map((n,r)=>{const t=d.includes(n.id),f=S[n.id]?.status==="correct";return e.jsxs("a",{href:`#question-${n.id}`,className:`w-8 h-8 rounded-lg text-xs font-bold font-mono flex items-center justify-center border transition relative ${f?"bg-emerald-900/80 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-900/60 ring-1 ring-emerald-400/50":t?"bg-sky-950/60 border-sky-500/50 text-sky-300 shadow-sm shadow-sky-900/50":"bg-slate-950 border-slate-800 text-slate-400 hover:border-sky-500/40 hover:text-sky-300"}`,children:[r+1,f?e.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-slate-950"}):t?e.jsx("span",{className:"absolute -top-1 -right-1 w-2 h-2 bg-sky-400 rounded-full"}):null]},n.id)})})]}),e.jsxs("section",{className:"space-y-6",children:[u==="quiz"&&!C&&e.jsxs("div",{className:"p-12 text-center bg-slate-900/30 border border-slate-800/80 rounded-3xl space-y-4",children:[e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mx-auto text-purple-400",children:e.jsx(Y,{className:"w-8 h-8"})}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Interactive Self-Test Quiz Ready"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 max-w-md mx-auto",children:["Select your desired difficulty filter and question count above, then click ",e.jsx("strong",{children:"Generate Shuffled Practice Quiz"})," to test your execution tracing skills!"]})]}),g.length===0&&(u==="browse"||C)&&e.jsxs("div",{className:"p-12 text-center bg-slate-900/30 border border-slate-800/80 rounded-3xl space-y-3",children:[e.jsx(Q,{className:"w-10 h-10 text-slate-500 mx-auto"}),e.jsx("h3",{className:"text-base font-bold text-slate-300",children:"No matching questions found"}),e.jsx("p",{className:"text-xs text-slate-500",children:"Try adjusting your search query or selecting a different difficulty filter."}),e.jsx("button",{onClick:()=>{b(""),v("all")},className:"text-xs text-sky-400 underline",children:"Reset filters"})]}),g.map((n,r)=>{const t=d.includes(n.id),p=A.includes(n.id),f=_[n.id]||"",o=S[n.id],l=se[n.id];return e.jsxs("article",{id:`question-${n.id}`,className:`bg-slate-900/70 border rounded-3xl p-5 sm:p-7 shadow-xl space-y-5 transition duration-200 ${o?.status==="correct"?"border-emerald-500/60 shadow-emerald-950/20":o?.status==="incorrect"?"border-rose-900/40":"border-slate-800 hover:border-slate-700/80"}`,children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-start sm:items-center gap-3",children:[e.jsxs("span",{className:"flex-shrink-0 w-8 h-8 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/30 flex items-center justify-center font-mono text-xs font-bold",children:["Q",r+1]}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white tracking-tight leading-snug",children:n.question}),e.jsxs("div",{className:"flex items-center gap-2 mt-0.5",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono",children:["Question ID: #",n.id]}),o?.status==="correct"&&e.jsxs("span",{className:"text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-1.5 py-0.2 rounded font-semibold flex items-center gap-1",children:[e.jsx(P,{className:"w-2.5 h-2.5"})," Solved"]})]})]})]}),e.jsx("div",{className:"flex items-center gap-2 self-start sm:self-auto",children:e.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-semibold border ${he(n.difficulty)}`,children:n.difficulty||"Standard"})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between px-3 py-1.5 bg-slate-950 rounded-t-xl border-t border-x border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2 text-slate-400 font-mono text-[11px]",children:[e.jsx(ve,{className:"w-3.5 h-3.5 text-sky-400"}),e.jsxs("span",{children:["snippet_",n.id,".c"]}),e.jsx("span",{className:"bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded text-[9px]",children:"C (C99 / GCC)"})]}),e.jsx("button",{onClick:()=>fe(n.id,n.code),className:"flex items-center gap-1 text-[11px] text-slate-400 hover:text-sky-300 transition",children:ae===n.id?e.jsxs(e.Fragment,{children:[e.jsx(K,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(Z,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("div",{className:"overflow-hidden rounded-b-xl border border-slate-800 bg-slate-950",children:e.jsx(xe,{code:n.code,language:"c",fileName:`snippet_${n.id}.c`,showRun:!1})})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pt-2",children:[e.jsxs("button",{onClick:()=>E(m=>m.includes(n.id)?m.filter(M=>M!==n.id):[...m,n.id]),className:`flex items-center gap-1.5 text-xs font-semibold transition px-3.5 py-2 rounded-xl border ${p?"bg-purple-950/70 border-purple-500/60 text-purple-200 shadow-md shadow-purple-900/30":"bg-slate-950 border-purple-500/30 text-purple-300 hover:bg-purple-950/40 hover:text-white"}`,children:[e.jsx(X,{className:"w-3.5 h-3.5 text-purple-400"}),e.jsx("span",{children:p?"Close Prediction Pad":"Open Prediction Pad"}),f&&!p&&e.jsx("span",{className:"w-2 h-2 rounded-full bg-purple-400 inline-block ml-1"})]}),e.jsx("button",{onClick:()=>W(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition transform active:scale-95 shadow-md ${t?"bg-emerald-950 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/50":"bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/30"}`,children:t?e.jsxs(e.Fragment,{children:[e.jsx(V,{className:"w-4 h-4 text-emerald-400"}),e.jsx("span",{children:"Hide Solution & Output"})]}):e.jsxs(e.Fragment,{children:[e.jsx(k,{className:"w-4 h-4"}),e.jsx("span",{children:"Reveal Solution & Output"})]})})]}),p&&e.jsxs("div",{className:"bg-purple-950/20 border border-purple-800/40 p-4 sm:p-5 rounded-2xl space-y-3 animate-in fade-in duration-200",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs text-purple-300 font-semibold border-b border-purple-800/30 pb-2.5",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx(H,{className:"w-4 h-4 text-purple-400"}),"Your Output Prediction Pad:"]}),e.jsxs("span",{className:"text-[11px] text-purple-400/80 font-normal",children:["Write your expected console output & press ",e.jsx("strong",{children:"Check Prediction"})]})]}),e.jsx("div",{className:"relative",children:e.jsx("textarea",{rows:4,value:f,onChange:m=>{T({..._,[n.id]:m.target.value}),o&&x(M=>{const G={...M};return delete G[n.id],G})},onKeyDown:m=>{(m.ctrlKey||m.metaKey)&&m.key==="Enter"&&(m.preventDefault(),z(n))},placeholder:"Type your predicted console output here (exact spacing/values)...",className:"w-full bg-slate-950 border border-purple-500/30 rounded-xl p-3 text-xs font-mono text-purple-200 placeholder-purple-600/60 focus:outline-none focus:ring-2 focus:ring-purple-400 leading-relaxed shadow-inner"})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:()=>z(n),className:"flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md shadow-purple-600/30 transition transform active:scale-95",children:[e.jsx(P,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Check Prediction"})]}),f&&e.jsxs("button",{onClick:()=>pe(n.id),className:"flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 hover:border-rose-800 text-slate-400 hover:text-rose-300 transition",title:"Clear your sketchpad input",children:[e.jsx(Ce,{className:"w-3 h-3"}),e.jsx("span",{children:"Clear"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[f&&t&&e.jsxs("button",{onClick:()=>R(m=>({...m,[n.id]:!m[n.id]})),className:"flex items-center gap-1 text-[11px] text-purple-300 hover:text-purple-100 bg-purple-900/30 border border-purple-500/30 px-2.5 py-1 rounded-lg transition",children:[e.jsx(Ne,{className:"w-3 h-3"}),e.jsx("span",{children:l?"Hide Side-by-Side":"Side-by-Side Compare"})]}),e.jsxs("span",{className:"text-[10px] text-purple-400/60 font-mono",children:[f.length," chars · ",f.split(`
`).length," line(s)"]})]})]}),o&&e.jsxs("div",{className:`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs animate-in fade-in duration-200 ${o.status==="correct"?"bg-emerald-950/60 border-emerald-500/50 text-emerald-200":o.status==="close"?"bg-amber-950/60 border-amber-500/50 text-amber-200":o.status==="empty"?"bg-slate-900 border-slate-700 text-slate-300":"bg-rose-950/60 border-rose-500/50 text-rose-200"}`,children:[o.status==="correct"?e.jsx(P,{className:"w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"}):o.status==="close"?e.jsx(Ie,{className:"w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"}):o.status==="empty"?e.jsx(Q,{className:"w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5"}):e.jsx(_e,{className:"w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5"}),e.jsxs("div",{className:"flex-1 space-y-1",children:[e.jsx("p",{className:"font-semibold",children:o.message}),o.status!=="correct"&&!t&&e.jsx("button",{onClick:()=>W(n.id),className:"text-[11px] underline font-medium text-sky-300 hover:text-sky-200 mt-1 block",children:"Click here to reveal the verified compiler output & explanation"})]})]}),l&&t&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 pt-2",children:[e.jsxs("div",{className:"space-y-1 bg-slate-950/90 border border-purple-500/30 rounded-xl p-3",children:[e.jsx("span",{className:"text-[10px] uppercase font-bold text-purple-400 block tracking-wider",children:"Your Prediction:"}),e.jsx("pre",{className:"text-xs font-mono text-purple-200 whitespace-pre overflow-x-auto",children:f||"(empty)"})]}),e.jsxs("div",{className:"space-y-1 bg-slate-950/90 border border-emerald-500/30 rounded-xl p-3",children:[e.jsx("span",{className:"text-[10px] uppercase font-bold text-emerald-400 block tracking-wider",children:"Expected Compiler Output:"}),e.jsx("pre",{className:"text-xs font-mono text-emerald-300 whitespace-pre overflow-x-auto",children:n.output})]})]})]}),t&&e.jsxs("div",{className:"bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border-2 border-emerald-500/40 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5 animate-in fade-in duration-300",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between px-3 py-2 bg-slate-950 rounded-t-xl border-t border-x border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"})]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400 ml-2",children:["gcc -O2 snippet_",n.id,".c -o run && ./run"]})]}),e.jsx("button",{onClick:()=>me(n.id,n.output),className:"flex items-center gap-1 text-[11px] text-slate-400 hover:text-emerald-300 transition",children:oe===n.id?e.jsxs(e.Fragment,{children:[e.jsx(K,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Output Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(Z,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Output"})]})})]}),e.jsx("div",{className:"p-4 bg-black/90 rounded-b-xl border border-slate-800 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto whitespace-pre leading-relaxed shadow-inner",children:n.output})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/20 p-4 rounded-xl space-y-1.5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-amber-300",children:[e.jsx(Te,{className:"w-4 h-4 text-amber-400"}),e.jsx("span",{children:"Teacher's Logic & Execution Breakdown:"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line",children:n.explanation})]})]})]},n.id)})]}),e.jsxs("footer",{className:"border-t border-slate-800 pt-6 text-center text-xs text-slate-500 space-y-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-slate-400",children:a.topic})," · Designed for Systems Programming Rigor & Technical Interview Mastery"]}),e.jsxs("p",{children:["Educator: ",e.jsx("span",{className:"text-sky-400 font-medium",children:"Sukanta Hui"})," · Coder & AccoTax (Barrackpore & Shyamnagar)"]})]})]})}const Re="C Pattern Output Practice Lab",Pe="C Programming Language",je="University & Technical Interview Standard",Oe={name:"C",icon:"c",type:"svg",path:"/logos/c.svg",alt:"C Language Logo"},Me={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Shyamnagar"},ke=JSON.parse(`[{"id":1,"question":"Predict the output of the following right-angled star triangle program for N = 5:","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"* \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"* \\n* * \\n* * * \\n* * * * \\n* * * * * ","explanation":"The outer loop controls rows (i from 1 to 5). In each row i, the inner loop prints exactly i asterisks (* ) followed by a newline."},{"id":2,"question":"What is the console output of this inverted right-angled star triangle program?","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = n; i >= 1; i--) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"* \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"* * * * * \\n* * * * \\n* * * \\n* * \\n* ","explanation":"The outer loop counts down from 5 down to 1. In each row, the inner loop prints i stars, creating a decreasing inverted right triangle."},{"id":3,"question":"Trace and determine the exact output of this right-aligned star triangle program:","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int s = 1; s <= n - i; s++) {\\n            printf(\\"  \\");\\n        }\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"* \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"        * \\n      * * \\n    * * * \\n  * * * * \\n* * * * * ","explanation":"For each row i, the first inner loop prints (n - i) double spaces to indent rightward, and the second inner loop prints i stars."},{"id":4,"question":"What will be printed on the screen by this inverted right-aligned star pattern?","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 0; i < n; i++) {\\n        for (int s = 0; s < i; s++) {\\n            printf(\\"  \\");\\n        }\\n        for (int j = 0; j < n - i; j++) {\\n            printf(\\"* \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"* * * * * \\n  * * * * \\n    * * * \\n      * * \\n        * ","explanation":"The leading space loop prints i double spaces (0, 1, 2, 3, 4 spaces), followed by (n - i) stars (5, 4, 3, 2, 1 stars)."},{"id":5,"question":"Predict the output of the following half pyramid of natural numbers:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"%d \\", j);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"1 \\n1 2 \\n1 2 3 \\n1 2 3 4 \\n1 2 3 4 5 ","explanation":"In each row i, column counter j counts from 1 up to i, printing sequential numbers starting from 1 each row."},{"id":6,"question":"What output is produced by printing the row index i in each column?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"%d \\", i);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"1 \\n2 2 \\n3 3 3 \\n4 4 4 4 \\n5 5 5 5 5 ","explanation":"Because printf(\\"%d \\", i) prints the row index i rather than column j, row 1 prints all 1s, row 2 prints all 2s, up to row 5."},{"id":7,"question":"Determine the output of this inverted number pattern:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = n; i >= 1; i--) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"%d \\", j);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"1 2 3 4 5 \\n1 2 3 4 \\n1 2 3 \\n1 2 \\n1 ","explanation":"The outer loop counts down from 5 to 1. In row i, column j prints from 1 to i."},{"id":8,"question":"Trace the continuous natural number sequence in Floyd's Triangle below:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 4, count = 1;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"%2d \\", count++);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":" 1 \\n 2  3 \\n 4  5  6 \\n 7  8  9 10 ","explanation":"Floyd's Triangle maintains a global running counter that increments post-print (count++), placing 1, 2, 3, 4... sequentially across rows."},{"id":9,"question":"What is the binary matrix output of this alternating 0-1 triangle pattern?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            if ((i + j) % 2 == 0) {\\n                printf(\\"1 \\");\\n            } else {\\n                printf(\\"0 \\");\\n            }\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"1 \\n0 1 \\n1 0 1 \\n0 1 0 1 \\n1 0 1 0 1 ","explanation":"Whenever the sum of coordinates (i + j) is even, it prints 1; when odd, it prints 0, creating an alternating checkerboard pattern."},{"id":10,"question":"Predict the output of this centered equilateral star pyramid for N = 4:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 4;\\n    for (int i = 1; i <= n; i++) {\\n        for (int s = 1; s <= n - i; s++) {\\n            printf(\\"  \\");\\n        }\\n        for (int j = 1; j <= 2 * i - 1; j++) {\\n            printf(\\"* \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"      * \\n    * * * \\n  * * * * * \\n* * * * * * * ","explanation":"The formula 2 * i - 1 produces the odd star sequence: 1, 3, 5, 7 stars, preceded by (n - i) double spaces for centering."},{"id":11,"question":"What output is rendered by this inverted centered star pyramid?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 4;\\n    for (int i = n; i >= 1; i--) {\\n        for (int s = 1; s <= n - i; s++) {\\n            printf(\\"  \\");\\n        }\\n        for (int j = 1; j <= 2 * i - 1; j++) {\\n            printf(\\"* \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"* * * * * * * \\n  * * * * * \\n    * * * \\n      * ","explanation":"The outer loop counts down from 4 to 1, producing decreasing odd stars (7, 5, 3, 1) with increasing leading indentations."},{"id":12,"question":"Trace the combined two-tier loop structure to predict this symmetrical diamond pattern:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 3;\\n    /* Upper Pyramid */\\n    for (int i = 1; i <= n; i++) {\\n        for (int s = 1; s <= n - i; s++) printf(\\" \\");\\n        for (int j = 1; j <= 2 * i - 1; j++) printf(\\"*\\");\\n        printf(\\"\\\\n\\");\\n    }\\n    /* Lower Inverted Pyramid */\\n    for (int i = n - 1; i >= 1; i--) {\\n        for (int s = 1; s <= n - i; s++) printf(\\" \\");\\n        for (int j = 1; j <= 2 * i - 1; j++) printf(\\"*\\");\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"  *\\n ***\\n*****\\n ***\\n  *","explanation":"The upper loop prints 1, 3, 5 stars; the lower loop prints 3, 1 stars, forming a complete symmetrical diamond."},{"id":13,"question":"What output is produced by checking boundary conditions in this hollow square pattern?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= n; j++) {\\n            if (i == 1 || i == n || j == 1 || j == n) {\\n                printf(\\"* \\");\\n            } else {\\n                printf(\\"  \\");\\n            }\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"* * * * * \\n*       * \\n*       * \\n*       * \\n* * * * * ","explanation":"Stars are printed only along the 4 borders (first row, last row, first column, last column); all interior cells are blank spaces."},{"id":14,"question":"Predict the output of this hollow centered diamond with boundary star checks:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 4;\\n    /* Top half */\\n    for (int i = 1; i <= n; i++) {\\n        for (int s = 1; s <= n - i; s++) printf(\\" \\");\\n        for (int j = 1; j <= 2 * i - 1; j++) {\\n            if (j == 1 || j == 2 * i - 1) printf(\\"*\\");\\n            else printf(\\" \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    /* Bottom half */\\n    for (int i = n - 1; i >= 1; i--) {\\n        for (int s = 1; s <= n - i; s++) printf(\\" \\");\\n        for (int j = 1; j <= 2 * i - 1; j++) {\\n            if (j == 1 || j == 2 * i - 1) printf(\\"*\\");\\n            else printf(\\" \\");\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"   *\\n  * *\\n *   *\\n*     *\\n *   *\\n  * *\\n   *","explanation":"In both halves, stars are placed strictly at the outer edges (j == 1 or j == 2*i - 1), creating a hollow diamond contour."},{"id":15,"question":"What is the output of this uppercase ASCII character triangle?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"%c \\", 'A' + j - 1);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"A \\nA B \\nA B C \\nA B C D \\nA B C D E ","explanation":"Adding (j - 1) to ASCII character 'A' produces sequential letters starting from 'A' in each row: A, B, C, D, E."},{"id":16,"question":"Predict the output when printing the row character instead of column:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) {\\n            printf(\\"%c \\", 'A' + i - 1);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"A \\nB B \\nC C C \\nD D D D \\nE E E E E ","explanation":"The character printed depends strictly on the row index ('A' + i - 1), resulting in repeating rows of A, B, C, D, E."},{"id":17,"question":"Trace the ascending and descending loops in this palindromic number pyramid:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 4;\\n    for (int i = 1; i <= n; i++) {\\n        for (int s = 1; s <= n - i; s++) printf(\\"  \\");\\n        for (int j = 1; j <= i; j++) printf(\\"%d \\", j);\\n        for (int j = i - 1; j >= 1; j--) printf(\\"%d \\", j);\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"      1 \\n    1 2 1 \\n  1 2 3 2 1 \\n1 2 3 4 3 2 1 ","explanation":"Row i prints (n - i) spaces, then counts up from 1 to i, and then counts down from i - 1 to 1, creating palindromic rows."},{"id":18,"question":"Calculate and determine the output of Pascal's Binomial Triangle for N = 5:","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 5;\\n    for (int i = 0; i < n; i++) {\\n        for (int s = 0; s < n - i - 1; s++) printf(\\"  \\");\\n        int val = 1;\\n        for (int j = 0; j <= i; j++) {\\n            printf(\\"%4d\\", val);\\n            val = val * (i - j) / (j + 1);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"        1\\n      1   1\\n    1   2   1\\n  1   3   3   1\\n1   4   6   4   1","explanation":"Pascal's triangle uses the recurrence val = val * (i - j) / (j + 1) to generate binomial coefficients nCr (1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1)."},{"id":19,"question":"What is the console output of this mirrored Butterfly Star Wing pattern for N = 4?","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n = 4;\\n    /* Upper Wings */\\n    for (int i = 1; i <= n; i++) {\\n        for (int j = 1; j <= i; j++) printf(\\"*\\");\\n        for (int s = 1; s <= 2 * (n - i); s++) printf(\\" \\");\\n        for (int j = 1; j <= i; j++) printf(\\"*\\");\\n        printf(\\"\\\\n\\");\\n    }\\n    /* Lower Wings */\\n    for (int i = n; i >= 1; i--) {\\n        for (int j = 1; j <= i; j++) printf(\\"*\\");\\n        for (int s = 1; s <= 2 * (n - i); s++) printf(\\" \\");\\n        for (int j = 1; j <= i; j++) printf(\\"*\\");\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"*      *\\n**    **\\n***  ***\\n********\\n********\\n***  ***\\n**    **\\n*      *","explanation":"Each row prints left stars (i), a decreasing central gap (2*(n-i) spaces), and right stars (i), mirrored vertically for the lower wings."},{"id":20,"question":"Trace the distance-to-boundary min() logic in this concentric number ring matrix for N = 4:","difficulty":"Advanced","code":"#include <stdio.h>\\n\\n#define MIN(a, b) (((a) < (b)) ? (a) : (b))\\n\\nint main(void) {\\n    int n = 4;\\n    int size = 2 * n - 1;\\n    for (int i = 0; i < size; i++) {\\n        for (int j = 0; j < size; j++) {\\n            int top = i;\\n            int left = j;\\n            int bottom = size - 1 - i;\\n            int right = size - 1 - j;\\n            int minDist = MIN(MIN(top, bottom), MIN(left, right));\\n            printf(\\"%d \\", n - minDist);\\n        }\\n        printf(\\"\\\\n\\");\\n    }\\n    return 0;\\n}","output":"4 4 4 4 4 4 4 \\n4 3 3 3 3 3 4 \\n4 3 2 2 2 3 4 \\n4 3 2 1 2 3 4 \\n4 3 2 2 2 3 4 \\n4 3 3 3 3 3 4 \\n4 4 4 4 4 4 4 ","explanation":"The formula n - min(top, bottom, left, right) maps the minimum geometric Manhattan distance to the outer border, creating concentric numerical rings from 4 down to 1 at the center."}]`),Be={topic:Re,subject:Pe,class:"All Levels (BCA / B.Tech / ICSE / WBCHSE / Diploma)",board:je,subjectLogo:Oe,institute:Me,questions:ke};function Le(){return e.jsx("div",{className:"mt-4 pt-2 md:pt-4",children:e.jsx(re,{data:Be})})}const nt=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"})),qe="C Tokens, Data Types & Operators Output Practice Lab",Fe="C Programming Language",De="University, GATE & Technical Interview Standard",We={name:"C",icon:"c",type:"svg",path:"/logos/c.svg",alt:"C Language Logo"},Ue={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Shyamnagar"},ze=JSON.parse('[{"id":1,"question":"What is the console output of this prefix vs postfix increment sequence?","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 5;\\n    int b = a++;\\n    int c = ++a;\\n    printf(\\"a = %d, b = %d, c = %d\\\\n\\", a, b, c);\\n    return 0;\\n}","output":"a = 7, b = 5, c = 7","explanation":"1. `b = a++` assigns the current value of a (5) to b, then increments a to 6.\\n2. `c = ++a` increments a first (from 6 to 7), then assigns 7 to c.\\n3. Final values: a = 7, b = 5, c = 7."},{"id":2,"question":"Predict the output of integer division versus floating-point division below:","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 7 / 2;\\n    double y = 7 / 2;\\n    double z = 7.0 / 2;\\n    printf(\\"x = %d, y = %.1f, z = %.1f\\\\n\\", x, y, z);\\n    return 0;\\n}","output":"x = 3, y = 3.0, z = 3.5","explanation":"1. `7 / 2` performs integer division resulting in integer 3.\\n2. In `double y = 7 / 2`, the integer 3 is converted to double 3.0.\\n3. In `7.0 / 2`, floating-point division occurs, producing 3.5."},{"id":3,"question":"Determine the output of the modulo operator (%) with negative operands in C99:","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = -13 % 5;\\n    int b = 13 % -5;\\n    int c = -13 % -5;\\n    printf(\\"%d %d %d\\\\n\\", a, b, c);\\n    return 0;\\n}","output":"-3 3 -3","explanation":"In ANSI C / C99, the sign of the remainder in `a % b` always matches the sign of the numerator (dividend `a`), regardless of the sign of `b`."},{"id":4,"question":"What will be printed when performing arithmetic on character variables?","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    char ch = \'A\' + 3;\\n    int diff = \'f\' - \'a\';\\n    printf(\\"ch = %c, diff = %d\\\\n\\", ch, diff);\\n    return 0;\\n}","output":"ch = D, diff = 5","explanation":"1. ASCII of \'A\' is 65; 65 + 3 = 68, which is the ASCII code for \'D\'.\\n2. \'f\' (102) - \'a\' (97) = 5."},{"id":5,"question":"Predict the result of implicit type promotion during arithmetic evaluation:","difficulty":"Beginner","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int i = 5;\\n    float f = 2.5f;\\n    double res = i * f + 1.5;\\n    printf(\\"res = %.2f\\\\n\\", res);\\n    return 0;\\n}","output":"res = 14.00","explanation":"`i * f` promotes `i` to float (5.0 * 2.5 = 12.5), then `+ 1.5` promotes float to double (12.5 + 1.5 = 14.00)."},{"id":6,"question":"Trace the short-circuit evaluation behavior of logical AND (&&):","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 0, b = 5;\\n    if (a && ++b) {\\n        printf(\\"Branch TRUE\\\\n\\");\\n    }\\n    printf(\\"a = %d, b = %d\\\\n\\", a, b);\\n    return 0;\\n}","output":"a = 0, b = 5","explanation":"Because `a` is 0 (false), logical AND short-circuits immediately. The right-hand expression `++b` is NEVER evaluated, leaving `b = 5`."},{"id":7,"question":"Trace the short-circuit evaluation behavior of logical OR (||):","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 1, b = 5;\\n    if (a || ++b) {\\n        printf(\\"Branch TRUE | \\");\\n    }\\n    printf(\\"a = %d, b = %d\\\\n\\", a, b);\\n    return 0;\\n}","output":"Branch TRUE | a = 1, b = 5","explanation":"Because `a` is 1 (true), logical OR short-circuits immediately. The right-hand expression `++b` is skipped, so `b` remains 5."},{"id":8,"question":"What is the output of bitwise AND (&), OR (|), and XOR (^) on 6 and 3?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 6; /* Binary: 110 */\\n    int y = 3; /* Binary: 011 */\\n    printf(\\"AND = %d, OR = %d, XOR = %d\\\\n\\", x & y, x | y, x ^ y);\\n    return 0;\\n}","output":"AND = 2, OR = 7, XOR = 5","explanation":"1. 110 & 011 = 010 (2)\\n2. 110 | 011 = 111 (7)\\n3. 110 ^ 011 = 101 (5)"},{"id":9,"question":"Predict the output of bitwise left shift (<<) and right shift (>>):","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 5;  /* 5 * 2^2 */\\n    int b = 40; /* 40 / 2^3 */\\n    printf(\\"a << 2 = %d, b >> 3 = %d\\\\n\\", a << 2, b >> 3);\\n    return 0;\\n}","output":"a << 2 = 20, b >> 3 = 5","explanation":"1. `a << 2` shifts bits left by 2 positions: 5 * 4 = 20.\\n2. `b >> 3` shifts bits right by 3 positions: 40 / 8 = 5."},{"id":10,"question":"What is the console output of the bitwise NOT (~) operator on 10?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 10;\\n    printf(\\"~x = %d\\\\n\\", ~x);\\n    return 0;\\n}","output":"~x = -11","explanation":"In Two\'s Complement representation, `~x = -(x + 1)`. Therefore `~10 = -(10 + 1) = -11`."},{"id":11,"question":"Determine the output of this ternary conditional operator (? :) expression:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 15, b = 25;\\n    int res = (a > b) ? (a - b) : (b - a);\\n    printf(\\"Absolute Difference = %d\\\\n\\", res);\\n    return 0;\\n}","output":"Absolute Difference = 10","explanation":"Condition `15 > 25` is false, so it evaluates the false branch `b - a` (25 - 15 = 10)."},{"id":12,"question":"Trace the nested ternary conditional ladder below:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int score = 82;\\n    char grade = (score >= 90) ? \'A\' : (score >= 80) ? \'B\' : (score >= 70) ? \'C\' : \'F\';\\n    printf(\\"Grade = %c\\\\n\\", grade);\\n    return 0;\\n}","output":"Grade = B","explanation":"Score is not >= 90, but is >= 80, so it evaluates to \'B\' and halts further checks."},{"id":13,"question":"What happens to the side-effect `++x` inside the `sizeof` operator?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 10;\\n    int s = sizeof(++x);\\n    printf(\\"s = %d, x = %d\\\\n\\", s, x);\\n    return 0;\\n}","output":"s = 4, x = 10","explanation":"`sizeof` is a compile-time operator. Its operand is not evaluated at runtime, so `++x` never executes, leaving `x = 10`."},{"id":14,"question":"Why is `sizeof(\'A\')` in standard C equal to 4 rather than 1?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    char ch = \'A\';\\n    printf(\\"sizeof(ch) = %zu, sizeof(\'A\') = %zu\\\\n\\", sizeof(ch), sizeof(\'A\'));\\n    return 0;\\n}","output":"sizeof(ch) = 1, sizeof(\'A\') = 4","explanation":"In C, a character variable `char` has size 1, but a character literal `\'A\'` has type `int` (integer character constant), which is 4 bytes on 32/64-bit systems."},{"id":15,"question":"What is the value of x when using the comma operator inside parentheses?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = (10, 20, 30);\\n    printf(\\"x = %d\\\\n\\", x);\\n    return 0;\\n}","output":"x = 30","explanation":"The comma operator evaluates expressions from left to right and yields the value of the rightmost operand (30)."},{"id":16,"question":"Predict the sequence of outputs from this comma-separated print expression:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = (printf(\\"Coder \\"), printf(\\"AccoTax \\"), 42);\\n    printf(\\"| Value = %d\\\\n\\", a);\\n    return 0;\\n}","output":"Coder AccoTax | Value = 42","explanation":"The comma operator executes `printf(\\"Coder \\")`, then `printf(\\"AccoTax \\")`, and returns the final value 42 to `a`."},{"id":17,"question":"What output is produced by the assignment expressions inside this if-else chain?","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 0;\\n    if (x = 0) {\\n        printf(\\"Branch A\\\\n\\");\\n    } else if (x = 5) {\\n        printf(\\"Branch B: x = %d\\\\n\\", x);\\n    } else {\\n        printf(\\"Branch C\\\\n\\");\\n    }\\n    return 0;\\n}","output":"Branch B: x = 5","explanation":"1. `x = 0` assigns 0 and evaluates to 0 (false).\\n2. `x = 5` assigns 5 and evaluates to 5 (true), triggering Branch B."},{"id":18,"question":"Trace the right-to-left associativity of compound assignment operators below:","difficulty":"Moderate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 10, b = 4, c = 2;\\n    a += b *= c += 3;\\n    printf(\\"a = %d, b = %d, c = %d\\\\n\\", a, b, c);\\n    return 0;\\n}","output":"a = 30, b = 20, c = 5","explanation":"Evaluates right-to-left: 1. `c += 3` -> c = 5; 2. `b *= 5` -> b = 20; 3. `a += 20` -> a = 30."},{"id":19,"question":"What happens when an unsigned integer underflows below zero?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    unsigned int u = 0;\\n    u--;\\n    printf(\\"u = %u\\\\n\\", u);\\n    return 0;\\n}","output":"u = 4294967295","explanation":"Unsigned integers wrap around to their maximum value (`UINT_MAX = 2^32 - 1 = 4294967295` on 32/64-bit systems) upon underflow."},{"id":20,"question":"Explain the unexpected output when comparing signed -1 with unsigned 1:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = -1;\\n    unsigned int b = 1;\\n    if (a < b) {\\n        printf(\\"a is smaller\\\\n\\");\\n    } else {\\n        printf(\\"a is GREATER (Promotion Trap)\\\\n\\");\\n    }\\n    return 0;\\n}","output":"a is GREATER (Promotion Trap)","explanation":"In standard C Usual Arithmetic Conversions, `int a` (-1) is implicitly converted to `unsigned int`, becoming `4294967295`, which is greater than 1!"},{"id":21,"question":"What is the decimal sum of octal numbers 012 and 025 in C?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int oct1 = 012; /* Octal 12 */\\n    int oct2 = 025; /* Octal 25 */\\n    printf(\\"Sum = %d\\\\n\\", oct1 + oct2);\\n    return 0;\\n}","output":"Sum = 31","explanation":"Numbers starting with `0` are octal: `012` = 1*8 + 2 = 10; `025` = 2*8 + 5 = 21; 10 + 21 = 31 in decimal."},{"id":22,"question":"Determine the output of hexadecimal constant formatting below:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int hex = 0x2A;\\n    printf(\\"Decimal: %d | Hex: 0x%X\\\\n\\", hex, hex);\\n    return 0;\\n}","output":"Decimal: 42 | Hex: 0x2A","explanation":"`0x2A` in decimal is 2*16 + 10 = 42. `%X` formats the number back in uppercase hexadecimal."},{"id":23,"question":"Predict the output of the post-increment dereference operator `*p++`:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int arr[] = {100, 200, 300};\\n    int *p = arr;\\n    int val = *p++;\\n    printf(\\"val = %d, *p = %d\\\\n\\", val, *p);\\n    return 0;\\n}","output":"val = 100, *p = 200","explanation":"`*p++` returns the value at the current pointer (*p = 100) and then increments the pointer address to point to the next element (200)."},{"id":24,"question":"What is the difference between `++*p` and `*++p` in the code below?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int arr[] = {10, 20};\\n    int *p = arr;\\n    int val1 = ++*p; /* Increments value at p */\\n    printf(\\"val1 = %d, arr[0] = %d\\\\n\\", val1, arr[0]);\\n    return 0;\\n}","output":"val1 = 11, arr[0] = 11","explanation":"`++*p` dereferences `p` and increments the value stored in memory from 10 to 11."},{"id":25,"question":"Why does comparing a float `0.1f` with double literal `0.1` evaluate to false?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    float f = 0.1f;\\n    if (f == 0.1) {\\n        printf(\\"EQUAL\\\\n\\");\\n    } else {\\n        printf(\\"NOT EQUAL (Precision Difference)\\\\n\\");\\n    }\\n    return 0;\\n}","output":"NOT EQUAL (Precision Difference)","explanation":"0.1 cannot be represented exactly in binary floating-point. The 32-bit float and 64-bit double have different rounding approximations, so `(double)0.1f != 0.1`."},{"id":26,"question":"Trace the carriage return `\\\\r` escape sequence behavior in console output:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    printf(\\"Hello World\\\\rBye\\\\n\\");\\n    return 0;\\n}","output":"Byelo World","explanation":"`\\\\r` (Carriage Return) moves the cursor to the beginning of the current line. \'Bye\' overwrites the first 3 characters \'Hel\', resulting in \'Byelo World\'."},{"id":27,"question":"How does bitwise AND with 1 (`n & 1`) detect odd and even numbers?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int n1 = 28, n2 = 35;\\n    printf(\\"n1 is %s | n2 is %s\\\\n\\", (n1 & 1) ? \\"ODD\\" : \\"EVEN\\", (n2 & 1) ? \\"ODD\\" : \\"EVEN\\");\\n    return 0;\\n}","output":"n1 is EVEN | n2 is ODD","explanation":"The least significant bit (LSB) of any odd binary number is 1 (`35 & 1 = 1`), and for even numbers is 0 (`28 & 1 = 0`)."},{"id":28,"question":"Predict the output of the Brian Kernighan bitwise power of 2 test `(n & (n - 1))`:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 16, b = 18;\\n    printf(\\"16 is power of 2: %s\\\\n\\", (a && !(a & (a - 1))) ? \\"YES\\" : \\"NO\\");\\n    printf(\\"18 is power of 2: %s\\\\n\\", (b && !(b & (b - 1))) ? \\"YES\\" : \\"NO\\");\\n    return 0;\\n}","output":"16 is power of 2: YES\\n18 is power of 2: NO","explanation":"Powers of 2 have exactly one bit set (16 = 10000). `16 & 15` = `10000 & 01111 = 00000` (0)."},{"id":29,"question":"What is the calculated value of `(x << 3) - x` for x = 7?","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 7;\\n    int res = (x << 3) - x; /* x * 8 - x = x * 7 */\\n    printf(\\"res = %d\\\\n\\", res);\\n    return 0;\\n}","output":"res = 49","explanation":"`x << 3` multiplies x by 8 (56). 56 - 7 = 49 (equivalent to 7 * 7)."},{"id":30,"question":"Trace the three-step XOR in-place variable swap without temporary storage:","difficulty":"Intermediate","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int a = 15, b = 27;\\n    a ^= b;\\n    b ^= a;\\n    a ^= b;\\n    printf(\\"a = %d, b = %d\\\\n\\", a, b);\\n    return 0;\\n}","output":"a = 27, b = 15","explanation":"Using properties of XOR (`x ^ x = 0` and `x ^ 0 = x`), the values of a and b are swapped in-place without any auxiliary memory."},{"id":31,"question":"Predict the output of single NOT `!` vs double NOT `!!` on non-zero integers:","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 50;\\n    printf(\\"!x = %d, !!x = %d\\\\n\\", !x, !!x);\\n    return 0;\\n}","output":"!x = 0, !!x = 1","explanation":"`!50` turns non-zero into 0. `!0` turns 0 into canonical boolean 1 (`!!x` normalizes any non-zero to 1)."},{"id":32,"question":"What is the difference between bitwise NOT `~0` and logical NOT `!0`?","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    printf(\\"~0 = %d, !0 = %d\\\\n\\", ~0, !0);\\n    return 0;\\n}","output":"~0 = -1, !0 = 1","explanation":"1. `~0` inverts all 32 zero bits to 1s, which is Two\'s Complement -1.\\n2. `!0` is logical negation, producing boolean 1."},{"id":33,"question":"Explain why the relational expression `5 > 3 > 1` evaluates to 0 in C:","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int res = (5 > 3 > 1);\\n    printf(\\"Result = %d\\\\n\\", res);\\n    return 0;\\n}","output":"Result = 0","explanation":"Relational operators associate left-to-right: `(5 > 3)` evaluates to 1 (true). Then `(1 > 1)` evaluates to 0 (false)!"},{"id":34,"question":"What is the value of `x *= 2 + 3` when x is initially 5?","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 5;\\n    x *= 2 + 3;\\n    printf(\\"x = %d\\\\n\\", x);\\n    return 0;\\n}","output":"x = 25","explanation":"Compound assignment `x *= expr` is equivalent to `x = x * (expr)`. The addition `2 + 3` evaluates first to 5, so `x = 5 * 5 = 25`."},{"id":35,"question":"Predict the output of pointer arithmetic with const data qualification:","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int vals[] = {10, 20, 30};\\n    const int *ptr = vals;\\n    ptr += 2;\\n    printf(\\"Value at ptr = %d\\\\n\\", *ptr);\\n    return 0;\\n}","output":"Value at ptr = 30","explanation":"`const int *ptr` means the pointed data cannot be mutated through ptr, but the pointer variable itself can be moved (`ptr += 2` points to 30)."},{"id":36,"question":"Explain the precedence trap between bitwise shift (<<) and addition (+):","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int x = 1 << 2 + 3;\\n    printf(\\"x = %d\\\\n\\", x);\\n    return 0;\\n}","output":"x = 32","explanation":"In C operator precedence, arithmetic addition (`+`) has higher precedence than bitwise shift (`<<`). Therefore `2 + 3 = 5` evaluates first, resulting in `1 << 5 = 32`."},{"id":37,"question":"How does XOR self-cancellation find the unique single number in an array?","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int arr[] = {4, 1, 2, 1, 2};\\n    int n = sizeof(arr) / sizeof(arr[0]);\\n    int unique = 0;\\n    for (int i = 0; i < n; i++) {\\n        unique ^= arr[i];\\n    }\\n    printf(\\"Unique Number = %d\\\\n\\", unique);\\n    return 0;\\n}","output":"Unique Number = 4","explanation":"Because `x ^ x = 0`, all duplicate pairs cancel each other out (1^1=0, 2^2=0), leaving only the unique element 4 (`0 ^ 4 = 4`)."},{"id":38,"question":"What is the difference between `sizeof(\\"A\\")` and `sizeof(\'A\')` in C?","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    printf(\\"String literal size: %zu | Char literal size: %zu\\\\n\\", sizeof(\\"A\\"), sizeof(\'A\'));\\n    return 0;\\n}","output":"String literal size: 2 | Char literal size: 4","explanation":"1. `\\"A\\"` is a string array `{\'A\', \'\\\\0\'}` occupying 2 bytes.\\n2. `\'A\'` is an integer character constant occupying `sizeof(int) = 4` bytes."},{"id":39,"question":"What occurs when a signed 8-bit char exceeds 127 upon incrementing?","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    char c = 127;\\n    c++;\\n    printf(\\"c = %d\\\\n\\", c);\\n    return 0;\\n}","output":"c = -128","explanation":"Signed 8-bit `char` ranges from -128 to +127. Incrementing 127 overflows Two\'s Complement bits (01111111 + 1 = 10000000), wrapping around to -128."},{"id":40,"question":"Trace the execution of multiple comma expressions in this loop header:","difficulty":"Advanced","code":"#include <stdio.h>\\n\\nint main(void) {\\n    int sum = 0;\\n    for (int i = 0, j = 5; i < j; i++, j--) {\\n        sum += (i * j);\\n    }\\n    printf(\\"Total Sum = %d\\\\n\\", sum);\\n    return 0;\\n}","output":"Total Sum = 10","explanation":"1. Iteration 1: i=0, j=5 -> sum += 0*5 = 0; then i=1, j=4.\\n2. Iteration 2: i=1, j=4 -> sum += 1*4 = 4; then i=2, j=3.\\n3. Iteration 3: i=2, j=3 -> sum += 2*3 = 6 (sum becomes 10); then i=3, j=2.\\n4. Loop terminates (3 < 2 is false). Final sum = 10."}]'),Ge={topic:qe,subject:Fe,class:"All Levels (BCA / B.Tech / ICSE / WBCHSE / Diploma)",board:De,subjectLogo:We,institute:Ue,questions:ze};function He(){return e.jsx("div",{className:"mt-4 pt-2 md:pt-4",children:e.jsx(re,{data:Ge})})}const tt=Object.freeze(Object.defineProperty({__proto__:null,default:He},Symbol.toStringTag,{value:"Module"})),Ye=[{question:"[Module 001_001] Who is recognized as the creator of the C programming language at Bell Labs?",options:["Bjarne Stroustrup","Dennis Ritchie","Ken Thompson","Linus Torvalds"],answerIndex:1,explanation:"Dennis Ritchie created the C language at AT&T Bell Laboratories between 1969 and 1973 to construct the UNIX operating system."},{question:"[Module 001_001] Which language was the direct predecessor to C?",options:["Pascal","B Language (derived from BCPL)","Fortran","ALGOL"],answerIndex:1,explanation:"Ken Thompson developed 'B' (based on BCPL). Dennis Ritchie extended B with data types to create C."},{question:"[Module 001_001] Which operating system kernel was rewritten in C in 1972, demonstrating C's portability?",options:["UNIX","MS-DOS","CP/M","VMS"],answerIndex:0,explanation:"UNIX was rewritten in C in 1972, making UNIX the first major portable operating system kernel."},{question:"[Module 001_001] What machine architecture was used for the initial development of C and UNIX?",options:["DEC PDP-11","Intel 8086","IBM System/360","ENIAC"],answerIndex:0,explanation:"The C compiler and UNIX kernel were initially developed on the DEC PDP-11 computer."},{question:"[Module 001_001] What is the first official ANSI standard for C language published in 1989 called?",options:["C89 (or ANSI C / C90)","C99","K&R C","C11"],answerIndex:0,explanation:"ANSI standardized C in 1989 as ANSI X3.159-1989, commonly known as C89 (and adopted by ISO as C90)."},{question:"[Module 001_001] What are the four fundamental sequential stages of the GCC compilation toolchain?",options:["Preprocessing -> Compilation -> Assembly -> Linking","Parsing -> Compiling -> Debugging -> Running","Preprocessing -> Linking -> Assembly -> Execution","Scanning -> Building -> Linking -> Loading"],answerIndex:0,explanation:"The GCC toolchain transforms C code via: 1. Preprocessor (.c to .i), 2. Compiler (.i to .s), 3. Assembler (.s to .o), 4. Linker (.o to executable)."},{question:"[Module 001_001] Which GCC flag stops the toolchain after the Preprocessing stage, outputting expanded source text?",options:["-E","-S","-c","-o"],answerIndex:0,explanation:"gcc -E runs only the preprocessor, expanding header includes and macros into stdout or a .i file."},{question:"[Module 001_001] Which GCC flag stops execution after compilation, producing target assembly code (.s file)?",options:["-S","-E","-c","-o"],answerIndex:0,explanation:"gcc -S runs compilation to produce an assembly code file (.s)."},{question:"[Module 001_001] Which GCC flag compiles source files into relocatable machine object code (.o file) without linking?",options:["-c","-E","-S","-o"],answerIndex:0,explanation:"gcc -c compiles and assembles source files into binary object code files (.o) without linking."},{question:"[Module 001_001] What is the role of the Linker in the GCC compilation pipeline?",options:["Combines relocatable object files (.o) and C standard library binaries into a final native executable","Strips comments from code","Translates assembly to machine code","Expands #define macros"],answerIndex:0,explanation:"The Linker resolves cross-file function calls/symbols and combines object files and standard libraries into an executable binary."},{question:"[Module 001_001] What extension is given to preprocessed C source files generated by 'gcc -E'?",options:[".i",".s",".o",".exe"],answerIndex:0,explanation:"Preprocessed C source files carry the '.i' file extension."},{question:"[Module 001_001] What extension is given to human-readable assembly code files generated by 'gcc -S'?",options:[".s",".i",".o",".obj"],answerIndex:0,explanation:"Assembly files generated by GCC carry the '.s' file extension."},{question:"[Module 001_001] What extension is given to compiled binary object files on Linux/UNIX systems generated by 'gcc -c'?",options:[".o",".i",".s",".exe"],answerIndex:0,explanation:"Binary object files carry the '.o' extension on Linux/UNIX (.obj on Windows MSVC)."},{question:"[Module 001_001] What preprocessor directive is required to include standard input/output functions like printf and scanf?",options:["#include <stdio.h>","#include <stdlib.h>","#include <conio.h>","#include <string.h>"],answerIndex:0,explanation:"#include <stdio.h> provides prototypes and definitions for standard I/O operations."},{question:"[Module 001_001] What is the standard required entry point function signature for every hosted C application?",options:["int main(void) or int main(int argc, char *argv[])","void main()","main()","float main(void)"],answerIndex:0,explanation:"ISO C specifies that main() must return 'int' and take either (void) or (int argc, char *argv[])."},{question:"[Module 001_001] What exit code returned by main() conventionally signifies successful program execution to the OS?",options:["0 (EXIT_SUCCESS)","1","-1","100"],answerIndex:0,explanation:"Returning 0 from main() indicates successful execution to the operating system shell."},{question:"[Module 001_001] What exit code returned by main() conventionally signifies an error to the OS shell?",options:["Non-zero (e.g. 1 or EXIT_FAILURE)","0","NULL","void"],answerIndex:0,explanation:"Returning a non-zero integer indicates an error status to the host OS environment."},{question:"[Module 001_001] Which header file defines the standard macros EXIT_SUCCESS and EXIT_FAILURE?",options:["<stdlib.h>","<stdio.h>","<stddef.h>","<limits.h>"],answerIndex:0,explanation:"<stdlib.h> defines EXIT_SUCCESS (0) and EXIT_FAILURE (1)."},{question:"[Module 001_001] What format specifier is used in printf() to output a signed decimal integer?",options:["%d (or %i)","%f","%c","%u"],answerIndex:0,explanation:"%d or %i formats signed decimal integers."},{question:"[Module 001_001] What format specifier is used in printf() to output a single character?",options:["%c","%s","%d","%f"],answerIndex:0,explanation:"%c formats single characters."},{question:"[Module 001_001] What format specifier is used in printf() to output a null-terminated string?",options:["%s","%c","%p","%str"],answerIndex:0,explanation:"%s formats null-terminated character strings."},{question:"[Module 001_001] What format specifier is used in printf() to output a floating-point number?",options:["%f","%d","%c","%s"],answerIndex:0,explanation:"%f formats floating-point values."},{question:"[Module 001_001] What format specifier is required in scanf() to read input into a 'double' variable?",options:["%lf","%f","%d","%s"],answerIndex:0,explanation:"scanf() requires %lf to read into a double pointer (while printf uses %f for float and double)."},{question:`[Module 001_001] Why is the address-of operator '&' required in scanf("%d", &x)?`,options:["Because scanf uses Call by Reference (pointers) to mutate caller variable x directly in memory","Because & converts x to float","Because & is a preprocessor macro","Required for syntax aesthetics"],answerIndex:0,explanation:"scanf needs the memory address (&x) so it can write the parsed user input directly into variable x's RAM location."},{question:`[Module 001_001] What happens if you forget the '&' operator when reading a scalar variable in scanf("%d", x)?`,options:["scanf treats the value of x as a memory pointer, causing a crash (Segmentation Fault) when trying to write to that random address","x is read normally","x becomes 0","Compiler fixes it"],answerIndex:0,explanation:"Omitting '&' passes x's integer value as an address pointer. scanf attempts to write to that garbage address, causing a Segmentation Fault."},{question:"[Module 001_001] What format specifier is used to display a memory address pointer in hexadecimal format?",options:["%p","%x","%d","%ptr"],answerIndex:0,explanation:"%p is the ISO C format specifier for printing void* memory pointer addresses."},{question:"[Module 001_001] What escape sequence causes output to advance to a new line in console I/O?",options:["\\n","\\t","\\r","\\b"],answerIndex:0,explanation:"\\n represents a newline character."},{question:"[Module 001_001] What escape sequence inserts a horizontal tab spacing in console output?",options:["\\t","\\n","\\v","\\a"],answerIndex:0,explanation:"\\t represents a horizontal tab."},{question:"[Module 001_001] What function from <stdio.h> flushes the output buffer of a stream (e.g. fflush(stdout))?",options:["fflush()","fclean()","flushall()","clearbuf()"],answerIndex:0,explanation:"fflush(stdout) forces buffered output bytes to be written immediately to the terminal device."},{question:"[Module 001_001] What function from <stdio.h> reads a single character from standard input (stdin)?",options:["getchar() (or fgetc(stdin))","putchar()","puts()","getch()"],answerIndex:0,explanation:"getchar() reads the next single character from stdin."},{question:"[Module 001_001] What function from <stdio.h> writes a single character to standard output (stdout)?",options:["putchar() (or fputc(c, stdout))","getchar()","puts()","scanf()"],answerIndex:0,explanation:"putchar(c) outputs a single character to stdout."},{question:"[Module 001_001] What function writes a string followed by a newline to stdout?",options:["puts()","gets()","printf()","putchar()"],answerIndex:0,explanation:"puts(str) writes the null-terminated string 'str' to stdout followed by an automatic newline character."},{question:"[Module 001_001] Why was gets() deprecated in C99 and removed in C11?",options:["It did not check buffer bounds, creating catastrophic buffer overflow security vulnerabilities","It was too fast","It only worked for numbers","It required pointers"],answerIndex:0,explanation:"gets() suffered from buffer overflow vulnerabilities because it could not limit input length. It was replaced by fgets()."},{question:"[Module 001_001] What safe string input function should be used instead of gets()?",options:["fgets(buffer, size, stdin)",'scanf("%s", buffer)',"gets_s()","fputs()"],answerIndex:0,explanation:"fgets(buffer, sizeof(buffer), stdin) safely bounds input reading to prevent buffer overflows."},{question:"[Module 001_001] What format specifier prints an integer in lowercase hexadecimal?",options:["%x","%X","%o","%h"],answerIndex:0,explanation:"%x prints integers in lowercase hexadecimal."},{question:"[Module 001_001] What format specifier prints an integer in octal (base 8)?",options:["%o","%x","%b","%d"],answerIndex:0,explanation:"%o prints integers in octal format."},{question:'[Module 001_001] What is the difference between #include <file.h> and #include "file.h"?',options:['<file.h> searches standard system directories; "file.h" searches current working directory first then system directories','"file.h" is for C++; <file.h> is for C',"No difference","<file.h> compiles faster"],answerIndex:0,explanation:"Angle brackets search standard library paths; quotes search local user project directories first."},{question:"[Module 001_001] What standard stream object in C represents default console input?",options:["stdin","stdout","stderr","stdnull"],answerIndex:0,explanation:"stdin represents standard input (keyboard stream)."},{question:"[Module 001_001] What standard stream object in C represents default unbuffered error output?",options:["stderr","stdout","stdin","stdlog"],answerIndex:0,explanation:"stderr represents standard error output stream."},{question:"[Module 001_001] What is the return value of printf()?",options:["The total number of characters successfully printed to output stream","0","1","void"],answerIndex:0,explanation:"printf() returns the total count of characters transmitted to output (or negative value on error)."},{question:"[Module 001_001] What is the return value of scanf()?",options:["The number of input items successfully matched and assigned","0","1","The input text"],answerIndex:0,explanation:"scanf() returns the count of input items successfully matched and assigned."},{question:"[Module 001_001] What constant macro is returned by getchar()/fgetc() when end-of-file is reached?",options:["EOF (-1)","NULL","0","END"],answerIndex:0,explanation:"EOF (defined as -1 in <stdio.h>) is returned when stream end-of-file or error occurs."},{question:"[Module 001_001] Which C standard introduced single-line comments starting with '//'?",options:["C99","C89","K&R C","C17"],answerIndex:0,explanation:"Single-line comments starting with '//' were officially adopted in C99."},{question:"[Module 001_001] What happens if block comment closing tag '*/' is omitted in C?",options:["The compiler treats all subsequent code as comment text until EOF, causing syntax errors","Compiles normally","Warns only","Automatically closes at newline"],answerIndex:0,explanation:"Block comments '/* ... */' swallow all text until '*/'. Omitting '*/' causes the compiler to comment out the rest of the file."},{question:"[Module 001_001] Can block comments '/* ... */' be nested in standard C?",options:["No, the first '*/' closes the entire block comment","Yes","Only in C23","Only with GCC -O3"],answerIndex:0,explanation:"Standard C does NOT support nested block comments. The first '*/' closes the comment."},{question:"[Module 001_001] What is the purpose of the GCC '-Wall' compiler flag?",options:["Enables all recommended compiler warning messages to help catch code defects","Compiles for Windows","Waits for input","Disables optimization"],answerIndex:0,explanation:"gcc -Wall enables comprehensive compiler warning diagnostics."},{question:"[Module 001_001] What is the purpose of the GCC '-O2' compiler flag?",options:["Enables standard level-2 code optimization for performance","Disables optimization","Compiles 2 files","Outputs assembly"],answerIndex:0,explanation:"gcc -O2 enables standard performance optimizations without increasing code size excessively."},{question:"[Module 001_001] What is the purpose of the GCC '-g' compiler flag?",options:["Generates GDB debugging symbols inside the compiled binary","Compiles graphics","Enables GCC extensions","Generates documentation"],answerIndex:0,explanation:"gcc -g inserts source debugging symbols used by gdb debugger."},{question:"[Module 001_001] What is a Segmentation Fault (SIGSEGV) in program execution?",options:["A hardware/OS exception triggered when a program attempts to access a memory address it does not own or have permission to read/write","A syntax error","A loop error","A missing header"],answerIndex:0,explanation:"Segmentation Fault occurs when accessing invalid memory (e.g. dereferencing NULL or out-of-bound pointers)."},{question:"[Module 001_001] Why is C described as a 'middle-level' language?",options:["Combines high-level structured control constructs with low-level direct memory/hardware manipulation capabilities","Runs half as fast as assembly","Only runs on mid-size computers","Lacks pointers"],answerIndex:0,explanation:"C provides structured abstractions (functions, loops) alongside hardware-level access (pointers, bitwise ops)."},{question:"[Module 001_002] What is the smallest individual unit of a C program recognized by the lexer?",options:["Token","Statement","Instruction","Expression"],answerIndex:0,explanation:"A token is the smallest individual unit of a C program."},{question:"[Module 001_002] How many categories of tokens are defined in standard C?",options:["6 (Keywords, Identifiers, Constants, Strings, Special Symbols, Operators)","4","5","8"],answerIndex:0,explanation:"C tokens are classified into 6 categories: Keywords, Identifiers, Constants, Strings, Special Symbols, Operators."},{question:"[Module 001_002] How many keywords were defined in standard ANSI C89?",options:["32","24","48","60"],answerIndex:0,explanation:"ANSI C89 specified exactly 32 reserved keywords."},{question:"[Module 001_002] Which of the following is a valid identifier name in C?",options:["_userValue1","1userValue","default","user-value"],answerIndex:0,explanation:"'_userValue1' is valid. Identifiers cannot start with digits, contain hyphens, or use reserved keywords like 'default'."},{question:"[Module 001_002] What rule dictates that the lexer picks the longest sequence of characters that forms a valid token?",options:["Maximal Munch Rule","Shortest Match","Operator Priority","Lexical Binding"],answerIndex:0,explanation:"Maximal Munch specifies that the lexer constructs the longest valid token possible from input characters."},{question:"[Module 001_002] What is the size of 'char' on all ISO C compliant systems?",options:["EXACTLY 1 byte (sizeof(char) == 1)","2 bytes","4 bytes","Implementation-defined"],answerIndex:0,explanation:"ISO C defines sizeof(char) to be EXACTLY 1 byte on all systems."},{question:"[Module 001_002] What is CHAR_BIT in <limits.h>?",options:["The number of bits in a char byte (typically 8)","4","16","32"],answerIndex:0,explanation:"CHAR_BIT specifies the number of bits in a byte (8 on standard hardware)."},{question:"[Module 001_002] What is the typical size of 'int' on 32-bit and 64-bit x86 architectures?",options:["4 bytes (32 bits)","2 bytes","8 bytes","1 byte"],answerIndex:0,explanation:"On modern 32-bit and 64-bit systems, 'int' is 4 bytes (32 bits)."},{question:"[Module 001_002] What is the precision and size of an IEEE 754 'float' type?",options:["4 bytes (32 bits), ~6-7 decimal digits precision","8 bytes, 15 digits","2 bytes, 3 digits","16 bytes"],answerIndex:0,explanation:"IEEE 754 float uses 4 bytes and provides ~6-7 decimal digits precision."},{question:"[Module 001_002] What is the precision and size of an IEEE 754 'double' type?",options:["8 bytes (64 bits), ~15-17 decimal digits precision","4 bytes, 7 digits","12 bytes","16 bytes"],answerIndex:0,explanation:"IEEE 754 double uses 8 bytes and provides ~15-17 decimal digits precision."},{question:"[Module 001_002] What is the range of a 2's complement signed 8-bit integer (signed char)?",options:["-128 to +127","0 to 255","-255 to +255","-127 to +128"],answerIndex:0,explanation:"8-bit signed char ranges from -128 to +127."},{question:"[Module 001_002] What is the range of an unsigned 8-bit integer (unsigned char)?",options:["0 to 255","-128 to +127","0 to 65535","-255 to +255"],answerIndex:0,explanation:"8-bit unsigned char ranges from 0 to 255."},{question:"[Module 001_002] What happens when an unsigned integer exceeds its maximum representable value in C?",options:["Wraps around modulo 2^N (well-defined arithmetic overflow)","Undefined Behavior","Runtime crash","Capped at max"],answerIndex:0,explanation:"Unsigned integer overflow is well-defined: it wraps around modulo 2^N."},{question:"[Module 001_002] What happens when a signed integer overflows in C (e.g. INT_MAX + 1)?",options:["Triggers Undefined Behavior (UB)","Wraps to INT_MIN predictably","Crashes OS","Converts to float"],answerIndex:0,explanation:"Signed integer overflow results in Undefined Behavior (UB) in standard C."},{question:"[Module 001_002] Which header file defines integer data type limits like INT_MAX and CHAR_MIN?",options:["<limits.h>","<float.h>","<math.h>","<stddef.h>"],answerIndex:0,explanation:"<limits.h> defines integer type boundary limits."},{question:"[Module 001_002] Which header file defines exact-width integer types like int32_t and uint8_t?",options:["<stdint.h>","<stdlib.h>","<limits.h>","<stddef.h>"],answerIndex:0,explanation:"<stdint.h> provides exact-width integer typedefs."},{question:"[Module 001_002] What integer type from <stdint.h> is guaranteed to be large enough to safely hold a pointer address?",options:["intptr_t (or uintptr_t)","intmax_t","int32_t","size_t"],answerIndex:0,explanation:"intptr_t and uintptr_t are guaranteed to hold pointer addresses without loss of data."},{question:"[Module 001_002] Which data type model does 64-bit Linux use (Long & Pointer 64-bit, Int 32-bit)?",options:["LP64","LLP64","ILP32","LP32"],answerIndex:0,explanation:"64-bit Linux/UNIX uses the LP64 data model."},{question:"[Module 001_002] Which data type model does 64-bit Windows use (Long Long & Pointer 64-bit, Int & Long 32-bit)?",options:["LLP64","LP64","ILP32","LP32"],answerIndex:0,explanation:"64-bit Windows uses the LLP64 data model."},{question:"[Module 001_002] What prefix indicates an octal (base 8) integer literal in C?",options:["Leading zero '0' (e.g. 052)","0x","0b","#"],answerIndex:0,explanation:"A leading zero '0' indicates an octal integer literal."},{question:"[Module 001_002] What prefix indicates a hexadecimal (base 16) integer literal in C?",options:["0x (or 0X)","0o","0b","16#"],answerIndex:0,explanation:"'0x' or '0X' indicates a hexadecimal literal."},{question:"[Module 001_002] What prefix indicates a binary integer literal in C23 / GCC extension?",options:["0b (or 0B)","0x","0o","bin#"],answerIndex:0,explanation:"'0b' or '0B' indicates a binary literal."},{question:"[Module 001_002] What suffix forces a floating-point literal to be 'float' (e.g. 3.14f)?",options:["f or F","d","l","s"],answerIndex:0,explanation:"Suffix 'f' or 'F' specifies single-precision float."},{question:"[Module 001_002] What is the type of a character literal like 'A' in standard C?",options:["int (sizeof('A') == sizeof(int))","char (1 byte)","unsigned char","float"],answerIndex:0,explanation:"In C, character literals like 'A' are typed as 'int'."},{question:'[Module 001_002] What is sizeof("ABC") in bytes?',options:["4 bytes (includes implicit '\\0' null terminator)","3 bytes","8 bytes","2 bytes"],answerIndex:0,explanation:`"ABC" has 3 letters + 1 null terminator '\\0' = 4 bytes.`},{question:`[Module 001_002] What happens if a program modifies a character in a string literal (char *p = "hi"; p[0] = 'H';)?`,options:["Undefined Behavior (typically Segmentation Fault crash because string literals reside in read-only memory)","Updates string","Ignored","Compiler warning"],answerIndex:0,explanation:"Modifying string literals results in Undefined Behavior (crash)."},{question:"[Module 001_002] What is the difference between '#define MAX 100' and 'const int MAX = 100;'?",options:["#define is preprocessor text substitution without type checking; const is a scoped read-only variable checked by compiler","#define uses RAM","No difference","const cannot be used for numbers"],answerIndex:0,explanation:"#define is macro text replacement; const is a typed read-only variable."},{question:"[Module 001_002] Can modulus operator (%) be applied to float/double operands in C?",options:["No, % is strictly restricted to integer types (use fmod() from <math.h> for floats)","Yes","Only for floats","Only in GCC"],answerIndex:0,explanation:"% requires integer operands. Use fmod() for floating-point remainder."},{question:"[Module 001_002] What is the result of integer division -7 / 2 in C99?",options:["-3 (truncation towards zero)","-4","-3.5","Undefined"],answerIndex:0,explanation:"C99 mandates truncation towards zero for integer division."},{question:"[Module 001_002] What is the value of expression: -10 % 3 in C99?",options:["-1","1","-3","0"],answerIndex:0,explanation:"In C99, (a/b)*b + (a%b) == a. -10 % 3 evaluates to -1."},{question:"[Module 001_002] What is the difference between prefix ++x and postfix x++?",options:["++x increments x before returning value; x++ returns current value first then increments x","++x is slower","x++ is for floats","No difference"],answerIndex:0,explanation:"Prefix ++x returns updated value; postfix x++ returns old value first."},{question:"[Module 001_002] What occurs if a variable is modified multiple times without a sequence point (x = x++ + ++x)?",options:["Undefined Behavior (UB)","Evaluates 12","Compiler fixes it","Runs left to right"],answerIndex:0,explanation:"Modifying a variable multiple times without an intervening sequence point causes Undefined Behavior."},{question:"[Module 001_002] What is short-circuit evaluation in logical AND (&&)?",options:["If left operand is false (0), right operand is NOT evaluated","If left is true, right is skipped","Both evaluated parallel","Right evaluated first"],answerIndex:0,explanation:"In &&, if left operand is 0, evaluation stops immediately."},{question:"[Module 001_002] What is short-circuit evaluation in logical OR (||)?",options:["If left operand is true (non-zero), right operand is NOT evaluated","If left is false, right is skipped","Both evaluated parallel","Throws exception"],answerIndex:0,explanation:"In ||, if left operand is true, evaluation stops immediately."},{question:"[Module 001_002] What is the result of !(-5) in C?",options:["0","1","5","-5"],answerIndex:0,explanation:"Since -5 is non-zero (true), !(-5) evaluates to 0 (false)."},{question:"[Module 001_002] Which operator has the lowest precedence in all of C?",options:["Comma operator (,)","Assignment (=)","Logical OR (||)","Ternary (? :)"],answerIndex:0,explanation:"The comma operator (,) has the lowest precedence."},{question:"[Module 001_002] What is the result of bitwise AND: 5 & 3 (00000101 & 00000011)?",options:["1 (00000001)","7","6","8"],answerIndex:0,explanation:"00000101 & 00000011 = 00000001 (1)."},{question:"[Module 001_002] What is the result of bitwise OR: 5 | 3 (00000101 | 00000011)?",options:["7 (00000111)","1","6","15"],answerIndex:0,explanation:"00000101 | 00000011 = 00000111 (7)."},{question:"[Module 001_002] What is the result of bitwise XOR: 5 ^ 3 (00000101 ^ 00000011)?",options:["6 (00000110)","1","7","2"],answerIndex:0,explanation:"00000101 ^ 00000011 = 00000110 (6)."},{question:"[Module 001_002] What operation sets bit n of variable x to 1?",options:["x |= (1 << n)","x &= ~(1 << n)","x ^= (1 << n)","x >>= n"],answerIndex:0,explanation:"x |= (1 << n) sets bit n to 1."},{question:"[Module 001_002] What operation clears bit n of variable x to 0?",options:["x &= ~(1 << n)","x |= (1 << n)","x ^= (1 << n)","x &= (1 << n)"],answerIndex:0,explanation:"x &= ~(1 << n) clears bit n to 0."},{question:"[Module 001_002] What operation toggles (flips) bit n of variable x?",options:["x ^= (1 << n)","x |= (1 << n)","x &= ~(1 << n)","x = ~x"],answerIndex:0,explanation:"x ^= (1 << n) flips bit n."},{question:"[Module 001_002] What does expression x & (x - 1) do?",options:["Clears the lowest set bit (rightmost 1-bit) of x","Sets lowest bit","Doubles x","Inverts x"],answerIndex:0,explanation:"x & (x - 1) clears the rightmost set bit of x."},{question:"[Module 001_002] How do you check if positive integer x is a power of 2?",options:["(x > 0) && ((x & (x - 1)) == 0)","(x & 2) == 0","(x | (x - 1)) == 0","(x ^ 2) == 0"],answerIndex:0,explanation:"If x > 0 and x & (x - 1) == 0, x is a power of 2."},{question:"[Module 001_002] What is the nature of the sizeof operator in C?",options:["Compile-time unary operator (operand inside sizeof is NOT evaluated at runtime)","Runtime function","Preprocessor macro","Hardware flag"],answerIndex:0,explanation:"sizeof is a compile-time operator; expressions inside sizeof are not executed."},{question:"[Module 001_002] Given int i = 5; sizeof(i++); what is the value of i after this line?",options:["5 (i++ inside sizeof is not executed at runtime)","6","0","Undefined"],answerIndex:0,explanation:"sizeof operands are unevaluated contexts; i remains 5."},{question:"[Module 001_002] What type does sizeof operator return?",options:["size_t (unsigned integer type defined in <stddef.h>)","int","long","unsigned int"],answerIndex:0,explanation:"sizeof returns size_t."},{question:"[Module 001_002] What is Integer Promotion in C?",options:["Types smaller than int (char, short) are automatically converted to 'int' before arithmetic/bitwise operations","Converting int to float","Global variables","Signed to unsigned"],answerIndex:0,explanation:"Types smaller than int are promoted to 'int' before evaluation."},{question:"[Module 001_002] What is the outcome of comparison (-1 > 1U) on 32-bit int system?",options:["Evaluates to 1 (true) because signed -1 is converted to unsigned int (UINT_MAX, 4294967295), which is > 1!","Evaluates 0 (false)","Compiler error","Evaluates -1"],answerIndex:0,explanation:"Usual arithmetic conversions promote -1 to unsigned int (4294967295 > 1 is TRUE!)."},{question:"[Module 001_002] What is the result of expression: (float) 7 / 2?",options:["3.5f","3.0f","3f","4.0f"],answerIndex:0,explanation:"(float) 7 gives 7.0f; 7.0f / 2 triggers float division giving 3.5f."},{question:"[Module 001_003] How does an 'if' statement evaluate its condition expression in C?",options:["Any non-zero value is treated as true (1); zero (0) is treated as false","Only 1 is true","Only positive integers","Strings only"],answerIndex:0,explanation:"Any non-zero value is true; 0 is false."},{question:'[Module 001_003] What is the output of: int x = 0; if (x = 5) printf("YES"); else printf("NO");?',options:["YES","NO","Compiler error","Nothing"],answerIndex:0,explanation:"(x = 5) assigns 5 and evaluates to 5 (true). 'YES' is printed."},{question:'[Module 001_003] What is the output of: int x = 5; if (x == 10); printf("HELLO");?',options:["HELLO is printed unconditionally","Nothing","Compiler error","HELLO printed if x==10"],answerIndex:0,explanation:`Semicolon ';' forms a null statement body. printf("HELLO") executes unconditionally.`},{question:"[Module 001_003] To which 'if' statement does an 'else' clause attach in nested structures (Dangling Else)?",options:["To the nearest preceding unclosed 'if' statement in the same block scope","First if","Matching indentation","Compiler error"],answerIndex:0,explanation:"'else' pairs with nearest preceding unclosed 'if' in the same scope."},{question:"[Module 001_003] What types are permitted as controlling expressions in a C 'switch' statement?",options:["Integer types only (int, char, enum, short, long)","Floats","Strings","Any data type"],answerIndex:0,explanation:"switch expressions must evaluate to integer types."},{question:"[Module 001_003] What requirement applies to case label values in a switch statement?",options:["Must be compile-time integer constant expressions","Can be variables","Can be floats","Can be strings"],answerIndex:0,explanation:"Case labels must be compile-time integer constant expressions."},{question:"[Module 001_003] What is 'fall-through' behavior in switch cases?",options:["Execution continues into subsequent case blocks unless interrupted by break or return","Switch crashes","Variables fall out of scope","Default runs first"],answerIndex:0,explanation:"Control falls through into subsequent cases unless break/return is hit."},{question:"[Module 001_003] How do compilers optimize dense switch statements with contiguous integer cases?",options:["By generating a hardware Jump Table (branch table) for O(1) constant-time dispatch","Converting to loop","Ignoring break","Slow scan"],answerIndex:0,explanation:"Dense switches are optimized into Jump Tables for O(1) jump."},{question:"[Module 001_003] What is an entry-controlled (pre-test) loop construct in C?",options:["A loop where condition is tested BEFORE executing loop body (while, for)","do-while loop","Exit loop","Infinite loop"],answerIndex:0,explanation:"Entry-controlled loops (while, for) test conditions before running loop body."},{question:"[Module 001_003] What is an exit-controlled (post-test) loop construct in C?",options:["A loop where condition is tested AFTER executing loop body (do-while)","for loop","while loop","Entry loop"],answerIndex:0,explanation:"Exit-controlled loop (do-while) tests condition after running body."},{question:"[Module 001_003] How many times is a 'do-while' loop body guaranteed to execute?",options:["At least 1 time","0 times","2 times","10 times"],answerIndex:0,explanation:"do-while executes at least once because test is at the end."},{question:"[Module 001_003] What happens if all expressions are omitted in a for loop: for (;;) { ... }?",options:["Creates an intentional INFINITE LOOP","Compiler error","Executes 0 times","Executes 1 time"],answerIndex:0,explanation:"for (;;) omits test condition, defaulting to true (infinite loop)."},{question:"[Module 001_003] What is the scope of a variable declared inside a C99 for loop header: for (int i = 0; ...)?",options:["Block scope restricted exclusively to the for loop statement and body","Global scope","Function scope","File scope"],answerIndex:0,explanation:"Variable 'i' is scoped strictly to the for loop."},{question:'[Module 001_003] What is the output of: int i = 5; while (i > 0); { printf("%d", i); i--; }?',options:["Infinite loop (stuck at empty statement while (i > 0);)","54321","5","Compiler error"],answerIndex:0,explanation:"Semicolon ';' forms null body; i remains 5, trapping execution in an infinite null loop."},{question:"[Module 001_003] What statement syntactically terminates a do-while loop in C?",options:["while (condition); (with mandatory trailing semicolon)","while (condition)","end do;","until;"],answerIndex:0,explanation:"do-while strictly requires trailing semicolon after condition."},{question:"[Module 001_003] What is the effect of executing 'break' inside a loop?",options:["Immediately terminates innermost enclosing loop and transfers control to following statement","Skips iteration","Exits program","Restarts loop"],answerIndex:0,explanation:"break terminates the innermost loop immediately."},{question:"[Module 001_003] What is the effect of executing 'continue' inside a loop?",options:["Skips remaining statements in current iteration and jumps directly to loop condition/update check","Terminates loop","Exits main","Restarts program"],answerIndex:0,explanation:"continue skips to the next iteration evaluation."},{question:"[Module 001_003] In a 'for' loop, where does execution jump when 'continue' is encountered?",options:["Directly to loop increment/update expression (expr3)","Initialization","After loop","Top of main"],answerIndex:0,explanation:"In for loop, continue jumps to increment/update expression (expr3)."},{question:"[Module 001_003] If 'break' is executed inside an INNER nested loop, which loop does it terminate?",options:["Only the innermost loop containing the break statement","All loops","Outermost loop","Function"],answerIndex:0,explanation:"break terminates ONLY the single innermost loop."},{question:"[Module 001_003] What is the goto statement in C used for?",options:["Unconditional transfer of control to a named statement label within the SAME function","Cross file jump","Break functions","System calls"],answerIndex:0,explanation:"goto jumps unconditionally to a label within the same function."},{question:"[Module 001_003] Can 'goto' jump to a label defined inside a completely different function?",options:["No, goto targets are strictly scoped to labels within the SAME function","Yes","Only global functions","Only in C23"],answerIndex:0,explanation:"goto cannot jump across functions in C."},{question:"[Module 001_003] What is a legitimate use case for 'goto' in Linux kernel programming?",options:["Cleanup and error recovery routing to release resources before function exit","Replacing for loops","Nested loops","Recursion"],answerIndex:0,explanation:"goto is standard in systems code for centralized error cleanup."},{question:"[Module 001_003] How do you break out of multiple nested loops at once in standard C?",options:["Use 'goto' to jump to a label placed outside the outermost loop","break 2;","continue all;","return loop;"],answerIndex:0,explanation:"Using goto is the standard idiomatic way to break out of multi-level nested loops."},{question:"[Module 001_003] How many total iterations occur in a nested loop where outer loop runs N times and inner loop runs M times?",options:["N * M","N + M","N^M","M^N"],answerIndex:0,explanation:"Total iterations = N * M."},{question:"[Module 001_003] What coordinate mapping convention is standard for 2D matrix pattern printing?",options:["Outer loop controls ROWS (r), Inner loop controls COLUMNS (c)","Outer cols, Inner rows","Both rows","Outer color"],answerIndex:0,explanation:"Outer loop controls rows; inner loop controls columns."},{question:'[Module 001_003] What pattern is printed by: for (r=1..4) { for (c=1..r) print "*"; print "\\n"; }?',options:["Left-aligned right-angled triangle of stars","Square","Inverted triangle","Pyramid"],answerIndex:0,explanation:"Row 1 has 1 star, Row 2 has 2... forms right-angled triangle."},{question:"[Module 001_003] How many leading spaces are needed on row r (1 to N) for a centered star pyramid?",options:["N - r spaces","r - 1 spaces","r spaces","N + r spaces"],answerIndex:0,explanation:"Centered pyramid requires (N - r) leading spaces on row r."},{question:"[Module 001_003] How many stars are on row r (1 to N) for a centered isosceles star pyramid?",options:["2 * r - 1 stars (odd series: 1, 3, 5, 7, 9)","r stars","2 * r stars","r + 2 stars"],answerIndex:0,explanation:"Odd series (2 * r - 1) stars on row r."},{question:"[Module 001_003] What is Floyd's Triangle?",options:["Right-angled triangle filled with consecutive natural numbers (1 / 2 3 / 4 5 6 / 7 8 9 10)","Prime triangle","Pascal triangle","Zero matrix"],answerIndex:0,explanation:"Floyd's Triangle contains consecutive natural numbers."},{question:"[Module 001_003] What condition identifies elements on the main (primary) diagonal of an N x N matrix (0-indexed)?",options:["(r == c)","(r + c == N - 1)","r == 0","c == 0"],answerIndex:0,explanation:"(r == c) identifies primary diagonal elements."},{question:"[Module 001_003] What condition identifies elements on the secondary (anti) diagonal of an N x N matrix?",options:["(r + c == N - 1)","(r == c)","r == N","c == N"],answerIndex:0,explanation:"(r + c == N - 1) identifies anti-diagonal elements."},{question:"[Module 001_003] What condition identifies boundary (border) cells of an N x M matrix (0-indexed)?",options:["(r == 0 || r == N - 1 || c == 0 || c == M - 1)","(r == c)","(r + c == 0)","(r == N)"],answerIndex:0,explanation:"Boundary cells lie on row 0, last row N-1, col 0, or last col M-1."},{question:"[Module 001_003] What is Pascal's Triangle?",options:["Triangular array of binomial coefficients C(n, k) where each entry is sum of two numbers directly above it","Random numbers","Floyd triangle","Powers of 2"],answerIndex:0,explanation:"Pascal's Triangle represents binomial coefficients."},{question:"[Module 001_003] What formula computes entry at row n, col k (0-indexed) in Pascal's Triangle?",options:["n! / (k! * (n - k)!) (Combination formula C(n, k))","n^k","n * k","n + k"],answerIndex:0,explanation:"Binomial formula C(n, k) = n! / (k! * (n - k)!)."},{question:"[Module 001_003] What is a Prime Number?",options:["Integer > 1 with no positive divisors other than 1 and itself","Odd integer","Negative integer","Divisible by 2"],answerIndex:0,explanation:"A prime is an integer > 1 divisible only by 1 and itself."},{question:"[Module 001_003] What is the optimal upper limit for trial division prime checking of N?",options:["sqrt(N) (square root of N)","N / 2","N - 1","N"],answerIndex:0,explanation:"Testing factors up to sqrt(N) is sufficient for primality test."},{question:"[Module 001_003] What is an Armstrong Number for a 3-digit integer?",options:["Number equal to sum of cubes of its digits (e.g. 153 = 1^3 + 5^3 + 3^3)","Sum of digits","Product of digits","Prime"],answerIndex:0,explanation:"153 = 1^3 + 5^3 + 3^3 = 153 (Armstrong Number)."},{question:"[Module 001_003] How do you extract the last digit of integer N in C?",options:["N % 10","N / 10","N - 10","N * 10"],answerIndex:0,explanation:"N % 10 extracts the rightmost units digit."},{question:"[Module 001_003] How do you remove the last digit of integer N in C?",options:["N = N / 10","N = N % 10","N = N - 10","N = N * 10"],answerIndex:0,explanation:"Integer division N / 10 truncates the rightmost digit."},{question:"[Module 001_003] What is a Palindrome Number?",options:["Number identical when digits are reversed (e.g. 121, 1331)","Prime","Divisible by 10","Even"],answerIndex:0,explanation:"A palindrome reads the same forwards and backwards."},{question:"[Module 001_003] What is the Fibonacci sequence definition?",options:["F(0)=0, F(1)=1, and F(n) = F(n-1) + F(n-2) for n >= 2 (0, 1, 1, 2, 3, 5, 8...)","Primes","Squares","Powers of 2"],answerIndex:0,explanation:"Fibonacci sequence sums the previous two terms."},{question:"[Module 001_003] What is a Perfect Number?",options:["Positive integer equal to sum of its proper positive divisors (excluding itself, e.g. 6 = 1 + 2 + 3)","Square number","Prime","Power of 10"],answerIndex:0,explanation:"6 is a perfect number because 1 + 2 + 3 = 6."},{question:"[Module 001_003] What algorithm computes GCD(a, b) efficiently using repeated modulus?",options:["Euclidean Algorithm","Sieve of Eratosthenes","Binary search","Bubble sort"],answerIndex:0,explanation:"Euclidean Algorithm calculates GCD via repeated modulus."},{question:"[Module 001_003] What is the relation between GCD(a, b) and LCM(a, b)?",options:["a * b = GCD(a, b) * LCM(a, b)","LCM = a + b","GCD = LCM","LCM = a * b * GCD"],answerIndex:0,explanation:"Product of two numbers equals product of their GCD and LCM."},{question:"[Module 001_003] What is a Strong Number (Krishnamurthy Number)?",options:["Number equal to sum of factorials of its digits (e.g. 145 = 1! + 4! + 5!)","Divisible by 10","Prime","Armstrong"],answerIndex:0,explanation:"145 = 1! + 4! + 5! = 1 + 24 + 120 = 145 (Strong Number)."},{question:"[Module 001_003] What is an Automorphic Number?",options:["Number whose square ends in the same digits as the number itself (e.g. 25^2 = 625)","Cube equal","Prime","Self divisible"],answerIndex:0,explanation:"25^2 = 625 (ends in 25, automorphic)."},{question:"[Module 001_003] What is a Harshad Number?",options:["Integer divisible by the sum of its digits (e.g. 18 -> 1+8=9; 18 % 9 == 0)","No factors","Prime","Negative"],answerIndex:0,explanation:"18 is divisible by (1 + 8 = 9) -> Harshad Number."},{question:"[Module 001_003] What is the sum of first N natural numbers formula: 1 + 2 + ... + N?",options:["N * (N + 1) / 2","N * N","N * (N - 1) / 2","2 * N"],answerIndex:0,explanation:"Sum of first N natural numbers = N * (N + 1) / 2."},{question:'[Module 001_003] What is the output of: int i=0; while(i<3) { switch(i) { case 0: i+=1; break; case 1: i+=2; break; } printf("%d ", i); }?',options:["1 3 ","1 2 3 ","0 1 2 ","Infinite loop"],answerIndex:0,explanation:"Iter 1: i=0 matches case 0 -> i=1, prints 1. Iter 2: i=1 matches case 1 -> i=3, prints 3. Exit. Output: '1 3 '."},{question:"[Module 001_003] In a switch embedded in a loop, what does 'break' inside a case exit from?",options:["It exits the switch statement ONLY (surrounding loop continues)","Exits loop","Exits main","Exits both"],answerIndex:0,explanation:"break inside a switch exits ONLY the switch block."},{question:"[Module 001_004] What is a function prototype (declaration) in C?",options:["Statement informing compiler about function signature (return type, name, parameter types) before usage","Implementation body","Macro replacement","Global variable"],answerIndex:0,explanation:"A prototype declares function signature to compiler before usage."},{question:"[Module 001_004] Where are function prototypes typically placed?",options:["At the top of C source file or inside header file (.h) before main()","Inside return","After main","Inside loop"],answerIndex:0,explanation:"Prototypes are placed before function calls at file top or in headers."},{question:"[Module 001_004] What does 'int getValue(void);' specify?",options:["Function strictly accepts ZERO arguments","Accepts variable arguments","Takes void pointer","Returns void"],answerIndex:0,explanation:"(void) in parameter list specifies zero arguments."},{question:"[Module 001_004] Which keyword suggests expanding function code directly at call site to eliminate call overhead?",options:["inline","static","extern","register"],answerIndex:0,explanation:"'inline' requests compiler inlining at call site."},{question:"[Module 001_004] What is modular programming in C?",options:["Decomposing a large program into independent, reusable functions across header (.h) and source (.c) files","Writing everything in main()","Hardware threads","No loops"],answerIndex:0,explanation:"Modular design breaks code into reusable functions and files."},{question:"[Module 001_004] What header guard mechanism prevents duplicate inclusion redefinition errors?",options:["#ifndef HEADER_H \\n #define HEADER_H \\n ... \\n #endif","#includeonce","#import","#pragma loop"],answerIndex:0,explanation:"Header guards prevent duplicate header inclusion errors."},{question:"[Module 001_004] What single-line preprocessor directive acts as a modern header guard?",options:["#pragma once","#guard","#define once","#once"],answerIndex:0,explanation:"#pragma once prevents multiple header inclusion."},{question:"[Module 001_004] Does standard C support function overloading (multiple functions with same name)?",options:["No, C does NOT support function overloading","Yes","Only in C99","Only for floats"],answerIndex:0,explanation:"C does not support function overloading."},{question:"[Module 001_004] What default parameter passing mechanism does C use for scalar variables?",options:["Call by Value","Call by Reference","Call by Name","Call by Result"],answerIndex:0,explanation:"C strictly uses Call by Value by default."},{question:"[Module 001_004] How is Call by Reference simulated in C?",options:["By passing variable memory addresses (pointers) as arguments to pointer parameters","ref keyword","Global variables","Return two values"],answerIndex:0,explanation:"Call by Reference is simulated by passing pointer addresses (&var)."},{question:"[Module 001_004] When an array is passed to a function (void process(int arr[])), what actually happens?",options:["The array automatically DECAYS into a pointer to its first element (&arr[0])","Array is copied","Size is passed","Struct passed"],answerIndex:0,explanation:"Arrays decay to pointers when passed to functions."},{question:"[Module 001_004] Are modifications to array elements inside a function reflected in caller's array?",options:["Yes, because function operates directly on caller's memory via the decayed pointer","No","Only static arrays","Only 1D"],answerIndex:0,explanation:"Array parameter pointer mutations modify caller array directly."},{question:"[Module 001_004] What happens inside a function when sizeof(arr) is called on an array parameter 'int arr[]'?",options:["sizeof(arr) returns sizeof(int*) (pointer size, 4 or 8 bytes), NOT full array size!","Returns array size","Returns element count","Compiler error"],answerIndex:0,explanation:"Inside function, arr is a pointer; sizeof(arr) returns pointer size."},{question:"[Module 001_004] Can a function return a pointer to its local automatic stack variable (int* get() { int x=5; return &x; })?",options:["NO! Returns Dangling Pointer causing Undefined Behavior because local stack frame is destroyed on return!","Yes","Yes valid","Only C99"],answerIndex:0,explanation:"Returning &x of a local automatic variable creates a dangerous dangling pointer."},{question:"[Module 001_004] How can a function safely return a memory pointer allocated inside it?",options:["Allocate memory on HEAP using malloc(), or return pointer to static variable","Return &local","Use auto","Return &param"],answerIndex:0,explanation:"Heap memory (malloc) or static memory persists after function returns."},{question:"[Module 001_004] Which header file provides macros for variadic function handling (va_list, va_start, va_arg, va_end)?",options:["<stdarg.h>","<stdlib.h>","<stdio.h>","<stddef.h>"],answerIndex:0,explanation:"<stdarg.h> provides variadic argument macros."},{question:"[Module 001_004] In variadic functions, what default argument promotion applies to 'float' parameters passed to '...'?",options:["float is automatically promoted to 'double' (va_arg must specify double)","float remains float","float to int","float error"],answerIndex:0,explanation:"Variadic calls promote float to double."},{question:"[Module 001_004] What is Variable Scope in C?",options:["Region of source code text where variable identifier is visible and accessible","RAM address","Time duration","Byte size"],answerIndex:0,explanation:"Scope defines code visibility region."},{question:"[Module 001_004] What is Variable Lifetime (Storage Duration)?",options:["Period of program execution time during which variable exists in RAM memory","Lines of text","Data type","Variable name"],answerIndex:0,explanation:"Lifetime defines memory temporal duration."},{question:"[Module 001_004] What is default initial value of uninitialized local automatic variable?",options:["Indeterminate garbage value","0","NULL","1"],answerIndex:0,explanation:"Local automatic variables contain garbage values."},{question:"[Module 001_004] What is default initial value of uninitialized global or static variable?",options:["Implicitly zero-initialized (0 / NULL)","Garbage value","1","Undefined"],answerIndex:0,explanation:"Global and static variables are zero-initialized at program startup."},{question:"[Module 001_004] What is Linkage in C?",options:["Property governing whether multiple declarations of an identifier refer to the same object across translation units","Database link","HTML link","Loop compile"],answerIndex:0,explanation:"Linkage determines cross-scope/file symbol resolution."},{question:"[Module 001_004] What linkage applies to global variables declared WITHOUT 'static' outside functions?",options:["External Linkage (accessible across source files using 'extern')","Internal Linkage","No Linkage","Block Linkage"],answerIndex:0,explanation:"Non-static global variables have External Linkage."},{question:"[Module 001_004] What linkage applies to global variables declared WITH 'static' outside functions?",options:["Internal Linkage (restricted exclusively to current source file)","External Linkage","No Linkage","Universal Linkage"],answerIndex:0,explanation:"File-scope static variables have Internal Linkage."},{question:"[Module 001_004] How can file A access global variable 'int count;' defined in file B?",options:["Declare 'extern int count;' in file A","Re-define int count in A","Import file B","static int count;"],answerIndex:0,explanation:"'extern int count;' imports external symbol declaration."},{question:"[Module 001_004] What does 'auto' storage class specify for local variables in C?",options:["Automatic storage duration (stack allocation); default for local block variables","Type inference","Heap allocation","Global variable"],answerIndex:0,explanation:"auto specifies stack allocation (default for local variables)."},{question:"[Module 001_004] What request does 'register' storage class specifier make?",options:["Requests storing variable in fast CPU register instead of RAM stack","Forces RAM","Allocates heap","Static memory"],answerIndex:0,explanation:"register requests CPU register allocation for fast access."},{question:"[Module 001_004] Can address-of operator '&' be applied to a 'register' variable in C?",options:["NO! Applying '&' to a 'register' variable causes a COMPILER ERROR!","Yes","Returns NULL","Only C++"],answerIndex:0,explanation:"Applying & to register variable causes compile error."},{question:"[Module 001_004] What is the effect of applying 'static' to a LOCAL variable inside a function?",options:["Storage duration becomes STATIC: value persists across multiple function calls","Makes global","Makes read-only","Deletes on return"],answerIndex:0,explanation:"Local static variables retain their values across function invocations."},{question:"[Module 001_004] When is a local static variable initialized?",options:["Exactly ONCE before program execution starts (at startup / compile time)","On every call","When main returns","On stack overflow"],answerIndex:0,explanation:"Local static variables are initialized once at startup."},{question:"[Module 001_004] Where are local automatic variables allocated in process memory?",options:["On Call Stack (Stack Frame)","Data segment","BSS segment","Heap"],answerIndex:0,explanation:"Automatic variables are allocated on call stack frame."},{question:"[Module 001_004] Where are global and static variables allocated in process memory?",options:["In Data Segment (initialized) or BSS Segment (uninitialized zero-fill)","Call stack","Heap","Text segment"],answerIndex:0,explanation:"Global/static variables reside in Data and BSS segments."},{question:"[Module 001_004] What storage class specifier was introduced in C11 for thread-specific variable isolation?",options:["_Thread_local (or thread_local in <threads.h>)","static_thread","extern_thread","auto_thread"],answerIndex:0,explanation:"C11 introduced _Thread_local for thread-isolated variables."},{question:"[Module 001_004] Can multiple storage class specifiers be combined on one declaration (static extern int x)?",options:["No! Combining multiple storage class specifiers causes a COMPILER ERROR","Yes","Only in main","Only in C23"],answerIndex:0,explanation:"Combining storage class specifiers causes a compile-time error."},{question:"[Module 001_004] What are the two essential components required in every recursive function?",options:["Base Case (termination condition) and Recursive Step (reducing problem size)","Loop & break","Pointer & Struct","Init & Free"],answerIndex:0,explanation:"Recursion requires Base Case and Recursive Step."},{question:"[Module 001_004] What happens if a recursive function lacks a base case?",options:["Unbounded recursion leading to Stack Overflow runtime crash","Infinite output","Compiles to loop","Returns 0"],answerIndex:0,explanation:"Lacking base case causes Stack Overflow crash."},{question:"[Module 001_004] What is a Stack Frame (Activation Record)?",options:["Region of stack memory allocated for a function call, storing parameters, local variables, and return address","Heap block","CPU register","Disk file"],answerIndex:0,explanation:"Stack Frame stores function parameters, local variables, and return address."},{question:"[Module 001_004] What is Tail Recursion?",options:["Special recursion where recursive call is VERY LAST operation executed in function with no pending work","Recursion at start","Recursion in loop","Mutual recursion"],answerIndex:0,explanation:"Tail recursion has recursive call as final operation."},{question:"[Module 001_004] Why is Tail Recursion significant for compilers (Tail Call Optimization - TCO)?",options:["Compilers optimize tail-recursive functions into iterative loops, reusing current stack frame to achieve O(1) space!","Makes multithreaded","Uses heap","Eliminates base case"],answerIndex:0,explanation:"TCO reuses stack frames to prevent stack overflow."},{question:"[Module 001_004] What is the mathematical output of fib(5) for naive recursive Fibonacci (0,1,1,2,3,5...)?",options:["5","8","3","13"],answerIndex:0,explanation:"fib(5) = 5."},{question:"[Module 001_004] What is time complexity of naive double-recursive Fibonacci fib(n) = fib(n-1) + fib(n-2)?",options:["O(2^N) Exponential time complexity","O(N)","O(N log N)","O(1)"],answerIndex:0,explanation:"Naive recursive Fibonacci has exponential O(2^N) time complexity."},{question:"[Module 001_004] What technique caches recursive subproblem results to avoid redundant calculations?",options:["Memoization (Dynamic Programming)","Stack overflow","Tail call","Heap allocation"],answerIndex:0,explanation:"Memoization caches subproblem results to optimize recursion."},{question:"[Module 001_004] What is Function Pointer in C?",options:["Variable storing memory address of executable function code in text segment","Pointer returned by function","Void pointer","Heap pointer"],answerIndex:0,explanation:"Function pointer holds executable code address in text segment."},{question:"[Module 001_004] What is correct syntax to declare function pointer 'fp' taking two ints and returning int?",options:["int (*fp)(int, int);","int *fp(int, int);","int fp*(int, int);","(int*) fp(int, int);"],answerIndex:0,explanation:"int (*fp)(int, int); declares a function pointer."},{question:"[Module 001_004] How do you invoke a function using function pointer 'fp' with arguments 5 and 3?",options:["fp(5, 3); (or (*fp)(5, 3);)","*fp(5, 3);","fp->(5, 3);","call(fp, 5, 3);"],answerIndex:0,explanation:"fp(5, 3); or (*fp)(5, 3); invokes the target function pointer."},{question:"[Module 001_004] What is Callback Function pattern in C?",options:["Passing function pointer as argument to another function so it can execute callback dynamically","Recursive function","Return statement","Main function"],answerIndex:0,explanation:"Callback passes function pointer into API for dynamic execution."},{question:"[Module 001_004] Which standard library function uses callback function pointer for sorting?",options:["qsort()","bsearch()","both qsort() and bsearch()","malloc()"],answerIndex:2,explanation:"qsort() and bsearch() use custom comparison callback function pointers."},{question:"[Module 001_004] What is Function Dispatch Table?",options:["Array of function pointers used to select and execute functions dynamically based on index","Switch table","Stack frame","Symbol table"],answerIndex:0,explanation:"Array of function pointers acts as a dispatch table for state machines."},{question:"[Module 001_004] What is difference between 'int *f()' and 'int (*f)()'?",options:["int *f() is function returning int*; int (*f)() is function pointer returning int","Identical","f() is private","No difference"],answerIndex:0,explanation:"int *f() returns int pointer; int (*f)() is a function pointer."},{question:"[Module 001_004] What size does a function pointer occupy on 64-bit architecture?",options:["8 bytes (64 bits, same as address pointers)","4 bytes","16 bytes","Varies"],answerIndex:0,explanation:"Function pointers occupy 8 bytes on 64-bit platforms."}];function Xe(){return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pt-4 pb-16",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-8 rounded-2xl border border-blue-800/40 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-full",children:"C Programming • Segment 1 • Self Test 1"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Comprehensive Foundation Assessment"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full",children:"200 MCQs (50 per Module 001-004)"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Self Test 1: Segment 1 Comprehensive C Fundamentals Review"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"Evaluate your overall mastery over Segment 1 of the C Language curriculum with this comprehensive 200-question test. Includes 50 questions from each of the four core foundation modules:"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-300 pt-2",children:[e.jsxs("li",{className:"flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-blue-400"}),e.jsx("strong",{children:"Module 001_001 (50 MCQs):"})," GCC Compiler Pipeline & Console I/O"]}),e.jsxs("li",{className:"flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("strong",{children:"Module 001_002 (50 MCQs):"})," Tokens, Data Types, Modifiers & Bitwise Mechanics"]}),e.jsxs("li",{className:"flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-purple-400"}),e.jsx("strong",{children:"Module 001_003 (50 MCQs):"})," Control Flow, Branching, Loops & Pattern Geometry"]}),e.jsxs("li",{className:"flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400"}),e.jsx("strong",{children:"Module 001_004 (50 MCQs):"})," Functions, Scope, Storage Classes & Recursion"]})]})]}),e.jsx("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden",children:e.jsx(Ae,{title:"Self Test 1: Segment 1 Comprehensive C Fundamentals Review",questions:Ye,testId:"c_language_001_005_selftest1_200",questionLimit:200,passPercent:75,certificateHeader:"Coder & AccoTax Barrackpore",certificateSubtitle:"Systems Programming & C Language Mastery Certificate",certificateTitle:"Certificate of Distinction in Segment 1 C Fundamentals",leaderboardTitle:"C Programming Segment 1 Leaderboard"})}),e.jsx(Ee,{note:"Congratulations on completing Self Test 1 for Segment 1! This 200-question exam tests your overall proficiency across C compiler architecture, data types, operators, branching/looping algorithms, and modular function memory mechanics. A score of 75% or higher confirms a solid foundation for advancing to Segment 2 (Arrays, Strings, Pointers, and Memory Allocation)."})]})}const rt=Object.freeze(Object.defineProperty({__proto__:null,default:Xe},Symbol.toStringTag,{value:"Module"})),Ve=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define MAX_PIN_ATTEMPTS 3\r
#define DEFAULT_PIN 1234\r
\r
static double accountBalance = 5000.00;\r
static int failedAttempts = 0;\r
static bool isAccountLocked = false;\r
\r
bool verifyPin(int enteredPin) {\r
    if (isAccountLocked) {\r
        printf("\\n[ERROR] Account is LOCKED due to security violations!\\n");\r
        return false;\r
    }\r
    if (enteredPin == DEFAULT_PIN) {\r
        failedAttempts = 0;\r
        return true;\r
    } else {\r
        failedAttempts++;\r
        printf("\\n[ALERT] Incorrect PIN! Attempt %d of %d.\\n", failedAttempts, MAX_PIN_ATTEMPTS);\r
        if (failedAttempts >= MAX_PIN_ATTEMPTS) {\r
            isAccountLocked = true;\r
            printf("[SECURITY ALERT] Maximum invalid PIN attempts exceeded! Account is now LOCKED.\\n");\r
        }\r
        return false;\r
    }\r
}\r
\r
void checkBalance(void) {\r
    printf("\\n>>> CURRENT ACCOUNT BALANCE: INR %.2f\\n", accountBalance);\r
}\r
\r
void depositMoney(double amount) {\r
    if (amount <= 0) {\r
        printf("\\n[ERROR] Invalid deposit amount!\\n");\r
        return;\r
    }\r
    accountBalance += amount;\r
    printf("\\n[SUCCESS] Deposited INR %.2f. New Balance: INR %.2f\\n", amount, accountBalance);\r
}\r
\r
void withdrawMoney(double amount) {\r
    if (amount <= 0) {\r
        printf("\\n[ERROR] Invalid withdrawal amount!\\n");\r
        return;\r
    }\r
    if (amount > accountBalance) {\r
        printf("\\n[ERROR] Insufficient funds! Available: INR %.2f\\n", accountBalance);\r
        return;\r
    }\r
    accountBalance -= amount;\r
    printf("\\n[SUCCESS] Withdrew INR %.2f. Remaining Balance: INR %.2f\\n", amount, accountBalance);\r
}\r
\r
int main(void) {\r
    int pin, choice;\r
    double amount;\r
\r
    printf("=====================================================\\n");\r
    printf("   CODER & ACCOTAX ATM BANKING SYSTEM - BARRACKPORE   \\n");\r
    printf("=====================================================\\n");\r
\r
    printf("Enter 4-Digit Security PIN: ");\r
    if (scanf("%d", &pin) != 1 || !verifyPin(pin)) {\r
        return 1;\r
    }\r
\r
    do {\r
        printf("\\n--- ATM MAIN MENU ---\\n");\r
        printf("1. Check Account Balance\\n");\r
        printf("2. Deposit Funds\\n");\r
        printf("3. Withdraw Funds\\n");\r
        printf("4. Exit ATM Terminal\\n");\r
        printf("Enter Selection (1-4): ");\r
        scanf("%d", &choice);\r
\r
        switch (choice) {\r
            case 1:\r
                checkBalance();\r
                break;\r
            case 2:\r
                printf("Enter Deposit Amount (INR): ");\r
                scanf("%lf", &amount);\r
                depositMoney(amount);\r
                break;\r
            case 3:\r
                printf("Enter Withdrawal Amount (INR): ");\r
                scanf("%lf", &amount);\r
                withdrawMoney(amount);\r
                break;\r
            case 4:\r
                printf("\\nThank you for using Coder & AccoTax ATM. Have a great day!\\n");\r
                break;\r
            default:\r
                printf("\\n[ERROR] Invalid selection! Choose between 1 and 4.\\n");\r
        }\r
    } while (choice != 4);\r
\r
    return 0;\r
}\r
`,$e=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define TARIFF_SLAB1_RATE 4.50\r
#define TARIFF_SLAB2_RATE 6.00\r
#define TARIFF_SLAB3_RATE 7.50\r
#define TARIFF_SLAB4_RATE 9.00\r
\r
#define FIXED_CHARGE 150.00\r
#define GST_RATE 0.18\r
\r
typedef struct {\r
    int consumerNumber;\r
    char name[50];\r
    double previousReading;\r
    double currentReading;\r
    double unitsConsumed;\r
    double energyCharge;\r
    double fixedCharge;\r
    double subtotal;\r
    double gstAmount;\r
    double totalBillAmount;\r
} ElectricityBill;\r
\r
double calculateEnergyCharges(double units) {\r
    double charges = 0.0;\r
    if (units <= 100) {\r
        charges = units * TARIFF_SLAB1_RATE;\r
    } else if (units <= 200) {\r
        charges = (100 * TARIFF_SLAB1_RATE) + ((units - 100) * TARIFF_SLAB2_RATE);\r
    } else if (units <= 400) {\r
        charges = (100 * TARIFF_SLAB1_RATE) + (100 * TARIFF_SLAB2_RATE) + ((units - 200) * TARIFF_SLAB3_RATE);\r
    } else {\r
        charges = (100 * TARIFF_SLAB1_RATE) + (100 * TARIFF_SLAB2_RATE) + (200 * TARIFF_SLAB3_RATE) + ((units - 400) * TARIFF_SLAB4_RATE);\r
    }\r
    return charges;\r
}\r
\r
void generateBill(ElectricityBill *bill) {\r
    static int invoiceCounter = 5001;\r
    \r
    bill->unitsConsumed = bill->currentReading - bill->previousReading;\r
    bill->energyCharge = calculateEnergyCharges(bill->unitsConsumed);\r
    bill->fixedCharge = FIXED_CHARGE;\r
    bill->subtotal = bill->energyCharge + bill->fixedCharge;\r
    bill->gstAmount = bill->subtotal * GST_RATE;\r
    bill->totalBillAmount = bill->subtotal + bill->gstAmount;\r
\r
    printf("=============================================================\\n");\r
    printf("   WEST BENGAL STATE ELECTRICITY UTILITY - BILL RECEIPT      \\n");\r
    printf("   INVOICE REF NO: WBSEDCL/%d/2026                           \\n", invoiceCounter++);\r
    printf("=============================================================\\n");\r
    printf("Consumer No      : %d\\n", bill->consumerNumber);\r
    printf("Consumer Name    : %s\\n", bill->name);\r
    printf("Previous Reading : %10.2f kWh\\n", bill->previousReading);\r
    printf("Current Reading  : %10.2f kWh\\n", bill->currentReading);\r
    printf("Units Consumed   : %10.2f kWh\\n", bill->unitsConsumed);\r
    printf("-------------------------------------------------------------\\n");\r
    printf("TARIFF BREAKDOWN:                          AMOUNT (INR)\\n");\r
    printf("  • Energy Slab Charges                    : %12.2f\\n", bill->energyCharge);\r
    printf("  • Monthly Fixed Meter Charge             : %12.2f\\n", bill->fixedCharge);\r
    printf("  SUBTOTAL (Taxable Amount)                : %12.2f\\n", bill->subtotal);\r
    printf("  • GST @ 18.00%%                           : %12.2f\\n", bill->gstAmount);\r
    printf("=============================================================\\n");\r
    printf("TOTAL AMOUNT PAYABLE (INR)                 : %12.2f\\n", bill->totalBillAmount);\r
    printf("=============================================================\\n");\r
}\r
\r
int main(void) {\r
    ElectricityBill bill1 = {884102, "Sukanta Hui", 1450.0, 1835.0};\r
    generateBill(&bill1);\r
    return 0;\r
}\r
`,Je=`#include <stdio.h>\r
#include <stdint.h>\r
#include <stdbool.h>\r
\r
#define FLAG_POWER_ON     (1 << 0)\r
#define FLAG_SENSOR_READY (1 << 1)\r
#define FLAG_TX_ACTIVE    (1 << 2)\r
#define FLAG_RX_BUFFER    (1 << 3)\r
#define FLAG_ERROR_ALERT  (1 << 4)\r
#define FLAG_OVERHEAT     (1 << 5)\r
\r
void printBinary8(uint8_t val) {\r
    printf("0b");\r
    for (int i = 7; i >= 0; i--) {\r
        printf("%d", (val >> i) & 1);\r
    }\r
}\r
\r
void printRegisterStatus(uint8_t reg) {\r
    printf("Register Value: 0x%02X (", reg);\r
    printBinary8(reg);\r
    printf(")\\n");\r
    printf("  • Power ON     : %s\\n", (reg & FLAG_POWER_ON) ? "YES" : "NO");\r
    printf("  • Sensor Ready : %s\\n", (reg & FLAG_SENSOR_READY) ? "YES" : "NO");\r
    printf("  • TX Active    : %s\\n", (reg & FLAG_TX_ACTIVE) ? "YES" : "NO");\r
    printf("  • RX Buffer    : %s\\n", (reg & FLAG_RX_BUFFER) ? "YES" : "NO");\r
    printf("  • Error Alert  : %s\\n", (reg & FLAG_ERROR_ALERT) ? "YES" : "NO");\r
    printf("  • Overheat     : %s\\n", (reg & FLAG_OVERHEAT) ? "YES" : "NO");\r
}\r
\r
void setFlag(uint8_t *reg, uint8_t mask) {\r
    *reg |= mask;\r
}\r
\r
void clearFlag(uint8_t *reg, uint8_t mask) {\r
    *reg &= ~mask;\r
}\r
\r
void toggleFlag(uint8_t *reg, uint8_t mask) {\r
    *reg ^= mask;\r
}\r
\r
int main(void) {\r
    uint8_t statusRegister = 0x00;\r
\r
    printf("=========================================================\\n");\r
    printf("  EMBEDDED HARDWARE STATUS REGISTER & FLAGS INSPECTOR    \\n");\r
    printf("=========================================================\\n\\n");\r
\r
    printf("1. INITIAL REGISTER STATE:\\n");\r
    printRegisterStatus(statusRegister);\r
\r
    printf("\\n2. SETTING POWER_ON AND SENSOR_READY FLAGS:\\n");\r
    setFlag(&statusRegister, FLAG_POWER_ON | FLAG_SENSOR_READY);\r
    printRegisterStatus(statusRegister);\r
\r
    printf("\\n3. ACTIVATING TRANSMITTER (TX_ACTIVE):\\n");\r
    setFlag(&statusRegister, FLAG_TX_ACTIVE);\r
    printRegisterStatus(statusRegister);\r
\r
    printf("\\n4. TRIGGERING ERROR ALERT & CLEARING TX:\\n");\r
    setFlag(&statusRegister, FLAG_ERROR_ALERT);\r
    clearFlag(&statusRegister, FLAG_TX_ACTIVE);\r
    printRegisterStatus(statusRegister);\r
\r
    printf("\\n5. TOGGLING RX_BUFFER AND OVERHEAT FLAGS:\\n");\r
    toggleFlag(&statusRegister, FLAG_RX_BUFFER | FLAG_OVERHEAT);\r
    printRegisterStatus(statusRegister);\r
\r
    return 0;\r
}\r
`,Qe=`#include <stdio.h>\r
\r
#define HRA_RATE 0.20\r
#define DA_RATE  0.10\r
#define PF_RATE  0.12\r
#define CGST_RATE 0.09\r
#define SGST_RATE 0.09\r
\r
typedef struct {\r
    int empId;\r
    char name[50];\r
    double basicSalary;\r
    double hra;\r
    double da;\r
    double grossSalary;\r
    double pf;\r
    double taxableIncome;\r
    double incomeTax;\r
    double netSalary;\r
} Employee;\r
\r
double calculateIncomeTax(double taxableIncome) {\r
    double tax = 0.0;\r
    if (taxableIncome <= 250000.0) {\r
        tax = 0.0;\r
    } else if (taxableIncome <= 500000.0) {\r
        tax = (taxableIncome - 250000.0) * 0.05;\r
    } else if (taxableIncome <= 1000000.0) {\r
        tax = 12500.0 + (taxableIncome - 500000.0) * 0.20;\r
    } else {\r
        tax = 112500.0 + (taxableIncome - 1000000.0) * 0.30;\r
    }\r
    return tax;\r
}\r
\r
void processPayroll(Employee *emp) {\r
    emp->hra = emp->basicSalary * HRA_RATE;\r
    emp->da = emp->basicSalary * DA_RATE;\r
    emp->grossSalary = emp->basicSalary + emp->hra + emp->da;\r
    emp->pf = emp->basicSalary * PF_RATE;\r
    \r
    double annualGross = emp->grossSalary * 12.0;\r
    double annualPf = emp->pf * 12.0;\r
    double standardDeduction = 50000.0;\r
    \r
    double annualTaxable = annualGross - annualPf - standardDeduction;\r
    if (annualTaxable < 0) annualTaxable = 0;\r
    \r
    emp->taxableIncome = annualTaxable;\r
    double annualTax = calculateIncomeTax(annualTaxable);\r
    emp->incomeTax = annualTax / 12.0;\r
    \r
    emp->netSalary = emp->grossSalary - emp->pf - emp->incomeTax;\r
}\r
\r
int main(void) {\r
    Employee emp1 = {101, "Subhashis Roy", 45000.0};\r
    \r
    processPayroll(&emp1);\r
    \r
    printf("=============================================================\\n");\r
    printf("     CODER & ACCOTAX PAYROLL & TAX CALCULATOR ENGINE         \\n");\r
    printf("=============================================================\\n");\r
    printf("Employee ID      : %d\\n", emp1.empId);\r
    printf("Employee Name    : %s\\n", emp1.name);\r
    printf("-------------------------------------------------------------\\n");\r
    printf("EARNINGS (MONTHLY):                        AMOUNT (INR)\\n");\r
    printf("  • Basic Pay                              : %12.2f\\n", emp1.basicSalary);\r
    printf("  • House Rent Allowance (HRA @ 20%%)       : %12.2f\\n", emp1.hra);\r
    printf("  • Dearness Allowance (DA @ 10%%)          : %12.2f\\n", emp1.da);\r
    printf("  GROSS MONTHLY SALARY                     : %12.2f\\n", emp1.grossSalary);\r
    printf("-------------------------------------------------------------\\n");\r
    printf("DEDUCTIONS (MONTHLY):\\n");\r
    printf("  • Provident Fund (PF @ 12%%)              : %12.2f\\n", emp1.pf);\r
    printf("  • Estimated Monthly Income Tax           : %12.2f\\n", emp1.incomeTax);\r
    printf("-------------------------------------------------------------\\n");\r
    printf("NET MONTHLY TAKE-HOME SALARY               : %12.2f\\n", emp1.netSalary);\r
    printf("=============================================================\\n");\r
    \r
    return 0;\r
}\r
`,Ke=`#include <stdio.h>\r
\r
long long factorialRecursive(int n) {\r
    if (n <= 1) return 1;\r
    return (long long)n * factorialRecursive(n - 1);\r
}\r
\r
long long factorialTailRecursive(int n, long long accumulator) {\r
    if (n <= 1) return accumulator;\r
    return factorialTailRecursive(n - 1, (long long)n * accumulator);\r
}\r
\r
int fibonacci(int n) {\r
    if (n <= 0) return 0;\r
    if (n == 1) return 1;\r
    return fibonacci(n - 1) + fibonacci(n - 2);\r
}\r
\r
int gcdRecursive(int a, int b) {\r
    if (b == 0) return a;\r
    return gcdRecursive(b, a % b);\r
}\r
\r
long long powerRecursive(int base, int exp) {\r
    if (exp == 0) return 1;\r
    return (long long)base * powerRecursive(base, exp - 1);\r
}\r
\r
void towerOfHanoi(int n, char source, char auxiliary, char destination) {\r
    if (n == 1) {\r
        printf("  Move Disk 1 from Rod %c -> Rod %c\\n", source, destination);\r
        return;\r
    }\r
    towerOfHanoi(n - 1, source, destination, auxiliary);\r
    printf("  Move Disk %d from Rod %c -> Rod %c\\n", n, source, destination);\r
    towerOfHanoi(n - 1, auxiliary, source, destination);\r
}\r
\r
int main(void) {\r
    printf("=========================================================\\n");\r
    printf("   SCIENTIFIC RECURSION & NUMBER THEORY EXPLORER LAB     \\n");\r
    printf("=========================================================\\n\\n");\r
\r
    int num = 6;\r
    printf("[1] FACTORIAL COMPUTATION (n = %d):\\n", num);\r
    printf("  • Non-Tail Recursive Result : %lld\\n", factorialRecursive(num));\r
    printf("  • Tail Recursive Result     : %lld\\n", factorialTailRecursive(num, 1));\r
\r
    int fibTerm = 7;\r
    printf("\\n[2] FIBONACCI SEQUENCE (Term %d):\\n", fibTerm);\r
    printf("  • 7th Fibonacci Term       : %d\\n", fibonacci(fibTerm));\r
\r
    int x = 48, y = 18;\r
    printf("\\n[3] EUCLIDEAN GCD (a = %d, b = %d):\\n", x, y);\r
    printf("  • GCD                       : %d\\n", gcdRecursive(x, y));\r
\r
    int base = 2, exp = 10;\r
    printf("\\n[4] POWER FUNCTION (%d^%d):\\n", base, exp);\r
    printf("  • Power Result              : %lld\\n", powerRecursive(base, exp));\r
\r
    int disks = 3;\r
    printf("\\n[5] TOWER OF HANOI PUZZLE (%d Disks):\\n", disks);\r
    towerOfHanoi(disks, 'A', 'B', 'C');\r
\r
    return 0;\r
}\r
`,Ze=`#include <stdio.h>\r
#include <stdbool.h>\r
#include <math.h>\r
\r
bool isPrime(int n) {\r
    if (n <= 1) return false;\r
    for (int i = 2; i * i <= n; i++) {\r
        if (n % i == 0) return false;\r
    }\r
    return true;\r
}\r
\r
bool isArmstrong(int n) {\r
    int temp = n, sum = 0, digits = 0;\r
    while (temp > 0) {\r
        digits++;\r
        temp /= 10;\r
    }\r
    temp = n;\r
    while (temp > 0) {\r
        int d = temp % 10;\r
        int p = 1;\r
        for (int i = 0; i < digits; i++) p *= d;\r
        sum += p;\r
        temp /= 10;\r
    }\r
    return sum == n;\r
}\r
\r
bool isPalindrome(int n) {\r
    int temp = n, rev = 0;\r
    while (temp > 0) {\r
        rev = rev * 10 + (temp % 10);\r
        temp /= 10;\r
    }\r
    return rev == n;\r
}\r
\r
bool isPerfect(int n) {\r
    if (n <= 1) return false;\r
    int sum = 1;\r
    for (int i = 2; i * i <= n; i++) {\r
        if (n % i == 0) {\r
            sum += i;\r
            if (i * i != n) sum += n / i;\r
        }\r
    }\r
    return sum == n;\r
}\r
\r
long long fact(int d) {\r
    long long f = 1;\r
    for (int i = 1; i <= d; i++) f *= i;\r
    return f;\r
}\r
\r
bool isStrong(int n) {\r
    int temp = n;\r
    long long sum = 0;\r
    while (temp > 0) {\r
        sum += fact(temp % 10);\r
        temp /= 10;\r
    }\r
    return sum == n;\r
}\r
\r
bool isHarshad(int n) {\r
    if (n <= 0) return false;\r
    int temp = n, sum = 0;\r
    while (temp > 0) {\r
        sum += temp % 10;\r
        temp /= 10;\r
    }\r
    return (n % sum == 0);\r
}\r
\r
void analyzeNumber(int num) {\r
    printf("---------------------------------------------------------\\n");\r
    printf("NUMERIC CHARACTERISTICS FOR: %d\\n", num);\r
    printf("---------------------------------------------------------\\n");\r
    printf("  • Prime Number     : %s\\n", isPrime(num) ? "YES" : "NO");\r
    printf("  • Armstrong Number : %s\\n", isArmstrong(num) ? "YES" : "NO");\r
    printf("  • Palindrome Number: %s\\n", isPalindrome(num) ? "YES" : "NO");\r
    printf("  • Perfect Number   : %s\\n", isPerfect(num) ? "YES" : "NO");\r
    printf("  • Strong Number    : %s\\n", isStrong(num) ? "YES" : "NO");\r
    printf("  • Harshad Number   : %s\\n", isHarshad(num) ? "YES" : "NO");\r
}\r
\r
int main(void) {\r
    printf("=========================================================\\n");\r
    printf("    COMPREHENSIVE ALGORITHMIC NUMBER ANALYZER LAB        \\n");\r
    printf("=========================================================\\n");\r
\r
    analyzeNumber(153);\r
    analyzeNumber(28);\r
    analyzeNumber(145);\r
    analyzeNumber(121);\r
\r
    return 0;\r
}\r
`,en=`#include <stdio.h>\r
\r
void printPyramid(int rows) {\r
    printf("--- [1] CENTERED ISOSCELES STAR PYRAMID (%d Rows) ---\\n", rows);\r
    for (int r = 1; r <= rows; r++) {\r
        for (int s = 1; s <= rows - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
void printDiamond(int n) {\r
    printf("\\n--- [2] SYMMETRICAL DIAMOND PATTERN (Radius %d) ---\\n", n);\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
    for (int r = n - 1; r >= 1; r--) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
void printFloydsTriangle(int rows) {\r
    printf("\\n--- [3] FLOYD'S TRIANGLE (%d Rows) ---\\n", rows);\r
    int num = 1;\r
    for (int r = 1; r <= rows; r++) {\r
        for (int c = 1; c <= r; c++) {\r
            printf("%-3d ", num++);\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
void printPascalsTriangle(int rows) {\r
    printf("\\n--- [4] PASCAL'S TRIANGLE (%d Rows) ---\\n", rows);\r
    for (int n = 0; n < rows; n++) {\r
        for (int s = 0; s < rows - n - 1; s++) printf("  ");\r
        int val = 1;\r
        for (int k = 0; k <= n; k++) {\r
            printf("%4d", val);\r
            val = val * (n - k) / (k + 1);\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    printf("=========================================================\\n");\r
    printf("  INTERACTIVE ASCII SPATIAL PATTERN & GEOMETRY GENERATOR  \\n");\r
    printf("=========================================================\\n\\n");\r
\r
    printPyramid(5);\r
    printDiamond(4);\r
    printFloydsTriangle(5);\r
    printPascalsTriangle(6);\r
\r
    return 0;\r
}\r
`,nn=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
double add(double a, double b) { return a + b; }\r
double subtract(double a, double b) { return a - b; }\r
double multiply(double a, double b) { return a * b; }\r
double divide(double a, double b) {\r
    if (b == 0.0) {\r
        printf("\\n[ERROR] Division by zero!\\n");\r
        return 0.0;\r
    }\r
    return a / b;\r
}\r
\r
typedef double (*MathFunc)(double, double);\r
\r
int main(void) {\r
    MathFunc dispatchTable[] = { add, subtract, multiply, divide };\r
    const char *opNames[] = { "Addition (+)", "Subtraction (-)", "Multiplication (*)", "Division (/)" };\r
    \r
    double num1 = 45.5, num2 = 12.2;\r
    int choice;\r
\r
    printf("=========================================================\\n");\r
    printf("  DYNAMIC FUNCTION POINTER CALCULATOR & DISPATCH TABLE   \\n");\r
    printf("=========================================================\\n");\r
    printf("Operands: A = %.2f, B = %.2f\\n\\n", num1, num2);\r
\r
    for (int i = 0; i < 4; i++) {\r
        double result = dispatchTable[i](num1, num2);\r
        printf("  Operation %d: %-20s -> Result: %10.2f\\n", i + 1, opNames[i], result);\r
    }\r
\r
    return 0;\r
}\r
`,tn=`#include <stdio.h>\r
#include <stdint.h>\r
\r
#define ONE_KB 1024ULL\r
#define ONE_MB (1024ULL * ONE_KB)\r
#define ONE_GB (1024ULL * ONE_MB)\r
#define ONE_TB (1024ULL * ONE_GB)\r
\r
void formatByteSize(uint64_t bytes) {\r
    printf("Raw Bytes: %llu Bytes\\n", (unsigned long long)bytes);\r
    printf("  • Kilobytes (KB) : %12.4f KB\\n", (double)bytes / ONE_KB);\r
    printf("  • Megabytes (MB) : %12.4f MB\\n", (double)bytes / ONE_MB);\r
    printf("  • Gigabytes (GB) : %12.4f GB\\n", (double)bytes / ONE_GB);\r
    printf("  • Terabytes (TB) : %12.6f TB\\n", (double)bytes / ONE_TB);\r
}\r
\r
int main(void) {\r
    printf("=========================================================\\n");\r
    printf("    SYSTEM UNIT CONVERTER & STORAGE BYTE CALCULATOR      \\n");\r
    printf("=========================================================\\n\\n");\r
\r
    uint64_t ramSize = 16ULL * ONE_GB;\r
    printf("--- [1] 16 GB SYSTEM RAM CAPACITY ---\\n");\r
    formatByteSize(ramSize);\r
\r
    uint64_t ssdSize = 512ULL * ONE_GB;\r
    printf("\\n--- [2] 512 GB NVMe SSD DISK CAPACITY ---\\n");\r
    formatByteSize(ssdSize);\r
\r
    return 0;\r
}\r
`,rn=`#include <stdio.h>\r
\r
int globalCounter = 100;\r
static int fileStaticCounter = 500;\r
\r
void testStorageClasses(void) {\r
    auto int localAuto = 10;\r
    static int localStatic = 1;\r
    register int regCounter = 1000;\r
\r
    localAuto++;\r
    localStatic++;\r
    regCounter++;\r
    globalCounter++;\r
    fileStaticCounter++;\r
\r
    printf("  Inside testStorageClasses() Call:\\n");\r
    printf("    • localAuto   (Stack) : %d\\n", localAuto);\r
    printf("    • localStatic (Static): %d\\n", localStatic);\r
    printf("    • regCounter  (Reg)   : %d\\n", regCounter);\r
    printf("    • globalCount (Global): %d\\n", globalCounter);\r
    printf("    • fileStatic  (File)  : %d\\n", fileStaticCounter);\r
}\r
\r
int main(void) {\r
    printf("=========================================================\\n");\r
    printf("  MODULAR STORAGE CLASS & STATE COUNTER SIMULATOR        \\n");\r
    printf("=========================================================\\n\\n");\r
\r
    printf("FIRST FUNCTION INVOCATION:\\n");\r
    testStorageClasses();\r
\r
    printf("\\nSECOND FUNCTION INVOCATION:\\n");\r
    testStorageClasses();\r
\r
    printf("\\nTHIRD FUNCTION INVOCATION:\\n");\r
    testStorageClasses();\r
\r
    return 0;\r
}\r
`,an="Segment 1 Capstone Projects: C Language Foundations & Systems Architecture",on="C Programming Language (ANSI C / C99 / C11)",sn="University & Industrial Systems Engineering Standards",ln=["GCC Compiler","GDB Debugger","VS Code","Valgrind"],dn={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Shyamnagar"},cn=JSON.parse('[{"projectId":"SEG1_PRJ01","title":"Interactive ATM Banking & PIN Verification State Machine System","difficulty":"Intermediate","description":"Design an interactive CLI ATM Banking system incorporating state tracking, security limits, menu selection, and transaction balance processing. The application maintains static account balance and security attempt counters. It restricts user PIN entry to 3 failed attempts, after which the account is locked. The menu permits checking balance, depositing funds, and withdrawing funds with overdraft protection.","learningOutcome":"State Machine Architecture, Modular Functions, Loop Control, Static Security Attempt Counters & Input Validation","exampleText":"Default PIN: 1234 | Deposit: 1500.00 | Withdraw: 2000.00","exampleOutput":"=====================================================\\n   CODER & ACCOTAX ATM BANKING SYSTEM - BARRACKPORE   \\n=====================================================\\nEnter 4-Digit Security PIN: 1234\\n\\n--- ATM MAIN MENU ---\\n1. Check Account Balance\\n2. Deposit Funds\\n3. Withdraw Funds\\n4. Exit ATM Terminal\\nEnter Selection (1-4): 1\\n\\n>>> CURRENT ACCOUNT BALANCE: INR 5000.00","logicExplanation":"1. **PIN Security**: `verifyPin()` tracks `failedAttempts` using `static` variables; locks account if `failedAttempts >= 3`.\\n2. **Transactions**: `depositMoney()` and `withdrawMoney()` perform input validation and balance checks.\\n3. **Loop Menu**: `do-while` loop keeps menu running until option 4 is selected.","answerFile":"./answers/answer1.c","codeExplanation":"1. `static double accountBalance`: Persists balance state across menu operations.\\n2. `scanf` status checks prevent infinite loops on non-integer inputs."},{"projectId":"SEG1_PRJ02","title":"Bitwise Hardware Register & System Telemetry Flag Inspector","difficulty":"Intermediate","description":"Embedded microcontrollers use single-byte status registers to track peripheral hardware states. In this project, you will build a Bitwise Hardware Status Register & Flags Inspector in C. Using an 8-bit unsigned integer (`uint8_t`), you will define bitmask constants for POWER_ON (bit 0), SENSOR_READY (bit 1), TX_ACTIVE (bit 2), RX_BUFFER (bit 3), ERROR_ALERT (bit 4), and OVERHEAT (bit 5). You will write functions to set, clear, test, and toggle flags, and format binary bit output.","learningOutcome":"Low-level Bitwise Manipulation (&, |, ^, ~), Bit Shift Masking, Exact-Width Types (<stdint.h>) & Binary Printing","exampleText":"Initial Register: 0x00 -> Power & Sensor ON -> TX Active -> Error Triggered -> RX Toggle","exampleOutput":"Register Value: 0x03 (0b00000011)\\n  • Power ON     : YES\\n  • Sensor Ready : YES\\n  • TX Active    : NO\\n  • RX Buffer    : NO\\n  • Error Alert  : NO\\n  • Overheat     : NO","logicExplanation":"1. **Bitmasks**: `#define FLAG_POWER_ON (1 << 0)`, `#define FLAG_SENSOR_READY (1 << 1)`, etc.\\n2. **Set**: `*reg |= mask`.\\n3. **Clear**: `*reg &= ~mask`.\\n4. **Toggle**: `*reg ^= mask`.\\n5. **Check**: `(*reg & mask) != 0`.","answerFile":"./answers/answer2.c","codeExplanation":"1. `printBinary8()`: Iterates from bit 7 down to 0, using `(val >> i) & 1` to output binary strings.\\n2. Pass-by-reference pointers (`uint8_t *reg`) mutate caller register memory directly."},{"projectId":"SEG1_PRJ03","title":"Employee Payroll, Tax Slab & Allowance Calculation Engine","difficulty":"Intermediate","description":"Enterprise HR applications process employee compensation, statutory deductions, and progressive income tax slab calculations. In this project, you will construct a Commercial Payroll & Tax Calculation Engine in C. Given basic monthly salary, the program computes House Rent Allowance (HRA @ 20%), Dearness Allowance (DA @ 10%), Gross Monthly Salary, Provident Fund (PF @ 12%), annual taxable income after standard deduction (INR 50,000), monthly income tax based on progressive tax slabs, and net monthly take-home salary.","learningOutcome":"Financial Floating-Point Math, Progressive Tax Slabs (if-else-if), Struct Encapsulation & Column Formatted Output","exampleText":"Employee: Subhashis Roy | Basic Pay: INR 45,000.00 / month","exampleOutput":"=============================================================\\n     CODER & ACCOTAX PAYROLL & TAX CALCULATOR ENGINE         \\n=============================================================\\nEmployee ID      : 101\\nEmployee Name    : Subhashis Roy\\n-------------------------------------------------------------\\nEARNINGS (MONTHLY):                        AMOUNT (INR)\\n  • Basic Pay                              :     45000.00\\n  • House Rent Allowance (HRA @ 20%)       :      9000.00\\n  • Dearness Allowance (DA @ 10%)          :      4500.00\\n  GROSS MONTHLY SALARY                     :     58500.00\\n-------------------------------------------------------------\\nNET MONTHLY TAKE-HOME SALARY               :     48850.00\\n=============================================================","logicExplanation":"1. **Gross Salary**: `Basic + HRA (20%) + DA (10%)`.\\n2. **Taxable Income**: `(Gross * 12) - (PF * 12) - StandardDeduction (50000)`.\\n3. **Tax Slabs**: 0% up to 2.5L; 5% from 2.5L-5L; 20% from 5L-10L; 30% above 10L.","answerFile":"./answers/answer3.c","codeExplanation":"1. `Employee` struct encapsulates all monthly/annual compensation metrics.\\n2. `%12.2f` format specifiers align financial figures cleanly."},{"projectId":"SEG1_PRJ04","title":"Scientific Recursion & Number Theory Explorer (Fibonacci, GCD, Power, Tower of Hanoi)","difficulty":"Advanced","description":"Algorithmic math toolkits utilize mathematical recursion to solve complex divide-and-conquer problems. In this project, you will build a Scientific Recursion Explorer in C. The suite includes: 1. Factorial (both non-tail and tail-recursive with accumulator), 2. Fibonacci term calculator, 3. Euclidean GCD calculator, 4. Exponential power function (`base^exp`), and 5. Tower of Hanoi step-by-step puzzle solver.","learningOutcome":"Recursion Mechanics, Base Conditions, Call Stack Unwinding, Tail Call Optimization & Divide-and-Conquer","exampleText":"Factorial: 6 | Fibonacci: 7th | GCD: 48 & 18 | Hanoi: 3 Disks","exampleOutput":"[1] FACTORIAL COMPUTATION (n = 6):\\n  • Non-Tail Recursive Result : 720\\n  • Tail Recursive Result     : 720\\n\\n[5] TOWER OF HANOI PUZZLE (3 Disks):\\n  Move Disk 1 from Rod A -> Rod C\\n  Move Disk 2 from Rod A -> Rod B\\n  Move Disk 1 from Rod C -> Rod B","logicExplanation":"1. **Factorial Tail**: `factorialTail(n-1, n * acc)`.\\n2. **Euclidean GCD**: `gcd(b, a % b)` until `b == 0`.\\n3. **Tower of Hanoi**: Move n-1 disks to aux, move disk n to dest, move n-1 disks from aux to dest.","answerFile":"./answers/answer4.c","codeExplanation":"1. Tail-recursive functions pass accumulators to enable Tail Call Optimization (TCO).\\n2. Base cases (`n <= 1`, `exp == 0`, `b == 0`) guarantee recursion termination."},{"projectId":"SEG1_PRJ05","title":"Algorithmic Number Analyzer (Prime, Armstrong, Palindrome, Perfect, Strong, Harshad)","difficulty":"Intermediate","description":"Number theory engines perform multi-faceted property checks on integers. In this project, you will develop a Comprehensive Algorithmic Number Analyzer in C. Given an input integer, the analyzer tests whether the number is: 1. Prime, 2. Armstrong (narcissistic), 3. Palindrome (reads same backwards), 4. Perfect (sum of proper divisors equals number), 5. Strong (sum of factorials of digits equals number), and 6. Harshad (divisible by sum of digits).","learningOutcome":"Digit Extraction (% 10, / 10), Modular Functions, Prime Trial Division (sqrt N) & Number Theory Algorithms","exampleText":"Test Integers: 153, 28, 145, 121","exampleOutput":"NUMERIC CHARACTERISTICS FOR: 153\\n  • Prime Number     : NO\\n  • Armstrong Number : YES\\n  • Palindrome Number: NO\\n  • Perfect Number   : NO\\n  • Strong Number    : NO\\n  • Harshad Number   : YES","logicExplanation":"1. **Prime**: Loop `i=2` to `i*i <= n` testing `n % i == 0`.\\n2. **Armstrong**: Extract digits, compute sum of `digit^num_digits`.\\n3. **Palindrome**: Build `rev = rev * 10 + (n % 10)`.\\n4. **Strong**: Compute sum of `fact(digit)`.","answerFile":"./answers/answer5.c","codeExplanation":"1. Modular functions (`isPrime`, `isArmstrong`, etc.) return boolean status (`stdbool.h`).\\n2. Optimizing prime testing up to `i*i <= n` runs in `O(sqrt N)` time."},{"projectId":"SEG1_PRJ06","title":"Interactive ASCII Spatial Coordinate Pattern & Diamond Generator","difficulty":"Intermediate","description":"Computer graphics engines map 2D spatial coordinates to render procedural shapes. In this project, you will build an Interactive ASCII Pattern Generator in C. The application produces 4 procedural patterns: 1. Centered Isosceles Star Pyramid, 2. Symmetrical Diamond Pattern, 3. Floyd\'s Triangle of consecutive natural numbers, and 4. Pascal\'s Triangle of binomial coefficients.","learningOutcome":"Nested Loops, 2D Coordinate Geometry Mapping, Leading Space Algorithms & Binomial Coefficients","exampleText":"Pyramid: 5 Rows | Diamond: Radius 4 | Floyd: 5 Rows | Pascal: 6 Rows","exampleOutput":"--- [1] CENTERED ISOSCELES STAR PYRAMID (5 Rows) ---\\n    *\\n   ***\\n  *****\\n *******\\n*********\\n\\n--- [3] FLOYD\'S TRIANGLE (5 Rows) ---\\n1   \\n2   3   \\n4   5   6   \\n7   8   9   10  \\n11  12  13  14  15","logicExplanation":"1. **Pyramid**: Row r has `N - r` leading spaces and `2 * r - 1` stars.\\n2. **Diamond**: Combines upper pyramid with lower inverted pyramid.\\n3. **Pascal**: Uses combination formula `val = val * (n - k) / (k + 1)`.","answerFile":"./answers/answer6.c","codeExplanation":"1. Nested outer row (r) and inner column (c) loops control 2D spatial coordinate printing.\\n2. `printf(\\"\\\\n\\")` advances output line at outer loop completion."},{"projectId":"SEG1_PRJ07","title":"Dynamic Function Pointer Command-Line Calculator & Math Dispatcher","difficulty":"Advanced","description":"Extensible C frameworks use function pointers to implement dynamic event callbacks and dispatch tables. In this project, you will construct a Dynamic Function Pointer Calculator & Math Dispatcher in C. You will implement standard math operations (add, subtract, multiply, divide with zero-check), declare a function pointer typedef (`typedef double (*MathFunc)(double, double)`), and build a Dispatch Table array of function pointers to execute mathematical operations dynamically via index.","learningOutcome":"Function Pointer Declaration, Typedef Aliases, Function Dispatch Tables & Dynamic Callback Invocation","exampleText":"Operands: A = 45.50, B = 12.20","exampleOutput":"=========================================================\\n  DYNAMIC FUNCTION POINTER CALCULATOR & DISPATCH TABLE   \\n=========================================================\\nOperands: A = 45.50, B = 12.20\\n\\n  Operation 1: Addition (+)         -> Result:      57.70\\n  Operation 2: Subtraction (-)      -> Result:      33.30\\n  Operation 3: Multiplication (*)   -> Result:     555.10\\n  Operation 4: Division (/)         -> Result:       3.73","logicExplanation":"1. **Typedef**: `typedef double (*MathFunc)(double, double)`.\\n2. **Dispatch Table**: `MathFunc dispatchTable[] = { add, subtract, multiply, divide }`.\\n3. **Invocation**: `dispatchTable[i](a, b)` executes target function dynamically.","answerFile":"./answers/answer7.c","codeExplanation":"1. Eliminates large switch-case blocks by utilizing O(1) array index dispatch.\\n2. `divide()` performs input validation before dividing to prevent division-by-zero errors."},{"projectId":"SEG1_PRJ08","title":"System Unit Converter & Storage Byte Calculator (Bytes, KB, MB, GB, TB)","difficulty":"Intermediate","description":"Operating system file managers process storage capacity conversions across binary byte prefixes (1024-based). In this project, you will build a System Unit Converter & Storage Byte Calculator in C. Given an input byte count using 64-bit unsigned integers (`uint64_t`), the program calculates and displays equivalent capacities in Bytes, Kilobytes (KB), Megabytes (MB), Gigabytes (GB), and Terabytes (TB) with high floating-point precision.","learningOutcome":"64-bit Integer Modifiers (`uint64_t`), Binary Shift Constants (1ULL << 30), High-Precision Floating-Point Conversions & Column Alignment","exampleText":"Inputs: 16 GB System RAM (17,179,869,184 Bytes), 512 GB SSD (549,755,813,888 Bytes)","exampleOutput":"--- [1] 16 GB SYSTEM RAM CAPACITY ---\\nRaw Bytes: 17179869184 Bytes\\n  • Kilobytes (KB) : 16777216.0000 KB\\n  • Megabytes (MB) :    16384.0000 MB\\n  • Gigabytes (GB) :       16.0000 GB\\n  • Terabytes (TB) :        0.015625 TB","logicExplanation":"1. **Binary Constants**: `#define ONE_KB 1024ULL`, `#define ONE_MB (1024ULL * ONE_KB)`, etc.\\n2. **Conversion**: `(double)bytes / ONE_GB`.\\n3. **Format**: `%llu` for 64-bit integer printing, `%12.4f` for float alignments.","answerFile":"./answers/answer8.c","codeExplanation":"1. Using `1024ULL` constants prevents integer overflow during multiplication.\\n2. `uint64_t` ensures compatibility with modern multi-terabyte storage volumes."},{"projectId":"SEG1_PRJ09","title":"Modular Storage Class & State Counter Simulator (auto, static, register, extern)","difficulty":"Intermediate","description":"Understanding variable scope, lifetime, and linkage is vital for C systems programming. In this project, you will construct a Modular Storage Class & State Counter Simulator in C. The application declares variables across all 4 primary storage classes: `auto` (stack allocation), `static` (persistent state across function calls), `register` (CPU register hint), and `extern` / file-scope globals. You will execute multiple sequential function calls to demonstrate state persistence vs local automatic destruction.","learningOutcome":"Storage Class Specifiers (auto, register, static, extern), Scope & Lifetime Analysis, Stack vs Static Segment Allocation","exampleText":"Sequential Invocations: Call 1, Call 2, Call 3","exampleOutput":"FIRST FUNCTION INVOCATION:\\n  Inside testStorageClasses() Call:\\n    • localAuto   (Stack) : 11\\n    • localStatic (Static): 2\\n    • regCounter  (Reg)   : 1001\\n    • globalCount (Global): 101\\n\\nSECOND FUNCTION INVOCATION:\\n  Inside testStorageClasses() Call:\\n    • localAuto   (Stack) : 11  [Re-initialized]\\n    • localStatic (Static): 3  [Persisted!]\\n    • regCounter  (Reg)   : 1001\\n    • globalCount (Global): 102","logicExplanation":"1. **auto**: Re-allocated and re-initialized on every function call.\\n2. **static**: Initialized once at program startup; retains value across calls.\\n3. **global**: Visible across functions; persists for program duration.","answerFile":"./answers/answer9.c","codeExplanation":"1. Visually demonstrates the contrast between stack auto variables and static segment variables.\\n2. Highlights state preservation without polluting global namespace."},{"projectId":"SEG1_PRJ10","title":"Segment 1 Systems Capstone: Comprehensive Smart Utility Billing & Energy Tariff Engine","difficulty":"Advanced","description":"As the final Capstone Project for Segment 1, you will construct a production-grade Smart Utility Billing & Energy Tariff Engine in C. The system processes consumer electricity consumption, computes tiered energy slab charges (Slab 1: 0-100 units @ Rs 4.50; Slab 2: 101-200 units @ Rs 6.00; Slab 3: 201-400 units @ Rs 7.50; Slab 4: >400 units @ Rs 9.00), applies fixed meter charges (Rs 150.00), adds 18% GST, auto-generates sequential invoice reference numbers using static counters, and outputs a formatted commercial invoice receipt.","learningOutcome":"Complete Segment 1 Synthesis: Modular Functions, Struct Modeling, Progressive Slabs, Constants, Tax Math, Static Invoice Counters & Commercial Column Formatting","exampleText":"Consumer: Sukanta Hui | Previous Reading: 1450.0 kWh | Current Reading: 1835.0 kWh (385 units)","exampleOutput":"=============================================================\\n   WEST BENGAL STATE ELECTRICITY UTILITY - BILL RECEIPT      \\n   INVOICE REF NO: WBSEDCL/5001/2026                         \\n=============================================================\\nConsumer No      : 884102\\nConsumer Name    : Sukanta Hui\\nUnits Consumed   :     385.00 kWh\\n-------------------------------------------------------------\\nTARIFF BREAKDOWN:                          AMOUNT (INR)\\n  • Energy Slab Charges                    :      2437.50\\n  • Monthly Fixed Meter Charge             :       150.00\\n  SUBTOTAL (Taxable Amount)                :      2587.50\\n  • GST @ 18.00%                           :       465.75\\n=============================================================\\nTOTAL AMOUNT PAYABLE (INR)                 :      3053.25\\n=============================================================","logicExplanation":"1. **Units Consumed**: `currentReading - previousReading`.\\n2. **Tiered Tariff**: `calculateEnergyCharges(units)` computes cumulative slab costs.\\n3. **Tax & Total**: `subtotal = energy + fixed`, `gst = subtotal * 0.18`, `total = subtotal + gst`.\\n4. **Static Counter**: `invoiceCounter++` increments invoice ref number.","answerFile":"./answers/answer10.c","codeExplanation":"1. `ElectricityBill` struct stores all consumer readings, sub-costs, and final totals.\\n2. `generateBill()` handles bill calculation, static invoice incrementing, and column formatting."}]'),ee={projectCategory:an,subject:on,board:sn,class:"Computer Science Core / BCA / B.Tech / ICSE / Systems Programming",tools:ln,institute:dn,projects:cn};function un(){const[a,d]=i.useState(null);return i.useEffect(()=>{const s=Object.assign({"./topic3_files/answers/answer1.c":Ve,"./topic3_files/answers/answer10.c":$e,"./topic3_files/answers/answer2.c":Je,"./topic3_files/answers/answer3.c":Qe,"./topic3_files/answers/answer4.c":Ke,"./topic3_files/answers/answer5.c":Ze,"./topic3_files/answers/answer6.c":en,"./topic3_files/answers/answer7.c":nn,"./topic3_files/answers/answer8.c":tn,"./topic3_files/answers/answer9.c":rn}),h={};Object.keys(s).forEach(c=>{const b=c.split("/").pop();h[b]=s[c]});const v=ee.projects.map(c=>{const u=(c.answerFile||"").split("/").pop(),w=h[u];return w||console.warn(`⚠ Missing C answer file: ${u}`),{...c,answer:w||`// Source file "${u}" not found in answers folder`}});d({...ee,projects:v})},[]),a?e.jsx(te,{data:a}):e.jsx("div",{className:"p-8 text-slate-400 flex items-center justify-center min-h-[350px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{className:"text-sm font-semibold",children:"Loading 10 Segment 1 Capstone Projects..."})]})})}const it=Object.freeze(Object.defineProperty({__proto__:null,default:un},Symbol.toStringTag,{value:"Module"})),pn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Right-Angled Star Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) {\r
            printf("* ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,fn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Hollow Star Diamond Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int radius = 4;\r
    for (int r = 1; r <= radius; r++) {\r
        for (int s = 1; s <= radius - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) {\r
            if (k == 1 || k == 2 * r - 1) printf("*");\r
            else printf(" ");\r
        }\r
        printf("\\n");\r
    }\r
    for (int r = radius - 1; r >= 1; r--) {\r
        for (int s = 1; s <= radius - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) {\r
            if (k == 1 || k == 2 * r - 1) printf("*");\r
            else printf(" ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,mn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Half Diamond Star Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) printf("* ");\r
        printf("\\n");\r
    }\r
    for (int r = n - 1; r >= 1; r--) {\r
        for (int c = 1; c <= r; c++) printf("* ");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,hn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Left-Pointing Half Diamond Star Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= (n - r) * 2; s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("* ");\r
        printf("\\n");\r
    }\r
    for (int r = n - 1; r >= 1; r--) {\r
        for (int s = 1; s <= (n - r) * 2; s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("* ");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,xn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Hourglass Star Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = n; r >= 1; r--) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
    for (int r = 2; r <= n; r++) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,gn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Butterfly Star Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) printf("*");\r
        for (int s = 1; s <= 2 * (n - r); s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("*");\r
        printf("\\n");\r
    }\r
    for (int r = n - 1; r >= 1; r--) {\r
        for (int c = 1; c <= r; c++) printf("*");\r
        for (int s = 1; s <= 2 * (n - r); s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,bn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Right-Angled Number Triangle (1 to r per row)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) printf("%d ", c);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,wn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Right-Angled Constant Number Triangle (r per row)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) printf("%d ", r);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,yn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Floyd's Triangle of Natural Numbers\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int num = 1;\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) printf("%-2d ", num++);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,vn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Inverted Number Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = n; r >= 1; r--) {\r
        for (int c = 1; c <= r; c++) printf("%d ", c);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Cn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Binary 0-1 Alternating Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= r; c++) {\r
            printf("%d ", (r + c) % 2 == 0 ? 1 : 0);\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Nn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Inverted Right-Angled Star Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = n; r >= 1; r--) {\r
        for (int c = 1; c <= r; c++) {\r
            printf("* ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,In=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Centered Number Pyramid (1 to r and Back)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= (n - r) * 2; s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("%d ", c);\r
        for (int c = r - 1; c >= 1; c--) printf("%d ", c);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,_n=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Pascal's Triangle of Binomial Coefficients\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 0; r < n; r++) {\r
        for (int s = 0; s < n - r - 1; s++) printf("  ");\r
        int val = 1;\r
        for (int k = 0; k <= r; k++) {\r
            printf("%4d", val);\r
            val = val * (r - k) / (k + 1);\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Tn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Continuous Increasing Number Square (N x N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int num = 1;\r
    for (int r = 1; r <= 4; r++) {\r
        for (int c = 1; c <= 4; c++) printf("%2d ", num++);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,An=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Right-Angled Alphabet Triangle (A to Z)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 0; c < r; c++) printf("%c ", 'A' + c);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,En=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Palindromic Character Pyramid Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= (n - r) * 2; s++) printf(" ");\r
        for (int c = 0; c < r; c++) printf("%c ", 'A' + c);\r
        for (int c = r - 2; c >= 0; c--) printf("%c ", 'A' + c);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Sn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Inverted Character Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = n; r >= 1; r--) {\r
        for (int c = 0; c < r; c++) printf("%c ", 'A' + c);\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Rn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: 2D Checkerboard / Chessboard Grid Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= n; c++) {\r
            printf("%c ", (r + c) % 2 == 0 ? 'W' : 'B');\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Pn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: X-Shape Cross Pattern of Stars\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= n; c++) {\r
            if (r == c || r + c == n + 1) printf("* ");\r
            else printf("  ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,jn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Plus (+)-Shape Cross Pattern of Stars\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int mid = (n + 1) / 2;\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= n; c++) {\r
            if (r == mid || c == mid) printf("* ");\r
            else printf("  ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,On=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Concentric Number Box Pattern (Spiralling Outer to Inner)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int layer = 3;\r
    int size = 2 * layer - 1;\r
    for (int r = 1; r <= size; r++) {\r
        for (int c = 1; c <= size; c++) {\r
            int top = r - 1, left = c - 1;\r
            int bottom = size - r, right = size - c;\r
            int minDist = top < left ? top : left;\r
            minDist = minDist < bottom ? minDist : bottom;\r
            minDist = minDist < right ? minDist : right;\r
            printf("%d ", layer - minDist);\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Mn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Right-Aligned Star Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= (n - r) * 2; s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("* ");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,kn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Snake / Zig-Zag Matrix Number Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int num = 1;\r
    for (int r = 1; r <= 4; r++) {\r
        if (r % 2 != 0) {\r
            for (int c = 1; c <= 4; c++) printf("%2d ", num++);\r
        } else {\r
            int temp = num + 4 - 1;\r
            for (int c = 1; c <= 4; c++) printf("%2d ", temp--);\r
            num += 4;\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Bn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Inverted Right-Aligned Star Triangle Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = n; r >= 1; r--) {\r
        for (int s = 1; s <= (n - r) * 2; s++) printf(" ");\r
        for (int c = 1; c <= r; c++) printf("* ");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Ln=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Centered Full Isosceles Star Pyramid\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,qn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Inverted Centered Star Pyramid\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = n; r >= 1; r--) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Fn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Full Symmetrical Star Diamond Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int radius = 4;\r
    for (int r = 1; r <= radius; r++) {\r
        for (int s = 1; s <= radius - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
    for (int r = radius - 1; r >= 1; r--) {\r
        for (int s = 1; s <= radius - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) printf("*");\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Dn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Hollow Star Square Pattern (N x N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int c = 1; c <= n; c++) {\r
            if (r == 1 || r == n || c == 1 || c == n) printf("* ");\r
            else printf("  ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Wn=`#include <stdio.h>\r
\r
void executePattern(int n) {\r
    printf("=========================================================\r
");\r
    printf("  PATTERN PROJECT: Hollow Star Pyramid Pattern\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    for (int r = 1; r <= n; r++) {\r
        for (int s = 1; s <= n - r; s++) printf(" ");\r
        for (int k = 1; k <= 2 * r - 1; k++) {\r
            if (k == 1 || k == 2 * r - 1 || r == n) printf("*");\r
            else printf(" ");\r
        }\r
        printf("\\n");\r
    }\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executePattern(n);\r
    return 0;\r
}\r
`,Un="Project Pattern: 30 Comprehensive C ASCII Graphic & Numerical Pattern Projects",zn="C Programming Language (ANSI C / C99)",Gn="University & Industrial Computer Science Standards",Hn=["GCC Compiler","VS Code","Terminal"],Yn={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Shyamnagar"},Xn=JSON.parse(`[{"projectId":"P30_01","title":"Right-Angled Star Triangle Pattern","difficulty":"Intermediate","description":"Print a right-angled triangle of stars with N rows where row r contains r stars.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: *, Row 2: * *, Row 3: * * *...","exampleOutput":"*\\n* *\\n* * *\\n* * * *\\n* * * * *","logicExplanation":"Outer loop r runs 1..N. Inner loop c runs 1..r printing '* '.","answerFile":"./answers/pattern_answer1.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_02","title":"Inverted Right-Angled Star Triangle Pattern","difficulty":"Intermediate","description":"Print an inverted right-angled triangle where row 1 has N stars decreasing down to 1 star.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: * * * * *, Row 2: * * * *..., Row 5: *","exampleOutput":"* * * * *\\n* * * *\\n* * *\\n* *\\n*","logicExplanation":"Outer loop r runs N down to 1. Inner loop c runs 1..r printing '* '.","answerFile":"./answers/pattern_answer2.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_03","title":"Right-Aligned Star Triangle Pattern","difficulty":"Intermediate","description":"Print a right-aligned right-angled triangle with leading spaces.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row r has (N-r)*2 leading spaces followed by r stars.","exampleOutput":"        *\\n      * *\\n    * * *\\n  * * * *\\n* * * * *","logicExplanation":"Outer loop r runs 1..N. First inner loop prints (N-r)*2 spaces; second inner loop prints '* '.","answerFile":"./answers/pattern_answer3.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_04","title":"Inverted Right-Aligned Star Triangle Pattern","difficulty":"Intermediate","description":"Print an inverted right-aligned triangle of stars.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row r (N down to 1) has (N-r)*2 leading spaces followed by r stars.","exampleOutput":"* * * * *\\n  * * * *\\n    * * *\\n      * *\\n        *","logicExplanation":"Outer loop r runs N down to 1. Space loop prints (N-r)*2 spaces; star loop prints '* '.","answerFile":"./answers/pattern_answer4.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_05","title":"Centered Full Isosceles Star Pyramid","difficulty":"Intermediate","description":"Print a centered pyramid of stars with N rows where row r has N-r spaces and 2r-1 stars.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: 1 star, Row 2: 3 stars, Row 3: 5 stars...","exampleOutput":"    *\\n   ***\\n  *****\\n *******\\n*********","logicExplanation":"Outer loop r=1..N. Space loop runs 1..N-r printing ' '. Star loop runs 1..2*r-1 printing '*'.","answerFile":"./answers/pattern_answer5.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_06","title":"Inverted Centered Star Pyramid","difficulty":"Intermediate","description":"Print an inverted centered star pyramid of N rows.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row r=N..1 has N-r spaces and 2r-1 stars.","exampleOutput":"*********\\n *******\\n  *****\\n   ***\\n    *","logicExplanation":"Outer loop r=N down to 1. Space loop runs 1..N-r printing ' '. Star loop runs 1..2*r-1 printing '*'.","answerFile":"./answers/pattern_answer6.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_07","title":"Full Symmetrical Star Diamond Pattern","difficulty":"Intermediate","description":"Combine an upright star pyramid and an inverted star pyramid into a symmetrical diamond.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Upper half N rows, lower half N-1 rows.","exampleOutput":"   *\\n  ***\\n *****\\n*******\\n *****\\n  ***\\n   *","logicExplanation":"Run upright pyramid loop 1..N, then run inverted pyramid loop N-1 down to 1.","answerFile":"./answers/pattern_answer7.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_08","title":"Hollow Star Square Pattern (N x N)","difficulty":"Intermediate","description":"Print an N x N square with stars on the boundary and empty spaces inside.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Stars printed if r==1, r==N, c==1, or c==N.","exampleOutput":"* * * * *\\n*       *\\n*       *\\n*       *\\n* * * * *","logicExplanation":"If r==1 || r==N || c==1 || c==N print '* ', else print two spaces '  '.","answerFile":"./answers/pattern_answer8.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_09","title":"Hollow Star Pyramid Pattern","difficulty":"Intermediate","description":"Print a centered star pyramid with stars only on the outline border.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Stars at start of pyramid line, end of line, or bottom row.","exampleOutput":"    *\\n   * *\\n  *   *\\n *     *\\n*********","logicExplanation":"For row r, print star if k==1, k==2*r-1, or r==N.","answerFile":"./answers/pattern_answer9.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_10","title":"Hollow Star Diamond Pattern","difficulty":"Intermediate","description":"Print a symmetrical diamond with stars only along its perimeter.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Hollow diamond perimeter.","exampleOutput":"   *\\n  * *\\n *   *\\n*     *\\n *   *\\n  * *\\n   *","logicExplanation":"Print star at perimeter positions (k==1 or k==2*r-1) for upper and lower halves.","answerFile":"./answers/pattern_answer10.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_11","title":"Half Diamond Star Pattern","difficulty":"Intermediate","description":"Print a right-pointing half diamond pattern.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Increases to N stars then decreases.","exampleOutput":"*\\n* *\\n* * *\\n* * * *\\n* * * * *\\n* * * *\\n* * *\\n* *\\n*","logicExplanation":"Loop r=1..N printing r stars; then loop r=N-1 down to 1 printing r stars.","answerFile":"./answers/pattern_answer11.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_12","title":"Left-Pointing Half Diamond Star Pattern","difficulty":"Intermediate","description":"Print a left-pointing half diamond pattern with leading spaces.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Left-pointing half diamond.","exampleOutput":"        *\\n      * *\\n    * * *\\n  * * * *\\n* * * * *\\n  * * * *\\n    * * *\\n      * *\\n        *","logicExplanation":"Upper half space loop (N-r)*2, star loop r; lower half space loop (N-r)*2, star loop r.","answerFile":"./answers/pattern_answer12.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_13","title":"Hourglass Star Pattern","difficulty":"Intermediate","description":"Print an hourglass pattern combining inverted pyramid and upright pyramid.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Top pyramid wide, middle narrow, bottom wide.","exampleOutput":"*********\\n *******\\n  *****\\n   ***\\n    *\\n   ***\\n  *****\\n *******\\n*********","logicExplanation":"Run inverted pyramid r=N down to 1, then upright pyramid r=2..N.","answerFile":"./answers/pattern_answer13.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_14","title":"Butterfly Star Pattern","difficulty":"Intermediate","description":"Print a symmetrical butterfly pattern of stars.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Left and right wings meeting in middle.","exampleOutput":"*        *\\n**      **\\n***    ***\\n****  ****\\n**********\\n****  ****\\n***    ***\\n**      **\\n*        *","logicExplanation":"For row r=1..N, print r stars, 2*(N-r) spaces, r stars. Mirror for lower half.","answerFile":"./answers/pattern_answer14.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_15","title":"Right-Angled Number Triangle (1 to r per row)","difficulty":"Intermediate","description":"Print numbers 1 to r on each row r.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: 1, Row 2: 1 2, Row 3: 1 2 3...","exampleOutput":"1\\n1 2\\n1 2 3\\n1 2 3 4\\n1 2 3 4 5","logicExplanation":"Outer r=1..N, inner c=1..r printing c.","answerFile":"./answers/pattern_answer15.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_16","title":"Right-Angled Constant Number Triangle (r per row)","difficulty":"Intermediate","description":"Print number r repeated r times on row r.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: 1, Row 2: 2 2, Row 3: 3 3 3...","exampleOutput":"1\\n2 2\\n3 3 3\\n4 4 4 4\\n5 5 5 5 5","logicExplanation":"Outer r=1..N, inner c=1..r printing r.","answerFile":"./answers/pattern_answer16.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_17","title":"Floyd's Triangle of Natural Numbers","difficulty":"Intermediate","description":"Print consecutive natural numbers in a right-angled triangle.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"1 / 2 3 / 4 5 6 / 7 8 9 10...","exampleOutput":"1\\n2  3\\n4  5  6\\n7  8  9  10\\n11 12 13 14 15","logicExplanation":"Maintain global counter num=1. Outer r=1..N, inner c=1..r printing num++.","answerFile":"./answers/pattern_answer17.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_18","title":"Inverted Number Triangle Pattern","difficulty":"Intermediate","description":"Print an inverted triangle of numbers 1 to r.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: 1 2 3 4 5, Row 2: 1 2 3 4...","exampleOutput":"1 2 3 4 5\\n1 2 3 4\\n1 2 3\\n1 2\\n1","logicExplanation":"Outer r=N down to 1, inner c=1..r printing c.","answerFile":"./answers/pattern_answer18.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_19","title":"Binary 0-1 Alternating Triangle Pattern","difficulty":"Intermediate","description":"Print 1s and 0s alternating in a right-angled triangle.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Starts 1 if (r+c) is even, 0 if odd.","exampleOutput":"1\\n0 1\\n1 0 1\\n0 1 0 1\\n1 0 1 0 1","logicExplanation":"If (r + c) % 2 == 0 print 1, else print 0.","answerFile":"./answers/pattern_answer19.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_20","title":"Centered Number Pyramid (1 to r and Back)","difficulty":"Intermediate","description":"Print a palindrome number pyramid on each row with exact spatial centering.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: 1, Row 2: 1 2 1, Row 3: 1 2 3 2 1...","exampleOutput":"        1\\n      1 2 1\\n    1 2 3 2 1\\n  1 2 3 4 3 2 1\\n1 2 3 4 5 4 3 2 1","logicExplanation":"Space loop runs (N - r) * 2 spaces; inner loop 1..r prints 'c '; second inner loop r-1 down to 1 prints 'c '.","answerFile":"./answers/pattern_answer20.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_21","title":"Pascal's Triangle of Binomial Coefficients","difficulty":"Intermediate","description":"Print Pascal's Triangle using combination formulas.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Each number is sum of two numbers above.","exampleOutput":"        1\\n      1   1\\n    1   2   1\\n  1   3   3   1\\n1   4   6   4   1","logicExplanation":"Use iterative binomial combination \`val = val * (n - k) / (k + 1)\`.","answerFile":"./answers/pattern_answer21.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_22","title":"Continuous Increasing Number Square (N x N)","difficulty":"Intermediate","description":"Print a square matrix filled with consecutive numbers 1 to N^2.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"1 to 16 for 4x4 matrix.","exampleOutput":" 1  2  3  4\\n 5  6  7  8\\n 9 10 11 12\\n13 14 15 16","logicExplanation":"Maintain num=1; outer r=1..N, inner c=1..N printing num++ with %3d formatting.","answerFile":"./answers/pattern_answer22.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_23","title":"Right-Angled Alphabet Triangle (A to Z)","difficulty":"Intermediate","description":"Print uppercase alphabetic letters in a right-angled triangle.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: A, Row 2: A B, Row 3: A B C...","exampleOutput":"A\\nA B\\nA B C\\nA B C D\\nA B C D E","logicExplanation":"Outer r=1..N, inner c=0..r-1 printing (char)('A' + c).","answerFile":"./answers/pattern_answer23.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_24","title":"Palindromic Character Pyramid Pattern","difficulty":"Intermediate","description":"Print a centered pyramid of palindromic letters.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: A, Row 2: A B A, Row 3: A B C B A...","exampleOutput":"        A\\n      A B A\\n    A B C B A\\n  A B C D C B A\\nA B C D E D C B A","logicExplanation":"Space loop (N - r) * 2; char loop 'A'..'A'+r-1; backward char loop 'A'+r-2 down to 'A'.","answerFile":"./answers/pattern_answer24.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_25","title":"Inverted Character Triangle Pattern","difficulty":"Intermediate","description":"Print an inverted triangle of letters.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Row 1: A B C D E, Row 2: A B C D...","exampleOutput":"A B C D E\\nA B C D\\nA B C\\nA B\\nA","logicExplanation":"Outer r=N down to 1, inner c=0..r-1 printing (char)('A' + c).","answerFile":"./answers/pattern_answer25.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_26","title":"2D Checkerboard / Chessboard Grid Pattern","difficulty":"Intermediate","description":"Print alternating 'B' (Black) and 'W' (White) cells in an N x N grid.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Alternating grid.","exampleOutput":"W B W B W\\nB W B W B\\nW B W B W\\nB W B W B\\nW B W B W","logicExplanation":"If (r + c) % 2 == 0 print 'W ', else print 'B '.","answerFile":"./answers/pattern_answer26.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_27","title":"X-Shape Cross Pattern of Stars","difficulty":"Intermediate","description":"Print an X-shaped cross of stars inside an N x N square.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Stars on main and anti-diagonals.","exampleOutput":"*       *\\n  *   *\\n    *\\n  *   *\\n*       *","logicExplanation":"If r == c || r + c == N + 1 print '* ', else print two spaces '  '.","answerFile":"./answers/pattern_answer27.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_28","title":"Plus (+)-Shape Cross Pattern of Stars","difficulty":"Intermediate","description":"Print a (+)-shaped cross of stars intersecting at the middle row and column.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Stars on middle row and middle column.","exampleOutput":"    *\\n    *\\n* * * * *\\n    *\\n    *","logicExplanation":"If r == (N+1)/2 || c == (N+1)/2 print '* ', else print two spaces '  '.","answerFile":"./answers/pattern_answer28.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_29","title":"Concentric Number Box Pattern (Spiralling Outer to Inner)","difficulty":"Intermediate","description":"Print concentric square layers of numbers decreasing toward center.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Concentric layers 3 3 3 / 3 2 3 / 3 3 3.","exampleOutput":"3 3 3 3 3\\n3 2 2 2 3\\n3 2 1 2 3\\n3 2 2 2 3\\n3 3 3 3 3","logicExplanation":"Find minimum distance to any 4 borders: min(r, c, 2N-r, 2N-c).","answerFile":"./answers/pattern_answer29.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."},{"projectId":"P30_30","title":"Snake / Zig-Zag Matrix Number Pattern","difficulty":"Intermediate","description":"Print consecutive numbers in a snake (zig-zag) row direction.","learningOutcome":"Nested Loops, 2D Spatial Coordinate Mapping, Boundary Evaluation & Formatting","exampleText":"Odd rows left-to-right, even rows right-to-left.","exampleOutput":" 1  2  3  4\\n 8  7  6  5\\n 9 10 11 12\\n16 15 14 13","logicExplanation":"If row r is odd, print numbers increasing; if row r is even, print numbers decreasing.","answerFile":"./answers/pattern_answer30.c","codeExplanation":"Uses nested outer row (r) and inner column (c) loops to render procedural ASCII graphics."}]`),ne={projectCategory:Un,subject:zn,board:Gn,class:"Computer Science Core / BCA / B.Tech / ICSE / Competitive Coding",tools:Hn,institute:Yn,projects:Xn};function Vn(){const[a,d]=i.useState(null);return i.useEffect(()=>{const s=Object.assign({"./topic4_files/answers/pattern_answer1.c":pn,"./topic4_files/answers/pattern_answer10.c":fn,"./topic4_files/answers/pattern_answer11.c":mn,"./topic4_files/answers/pattern_answer12.c":hn,"./topic4_files/answers/pattern_answer13.c":xn,"./topic4_files/answers/pattern_answer14.c":gn,"./topic4_files/answers/pattern_answer15.c":bn,"./topic4_files/answers/pattern_answer16.c":wn,"./topic4_files/answers/pattern_answer17.c":yn,"./topic4_files/answers/pattern_answer18.c":vn,"./topic4_files/answers/pattern_answer19.c":Cn,"./topic4_files/answers/pattern_answer2.c":Nn,"./topic4_files/answers/pattern_answer20.c":In,"./topic4_files/answers/pattern_answer21.c":_n,"./topic4_files/answers/pattern_answer22.c":Tn,"./topic4_files/answers/pattern_answer23.c":An,"./topic4_files/answers/pattern_answer24.c":En,"./topic4_files/answers/pattern_answer25.c":Sn,"./topic4_files/answers/pattern_answer26.c":Rn,"./topic4_files/answers/pattern_answer27.c":Pn,"./topic4_files/answers/pattern_answer28.c":jn,"./topic4_files/answers/pattern_answer29.c":On,"./topic4_files/answers/pattern_answer3.c":Mn,"./topic4_files/answers/pattern_answer30.c":kn,"./topic4_files/answers/pattern_answer4.c":Bn,"./topic4_files/answers/pattern_answer5.c":Ln,"./topic4_files/answers/pattern_answer6.c":qn,"./topic4_files/answers/pattern_answer7.c":Fn,"./topic4_files/answers/pattern_answer8.c":Dn,"./topic4_files/answers/pattern_answer9.c":Wn}),h={};Object.keys(s).forEach(c=>{const b=c.split("/").pop();h[b]=s[c]});const v=ne.projects.map(c=>{const u=(c.answerFile||"").split("/").pop(),w=h[u];return w||console.warn(`⚠ Missing C pattern answer file: ${u}`),{...c,answer:w||`// Source file "${u}" not found in answers folder`}});d({...ne,projects:v})},[]),a?e.jsx(te,{data:a}):e.jsx("div",{className:"p-8 text-slate-400 flex items-center justify-center min-h-[350px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{className:"text-sm font-semibold",children:"Loading 30 Project Pattern C Programs..."})]})})}const at=Object.freeze(Object.defineProperty({__proto__:null,default:Vn},Symbol.toStringTag,{value:"Module"}));export{nt as T,tt as a,rt as b,it as c,at as d};
