import{b as d,j as e}from"./vendor-react-core-Ba_IschW.js";import{P as h,a_ as x,ap as m,t as g}from"./vendor-icons-DhXH8U71.js";const i=[{no:1,category:"Checking",sig:"static boolean isLetter(char ch)",ret:"boolean",purpose:"Checks whether ch is an alphabet letter ('A'-'Z' or 'a'-'z').",example:"Character.isLetter('K') -> true | .isLetter('5') -> false"},{no:2,category:"Checking",sig:"static boolean isDigit(char ch)",ret:"boolean",purpose:"Checks whether ch is a numeric digit ('0'-'9').",example:"Character.isDigit('7') -> true | .isDigit('A') -> false"},{no:3,category:"Checking",sig:"static boolean isLetterOrDigit(char ch)",ret:"boolean",purpose:"Returns true if ch is either an alphabet letter OR a digit; false for symbols/spaces.",example:"Character.isLetterOrDigit('@') -> false | ('a') -> true"},{no:4,category:"Checking",sig:"static boolean isWhitespace(char ch)",ret:"boolean",purpose:"Checks whether ch is whitespace (space ' ', tab '\\t', newline '\\n').",example:"Character.isWhitespace(' ') -> true | ('A') -> false"},{no:5,category:"Checking",sig:"static boolean isUpperCase(char ch)",ret:"boolean",purpose:"Returns true ONLY if ch is an uppercase alphabet ('A'-'Z').",example:"Character.isUpperCase('G') -> true | ('g') -> false"},{no:6,category:"Checking",sig:"static boolean isLowerCase(char ch)",ret:"boolean",purpose:"Returns true ONLY if ch is a lowercase alphabet ('a'-'z').",example:"Character.isLowerCase('m') -> true | ('9') -> false"},{no:7,category:"Conversion",sig:"static char toUpperCase(char ch)",ret:"char",purpose:"Converts lowercase letter to uppercase. Digits & symbols remain unchanged!",example:"Character.toUpperCase('b') -> 'B' | ('5') -> '5'"},{no:8,category:"Conversion",sig:"static char toLowerCase(char ch)",ret:"char",purpose:"Converts uppercase letter to lowercase. Digits & symbols remain unchanged!",example:"Character.toLowerCase('D') -> 'd' | ('*') -> '*'"},{no:9,category:"Conversion",sig:"static String toString(char ch)",ret:"String",purpose:"Converts a single primitive char into a 1-character String object.",example:`Character.toString('X') -> "X"`}],c=[{group:"Space (' ')",range:"32",notes:"Single blank space character"},{group:"Digits ('0' – '9')",range:"48 – 57",notes:"'0' is 48, so ('5' - '0') = 5"},{group:"Uppercase ('A' – 'Z')",range:"65 – 90",notes:"(char)(ch + 32) converts to lowercase"},{group:"Lowercase ('a' – 'z')",range:"97 – 122",notes:"(char)(ch - 32) converts to uppercase"}],p=["All Character methods are static — always call via class name: Character.isDigit(ch), NOT ch.isDigit().","Character.is* methods ALWAYS return boolean; Character.toUpperCase / toLowerCase ALWAYS return char.","Character.toUpperCase('5') or ('#') never throws an error — it simply returns '5' or '#' unchanged.","char arithmetic promotes to int automatically: 'A' + 2 = 67 (int), whereas (char)('A' + 2) = 'C'."];function r(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function b(){const s=i.map(a=>`
      <tr>
        <td class="num">${a.no}</td>
        <td class="sig"><code>${r(a.sig)}</code></td>
        <td class="ret"><code>${r(a.ret)}</code></td>
        <td class="purpose">${r(a.purpose)}</td>
        <td class="ex"><code>${r(a.example)}</code></td>
      </tr>`).join(""),n=c.map(a=>`
      <tr>
        <td><strong>${r(a.group)}</strong></td>
        <td class="ret"><code>${r(a.range)}</code></td>
        <td>${r(a.notes)}</td>
      </tr>`).join(""),l=p.map(a=>`<li>${r(a)}</li>`).join(""),o=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>ICSE Class X (2027) - Character Class Functions A4 Reference</title>
  <style>
    @page { size: A4 portrait; margin: 9mm 10mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      font-size: 9.5pt;
      line-height: 1.28;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1.5px solid #0f172a;
      padding-bottom: 4px;
      margin-bottom: 7px;
    }
    .header h1 { font-size: 13pt; margin: 0; }
    .header .meta { font-size: 8.5pt; color: #334155; }
    h2 { font-size: 9.5pt; margin: 8px 0 4px 0; color: #0f172a; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.5pt;
    }
    thead { display: table-header-group; }
    tr { break-inside: avoid; page-break-inside: avoid; }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 4px 6px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }
    td.num { width: 22px; text-align: center; font-weight: 700; }
    td.ret { width: 65px; font-weight: 600; color: #0369a1; }
    td.sig { width: 205px; font-weight: 600; }
    code { font-family: Consolas, "Courier New", monospace; font-size: 8pt; }
    .traps {
      margin-top: 8px;
      border: 1px solid #94a3b8;
      background: #f8fafc;
      padding: 6px 9px;
      border-radius: 4px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .traps ul { margin: 3px 0 0 0; padding-left: 16px; font-size: 8.4pt; }
    .traps li { margin-bottom: 2px; }
    .footer {
      margin-top: 8px;
      font-size: 7.8pt;
      color: #475569;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>ICSE Class X Computer Applications (2027) — Character Class Functions</h1>
    <span class="meta">Coder &amp; AccoTax · Barrackpore · Sukanta Hui</span>
  </div>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Method Signature (java.lang.Character)</th>
        <th>Return</th>
        <th>Purpose &amp; Board Rule</th>
        <th>Quick Example &amp; Output</th>
      </tr>
    </thead>
    <tbody>${s}</tbody>
  </table>
  <h2>Essential ASCII Ranges (Exam Output Tracing)</h2>
  <table>
    <thead>
      <tr>
        <th>Character Group</th>
        <th>ASCII Range</th>
        <th>Board Exam Application</th>
      </tr>
    </thead>
    <tbody>${n}</tbody>
  </table>
  <div class="traps">
    <strong>Section A Exam Quick Traps (Must Revise)</strong>
    <ul>${l}</ul>
  </div>
  <div class="footer">
    <span>Package: java.lang (auto-imported)</span>
    <span>ICSE A4 Compact Study Sheet</span>
  </div>
</body>
</html>`,t=window.open("","_blank","width=900,height=1100");t?(t.document.open(),t.document.write(o),t.document.close(),t.focus(),setTimeout(()=>{t.print()},250)):window.print()}function C(){const[s,n]=d.useState("All"),l=["All","Checking","Conversion"],o=s==="All"?i:i.filter(t=>t.category===s);return e.jsxs("div",{className:"dark bg-slate-900 print:bg-white text-slate-100 print:text-black min-h-screen py-6 px-3 sm:px-6 lg:px-8 print:p-0",children:[e.jsx("style",{children:`
        @media print {
          @page { size: A4 portrait; margin: 10mm; }
          tr { break-inside: avoid; page-break-inside: avoid; }
          thead { display: table-header-group; }
        }
      `}),e.jsxs("div",{className:"max-w-6xl mx-auto space-y-5 print:space-y-2",children:[e.jsxs("header",{className:"rounded-2xl bg-slate-950/90 print:bg-white border border-slate-800 print:border-slate-400 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[11px] font-mono print:hidden",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold",children:"MODULE 005_002 · TOPIC 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold",children:"CISCE 2027 ONE-PAGE CHEAT SHEET"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl font-extrabold text-white print:text-black",children:"All Character Class Functions & ASCII — Compact A4 Printable Reference"}),e.jsxs("p",{className:"text-xs text-slate-400 print:text-slate-700",children:["Complete ",e.jsx("code",{className:"font-mono text-cyan-300 print:text-black",children:"java.lang.Character"})," static methods, return types, ASCII codes & dry-run outputs formatted tightly for A4 printing."]})]}),e.jsxs("button",{type:"button",onClick:b,className:"print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-500/20 cursor-pointer transition",children:[e.jsx(h,{className:"w-4 h-4"}),"Print A4 Sheet (Multi-Page)"]})]}),e.jsxs("div",{className:"print:hidden flex flex-wrap items-center justify-between gap-2 bg-slate-950/70 border border-slate-800 px-3.5 py-2.5 rounded-xl text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx(x,{className:"w-3.5 h-3.5 text-cyan-400 mr-1"}),l.map(t=>e.jsxs("button",{type:"button",onClick:()=>n(t),className:`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer transition ${s===t?"bg-cyan-500 text-slate-950 border-cyan-400 font-bold":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[t," ",t==="All"?`(${i.length})`:""]},t))]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Showing ",o.length," methods · A4 Print prints all methods + ASCII table"]})]}),e.jsx("section",{className:"rounded-2xl bg-slate-950 print:bg-white border border-slate-800 print:border-slate-400 overflow-x-auto shadow-xl print:shadow-none",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 print:bg-slate-100 text-cyan-300 print:text-black border-b border-slate-700 print:border-slate-400",children:[e.jsx("th",{className:"py-2 px-2.5 w-8 text-center",children:"#"}),e.jsx("th",{className:"py-2 px-2.5 whitespace-nowrap",children:"Method Signature (java.lang.Character)"}),e.jsx("th",{className:"py-2 px-2.5 w-20",children:"Return"}),e.jsx("th",{className:"py-2 px-2.5",children:"Purpose & Exam Rule"}),e.jsx("th",{className:"py-2 px-2.5",children:"Quick Example → Output"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 print:divide-slate-300",children:o.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/50 print:hover:bg-transparent",children:[e.jsx("td",{className:"py-1.5 px-2.5 text-center font-mono font-bold text-amber-300 print:text-black",children:t.no}),e.jsx("td",{className:"py-1.5 px-2.5 font-mono font-semibold text-cyan-200 print:text-black whitespace-nowrap",children:t.sig}),e.jsx("td",{className:"py-1.5 px-2.5 font-mono font-bold text-emerald-300 print:text-black",children:t.ret}),e.jsx("td",{className:"py-1.5 px-2.5 text-slate-300 print:text-black leading-snug",children:t.purpose}),e.jsx("td",{className:"py-1.5 px-2.5 font-mono text-[11px] text-amber-200 print:text-black whitespace-nowrap",children:t.example})]},t.no))})]})}),e.jsx("section",{className:"rounded-2xl bg-slate-950 print:bg-white border border-slate-800 print:border-slate-400 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 print:bg-slate-100 text-sky-300 print:text-black border-b border-slate-700 print:border-slate-400",children:[e.jsx("th",{className:"py-1.5 px-3",children:"ASCII Character Group"}),e.jsx("th",{className:"py-1.5 px-3",children:"ASCII Code Range"}),e.jsx("th",{className:"py-1.5 px-3",children:"ICSE Output Tracing Shortcut"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 print:divide-slate-300",children:c.map((t,a)=>e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 px-3 font-semibold text-white print:text-black",children:t.group}),e.jsx("td",{className:"py-1.5 px-3 font-mono font-bold text-emerald-300 print:text-black",children:t.range}),e.jsx("td",{className:"py-1.5 px-3 text-slate-300 print:text-black",children:t.notes})]},a))})]})}),e.jsxs("section",{className:"rounded-2xl bg-slate-950/90 print:bg-white border border-amber-500/30 print:border-slate-400 p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 print:text-black font-bold",children:[e.jsx(m,{className:"w-4 h-4 shrink-0"}),e.jsx("span",{children:"Must-Know Section A Exam Rules (Compact Revision)"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-black",children:p.map((t,a)=>e.jsxs("div",{className:"flex items-start gap-1.5 leading-snug",children:[e.jsx(g,{className:"w-3.5 h-3.5 text-emerald-400 print:text-black shrink-0 mt-0.5"}),e.jsx("span",{children:t})]},a))})]})]})]})}export{C as default};
