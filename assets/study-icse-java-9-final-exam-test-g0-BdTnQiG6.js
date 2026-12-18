import{j as e,b as i}from"./vendor-react-core-ChRuzK86.js";import{P as M}from"./study-tally-002_001_tallyprime-interface-company-creation-g1-jK3uJ4_9.js";import{q as I,f as B,s as Q,a as R}from"./study-icse-java-9-final-exam-test-shared-CIRMj5_L.js";import{J as L}from"./study-icse-java-9-conditional-statements-g0-Dneh9KwX.js";import{i as T,V as F,F as J,h as D,g as _,E as A,b as O,K as H,x as P,p as W,C as V,l as X}from"./vendor-icons-DglONwLN.js";function K(){return e.jsx(M,{title:"Module Test – Control Flow & Decision Making",questions:I,testId:"js_control_flow_100"})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"}));function U(r){const n=[...r];for(let a=n.length-1;a>0;a--){const o=Math.floor(Math.random()*(a+1));[n[a],n[o]]=[n[o],n[a]]}return n}function G(r="",n=1){if(!r)return"";const a=r.trim();if(a.includes("class ")&&(a.includes("main(")||a.includes("public static void main")))return a;const y=a.split(`
`).map(w=>{const c=w.replace(/\t/g,"    ");return c.length>0?"        "+c:""}).join(`
`);return`public class ${`OutputDemo${n}`} {
    public static void main(String[] args) {
${y}
    }
}`}function Y(r=""){return r?r.split(`
`).map(n=>n.replace(/\t/g,"    ")).join(`
`):""}function Z({data:r}){const[n,a]=i.useState([]),[o,y]=i.useState("all"),[u,w]=i.useState(30),[c,g]=i.useState("program"),[p,f]=i.useState(!1),[j,N]=i.useState([]),[k,l]=i.useState(null);if(!r||!r.questions)return e.jsx("div",{className:"p-8 text-center text-rose-400 bg-rose-950/20 border border-rose-900/50 rounded-2xl max-w-xl mx-auto my-12",children:e.jsx("p",{className:"font-semibold text-lg",children:"No questions found in dataset."})});const z=i.useMemo(()=>o==="all"?r.questions:r.questions.filter(s=>s.difficulty?.toLowerCase()===o.toLowerCase()),[r.questions,o]),t=s=>{a(x=>x.includes(s)?x.filter(h=>h!==s):[...x,s])},d=()=>{n.length===j.length?a([]):a(j.map(s=>s.id))},b=()=>{a([]);const s=U(z);N(u==="all"?s:s.slice(0,Number(u))),f(!0)},v=()=>{f(!1),a([]),N([])},m=(s,x)=>{navigator.clipboard.writeText(s),l(x),setTimeout(()=>l(null),1500)},S=n.length,C=j.length,$=C>0&&S===C;return e.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-200 py-8 px-4 sm:px-6 lg:px-8",children:e.jsxs("div",{className:"max-w-5xl mx-auto space-y-8",children:[e.jsx("header",{className:"p-6 md:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-md space-y-4",children:e.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"p-3.5 rounded-2xl bg-gradient-to-br from-sky-500/20 via-indigo-500/10 to-transparent border border-sky-500/30 shadow-lg shadow-sky-500/10",children:e.jsx(T,{className:"w-8 h-8 text-sky-400"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsxs("span",{className:"px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-sky-500/10 text-sky-400 border border-sky-500/20",children:[r.board||"ICSE"," Class ",r.class||"X"]}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",children:"Interactive Output Lab"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:r.topic||"Java Output Prediction & Tracing"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1",children:[r.subject||"Computer Applications"," • Master Section A output questions & trace tables with BlueJ formatting"]})]})]}),e.jsxs("div",{className:"flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 self-stretch sm:self-auto justify-center",children:[e.jsxs("button",{type:"button",onClick:()=>g("program"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${c==="program"?"bg-sky-500 text-white shadow-md shadow-sky-500/20":"text-slate-400 hover:text-slate-200"}`,title:"Wrap snippet in full BlueJ Class & main() method",children:[e.jsx(F,{size:14}),e.jsx("span",{children:"Full Program View"})]}),e.jsxs("button",{type:"button",onClick:()=>g("snippet"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${c==="snippet"?"bg-indigo-500 text-white shadow-md shadow-indigo-500/20":"text-slate-400 hover:text-slate-200"}`,title:"Show raw snippet code only",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Snippet Only"})]})]})]})}),e.jsxs("section",{className:"bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-wrap gap-4 items-center justify-between",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-4",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(J,{size:15,className:"text-sky-400"}),e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Difficulty:"}),e.jsxs("select",{value:o,onChange:s=>{y(s.target.value),f(!1)},className:"bg-slate-950 border border-slate-700 hover:border-sky-500 text-slate-200 text-xs px-3 py-1.5 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/30 transition-all font-medium cursor-pointer",children:[e.jsxs("option",{value:"all",children:["All Levels (",r.questions.length,")"]}),e.jsx("option",{value:"Beginner",children:"Beginner"}),e.jsx("option",{value:"Intermediate",children:"Intermediate"}),e.jsx("option",{value:"Moderate",children:"Moderate"}),e.jsx("option",{value:"Advanced",children:"Advanced"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(D,{size:15,className:"text-indigo-400"}),e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Count:"}),e.jsxs("select",{value:u,onChange:s=>{const x=s.target.value;w(x==="all"?"all":Number(x)),f(!1)},className:"bg-slate-950 border border-slate-700 hover:border-indigo-500 text-slate-200 text-xs px-3 py-1.5 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-medium cursor-pointer",children:[e.jsx("option",{value:"all",children:"All Available"}),[5,10,20,30,40,50].map(s=>e.jsxs("option",{value:s,children:[s," Questions"]},s))]})]})]}),e.jsxs("div",{className:"flex items-center gap-3 w-full sm:w-auto justify-end",children:[p&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-950 text-xs text-slate-300 font-mono",children:[e.jsx(_,{size:14,className:"text-amber-400"}),e.jsxs("span",{children:[S,"/",C," Revealed"]})]}),e.jsxs("button",{type:"button",onClick:d,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-indigo-500/40 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-300 hover:text-white transition-all shadow-sm cursor-pointer",children:[$?e.jsx(A,{size:14}):e.jsx(O,{size:14}),e.jsx("span",{children:$?"Hide All":"Reveal All"})]}),e.jsx("button",{type:"button",onClick:v,className:"p-2 rounded-xl text-slate-400 hover:text-slate-200 bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all",title:"Reset practice session",children:e.jsx(H,{size:15})})]}),p?e.jsx("button",{type:"button",onClick:b,className:"px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-semibold rounded-xl border border-slate-700 transition-all",children:"Shuffle & Re-test"}):e.jsxs("button",{type:"button",onClick:b,className:"w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 transition-all cursor-pointer",children:["Start Practice (",z.length,")"]})]})]}),p?e.jsx("div",{className:"space-y-6",children:j.map((s,x)=>{const h=n.includes(s.id),E=c==="program"?G(s.code,s.id):Y(s.code);return e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 hover:border-slate-700 p-5 sm:p-6 rounded-2xl shadow-xl transition-all duration-300 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-bold font-mono",children:["Q",x+1]}),e.jsx("h3",{className:"font-semibold text-slate-100 text-sm sm:text-base",children:s.question||"Predict the output of the following Java program:"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-950 border border-slate-800 text-slate-400",children:["ID: #",s.id]}),e.jsx("span",{className:`text-[11px] px-2.5 py-0.5 rounded-full font-semibold border ${s.difficulty==="Beginner"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":s.difficulty==="Intermediate"||s.difficulty==="Moderate"?"bg-sky-500/10 text-sky-400 border-sky-500/20":"bg-amber-500/10 text-amber-400 border-amber-500/20"}`,children:s.difficulty||"Standard"})]})]}),e.jsx("div",{className:"rounded-xl overflow-hidden border border-slate-800/80 shadow-inner bg-slate-950",children:e.jsx(L,{code:E,title:c==="program"?`OutputDemo${s.id}.java (BlueJ Standard)`:`Code Snippet Q${x+1}`})}),e.jsxs("div",{className:"flex items-center justify-between pt-1",children:[e.jsxs("button",{type:"button",onClick:()=>t(s.id),className:`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${h?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20":"bg-sky-500/10 text-sky-400 border-sky-500/30 hover:bg-sky-500/20"}`,children:[h?e.jsx(A,{size:15}):e.jsx(O,{size:15}),e.jsx("span",{children:h?"Hide Output & Trace":"Reveal Output & Explanation"})]}),e.jsx("span",{className:"text-[11px] text-slate-500 font-mono hidden sm:inline",children:h?"✓ Solution active":"Click to verify answer"})]}),h&&e.jsxs("div",{className:"p-4 sm:p-5 bg-slate-950/90 border border-emerald-500/30 rounded-xl space-y-3 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5",children:[e.jsx(P,{size:14})," Expected Console Output:"]}),e.jsxs("button",{type:"button",onClick:()=>m(s.output,s.id),className:"text-[11px] text-slate-400 hover:text-emerald-300 flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 transition",title:"Copy output",children:[k===s.id?e.jsx(W,{size:12,className:"text-emerald-400"}):e.jsx(V,{size:12}),e.jsx("span",{children:k===s.id?"Copied":"Copy"})]})]}),e.jsx("pre",{className:"p-3 bg-black/80 rounded-lg border border-emerald-500/20 font-mono text-xs text-emerald-300 whitespace-pre-wrap leading-relaxed",children:s.output})]}),s.explanation&&e.jsxs("div",{className:"pt-2 border-t border-slate-800/80 text-xs text-slate-300 leading-relaxed space-y-1",children:[e.jsxs("strong",{className:"text-sky-300 font-semibold flex items-center gap-1.5",children:[e.jsx(X,{size:13})," Step-by-Step Execution Trace:"]}),e.jsx("p",{className:"pl-4 text-slate-300 whitespace-pre-line font-sans",children:s.explanation})]}),s.learningOutcome&&e.jsxs("div",{className:"text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg flex items-start gap-1.5",children:[e.jsx(_,{size:13,className:"text-amber-400 mt-0.5 shrink-0"}),e.jsxs("span",{children:[e.jsx("b",{children:"Key Takeaway:"})," ",s.learningOutcome]})]})]})]},s.id)})}):e.jsxs("div",{className:"text-center py-16 px-4 bg-slate-900/40 border border-slate-800/60 rounded-3xl space-y-4",children:[e.jsx("div",{className:"w-14 h-14 mx-auto rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400",children:e.jsx(P,{size:28})}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Ready for Output Prediction Practice?"}),e.jsxs("p",{className:"text-sm text-slate-400 max-w-md mx-auto",children:["Select your preferred difficulty level and number of questions above, then click ",e.jsx("b",{children:"Start Practice"})," to begin testing your execution tracing skills!"]}),e.jsx("button",{type:"button",onClick:b,className:"px-6 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-sky-500/20 transition cursor-pointer",children:"Start Practice Now"})]})]})})}class q extends i.Component{render(){return e.jsx(Z,{data:B})}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"}));function ee(r){const n=[...r];for(let a=n.length-1;a>0;a--){const o=Math.floor(Math.random()*(a+1));[n[a],n[o]]=[n[o],n[a]]}return n}function te({data:r}){const[n,a]=i.useState([]),[o,y]=i.useState("all"),[u,w]=i.useState(50),[c,g]=i.useState(!1),[p,f]=i.useState([]);if(!r||!r.questions)return e.jsx("p",{className:"p-4 text-red-400",children:"No questions found."});const j=[...new Set(r.questions.map(t=>t.topic))],N=o==="all"?r.questions:r.questions.filter(t=>t.topic===o);function k(t){a(d=>d.includes(t)?d.filter(b=>b!==t):[...d,t])}const l=t=>t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"):"",z=()=>{if(!p.length)return;const t={name:"Coder & AccoTax",phone:"+91 7003756860",website:"https://codernaccotax.co.in"},d=`${window.location.origin}/assets/cnat-stamp.png`,b=`${r.subject} – ${r.topic} (${r.class}, ${r.board})`,v=window.open("","_blank");v.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${l(b)}</title>
        <meta charset="UTF-8" />
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Georgia', 'Times New Roman', Times, serif;
            background: white;
            color: black;
            margin: 0;
            padding: 0;
            font-size: 10pt;
            line-height: 1.4;
          }
          /* Fixed header on every printed page */
          .print-header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: white;
            text-align: center;
            font-size: 9pt;
            font-family: Arial, Helvetica, sans-serif;
            padding: 0.4cm 0;
            border-bottom: 2px solid #aaa;
            z-index: 1000;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          /* Spacer to prevent content from hiding under fixed header */
          .spacer {
            height: 1.4cm;
          }
          .main-content {
            padding: 0.4cm 1.2cm 1.2cm 1.2cm;
          }
          .header {
            text-align: center;
            margin-bottom: 1rem;
            border-bottom: 1px solid #aaa;
            padding-bottom: 0.5rem;
          }
          .header h1 { font-size: 18pt; margin-bottom: 0.2rem; }
          .header p { font-size: 10pt; color: #333; }
          /* Page numbering */
          @page {
            size: A4;
            margin: 1.8cm 1.2cm 1.2cm 1.2cm;
            @bottom-center {
              content: "Page " counter(page) " of " counter(pages);
              font-family: Arial, sans-serif;
              font-size: 8pt;
            }
          }
          .question-card {
            margin-bottom: 1.2rem;
            page-break-inside: avoid;
            break-inside: avoid;
          }
          .question-title {
            font-weight: bold;
            font-size: 11pt;
            margin: 0.3rem 0 0.2rem;
          }
          .topic-badge {
            display: inline-block;
            background: #e2e8f0;
            color: #1e293b;
            font-size: 8pt;
            padding: 0.1rem 0.4rem;
            border-radius: 10px;
            font-family: monospace;
            margin-bottom: 0.3rem;
          }
          pre {
            background: #f1f5f9;
            padding: 0.5rem;
            border-radius: 6px;
            overflow-x: auto;
            font-family: 'Courier New', Courier, monospace;
            font-size: 9pt;
            margin: 0.5rem 0;
            border: 1px solid #ddd;
          }
          .answer-section {
            margin-top: 0.5rem;
            background: #faf9f5;
            padding: 0.6rem;
            border-left: 3px solid #2c7da0;
            font-size: 9.5pt;
          }
          /* Stamp image – fixed on every page, bottom-right corner, semi‑transparent */
          .stamp {
            position: fixed;
            bottom: 1.2cm;
            right: 1.2cm;
            width: 300px;      /* adjust to your stamp size */
            opacity: 0.38;     /* subtle watermark effect */
            pointer-events: none;
            z-index: 9999;
            transform: rotate(-21deg);
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          @media print {
            .print-header, .stamp {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
        </style>
      </head>
      <body>
        <!-- Fixed header with organization details ──→
        <div class="print-header">
          📘 ${t.name} &nbsp;|&nbsp; 📞 ${t.phone} &nbsp;|&nbsp; 🌐 ${t.website}
        </div>

        <!-- Stamp image on every page ──→
        <img src="${d}" class="stamp" alt="CNAT Stamp" />

        <div class="spacer"></div>
        <div class="main-content">
          <div class="header">
            <h1>${l(r.topic)}</h1>
            <p>${l(r.subject)} • Class ${l(r.class)} • ${l(r.board)}</p>
            <p>Total Questions: ${p.length}</p>
          </div>
          ${p.map((m,S)=>`
            <div class="question-card">
              <div class="topic-badge">${l(m.topic)}</div>
              <div class="question-title">Q${S+1}. ${l(m.question)}</div>
              ${m.code?`<pre><code>${l(m.code)}</code></pre>`:""}
              <div class="answer-section">
                ${m.code?`
                  <div><span class="output-label">📤 Output:</span>
                  <pre><code>${l(m.output)}</code></pre></div>
                  <div><strong>💡 Explanation:</strong><br/>${l(m.explanation)}</div>
                `:`<div><strong>📖 Answer:</strong><br/>${l(m.answer)}</div>`}
              </div>
            </div>
          `).join("")}
        </div>
      </body>
    </html>
  `),v.document.close(),v.focus(),v.print()};return e.jsx("div",{className:"min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-900 text-zinc-200 p-6",children:e.jsxs("div",{className:"max-w-5xl mx-auto",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-8",children:[e.jsx("div",{className:"p-3 rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 shadow-[0_0_30px_rgba(56,189,248,0.35)] ring-1 ring-sky-500/40",children:e.jsx("img",{src:r.subjectLogo?.path,alt:r.subjectLogo?.alt||"Logo",className:"w-12 h-12 object-contain dark:invert dark:brightness-125 dark:contrast-125 dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]"})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-sky-400 tracking-wide",children:r.topic}),e.jsxs("p",{className:"text-sm text-zinc-400",children:[r.subject," • Class ",r.class," • ",r.board]})]})]}),e.jsxs("div",{className:"bg-zinc-900/80 border border-zinc-800 p-5 rounded-xl mb-8 flex flex-wrap gap-4 items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-sm text-zinc-400",children:"Topic"}),e.jsxs("select",{value:o,onChange:t=>{y(t.target.value),g(!1)},className:"bg-zinc-900 border border-zinc-700 p-2 rounded-md",children:[e.jsx("option",{value:"all",children:"All"}),j.map((t,d)=>e.jsx("option",{value:t,children:t},d))]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-sm text-zinc-400",children:"Questions"}),e.jsxs("select",{value:u,onChange:t=>{const d=t.target.value;w(d==="all"?"all":Number(d)),g(!1)},className:"bg-zinc-900 border border-zinc-700 p-2 rounded-md",children:[e.jsx("option",{value:"all",children:"All"}),[5,10,20,30,40,50].map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("button",{onClick:()=>{a([]);const t=ee(N);f(u==="all"?t:t.slice(0,u)),g(!0)},className:"px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg shadow",children:"Start Practice"}),e.jsx("button",{onClick:z,disabled:!c||p.length===0,className:`px-6 py-2 rounded-lg shadow transition ${c&&p.length?"bg-emerald-700 hover:bg-emerald-600 text-white":"bg-zinc-700 text-zinc-400 cursor-not-allowed"}`,children:"🖨️ Print"})]})]}),c&&p.map((t,d)=>e.jsxs("div",{className:"bg-zinc-900/80 border border-zinc-800 p-5 mb-6 rounded-2xl shadow-lg hover:shadow-sky-900/30 transition",children:[e.jsxs("div",{className:"flex justify-between items-center mb-3",children:[e.jsxs("p",{className:"font-semibold text-zinc-100",children:["Q",d+1,". ",t.question]}),e.jsx("span",{className:"text-xs px-2 py-1 rounded bg-sky-900 text-sky-300",children:t.topic})]}),t.code&&e.jsx("div",{className:"mb-3",children:e.jsx(L,{code:t.code})}),e.jsx("button",{onClick:()=>k(t.id),className:"mt-2 p-2 rounded-full border border-sky-500/40 bg-slate-900 hover:bg-sky-700/40 transition",children:n.includes(t.id)?e.jsx("svg",{className:"w-5 h-5 text-emerald-400",fill:"none",stroke:"currentColor",strokeWidth:"2",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9.27-3.11-11-7.5a11.05 11.05 0 014.95-5.9M15 12a3 3 0 11-6 0 3 3 0 016 0zm6.12 5.88L3 3"})}):e.jsx("svg",{className:"w-5 h-5 text-sky-400",fill:"none",stroke:"currentColor",strokeWidth:"2",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M15 12a3 3 0 11-6 0 3 3 0 016 0zm7.5 0S18.27 4.5 12 4.5 1.5 12 1.5 12 5.73 19.5 12 19.5 22.5 12 22.5 12z"})})}),n.includes(t.id)&&e.jsx("div",{className:"mt-3 bg-slate-900/70 border border-slate-700 p-4 rounded-xl shadow-inner space-y-2",children:t.code?e.jsxs(e.Fragment,{children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-emerald-300 text-sm font-semibold",children:"Output:"}),e.jsx("pre",{className:"bg-slate-950 p-2 rounded-lg text-slate-200 text-sm",children:t.output})]}),e.jsxs("p",{className:"text-slate-300 text-sm leading-relaxed",children:[e.jsx("b",{children:"Explanation:"})," ",t.explanation]})]}):e.jsx("p",{className:"text-slate-200 text-sm leading-relaxed",children:t.answer})})]},t.id)),!c&&e.jsxs("p",{className:"text-center text-zinc-500 mt-10",children:["Select topic & number of questions, then click ",e.jsx("b",{children:"Start Practice"}),"."]})]})})}class se extends i.Component{render(){return e.jsx(te,{data:Q})}}const xe=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"}));function re(){return e.jsx(M,{title:"Class IX ICSE Java Exam Preparation",questions:R,testId:"js_control_flow_100"})}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));export{Z as J,de as T,te as a,ce as b,xe as c,pe as d};
