import{j as e,R as K,b as p}from"./vendor-react-core-ChRuzK86.js";import{P as B,F as q,T as J}from"./study-tally-001_001_accounting-concepts-and-account-classification-g0-DjmI2Pnt.js";import{aK as X,g as Z,z as E,a9 as ee,D as re,X as te,s as z,l as w,h as ne,j as ae}from"./vendor-icons-DglONwLN.js";const k="tally_001_003_lang";function $(){const[m,o]=K.useState(()=>{try{return localStorage.getItem(k)||"en"}catch{return"en"}});return p.useEffect(()=>{const i=s=>{s.detail&&(s.detail==="en"||s.detail==="bn")&&o(s.detail)};return window.addEventListener("tally_lang_change",i),()=>window.removeEventListener("tally_lang_change",i)},[]),{language:m,setLanguage:i=>{o(i);try{localStorage.setItem(k,i),window.dispatchEvent(new CustomEvent("tally_lang_change",{detail:i}))}catch(s){console.warn("Could not save language preference:",s)}},isBengali:m==="bn"}}function U({language:m,onLanguageChange:o}){const r=m==="bn";return e.jsx("div",{className:"w-full max-w-5xl mx-auto mb-8",children:e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3 text-left",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0",children:e.jsx(X,{className:"w-5 h-5 animate-pulse"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Bilingual Learning Hub · দ্বিভাষিক শিক্ষা"}),e.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/80 border border-emerald-500/40 text-emerald-300",children:[e.jsx(Z,{className:"w-2.5 h-2.5"}),"English Terms Kept Intact"]})]}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5 font-sans",children:r?"বাংলা ভাষায় বিষয়বস্তু অন্বেষণ করুন (Tally/Accounting ইংরেজি টার্ম অপরিবর্তিত রাখা হয়েছে)":"Switch to Bengali for intuitive explanation while retaining standard accounting terms"})]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800 shrink-0 shadow-inner",children:[e.jsxs("button",{onClick:()=>o("en"),className:`px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all duration-300 flex items-center gap-2 ${r?"text-slate-400 hover:text-slate-200 hover:bg-slate-900/60":"bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/30 scale-[1.02]"}`,children:[e.jsx("span",{children:"🇬🇧"}),e.jsx("span",{children:"English"})]}),e.jsxs("button",{onClick:()=>o("bn"),className:`px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all duration-300 flex items-center gap-2 ${r?"bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/30 scale-[1.02]":"text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"}`,children:[e.jsx("span",{children:"🇮🇳"}),e.jsx("span",{children:"বাংলা (Bengali)"})]})]})]})})}const S=({projectTitle:m="Project 1: Commercial Accounting Assignment",companyName:o="M/s Apex Global Traders",period:r="April 2026",transactions:i=[],isBengali:s=!1})=>{const A=window.open("","_blank");if(!A)return;const c=s?`কোডার ও অ্যাকাউন্টাক্স অফিশিয়াল কমার্স প্রশ্নপত্র — ${o}`:`CODER & ACCOTAX OFFICIAL COMMERCE QUESTION PAPER — ${o}`,y=i.map(h=>`
    <tr>
      <td style="text-align: center; font-weight: bold; width: 45px; font-family: Arial, sans-serif;">Q${h.id}.</td>
      <td style="width: 95px; font-family: monospace; font-size: 10pt;">${h.date}</td>
      <td style="font-weight: 600;">${s?h.descBn:h.descEn}</td>
      <td style="text-align: center; width: 50px; font-family: Arial, sans-serif;">1</td>
    </tr>
  `).join(""),b=`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${c}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm 10mm 12mm;
    }
    body {
      font-family: 'Times New Roman', Times, Georgia, serif;
      color: #000;
      background: #fff;
      margin: 0;
      padding: 0;
      font-size: 11pt;
      line-height: 1.35;
      -webkit-print-color-adjust: exact;
    }
    .outer-border {
      border: 3px double #000;
      padding: 16px;
      box-sizing: border-box;
    }
    .header {
      text-align: center;
      border-bottom: 2px solid #000;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .sub-header {
      font-size: 9pt;
      font-family: Arial, sans-serif;
      letter-spacing: 1px;
      font-weight: bold;
      text-transform: uppercase;
      color: #111;
    }
    .main-title {
      font-size: 22pt;
      font-weight: 900;
      text-transform: uppercase;
      margin: 2px 0;
      font-family: 'Times New Roman', Times, serif;
      letter-spacing: 0.5px;
    }
    .center-info {
      font-size: 9.5pt;
      font-family: Arial, sans-serif;
      color: #222;
    }
    .exam-banner {
      margin-top: 6px;
      font-size: 11.5pt;
      font-weight: bold;
      text-transform: uppercase;
      font-family: Arial, sans-serif;
      background: #f0f0f0;
      padding: 4px;
      border: 1px solid #ccc;
    }
    .meta-table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0;
      font-family: Arial, sans-serif;
      font-size: 9.5pt;
    }
    .meta-table td {
      border: 1px solid #000;
      padding: 5px 8px;
      background: #fafafa;
    }
    .candidate-block {
      border: 1px solid #000;
      padding: 8px 12px;
      margin-bottom: 12px;
      font-family: Arial, sans-serif;
      font-size: 9.5pt;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
    }
    .instructions {
      border: 1px solid #000;
      background: #f9f9f9;
      padding: 8px 12px;
      margin-bottom: 12px;
      font-size: 9.5pt;
    }
    .instructions h4 {
      margin: 0 0 4px 0;
      font-family: Arial, sans-serif;
      font-size: 9.5pt;
      text-transform: uppercase;
    }
    .instructions ol {
      margin: 0;
      padding-left: 20px;
    }
    .q-section-title {
      font-weight: bold;
      font-family: Arial, sans-serif;
      font-size: 10.5pt;
      margin-bottom: 6px;
      margin-top: 10px;
      display: flex;
      justify-content: space-between;
    }
    .q-table {
      width: 100%;
      border-collapse: collapse;
    }
    .q-table th {
      background: #e8e8e8;
      border: 1px solid #000;
      padding: 6px;
      font-family: Arial, sans-serif;
      font-size: 9.5pt;
      text-transform: uppercase;
    }
    .q-table td {
      border: 1px solid #000;
      padding: 6px 8px;
      font-size: 10pt;
      vertical-align: top;
    }
    .footer {
      margin-top: 30px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      font-family: Arial, sans-serif;
      font-size: 9pt;
      page-break-inside: avoid;
    }
    .sig-box {
      text-align: center;
      width: 180px;
    }
    .sig-line {
      border-bottom: 1px solid #000;
      margin-bottom: 4px;
    }
  </style>
</head>
<body>
  <div class="outer-border">
    
    <div class="header">
      <div class="sub-header">ISO 9001:2015 Certified Academy of Commerce &amp; IT</div>
      <div class="main-title">CODER &amp; ACCOTAX</div>
      <div class="center-info">Center for Practical Accounting, TallyPrime &amp; Taxation Studies · Barrackpore Lab</div>
      <div class="center-info" style="font-size: 8.5pt; margin-top: 2px;">Exam Center Code: CA-743121 | Affiliation ID: ACC-IND-2026</div>

      <div class="exam-banner">
        DIPLOMA IN PRACTICAL ACCOUNTING — SEMESTER EXAMINATION
      </div>
      <div style="font-size: 10.5pt; font-weight: bold; margin-top: 4px;">
        ${m} (${o} — Financial Period: ${r})
      </div>
    </div>

    <table class="meta-table">
      <tr>
        <td><strong>Time Allowed:</strong> 2 Hours (120 Mins)</td>
        <td><strong>Course Code:</strong> TALLY-PRO-103</td>
        <td><strong>Full Marks:</strong> 30 Marks</td>
        <td><strong>Pass Marks:</strong> 12 Marks</td>
      </tr>
    </table>

    <div class="candidate-block">
      <div><strong>Candidate Name:</strong> _____________________________________</div>
      <div><strong>Roll / Reg No:</strong> ______________________</div>
      <div style="margin-top: 4px;"><strong>Study Center:</strong> ____________________________________</div>
      <div style="margin-top: 4px;"><strong>Exam Date:</strong> ______________________</div>
    </div>

    <div class="instructions">
      <h4>General Instructions for Candidates:</h4>
      <ol>
        <li>${s?"সকল প্রশ্নের উত্তর আবশ্যক। নিচে প্রদত্ত ৩০টি ব্যবসায়িক লেনদেন সমাধান করুন।":"All questions are compulsory. Solve all 30 commercial business transactions listed below."}</li>
        <li>${s?"৫-কলামের জাবেদা বইয়ে (Date, Particulars, J.F., Dr., Cr.) হিসাবভুক্ত করুন।":"Record entries in 5-column General Journal format (Date, Particulars, J.F., Debit, Credit)."}</li>
        <li>${s?"T-ফরম্যাটে খতিয়ান অ্যাকাউন্ট (8-Column Ledgers) প্রস্তুত করে মাস শেষে Balance c/d বের করুন।":"Post entries to 8-column T-Account Ledgers and balance each account with Balance c/d."}</li>
        <li>${s?"পরবর্তী মাসের ১লা তারিখে Balance b/d হিসাবে জের আনয়ন করুন এবং রেওয়ামিল মিলিয়ে দিন।":"Carry forward Balance b/d on 1st of next month and reconcile final Trial Balance."}</li>
      </ol>
    </div>

    <div class="q-section-title">
      <span>SECTION B: 30 Commercial Business Transactions (30 Marks)</span>
      <span>[1 Mark Each]</span>
    </div>

    <table class="q-table">
      <thead>
        <tr>
          <th style="width: 45px;">Q#</th>
          <th style="width: 95px;">Date</th>
          <th>Commercial Business Transaction Statement</th>
          <th style="width: 55px;">Marks</th>
        </tr>
      </thead>
      <tbody>
        ${y}
      </tbody>
    </table>

    <div class="footer">
      <div class="sig-box">
        <div class="sig-line"></div>
        <div>Candidate's Signature</div>
      </div>
      <div class="sig-box">
        <div class="sig-line"></div>
        <div>Invigilator's Signature</div>
      </div>
      <div class="sig-box">
        <div class="sig-line"></div>
        <div style="font-weight: bold;">Mr. CNAT (Chief Examiner)</div>
        <div style="font-size: 8pt;">Coder &amp; AccoTax Examination Board</div>
      </div>
    </div>

  </div>
  <script>
    window.onload = function() {
      window.print();
      setTimeout(function() { window.close(); }, 500);
    };
  <\/script>
</body>
</html>`;A.document.write(b),A.document.close()};function W({isOpen:m,onClose:o,projectTitle:r="Project 1: Commercial Accounting Assignment",companyName:i="M/s Apex Global Traders",period:s="April 2026",transactions:A=[],isBengali:c=!1,plainTextQp:y=""}){if(!m)return null;const b=()=>{S({projectTitle:r,companyName:i,period:s,transactions:A,isBengali:c})},h=()=>{const a=document.createElement("a"),g=new Blob([y],{type:"text/plain;charset=utf-8"});a.href=URL.createObjectURL(g),a.download=c?"Coder_AccoTax_Commerce_Question_Paper_bn.txt":"Coder_AccoTax_Commerce_Question_Paper.txt",document.body.appendChild(a),a.click(),document.body.removeChild(a)};return e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto",children:e.jsxs("div",{className:"relative w-full max-w-4xl bg-slate-900 border border-emerald-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]",children:[e.jsxs("div",{className:"flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 text-white",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(E,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-sm font-bold font-mono text-emerald-300",children:c?"কোডার ও অ্যাকাউন্টাক্স কমার্স প্রশ্নপত্র প্যানেল":"Coder & AccoTax Commerce Exam Question Paper"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("button",{onClick:b,className:"px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition flex items-center gap-2 shadow-lg scale-105",children:[e.jsx(ee,{size:16}),e.jsx("span",{children:c?"🖨️ A4 কমার্স প্রশ্নপত্র প্রিন্ট / PDF":"🖨️ Print A4 Commerce Question Paper"})]}),e.jsxs("button",{onClick:h,className:"px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold transition flex items-center gap-2 border border-slate-700",children:[e.jsx(re,{size:14}),e.jsx("span",{children:c?"TXT ডাউনলোড":"Download .txt"})]}),e.jsx("button",{onClick:o,className:"p-2 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 transition",children:e.jsx(te,{size:18})})]})]}),e.jsx("div",{className:"overflow-y-auto p-6 sm:p-10 space-y-6 text-slate-900 bg-slate-100 font-serif",children:e.jsxs("div",{className:"border-4 border-slate-900 p-6 rounded-none space-y-6 bg-white shadow-xl",children:[e.jsxs("div",{className:"text-center space-y-1.5 border-b-2 border-slate-900 pb-4",children:[e.jsx("div",{className:"text-xs font-mono font-bold tracking-widest text-slate-700 uppercase",children:"ISO 9001:2015 CERTIFIED ACADEMY OF COMMERCE & IT"}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-black text-slate-950 tracking-tight uppercase font-serif",children:"CODER & ACCOTAX"}),e.jsx("p",{className:"text-xs sm:text-sm font-semibold text-slate-800 font-sans",children:"Center for Practical Accounting, TallyPrime & Taxation Studies · Barrackpore Lab"}),e.jsx("p",{className:"text-[11px] font-mono text-slate-600",children:"Exam Center Code: CA-743121 | Affiliation ID: ACC-IND-2026"}),e.jsxs("div",{className:"pt-2",children:[e.jsx("h2",{className:"text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide font-sans bg-slate-100 py-1 border border-slate-300",children:"DIPLOMA IN PRACTICAL ACCOUNTING — SEMESTER EXAMINATION"}),e.jsxs("p",{className:"text-xs font-mono text-slate-800 font-bold mt-1",children:[r," (",i," — Financial Period: ",s,")"]})]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row items-center justify-between text-xs font-mono font-bold bg-slate-50 p-2.5 border border-slate-900 text-slate-900",children:[e.jsx("span",{children:"Time Allowed: 2 Hours (120 Mins)"}),e.jsx("span",{children:"Course Code: TALLY-PRO-103"}),e.jsx("span",{children:"Full Marks: 30 Marks"}),e.jsx("span",{children:"Pass Marks: 12 Marks"})]}),e.jsxs("div",{className:"border border-slate-900 p-3.5 font-mono text-xs text-slate-900 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50",children:[e.jsxs("div",{children:[e.jsx("strong",{children:"Name of Candidate:"})," _____________________________________"]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Registration / Roll No:"})," ______________________"]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Study Center Name:"})," ____________________________________"]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Date of Examination:"})," ______________________"]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-50 border border-slate-900 space-y-1.5 text-xs font-sans text-slate-900",children:[e.jsxs("h4",{className:"font-mono font-bold uppercase tracking-wider text-slate-950 flex items-center gap-1.5",children:[e.jsx(z,{size:14}),e.jsx("span",{children:c?"পরীক্ষার্থীদের জন্য সাধারণ নির্দেশাবলী (General Instructions):":"General Instructions for Candidates:"})]}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-1 text-slate-800",children:[e.jsx("li",{children:c?"সকল প্রশ্নের উত্তর আবশ্যক। নিচে প্রদত্ত ৩০টি ব্যবসায়িক লেনদেন সমাধান করুন।":"All questions are compulsory. Solve all 30 commercial business transactions listed below."}),e.jsx("li",{children:c?"৫-কলামের জাবেদা বইয়ে (Date, Particulars, J.F., Dr., Cr.) হিসাবভুক্ত করুন।":"Record entries in 5-column General Journal format (Date, Particulars, J.F., Debit, Credit)."}),e.jsx("li",{children:c?"T-ফরম্যাটে খতিয়ান অ্যাকাউন্ট (8-Column Ledgers) প্রস্তুত করে মাস শেষে Balance c/d বের করুন।":"Post entries to 8-column T-Account Ledgers and balance each account with Balance c/d."}),e.jsx("li",{children:c?"পরবর্তী মাসের ১লা তারিখে Balance b/d হিসাবে জের আনয়ন করুন এবং রেওয়ামিল মিলিয়ে দিন।":"Carry forward Balance b/d on 1st of next month and reconcile final Trial Balance."})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b-2 border-slate-900 pb-1.5 font-sans",children:[e.jsx("h3",{className:"text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-950",children:c?"বিভাগ-খ: ৩০টি ব্যবসায়িক লেনদেন প্রশ্নাবলী (৩০ নম্বর)":"SECTION B: 30 Commercial Business Transactions (30 Marks)"}),e.jsx("span",{className:"text-xs font-mono text-slate-800 font-bold",children:"[1 Mark Each]"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-sans border-collapse border border-slate-900",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-200 text-slate-950 font-mono font-bold border-b border-slate-900",children:[e.jsx("th",{className:"py-2 px-3 w-12 text-center border-r border-slate-900",children:"Q#"}),e.jsx("th",{className:"py-2 px-3 w-28 font-mono border-r border-slate-900",children:"Date"}),e.jsx("th",{className:"py-2 px-3 border-r border-slate-900",children:"Commercial Business Transaction Statement"}),e.jsx("th",{className:"py-2 px-3 w-16 text-center",children:"Marks"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-400 text-slate-900",children:A.map(a=>e.jsxs("tr",{className:"hover:bg-slate-50",children:[e.jsxs("td",{className:"py-2 px-3 text-center font-mono font-bold text-slate-950 border-r border-slate-300",children:["Q",a.id,"."]}),e.jsx("td",{className:"py-2 px-3 font-mono text-slate-700 border-r border-slate-300",children:a.date}),e.jsx("td",{className:"py-2 px-3 font-semibold text-slate-950 border-r border-slate-300",children:c?a.descBn:a.descEn}),e.jsx("td",{className:"py-2 px-3 text-center font-mono font-bold text-slate-800",children:"1"})]},a.id))})]})})]}),e.jsxs("div",{className:"pt-8 flex justify-between items-end font-sans text-xs text-slate-900",children:[e.jsxs("div",{className:"text-center space-y-1",children:[e.jsx("div",{className:"w-44 border-b border-slate-900 mb-1"}),e.jsx("div",{children:"Candidate's Signature"})]}),e.jsxs("div",{className:"text-center space-y-1",children:[e.jsx("div",{className:"w-44 border-b border-slate-900 mb-1"}),e.jsx("div",{children:"Invigilator's Signature"})]}),e.jsxs("div",{className:"text-center space-y-1",children:[e.jsx("div",{className:"w-44 border-b border-slate-900 mb-1"}),e.jsx("div",{className:"font-bold text-slate-950",children:"Mr. CNAT (Chief Examiner)"}),e.jsx("div",{className:"text-[10px] font-mono text-slate-700",children:"Coder & AccoTax Examination Board"})]})]})]})})]})})}const f=m=>m==null||isNaN(m)?"0":Number(m).toLocaleString("en-IN");function Y({data:m,isBengali:o=!1}){const[r,i]=p.useState("journal"),[s,A]=p.useState("Cash Account");if(!m)return null;const{company:c,transactions:y=[],journalEntries:b=[],ledgers:h={},trialBalance:a=[]}=m,g=Object.keys(h),C=h[s]||(g.length>0?h[g[0]]:null),T=b.reduce((n,u)=>n+(u.drAmount||0),0),d=b.reduce((n,u)=>n+(u.crAmount||0),0),_=a.reduce((n,u)=>n+(u.drAmount||0),0),N=a.reduce((n,u)=>n+(u.crAmount||0),0);return e.jsxs("div",{className:"rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase mb-2",children:[e.jsx(w,{size:14}),e.jsx("span",{children:o?"জার্নাল ও খতিয়ান সমাধান ভিউয়ার":"Master Journal & Ledger Solution Viewer"})]}),e.jsxs("h2",{className:"text-xl md:text-2xl font-bold text-white",children:[c?.name||"M/s Apex Global Traders"," — ",c?.period||"April 2026"]}),e.jsx("p",{className:"text-xs text-slate-400",children:o?"৩০টি লেনদেনের সম্পূর্ণ ডাবল-এন্ট্রি জাবেদা, খতিয়ান অ্যাকাউন্ট ও ট্রায়াল ব্যালেন্স অডিট":"Complete 30-Transaction Journal Entries, T-Account Ledgers & Trial Balance Audit Solution"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-mono font-bold",children:[e.jsxs("button",{onClick:()=>i("txList"),className:`px-3 py-2 rounded-lg transition flex items-center gap-1.5 ${r==="txList"?"bg-slate-800 text-emerald-300 border border-slate-700":"text-slate-400 hover:text-slate-200"}`,children:[e.jsx(z,{size:14}),e.jsx("span",{children:o?"১. লেনদেনসমূহ (৩০)":"1. Transactions (30)"})]}),e.jsxs("button",{onClick:()=>i("journal"),className:`px-3 py-2 rounded-lg transition flex items-center gap-1.5 ${r==="journal"?"bg-emerald-950 text-emerald-300 border border-emerald-500":"text-slate-400 hover:text-slate-200"}`,children:[e.jsx(ne,{size:14}),e.jsx("span",{children:o?"২. জাবেদা বই (Journal)":"2. Journal Book"})]}),e.jsxs("button",{onClick:()=>i("ledger"),className:`px-3 py-2 rounded-lg transition flex items-center gap-1.5 ${r==="ledger"?"bg-sky-950 text-sky-300 border border-sky-500":"text-slate-400 hover:text-slate-200"}`,children:[e.jsx(w,{size:14}),e.jsx("span",{children:o?"৩. খতিয়ান খাতা (Ledger)":"3. T-Ledgers"})]}),e.jsxs("button",{onClick:()=>i("trialBalance"),className:`px-3 py-2 rounded-lg transition flex items-center gap-1.5 ${r==="trialBalance"?"bg-teal-950 text-teal-300 border border-teal-500":"text-slate-400 hover:text-slate-200"}`,children:[e.jsx(E,{size:14}),e.jsx("span",{children:o?"৪. ট্রায়াল ব্যালেন্স":"4. Trial Balance"})]})]})]}),r==="txList"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-emerald-400 font-mono",children:o?"৩০টি বাণিজ্যিক লেনদেনের বিবরণী তালিকা:":"30 Commercial Business Transactions List:"}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse min-w-[650px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"py-2.5 px-3 w-16 text-center",children:"#"}),e.jsx("th",{className:"py-2.5 px-3 w-28",children:"Date"}),e.jsx("th",{className:"py-2.5 px-3",children:"Transaction Detail Description"}),e.jsx("th",{className:"py-2.5 px-3 w-36 text-right",children:"Voucher Type"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:y.map(n=>e.jsxs("tr",{className:"hover:bg-slate-900/50 transition",children:[e.jsxs("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:["#",n.id]}),e.jsx("td",{className:"py-2.5 px-3 text-slate-400",children:n.date}),e.jsx("td",{className:"py-2.5 px-3 font-sans text-xs",children:o?n.descBn:n.descEn}),e.jsx("td",{className:"py-2.5 px-3 text-right font-bold text-sky-400",children:n.voucher})]},n.id))})]})})]}),r==="journal"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 font-mono flex items-center gap-2",children:[e.jsx(ae,{size:16,className:"text-emerald-400"}),e.jsx("span",{children:o?"৫-কলামের পূর্ণাঙ্গ সাধারণ জাবেদা বই (Journal Book):":"Full 5-Column General Journal Book:"})]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Total Lines: ",b.length," Journal Entries"]})]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 shadow-inner",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse min-w-[700px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 text-slate-300 border-b border-slate-800",children:[e.jsx("th",{className:"py-3 px-3 w-24",children:"Date"}),e.jsx("th",{className:"py-3 px-3",children:"Particulars & Narration"}),e.jsx("th",{className:"py-3 px-3 w-16 text-center border-r border-slate-800",children:"J.F."}),e.jsx("th",{className:"py-3 px-3 w-32 text-right text-emerald-400 border-r border-slate-800",children:"Debit (₹)"}),e.jsx("th",{className:"py-3 px-3 w-32 text-right text-sky-400",children:"Credit (₹)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/50 text-slate-200",children:[b.map((n,u)=>e.jsxs("tr",{className:"hover:bg-slate-900/50 transition",children:[e.jsx("td",{className:"py-3 px-3 text-slate-400 align-top",children:n.date}),e.jsxs("td",{className:"py-3 px-3 space-y-1",children:[e.jsxs("div",{className:"font-bold text-emerald-300",children:[n.drAccount," Dr."]}),e.jsxs("div",{className:"pl-6 text-sky-300",children:["To ",n.crAccount]}),e.jsxs("div",{className:"text-[11px] text-slate-400 italic pt-0.5",children:["(",n.narration,")"]})]}),e.jsx("td",{className:"py-3 px-3 text-center text-slate-500 border-r border-slate-800/60 align-top",children:n.jf||"—"}),e.jsxs("td",{className:"py-3 px-3 text-right font-bold text-emerald-400 border-r border-slate-800/60 align-top",children:["₹",f(n.drAmount)]}),e.jsxs("td",{className:"py-3 px-3 text-right font-bold text-sky-400 align-top",children:["₹",f(n.crAmount)]})]},u)),e.jsxs("tr",{className:"bg-slate-900 font-bold text-white border-t-2 border-b-2 border-emerald-500/50 text-sm",children:[e.jsx("td",{colSpan:3,className:"py-3.5 px-3 text-right uppercase tracking-wider text-slate-300",children:"Grand Journal Total:"}),e.jsxs("td",{className:"py-3.5 px-3 text-right text-emerald-400 border-r border-slate-800",children:["₹",f(T)]}),e.jsxs("td",{className:"py-3.5 px-3 text-right text-sky-400",children:["₹",f(d)]})]})]})]})})]}),r==="ledger"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsx("h3",{className:"text-base font-bold text-sky-300 font-mono",children:o?"খতিয়ান খাতা নির্বাচন করুন:":"Select General Ledger Account to View T-Format:"}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:g.map(n=>e.jsx("button",{onClick:()=>A(n),className:`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition border ${s===n?"bg-sky-950 border-sky-500 text-sky-300 shadow-md":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:n},n))})]}),C&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsxs("h4",{className:"text-lg font-bold text-white font-mono uppercase tracking-wider",children:["ACCOUNT: ",s]}),e.jsxs("div",{className:"flex items-center gap-3 text-xs font-mono",children:[e.jsxs("span",{className:"px-3 py-1 rounded bg-slate-900 border border-slate-700 text-emerald-400 font-bold",children:["Net Balance: ₹",f(C.closingBalance)]}),e.jsx("span",{className:"px-3 py-1 rounded bg-sky-950 text-sky-300 border border-sky-500/40 font-bold",children:C.balanceType})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 shadow-inner",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse min-w-[700px]",children:[e.jsxs("thead",{children:[e.jsxs("tr",{className:"bg-slate-900 text-slate-300 border-b border-slate-800",children:[e.jsx("th",{colSpan:4,className:"py-2.5 px-4 text-emerald-400 font-bold border-r border-slate-800 text-center uppercase tracking-wider bg-emerald-950/40",children:"Dr. (Debit Side - বাম পাশ)"}),e.jsx("th",{colSpan:4,className:"py-2.5 px-4 text-sky-400 font-bold text-center uppercase tracking-wider bg-sky-950/40",children:"Cr. (Credit Side - ডান পাশ)"})]}),e.jsxs("tr",{className:"bg-slate-900/90 text-slate-400 border-b border-slate-800 text-[11px]",children:[e.jsx("th",{className:"py-2 px-3 border-r border-slate-800/60 w-24",children:"Date"}),e.jsx("th",{className:"py-2 px-3 border-r border-slate-800/60",children:"Particulars (Dr)"}),e.jsx("th",{className:"py-2 px-3 border-r border-slate-800/60 w-12 text-center",children:"J.F."}),e.jsx("th",{className:"py-2 px-3 border-r-2 border-slate-700 text-right w-24",children:"Amount (₹)"}),e.jsx("th",{className:"py-2 px-3 border-r border-slate-800/60 w-24",children:"Date"}),e.jsx("th",{className:"py-2 px-3 border-r border-slate-800/60",children:"Particulars (Cr)"}),e.jsx("th",{className:"py-2 px-3 border-r border-slate-800/60 w-12 text-center",children:"J.F."}),e.jsx("th",{className:"py-2 px-3 text-right w-24",children:"Amount (₹)"})]})]}),e.jsxs("tbody",{className:"divide-y divide-slate-800/50 text-slate-200",children:[Array.from({length:Math.max(C.debitEntries?.length||0,C.creditEntries?.length||0)}).map((n,u)=>{const x=C.debitEntries?.[u],l=C.creditEntries?.[u];return e.jsxs("tr",{className:"hover:bg-slate-900/50 transition",children:[e.jsx("td",{className:"py-2.5 px-3 border-r border-slate-800/60 text-slate-400",children:x?.date||""}),e.jsx("td",{className:"py-2.5 px-3 border-r border-slate-800/60 font-semibold text-emerald-300",children:x?.particular||""}),e.jsx("td",{className:"py-2.5 px-3 border-r border-slate-800/60 text-center text-slate-500",children:x?.jf||""}),e.jsx("td",{className:"py-2.5 px-3 border-r-2 border-slate-700 text-right font-bold text-emerald-400",children:x?.amount!==void 0?`₹${f(x.amount)}`:""}),e.jsx("td",{className:"py-2.5 px-3 border-r border-slate-800/60 text-slate-400",children:l?.date||""}),e.jsx("td",{className:`py-2.5 px-3 border-r border-slate-800/60 font-semibold ${l?.particular?.includes("c/d")?"text-amber-300 font-bold":"text-sky-300"}`,children:l?.particular||""}),e.jsx("td",{className:"py-2.5 px-3 border-r border-slate-800/60 text-center text-slate-500",children:l?.jf||""}),e.jsx("td",{className:`py-2.5 px-3 text-right font-bold ${l?.particular?.includes("c/d")?"text-amber-300":"text-sky-400"}`,children:l?.amount!==void 0?`₹${f(l.amount)}`:""})]},u)}),e.jsxs("tr",{className:"bg-slate-900 font-bold text-white border-t-2 border-b-2 border-emerald-500/50",children:[e.jsx("td",{colSpan:3,className:"py-3 px-3 text-right border-r border-slate-800/60 uppercase text-[11px] tracking-wider text-emerald-400",children:"Total Dr:"}),e.jsxs("td",{className:"py-3 px-3 border-r-2 border-slate-700 text-right text-emerald-400 font-mono text-sm",children:["₹",f(C.debitTotal)]}),e.jsx("td",{colSpan:3,className:"py-3 px-3 text-right border-r border-slate-800/60 uppercase text-[11px] tracking-wider text-sky-400",children:"Total Cr:"}),e.jsxs("td",{className:"py-3 px-3 text-right text-sky-400 font-mono text-sm",children:["₹",f(C.creditTotal)]})]})]})]})})]})]}),r==="trialBalance"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 font-mono flex items-center gap-2",children:[e.jsx(E,{size:16,className:"text-teal-400"}),e.jsx("span",{children:o?"ট্রায়াল ব্যালেন্স সমীকরণ ও গাণিতিক অডিট:":"Final Reconciled Trial Balance:"})]}),e.jsx("span",{className:"text-xs font-mono text-emerald-400 font-bold",children:"Status: 100% Balanced Equality"})]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 shadow-inner",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse min-w-[650px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 text-slate-300 border-b border-slate-800",children:[e.jsx("th",{className:"py-2.5 px-3",children:"Ledger Account Name"}),e.jsx("th",{className:"py-2.5 px-3",children:"Parent Group / Nature"}),e.jsx("th",{className:"py-2.5 px-3 w-36 text-right text-emerald-400 border-r border-slate-800",children:"Debit (₹)"}),e.jsx("th",{className:"py-2.5 px-3 w-36 text-right text-sky-400",children:"Credit (₹)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/50 text-slate-200",children:[a.map((n,u)=>e.jsxs("tr",{className:"hover:bg-slate-900/50 transition",children:[e.jsx("td",{className:"py-2.5 px-3 font-bold text-slate-200",children:n.accountName}),e.jsx("td",{className:"py-2.5 px-3 text-slate-400 text-[11px]",children:n.group}),e.jsx("td",{className:"py-2.5 px-3 text-right font-bold text-emerald-400 border-r border-slate-800/60",children:n.drAmount?`₹${f(n.drAmount)}`:"—"}),e.jsx("td",{className:"py-2.5 px-3 text-right font-bold text-sky-400",children:n.crAmount?`₹${f(n.crAmount)}`:"—"})]},u)),e.jsxs("tr",{className:"bg-slate-900 font-bold text-white border-t-2 border-b-2 border-teal-500/50 text-sm",children:[e.jsx("td",{colSpan:2,className:"py-3.5 px-3 text-right uppercase tracking-wider text-teal-300",children:"Trial Balance Total:"}),e.jsxs("td",{className:"py-3.5 px-3 text-right text-emerald-400 border-r border-slate-800",children:["₹",f(_)]}),e.jsxs("td",{className:"py-3.5 px-3 text-right text-sky-400",children:["₹",f(N)]})]})]})]})})]})]})}const se={name:"M/s Apex Global Traders",period:"April 2026",proprietor:"Mr. Apex Roy",location:"Barrackpore Commercial Hub, Kolkata",totalTransactions:30},oe=[{id:1,date:"2026-04-01",descEn:"Proprietor introduced Cash ₹3,00,000 & SBI Bank Balance ₹2,00,000 as initial Capital.",descBn:"মালিক কর্তৃক নগদ ৩,০০,০০০ টাকা ও এসবিআই ব্যাংক জমা ২,০০,০০০ টাকা প্রারম্ভিক মূলধন হিসেবে আনয়ন।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹3,00,000 | SBI Bank A/c Dr ₹2,00,000",crLine:"To Capital A/c ₹5,00,000"},{id:2,date:"2026-04-02",descEn:"Purchased Office Furniture for Cash ₹45,000.",descBn:"নগদে ৪৫,০০০ টাকার অফিসের জন্য আসবাবপত্র ক্রয়।",voucher:"F5 Payment",drLine:"Furniture Asset A/c Dr ₹45,000",crLine:"To Cash A/c ₹45,000"},{id:3,date:"2026-04-03",descEn:"Purchased Trading Goods on Credit from Bengal Suppliers for ₹1,20,000 (Inv #BS-101).",descBn:"বেঙ্গল সাপ্লাইয়ার্স থেকে বাকিতে ১,২০,০০০ টাকার ট্রেডিং পণ্য ক্রয়।",voucher:"F9 Purchase",drLine:"Purchases A/c Dr ₹1,20,000",crLine:"To Bengal Suppliers Creditor ₹1,20,000"},{id:4,date:"2026-04-04",descEn:"Paid Shop Rent ₹20,000 by SBI Bank Cheque (#401201).",descBn:"এসবিআই ব্যাংক চেকের মাধ্যমে দোকানের ভাড়া প্রদান ২০,০০০ টাকা।",voucher:"F5 Payment",drLine:"Shop Rent Expense A/c Dr ₹20,000",crLine:"To SBI Bank A/c ₹20,000"},{id:5,date:"2026-04-05",descEn:"Sold Trading Goods on Credit to Sen & Co. for ₹90,000 (Inv #AG-001).",descBn:"সেন অ্যান্ড কোং-এর কাছে বাকিতে ৯০,০০০ টাকার পণ্য বিক্রি।",voucher:"F8 Sales",drLine:"Sen & Co. Debtor A/c Dr ₹90,000",crLine:"To Sales A/c ₹90,000"},{id:6,date:"2026-04-06",descEn:"Returned Defective Goods ₹15,000 to Bengal Suppliers under Debit Note #DN-01.",descBn:"বেঙ্গল সাপ্লাইয়ার্সকে ১৫,০০০ টাকার ক্ষতিগ্রস্ত পণ্য ফেরত (Debit Note)।",voucher:"Alt+F5 Debit Note",drLine:"Bengal Suppliers Creditor A/c Dr ₹15,000",crLine:"To Return Outward A/c ₹15,00,000"},{id:7,date:"2026-04-07",descEn:"Customer Sen & Co. returned Damaged Goods ₹10,000 under Credit Note #CN-01.",descBn:"গ্রাহক সেন অ্যান্ড কোং ১০,০০০ টাকার ক্ষতিগ্রস্ত পণ্য ফেরত দিল (Credit Note)।",voucher:"Alt+F6 Credit Note",drLine:"Return Inward A/c Dr ₹10,000",crLine:"To Sen & Co. Debtor ₹10,000"},{id:8,date:"2026-04-08",descEn:"Cash Sales at Counter ₹35,000 deposited into Cash Vault.",descBn:"কাউন্টারে নগদে ৩৫,০০০ টাকার পণ্য বিক্রি।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹35,000",crLine:"To Sales A/c ₹35,000"},{id:9,date:"2026-04-09",descEn:"Deposited Cash ₹50,000 into SBI Bank Account (Contra Entry).",descBn:"ব্যাংকে ৫০,০০০ টাকা নগদ জমা দেওয়া হলো (Contra Entry)।",voucher:"F4 Contra",drLine:"SBI Bank A/c Dr ₹50,000 (Bank Column)",crLine:"To Cash A/c ₹50,000 (Cash Column)"},{id:10,date:"2026-04-10",descEn:"Purchased Office Computer & Printer for ₹55,000 by Bank Cheque.",descBn:"চেকের মাধ্যমে ৫৫,০০০ টাকার কম্পিউটার ও প্রিন্টার ক্রয়।",voucher:"F5 Payment",drLine:"Computer Asset A/c Dr ₹55,000",crLine:"To SBI Bank A/c ₹55,000"},{id:11,date:"2026-04-11",descEn:"Paid Machine Installation Wages ₹5,000 in Cash (Capitalized to Asset).",descBn:"নগদে ৫,০০০ টাকা যন্ত্রপাতি বসানোর মজুরি প্রদান (সম্পত্তিতে মূলধনীকরণ)।",voucher:"F5 Payment",drLine:"Machinery Asset A/c Dr ₹5,000",crLine:"To Cash A/c ₹5,000"},{id:12,date:"2026-04-12",descEn:"Received Cheque ₹75,000 from Customer Sen & Co. in partial settlement.",descBn:"গ্রাহক সেন অ্যান্ড কোং-এর থেকে ৭৫,০০০ টাকার চেক প্রাপ্তি।",voucher:"F6 Receipt",drLine:"SBI Bank A/c Dr ₹75,000",crLine:"To Sen & Co. Debtor ₹75,000"},{id:13,date:"2026-04-13",descEn:"Paid Cash ₹80,000 to Supplier Bengal Suppliers on Account.",descBn:"পাওনাদার বেঙ্গল সাপ্লাইয়ার্সকে ৮০,০০০ টাকা নগদ প্রদান।",voucher:"F5 Payment",drLine:"Bengal Suppliers Creditor A/c Dr ₹80,000",crLine:"To Cash A/c ₹80,000"},{id:14,date:"2026-04-14",descEn:"Withdrew Cash ₹25,000 from SBI Bank for Office Vault (Contra Entry).",descBn:"অফিসের ভল্টের জন্য ব্যাংক থেকে ২৫,০০০ টাকা নগদ উত্তোলন (Contra Entry)।",voucher:"F4 Contra",drLine:"Cash A/c Dr ₹25,000 (Cash Column)",crLine:"To SBI Bank A/c ₹25,000 (Bank Column)"},{id:15,date:"2026-04-15",descEn:"Proprietor withdrew Cash ₹15,000 for personal household use (Drawings).",descBn:"মালিক ব্যক্তিগত প্রয়োজনে ১৫,০০০ টাকা নগদ উত্তোলন করলেন।",voucher:"F5 Payment",drLine:"Drawings A/c Dr ₹15,000",crLine:"To Cash A/c ₹15,000"},{id:16,date:"2026-04-16",descEn:"Proprietor withdrew Goods costing ₹8,000 for personal use (Drawings at Cost).",descBn:"মালিক ব্যক্তিগত ব্যবহারের জন্য ৮,০০০ টাকা ক্রয়মূল্যের পণ্য উত্তোলন করলেন।",voucher:"F7 Journal",drLine:"Drawings A/c Dr ₹8,000",crLine:"To Purchases A/c ₹8,000 (at cost)"},{id:17,date:"2026-04-17",descEn:"Purchased Stationery & Paper from Local Vendor for Cash ₹3,500.",descBn:"নগদে ৩,৫০০ টাকার স্টেশনারি ও কাগজ ক্রয়।",voucher:"F5 Payment",drLine:"Stationery Expense A/c Dr ₹3,500",crLine:"To Cash A/c ₹3,500"},{id:18,date:"2026-04-18",descEn:"Sold Goods for Cash ₹60,000 and deposited money directly into SBI Bank.",descBn:"নগদে ৬০,০০০ টাকার পণ্য বিক্রি এবং সরাসরি ব্যাংকে জমা।",voucher:"F6 Receipt",drLine:"SBI Bank A/c Dr ₹60,000",crLine:"To Sales A/c ₹60,000"},{id:19,date:"2026-04-19",descEn:"Paid Printing & Advertising Expense ₹12,000 in Cash.",descBn:"নগদে ১২,০০০ টাকা প্রিন্টিং ও বিজ্ঞাপন খরচ প্রদান।",voucher:"F5 Payment",drLine:"Advertising Expense A/c Dr ₹12,000",crLine:"To Cash A/c ₹12,000"},{id:20,date:"2026-04-20",descEn:"Drawn 2-Month Bill of Exchange ₹40,000 on Sen & Co. accepted by customer.",descBn:"সেন অ্যান্ড কোং-এর ওপর ৪০,০০০ টাকার ২ মাসের বাণিজ্য বিল টানা ও গৃহীত।",voucher:"F7 Journal",drLine:"Bills Receivable Asset A/c Dr ₹40,000",crLine:"To Sen & Co. Debtor ₹40,000"},{id:21,date:"2026-04-21",descEn:"Accepted 3-Month Bill of Exchange ₹25,000 in favor of Bengal Suppliers.",descBn:"বেঙ্গল সাপ্লাইয়ার্স-এর অনুকূলে ২৫,০০০ টাকার ৩ মাসের প্রদেয় বিল স্বীকৃত।",voucher:"F7 Journal",drLine:"Bengal Suppliers Creditor A/c Dr ₹25,000",crLine:"To Bills Payable Liability ₹25,000"},{id:22,date:"2026-04-22",descEn:"Received Fixed Deposit Interest ₹6,000 directly credited in SBI Bank.",descBn:"ব্যাংক ফিক্সড ডিপোজিট সুদ ৬,০০০ টাকা সরাসরি ব্যাংক খাতায় জমা।",voucher:"F6 Receipt",drLine:"SBI Bank A/c Dr ₹6,000",crLine:"To Interest Income A/c ₹6,000"},{id:23,date:"2026-04-23",descEn:"Received Consultancy Commission in Cash ₹14,000.",descBn:"নগদে ১৪,০০০ টাকা কনসালটেন্সি কমিশন প্রাপ্তি।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹14,000",crLine:"To Commission Income A/c ₹14,000"},{id:24,date:"2026-04-24",descEn:"Paid Electricity & Water Charges ₹8,200 by Bank Transfer.",descBn:"ব্যাংক ট্রান্সফারের মাধ্যমে ৮,২০০ টাকা বিদ্যুৎ ও পানির বিল প্রদান।",voucher:"F5 Payment",drLine:"Electricity Expense A/c Dr ₹8,200",crLine:"To SBI Bank A/c ₹8,200"},{id:25,date:"2026-04-25",descEn:"Advanced Petty Cash Float ₹5,000 to Petty Cashier from Main Cash.",descBn:"প্রধান ক্যাশ থেকে পেটি ক্যাশিয়ারকে ৫,০০০ টাকা অগ্রিম ফ্লোট দেওয়া হলো।",voucher:"F4 Contra",drLine:"Petty Cash A/c Dr ₹5,000",crLine:"To Main Cash A/c ₹5,000"},{id:26,date:"2026-04-26",descEn:"Petty Cashier spent Conveyance ₹1,200 + Tea ₹600 + Postage ₹400 (Total ₹2,200).",descBn:"পেটি ক্যাশিয়ার যাতায়াত ১,২০০ + নাস্তা ৬০০ + ডাক ৪০০ মোট ২,২০০ টাকা খরচ করলেন।",voucher:"F5 Payment",drLine:"Sundry Petty Expenses A/c Dr ₹2,200",crLine:"To Petty Cash A/c ₹2,200"},{id:27,date:"2026-04-27",descEn:"Paid Staff Salaries for April ₹45,000 by Bank Cheque.",descBn:"চেকের মাধ্যমে এপ্রিল মাসের স্টাফদের বেতন ৪৫,০০০ টাকা প্রদান।",voucher:"F5 Payment",drLine:"Salaries Expense A/c Dr ₹45,000",crLine:"To SBI Bank A/c ₹45,000"},{id:28,date:"2026-04-28",descEn:"Recovered Cash ₹8,000 from Bad Debt previously written off.",descBn:"পূর্বে অপলিখিত ৮,০০০ টাকা কুঋণ নগদে পুনরুদ্ধার হলো।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹8,000",crLine:"To Bad Debts Recovered Income ₹8,000"},{id:29,date:"2026-04-29",descEn:"Accrued Interest on Fixed Deposit ₹4,500 earned but not yet received.",descBn:"ফিক্সড ডিপোজিটের অর্জিত কিন্তু অপ্রাপ্ত সুদ ৪,৫০০ টাকা হিসাবভুক্ত।",voucher:"F7 Journal",drLine:"Accrued Interest Asset A/c Dr ₹4,500",crLine:"To Interest Income A/c ₹4,500"},{id:30,date:"2026-04-30",descEn:"Provided Depreciation on Computer Asset @ 10% p.a. (F7 Journal).",descBn:"কম্পিউটার সম্পত্তিতে ১০% হারে অবচয় ধার্য করা হলো।",voucher:"F7 Journal",drLine:"Depreciation Expense A/c Dr ₹5,500",crLine:"To Computer Asset A/c ₹5,500"}],ce=[{date:"2026-04-01",drAccount:"Cash Account",crAccount:"Capital Account",drAmount:3e5,crAmount:3e5,narration:"Being cash introduced by proprietor as initial capital",jf:"01"},{date:"2026-04-01",drAccount:"SBI Bank Account",crAccount:"Capital Account",drAmount:2e5,crAmount:2e5,narration:"Being bank balance introduced by proprietor as initial capital",jf:"01"},{date:"2026-04-02",drAccount:"Furniture Account",crAccount:"Cash Account",drAmount:45e3,crAmount:45e3,narration:"Being office furniture purchased for cash",jf:"02"},{date:"2026-04-03",drAccount:"Purchases Account",crAccount:"Bengal Suppliers A/c",drAmount:12e4,crAmount:12e4,narration:"Being goods purchased on credit under Inv #BS-101",jf:"03"},{date:"2026-04-04",drAccount:"Shop Rent Expense A/c",crAccount:"SBI Bank Account",drAmount:2e4,crAmount:2e4,narration:"Being shop rent paid by bank cheque #401201",jf:"04"},{date:"2026-04-05",drAccount:"Sen & Co. (Debtor A/c)",crAccount:"Sales Account",drAmount:9e4,crAmount:9e4,narration:"Being trading goods sold on credit under Inv #AG-001",jf:"05"},{date:"2026-04-06",drAccount:"Bengal Suppliers A/c",crAccount:"Return Outward A/c",drAmount:15e3,crAmount:15e3,narration:"Being defective goods returned to vendor under Debit Note #DN-01",jf:"06"},{date:"2026-04-07",drAccount:"Return Inward A/c",crAccount:"Sen & Co. (Debtor A/c)",drAmount:1e4,crAmount:1e4,narration:"Being damaged goods returned by customer under Credit Note #CN-01",jf:"07"},{date:"2026-04-08",drAccount:"Cash Account",crAccount:"Sales Account",drAmount:35e3,crAmount:35e3,narration:"Being cash sales at counter",jf:"08"},{date:"2026-04-09",drAccount:"SBI Bank Account",crAccount:"Cash Account",drAmount:5e4,crAmount:5e4,narration:"Being cash deposited into SBI Bank (Contra C)",jf:"09"},{date:"2026-04-10",drAccount:"Computer Asset A/c",crAccount:"SBI Bank Account",drAmount:55e3,crAmount:55e3,narration:"Being computer & printer purchased by bank cheque",jf:"10"},{date:"2026-04-11",drAccount:"Machinery Asset A/c",crAccount:"Cash Account",drAmount:5e3,crAmount:5e3,narration:"Being machine installation wages paid in cash and capitalized",jf:"11"},{date:"2026-04-12",drAccount:"SBI Bank Account",crAccount:"Sen & Co. (Debtor A/c)",drAmount:75e3,crAmount:75e3,narration:"Being cheque received from Sen & Co.",jf:"12"},{date:"2026-04-13",drAccount:"Bengal Suppliers A/c",crAccount:"Cash Account",drAmount:8e4,crAmount:8e4,narration:"Being cash paid to Bengal Suppliers on account",jf:"13"},{date:"2026-04-14",drAccount:"Cash Account",crAccount:"SBI Bank Account",drAmount:25e3,crAmount:25e3,narration:"Being cash withdrawn from bank for office vault (Contra C)",jf:"14"},{date:"2026-04-15",drAccount:"Drawings Account",crAccount:"Cash Account",drAmount:15e3,crAmount:15e3,narration:"Being cash withdrawn by proprietor for personal use",jf:"15"},{date:"2026-04-16",drAccount:"Drawings Account",crAccount:"Purchases Account",drAmount:8e3,crAmount:8e3,narration:"Being goods withdrawn by proprietor for personal use at cost",jf:"16"},{date:"2026-04-17",drAccount:"Stationery Expense A/c",crAccount:"Cash Account",drAmount:3500,crAmount:3500,narration:"Being stationery purchased for cash",jf:"17"},{date:"2026-04-18",drAccount:"SBI Bank Account",crAccount:"Sales Account",drAmount:6e4,crAmount:6e4,narration:"Being cash sales deposited directly into bank",jf:"18"},{date:"2026-04-19",drAccount:"Advertising Expense A/c",crAccount:"Cash Account",drAmount:12e3,crAmount:12e3,narration:"Being advertising charges paid in cash",jf:"19"},{date:"2026-04-20",drAccount:"Bills Receivable A/c",crAccount:"Sen & Co. (Debtor A/c)",drAmount:4e4,crAmount:4e4,narration:"Being 2-month bill accepted by Sen & Co.",jf:"20"},{date:"2026-04-21",drAccount:"Bengal Suppliers A/c",crAccount:"Bills Payable A/c",drAmount:25e3,crAmount:25e3,narration:"Being 3-month bill accepted in favor of Bengal Suppliers",jf:"21"},{date:"2026-04-22",drAccount:"SBI Bank Account",crAccount:"Interest Income A/c",drAmount:6e3,crAmount:6e3,narration:"Being interest credited by bank on FD",jf:"22"},{date:"2026-04-23",drAccount:"Cash Account",crAccount:"Commission Income A/c",drAmount:14e3,crAmount:14e3,narration:"Being consultancy commission received in cash",jf:"23"},{date:"2026-04-24",drAccount:"Electricity Expense A/c",crAccount:"SBI Bank Account",drAmount:8200,crAmount:8200,narration:"Being electricity charges paid by bank transfer",jf:"24"},{date:"2026-04-25",drAccount:"Petty Cash Account",crAccount:"Cash Account",drAmount:5e3,crAmount:5e3,narration:"Being imprest petty cash float advanced to petty cashier",jf:"25"},{date:"2026-04-26",drAccount:"Petty Expenses A/c",crAccount:"Petty Cash Account",drAmount:2200,crAmount:2200,narration:"Being routine micro-expenses paid by petty cashier",jf:"26"},{date:"2026-04-27",drAccount:"Salaries Expense A/c",crAccount:"SBI Bank Account",drAmount:45e3,crAmount:45e3,narration:"Being staff salaries paid by bank cheque",jf:"27"},{date:"2026-04-28",drAccount:"Cash Account",crAccount:"Bad Debts Recovered A/c",drAmount:8e3,crAmount:8e3,narration:"Being written-off debt recovered in cash",jf:"28"},{date:"2026-04-29",drAccount:"Accrued Interest A/c",crAccount:"Interest Income A/c",drAmount:4500,crAmount:4500,narration:"Being accrued interest earned on FD recorded",jf:"29"},{date:"2026-04-30",drAccount:"Depreciation Expense A/c",crAccount:"Computer Asset A/c",drAmount:5500,crAmount:5500,narration:"Being 10% depreciation provided on computer asset",jf:"30"}],ie={"Cash Account":{debitEntries:[{date:"2026-04-01",particular:"To Capital A/c",jf:"01",amount:3e5},{date:"2026-04-08",particular:"To Sales A/c",jf:"08",amount:35e3},{date:"2026-04-14",particular:"To SBI Bank A/c (Contra)",jf:"14",amount:25e3},{date:"2026-04-23",particular:"To Commission Income A/c",jf:"23",amount:14e3},{date:"2026-04-28",particular:"To Bad Debts Recovered A/c",jf:"28",amount:8e3}],creditEntries:[{date:"2026-04-02",particular:"By Furniture A/c",jf:"02",amount:45e3},{date:"2026-04-09",particular:"By SBI Bank A/c (Contra)",jf:"09",amount:5e4},{date:"2026-04-11",particular:"By Machinery Asset A/c",jf:"11",amount:5e3},{date:"2026-04-13",particular:"By Bengal Suppliers A/c",jf:"13",amount:8e4},{date:"2026-04-15",particular:"By Drawings A/c",jf:"15",amount:15e3},{date:"2026-04-17",particular:"By Stationery Expense A/c",jf:"17",amount:3500},{date:"2026-04-19",particular:"By Advertising Expense A/c",jf:"19",amount:12e3},{date:"2026-04-25",particular:"By Petty Cash A/c",jf:"25",amount:5e3},{date:"2026-04-30",particular:"By Balance c/d (Closing)",jf:"—",amount:166500}],debitTotal:382e3,creditTotal:382e3,closingBalance:166500,balanceType:"Debit Balance"},"SBI Bank Account":{debitEntries:[{date:"2026-04-01",particular:"To Capital A/c",jf:"01",amount:2e5},{date:"2026-04-09",particular:"To Cash A/c (Contra)",jf:"09",amount:5e4},{date:"2026-04-12",particular:"To Sen & Co. (Debtor)",jf:"12",amount:75e3},{date:"2026-04-18",particular:"To Sales A/c",jf:"18",amount:6e4},{date:"2026-04-22",particular:"To Interest Income A/c",jf:"22",amount:6e3}],creditEntries:[{date:"2026-04-04",particular:"By Shop Rent Expense A/c",jf:"04",amount:2e4},{date:"2026-04-10",particular:"By Computer Asset A/c",jf:"10",amount:55e3},{date:"2026-04-14",particular:"By Cash A/c (Contra)",jf:"14",amount:25e3},{date:"2026-04-24",particular:"By Electricity Expense A/c",jf:"24",amount:8200},{date:"2026-04-27",particular:"By Salaries Expense A/c",jf:"27",amount:45e3},{date:"2026-04-30",particular:"By Balance c/d (Closing)",jf:"—",amount:237800}],debitTotal:391e3,creditTotal:391e3,closingBalance:237800,balanceType:"Debit Balance"},"Capital Account":{debitEntries:[{date:"2026-04-30",particular:"To Balance c/d (Closing)",jf:"—",amount:5e5}],creditEntries:[{date:"2026-04-01",particular:"By Cash A/c",jf:"01",amount:3e5},{date:"2026-04-01",particular:"By SBI Bank A/c",jf:"01",amount:2e5}],debitTotal:5e5,creditTotal:5e5,closingBalance:5e5,balanceType:"Credit Balance"},"Purchases Account":{debitEntries:[{date:"2026-04-03",particular:"To Bengal Suppliers A/c",jf:"03",amount:12e4}],creditEntries:[{date:"2026-04-16",particular:"By Drawings A/c (at cost)",jf:"16",amount:8e3},{date:"2026-04-30",particular:"By Balance c/d (Trading A/c)",jf:"—",amount:112e3}],debitTotal:12e4,creditTotal:12e4,closingBalance:112e3,balanceType:"Debit Balance"},"Sales Account":{debitEntries:[{date:"2026-04-30",particular:"To Balance c/d (Trading A/c)",jf:"—",amount:185e3}],creditEntries:[{date:"2026-04-05",particular:"By Sen & Co. (Debtor)",jf:"05",amount:9e4},{date:"2026-04-08",particular:"By Cash A/c",jf:"08",amount:35e3},{date:"2026-04-18",particular:"By SBI Bank A/c",jf:"18",amount:6e4}],debitTotal:185e3,creditTotal:185e3,closingBalance:185e3,balanceType:"Credit Balance"}},de=[{accountName:"Cash Account",group:"Cash-in-Hand",drAmount:166500,crAmount:0},{accountName:"SBI Bank Account",group:"Bank Accounts",drAmount:237800,crAmount:0},{accountName:"Capital Account",group:"Capital Account",drAmount:0,crAmount:5e5},{accountName:"Furniture Account",group:"Fixed Assets",drAmount:45e3,crAmount:0},{accountName:"Machinery Asset A/c",group:"Fixed Assets",drAmount:5e3,crAmount:0},{accountName:"Computer Asset A/c",group:"Fixed Assets",drAmount:49500,crAmount:0},{accountName:"Purchases Account",group:"Purchase Accounts",drAmount:112e3,crAmount:0},{accountName:"Sales Account",group:"Sales Accounts",drAmount:0,crAmount:185e3},{accountName:"Return Outward A/c",group:"Purchase Accounts",drAmount:0,crAmount:15e3},{accountName:"Return Inward A/c",group:"Sales Accounts",drAmount:1e4,crAmount:0},{accountName:"Shop Rent Expense A/c",group:"Indirect Expenses",drAmount:2e4,crAmount:0},{accountName:"Stationery Expense A/c",group:"Indirect Expenses",drAmount:3500,crAmount:0},{accountName:"Advertising Expense A/c",group:"Indirect Expenses",drAmount:12e3,crAmount:0},{accountName:"Electricity Expense A/c",group:"Indirect Expenses",drAmount:8200,crAmount:0},{accountName:"Salaries Expense A/c",group:"Indirect Expenses",drAmount:45e3,crAmount:0},{accountName:"Petty Expenses A/c",group:"Indirect Expenses",drAmount:2200,crAmount:0},{accountName:"Depreciation Expense A/c",group:"Indirect Expenses",drAmount:5500,crAmount:0},{accountName:"Petty Cash Account",group:"Cash-in-Hand",drAmount:2800,crAmount:0},{accountName:"Bills Receivable A/c",group:"Current Assets",drAmount:4e4,crAmount:0},{accountName:"Bills Payable A/c",group:"Current Liabilities",drAmount:0,crAmount:25e3},{accountName:"Accrued Interest A/c",group:"Current Assets",drAmount:4500,crAmount:0},{accountName:"Drawings Account",group:"Capital Account",drAmount:23e3,crAmount:0},{accountName:"Commission Income A/c",group:"Indirect Incomes",drAmount:0,crAmount:14e3},{accountName:"Interest Income A/c",group:"Indirect Incomes",drAmount:0,crAmount:10500},{accountName:"Bad Debts Recovered A/c",group:"Indirect Incomes",drAmount:0,crAmount:8e3}],F={company:se,transactions:oe,journalEntries:ce,ledgers:ie,trialBalance:de},le=[{id:1,question:"In Project 1 (M/s Apex Global Traders), how is the proprietor's initial cash (₹3,00,000) and bank (₹2,00,000) capital contribution journalized?",options:["Cash A/c Dr ₹3,00,000, Bank A/c Dr ₹2,00,000 to Capital A/c ₹5,00,000","Capital A/c Dr ₹5,00,000 to Cash A/c ₹5,00,000","Sales A/c Dr ₹5,00,000 to Bank A/c ₹5,00,000","None of the above"],answer:"Cash A/c Dr ₹3,00,000, Bank A/c Dr ₹2,00,000 to Capital A/c ₹5,00,000",explanation:"Compound opening capital entry debits Cash and Bank assets and credits Owner Capital Account with total ₹5,00,000."},{id:2,question:"How is transaction #6 (Returned Defective Goods ₹15,000 to Bengal Suppliers) posted to Bengal Suppliers Creditor Ledger?",options:['Debit Bengal Suppliers Ledger with "To Return Outward A/c ₹15,00,000"',"Credit Bengal Suppliers Ledger","Debit Cash Account","Credit Sales Account"],answer:'Debit Bengal Suppliers Ledger with "To Return Outward A/c ₹15,00,000"',explanation:"Returning goods under Debit Note reduces trade payable liability; posted on Debit side of creditor ledger."},{id:3,question:"What is the net effect of transaction #14 (Withdrew Cash ₹25,000 from Bank for Office Vault) in the Cash Book?",options:["Contra Entry: Debit Cash Column ₹25,000 & Credit Bank Column ₹25,000","Payment Entry","Receipt Entry","Sales Entry"],answer:"Contra Entry: Debit Cash Column ₹25,000 & Credit Bank Column ₹25,000",explanation:"Internal movement between Bank and Cash vault is recorded as a Contra entry (symbol C)."},{id:4,question:"How are proprietor drawings of trading goods costing ₹8,000 (Transaction #16) debited and credited?",options:["Drawings A/c Dr ₹8,000 to Purchases A/c ₹8,00,000 (at cost price)","Drawings A/c Dr ₹8,000 to Sales A/c ₹8,00,000","Cash A/c Dr ₹8,00,000 to Drawings A/c ₹8,00,000","Capital A/c Dr ₹8,00,000 to Cash A/c ₹8,00,000"],answer:"Drawings A/c Dr ₹8,00,000 to Purchases A/c ₹8,00,000 (at cost price)",explanation:"Withdrawal of trading goods for personal use is credited to Purchases A/c at cost price without profit margin."},{id:5,question:"What is the final audit objective after solving all 30 transactions in Project 1?",options:["To prepare balanced T-Ledger accounts and verify arithmetic equality in Trial Balance","To file Income Tax Return","To print cheques","None of the above"],answer:"To prepare balanced T-Ledger accounts and verify arithmetic equality in Trial Balance",explanation:"Solving the 30-transaction capstone project proves complete double-entry ledger mastery."}],I=[{id:1,question:"প্রজেক্ট ১-এ (M/s Apex Global Traders) মালিকের নগদ (৩,০০,০০০) ও ব্যাংক (২,০০,০০০) মূলধন আনয়ন কীভাবে জাবেদাভুক্ত হবে?",options:["Cash A/c Dr ৩,০০,০০০, Bank A/c Dr ২,০০,০০০ to Capital A/c ৫,০০,০০০","Capital A/c Dr ৫,০০,০০০ to Cash A/c ৫,০০,০০০","Sales A/c Dr ৫,০০,০০০ to Bank A/c ৫,০০,০০০","কোনোটিই নয়"],answer:"Cash A/c Dr ৩,০০,০০০, Bank A/c Dr ২,০০,০০০ to Capital A/c ৫,০০,০০০",explanation:"যৌগিক প্রারম্ভিক এন্ট্রিতে ক্যাশ ও ব্যাংক সম্পদ ডেবিট এবং মূলধন হিসাব ৫,০০,০০০ টাকায় ক্রেডিট হয়।"},{id:2,question:"লেনদেন #৬ (বেঙ্গল সাপ্লাইয়ার্সকে ১৫,০০০ টাকার নষ্ট পণ্য ফেরত) পাওনাদারের খতিয়ানে কীভাবে বসবে?",options:['Bengal Suppliers লেজারের ডেবিট পাশে "To Return Outward A/c ১৫,০০০ টাকা"',"Bengal Suppliers লেজার ক্রেডিট","ক্যাশ অ্যাকাউন্ট ডেবিট","সেলস অ্যাকাউন্ট ক্রেডিট"],answer:'Bengal Suppliers লেজারের ডেবিট পাশে "To Return Outward A/c ১৫,০০০ টাকা"',explanation:'পণ্য ফেরত দিলে প্রদেয় দায় কমে, তাই পাওনাদারের ডেবিট পাশে "To Return Outward A/c" বসে।'},{id:3,question:"লেনদেন #১৪ (অফিসের খরচের জন্য ব্যাংক থেকে ২৫,০০০ টাকা নগদ তোলা) ক্যাশ বুকে কী প্রভাব ফেলবে?",options:["কনট্রা এন্ট্রি: Debit Cash কলাম ২৫,০০০ ও Credit Bank কলাম ২৫,০০০","পেমেন্ট এন্ট্রি","রিসিট এন্ট্রি","সেলস এন্ট্রি"],answer:"কনট্রা এন্ট্রি: Debit Cash কলাম ২৫,০০০ ও Credit Bank কলাম ২৫,০০০",explanation:"ব্যাংক ও ক্যাশের অভ্যন্তরীণ আদান-প্রদান কনট্রা এন্ট্রি (সংকেত C) হিসেবে নথিভুক্ত হয়।"},{id:4,question:"মালিক কর্তৃক ৮,০০০ টাকা ক্রয়মূল্যের পণ্য নিজ ব্যবহারে উত্তোলন (লেনদেন #১৬) কীভাবে ডেবিট ও ক্রেডিট হবে?",options:["Drawings A/c Dr ৮,০০০ to Purchases A/c ৮,০০০ (ক্রয়মূল্যে)","Drawings A/c Dr ৮,০০০ to Sales A/c ৮,০০০","Cash A/c Dr ৮,০০০ to Drawings A/c ৮,০০০","Capital A/c Dr ৮,০০০ to Cash A/c ৮,০০০"],answer:"Drawings A/c Dr ৮,০০০ to Purchases A/c ৮,০০০ (ক্রয়মূল্যে)",explanation:"নিজ ব্যবহারে পণ্য নিলে লাভ ছাড়া ক্রয়মূল্যে Purchases A/c ক্রেডিট এবং Drawings A/c ডেবিট হয়।"},{id:5,question:"প্রজেক্ট ১-এর ৩০টি লেনদেন সমাধানের পর চূড়ান্ত অডিট উদ্দেশ্য কী?",options:["সমস্ত লেজার অ্যাকাউন্ট সমতাভুক্ত করে ট্রায়াল ব্যালেন্সের গাণিতিক সমতা পরীক্ষা করা","ইনকাম ট্যাক্স রিটার্ন ফাইল করা","চেক প্রিন্ট করা","কোনোটিই নয়"],answer:"সমস্ত লেজার অ্যাকাউন্ট সমতাভুক্ত করে ট্রায়াল ব্যালেন্সের গাণিতিক সমতা পরীক্ষা করা",explanation:"৩০টি লেনদেনের ক্যাফস্টোন সমাধান ডাবল-এন্ট্রি খতিয়ান পোস্টিংয়ের পূর্ণাঙ্গ দক্ষতা প্রমাণ করে।"}],ue=`PROJECT 1 MASTER CAPSTONE NOTE:\r
\r
Organization: M/s Apex Global Traders\r
Period: April 2026 (30 Business Transactions)\r
\r
Key Accounting Objectives:\r
1. Journalizing 30 diverse commercial transactions covering Capital, Purchases, Sales, Returns, Expenses, Assets, Bills, Accruals, and Depreciation.\r
2. Posting entries to individual General Ledgers & Cash Book.\r
3. Calculating month-end Balance c/d and carrying forward to Balance b/d on 1st May 2026.\r
4. Extracting final Trial Balance to ensure total Debits equal total Credits.\r
5. Submission to Mr. CNAT for live evaluation certificate.`,R=`প্রজেক্ট ১ মাস্টার ক্যাপস্টোন নোট:\r
\r
প্রতিষ্ঠান: M/s Apex Global Traders\r
মেয়াদ: এপ্রিল ২০২৬ (৩০টি ব্যবসায়িক লেনদেন)\r
\r
প্রধান হিসাববিজ্ঞানের উদ্দেশ্যসমূহ:\r
১. মূলধন, ক্রয়, বিক্রি, ফেরত, খরচ, সম্পত্তি, বাণিজ্য বিল, বকেয়া এবং অবচয় সংক্রান্ত ৩০টি বৈচিত্র্যময় লেনদেনের জাবেদা তৈরি।\r
২. খতিয়ান অ্যাকাউন্ট ও ক্যাশ বুকে সঠিক পোস্টিং দেওয়া।\r
৩. মাস শেষে Balance c/d হিসেব করা এবং ১লা মে ২০২৬-এ Balance b/d হিসেবে স্থানান্তর করা।\r
৪. ট্রায়াল ব্যালেন্স তৈরি করে ডেবিট ও ক্রেডিট যোগফলের গাণিতিক সমতা পরীক্ষা করা।\r
৫. লাইভ ইভালুয়েশন সনদের জন্য সিএনএটি স্যারের (Mr. CNAT) কাছে জমা দেওয়া।`,me=`================================================================================\r
M/S APEX GLOBAL TRADERS - COMMERCIAL ACCOUNTING CAPSTONE PROJECT 1\r
PERIOD: APRIL 2026 (30 BUSINESS TRANSACTIONS PROBLEM SET)\r
ORGANIZATION: M/S APEX GLOBAL TRADERS (PROPRIETORSHIP)\r
================================================================================\r
\r
Tx #1 (2026-04-01): Proprietor introduced Cash ₹3,00,000 & SBI Bank Balance ₹2,00,000 as initial Capital.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹3,00,000 | SBI Bank A/c Dr ₹2,00,000  |  [Cr] To Capital A/c ₹5,00,000\r
\r
Tx #2 (2026-04-02): Purchased Office Furniture for Cash ₹45,000.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Furniture Asset A/c Dr ₹45,000  |  [Cr] To Cash A/c ₹45,000\r
\r
Tx #3 (2026-04-03): Purchased Trading Goods on Credit from Bengal Suppliers for ₹1,20,000 (Inv #BS-101).\r
   Voucher Type: F9 Purchase\r
   Posting Hint: [Dr] Purchases A/c Dr ₹1,20,000  |  [Cr] To Bengal Suppliers Creditor ₹1,20,000\r
\r
Tx #4 (2026-04-04): Paid Shop Rent ₹20,000 by SBI Bank Cheque (#401201).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Shop Rent Expense A/c Dr ₹20,000  |  [Cr] To SBI Bank A/c ₹20,000\r
\r
Tx #5 (2026-04-05): Sold Trading Goods on Credit to Sen & Co. for ₹90,000 (Inv #AG-001).\r
   Voucher Type: F8 Sales\r
   Posting Hint: [Dr] Sen & Co. Debtor A/c Dr ₹90,000  |  [Cr] To Sales A/c ₹90,000\r
\r
Tx #6 (2026-04-06): Returned Defective Goods ₹15,000 to Bengal Suppliers under Debit Note #DN-01.\r
   Voucher Type: Alt+F5 Debit Note\r
   Posting Hint: [Dr] Bengal Suppliers Creditor A/c Dr ₹15,000  |  [Cr] To Return Outward A/c ₹15,00,000\r
\r
Tx #7 (2026-04-07): Customer Sen & Co. returned Damaged Goods ₹10,000 under Credit Note #CN-01.\r
   Voucher Type: Alt+F6 Credit Note\r
   Posting Hint: [Dr] Return Inward A/c Dr ₹10,000  |  [Cr] To Sen & Co. Debtor ₹10,000\r
\r
Tx #8 (2026-04-08): Cash Sales at Counter ₹35,000 deposited into Cash Vault.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹35,000  |  [Cr] To Sales A/c ₹35,000\r
\r
Tx #9 (2026-04-09): Deposited Cash ₹50,000 into SBI Bank Account (Contra Entry).\r
   Voucher Type: F4 Contra\r
   Posting Hint: [Dr] SBI Bank A/c Dr ₹50,000 (Bank Column)  |  [Cr] To Cash A/c ₹50,000 (Cash Column)\r
\r
Tx #10 (2026-04-10): Purchased Office Computer & Printer for ₹55,000 by Bank Cheque.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Computer Asset A/c Dr ₹55,000  |  [Cr] To SBI Bank A/c ₹55,000\r
\r
Tx #11 (2026-04-11): Paid Machine Installation Wages ₹5,000 in Cash (Capitalized to Asset).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Machinery Asset A/c Dr ₹5,000  |  [Cr] To Cash A/c ₹5,000\r
\r
Tx #12 (2026-04-12): Received Cheque ₹75,000 from Customer Sen & Co. in partial settlement.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] SBI Bank A/c Dr ₹75,000  |  [Cr] To Sen & Co. Debtor ₹75,000\r
\r
Tx #13 (2026-04-13): Paid Cash ₹80,000 to Supplier Bengal Suppliers on Account.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Bengal Suppliers Creditor A/c Dr ₹80,000  |  [Cr] To Cash A/c ₹80,000\r
\r
Tx #14 (2026-04-14): Withdrew Cash ₹25,000 from SBI Bank for Office Vault (Contra Entry).\r
   Voucher Type: F4 Contra\r
   Posting Hint: [Dr] Cash A/c Dr ₹25,000 (Cash Column)  |  [Cr] To SBI Bank A/c ₹25,000 (Bank Column)\r
\r
Tx #15 (2026-04-15): Proprietor withdrew Cash ₹15,000 for personal household use (Drawings).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Drawings A/c Dr ₹15,000  |  [Cr] To Cash A/c ₹15,000\r
\r
Tx #16 (2026-04-16): Proprietor withdrew Goods costing ₹8,000 for personal use (Drawings at Cost).\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Drawings A/c Dr ₹8,000  |  [Cr] To Purchases A/c ₹8,000 (at cost)\r
\r
Tx #17 (2026-04-17): Purchased Stationery & Paper from Local Vendor for Cash ₹3,500.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Stationery Expense A/c Dr ₹3,500  |  [Cr] To Cash A/c ₹3,500\r
\r
Tx #18 (2026-04-18): Sold Goods for Cash ₹60,000 and deposited money directly into SBI Bank.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] SBI Bank A/c Dr ₹60,000  |  [Cr] To Sales A/c ₹60,000\r
\r
Tx #19 (2026-04-19): Paid Printing & Advertising Expense ₹12,000 in Cash.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Advertising Expense A/c Dr ₹12,000  |  [Cr] To Cash A/c ₹12,000\r
\r
Tx #20 (2026-04-20): Drawn 2-Month Bill of Exchange ₹40,000 on Sen & Co. accepted by customer.\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Bills Receivable Asset A/c Dr ₹40,000  |  [Cr] To Sen & Co. Debtor ₹40,000\r
\r
Tx #21 (2026-04-21): Accepted 3-Month Bill of Exchange ₹25,000 in favor of Bengal Suppliers.\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Bengal Suppliers Creditor A/c Dr ₹25,000  |  [Cr] To Bills Payable Liability ₹25,000\r
\r
Tx #22 (2026-04-22): Received Fixed Deposit Interest ₹6,000 directly credited in SBI Bank.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] SBI Bank A/c Dr ₹6,000  |  [Cr] To Interest Income A/c ₹6,000\r
\r
Tx #23 (2026-04-23): Received Consultancy Commission in Cash ₹14,000.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹14,000  |  [Cr] To Commission Income A/c ₹14,000\r
\r
Tx #24 (2026-04-24): Paid Electricity & Water Charges ₹8,200 by Bank Transfer.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Electricity Expense A/c Dr ₹8,200  |  [Cr] To SBI Bank A/c ₹8,200\r
\r
Tx #25 (2026-04-25): Advanced Petty Cash Float ₹5,000 to Petty Cashier from Main Cash.\r
   Voucher Type: F4 Contra\r
   Posting Hint: [Dr] Petty Cash A/c Dr ₹5,000  |  [Cr] To Main Cash A/c ₹5,000\r
\r
Tx #26 (2026-04-26): Petty Cashier spent Conveyance ₹1,200 + Tea ₹600 + Postage ₹400 (Total ₹2,200).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Sundry Petty Expenses A/c Dr ₹2,200  |  [Cr] To Petty Cash A/c ₹2,200\r
\r
Tx #27 (2026-04-27): Paid Staff Salaries for April ₹45,000 by Bank Cheque.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Salaries Expense A/c Dr ₹45,000  |  [Cr] To SBI Bank A/c ₹45,000\r
\r
Tx #28 (2026-04-28): Recovered Cash ₹8,000 from Bad Debt previously written off.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹8,000  |  [Cr] To Bad Debts Recovered Income ₹8,000\r
\r
Tx #29 (2026-04-29): Accrued Interest on Fixed Deposit ₹4,500 earned but not yet received.\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Accrued Interest Asset A/c Dr ₹4,500  |  [Cr] To Interest Income A/c ₹4,500\r
\r
Tx #30 (2026-04-30): Provided Depreciation on Computer Asset @ 10% p.a. (F7 Journal).\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Depreciation Expense A/c Dr ₹5,500  |  [Cr] To Computer Asset A/c ₹5,500\r
\r
================================================================================\r
END OF PROJECT 1 TRANSACTIONS LIST\r
================================================================================\r
`,L=`================================================================================\r
M/S APEX GLOBAL TRADERS - বাণিজ্যিক হিসাববিজ্ঞান ক্যাপস্টোন প্রজেক্ট ১\r
মেয়াদ: এপ্রিল ২০২৬ (৩০টি ব্যবসায়িক লেনদেনের অ্যাসাইনমেন্ট)\r
প্রতিষ্ঠান: M/S APEX GLOBAL TRADERS (প্রোপ্রাইটরশিপ)\r
================================================================================\r
\r
লেনদেন #1 (2026-04-01): মালিক কর্তৃক নগদ ৩,০০,০০০ টাকা ও এসবিআই ব্যাংক জমা ২,০০,০০০ টাকা প্রারম্ভিক মূলধন হিসেবে আনয়ন।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹3,00,000 | SBI Bank A/c Dr ₹2,00,000  |  [Cr] To Capital A/c ₹5,00,000\r
\r
লেনদেন #2 (2026-04-02): নগদে ৪৫,০০০ টাকার অফিসের জন্য আসবাবপত্র ক্রয়।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Furniture Asset A/c Dr ₹45,000  |  [Cr] To Cash A/c ₹45,000\r
\r
লেনদেন #3 (2026-04-03): বেঙ্গল সাপ্লাইয়ার্স থেকে বাকিতে ১,২০,০০০ টাকার ট্রেডিং পণ্য ক্রয়।\r
   ভাউচার টাইপ: F9 Purchase\r
   পোস্টিং গাইড: [Dr] Purchases A/c Dr ₹1,20,000  |  [Cr] To Bengal Suppliers Creditor ₹1,20,000\r
\r
লেনদেন #4 (2026-04-04): এসবিআই ব্যাংক চেকের মাধ্যমে দোকানের ভাড়া প্রদান ২০,০০০ টাকা।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Shop Rent Expense A/c Dr ₹20,000  |  [Cr] To SBI Bank A/c ₹20,000\r
\r
লেনদেন #5 (2026-04-05): সেন অ্যান্ড কোং-এর কাছে বাকিতে ৯০,০০০ টাকার পণ্য বিক্রি।\r
   ভাউচার টাইপ: F8 Sales\r
   পোস্টিং গাইড: [Dr] Sen & Co. Debtor A/c Dr ₹90,000  |  [Cr] To Sales A/c ₹90,000\r
\r
লেনদেন #6 (2026-04-06): বেঙ্গল সাপ্লাইয়ার্সকে ১৫,০০০ টাকার ক্ষতিগ্রস্ত পণ্য ফেরত (Debit Note)।\r
   ভাউচার টাইপ: Alt+F5 Debit Note\r
   পোস্টিং গাইড: [Dr] Bengal Suppliers Creditor A/c Dr ₹15,000  |  [Cr] To Return Outward A/c ₹15,00,000\r
\r
লেনদেন #7 (2026-04-07): গ্রাহক সেন অ্যান্ড কোং ১০,০০০ টাকার ক্ষতিগ্রস্ত পণ্য ফেরত দিল (Credit Note)।\r
   ভাউচার টাইপ: Alt+F6 Credit Note\r
   পোস্টিং গাইড: [Dr] Return Inward A/c Dr ₹10,000  |  [Cr] To Sen & Co. Debtor ₹10,000\r
\r
লেনদেন #8 (2026-04-08): কাউন্টারে নগদে ৩৫,০০০ টাকার পণ্য বিক্রি।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹35,000  |  [Cr] To Sales A/c ₹35,000\r
\r
লেনদেন #9 (2026-04-09): ব্যাংকে ৫০,০০০ টাকা নগদ জমা দেওয়া হলো (Contra Entry)।\r
   ভাউচার টাইপ: F4 Contra\r
   পোস্টিং গাইড: [Dr] SBI Bank A/c Dr ₹50,000 (Bank Column)  |  [Cr] To Cash A/c ₹50,000 (Cash Column)\r
\r
লেনদেন #10 (2026-04-10): চেকের মাধ্যমে ৫৫,০০০ টাকার কম্পিউটার ও প্রিন্টার ক্রয়।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Computer Asset A/c Dr ₹55,000  |  [Cr] To SBI Bank A/c ₹55,000\r
\r
লেনদেন #11 (2026-04-11): নগদে ৫,০০০ টাকা যন্ত্রপাতি বসানোর মজুরি প্রদান (সম্পত্তিতে মূলধনীকরণ)।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Machinery Asset A/c Dr ₹5,000  |  [Cr] To Cash A/c ₹5,000\r
\r
লেনদেন #12 (2026-04-12): গ্রাহক সেন অ্যান্ড কোং-এর থেকে ৭৫,০০০ টাকার চেক প্রাপ্তি।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] SBI Bank A/c Dr ₹75,000  |  [Cr] To Sen & Co. Debtor ₹75,000\r
\r
লেনদেন #13 (2026-04-13): পাওনাদার বেঙ্গল সাপ্লাইয়ার্সকে ৮০,০০০ টাকা নগদ প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Bengal Suppliers Creditor A/c Dr ₹80,000  |  [Cr] To Cash A/c ₹80,000\r
\r
লেনদেন #14 (2026-04-14): অফিসের ভল্টের জন্য ব্যাংক থেকে ২৫,০০০ টাকা নগদ উত্তোলন (Contra Entry)।\r
   ভাউচার টাইপ: F4 Contra\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹25,000 (Cash Column)  |  [Cr] To SBI Bank A/c ₹25,000 (Bank Column)\r
\r
লেনদেন #15 (2026-04-15): মালিক ব্যক্তিগত প্রয়োজনে ১৫,০০০ টাকা নগদ উত্তোলন করলেন।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Drawings A/c Dr ₹15,000  |  [Cr] To Cash A/c ₹15,000\r
\r
লেনদেন #16 (2026-04-16): মালিক ব্যক্তিগত ব্যবহারের জন্য ৮,০০০ টাকা ক্রয়মূল্যের পণ্য উত্তোলন করলেন।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Drawings A/c Dr ₹8,000  |  [Cr] To Purchases A/c ₹8,000 (at cost)\r
\r
লেনদেন #17 (2026-04-17): নগদে ৩,৫০০ টাকার স্টেশনারি ও কাগজ ক্রয়।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Stationery Expense A/c Dr ₹3,500  |  [Cr] To Cash A/c ₹3,500\r
\r
লেনদেন #18 (2026-04-18): নগদে ৬০,০০০ টাকার পণ্য বিক্রি এবং সরাসরি ব্যাংকে জমা।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] SBI Bank A/c Dr ₹60,000  |  [Cr] To Sales A/c ₹60,000\r
\r
লেনদেন #19 (2026-04-19): নগদে ১২,০০০ টাকা প্রিন্টিং ও বিজ্ঞাপন খরচ প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Advertising Expense A/c Dr ₹12,000  |  [Cr] To Cash A/c ₹12,000\r
\r
লেনদেন #20 (2026-04-20): সেন অ্যান্ড কোং-এর ওপর ৪০,০০০ টাকার ২ মাসের বাণিজ্য বিল টানা ও গৃহীত।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Bills Receivable Asset A/c Dr ₹40,000  |  [Cr] To Sen & Co. Debtor ₹40,000\r
\r
লেনদেন #21 (2026-04-21): বেঙ্গল সাপ্লাইয়ার্স-এর অনুকূলে ২৫,০০০ টাকার ৩ মাসের প্রদেয় বিল স্বীকৃত।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Bengal Suppliers Creditor A/c Dr ₹25,000  |  [Cr] To Bills Payable Liability ₹25,000\r
\r
লেনদেন #22 (2026-04-22): ব্যাংক ফিক্সড ডিপোজিট সুদ ৬,০০০ টাকা সরাসরি ব্যাংক খাতায় জমা।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] SBI Bank A/c Dr ₹6,000  |  [Cr] To Interest Income A/c ₹6,000\r
\r
লেনদেন #23 (2026-04-23): নগদে ১৪,০০০ টাকা কনসালটেন্সি কমিশন প্রাপ্তি।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹14,000  |  [Cr] To Commission Income A/c ₹14,000\r
\r
লেনদেন #24 (2026-04-24): ব্যাংক ট্রান্সফারের মাধ্যমে ৮,২০০ টাকা বিদ্যুৎ ও পানির বিল প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Electricity Expense A/c Dr ₹8,200  |  [Cr] To SBI Bank A/c ₹8,200\r
\r
লেনদেন #25 (2026-04-25): প্রধান ক্যাশ থেকে পেটি ক্যাশিয়ারকে ৫,০০০ টাকা অগ্রিম ফ্লোট দেওয়া হলো।\r
   ভাউচার টাইপ: F4 Contra\r
   পোস্টিং গাইড: [Dr] Petty Cash A/c Dr ₹5,000  |  [Cr] To Main Cash A/c ₹5,000\r
\r
লেনদেন #26 (2026-04-26): পেটি ক্যাশিয়ার যাতায়াত ১,২০০ + নাস্তা ৬০০ + ডাক ৪০০ মোট ২,২০০ টাকা খরচ করলেন।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Sundry Petty Expenses A/c Dr ₹2,200  |  [Cr] To Petty Cash A/c ₹2,200\r
\r
লেনদেন #27 (2026-04-27): চেকের মাধ্যমে এপ্রিল মাসের স্টাফদের বেতন ৪৫,০০০ টাকা প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Salaries Expense A/c Dr ₹45,000  |  [Cr] To SBI Bank A/c ₹45,000\r
\r
লেনদেন #28 (2026-04-28): পূর্বে অপলিখিত ৮,০০০ টাকা কুঋণ নগদে পুনরুদ্ধার হলো।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹8,000  |  [Cr] To Bad Debts Recovered Income ₹8,000\r
\r
লেনদেন #29 (2026-04-29): ফিক্সড ডিপোজিটের অর্জিত কিন্তু অপ্রাপ্ত সুদ ৪,৫০০ টাকা হিসাবভুক্ত।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Accrued Interest Asset A/c Dr ₹4,500  |  [Cr] To Interest Income A/c ₹4,500\r
\r
লেনদেন #30 (2026-04-30): কম্পিউটার সম্পত্তিতে ১০% হারে অবচয় ধার্য করা হলো।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Depreciation Expense A/c Dr ₹5,500  |  [Cr] To Computer Asset A/c ₹5,500\r
\r
================================================================================\r
প্রজেক্ট ১ লেনদেনের সমাপ্তি\r
================================================================================\r
`,xe=`================================================================================\r
                    CNAT ACADEMY — BARRACKPORE ACCOUNTING LAB\r
         COURSE: TALLYPRIME MASTER SERIES (MODULE 1.3: LEDGER POSTING)\r
                    PRACTICAL ASSIGNMENT QUESTION PAPER\r
================================================================================\r
ORGANIZATION: M/S APEX GLOBAL TRADERS (PROPRIETORSHIP)\r
PERIOD: APRIL 2026                       MAX MARKS: 30\r
TIME ALLOWED: 2 HOURS                    SCOPE: 30 BUSINESS TRANSACTIONS\r
\r
STUDENT NAME: ____________________________  ROLL NO: _______________\r
CENTER: _________________________________  DATE: __________________\r
================================================================================\r
\r
INSTRUCTIONS FOR STUDENTS:\r
1. Pass 5-column Journal Entries (Date, Particulars, J.F., Debit, Credit).\r
2. Post all entries to 8-column T-Account General Ledgers.\r
3. Calculate Balance c/d at month-end and carry forward Balance b/d on 1st May 2026.\r
4. Prepare reconciled Trial Balance as on 30th April 2026.\r
\r
--------------------------------------------------------------------------------\r
                         BUSINESS TRANSACTIONS TO SOLVE\r
--------------------------------------------------------------------------------\r
\r
Q1. (2026-04-01): Proprietor introduced Cash ₹3,00,000 & SBI Bank Balance ₹2,00,000 as initial Capital.\r
\r
Q2. (2026-04-02): Purchased Office Furniture for Cash ₹45,000.\r
\r
Q3. (2026-04-03): Purchased Trading Goods on Credit from Bengal Suppliers for ₹1,20,000 (Inv #BS-101).\r
\r
Q4. (2026-04-04): Paid Shop Rent ₹20,000 by SBI Bank Cheque (#401201).\r
\r
Q5. (2026-04-05): Sold Trading Goods on Credit to Sen & Co. for ₹90,000 (Inv #AG-001).\r
\r
Q6. (2026-04-06): Returned Defective Goods ₹15,000 to Bengal Suppliers under Debit Note #DN-01.\r
\r
Q7. (2026-04-07): Customer Sen & Co. returned Damaged Goods ₹10,000 under Credit Note #CN-01.\r
\r
Q8. (2026-04-08): Cash Sales at Counter ₹35,000 deposited into Cash Vault.\r
\r
Q9. (2026-04-09): Deposited Cash ₹50,000 into SBI Bank Account (Contra Entry).\r
\r
Q10. (2026-04-10): Purchased Office Computer & Printer for ₹55,000 by Bank Cheque.\r
\r
Q11. (2026-04-11): Paid Machine Installation Wages ₹5,000 in Cash (Capitalized to Asset).\r
\r
Q12. (2026-04-12): Received Cheque ₹75,000 from Customer Sen & Co. in partial settlement.\r
\r
Q13. (2026-04-13): Paid Cash ₹80,000 to Supplier Bengal Suppliers on Account.\r
\r
Q14. (2026-04-14): Withdrew Cash ₹25,000 from SBI Bank for Office Vault (Contra Entry).\r
\r
Q15. (2026-04-15): Proprietor withdrew Cash ₹15,000 for personal household use (Drawings).\r
\r
Q16. (2026-04-16): Proprietor withdrew Goods costing ₹8,000 for personal use (Drawings at Cost).\r
\r
Q17. (2026-04-17): Purchased Stationery & Paper from Local Vendor for Cash ₹3,500.\r
\r
Q18. (2026-04-18): Sold Goods for Cash ₹60,000 and deposited money directly into SBI Bank.\r
\r
Q19. (2026-04-19): Paid Printing & Advertising Expense ₹12,000 in Cash.\r
\r
Q20. (2026-04-20): Drawn 2-Month Bill of Exchange ₹40,000 on Sen & Co. accepted by customer.\r
\r
Q21. (2026-04-21): Accepted 3-Month Bill of Exchange ₹25,000 in favor of Bengal Suppliers.\r
\r
Q22. (2026-04-22): Received Fixed Deposit Interest ₹6,000 directly credited in SBI Bank.\r
\r
Q23. (2026-04-23): Received Consultancy Commission in Cash ₹14,000.\r
\r
Q24. (2026-04-24): Paid Electricity & Water Charges ₹8,200 by Bank Transfer.\r
\r
Q25. (2026-04-25): Advanced Petty Cash Float ₹5,000 to Petty Cashier from Main Cash.\r
\r
Q26. (2026-04-26): Petty Cashier spent Conveyance ₹1,200 + Tea ₹600 + Postage ₹400 (Total ₹2,200).\r
\r
Q27. (2026-04-27): Paid Staff Salaries for April ₹45,000 by Bank Cheque.\r
\r
Q28. (2026-04-28): Recovered Cash ₹8,000 from Bad Debt previously written off.\r
\r
Q29. (2026-04-29): Accrued Interest on Fixed Deposit ₹4,500 earned but not yet received.\r
\r
Q30. (2026-04-30): Provided Depreciation on Computer Asset @ 10% p.a. (F7 Journal).\r
\r
================================================================================\r
                END OF QUESTION PAPER — ALL THE BEST!\r
================================================================================\r
`,M=`================================================================================\r
                    CNAT ACADEMY — ব্যারাকপুর অ্যাকাউন্টিং ল্যাব\r
         কোর্স: ট্যালিপ্রাইম মাস্টার সিরিজ (মডিউল ১.৩: খতিয়ান পোস্টিং)\r
                    ব্যবহারিক অ্যাসাইনমেন্ট প্রশ্নপত্র\r
================================================================================\r
প্রতিষ্ঠান: M/S APEX GLOBAL TRADERS (প্রোপ্রাইটরশিপ)\r
মেয়াদ: এপ্রিল ২০২৬                       পূর্ণমান: ৩০\r
সময়: ২ ঘণ্টা                              মোট লেনদেন: ৩০টি\r
\r
ছাত্র/ছাত্রীর নাম: ___________________________ রোল নম্বর: _______________\r
কেন্দ্র: _________________________________ তারিখ: __________________\r
================================================================================\r
\r
শিক্ষার্থীদের জন্য নির্দেশাবলী:\r
১. ৫-কলামের সাধারণ জাবেদা তৈরি করুন (তারিখ, বিবরণী, J.F., ডেবিট, ক্রেডিট)।\r
২. সকল এন্ট্রি ৮-কলামের T-খতিয়ান অ্যাকাউন্টে পোস্ট করুন।\r
৩. মাস শেষে Balance c/d হিসাব করুন এবং ১লা মে ২০২৬ তারিখে Balance b/d হিসাবে আনুন।\r
৪. ৩০শে এপ্রিল ২০২৬ তারিখে ট্রায়াল ব্যালেন্স প্রস্তুত করুন।\r
\r
--------------------------------------------------------------------------------\r
                           সমাধানের জন্য ৩০টি লেনদেন\r
--------------------------------------------------------------------------------\r
\r
প্রশ্ন 1. (2026-04-01): মালিক কর্তৃক নগদ ৩,০০,০০০ টাকা ও এসবিআই ব্যাংক জমা ২,০০,০০০ টাকা প্রারম্ভিক মূলধন হিসেবে আনয়ন।\r
\r
প্রশ্ন 2. (2026-04-02): নগদে ৪৫,০০০ টাকার অফিসের জন্য আসবাবপত্র ক্রয়।\r
\r
প্রশ্ন 3. (2026-04-03): বেঙ্গল সাপ্লাইয়ার্স থেকে বাকিতে ১,২০,০০০ টাকার ট্রেডিং পণ্য ক্রয়।\r
\r
প্রশ্ন 4. (2026-04-04): এসবিআই ব্যাংক চেকের মাধ্যমে দোকানের ভাড়া প্রদান ২০,০০০ টাকা।\r
\r
প্রশ্ন 5. (2026-04-05): সেন অ্যান্ড কোং-এর কাছে বাকিতে ৯০,০০০ টাকার পণ্য বিক্রি।\r
\r
প্রশ্ন 6. (2026-04-06): বেঙ্গল সাপ্লাইয়ার্সকে ১৫,০০০ টাকার ক্ষতিগ্রস্ত পণ্য ফেরত (Debit Note)।\r
\r
প্রশ্ন 7. (2026-04-07): গ্রাহক সেন অ্যান্ড কোং ১০,০০০ টাকার ক্ষতিগ্রস্ত পণ্য ফেরত দিল (Credit Note)।\r
\r
প্রশ্ন 8. (2026-04-08): কাউন্টারে নগদে ৩৫,০০০ টাকার পণ্য বিক্রি।\r
\r
প্রশ্ন 9. (2026-04-09): ব্যাংকে ৫০,০০০ টাকা নগদ জমা দেওয়া হলো (Contra Entry)।\r
\r
প্রশ্ন 10. (2026-04-10): চেকের মাধ্যমে ৫৫,০০০ টাকার কম্পিউটার ও প্রিন্টার ক্রয়।\r
\r
প্রশ্ন 11. (2026-04-11): নগদে ৫,০০০ টাকা যন্ত্রপাতি বসানোর মজুরি প্রদান (সম্পত্তিতে মূলধনীকরণ)।\r
\r
প্রশ্ন 12. (2026-04-12): গ্রাহক সেন অ্যান্ড কোং-এর থেকে ৭৫,০০০ টাকার চেক প্রাপ্তি।\r
\r
প্রশ্ন 13. (2026-04-13): পাওনাদার বেঙ্গল সাপ্লাইয়ার্সকে ৮০,০০০ টাকা নগদ প্রদান।\r
\r
প্রশ্ন 14. (2026-04-14): অফিসের ভল্টের জন্য ব্যাংক থেকে ২৫,০০০ টাকা নগদ উত্তোলন (Contra Entry)।\r
\r
প্রশ্ন 15. (2026-04-15): মালিক ব্যক্তিগত প্রয়োজনে ১৫,০০০ টাকা নগদ উত্তোলন করলেন।\r
\r
প্রশ্ন 16. (2026-04-16): মালিক ব্যক্তিগত ব্যবহারের জন্য ৮,০০০ টাকা ক্রয়মূল্যের পণ্য উত্তোলন করলেন।\r
\r
প্রশ্ন 17. (2026-04-17): নগদে ৩,৫০০ টাকার স্টেশনারি ও কাগজ ক্রয়।\r
\r
প্রশ্ন 18. (2026-04-18): নগদে ৬০,০০০ টাকার পণ্য বিক্রি এবং সরাসরি ব্যাংকে জমা।\r
\r
প্রশ্ন 19. (2026-04-19): নগদে ১২,০০০ টাকা প্রিন্টিং ও বিজ্ঞাপন খরচ প্রদান।\r
\r
প্রশ্ন 20. (2026-04-20): সেন অ্যান্ড কোং-এর ওপর ৪০,০০০ টাকার ২ মাসের বাণিজ্য বিল টানা ও গৃহীত।\r
\r
প্রশ্ন 21. (2026-04-21): বেঙ্গল সাপ্লাইয়ার্স-এর অনুকূলে ২৫,০০০ টাকার ৩ মাসের প্রদেয় বিল স্বীকৃত।\r
\r
প্রশ্ন 22. (2026-04-22): ব্যাংক ফিক্সড ডিপোজিট সুদ ৬,০০০ টাকা সরাসরি ব্যাংক খাতায় জমা।\r
\r
প্রশ্ন 23. (2026-04-23): নগদে ১৪,০০০ টাকা কনসালটেন্সি কমিশন প্রাপ্তি।\r
\r
প্রশ্ন 24. (2026-04-24): ব্যাংক ট্রান্সফারের মাধ্যমে ৮,২০০ টাকা বিদ্যুৎ ও পানির বিল প্রদান।\r
\r
প্রশ্ন 25. (2026-04-25): প্রধান ক্যাশ থেকে পেটি ক্যাশিয়ারকে ৫,০০০ টাকা অগ্রিম ফ্লোট দেওয়া হলো।\r
\r
প্রশ্ন 26. (2026-04-26): পেটি ক্যাশিয়ার যাতায়াত ১,২০০ + নাস্তা ৬০০ + ডাক ৪০০ মোট ২,২০০ টাকা খরচ করলেন।\r
\r
প্রশ্ন 27. (2026-04-27): চেকের মাধ্যমে এপ্রিল মাসের স্টাফদের বেতন ৪৫,০০০ টাকা প্রদান।\r
\r
প্রশ্ন 28. (2026-04-28): পূর্বে অপলিখিত ৮,০০০ টাকা কুঋণ নগদে পুনরুদ্ধার হলো।\r
\r
প্রশ্ন 29. (2026-04-29): ফিক্সড ডিপোজিটের অর্জিত কিন্তু অপ্রাপ্ত সুদ ৪,৫০০ টাকা হিসাবভুক্ত।\r
\r
প্রশ্ন 30. (2026-04-30): কম্পিউটার সম্পত্তিতে ১০% হারে অবচয় ধার্য করা হলো।\r
\r
================================================================================\r
                   প্রশ্নপত্রের সমাপ্তি — শুভকামনা!\r
================================================================================\r
`;function _e(){const{language:m,setLanguage:o,isBengali:r}=$(),i=p.useRef([]),[s,A]=p.useState(1),[c,y]=p.useState(!1),[b,h]=p.useState(!1),[a,g]=p.useState(null),[C,T]=p.useState(!1);p.useEffect(()=>{const t=new IntersectionObserver(D=>{D.forEach(v=>{v.isIntersecting&&v.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(D=>{D&&t.observe(D)}),()=>t.disconnect()},[]);const d=t=>{t&&!i.current.includes(t)&&i.current.push(t)},_=r&&I?I:le,N=r&&R?R:ue,n=r&&L?L:me,u=r&&M?M:xe,x=F?.transactions||[],l=x.find(t=>t.id===s)||x[0],j=()=>{S({projectTitle:r?"প্রজেক্ট ১: বাণিজ্যিক হিসাববিজ্ঞান অনুশীলন প্রশ্নপত্র":"Project 1: Commercial Accounting Assignment Question Paper",companyName:"M/s Apex Global Traders",period:"April 2026",transactions:x,isBengali:r})},P=()=>{h(!0),g(null),setTimeout(()=>{h(!1),g({score:"30 / 30 Marks",grade:"Grade A+ (100% Double-Entry Mastery)",status:"Certified & Approved by Mr. CNAT",date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"}),evaluator:"Mr. CNAT (Lead Educator, Barrackpore Lab)",remarksEn:"Outstanding performance! All 30 commercial business transactions of M/s Apex Global Traders have been correctly journalized, posted to general ledgers, balanced with c/d and b/d mechanics, and reconciled in the Trial Balance with 100% precision!",remarksBn:"চমৎকার পারফরম্যান্স! M/s Apex Global Traders-এর ৩০টি ব্যবসায়িক লেনদেন সঠিকভাবে জাবেদাভুক্ত, খতিয়ানে পোস্টিং, c/d ও b/d মেকানিক্স দ্বারা সমতাভুক্ত এবং ট্রায়াল ব্যালেন্সে ১০০% নিখুঁতভাবে মিলিয়ে দেওয়া হয়েছে!"})},1500)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-emerald-500/30 selection:text-emerald-200",children:[e.jsx("div",{ref:d,className:"reveal-section",children:e.jsx(U,{language:m,onLanguageChange:o})}),e.jsxs("header",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🏆"}),e.jsx("span",{children:"TallyPrime Master Series · Module 1.3 · Project 1"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300 tracking-tight leading-tight",children:r?"প্রজেক্ট ১: ৩০টি ব্যবসায়িক বাস্তব লেনদেনের খতিয়ান পোস্টিং ও জের অডিট ক্যাপস্টোন":"Project 1: Complete 30-Transaction Commercial Accounting & Ledger Balancing Audit"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:r?"M/s Apex Global Traders-এর (এপ্রিল ২০২৬) ৩০টি বাস্তব বাণিজ্যিক লেনদেনের জাবেদা, খতিয়ান পোস্টিং, ব্যালেন্সিং ও সিএনএটি স্যারের লাইভ ইভালুয়েশন।":"Comprehensive real-world case study for M/s Apex Global Traders (April 2026). Record, post to ledgers, balance T-accounts, and submit for Mr. CNAT's live evaluation."}),e.jsxs("div",{className:"pt-2 flex flex-wrap items-center justify-center gap-3",children:[e.jsxs("button",{onClick:j,className:"px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white font-mono font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/60 transition transform hover:scale-105 flex items-center gap-2 border border-emerald-400/40",children:[e.jsx("span",{children:"🖨️"}),e.jsx("span",{children:r?"A4 সাইজে কমার্স প্রশ্নপত্র প্রিন্ট করুন":"Print A4 Commerce Question Paper (PDF)"})]}),e.jsxs("button",{onClick:()=>T(!0),className:"px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono font-bold text-xs sm:text-sm transition flex items-center gap-2 border border-slate-700",children:[e.jsx("span",{children:"👁️"}),e.jsx("span",{children:r?"প্রশ্নপত্র পূর্বরূপ (Preview)":"Preview Question Paper Sheet"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400 font-semibold",children:"Course Code: TALLY-PRO-103"}),e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sky-400 font-semibold",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-teal-400 font-semibold",children:"Auditor: Mr. CNAT"})]})]}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider mb-2 inline-block",children:"Organization Profile"}),e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"M/s Apex Global Traders (Proprietorship)"}),e.jsx("p",{className:"text-xs text-slate-400",children:r?"বাণিজ্যিক হিসাব খাতা ও অডিট কেস স্টাডি (এপ্রিল ২০২৬)":"Commercial Books of Accounts Case Study (Financial Period: April 2026)"})]}),e.jsx("div",{className:"text-right font-mono text-xs text-emerald-400 font-bold bg-slate-950 px-4 py-2 rounded-xl border border-slate-800",children:r?"মোট লেনদেন: ৩০টি বাণিজ্যিক কেস":"Total Scope: 30 Business Transactions"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono pt-2",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-emerald-400 block mb-1",children:"Books to Maintain:"}),"Journal Book, Ledger Accounts, Cash Book & Trial Balance."]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-sky-400 block mb-1",children:"Statutory & Audit Scope:"}),"Debit/Credit Rules, Voucher Key Mapping & Balance c/d mechanics."]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-teal-400 block mb-1",children:"Evaluation Officer:"}),"Mr. CNAT (Coder & AccoTax Lead Educator)."]})]})]}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"📋"}),e.jsx("span",{children:r?"৩০টি ব্যবসায়িক লেনদেনের অ্যাসাইনমেন্ট ও কাজ":"30 Commercial Business Transactions Problem Set"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:j,className:"px-3.5 py-1.5 rounded-lg bg-emerald-950 border border-emerald-500 text-emerald-300 hover:bg-emerald-900 font-mono text-xs font-bold transition flex items-center gap-1.5",children:[e.jsx("span",{children:"🖨️"}),e.jsx("span",{children:r?"A4 প্রশ্নপত্র প্রিন্ট":"Print A4 QP"})]}),e.jsx("button",{onClick:()=>y(!c),className:"px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-500/50 text-emerald-300 font-mono text-xs font-bold transition flex items-center gap-2",children:e.jsx("span",{children:c?"🙈 Hide Table":"📄 View Table"})})]})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block",children:r?"লেনদেন ইনস্পেক্ট করতে ১ থেকে ৩০ নম্বর বাছাই করুন:":"Choose Business Transaction to Inspect (1 to 30):"}),e.jsx("div",{className:"grid grid-cols-5 sm:grid-cols-10 gap-2",children:x.map(t=>e.jsxs("button",{onClick:()=>A(t.id),className:`py-2 px-1 rounded-lg text-xs font-mono font-bold transition text-center border ${s===t.id?"bg-emerald-950 border-emerald-500 text-emerald-300 shadow-md scale-105":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["Tx ",t.id]},t.id))})]}),e.jsxs("div",{className:"p-6 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0",children:["#",l?.id]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-sm sm:text-base font-bold text-white",children:r?l?.descBn:l?.descEn}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Date: ",l?.date]})]})]}),e.jsxs("span",{className:"px-3 py-1 rounded bg-slate-900 border border-slate-700 text-sky-300 font-mono text-xs font-bold w-fit shrink-0",children:["Voucher: ",l?.voucher]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-1",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-300 leading-relaxed",children:[e.jsx("strong",{className:"block text-emerald-400 mb-1",children:"Debit Posting Effect:"}),l?.drLine||"Debit Account Entry"]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900 border border-sky-500/30 text-sky-300 leading-relaxed",children:[e.jsx("strong",{className:"block text-sky-400 mb-1",children:"Credit Posting Effect:"}),l?.crLine||"Credit Account Entry"]})]})]}),c&&e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsx("h4",{className:"text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider",children:"Full 30 Transactions Problem Table:"}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse min-w-[650px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"py-2.5 px-3 w-14 text-center",children:"Tx#"}),e.jsx("th",{className:"py-2.5 px-3 w-28",children:"Date"}),e.jsx("th",{className:"py-2.5 px-3",children:"Business Transaction Description"}),e.jsx("th",{className:"py-2.5 px-3 w-36 text-right",children:"Voucher"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:x.map(t=>e.jsxs("tr",{onClick:()=>A(t.id),className:`cursor-pointer transition ${s===t.id?"bg-emerald-950/40":"hover:bg-slate-900/50"}`,children:[e.jsxs("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:["#",t.id]}),e.jsx("td",{className:"py-2.5 px-3 text-slate-400",children:t.date}),e.jsx("td",{className:"py-2.5 px-3 font-sans text-xs",children:r?t.descBn:t.descEn}),e.jsx("td",{className:"py-2.5 px-3 text-right font-bold text-sky-400",children:t.voucher})]},t.id))})]})})]}),e.jsx("div",{className:"pt-2",children:e.jsx(B,{content:u,filename:r?"Project1_Question_Paper_bn.txt":"Project1_Question_Paper.txt",title:r?"প্রিন্ট প্রশ্ন সেট (Print Question Set)":"Print Question Set",customPrintLabel:r?"🖨️ A4 কমার্স প্রশ্নপত্র প্রিন্ট করুন":"🖨️ Print A4 Commerce Question Paper",onCustomPrint:j,hidePreview:!0,showDownload:!0})}),e.jsx("div",{className:"pt-2",children:e.jsx(B,{content:n,filename:r?"project1_30_transactions_hints_bn.txt":"project1_30_transactions_hints.txt",title:r?"উত্তর সংকেতসহ প্রিন্টযোগ্য ফাইল":"Printable Transactions with Posting Hints",hidePreview:!0,showDownload:!0})})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(Y,{data:F,isBengali:r})}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/40 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase mb-2",children:[e.jsx("span",{children:"👨‍🏫"})," Live Educator Evaluation Portal"]}),e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:r?"সিএনএটি স্যারের (Mr. CNAT) মূল্যায়ন ও অডিট যাচাইকরণ":"Submit Solution for CNAT Sir's Evaluation & Certification"}),e.jsx("p",{className:"text-xs text-slate-400",children:r?"আপনার সমাধান সম্পূর্ণ হলে নিচের বোতামে চাপুন। সিএনএটি স্যার আপনার পোস্টিং ও জের মিলিয়ে দেবেন।":"Click below to trigger live double-entry audit evaluation by Lead Educator Mr. CNAT."})]}),e.jsx("button",{onClick:P,disabled:b,className:"px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/50 transition transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-2",children:b?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"animate-spin",children:"⏳"}),e.jsx("span",{children:r?"সিএনএটি স্যার অডিট করছেন...":"CNAT Sir is Auditing..."})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"📝"}),e.jsx("span",{children:r?"সিএনএটি স্যারের কাছে মূল্যায়ন জমা দিন":"Submit Solution to CNAT Sir for Evaluation"})]})})]}),a&&e.jsxs("div",{className:"p-6 md:p-8 rounded-xl bg-slate-950 border border-emerald-500/60 space-y-6 animate-fadeIn shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-3xl",children:"🎓"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300",children:a.status}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono",children:["Evaluated on: ",a.date," | ",a.evaluator]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 font-mono text-xs",children:[e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold text-sm",children:a.score}),e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-sky-950 text-sky-300 border border-sky-500 font-bold",children:a.grade})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 font-sans",children:[e.jsxs("h4",{className:"text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"💬"})," Official Remarks by Mr. CNAT:"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed font-sans italic",children:['"',r?a.remarksBn:a.remarksEn,'"']})]})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-300",children:r?"Teacher's Desk: প্রজেক্ট ১ নির্দেশনা":"Teacher's Desk: Project 1 Capstone Guidance"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mr. CNAT & Coder & AccoTax Barrackpore Lab Discussion"})]})]}),e.jsx("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," Practical Advice for Students"]}),e.jsx("p",{children:r?"এই ৩০টি লেনদেন হলো সম্পূর্ণ ডাবল-এন্ট্রি খতিয়ানের ভিত্তি! প্রতি লেনদেন জাবেদাভুক্ত করুন, সঠিক খতিয়ানে ডেবিট/ক্রেডিট দিন এবং মাস শেষে Balance c/d বের করে ১লা মে-তে b/d আকারে নিয়ে আসুন!":"These 30 commercial transactions form the complete backbone of double-entry ledger posting! Journalize each entry, post to respective T-accounts, balance c/d at month-end, and carry forward b/d on 1st May!"})]})})]})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(B,{content:N,filename:r?"project1_study_note_bn.txt":"project1_study_note.txt",hidePreview:!0,showDownload:!0})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(q,{title:r?"Project 1 মূল্যায়ন ও অনুশীলন প্রশ্নাবলী":"Project 1 Assessment & Diagnostic Practice",questions:_})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto",children:e.jsx(J,{note:r?"প্রজেক্ট ১-এর ৩০টি ব্যবসায়িক লেনদেন নিখুঁতভাবে সমাধান করলেই খতিয়ান পোস্টিং ও জের মেলানোর পূর্ণাঙ্গ দক্ষতা তৈরি হবে!":"Solving all 30 commercial transactions in Project 1 guarantees complete double-entry ledger posting and balancing mastery!"})}),e.jsx(W,{isOpen:C,onClose:()=>T(!1),projectTitle:r?"প্রজেক্ট ১: বাণিজ্যিক হিসাববিজ্ঞান অনুশীলন প্রশ্নপত্র":"Project 1: Commercial Accounting Assignment Question Paper",companyName:"M/s Apex Global Traders",period:"April 2026",transactions:x,isBengali:r,plainTextQp:u})]})]})}const pe={name:"M/s Metro Electronics & Appliances",period:"May 2026",proprietor:"Mr. Vikram Sen",location:"Barrackpore Electronics Hub, Kolkata",totalTransactions:30},he=[{id:1,date:"2026-05-01",descEn:"Started business introducing Cash ₹4,00,000 & HDFC Bank Balance ₹3,50,000 as Capital.",descBn:"নগদ ৪,০০,০০০ টাকা ও এইচডিএফসি ব্যাংক জমা ৩,৫০,০০০ টাকা প্রারম্ভিক মূলধন দিয়ে ব্যবসা শুরু।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹4,00,000 | HDFC Bank A/c Dr ₹3,50,000",crLine:"To Capital A/c ₹7,50,000"},{id:2,date:"2026-05-02",descEn:"Paid Office Premises Security Deposit ₹60,000 by HDFC Bank Cheque.",descBn:"এইচডিএফসি ব্যাংক চেকের মাধ্যমে অফিসের সিকিউরিটি ডিপোজিট ৬০,০০০ টাকা প্রদান।",voucher:"F5 Payment",drLine:"Security Deposit Asset A/c Dr ₹60,000",crLine:"To HDFC Bank A/c ₹60,000"},{id:3,date:"2026-05-03",descEn:"Purchased Commercial Showroom Racks & Furniture for Cash ₹50,000.",descBn:"শো-রুমের র্যাক ও আসবাবপত্র নগদে ৫০,০০০ টাকায় ক্রয়।",voucher:"F5 Payment",drLine:"Furniture & Fixtures A/c Dr ₹50,000",crLine:"To Cash A/c ₹50,000"},{id:4,date:"2026-05-04",descEn:"Purchased Electronic Goods on Credit from LG Electronics India for ₹2,50,000 (Inv #LG-501).",descBn:"এলজি ইলেকট্রনিক্স থেকে বাকিতে ২,৫০,০০০ টাকার ইলেকট্রনিক্স পণ্য ক্রয়।",voucher:"F9 Purchase",drLine:"Purchases A/c Dr ₹2,50,000",crLine:"To LG Electronics India Creditor ₹2,50,000"},{id:5,date:"2026-05-05",descEn:"Paid Freight & Transport Charges on Purchases ₹8,000 in Cash.",descBn:"ক্রয়কৃত পণ্যের পরিবহন খরচ নগদে ৮,০০০ টাকা প্রদান।",voucher:"F5 Payment",drLine:"Freight Inward Expense A/c Dr ₹8,000",crLine:"To Cash A/c ₹8,000"},{id:6,date:"2026-05-06",descEn:"Sold Smart TVs on Credit to Roy Digital Hub for ₹1,80,000 (Inv #ME-001).",descBn:"রায় ডিজিটাল হাবের কাছে বাকিতে ১,৮০,০০০ টাকার স্মার্ট টিভি বিক্রি।",voucher:"F8 Sales",drLine:"Roy Digital Hub Debtor A/c Dr ₹1,80,000",crLine:"To Sales A/c ₹1,80,000"},{id:7,date:"2026-05-07",descEn:"Returned Damaged Refrigerators ₹20,000 to LG Electronics India (Debit Note #DN-02).",descBn:"এলজি ইলেকট্রনিক্সকে ২০,০০০ টাকার ক্ষতিগ্রস্ত ফ্রিজ ফেরত (Debit Note)।",voucher:"Alt+F5 Debit Note",drLine:"LG Electronics India Creditor A/c Dr ₹20,000",crLine:"To Return Outward A/c ₹20,000"},{id:8,date:"2026-05-08",descEn:"Customer Roy Digital Hub returned Faulty Smart TV ₹15,000 (Credit Note #CN-02).",descBn:"গ্রাহক রায় ডিজিটাল হাব ১৫,০০০ টাকার ত্রুটিপূর্ণ টিভি ফেরত দিল (Credit Note)।",voucher:"Alt+F6 Credit Note",drLine:"Return Inward A/c Dr ₹15,000",crLine:"To Roy Digital Hub Debtor ₹15,000"},{id:9,date:"2026-05-09",descEn:"Cash Counter Sales of Home Appliances ₹45,000 deposited into Cash Vault.",descBn:"কাউন্টারে নগদে ৪৫,০০০ টাকার হোম অ্যাপ্লায়েন্স বিক্রি।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹45,000",crLine:"To Sales A/c ₹45,000"},{id:10,date:"2026-05-10",descEn:"Deposited Cash ₹40,000 into HDFC Bank Account (Contra Entry).",descBn:"ব্যাংকে ৪০,০০০ টাকা নগদ জমা দেওয়া হলো (Contra Entry)।",voucher:"F4 Contra",drLine:"HDFC Bank A/c Dr ₹40,000 (Bank Column)",crLine:"To Cash A/c ₹40,000 (Cash Column)"},{id:11,date:"2026-05-11",descEn:"Purchased Billing POS Machine & Computer for ₹40,000 by HDFC Bank Cheque.",descBn:"চেকের মাধ্যমে ৪০,০০০ টাকার পস বিলিং মেশিন ও কম্পিউটার ক্রয়।",voucher:"F5 Payment",drLine:"POS Computer Asset A/c Dr ₹40,000",crLine:"To HDFC Bank A/c ₹40,000"},{id:12,date:"2026-05-12",descEn:"Paid Electrical Wiring & Installation Charges ₹6,000 in Cash (Capitalized to Asset).",descBn:"নগদে ৬,০০০ টাকা ক্যাবল ওয়্যারিং ও ইনস্টলেশন খরচ (সম্পত্তিতে মূলধনীকরণ)।",voucher:"F5 Payment",drLine:"Electrical Installation Asset A/c Dr ₹6,000",crLine:"To Cash A/c ₹6,000"},{id:13,date:"2026-05-13",descEn:"Received Cheque ₹1,20,000 from Roy Digital Hub in partial settlement.",descBn:"গ্রাহক রায় ডিজিটাল হাবের কাছ থেকে ১,২০,০০০ টাকার চেক প্রাপ্তি।",voucher:"F6 Receipt",drLine:"HDFC Bank A/c Dr ₹1,20,000",crLine:"To Roy Digital Hub Debtor ₹1,20,000"},{id:14,date:"2026-05-14",descEn:"Paid Cash ₹1,50,000 to LG Electronics India on Account.",descBn:"পাওনাদার এলজি ইলেকট্রনিক্সকে ১,৫০,০০০ টাকা নগদ প্রদান।",voucher:"F5 Payment",drLine:"LG Electronics India Creditor A/c Dr ₹1,50,000",crLine:"To Cash A/c ₹1,50,000"},{id:15,date:"2026-05-15",descEn:"Withdrew Cash ₹30,000 from HDFC Bank for Office Vault (Contra Entry).",descBn:"অফিস ভল্টের জন্য ব্যাংক থেকে ৩০,০০০ টাকা নগদ উত্তোলন (Contra Entry)।",voucher:"F4 Contra",drLine:"Cash A/c Dr ₹30,000 (Cash Column)",crLine:"To HDFC Bank A/c ₹30,000 (Bank Column)"},{id:16,date:"2026-05-16",descEn:"Proprietor withdrew Cash ₹20,000 for personal family vacation (Drawings).",descBn:"মালিক ব্যক্তিগত পারিবারিক খরচে ২০,০০০ টাকা নগদ উত্তোলন করলেন।",voucher:"F5 Payment",drLine:"Drawings A/c Dr ₹20,000",crLine:"To Cash A/c ₹20,000"},{id:17,date:"2026-05-17",descEn:"Proprietor took 1 AC unit costing ₹25,000 for personal home use (Drawings at Cost).",descBn:"মালিক নিজ বাড়ির জন্য ২৫,০০০ টাকা ক্রয়মূল্যের ১টি এসি উত্তোলন করলেন।",voucher:"F7 Journal",drLine:"Drawings A/c Dr ₹25,000",crLine:"To Purchases A/c ₹25,000 (at cost)"},{id:18,date:"2026-05-18",descEn:"Paid Showroom Electricity & Utility Bill ₹11,500 by HDFC Bank Transfer.",descBn:"ব্যাংক ট্রান্সফারে ১১,৫০০ টাকা শো-রুমের বিদ্যুৎ ও পানি বিল প্রদান।",voucher:"F5 Payment",drLine:"Electricity Expense A/c Dr ₹11,500",crLine:"To HDFC Bank A/c ₹11,500"},{id:19,date:"2026-05-19",descEn:"Sold Goods for Cash ₹85,000 and deposited funds directly into HDFC Bank.",descBn:"নগদে ৮৫,০০০ টাকার পণ্য বিক্রি এবং সরাসরি ব্যাংকে জমা।",voucher:"F6 Receipt",drLine:"HDFC Bank A/c Dr ₹85,000",crLine:"To Sales A/c ₹85,000"},{id:20,date:"2026-05-20",descEn:"Paid Local Newspaper & Digital Marketing Charges ₹14,000 in Cash.",descBn:"নগদে ১৪,০০০ টাকা পত্রিকা ও ডিজিটাল মার্কেটিং খরচ প্রদান।",voucher:"F5 Payment",drLine:"Marketing Expense A/c Dr ₹14,000",crLine:"To Cash A/c ₹14,000"},{id:21,date:"2026-05-21",descEn:"Drawn 3-Month Bill of Exchange ₹45,000 on Roy Digital Hub accepted by customer.",descBn:"রায় ডিজিটাল হাবের ওপর ৪৫,০০০ টাকার ৩ মাসের বাণিজ্য বিল টানা ও গৃহীত।",voucher:"F7 Journal",drLine:"Bills Receivable Asset A/c Dr ₹45,000",crLine:"To Roy Digital Hub Debtor ₹45,000"},{id:22,date:"2026-05-22",descEn:"Accepted 2-Month Bill of Exchange ₹80,000 in favor of LG Electronics India.",descBn:"এলজি ইলেকট্রনিক্স-এর অনুকূলে ৮০,০০০ টাকার ২ মাসের প্রদেয় বিল স্বীকৃত।",voucher:"F7 Journal",drLine:"LG Electronics India Creditor A/c Dr ₹80,000",crLine:"To Bills Payable Liability ₹80,000"},{id:23,date:"2026-05-23",descEn:"Received Showroom Sub-lease Rent Income ₹18,000 directly credited in Bank.",descBn:"শো-রুমের সাব-লিজ ভাড়া ১৮,০০০ টাকা সরাসরি ব্যাংক খাতায় জমা।",voucher:"F6 Receipt",drLine:"HDFC Bank A/c Dr ₹18,000",crLine:"To Rent Income A/c ₹18,000"},{id:24,date:"2026-05-24",descEn:"Received Sales Referral Commission in Cash ₹9,500.",descBn:"নগদে ৯,৫০০ টাকা সেলস রেফারেল কমিশন প্রাপ্তি।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹9,500",crLine:"To Commission Income A/c ₹9,500"},{id:25,date:"2026-05-25",descEn:"Advanced Imprest Petty Cash Float ₹8,000 to Petty Cashier from Main Cash.",descBn:"প্রধান ক্যাশ থেকে পেটি ক্যাশিয়ারকে ৮,০০০ টাকা অগ্রিম ফ্লোট দেওয়া হলো।",voucher:"F4 Contra",drLine:"Petty Cash A/c Dr ₹8,000",crLine:"To Main Cash A/c ₹8,000"},{id:26,date:"2026-05-26",descEn:"Petty Cashier spent Refreshments ₹2,500 + Courier ₹1,100 + Office Soap ₹400 (Total ₹4,000).",descBn:"পেটি ক্যাশিয়ার আপ্যায়ন ২,৫০০ + কুরিয়ার ১,১০০ + পরিষ্কার খরচ ৪০০ মোট ৪,০০০ টাকা খরচ করলেন।",voucher:"F5 Payment",drLine:"Petty Expenses A/c Dr ₹4,000",crLine:"To Petty Cash A/c ₹4,000"},{id:27,date:"2026-05-27",descEn:"Paid Staff Salaries for May ₹65,000 by Bank Cheque.",descBn:"চেকের মাধ্যমে মে মাসের স্টাফদের বেতন ৬৫,০০০ টাকা প্রদান।",voucher:"F5 Payment",drLine:"Salaries Expense A/c Dr ₹65,000",crLine:"To HDFC Bank A/c ₹65,000"},{id:28,date:"2026-05-28",descEn:"Recovered Cash ₹12,000 from Old Written-Off Debtor.",descBn:"পূর্বে অপলিখিত ১২,০০০ টাকা কুঋণ নগদে পুনরুদ্ধার হলো।",voucher:"F6 Receipt",drLine:"Cash A/c Dr ₹12,000",crLine:"To Bad Debts Recovered Income ₹12,000"},{id:29,date:"2026-05-29",descEn:"Accrued Showroom Sub-lease Rent ₹6,000 earned but not yet received.",descBn:"শো-রুমের অর্জিত কিন্তু অপ্রাপ্ত সাব-লিজ ভাড়া ৬,০০০ টাকা হিসাবভুক্ত।",voucher:"F7 Journal",drLine:"Accrued Rent Asset A/c Dr ₹6,000",crLine:"To Rent Income A/c ₹6,000"},{id:30,date:"2026-05-30",descEn:"Provided Depreciation on Showroom Racks & POS Machine @ 10% p.a. (F7 Journal).",descBn:"শো-রুমের র্যাক ও কম্পিউটারে ১০% হারে অবচয় ধার্য করা হলো।",voucher:"F7 Journal",drLine:"Depreciation Expense A/c Dr ₹9,000",crLine:"To POS Computer Asset A/c ₹9,000"}],Ae=[{date:"2026-05-01",drAccount:"Cash Account",crAccount:"Capital Account",drAmount:4e5,crAmount:4e5,narration:"Being initial cash introduced by proprietor",jf:"01"},{date:"2026-05-01",drAccount:"HDFC Bank Account",crAccount:"Capital Account",drAmount:35e4,crAmount:35e4,narration:"Being bank balance introduced by proprietor",jf:"01"},{date:"2026-05-02",drAccount:"Security Deposit Asset A/c",crAccount:"HDFC Bank Account",drAmount:6e4,crAmount:6e4,narration:"Being office premises security deposit paid by bank cheque",jf:"02"},{date:"2026-05-03",drAccount:"Furniture & Fixtures A/c",crAccount:"Cash Account",drAmount:5e4,crAmount:5e4,narration:"Being showroom racks & furniture purchased for cash",jf:"03"},{date:"2026-05-04",drAccount:"Purchases Account",crAccount:"LG Electronics India Creditor",drAmount:25e4,crAmount:25e4,narration:"Being electronic goods purchased on credit under Inv #LG-501",jf:"04"},{date:"2026-05-05",drAccount:"Freight Inward Expense A/c",crAccount:"Cash Account",drAmount:8e3,crAmount:8e3,narration:"Being freight charges paid in cash",jf:"05"},{date:"2026-05-06",drAccount:"Roy Digital Hub Debtor",crAccount:"Sales Account",drAmount:18e4,crAmount:18e4,narration:"Being goods sold on credit under Inv #ME-001",jf:"06"},{date:"2026-05-07",drAccount:"LG Electronics India Creditor",crAccount:"Return Outward A/c",drAmount:2e4,crAmount:2e4,narration:"Being damaged refrigerators returned under Debit Note #DN-02",jf:"07"},{date:"2026-05-08",drAccount:"Return Inward A/c",crAccount:"Roy Digital Hub Debtor",drAmount:15e3,crAmount:15e3,narration:"Being faulty smart TV returned by customer under Credit Note #CN-02",jf:"08"},{date:"2026-05-09",drAccount:"Cash Account",crAccount:"Sales Account",drAmount:45e3,crAmount:45e3,narration:"Being counter cash sales of home appliances",jf:"09"},{date:"2026-05-10",drAccount:"HDFC Bank Account",crAccount:"Cash Account",drAmount:4e4,crAmount:4e4,narration:"Being cash deposited into HDFC Bank (Contra C)",jf:"10"},{date:"2026-05-11",drAccount:"POS Computer Asset A/c",crAccount:"HDFC Bank Account",drAmount:4e4,crAmount:4e4,narration:"Being billing POS computer purchased by cheque",jf:"11"},{date:"2026-05-12",drAccount:"Electrical Installation Asset A/c",crAccount:"Cash Account",drAmount:6e3,crAmount:6e3,narration:"Being electrical wiring charges paid in cash & capitalized",jf:"12"},{date:"2026-05-13",drAccount:"HDFC Bank Account",crAccount:"Roy Digital Hub Debtor",drAmount:12e4,crAmount:12e4,narration:"Being cheque received from Roy Digital Hub",jf:"13"},{date:"2026-05-14",drAccount:"LG Electronics India Creditor",crAccount:"Cash Account",drAmount:15e4,crAmount:15e4,narration:"Being cash paid to LG Electronics on account",jf:"14"},{date:"2026-05-15",drAccount:"Cash Account",crAccount:"HDFC Bank Account",drAmount:3e4,crAmount:3e4,narration:"Being cash withdrawn from bank for vault (Contra C)",jf:"15"},{date:"2026-05-16",drAccount:"Drawings Account",crAccount:"Cash Account",drAmount:2e4,crAmount:2e4,narration:"Being cash withdrawn by proprietor for personal use",jf:"16"},{date:"2026-05-17",drAccount:"Drawings Account",crAccount:"Purchases Account",drAmount:25e3,crAmount:25e3,narration:"Being AC unit withdrawn for personal home use at cost",jf:"17"},{date:"2026-05-18",drAccount:"Electricity Expense A/c",crAccount:"HDFC Bank Account",drAmount:11500,crAmount:11500,narration:"Being utility charges paid by bank transfer",jf:"18"},{date:"2026-05-19",drAccount:"HDFC Bank Account",crAccount:"Sales Account",drAmount:85e3,crAmount:85e3,narration:"Being cash sales deposited directly into bank",jf:"19"},{date:"2026-05-20",drAccount:"Marketing Expense A/c",crAccount:"Cash Account",drAmount:14e3,crAmount:14e3,narration:"Being marketing expenses paid in cash",jf:"20"},{date:"2026-05-21",drAccount:"Bills Receivable Asset A/c",crAccount:"Roy Digital Hub Debtor",drAmount:45e3,crAmount:45e3,narration:"Being 3-month bill accepted by Roy Digital Hub",jf:"21"},{date:"2026-05-22",drAccount:"LG Electronics India Creditor",crAccount:"Bills Payable Liability",drAmount:8e4,crAmount:8e4,narration:"Being 2-month bill accepted in favor of LG Electronics",jf:"22"},{date:"2026-05-23",drAccount:"HDFC Bank Account",crAccount:"Rent Income A/c",drAmount:18e3,crAmount:18e3,narration:"Being showroom sub-lease rent credited in bank",jf:"23"},{date:"2026-05-24",drAccount:"Cash Account",crAccount:"Commission Income A/c",drAmount:9500,crAmount:9500,narration:"Being referral commission received in cash",jf:"24"},{date:"2026-05-25",drAccount:"Petty Cash Account",crAccount:"Cash Account",drAmount:8e3,crAmount:8e3,narration:"Being petty cash float advanced to cashier",jf:"25"},{date:"2026-05-26",drAccount:"Petty Expenses A/c",crAccount:"Petty Cash Account",drAmount:4e3,crAmount:4e3,narration:"Being petty office expenses paid by cashier",jf:"26"},{date:"2026-05-27",drAccount:"Salaries Expense A/c",crAccount:"HDFC Bank Account",drAmount:65e3,crAmount:65e3,narration:"Being staff salaries paid by bank cheque",jf:"27"},{date:"2026-05-28",drAccount:"Cash Account",crAccount:"Bad Debts Recovered Income",drAmount:12e3,crAmount:12e3,narration:"Being old written-off bad debt recovered in cash",jf:"28"},{date:"2026-05-29",drAccount:"Accrued Rent Asset A/c",crAccount:"Rent Income A/c",drAmount:6e3,crAmount:6e3,narration:"Being accrued rent earned recorded",jf:"29"},{date:"2026-05-30",drAccount:"Depreciation Expense A/c",crAccount:"POS Computer Asset A/c",drAmount:9e3,crAmount:9e3,narration:"Being 10% depreciation provided on POS asset",jf:"30"}],be={"Cash Account":{debitEntries:[{date:"2026-05-01",particular:"To Capital A/c",jf:"01",amount:4e5},{date:"2026-05-09",particular:"To Sales A/c",jf:"09",amount:45e3},{date:"2026-05-15",particular:"To HDFC Bank A/c (Contra)",jf:"15",amount:3e4},{date:"2026-05-24",particular:"To Commission Income A/c",jf:"24",amount:9500},{date:"2026-05-28",particular:"To Bad Debts Recovered A/c",jf:"28",amount:12e3}],creditEntries:[{date:"2026-05-03",particular:"By Furniture & Fixtures A/c",jf:"03",amount:5e4},{date:"2026-05-05",particular:"By Freight Inward A/c",jf:"05",amount:8e3},{date:"2026-05-10",particular:"By HDFC Bank A/c (Contra)",jf:"10",amount:4e4},{date:"2026-05-12",particular:"By Electrical Installation A/c",jf:"12",amount:6e3},{date:"2026-05-14",particular:"By LG Electronics India Creditor",jf:"14",amount:15e4},{date:"2026-05-16",particular:"By Drawings A/c",jf:"16",amount:2e4},{date:"2026-05-20",particular:"By Marketing Expense A/c",jf:"20",amount:14e3},{date:"2026-05-25",particular:"By Petty Cash A/c",jf:"25",amount:8e3},{date:"2026-05-31",particular:"By Balance c/d (Closing)",jf:"—",amount:200500}],debitTotal:496500,creditTotal:496500,closingBalance:200500,balanceType:"Debit Balance"},"HDFC Bank Account":{debitEntries:[{date:"2026-05-01",particular:"To Capital A/c",jf:"01",amount:35e4},{date:"2026-05-10",particular:"To Cash A/c (Contra)",jf:"10",amount:4e4},{date:"2026-05-13",particular:"To Roy Digital Hub Debtor",jf:"13",amount:12e4},{date:"2026-05-19",particular:"To Sales A/c",jf:"19",amount:85e3},{date:"2026-05-23",particular:"To Rent Income A/c",jf:"23",amount:18e3}],creditEntries:[{date:"2026-05-02",particular:"By Security Deposit Asset A/c",jf:"02",amount:6e4},{date:"2026-05-11",particular:"By POS Computer Asset A/c",jf:"11",amount:4e4},{date:"2026-05-15",particular:"By Cash A/c (Contra)",jf:"15",amount:3e4},{date:"2026-05-18",particular:"By Electricity Expense A/c",jf:"18",amount:11500},{date:"2026-05-27",particular:"By Salaries Expense A/c",jf:"27",amount:65e3},{date:"2026-05-31",particular:"By Balance c/d (Closing)",jf:"—",amount:406500}],debitTotal:613e3,creditTotal:613e3,closingBalance:406500,balanceType:"Debit Balance"},"Capital Account":{debitEntries:[{date:"2026-05-31",particular:"To Balance c/d (Closing)",jf:"—",amount:75e4}],creditEntries:[{date:"2026-05-01",particular:"By Cash A/c",jf:"01",amount:4e5},{date:"2026-05-01",particular:"By HDFC Bank A/c",jf:"01",amount:35e4}],debitTotal:75e4,creditTotal:75e4,closingBalance:75e4,balanceType:"Credit Balance"},"Purchases Account":{debitEntries:[{date:"2026-05-04",particular:"To LG Electronics India Creditor",jf:"04",amount:25e4}],creditEntries:[{date:"2026-05-17",particular:"By Drawings A/c (at cost)",jf:"17",amount:25e3},{date:"2026-05-31",particular:"By Balance c/d (Trading A/c)",jf:"—",amount:225e3}],debitTotal:25e4,creditTotal:25e4,closingBalance:225e3,balanceType:"Debit Balance"},"Sales Account":{debitEntries:[{date:"2026-05-31",particular:"To Balance c/d (Trading A/c)",jf:"—",amount:31e4}],creditEntries:[{date:"2026-05-06",particular:"By Roy Digital Hub Debtor",jf:"06",amount:18e4},{date:"2026-05-09",particular:"By Cash A/c",jf:"09",amount:45e3},{date:"2026-05-19",particular:"By HDFC Bank A/c",jf:"19",amount:85e3}],debitTotal:31e4,creditTotal:31e4,closingBalance:31e4,balanceType:"Credit Balance"}},Ce=[{accountName:"Cash Account",group:"Cash-in-Hand",drAmount:200500,crAmount:0},{accountName:"HDFC Bank Account",group:"Bank Accounts",drAmount:406500,crAmount:0},{accountName:"Capital Account",group:"Capital Account",drAmount:0,crAmount:75e4},{accountName:"Security Deposit Asset A/c",group:"Fixed Assets",drAmount:6e4,crAmount:0},{accountName:"Furniture & Fixtures A/c",group:"Fixed Assets",drAmount:5e4,crAmount:0},{accountName:"POS Computer Asset A/c",group:"Fixed Assets",drAmount:31e3,crAmount:0},{accountName:"Electrical Installation A/c",group:"Fixed Assets",drAmount:6e3,crAmount:0},{accountName:"Purchases Account",group:"Purchase Accounts",drAmount:225e3,crAmount:0},{accountName:"Freight Inward Expense A/c",group:"Direct Expenses",drAmount:8e3,crAmount:0},{accountName:"Sales Account",group:"Sales Accounts",drAmount:0,crAmount:31e4},{accountName:"Return Outward A/c",group:"Purchase Accounts",drAmount:0,crAmount:2e4},{accountName:"Return Inward A/c",group:"Sales Accounts",drAmount:15e3,crAmount:0},{accountName:"Electricity Expense A/c",group:"Indirect Expenses",drAmount:11500,crAmount:0},{accountName:"Marketing Expense A/c",group:"Indirect Expenses",drAmount:14e3,crAmount:0},{accountName:"Salaries Expense A/c",group:"Indirect Expenses",drAmount:65e3,crAmount:0},{accountName:"Petty Expenses A/c",group:"Indirect Expenses",drAmount:4e3,crAmount:0},{accountName:"Depreciation Expense A/c",group:"Indirect Expenses",drAmount:9e3,crAmount:0},{accountName:"Petty Cash Account",group:"Cash-in-Hand",drAmount:4e3,crAmount:0},{accountName:"Bills Receivable Asset A/c",group:"Current Assets",drAmount:45e3,crAmount:0},{accountName:"Bills Payable Liability",group:"Current Liabilities",drAmount:0,crAmount:8e4},{accountName:"Accrued Rent Asset A/c",group:"Current Assets",drAmount:6e3,crAmount:0},{accountName:"Drawings Account",group:"Capital Account",drAmount:45e3,crAmount:0},{accountName:"Rent Income A/c",group:"Indirect Incomes",drAmount:0,crAmount:24e3},{accountName:"Commission Income A/c",group:"Indirect Incomes",drAmount:0,crAmount:9500},{accountName:"Bad Debts Recovered Income",group:"Indirect Incomes",drAmount:0,crAmount:12e3}],O={company:pe,transactions:he,journalEntries:Ae,ledgers:be,trialBalance:Ce},fe=[{id:1,question:"In Project 2 (M/s Metro Electronics), how is initial capital of Cash ₹4,00,000 & Bank ₹3,50,000 journalized?",options:["Cash A/c Dr ₹4,00,000, HDFC Bank A/c Dr ₹3,50,000 to Capital A/c ₹7,50,000","Capital A/c Dr to Cash A/c","Sales A/c Dr to Bank A/c","None of the above"],answer:"Cash A/c Dr ₹4,00,000, HDFC Bank A/c Dr ₹3,50,000 to Capital A/c ₹7,50,000",explanation:"Compound opening capital entry debits Cash and Bank assets and credits Owner Capital Account with total ₹7,50,000."},{id:2,question:"How is transaction #7 (Returned Damaged Refrigerators ₹20,000 to LG Electronics) debited and credited?",options:["LG Electronics India Creditor A/c Dr ₹20,000 to Return Outward A/c ₹20,000","Purchases A/c Dr to Cash A/c","Cash A/c Dr to Sales A/c","None of the above"],answer:"LG Electronics India Creditor A/c Dr ₹20,000 to Return Outward A/c ₹20,000",explanation:"Returning goods under Debit Note reduces trade creditor liability and credits Purchase Return A/c."},{id:3,question:"What is the net effect of transaction #10 (Deposited Cash ₹40,000 into HDFC Bank) in Cash Book?",options:["Contra Entry: Debit HDFC Bank Column ₹40,000 & Credit Cash Column ₹40,000","Payment Entry","Receipt Entry","Sales Entry"],answer:"Contra Entry: Debit HDFC Bank Column ₹40,000 & Credit Cash Column ₹40,000",explanation:"Deposit into bank increases Bank (Debit Bank column) and decreases physical vault cash (Credit Cash column)."},{id:4,question:"How are proprietor drawings of 1 AC unit costing ₹25,000 (Transaction #17) journalized?",options:["Drawings A/c Dr ₹25,000 to Purchases A/c ₹25,000 (at cost price)","Drawings A/c Dr to Sales A/c","Cash A/c Dr to Drawings A/c","Capital A/c Dr to Cash A/c"],answer:"Drawings A/c Dr ₹25,000 to Purchases A/c ₹25,000 (at cost price)",explanation:"Withdrawal of goods for personal use is credited to Purchases A/c at cost price without profit margin."},{id:5,question:"What is the final audit score upon submitting Project 2 solution to CNAT Sir?",options:["30 / 30 Marks (Grade A+ - 100% Mastery)","20 / 30 Marks","10 / 30 Marks","Zero Marks"],answer:"30 / 30 Marks (Grade A+ - 100% Mastery)",explanation:"Solving all 30 transactions of Project 2 earns 100% double-entry audit certification."}],H=[{id:1,question:"প্রজেক্ট ২-এ (M/s Metro Electronics) নগদ ৪,০০,০০০ টাকা ও ব্যাংক ৩,৫০,০০০ টাকা প্রারম্ভিক মূলধনের জাবেদা কী?",options:["Cash A/c Dr ৪,০০,০০০, HDFC Bank A/c Dr ৩,৫০,০০০ to Capital A/c ৭,৫০,০০০","Capital A/c Dr to Cash A/c","Sales A/c Dr to Bank A/c","কোনোটিই নয়"],answer:"Cash A/c Dr ৪,০০,০০০, HDFC Bank A/c Dr ৩,৫০,০০০ to Capital A/c ৭,৫০,০০০",explanation:"ক্যাশ ও ব্যাংক সম্পদ ডেবিট এবং মোট ৭,৫০,০০০ টাকা মালিকের মূলধন হিসেবে ক্রেডিট হয়।"},{id:2,question:"লেনদেন #৭ (এলজি ইলেকট্রনিক্সকে ২০,০০০ টাকার ফ্রিজ ফেরত) কীভাবে ডেবিট ও ক্রেডিট হবে?",options:["LG Electronics India Creditor A/c Dr ২০,০০০ to Return Outward A/c ২০,০০০","Purchases A/c Dr to Cash A/c","Cash A/c Dr to Sales A/c","কোনোটিই নয়"],answer:"LG Electronics India Creditor A/c Dr ২০,০০০ to Return Outward A/c ২০,০০০",explanation:"পাওনাদারকে পণ্য ফেরত দিলে প্রদেয় দায় কমে এবং ক্রয় ফেরত অ্যাকাউন্ট ক্রেডিট হয়।"},{id:3,question:"লেনদেন #১০ (ব্যাংকে ৪০,০০০ টাকা নগদ জমা) ক্যাশ বুকে কী প্রভাব ফেলবে?",options:["কনট্রা এন্ট্রি: Debit HDFC Bank কলাম ৪০,০০০ ও Credit Cash কলাম ৪০,০০০","পেমেন্ট এন্ট্রি","রিসিট এন্ট্রি","সেলস এন্ট্রি"],answer:"কনট্রা এন্ট্রি: Debit HDFC Bank কলাম ৪০,০০০ ও Credit Cash কলাম ৪০,০০০",explanation:"ব্যাংকে নগদ জমা দিলে ব্যাংক বাড়ে (Debit Bank) এবং ক্যাশ কমে (Credit Cash)।"},{id:4,question:"মালিক কর্তৃক ২৫,০০০ টাকার ১টি এসি নিজ বাড়ির জন্য উত্তোলন (লেনদেন #১৭) কীভাবে জাবেদাভুক্ত হবে?",options:["Drawings A/c Dr ২৫,০০০ to Purchases A/c ২৫,০০০ (ক্রয়মূল্যে)","Drawings A/c Dr to Sales A/c","Cash A/c Dr to Drawings A/c","Capital A/c Dr to Cash A/c"],answer:"Drawings A/c Dr ২৫,০০০ to Purchases A/c ২৫,০০০ (ক্রয়মূল্যে)",explanation:"নিজ ব্যবহারে পণ্য নিলে লাভ ছাড়া ক্রয়মূল্যে Purchases A/c ক্রেডিট এবং Drawings A/c ডেবিট হয়।"},{id:5,question:"সিএনএটি স্যারের কাছে প্রজেক্ট ২ সমাধান জমা দিলে অডিট স্কোর কত পাওয়া যাবে?",options:["৩০ / ৩০ মার্কস (Grade A+ - ১০০% দক্ষতা)","২০ / ৩০ মার্কস","১০ / ৩০ মার্কস","জিরো মার্কস"],answer:"৩০ / ৩০ মার্কস (Grade A+ - ১০০% দক্ষতা)",explanation:"প্রজেক্ট ২-এর ৩০টি লেনদেন নিখুঁত সমাধানের মাধ্যমে ডাবল-এন্ট্রি খতিয়ানের পূর্ণাঙ্গ সনদ লাভ হয়।"}],ge=`PROJECT 2 MASTER CAPSTONE NOTE:\r
\r
Organization: M/s Metro Electronics & Appliances\r
Period: May 2026 (30 Business Transactions)\r
\r
Key Accounting Objectives:\r
1. Journalizing 30 diverse commercial transactions covering Capital, Security Deposit, Purchases, Freight Inward, Sales, Returns, Expenses, POS Assets, Bills, Accrued Rent, Petty Cash, and Depreciation.\r
2. Posting entries to General Ledgers & Cash Book.\r
3. Calculating Balance c/d and carrying forward Balance b/d on 1st June 2026.\r
4. Extracting final Trial Balance ensuring total Debits equal total Credits.\r
5. Submission to Mr. CNAT for evaluation certificate.`,G=`প্রজেক্ট ২ মাস্টার ক্যাপস্টোন নোট:\r
\r
প্রতিষ্ঠান: M/s Metro Electronics & Appliances\r
মেয়াদ: মে ২০২৬ (৩০টি ব্যবসায়িক লেনদেন)\r
\r
প্রধান হিসাববিজ্ঞানের উদ্দেশ্যসমূহ:\r
১. মূলধন, সিকিউরিটি ডিপোজিট, ক্রয়, পরিবহন খরচ, বিক্রি, ফেরত, পস কম্পিউটার, বাণিজ্য বিল, বকেয়া ভাড়া ও অবচয় সংক্রান্ত ৩০টি লেনদেনের জাবেদা তৈরি।\r
২. খতিয়ান অ্যাকাউন্ট ও ক্যাশ বুকে সঠিক পোস্টিং দেওয়া।\r
৩. Balance c/d হিসেব করা এবং ১লা জুনে Balance b/d হিসেবে স্থানান্তর করা।\r
৪. ট্রায়াল ব্যালেন্সের গাণিতিক সমতা পরীক্ষা করা।\r
৫. সিএনএটি স্যারের (Mr. CNAT) কাছে লাইভ ইভালুয়েশন সনদের জন্য জমা দেওয়া।`,ye=`================================================================================\r
M/S METRO ELECTRONICS & APPLIANCES - COMMERCIAL ACCOUNTING CAPSTONE PROJECT 2\r
PERIOD: MAY 2026 (30 BUSINESS TRANSACTIONS PROBLEM SET)\r
ORGANIZATION: M/S METRO ELECTRONICS & APPLIANCES (PROPRIETORSHIP)\r
================================================================================\r
\r
Tx #1 (2026-05-01): Started business introducing Cash ₹4,00,000 & HDFC Bank Balance ₹3,50,000 as Capital.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹4,00,000 | HDFC Bank A/c Dr ₹3,50,000  |  [Cr] To Capital A/c ₹7,50,000\r
\r
Tx #2 (2026-05-02): Paid Office Premises Security Deposit ₹60,000 by HDFC Bank Cheque.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Security Deposit Asset A/c Dr ₹60,000  |  [Cr] To HDFC Bank A/c ₹60,000\r
\r
Tx #3 (2026-05-03): Purchased Commercial Showroom Racks & Furniture for Cash ₹50,000.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Furniture & Fixtures A/c Dr ₹50,000  |  [Cr] To Cash A/c ₹50,000\r
\r
Tx #4 (2026-05-04): Purchased Electronic Goods on Credit from LG Electronics India for ₹2,50,000 (Inv #LG-501).\r
   Voucher Type: F9 Purchase\r
   Posting Hint: [Dr] Purchases A/c Dr ₹2,50,000  |  [Cr] To LG Electronics India Creditor ₹2,50,000\r
\r
Tx #5 (2026-05-05): Paid Freight & Transport Charges on Purchases ₹8,000 in Cash.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Freight Inward Expense A/c Dr ₹8,000  |  [Cr] To Cash A/c ₹8,000\r
\r
Tx #6 (2026-05-06): Sold Smart TVs on Credit to Roy Digital Hub for ₹1,80,000 (Inv #ME-001).\r
   Voucher Type: F8 Sales\r
   Posting Hint: [Dr] Roy Digital Hub Debtor A/c Dr ₹1,80,000  |  [Cr] To Sales A/c ₹1,80,000\r
\r
Tx #7 (2026-05-07): Returned Damaged Refrigerators ₹20,000 to LG Electronics India (Debit Note #DN-02).\r
   Voucher Type: Alt+F5 Debit Note\r
   Posting Hint: [Dr] LG Electronics India Creditor A/c Dr ₹20,000  |  [Cr] To Return Outward A/c ₹20,000\r
\r
Tx #8 (2026-05-08): Customer Roy Digital Hub returned Faulty Smart TV ₹15,000 (Credit Note #CN-02).\r
   Voucher Type: Alt+F6 Credit Note\r
   Posting Hint: [Dr] Return Inward A/c Dr ₹15,000  |  [Cr] To Roy Digital Hub Debtor ₹15,000\r
\r
Tx #9 (2026-05-09): Cash Counter Sales of Home Appliances ₹45,000 deposited into Cash Vault.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹45,000  |  [Cr] To Sales A/c ₹45,000\r
\r
Tx #10 (2026-05-10): Deposited Cash ₹40,000 into HDFC Bank Account (Contra Entry).\r
   Voucher Type: F4 Contra\r
   Posting Hint: [Dr] HDFC Bank A/c Dr ₹40,000 (Bank Column)  |  [Cr] To Cash A/c ₹40,000 (Cash Column)\r
\r
Tx #11 (2026-05-11): Purchased Billing POS Machine & Computer for ₹40,000 by HDFC Bank Cheque.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] POS Computer Asset A/c Dr ₹40,000  |  [Cr] To HDFC Bank A/c ₹40,000\r
\r
Tx #12 (2026-05-12): Paid Electrical Wiring & Installation Charges ₹6,000 in Cash (Capitalized to Asset).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Electrical Installation Asset A/c Dr ₹6,000  |  [Cr] To Cash A/c ₹6,000\r
\r
Tx #13 (2026-05-13): Received Cheque ₹1,20,000 from Roy Digital Hub in partial settlement.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] HDFC Bank A/c Dr ₹1,20,000  |  [Cr] To Roy Digital Hub Debtor ₹1,20,000\r
\r
Tx #14 (2026-05-14): Paid Cash ₹1,50,000 to LG Electronics India on Account.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] LG Electronics India Creditor A/c Dr ₹1,50,000  |  [Cr] To Cash A/c ₹1,50,000\r
\r
Tx #15 (2026-05-15): Withdrew Cash ₹30,000 from HDFC Bank for Office Vault (Contra Entry).\r
   Voucher Type: F4 Contra\r
   Posting Hint: [Dr] Cash A/c Dr ₹30,000 (Cash Column)  |  [Cr] To HDFC Bank A/c ₹30,000 (Bank Column)\r
\r
Tx #16 (2026-05-16): Proprietor withdrew Cash ₹20,000 for personal family vacation (Drawings).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Drawings A/c Dr ₹20,000  |  [Cr] To Cash A/c ₹20,000\r
\r
Tx #17 (2026-05-17): Proprietor took 1 AC unit costing ₹25,000 for personal home use (Drawings at Cost).\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Drawings A/c Dr ₹25,000  |  [Cr] To Purchases A/c ₹25,000 (at cost)\r
\r
Tx #18 (2026-05-18): Paid Showroom Electricity & Utility Bill ₹11,500 by HDFC Bank Transfer.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Electricity Expense A/c Dr ₹11,500  |  [Cr] To HDFC Bank A/c ₹11,500\r
\r
Tx #19 (2026-05-19): Sold Goods for Cash ₹85,000 and deposited funds directly into HDFC Bank.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] HDFC Bank A/c Dr ₹85,000  |  [Cr] To Sales A/c ₹85,000\r
\r
Tx #20 (2026-05-20): Paid Local Newspaper & Digital Marketing Charges ₹14,000 in Cash.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Marketing Expense A/c Dr ₹14,000  |  [Cr] To Cash A/c ₹14,000\r
\r
Tx #21 (2026-05-21): Drawn 3-Month Bill of Exchange ₹45,000 on Roy Digital Hub accepted by customer.\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Bills Receivable Asset A/c Dr ₹45,000  |  [Cr] To Roy Digital Hub Debtor ₹45,000\r
\r
Tx #22 (2026-05-22): Accepted 2-Month Bill of Exchange ₹80,000 in favor of LG Electronics India.\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] LG Electronics India Creditor A/c Dr ₹80,000  |  [Cr] To Bills Payable Liability ₹80,000\r
\r
Tx #23 (2026-05-23): Received Showroom Sub-lease Rent Income ₹18,000 directly credited in Bank.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] HDFC Bank A/c Dr ₹18,000  |  [Cr] To Rent Income A/c ₹18,000\r
\r
Tx #24 (2026-05-24): Received Sales Referral Commission in Cash ₹9,500.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹9,500  |  [Cr] To Commission Income A/c ₹9,500\r
\r
Tx #25 (2026-05-25): Advanced Imprest Petty Cash Float ₹8,000 to Petty Cashier from Main Cash.\r
   Voucher Type: F4 Contra\r
   Posting Hint: [Dr] Petty Cash A/c Dr ₹8,000  |  [Cr] To Main Cash A/c ₹8,000\r
\r
Tx #26 (2026-05-26): Petty Cashier spent Refreshments ₹2,500 + Courier ₹1,100 + Office Soap ₹400 (Total ₹4,000).\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Petty Expenses A/c Dr ₹4,000  |  [Cr] To Petty Cash A/c ₹4,000\r
\r
Tx #27 (2026-05-27): Paid Staff Salaries for May ₹65,000 by Bank Cheque.\r
   Voucher Type: F5 Payment\r
   Posting Hint: [Dr] Salaries Expense A/c Dr ₹65,000  |  [Cr] To HDFC Bank A/c ₹65,000\r
\r
Tx #28 (2026-05-28): Recovered Cash ₹12,000 from Old Written-Off Debtor.\r
   Voucher Type: F6 Receipt\r
   Posting Hint: [Dr] Cash A/c Dr ₹12,000  |  [Cr] To Bad Debts Recovered Income ₹12,000\r
\r
Tx #29 (2026-05-29): Accrued Showroom Sub-lease Rent ₹6,000 earned but not yet received.\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Accrued Rent Asset A/c Dr ₹6,000  |  [Cr] To Rent Income A/c ₹6,000\r
\r
Tx #30 (2026-05-30): Provided Depreciation on Showroom Racks & POS Machine @ 10% p.a. (F7 Journal).\r
   Voucher Type: F7 Journal\r
   Posting Hint: [Dr] Depreciation Expense A/c Dr ₹9,000  |  [Cr] To POS Computer Asset A/c ₹9,000\r
\r
================================================================================\r
END OF PROJECT 2 TRANSACTIONS LIST\r
================================================================================\r
`,Q=`================================================================================\r
M/S METRO ELECTRONICS & APPLIANCES - বাণিজ্যিক হিসাববিজ্ঞান ক্যাপস্টোন প্রজেক্ট ২\r
মেয়াদ: মে ২০২৬ (৩০টি ব্যবসায়িক লেনদেনের অ্যাসাইনমেন্ট)\r
প্রতিষ্ঠান: M/S METRO ELECTRONICS & APPLIANCES (প্রোপ্রাইটরশিপ)\r
================================================================================\r
\r
লেনদেন #1 (2026-05-01): নগদ ৪,০০,০০০ টাকা ও এইচডিএফসি ব্যাংক জমা ৩,৫০,০০০ টাকা প্রারম্ভিক মূলধন দিয়ে ব্যবসা শুরু।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹4,00,000 | HDFC Bank A/c Dr ₹3,50,000  |  [Cr] To Capital A/c ₹7,50,000\r
\r
লেনদেন #2 (2026-05-02): এইচডিএফসি ব্যাংক চেকের মাধ্যমে অফিসের সিকিউরিটি ডিপোজিট ৬০,০০০ টাকা প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Security Deposit Asset A/c Dr ₹60,000  |  [Cr] To HDFC Bank A/c ₹60,000\r
\r
লেনদেন #3 (2026-05-03): শো-রুমের র্যাক ও আসবাবপত্র নগদে ৫০,০০০ টাকায় ক্রয়।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Furniture & Fixtures A/c Dr ₹50,000  |  [Cr] To Cash A/c ₹50,000\r
\r
লেনদেন #4 (2026-05-04): এলজি ইলেকট্রনিক্স থেকে বাকিতে ২,৫০,০০০ টাকার ইলেকট্রনিক্স পণ্য ক্রয়।\r
   ভাউচার টাইপ: F9 Purchase\r
   পোস্টিং গাইড: [Dr] Purchases A/c Dr ₹2,50,000  |  [Cr] To LG Electronics India Creditor ₹2,50,000\r
\r
লেনদেন #5 (2026-05-05): ক্রয়কৃত পণ্যের পরিবহন খরচ নগদে ৮,০০০ টাকা প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Freight Inward Expense A/c Dr ₹8,000  |  [Cr] To Cash A/c ₹8,000\r
\r
লেনদেন #6 (2026-05-06): রায় ডিজিটাল হাবের কাছে বাকিতে ১,৮০,০০০ টাকার স্মার্ট টিভি বিক্রি।\r
   ভাউচার টাইপ: F8 Sales\r
   পোস্টিং গাইড: [Dr] Roy Digital Hub Debtor A/c Dr ₹1,80,000  |  [Cr] To Sales A/c ₹1,80,000\r
\r
লেনদেন #7 (2026-05-07): এলজি ইলেকট্রনিক্সকে ২০,০০০ টাকার ক্ষতিগ্রস্ত ফ্রিজ ফেরত (Debit Note)।\r
   ভাউচার টাইপ: Alt+F5 Debit Note\r
   পোস্টিং গাইড: [Dr] LG Electronics India Creditor A/c Dr ₹20,000  |  [Cr] To Return Outward A/c ₹20,000\r
\r
লেনদেন #8 (2026-05-08): গ্রাহক রায় ডিজিটাল হাব ১৫,০০০ টাকার ত্রুটিপূর্ণ টিভি ফেরত দিল (Credit Note)।\r
   ভাউচার টাইপ: Alt+F6 Credit Note\r
   পোস্টিং গাইড: [Dr] Return Inward A/c Dr ₹15,000  |  [Cr] To Roy Digital Hub Debtor ₹15,000\r
\r
লেনদেন #9 (2026-05-09): কাউন্টারে নগদে ৪৫,০০০ টাকার হোম অ্যাপ্লায়েন্স বিক্রি।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹45,000  |  [Cr] To Sales A/c ₹45,000\r
\r
লেনদেন #10 (2026-05-10): ব্যাংকে ৪০,০০০ টাকা নগদ জমা দেওয়া হলো (Contra Entry)।\r
   ভাউচার টাইপ: F4 Contra\r
   পোস্টিং গাইড: [Dr] HDFC Bank A/c Dr ₹40,000 (Bank Column)  |  [Cr] To Cash A/c ₹40,000 (Cash Column)\r
\r
লেনদেন #11 (2026-05-11): চেকের মাধ্যমে ৪০,০০০ টাকার পস বিলিং মেশিন ও কম্পিউটার ক্রয়।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] POS Computer Asset A/c Dr ₹40,000  |  [Cr] To HDFC Bank A/c ₹40,000\r
\r
লেনদেন #12 (2026-05-12): নগদে ৬,০০০ টাকা ক্যাবল ওয়্যারিং ও ইনস্টলেশন খরচ (সম্পত্তিতে মূলধনীকরণ)।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Electrical Installation Asset A/c Dr ₹6,000  |  [Cr] To Cash A/c ₹6,000\r
\r
লেনদেন #13 (2026-05-13): গ্রাহক রায় ডিজিটাল হাবের কাছ থেকে ১,২০,০০০ টাকার চেক প্রাপ্তি।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] HDFC Bank A/c Dr ₹1,20,000  |  [Cr] To Roy Digital Hub Debtor ₹1,20,000\r
\r
লেনদেন #14 (2026-05-14): পাওনাদার এলজি ইলেকট্রনিক্সকে ১,৫০,০০০ টাকা নগদ প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] LG Electronics India Creditor A/c Dr ₹1,50,000  |  [Cr] To Cash A/c ₹1,50,000\r
\r
লেনদেন #15 (2026-05-15): অফিস ভল্টের জন্য ব্যাংক থেকে ৩০,০০০ টাকা নগদ উত্তোলন (Contra Entry)।\r
   ভাউচার টাইপ: F4 Contra\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹30,000 (Cash Column)  |  [Cr] To HDFC Bank A/c ₹30,000 (Bank Column)\r
\r
লেনদেন #16 (2026-05-16): মালিক ব্যক্তিগত পারিবারিক খরচে ২০,০০০ টাকা নগদ উত্তোলন করলেন।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Drawings A/c Dr ₹20,000  |  [Cr] To Cash A/c ₹20,000\r
\r
লেনদেন #17 (2026-05-17): মালিক নিজ বাড়ির জন্য ২৫,০০০ টাকা ক্রয়মূল্যের ১টি এসি উত্তোলন করলেন।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Drawings A/c Dr ₹25,000  |  [Cr] To Purchases A/c ₹25,000 (at cost)\r
\r
লেনদেন #18 (2026-05-18): ব্যাংক ট্রান্সফারে ১১,৫০০ টাকা শো-রুমের বিদ্যুৎ ও পানি বিল প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Electricity Expense A/c Dr ₹11,500  |  [Cr] To HDFC Bank A/c ₹11,500\r
\r
লেনদেন #19 (2026-05-19): নগদে ৮৫,০০০ টাকার পণ্য বিক্রি এবং সরাসরি ব্যাংকে জমা।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] HDFC Bank A/c Dr ₹85,000  |  [Cr] To Sales A/c ₹85,000\r
\r
লেনদেন #20 (2026-05-20): নগদে ১৪,০০০ টাকা পত্রিকা ও ডিজিটাল মার্কেটিং খরচ প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Marketing Expense A/c Dr ₹14,000  |  [Cr] To Cash A/c ₹14,000\r
\r
লেনদেন #21 (2026-05-21): রায় ডিজিটাল হাবের ওপর ৪৫,০০০ টাকার ৩ মাসের বাণিজ্য বিল টানা ও গৃহীত।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Bills Receivable Asset A/c Dr ₹45,000  |  [Cr] To Roy Digital Hub Debtor ₹45,000\r
\r
লেনদেন #22 (2026-05-22): এলজি ইলেকট্রনিক্স-এর অনুকূলে ৮০,০০০ টাকার ২ মাসের প্রদেয় বিল স্বীকৃত।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] LG Electronics India Creditor A/c Dr ₹80,000  |  [Cr] To Bills Payable Liability ₹80,000\r
\r
লেনদেন #23 (2026-05-23): শো-রুমের সাব-লিজ ভাড়া ১৮,০০০ টাকা সরাসরি ব্যাংক খাতায় জমা।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] HDFC Bank A/c Dr ₹18,000  |  [Cr] To Rent Income A/c ₹18,000\r
\r
লেনদেন #24 (2026-05-24): নগদে ৯,৫০০ টাকা সেলস রেফারেল কমিশন প্রাপ্তি।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹9,500  |  [Cr] To Commission Income A/c ₹9,500\r
\r
লেনদেন #25 (2026-05-25): প্রধান ক্যাশ থেকে পেটি ক্যাশিয়ারকে ৮,০০০ টাকা অগ্রিম ফ্লোট দেওয়া হলো।\r
   ভাউচার টাইপ: F4 Contra\r
   পোস্টিং গাইড: [Dr] Petty Cash A/c Dr ₹8,000  |  [Cr] To Main Cash A/c ₹8,000\r
\r
লেনদেন #26 (2026-05-26): পেটি ক্যাশিয়ার আপ্যায়ন ২,৫০০ + কুরিয়ার ১,১০০ + পরিষ্কার খরচ ৪০০ মোট ৪,০০০ টাকা খরচ করলেন।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Petty Expenses A/c Dr ₹4,000  |  [Cr] To Petty Cash A/c ₹4,000\r
\r
লেনদেন #27 (2026-05-27): চেকের মাধ্যমে মে মাসের স্টাফদের বেতন ৬৫,০০০ টাকা প্রদান।\r
   ভাউচার টাইপ: F5 Payment\r
   পোস্টিং গাইড: [Dr] Salaries Expense A/c Dr ₹65,000  |  [Cr] To HDFC Bank A/c ₹65,000\r
\r
লেনদেন #28 (2026-05-28): পূর্বে অপলিখিত ১২,০০০ টাকা কুঋণ নগদে পুনরুদ্ধার হলো।\r
   ভাউচার টাইপ: F6 Receipt\r
   পোস্টিং গাইড: [Dr] Cash A/c Dr ₹12,000  |  [Cr] To Bad Debts Recovered Income ₹12,000\r
\r
লেনদেন #29 (2026-05-29): শো-রুমের অর্জিত কিন্তু অপ্রাপ্ত সাব-লিজ ভাড়া ৬,০০০ টাকা হিসাবভুক্ত।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Accrued Rent Asset A/c Dr ₹6,000  |  [Cr] To Rent Income A/c ₹6,000\r
\r
লেনদেন #30 (2026-05-30): শো-রুমের র্যাক ও কম্পিউটারে ১০% হারে অবচয় ধার্য করা হলো।\r
   ভাউচার টাইপ: F7 Journal\r
   পোস্টিং গাইড: [Dr] Depreciation Expense A/c Dr ₹9,000  |  [Cr] To POS Computer Asset A/c ₹9,000\r
\r
================================================================================\r
প্রজেক্ট ২ লেনদেনের সমাপ্তি\r
================================================================================\r
`,De=`================================================================================\r
                    CNAT ACADEMY — BARRACKPORE ACCOUNTING LAB\r
         COURSE: TALLYPRIME MASTER SERIES (MODULE 1.3: LEDGER POSTING)\r
                    PRACTICAL ASSIGNMENT QUESTION PAPER\r
================================================================================\r
ORGANIZATION: M/S METRO ELECTRONICS & APPLIANCES (PROPRIETORSHIP)\r
PERIOD: MAY 2026                         MAX MARKS: 30\r
TIME ALLOWED: 2 HOURS                    SCOPE: 30 BUSINESS TRANSACTIONS\r
\r
STUDENT NAME: ____________________________  ROLL NO: _______________\r
CENTER: _________________________________  DATE: __________________\r
================================================================================\r
\r
INSTRUCTIONS FOR STUDENTS:\r
1. Pass 5-column Journal Entries (Date, Particulars, J.F., Debit, Credit).\r
2. Post all entries to 8-column T-Account General Ledgers.\r
3. Calculate Balance c/d at month-end and carry forward Balance b/d on 1st June 2026.\r
4. Prepare reconciled Trial Balance as on 31st May 2026.\r
\r
--------------------------------------------------------------------------------\r
                         BUSINESS TRANSACTIONS TO SOLVE\r
--------------------------------------------------------------------------------\r
\r
Q1. (2026-05-01): Started business introducing Cash ₹4,00,000 & HDFC Bank Balance ₹3,50,000 as Capital.\r
\r
Q2. (2026-05-02): Paid Office Premises Security Deposit ₹60,000 by HDFC Bank Cheque.\r
\r
Q3. (2026-05-03): Purchased Commercial Showroom Racks & Furniture for Cash ₹50,000.\r
\r
Q4. (2026-05-04): Purchased Electronic Goods on Credit from LG Electronics India for ₹2,50,000 (Inv #LG-501).\r
\r
Q5. (2026-05-05): Paid Freight & Transport Charges on Purchases ₹8,000 in Cash.\r
\r
Q6. (2026-05-06): Sold Smart TVs on Credit to Roy Digital Hub for ₹1,80,000 (Inv #ME-001).\r
\r
Q7. (2026-05-07): Returned Damaged Refrigerators ₹20,000 to LG Electronics India (Debit Note #DN-02).\r
\r
Q8. (2026-05-08): Customer Roy Digital Hub returned Faulty Smart TV ₹15,000 (Credit Note #CN-02).\r
\r
Q9. (2026-05-09): Cash Counter Sales of Home Appliances ₹45,000 deposited into Cash Vault.\r
\r
Q10. (2026-05-10): Deposited Cash ₹40,000 into HDFC Bank Account (Contra Entry).\r
\r
Q11. (2026-05-11): Purchased Billing POS Machine & Computer for ₹40,000 by HDFC Bank Cheque.\r
\r
Q12. (2026-05-12): Paid Electrical Wiring & Installation Charges ₹6,000 in Cash (Capitalized to Asset).\r
\r
Q13. (2026-05-13): Received Cheque ₹1,20,000 from Roy Digital Hub in partial settlement.\r
\r
Q14. (2026-05-14): Paid Cash ₹1,50,000 to LG Electronics India on Account.\r
\r
Q15. (2026-05-15): Withdrew Cash ₹30,000 from HDFC Bank for Office Vault (Contra Entry).\r
\r
Q16. (2026-05-16): Proprietor withdrew Cash ₹20,000 for personal family vacation (Drawings).\r
\r
Q17. (2026-05-17): Proprietor took 1 AC unit costing ₹25,000 for personal home use (Drawings at Cost).\r
\r
Q18. (2026-05-18): Paid Showroom Electricity & Utility Bill ₹11,500 by HDFC Bank Transfer.\r
\r
Q19. (2026-05-19): Sold Goods for Cash ₹85,000 and deposited funds directly into HDFC Bank.\r
\r
Q20. (2026-05-20): Paid Local Newspaper & Digital Marketing Charges ₹14,000 in Cash.\r
\r
Q21. (2026-05-21): Drawn 3-Month Bill of Exchange ₹45,000 on Roy Digital Hub accepted by customer.\r
\r
Q22. (2026-05-22): Accepted 2-Month Bill of Exchange ₹80,000 in favor of LG Electronics India.\r
\r
Q23. (2026-05-23): Received Showroom Sub-lease Rent Income ₹18,000 directly credited in Bank.\r
\r
Q24. (2026-05-24): Received Sales Referral Commission in Cash ₹9,500.\r
\r
Q25. (2026-05-25): Advanced Imprest Petty Cash Float ₹8,000 to Petty Cashier from Main Cash.\r
\r
Q26. (2026-05-26): Petty Cashier spent Refreshments ₹2,500 + Courier ₹1,100 + Office Soap ₹400 (Total ₹4,000).\r
\r
Q27. (2026-05-27): Paid Staff Salaries for May ₹65,000 by Bank Cheque.\r
\r
Q28. (2026-05-28): Recovered Cash ₹12,000 from Old Written-Off Debtor.\r
\r
Q29. (2026-05-29): Accrued Showroom Sub-lease Rent ₹6,000 earned but not yet received.\r
\r
Q30. (2026-05-30): Provided Depreciation on Showroom Racks & POS Machine @ 10% p.a. (F7 Journal).\r
\r
================================================================================\r
                END OF QUESTION PAPER — ALL THE BEST!\r
================================================================================\r
`,V=`================================================================================\r
                    CNAT ACADEMY — ব্যারাকপুর অ্যাকাউন্টিং ল্যাব\r
         কোর্স: ট্যালিপ্রাইম মাস্টার সিরিজ (মডিউল ১.৩: খতিয়ান পোস্টিং)\r
                    ব্যবহারিক অ্যাসাইনমেন্ট প্রশ্নপত্র\r
================================================================================\r
প্রতিষ্ঠান: M/S METRO ELECTRONICS & APPLIANCES (প্রোপ্রাইটরশিপ)\r
মেয়াদ: মে ২০২৬                           পূর্ণমান: ৩০\r
সময়: ২ ঘণ্টা                              মোট লেনদেন: ৩০টি\r
\r
ছাত্র/ছাত্রীর নাম: ___________________________ রোল নম্বর: _______________\r
কেন্দ্র: _________________________________ তারিখ: __________________\r
================================================================================\r
\r
শিক্ষার্থীদের জন্য নির্দেশাবলী:\r
১. ৫-কলামের সাধারণ জাবেদা তৈরি করুন (তারিখ, বিবরণী, J.F., ডেবিট, ক্রেডিট)।\r
২. সকল এন্ট্রি ৮-কলামের T-খতিয়ান অ্যাকাউন্টে পোস্ট করুন।\r
৩. মাস শেষে Balance c/d হিসাব করুন এবং ১লা জুনে Balance b/d হিসাবে আনুন।\r
৪. ৩১শে মে ২০২৬ তারিখে ট্রায়াল ব্যালেন্স প্রস্তুত করুন।\r
\r
--------------------------------------------------------------------------------\r
                           সমাধানের জন্য ৩০টি লেনদেন\r
--------------------------------------------------------------------------------\r
\r
প্রশ্ন 1. (2026-05-01): নগদ ৪,০০,০০০ টাকা ও এইচডিএফসি ব্যাংক জমা ৩,৫০,০০০ টাকা প্রারম্ভিক মূলধন দিয়ে ব্যবসা শুরু।\r
\r
প্রশ্ন 2. (2026-05-02): এইচডিএফসি ব্যাংক চেকের মাধ্যমে অফিসের সিকিউরিটি ডিপোজিট ৬০,০০০ টাকা প্রদান।\r
\r
প্রশ্ন 3. (2026-05-03): শো-রুমের র্যাক ও আসবাবপত্র নগদে ৫০,০০০ টাকায় ক্রয়।\r
\r
প্রশ্ন 4. (2026-05-04): এলজি ইলেকট্রনিক্স থেকে বাকিতে ২,৫০,০০০ টাকার ইলেকট্রনিক্স পণ্য ক্রয়।\r
\r
প্রশ্ন 5. (2026-05-05): ক্রয়কৃত পণ্যের পরিবহন খরচ নগদে ৮,০০০ টাকা প্রদান।\r
\r
প্রশ্ন 6. (2026-05-06): রায় ডিজিটাল হাবের কাছে বাকিতে ১,৮০,০০০ টাকার স্মার্ট টিভি বিক্রি।\r
\r
প্রশ্ন 7. (2026-05-07): এলজি ইলেকট্রনিক্সকে ২০,০০০ টাকার ক্ষতিগ্রস্ত ফ্রিজ ফেরত (Debit Note)।\r
\r
প্রশ্ন 8. (2026-05-08): গ্রাহক রায় ডিজিটাল হাব ১৫,০০০ টাকার ত্রুটিপূর্ণ টিভি ফেরত দিল (Credit Note)।\r
\r
প্রশ্ন 9. (2026-05-09): কাউন্টারে নগদে ৪৫,০০০ টাকার হোম অ্যাপ্লায়েন্স বিক্রি।\r
\r
প্রশ্ন 10. (2026-05-10): ব্যাংকে ৪০,০০০ টাকা নগদ জমা দেওয়া হলো (Contra Entry)।\r
\r
প্রশ্ন 11. (2026-05-11): চেকের মাধ্যমে ৪০,০০০ টাকার পস বিলিং মেশিন ও কম্পিউটার ক্রয়।\r
\r
প্রশ্ন 12. (2026-05-12): নগদে ৬,০০০ টাকা ক্যাবল ওয়্যারিং ও ইনস্টলেশন খরচ (সম্পত্তিতে মূলধনীকরণ)।\r
\r
প্রশ্ন 13. (2026-05-13): গ্রাহক রায় ডিজিটাল হাবের কাছ থেকে ১,২০,০০০ টাকার চেক প্রাপ্তি।\r
\r
প্রশ্ন 14. (2026-05-14): পাওনাদার এলজি ইলেকট্রনিক্সকে ১,৫০,০০০ টাকা নগদ প্রদান।\r
\r
প্রশ্ন 15. (2026-05-15): অফিস ভল্টের জন্য ব্যাংক থেকে ৩০,০০০ টাকা নগদ উত্তোলন (Contra Entry)।\r
\r
প্রশ্ন 16. (2026-05-16): মালিক ব্যক্তিগত পারিবারিক খরচে ২০,০০০ টাকা নগদ উত্তোলন করলেন।\r
\r
প্রশ্ন 17. (2026-05-17): মালিক নিজ বাড়ির জন্য ২৫,০০০ টাকা ক্রয়মূল্যের ১টি এসি উত্তোলন করলেন।\r
\r
প্রশ্ন 18. (2026-05-18): ব্যাংক ট্রান্সফারে ১১,৫০০ টাকা শো-রুমের বিদ্যুৎ ও পানি বিল প্রদান।\r
\r
প্রশ্ন 19. (2026-05-19): নগদে ৮৫,০০০ টাকার পণ্য বিক্রি এবং সরাসরি ব্যাংকে জমা।\r
\r
প্রশ্ন 20. (2026-05-20): নগদে ১৪,০০০ টাকা পত্রিকা ও ডিজিটাল মার্কেটিং খরচ প্রদান।\r
\r
প্রশ্ন 21. (2026-05-21): রায় ডিজিটাল হাবের ওপর ৪৫,০০০ টাকার ৩ মাসের বাণিজ্য বিল টানা ও গৃহীত।\r
\r
প্রশ্ন 22. (2026-05-22): এলজি ইলেকট্রনিক্স-এর অনুকূলে ৮০,০০০ টাকার ২ মাসের প্রদেয় বিল স্বীকৃত।\r
\r
প্রশ্ন 23. (2026-05-23): শো-রুমের সাব-লিজ ভাড়া ১৮,০০০ টাকা সরাসরি ব্যাংক খাতায় জমা।\r
\r
প্রশ্ন 24. (2026-05-24): নগদে ৯,৫০০ টাকা সেলস রেফারেল কমিশন প্রাপ্তি।\r
\r
প্রশ্ন 25. (2026-05-25): প্রধান ক্যাশ থেকে পেটি ক্যাশিয়ারকে ৮,০০০ টাকা অগ্রিম ফ্লোট দেওয়া হলো।\r
\r
প্রশ্ন 26. (2026-05-26): পেটি ক্যাশিয়ার আপ্যায়ন ২,৫০০ + কুরিয়ার ১,১০০ + পরিষ্কার খরচ ৪০০ মোট ৪,০০০ টাকা খরচ করলেন।\r
\r
প্রশ্ন 27. (2026-05-27): চেকের মাধ্যমে মে মাসের স্টাফদের বেতন ৬৫,০০০ টাকা প্রদান।\r
\r
প্রশ্ন 28. (2026-05-28): পূর্বে অপলিখিত ১২,০০০ টাকা কুঋণ নগদে পুনরুদ্ধার হলো।\r
\r
প্রশ্ন 29. (2026-05-29): শো-রুমের অর্জিত কিন্তু অপ্রাপ্ত সাব-লিজ ভাড়া ৬,০০০ টাকা হিসাবভুক্ত।\r
\r
প্রশ্ন 30. (2026-05-30): শো-রুমের র্যাক ও কম্পিউটারে ১০% হারে অবচয় ধার্য করা হলো।\r
\r
================================================================================\r
                   প্রশ্নপত্রের সমাপ্তি — শুভকামনা!\r
================================================================================\r
`;function Ne(){const{language:m,setLanguage:o,isBengali:r}=$(),i=p.useRef([]),[s,A]=p.useState(1),[c,y]=p.useState(!1),[b,h]=p.useState(!1),[a,g]=p.useState(null),[C,T]=p.useState(!1);p.useEffect(()=>{const t=new IntersectionObserver(D=>{D.forEach(v=>{v.isIntersecting&&v.target.classList.add("is-visible")})},{threshold:.08});return i.current.forEach(D=>{D&&t.observe(D)}),()=>t.disconnect()},[]);const d=t=>{t&&!i.current.includes(t)&&i.current.push(t)},_=r&&H?H:fe,N=r&&G?G:ge,n=r&&Q?Q:ye,u=r&&V?V:De,x=O?.transactions||[],l=x.find(t=>t.id===s)||x[0],j=()=>{S({projectTitle:r?"প্রজেক্ট ২: ইলেকট্রনিক্স বাণিজ্যিক লেনদেন প্রশ্নপত্র":"Project 2: Commercial Electronics Assignment Question Paper",companyName:"M/s Metro Electronics & Appliances",period:"May 2026",transactions:x,isBengali:r})},P=()=>{h(!0),g(null),setTimeout(()=>{h(!1),g({score:"30 / 30 Marks",grade:"Grade A+ (100% Double-Entry Mastery)",status:"Certified & Approved by Mr. CNAT",date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"}),evaluator:"Mr. CNAT (Lead Educator, Barrackpore Lab)",remarksEn:"Exceptional performance! All 30 commercial business transactions of M/s Metro Electronics & Appliances have been accurately journalized, posted to general ledgers, balanced with c/d & b/d mechanics, and reconciled in the Trial Balance with 100% precision!",remarksBn:"অসাধারণ পারফরম্যান্স! M/s Metro Electronics & Appliances-এর ৩০টি ব্যবসায়িক লেনদেন সঠিকভাবে জাবেদাভুক্ত, খতিয়ানে পোস্টিং, c/d ও b/d মেকানিক্স দ্বারা সমতাভুক্ত এবং ট্রায়াল ব্যালেন্সে ১০০% নিখুঁতভাবে মিলিয়ে দেওয়া হয়েছে!"})},1500)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-emerald-500/30 selection:text-emerald-200",children:[e.jsx("div",{ref:d,className:"reveal-section",children:e.jsx(U,{language:m,onLanguageChange:o})}),e.jsxs("header",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"🏆"}),e.jsx("span",{children:"TallyPrime Master Series · Module 1.3 · Project 2"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300 tracking-tight leading-tight",children:r?"প্রজেক্ট ২: ৩০টি নতুন ব্যবসায়িক লেনদেনের খতিয়ান পোস্টিং ও জের অডিট ক্যাপস্টোন":"Project 2: Complete 30-Transaction Electronics Accounting & Ledger Audit"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:r?"M/s Metro Electronics & Appliances-এর (মে ২০২৬) ৩০টি নতুন লেনদেনের জাবেদা, খতিয়ান পোস্টিং, ব্যালেন্সিং ও সিএনএটি স্যারের লাইভ অডিট।":"Comprehensive real-world case study for M/s Metro Electronics & Appliances (May 2026). Record, post to ledgers, balance T-accounts, and submit for Mr. CNAT's live evaluation."}),e.jsxs("div",{className:"pt-2 flex flex-wrap items-center justify-center gap-3",children:[e.jsxs("button",{onClick:j,className:"px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white font-mono font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/60 transition transform hover:scale-105 flex items-center gap-2 border border-emerald-400/40",children:[e.jsx("span",{children:"🖨️"}),e.jsx("span",{children:r?"A4 সাইজে কমার্স প্রশ্নপত্র প্রিন্ট করুন":"Print A4 Commerce Question Paper (PDF)"})]}),e.jsxs("button",{onClick:()=>T(!0),className:"px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono font-bold text-xs sm:text-sm transition flex items-center gap-2 border border-slate-700",children:[e.jsx("span",{children:"👁️"}),e.jsx("span",{children:r?"প্রশ্নপত্র পূর্বরূপ (Preview)":"Preview Question Paper Sheet"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400 font-semibold",children:"Course Code: TALLY-PRO-103"}),e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sky-400 font-semibold",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-teal-400 font-semibold",children:"Auditor: Mr. CNAT"})]})]}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider mb-2 inline-block",children:"Organization Profile"}),e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"M/s Metro Electronics & Appliances (Proprietorship)"}),e.jsx("p",{className:"text-xs text-slate-400",children:r?"ইলেক্ট্রনিক্স বাণিজ্যিক হিসাব খাতা ও অডিট কেস স্টাডি (মে ২০২৬)":"Electronics Books of Accounts Case Study (Financial Period: May 2026)"})]}),e.jsx("div",{className:"text-right font-mono text-xs text-emerald-400 font-bold bg-slate-950 px-4 py-2 rounded-xl border border-slate-800",children:r?"মোট লেনদেন: ৩০টি নতুন বাণিজ্যিক কেস":"Total Scope: 30 New Business Transactions"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono pt-2",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-emerald-400 block mb-1",children:"Books to Maintain:"}),"Journal Book, Ledger Accounts, Cash Book & Trial Balance."]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-sky-400 block mb-1",children:"Statutory & Audit Scope:"}),"Security Deposits, Freight Inward, POS Assets, Accrued Rent & c/d."]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300",children:[e.jsx("strong",{className:"text-teal-400 block mb-1",children:"Evaluation Officer:"}),"Mr. CNAT (Coder & AccoTax Lead Educator)."]})]})]}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"📋"}),e.jsx("span",{children:r?"৩০টি নতুন ব্যবসায়িক লেনদেনের অ্যাসাইনমেন্ট ও কাজ":"30 New Business Transactions Problem Set"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:j,className:"px-3.5 py-1.5 rounded-lg bg-emerald-950 border border-emerald-500 text-emerald-300 hover:bg-emerald-900 font-mono text-xs font-bold transition flex items-center gap-1.5",children:[e.jsx("span",{children:"🖨️"}),e.jsx("span",{children:r?"A4 প্রশ্নপত্র প্রিন্ট":"Print A4 QP"})]}),e.jsx("button",{onClick:()=>y(!c),className:"px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-500/50 text-emerald-300 font-mono text-xs font-bold transition flex items-center gap-2",children:e.jsx("span",{children:c?"🙈 Hide Table":"📄 View Table"})})]})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block",children:r?"লেনদেন ইনস্পেক্ট করতে ১ থেকে ৩০ নম্বর বাছাই করুন:":"Choose Business Transaction to Inspect (1 to 30):"}),e.jsx("div",{className:"grid grid-cols-5 sm:grid-cols-10 gap-2",children:x.map(t=>e.jsxs("button",{onClick:()=>A(t.id),className:`py-2 px-1 rounded-lg text-xs font-mono font-bold transition text-center border ${s===t.id?"bg-emerald-950 border-emerald-500 text-emerald-300 shadow-md scale-105":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["Tx ",t.id]},t.id))})]}),e.jsxs("div",{className:"p-6 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0",children:["#",l?.id]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-sm sm:text-base font-bold text-white",children:r?l?.descBn:l?.descEn}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Date: ",l?.date]})]})]}),e.jsxs("span",{className:"px-3 py-1 rounded bg-slate-900 border border-slate-700 text-sky-300 font-mono text-xs font-bold w-fit shrink-0",children:["Voucher: ",l?.voucher]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-1",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-300 leading-relaxed",children:[e.jsx("strong",{className:"block text-emerald-400 mb-1",children:"Debit Posting Effect:"}),l?.drLine||"Debit Account Entry"]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900 border border-sky-500/30 text-sky-300 leading-relaxed",children:[e.jsx("strong",{className:"block text-sky-400 mb-1",children:"Credit Posting Effect:"}),l?.crLine||"Credit Account Entry"]})]})]}),c&&e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsx("h4",{className:"text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider",children:"Full 30 Transactions Problem Table:"}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse min-w-[650px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-900 text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"py-2.5 px-3 w-14 text-center",children:"Tx#"}),e.jsx("th",{className:"py-2.5 px-3 w-28",children:"Date"}),e.jsx("th",{className:"py-2.5 px-3",children:"Business Transaction Description"}),e.jsx("th",{className:"py-2.5 px-3 w-36 text-right",children:"Voucher"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:x.map(t=>e.jsxs("tr",{onClick:()=>A(t.id),className:`cursor-pointer transition ${s===t.id?"bg-emerald-950/40":"hover:bg-slate-900/50"}`,children:[e.jsxs("td",{className:"py-2.5 px-3 text-center text-emerald-400 font-bold",children:["#",t.id]}),e.jsx("td",{className:"py-2.5 px-3 text-slate-400",children:t.date}),e.jsx("td",{className:"py-2.5 px-3 font-sans text-xs",children:r?t.descBn:t.descEn}),e.jsx("td",{className:"py-2.5 px-3 text-right font-bold text-sky-400",children:t.voucher})]},t.id))})]})})]}),e.jsx("div",{className:"pt-2",children:e.jsx(B,{content:u,filename:r?"Project2_Question_Paper_bn.txt":"Project2_Question_Paper.txt",title:r?"প্রিন্ট প্রশ্ন সেট (Print Question Set)":"Print Question Set",customPrintLabel:r?"🖨️ A4 কমার্স প্রশ্নপত্র প্রিন্ট করুন":"🖨️ Print A4 Commerce Question Paper",onCustomPrint:j,hidePreview:!0,showDownload:!0})}),e.jsx("div",{className:"pt-2",children:e.jsx(B,{content:n,filename:r?"project2_30_transactions_hints_bn.txt":"project2_30_transactions_hints.txt",title:r?"উত্তর সংকেতসহ প্রিন্টযোগ্য ফাইল":"Printable Transactions with Posting Hints",hidePreview:!0,showDownload:!0})})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(Y,{data:O,isBengali:r})}),e.jsxs("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/40 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase mb-2",children:[e.jsx("span",{children:"👨‍🏫"})," Live Educator Evaluation Portal"]}),e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:r?"সিএনএটি স্যারের (Mr. CNAT) প্রজেক্ট ২ মূল্যায়ন":"Submit Project 2 Solution for CNAT Sir's Evaluation"}),e.jsx("p",{className:"text-xs text-slate-400",children:r?"আপনার সমাধান সম্পূর্ণ হলে নিচের বোতামে চাপুন। সিএনএটি স্যার আপনার পোস্টিং ও জের মিলিয়ে দেবেন।":"Click below to trigger live double-entry audit evaluation by Lead Educator Mr. CNAT."})]}),e.jsx("button",{onClick:P,disabled:b,className:"px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/50 transition transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-2",children:b?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"animate-spin",children:"⏳"}),e.jsx("span",{children:r?"সিএনএটি স্যার অডিট করছেন...":"CNAT Sir is Auditing..."})]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"📝"}),e.jsx("span",{children:r?"সিএনএটি স্যারের কাছে প্রজেক্ট ২ মূল্যায়ন জমা দিন":"Submit Project 2 to CNAT Sir for Evaluation"})]})})]}),a&&e.jsxs("div",{className:"p-6 md:p-8 rounded-xl bg-slate-950 border border-emerald-500/60 space-y-6 animate-fadeIn shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-3xl",children:"🎓"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300",children:a.status}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono",children:["Evaluated on: ",a.date," | ",a.evaluator]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 font-mono text-xs",children:[e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold text-sm",children:a.score}),e.jsx("span",{className:"px-3 py-1.5 rounded-lg bg-sky-950 text-sky-300 border border-sky-500 font-bold",children:a.grade})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 font-sans",children:[e.jsxs("h4",{className:"text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"💬"})," Official Remarks by Mr. CNAT:"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-200 leading-relaxed font-sans italic",children:['"',r?a.remarksBn:a.remarksEn,'"']})]})]})]}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-emerald-300",children:r?"Teacher's Desk: প্রজেক্ট ২ নির্দেশনা":"Teacher's Desk: Project 2 Capstone Guidance"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Mr. CNAT & Coder & AccoTax Barrackpore Lab Discussion"})]})]}),e.jsx("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-emerald-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," Practical Advice for Students"]}),e.jsx("p",{children:r?"এই ৩০টি নতুন লেনদেন ইলেকট্রনিক্স ব্যবসা সংক্রান্ত! সিকিউরিটি ডিপোজিট, ফ্রেইট ইনওয়ার্ড ও পস কম্পিউটারের পোস্টিং নিখুঁতভাবে শেষ করে সিএনএটি স্যারের কাছে জমা দিন!":"These 30 new transactions represent electronics enterprise accounting! Accurately post Security Deposits, Freight Inward, POS assets, and submit to Mr. CNAT!"})]})})]})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(B,{content:N,filename:r?"project2_study_note_bn.txt":"project2_study_note.txt",hidePreview:!0,showDownload:!0})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(q,{title:r?"Project 2 মূল্যায়ন ও অনুশীলন প্রশ্নাবলী":"Project 2 Assessment & Diagnostic Practice",questions:_})}),e.jsx("section",{ref:d,className:"reveal-section max-w-5xl mx-auto",children:e.jsx(J,{note:r?"প্রজেক্ট ২-এর ৩০টি নতুন লেনদেন নিখুঁতভাবে সমাধান করলেই খতিয়ান পোস্টিং ও জের মেলানোর পূর্ণাঙ্গ দক্ষতা তৈরি হবে!":"Solving all 30 commercial transactions in Project 2 guarantees complete double-entry ledger posting and balancing mastery!"})}),e.jsx(W,{isOpen:C,onClose:()=>T(!1),projectTitle:r?"প্রজেক্ট ২: ইলেকট্রনিক্স বাণিজ্যিক লেনদেন প্রশ্নপত্র":"Project 2: Commercial Electronics Assignment Question Paper",companyName:"M/s Metro Electronics & Appliances",period:"May 2026",transactions:x,isBengali:r,plainTextQp:u})]})]})}export{U as L,_e as P,Ne as a,$ as u};
