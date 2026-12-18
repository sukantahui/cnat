import{b as E,j as n}from"./vendor-react-core-ChRuzK86.js";import{J as L}from"./study-icse-java-9-conditional-statements-g0-Dneh9KwX.js";import{P as z}from"./vendor-prism-BM9Myt4o.js";function U({code:i="",highlightLines:x=[],title:T="Java Code (BlueJ)"}){const[W,I]=E.useState([]),J=E.useRef(null);return E.useEffect(()=>{const $=z.highlight(i,z.languages.java,"java");I($.split(`
`))},[i]),n.jsxs("div",{ref:J,className:"code-block-container my-3 rounded-xl overflow-hidden bg-slate-800/90 border border-slate-700/80 shadow-sm text-slate-100 print:bg-gray-100 print:border-gray-400 print:text-black print:my-2",children:[n.jsx("div",{className:"flex text-sm leading-6 font-mono overflow-auto",children:n.jsx("pre",{className:"flex-1 px-4 py-3 whitespace-pre",children:n.jsx("code",{className:"language-java",children:W.map(($,M)=>n.jsx("div",{className:x.includes(M+1)?"bg-slate-700/50 border-l-2 border-sky-400 pl-3":"pl-3",dangerouslySetInnerHTML:{__html:$||"&nbsp;"}},M))})})}),n.jsx("style",{jsx:!0,children:`
        .code-block-container code,
        .code-block-container pre {
          color: #f8fafc !important;
          background: transparent !important;
        }
        .code-block-container .token {
          color: #e2e8f0 !important;
          background: transparent !important;
        }
        .code-block-container .token.keyword {
          color: #38bdf8 !important;
          font-weight: bold;
        }
        .code-block-container .token.string,
        .code-block-container .token.number {
          color: #f472b6 !important;
        }
        .code-block-container .token.comment {
          color: #94a3b8 !important;
          font-style: italic;
        }

        @media print {
          .code-block-container {
            background-color: #f4f4f4 !important;
            color: #000000 !important;
            border-color: #999999 !important;
          }
          .code-block-container code,
          .code-block-container pre,
          .code-block-container .token {
            color: #000000 !important;
          }
        }
      `})]})}const en=({data:i,isLoggedIn:x=!1,organizationDetails:T={}})=>{const[W,I]=E.useState({}),[J,$]=E.useState(!1);E.useEffect(()=>{I({})},[i?.paperId]);const M=(e,o)=>{const s=`${e}-${o}`;I(t=>({...t,[s]:!t[s]}))},O=(i?.sections||[]).reduce((e,o)=>e+(o.questions?.length||0),0),X=(i?.sections||[]).reduce((e,o,s)=>e+(o.questions||[]).filter((t,r)=>W[`${s}-${r}`]).length,0),B=O>0&&X===O,H=()=>{if(B)I({});else{const e={};(i?.sections||[]).forEach((o,s)=>{(o.questions||[]).forEach((t,r)=>{e[`${s}-${r}`]=!0})}),I(e)}},R=e=>e?e.replace(/\\times/g,"×").replace(/\\neq/g,"≠").replace(/\\le(?![a-zA-Z])/g,"≤").replace(/\\leq/g,"≤").replace(/\\ge(?![a-zA-Z])/g,"≥").replace(/\\geq/g,"≥").replace(/\\rightarrow/g,"→").replace(/\\%/g,"%").replace(/\\text\{([^}]+)\}/g,"$1").replace(/\$1\^3 \+ 5\^3 \+ 3\^3 = 1 \+ 125 \+ 27 = 153\$/g,"1³ + 5³ + 3³ = 1 + 125 + 27 = 153").replace(/\$([^$\n]+)\$/g,"$1"):"",w=e=>e?R(e).split(/(\*\*[\s\S]*?\*\*|__[\s\S]*?__|`[^`]+`|\*[^*\n]+\*)/g).map((t,r)=>{if(!t)return null;if(t.startsWith("**")&&t.endsWith("**")&&t.length>=4||t.startsWith("__")&&t.endsWith("__")&&t.length>=4){const l=t.slice(2,-2);return n.jsx("strong",{className:"font-bold text-white print:text-black print:font-bold",children:w(l)},r)}if(t.startsWith("`")&&t.endsWith("`")&&t.length>=2){const l=t.slice(1,-1);return n.jsx("code",{className:"px-1.5 py-0.5 mx-0.5 rounded bg-gray-800 text-emerald-400 font-mono text-xs border border-gray-700 print:bg-gray-100 print:text-black print:border-gray-300",children:l},r)}if(t.startsWith("*")&&t.endsWith("*")&&t.length>=2){const l=t.slice(1,-1);return n.jsx("em",{className:"italic text-gray-300 print:text-gray-700",children:l},r)}return n.jsx("span",{children:t},r)}):null,Q=(e,o=!1,s=null)=>{if(!e)return null;const t=e.split(`
`);let r=!1;return n.jsx("div",{className:`space-y-2 ${o?"text-gray-300 print:text-black":"text-gray-200 print:text-black"}`,children:t.map((l,m)=>{const p=l.trim();if(!p)return n.jsx("div",{className:"h-1"},m);const y=!o&&!r&&p.match(/^(Question\s+\d+)(?:\s*\[(.*?)\])?$/i);if(y){r=!0;const a=y[1],c=y[2];return n.jsxs("div",{className:"font-bold text-base sm:text-lg text-yellow-400 print:text-black mb-2 pb-1.5 border-b border-gray-700/80 print:border-black flex justify-between items-baseline",children:[n.jsxs("div",{children:[n.jsx("span",{className:"font-bold text-yellow-400 print:text-black",children:a}),c&&n.jsxs("span",{className:"text-xs sm:text-sm font-normal text-gray-400 print:text-gray-700 ml-2 italic",children:["[",c,"]"]})]}),s&&n.jsxs("span",{className:"text-xs sm:text-sm font-mono font-semibold text-gray-300 print:text-black",children:["[",s," Marks]"]})]},m)}if(p.startsWith("### "))return n.jsx("h4",{className:"text-xs sm:text-sm font-bold text-yellow-400 print:text-black mt-3 mb-1 uppercase tracking-wide",children:w(p.slice(4))},m);if(p.startsWith("## "))return n.jsx("h3",{className:"text-sm sm:text-base font-bold text-white print:text-black mt-4 mb-1",children:w(p.slice(3))},m);const d=p.match(/^(\d+\.|\([a-zA-Z0-9ivx]+\)|[ivx]+\.|\*|-|•)\s+(.*)$/i);if(d){const a=d[1],c=d[2];return n.jsxs("div",{className:"pl-6 print:pl-5 flex items-start gap-2 text-sm print:text-xs leading-relaxed print:leading-tight my-1",children:[n.jsx("strong",{className:"text-emerald-400 print:text-black font-semibold min-w-[22px] shrink-0",children:a}),n.jsx("span",{className:"flex-1",children:w(c)})]},m)}return n.jsx("p",{className:"whitespace-pre-wrap leading-relaxed print:leading-tight text-sm print:text-xs",children:w(l)},m)})})},N=(e,o=!1,s=null)=>{if(!e)return null;if(e.includes("|")&&e.includes("---")){const t=e.split(`
`),r=[],l=[],m=[];let p=!1,y=!1;for(let d=0;d<t.length;d++){const a=t[d].trim();a.startsWith("|")&&a.endsWith("|")?(p=!0,r.push(a)):p&&!y?(y=!0,m.push(t[d])):y?m.push(t[d]):l.push(t[d])}if(r.length>=2){const a=r[0].split("|").map(h=>h.trim()).filter(Boolean),c=r.slice(2).map(h=>h.split("|").map(u=>u.trim()).filter(Boolean));return n.jsxs("div",{className:"space-y-3",children:[l.length>0&&Q(l.join(`
`),o,s),n.jsx("div",{className:"overflow-x-auto my-3",children:n.jsxs("table",{className:"min-w-full text-xs text-left border border-gray-700 print:border-black rounded-lg overflow-hidden",children:[n.jsx("thead",{className:"bg-gray-800 print:bg-gray-200 text-gray-200 print:text-black font-semibold uppercase",children:n.jsx("tr",{children:a.map((h,u)=>n.jsx("th",{className:"px-3 py-2 border-b border-gray-700 print:border-black",children:w(h)},u))})}),n.jsx("tbody",{className:"divide-y divide-gray-800 print:divide-gray-300",children:c.map((h,u)=>n.jsx("tr",{className:"hover:bg-gray-800/40 print:hover:bg-transparent",children:h.map((v,g)=>n.jsx("td",{className:"px-3 py-2 text-gray-300 print:text-black",children:w(v)},g))},u))})]})}),m.length>0&&Q(m.join(`
`),o,s)]})}}return Q(e,o,s)},V=(e,o=null)=>e?e.includes("```java")||e.includes("```")?e.split(/(```java[\s\S]*?```|```[\s\S]*?```)/g).map((t,r)=>{if(t.startsWith("```java")&&t.endsWith("```")){const l=t.slice(7,-3).trim();return n.jsx(U,{code:l,title:"Java Code"},r)}if(t.startsWith("```")&&t.endsWith("```")){const l=t.slice(3,-3).trim();return n.jsx(U,{code:l,title:"Code"},r)}return n.jsx("div",{children:N(t,!1,o)},r)}):N(e,!1,o):null,G=e=>e?e.includes("```java")||e.includes("```")?e.split(/(```java[\s\S]*?```|```[\s\S]*?```)/g).map((s,t)=>{if(s.startsWith("```java")&&s.endsWith("```")){const r=s.slice(7,-3).trim();return n.jsx(L,{code:r,title:"Java Code"},t)}if(s.startsWith("```")&&s.endsWith("```")){const r=s.slice(3,-3).trim();return n.jsx(L,{code:r,title:"Code"},t)}return n.jsx("div",{children:N(s,!0)},t)}):N(e,!0):null,Y=e=>e&&(e.includes("```java")||e.includes("public class")||e.includes("public static void")),F=(e=!1)=>{const o=window.open("","_blank","width=850,height=700");if(!o){alert("Please allow popups for this site to print.");return}const s=a=>a?String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):"",t=a=>a?R(a).replace(/\*\*([\s\S]*?)\*\*/g,"<strong>$1</strong>").replace(/__([\s\S]*?)__/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,'<code style="font-family:Courier New,monospace; background:#f0f0f0; padding:1px 4px; border-radius:2px; font-size:8.5pt; border:1px solid #ddd;">$1</code>').replace(/\*([^*\n]+)\*/g,"<em>$1</em>"):"",r=(a,c=null)=>{if(!a)return"";if(a.includes("|")&&a.includes("---")){const g=a.split(`
`),P=[],b=[],S=[];let A=!1,q=!1;for(let f=0;f<g.length;f++){const j=g[f].trim();j.startsWith("|")&&j.endsWith("|")?(A=!0,P.push(j)):A&&!q?(q=!0,S.push(g[f])):q?S.push(g[f]):b.push(g[f])}if(P.length>=2){const f=P[0].split("|").map(C=>C.trim()).filter(Boolean),j=P.slice(2).map(C=>C.split("|").map(D=>D.trim()).filter(Boolean));let k='<table class="print-table" style="width:100%; border-collapse:collapse; margin:6px 0; font-size:8.5pt;">';k+='<thead><tr style="background:#e8e8e8;">',f.forEach(C=>{k+=`<th style="border:1px solid #333; padding:3px 6px; text-align:left; font-weight:bold;">${t(C)}</th>`}),k+="</tr></thead><tbody>",j.forEach(C=>{k+="<tr>",C.forEach(D=>{k+=`<td style="border:1px solid #333; padding:3px 6px;">${t(D)}</td>`}),k+="</tr>"}),k+="</tbody></table>";const K=b.length>0?r(b.join(`
`),c):"",nn=S.length>0?r(S.join(`
`),c):"";return`${K}${k}${nn}`}}const h=a.split(`
`);let u="",v=!1;for(let g=0;g<h.length;g++){const b=h[g].trim();if(!b){u+='<div style="height: 5px;"></div>';continue}const S=!v&&b.match(/^(Question\s+\d+)(?:\s*\[(.*?)\])?$/i);if(S){v=!0;const q=S[1],f=S[2]?` <span style="font-size: 8.5pt; font-weight: normal; color: #444; font-style: italic;">[${t(S[2])}]</span>`:"";u+=`
            <div style="font-size: 11pt; font-weight: bold; margin-bottom: 5px; padding-bottom: 2px; border-bottom: 1.5px solid #000; display: flex; justify-content: space-between; align-items: baseline;">
              <span>${q}${f}</span>
              ${c?`<span style="font-size: 9.5pt; font-family: 'Courier New', monospace; font-weight: bold;">[${c} Marks]</span>`:""}
            </div>
          `;continue}if(b.startsWith("### ")){u+=`<div style="font-weight:bold; margin-top:6px; margin-bottom:2px; font-size:9.5pt; text-transform:uppercase;">${t(b.slice(4))}</div>`;continue}if(b.startsWith("## ")){u+=`<div style="font-weight:bold; margin-top:8px; margin-bottom:3px; font-size:10.5pt;">${t(b.slice(3))}</div>`;continue}const A=b.match(/^(\d+\.|\([a-zA-Z0-9ivx]+\)|[ivx]+\.|\*|-|•)\s+(.*)$/i);if(A){const q=A[1],f=A[2];u+=`
            <div style="margin-left: 24px; text-indent: -24px; margin-top: 2px; margin-bottom: 2px; line-height: 1.35; font-size: 10pt;">
              <strong style="min-width: 20px; display: inline-block;">${q}</strong> ${t(f)}
            </div>
          `;continue}u+=`<div style="margin-bottom: 3px; line-height: 1.35; font-size: 10pt;">${t(b)}</div>`}return u},l=(a,c=null)=>a?a.includes("```java")||a.includes("```")?a.split(/(```java[\s\S]*?```|```[\s\S]*?```)/g).map(u=>{if(u.startsWith("```java")&&u.endsWith("```")){const v=u.slice(7,-3).trim();return`<pre class="code-block">${s(v)}</pre>`}if(u.startsWith("```")&&u.endsWith("```")){const v=u.slice(3,-3).trim();return`<pre class="code-block">${s(v)}</pre>`}return r(u,c)}).join(""):r(a,c):"",p={...{name:"Coder & AccoTax",address:"123 Education Street, Knowledge City, KC 123456",phone:"+91 1234567890",email:"info@coderandaccotax.com",website:"www.coderandaccotax.com"},...T},y=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});let d=`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${i.title} ${e?"(With Answers)":""}</title>
          <style>
            @page {
              size: A4;
              margin: 10mm 12mm;
            }
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Times New Roman', Times, Georgia, serif; 
              line-height: 1.35; 
              color: #000; 
              background: #fff; 
              font-size: 10.5pt;
            }
            .paper { max-width: 100%; margin: 0 auto; }
            strong, b { font-weight: bold !important; }
            
            /* Organization Header */
            .org-header { text-align: center; margin-bottom: 10px; padding-bottom: 6px; border-bottom: 2px solid #000; }
            .org-name { font-size: 15pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; }
            .org-details { font-size: 8.5pt; color: #222; margin-top: 2px; line-height: 1.35; }
            .org-info-line { margin-top: 1px; }
            .org-issue-date { font-size: 8.5pt; color: #444; margin-top: 2px; font-style: italic; }

            /* Question Paper Header */
            .paper-header { text-align: center; margin-bottom: 10px; padding-bottom: 6px; border-bottom: 1px solid #000; }
            .paper-title { font-size: 14pt; font-weight: bold; margin-bottom: 3px; }
            .paper-meta { display: flex; justify-content: space-between; font-size: 9pt; font-weight: bold; margin-top: 4px; padding: 3px 0; border-top: 1px solid #000; border-bottom: 1px solid #000; }
            .paper-id { font-size: 8.5pt; color: #444; }

            /* Instructions */
            .instructions { margin-bottom: 10px; padding: 6px 10px; border: 1px solid #000; background: #fdfdfd; font-size: 9pt; page-break-inside: avoid; }
            .instructions h3 { font-size: 9.5pt; font-weight: bold; margin-bottom: 2px; text-transform: uppercase; }
            .instructions ul { list-style: disc; padding-left: 18px; }
            .instructions li { margin-bottom: 1px; }

            /* Sections */
            .section { margin-bottom: 14px; }
            .section-header { background: #f0f0f0; padding: 4px 8px; border-left: 3px solid #000; margin-bottom: 10px; border-top: 1px solid #ddd; border-right: 1px solid #ddd; border-bottom: 1px solid #ddd; page-break-inside: avoid; }
            .section-title { font-size: 11pt; font-weight: bold; }
            .section-desc { font-size: 8.5pt; color: #333; font-style: italic; }

            /* Questions (No artificial outer numbering) */
            .question-list { list-style: none; padding: 0; margin: 0; }
            .question { margin-bottom: 12px; page-break-inside: avoid; break-inside: avoid; }
            .qtext-wrapper { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
            .qcontent-body { flex: 1; }
            .marks-badge { font-size: 9pt; font-family: 'Courier New', monospace; font-weight: bold; white-space: nowrap; }

            /* Answers */
            .answer { margin-top: 5px; padding: 6px 10px; border: 1px solid #999; border-radius: 3px; background: #f8f9fa; font-size: 9.5pt; page-break-inside: avoid; }
            .ans-label { font-weight: bold; color: #000; font-size: 9pt; margin-bottom: 2px; }

            /* Code Blocks */
            pre, code { font-family: 'Courier New', Courier, monospace !important; font-size: 9pt !important; line-height: 1.25 !important; }
            pre.code-block { background: #f4f4f4; border: 1px solid #ccc; padding: 5px 8px; margin: 4px 0; border-radius: 3px; white-space: pre-wrap; word-wrap: break-word; page-break-inside: avoid; }

            /* Tables */
            .print-table { border: 1px solid #333; page-break-inside: avoid; }
            .print-table th, .print-table td { border: 1px solid #333; }

            /* Footer */
            .footer { margin-top: 15px; border-top: 1px solid #000; padding-top: 4px; text-align: center; font-size: 8pt; color: #444; page-break-inside: avoid; }
          </style>
        </head>
        <body>
          <div class="paper">
            <!-- Organization Header -->
            <div class="org-header">
              <div class="org-name">${p.name}</div>
              <div class="org-details">
                <div>${p.address}</div>
                <div class="org-info-line">
                  <span>Ph: ${p.phone}</span> &bull; 
                  <span>Email: ${p.email}</span>
                  ${p.website?` &bull; <span>Web: ${p.website}</span>`:""}
                </div>
                <div class="org-issue-date">Date of Issue: ${y}</div>
              </div>
            </div>

            <!-- Question Paper Header -->
            <div class="paper-header">
              <div class="paper-title">${i.title} ${e?'<span style="font-size:10pt; font-weight:normal;">(Answer Key)</span>':""}</div>
              <div class="paper-meta">
                <span>Paper ID: ${i.paperId}</span>
                <span>Duration: ${i.duration}</span>
                <span>Total Marks: ${i.totalMarks}</span>
              </div>
              ${i.source?`<div style="font-size: 8.5pt; color: #222; margin-top: 3px; font-weight: 500;">Source: ${i.source} ${i.sourceUrl?`(<a href="${i.sourceUrl}" target="_blank" style="color:#0055aa; text-decoration:underline;">${i.sourceUrl}</a>)`:""}</div>`:""}
              ${i.prerequisites?`<div style="font-size: 8.5pt; margin-top: 2px; color: #555;">Prerequisites: ${i.prerequisites}</div>`:""}
            </div>

            <!-- Instructions -->
            ${i.instructions?`
              <div class="instructions">
                <h3>Instructions:</h3>
                <ul>
                  ${(Array.isArray(i.instructions)?i.instructions:typeof i.instructions=="string"?[i.instructions]:[]).map(a=>`<li>${l(a)}</li>`).join("")}
                </ul>
              </div>
            `:""}

            <!-- Sections -->
            ${(i.sections||[]).map(a=>`
              <div class="section">
                <div class="section-header">
                  <div class="section-title">Section ${a.section}: ${a.type}</div>
                  <div class="section-desc">(${a.totalQuestions} Questions × ${a.marksPerQuestion} Marks)${a.description?" - "+l(a.description):""}</div>
                </div>
                <div class="question-list">
                  ${a.questions.map(c=>`
                      <div class="question">
                        ${c.q&&/^\s*Question\s+\d+/i.test(c.q)?`
                          <div>${l(c.q,c.marks)}</div>
                        `:`
                          <div class="qtext-wrapper">
                            <div class="qcontent-body">${l(c.q)}</div>
                            <span class="marks-badge">[${c.marks} mark${c.marks>1?"s":""}]</span>
                          </div>
                        `}
                        ${e&&c.answer?`
                          <div class="answer">
                            <div class="ans-label">📝 Answer / Marking Scheme:</div>
                            <div>${l(c.answer)}</div>
                          </div>
                        `:""}
                      </div>
                    `).join("")}
                </div>
              </div>
            `).join("")}

            <!-- Footer -->
            <div class="footer">
              <p>© ${new Date().getFullYear()} ${p.name} - All Rights Reserved | Page 1 of 1</p>
              <p style="font-style: italic;">*** Good Luck ***</p>
            </div>
          </div>
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                setTimeout(function() { window.close(); }, 500);
              }, 300);
            }
          <\/script>
        </body>
      </html>
    `;o.document.write(d),o.document.close()},Z=()=>{F(!0)},_=()=>{F(!1)};return n.jsxs("div",{className:"max-w-4xl mx-auto p-6 bg-gray-900 shadow-lg rounded-xl text-gray-100 print:bg-white print:text-black print:p-4",children:[n.jsxs("div",{className:"flex flex-wrap justify-end mb-4 no-print gap-2",children:[x&&n.jsx("button",{onClick:H,className:"flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-sm rounded-lg transition-colors shadow-md cursor-pointer",title:"Show or hide all answers for this paper",children:B?"Hide All Answers":"Show All Answers"}),n.jsxs("button",{onClick:_,className:"flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors shadow-md",title:"Print official blank question paper",children:[n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:n.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"})}),"Print Question Paper"]}),n.jsxs("button",{onClick:Z,className:"flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg transition-colors shadow-md",title:"Print question paper with answers and solutions",children:[n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:n.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Print with Answers"]})]}),n.jsxs("div",{id:"print-content",className:"print:leading-tight",children:[n.jsxs("div",{className:"text-center border-b border-gray-700 print:border-black pb-4 mb-6 print:pb-2 print:mb-3",children:[n.jsx("h1",{className:"text-2xl font-bold text-white print:text-black print:text-xl print:mb-1",children:i.title}),n.jsxs("p",{className:"text-sm text-gray-400 print:text-gray-600 print:text-xs",children:["Paper ID: ",i.paperId]}),n.jsxs("div",{className:"flex justify-between mt-2 text-sm text-gray-400 print:text-gray-600 print:text-xs print:mt-1",children:[n.jsxs("span",{children:["Duration: ",i.duration]}),n.jsxs("span",{children:["Total Marks: ",i.totalMarks]})]}),i.source&&(()=>{const e=i.sourceUrl||(i.source?.includes("CISCE")?"https://cisce.org/":null);return e?n.jsxs("a",{href:e,target:"_blank",rel:"noopener noreferrer",className:"mt-2.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-medium hover:bg-emerald-900/80 hover:text-emerald-300 hover:border-emerald-400 hover:shadow-sm hover:shadow-emerald-500/20 transition-all duration-200 group no-underline print:bg-transparent print:border-none print:text-gray-700",title:"Open official CISCE website (cisce.org)",children:[n.jsxs("span",{children:["🏛️ Source: ",i.source]}),n.jsxs("span",{className:"inline-flex items-center text-[11px] underline decoration-emerald-500/50 group-hover:decoration-emerald-300 text-emerald-300 font-semibold gap-1 ml-0.5",children:["Visit CISCE",n.jsx("svg",{className:"w-3.5 h-3.5 text-emerald-400 group-hover:text-emerald-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform no-print",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:n.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"})})]})]}):n.jsx("div",{className:"mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-medium print:bg-transparent print:border-none print:text-gray-700",children:n.jsxs("span",{children:["🏛️ Source: ",i.source]})})})(),i.prerequisites&&n.jsx("div",{className:"mt-2 text-xs text-gray-500 print:text-gray-600 print:text-xs print:mt-1",children:n.jsxs("span",{children:["Prerequisites: ",i.prerequisites]})})]}),i.instructions&&n.jsxs("div",{className:"mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700 print:bg-white print:border-black print:shadow-none print:p-3 print:mb-3",children:[n.jsx("h3",{className:"text-md font-semibold text-yellow-400 print:text-black mb-2 print:text-sm print:mb-1",children:"Instructions:"}),n.jsx("ul",{className:"list-disc pl-5 text-sm text-gray-300 print:text-black print:text-xs space-y-1 print:space-y-0.5",children:(Array.isArray(i.instructions)?i.instructions:[i.instructions]).map((e,o)=>n.jsx("li",{className:"print:text-black print:leading-tight",children:w(e)},o))})]}),(i.sections||[]).map((e,o)=>n.jsxs("div",{className:"mb-8 print:mb-4 section",children:[n.jsxs("div",{className:"mb-3 print:mb-2",children:[n.jsxs("h2",{className:"text-lg font-semibold text-white print:text-black print:text-base",children:["Section ",e.section,": ",e.type]}),n.jsxs("p",{className:"text-sm text-gray-400 print:text-gray-600 print:text-xs",children:["(",e.totalQuestions," Questions × ",e.marksPerQuestion," Marks)"]}),e.description&&n.jsx("p",{className:"text-xs text-gray-500 print:text-gray-600 print:text-xs print:mt-0.5",children:w(e.description)})]}),n.jsx("div",{className:"space-y-6 print:space-y-4",children:e.questions.map((s,t)=>{const r=`${o}-${t}`,l=W[r],m=s.answer&&Y(s.answer),p=x&&!J,y=s.q&&/^\s*Question\s+\d+/i.test(s.q);return n.jsxs("div",{className:"space-y-2 print:space-y-1.5 question",children:[n.jsxs("div",{className:"flex justify-between items-start gap-4 print:flex-nowrap print:items-baseline print:gap-2",children:[n.jsx("div",{className:"text-gray-200 print:text-black flex-1 font-medium print:text-sm print:break-words",children:V(s.q,s.marks)}),n.jsxs("div",{className:"flex items-center gap-3 print:flex-shrink-0 print:ml-2 print:whitespace-nowrap",children:[!y&&n.jsxs("span",{className:"text-sm text-gray-400 print:text-gray-600 font-mono print:text-xs",children:["[",s.marks," mark",s.marks>1?"s":"","]"]}),p&&n.jsx("button",{onClick:()=>M(o,t),className:"px-2 py-1 text-xs rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors no-print",children:l?"Hide Answer":"Show Answer"})]})]}),s.hint&&n.jsxs("div",{className:"text-xs text-gray-500 italic pl-4 no-print print:hidden",children:["💡 Hint: ",w(s.hint)]}),x&&(l||J)&&s.answer&&n.jsx("div",{className:`answer-content mt-3 p-4 rounded-lg border ${m?"bg-gray-850":"bg-gray-800"} print:bg-white border-gray-700 print:border-black print:p-2 print:mt-1`,children:n.jsxs("div",{className:"text-sm print:text-xs",children:[n.jsxs("div",{className:"text-emerald-400 print:text-black text-xs font-semibold mb-2 flex items-center gap-2 print:mb-1",children:[n.jsx("span",{children:"📝 Answer:"}),m&&n.jsx("span",{className:"text-blue-400 print:text-gray-600",children:"(Includes Java Code)"})]}),G(s.answer)]})})]},t)})})]},o)),n.jsxs("div",{className:"mt-8 pt-4 border-t border-gray-700 print:border-gray-300 text-center text-xs text-gray-500 print:text-gray-600 print:mt-4 print:pt-2",children:[n.jsxs("p",{children:["© ",new Date().getFullYear()," Java Question Paper - All Rights Reserved"]}),n.jsx("p",{className:"mt-1 print:mt-0.5",children:"Good Luck!"})]})]}),n.jsx("style",{jsx:!0,children:`
        @media print {
          @page {
            size: A4;
            margin: 10mm 12mm !important;
          }
          body {
            background-color: white !important;
            color: black !important;
            font-family: 'Times New Roman', Times, Georgia, serif !important;
            font-size: 11pt !important;
            line-height: 1.3 !important;
          }
          .print\\:bg-white {
            background-color: white !important;
          }
          .print\\:text-black {
            color: black !important;
          }
          .print\\:text-gray-600 {
            color: #333333 !important;
          }
          .print\\:border-black {
            border-color: black !important;
          }
          .print\\:border-gray-300 {
            border-color: #999999 !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          li, .question {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin-bottom: 6px !important;
          }
          .section {
            page-break-inside: avoid !important;
            margin-bottom: 12px !important;
          }
          pre, code {
            background-color: #f4f4f4 !important;
            color: black !important;
            border: 1px solid #ccc !important;
            font-family: 'Courier New', Courier, monospace !important;
            font-size: 9pt !important;
            line-height: 1.25 !important;
            padding: 4px 6px !important;
            margin: 4px 0 !important;
            page-break-inside: avoid !important;
          }
          .answer-content {
            page-break-inside: avoid !important;
            margin-top: 4px !important;
            padding: 4px 8px !important;
            border: 1px solid #999 !important;
            background-color: #f8f9fa !important;
          }
        }
      `})]})},tn={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"},es=({paperData:i,paperNumber:x,totalPapers:T=30})=>n.jsxs("div",{className:"container mx-auto py-6 px-2 sm:px-4 space-y-4",children:[n.jsxs("div",{className:"max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-300 no-print",children:[n.jsxs("div",{className:"flex items-center gap-2",children:[n.jsxs("span",{className:"px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 font-semibold",children:["Paper ",x," of ",T]}),n.jsxs("span",{className:"text-slate-400",children:["Syllabus: Data Types, Operators, ",n.jsx("code",{className:"text-emerald-400",children:"if"}),", ",n.jsx("code",{className:"text-emerald-400",children:"switch"})," & Loops"]})]}),n.jsxs("div",{className:"flex items-center gap-2",children:[n.jsxs("span",{className:"px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-semibold",children:[i?.totalMarks||25," Marks"]}),n.jsx("span",{className:"text-slate-400",children:"Click “Show Answer” on any question to reveal solution"})]})]}),n.jsx(en,{data:i,isLoggedIn:!0,organizationDetails:tn})]}),sn="ICSE-IX-UTL-01",an="ICSE Class IX Test Paper 1 — Fundamentals of Data Types, if-else, switch & Counting Loops",rn="45 Minutes",on=25,ln="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",cn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],un=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:`1. Which primitive data type in Java occupies 2 bytes and stores an unsigned 16-bit Unicode character?
(a) byte
(b) short
(c) char
(d) int`,answer:"**Correct Answer: (c) char**\n\n**Explanation:** In Java, `char` takes 2 bytes (16 bits) and stores unsigned Unicode values from `0` to `65535`. Both `short` (signed, -32768 to 32767) and `char` use 2 bytes, but only `char` is unsigned Unicode.",hint:"Stores Unicode symbols like 'A', '9', '@'.",marks:1},{q:`2. What is the result of the expression \`(double)(5 / 2)\` in Java?
(a) 2.5
(b) 2.0
(c) 2
(d) 3.0`,answer:"**Correct Answer: (b) 2.0**\n\n**Explanation:** Parentheses around `(5 / 2)` execute integer division first (`5 / 2 = 2`), and then `(double)` converts integer `2` to `2.0`.",hint:"Division happens inside the parentheses before the cast.",marks:1},{q:`3. Which keyword exits immediately from a \`switch\` block or enclosing loop?
(a) continue
(b) exit
(c) break
(d) stop`,answer:"**Correct Answer: (c) break**\n\n**Explanation:** `break` terminates the enclosing `switch` statement (preventing fall-through) or exits a `for`/`while`/`do-while` loop immediately.",hint:"Prevents case fall-through.",marks:1},{q:`4. What is the default value of a \`boolean\` instance variable in a Java class?
(a) true
(b) false
(c) 0
(d) null`,answer:"**Correct Answer: (b) false**\n\n**Explanation:** The default value of a `boolean` field is `false`. Note that `0` and `1` are integers in Java and cannot replace booleans.",hint:"Boolean has only two literals: true and false.",marks:1},{q:`5. How many times will the following loop execute?
\`\`\`java
for (int k = 10; k >= 2; k -= 2)
    System.out.print(k + " ");
\`\`\` 
(a) 4 times
(b) 5 times
(c) 6 times
(d) 8 times`,answer:"**Correct Answer: (b) 5 times**\n\n**Explanation:** The values of `k` are `10, 8, 6, 4, 2`. When `k` becomes `0`, `0 >= 2` is false and the loop ends. Total = 5 iterations.",hint:"List values of k starting from 10 decreasing by 2.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint a = 5, b = 3;\nint c = ++a + b++ + a;\nSystem.out.println(a + " " + b + " " + c);\n```',answer:"**Output:** `6 4 15`\n\n**Dry Run:**\n- `++a` increments `a` to `6`, evaluates to `6`.\n- `b++` evaluates to `3`, then `b` becomes `4`.\n- `a` evaluates to `6`.\n- `c = 6 + 3 + 6 = 15`. Final values: `a = 6, b = 4, c = 15`.",hint:"Evaluate left-to-right updating variables immediately.",marks:2},{q:'2. Convert the following `if-else-if` ladder into an equivalent `switch` statement:\n```java\nif (code == 1)\n    System.out.println("Starter");\nelse if (code == 2)\n    System.out.println("Main");\nelse\n    System.out.println("Dessert");\n```',answer:`**Converted \`switch\` Statement:**
\`\`\`java
switch (code) {
    case 1:
        System.out.println("Starter");
        break;
    case 2:
        System.out.println("Main");
        break;
    default:
        System.out.println("Dessert");
}
\`\`\``,hint:"Use case 1, case 2, break statements, and default.",marks:2},{q:`3. Find the output of the following \`for\` loop:
\`\`\`java
int sum = 0;
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0)
        continue;
    sum += i;
}
System.out.println("Sum = " + sum);
\`\`\``,answer:"**Output:** `Sum = 9`\n\n**Dry Run:** Even numbers `2` and `4` trigger `continue` and are skipped. Only odd numbers `1, 3, 5` are added: `1 + 3 + 5 = 9`.",hint:"continue skips adding when i is even.",marks:2},{q:`4. Identify two errors in the code snippet below and rewrite it correctly:
\`\`\`java
double choice = 1.0;
switch (choice) {
    case 1.0: System.out.print("One"); break;
    defult: System.out.print("Other");
}
\`\`\``,answer:'**Errors:**\n1. `double` cannot be used as a `switch` selector (only `byte`, `short`, `int`, `char`, `String` are allowed).\n2. `defult` is misspelled (`default`).\n\n**Corrected Code:**\n```java\nint choice = 1;\nswitch (choice) {\n    case 1: System.out.print("One"); break;\n    default: System.out.print("Other");\n}\n```',hint:"Check switch selector data type and default spelling.",marks:2},{q:"5. Distinguish between implicit type conversion (widening) and explicit type casting (narrowing) with one example each.",answer:"**1. Implicit Conversion (Widening):** Done automatically by the Java compiler when converting a smaller data type to a larger compatible type without data loss. Example: `int x = 15; double y = x;` (`15.0`).\n**2. Explicit Type Casting (Narrowing):** Forced manually by the programmer using `(type)` when converting a larger type to a smaller one; may lose precision. Example: `double d = 9.85; int n = (int) d;` (`9`).",hint:"Widening is automatic (int -> double); narrowing uses (type).",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:`Write a Java program to input an integer \`n\` and print whether it is:
- Positive Even
- Positive Odd
- Negative Even
- Negative Odd
- Zero (using nested \`if-else\`).`,answer:`\`\`\`java
import java.util.Scanner;

public class NumberClassify {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        int n = sc.nextInt();

        if (n == 0) {
            System.out.println("Zero");
        } else if (n > 0) {
            if (n % 2 == 0)
                System.out.println("Positive Even");
            else
                System.out.println("Positive Odd");
        } else {
            if (n % 2 == 0)
                System.out.println("Negative Even");
            else
                System.out.println("Negative Odd");
        }
        sc.close();
    }
}
\`\`\``,hint:"Check n == 0 first, then branch on n > 0 vs else, and check n % 2 == 0 inside.",marks:5},{q:"Write a Java program using a loop to input an integer `N` and find the **sum of its even digits** and **product of its odd digits** separately. (Example: For `2534`, even digits sum = `2 + 4 = 6`, odd digits product = `5 * 3 = 15`).",answer:`\`\`\`java
import java.util.Scanner;

public class DigitEvenOdd {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int evenSum = 0;
        int oddProd = 1;
        boolean hasOdd = false;
        int temp = Math.abs(n);

        while (temp > 0) {
            int d = temp % 10;
            if (d % 2 == 0) {
                evenSum += d;
            } else {
                oddProd *= d;
                hasOdd = true;
            }
            temp /= 10;
        }

        System.out.println("Sum of even digits = " + evenSum);
        System.out.println("Product of odd digits = " + (hasOdd ? oddProd : 0));
        sc.close();
    }
}
\`\`\``,hint:"Extract digits with % 10 and shrink number with /= 10 in a while loop.",marks:5}]}],ts={paperId:sn,title:an,duration:rn,totalMarks:on,prerequisites:ln,instructions:cn,sections:un},pn="ICSE-IX-UTL-02",mn="ICSE Class IX Test Paper 2 — Primitive Ranges, Type Conversion, Nested if & Summation Loops",dn="45 Minutes",hn=25,bn="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",fn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],yn=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:`1. What is the valid range of values for a signed \`byte\` data type in Java?
(a) 0 to 255
(b) -128 to +127
(c) -127 to +128
(d) -32768 to +32767`,answer:"**Correct Answer: (b) -128 to +127**\n\n**Explanation:** A `byte` is 8 bits signed using 2's complement, giving a range from `-2^7` (-128) to `2^7 - 1` (+127).",hint:"Range of n-bit signed integer is -2^(n-1) to 2^(n-1) - 1.",marks:1},{q:"2. Which literal requires the suffix `L` or `l` when it exceeds the 32-bit `int` range?\n(a) float\n(b) double\n(c) long\n(d) short",answer:"**Correct Answer: (c) long**\n\n**Explanation:** Whole number literals default to `int`. Appending `L` (e.g., `3000000000L`) designates a 64-bit `long` literal.",hint:"64-bit integer suffix.",marks:1},{q:"3. Which operator has the highest precedence among the following?\n(a) `&&`\n(b) `==`\n(c) `+`\n(d) `++` (postfix/prefix)",answer:"**Correct Answer: (d) `++`**\n\n**Explanation:** Unary operators (`++`, `--`, `!`) have higher precedence than arithmetic (`+`), relational (`==`), and logical (`&&`).",hint:"Unary > Arithmetic > Relational > Logical.",marks:1},{q:`4. What is the output of \`System.out.println((int) 'A' + 5);\`?
(a) A5
(b) F
(c) 70
(d) 655`,answer:"**Correct Answer: (c) 70**\n\n**Explanation:** `(int) 'A'` is its ASCII/Unicode value `65`. Adding `5` gives `70`.",hint:"ASCII code of 'A' is 65.",marks:1},{q:`5. Which loop guarantees execution of its body at least once even if the condition is initially false?
(a) for loop
(b) while loop
(c) do-while loop
(d) enhanced for loop`,answer:"**Correct Answer: (c) do-while loop**\n\n**Explanation:** `do-while` is an exit-controlled loop: it executes the body first and tests the condition at the bottom.",hint:"Exit-controlled loop.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Evaluate the value of `y` given `int x = 4;`:\n```java\nint y = x++ + ++x + --x;\n```",answer:"**Answer:** `y = 15` (with final `x = 5`)\n\n**Dry Run:**\n- `x++`: uses `4`, then `x` becomes `5`.\n- `++x`: increments `x` to `6`, uses `6`.\n- `--x`: decrements `x` to `5`, uses `5`.\n- `y = 4 + 6 + 5 = 15`.",hint:"4 + 6 + 5.",marks:2},{q:'2. Rewrite the following `for` loop as an equivalent `while` loop:\n```java\nfor (int i = 20; i >= 5; i -= 3) {\n    System.out.print(i + " ");\n}\n```',answer:'**Equivalent `while` loop:**\n```java\nint i = 20;\nwhile (i >= 5) {\n    System.out.print(i + " ");\n    i -= 3;\n}\n```',hint:"Move initialization before while and update at the end of the body.",marks:2},{q:'3. Predict the output of the code snippet:\n```java\nint a = 12, b = 15, c = 10;\nString r = (a > b) ? ((a > c) ? "A" : "C") : ((b > c) ? "B" : "C");\nSystem.out.println(r);\n```',answer:'**Output:** `B`\n\n**Explanation:** `a > b` (`12 > 15`) is false, so control enters the second branch `(b > c) ? "B" : "C"`. Since `15 > 10` is true, it yields `"B"`.',hint:"Nested ternary finds the largest of a, b, c.",marks:2},{q:`4. Find the output and number of times the loop runs:
\`\`\`java
int p = 1;
while (p < 20) {
    p = p * 2;
    System.out.print(p + " ");
}
\`\`\``,answer:"**Output:** `2 4 8 16 32 `\n**Iterations:** `5 times`\n\n**Dry Run:** `1 -> 2` (1), `2 -> 4` (2), `4 -> 8` (3), `8 -> 16` (4), `16 -> 32` (5). Then `32 < 20` is false.",hint:"Notice p is doubled BEFORE printing!",marks:2},{q:"5. State why floating-point constants like `3.5f` require the `f` suffix in Java when assigning to a `float` variable.",answer:"**Answer:** In Java, decimal literals such as `3.5` default to `double` (64-bit). Assigning a `double` directly to a 32-bit `float` variable causes a possible lossy conversion compile-time error unless suffixed with `f`/`F` (`float x = 3.5f;`) or explicitly cast `(float) 3.5`.",hint:"Decimal literals default to double.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input three integers and display the **second largest** number without using arrays or sorting functions (use `if-else` logic).",answer:`\`\`\`java
import java.util.Scanner;

public class SecondLargest {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three integers: ");
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();

        int second;
        if ((a >= b && a <= c) || (a >= c && a <= b)) {
            second = a;
        } else if ((b >= a && b <= c) || (b >= c && b <= a)) {
            second = b;
        } else {
            second = c;
        }

        System.out.println("Second largest = " + second);
        sc.close();
    }
}
\`\`\``,hint:"Check which number lies between the other two.",marks:5},{q:"Write a Java program to input `n` and compute the sum of the series:\n`S = 1/1 + 1/2 + 1/3 + ... + 1/n` using a `for` loop.",answer:`\`\`\`java
import java.util.Scanner;

public class HarmonicSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter value of n: ");
        int n = sc.nextInt();

        double sum = 0.0;
        for (int i = 1; i <= n; i++) {
            sum += 1.0 / i;
        }

        System.out.println("Sum of series = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Use 1.0 / i so Java performs floating-point division instead of integer division.",marks:5}]}],is={paperId:pn,title:mn,duration:dn,totalMarks:hn,prerequisites:bn,instructions:fn,sections:yn},gn="ICSE-IX-UTL-11",wn="ICSE Class IX Test Paper 11 — Default Values, Discount Slabs, Banking Menu switch & Alternating Series",Sn="45 Minutes",vn=25,kn="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",xn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],qn=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the default value of a `double` instance variable in Java?\n(a) `0`\n(b) `0.0d`\n(c) `0.0f`\n(d) `null`",answer:"**Correct Answer: (b) `0.0d`**\n\n**Explanation:** Instance fields of type `double` initialize automatically to `0.0d` (`0.0`).",hint:"Floating-point default is 0.0.",marks:1},{q:"2. Which operator exhibits **right-to-left** associativity in Java?\n(a) `+`\n(b) `==`\n(c) `=` and `?:`\n(d) `*`",answer:"**Correct Answer: (c) `=` and `?:`**\n\n**Explanation:** Assignment (`=`, `+=`, etc.) and ternary (`?:`) associate right-to-left (`a = b = 5;` assigns `5` to `b`, then to `a`).",hint:"Chained assignment evaluates right to left.",marks:1},{q:"3. What is printed by `System.out.println('Z' - 'A');`?\n(a) `25`\n(b) `26`\n(c) `Z-A`\n(d) Error",answer:"**Correct Answer: (a) `25`**\n\n**Explanation:** ASCII of `'Z'` is `90` and `'A'` is `65`. Subtracting gives integer `90 - 65 = 25`.",hint:"char subtraction yields int difference.",marks:1},{q:"4. What is the effect of two identical `case 5:` labels in a `switch` block?\n(a) Executes only the first\n(b) Executes both\n(c) Compile-time error (`duplicate case label`)\n(d) Runtime warning",answer:"**Correct Answer: (c) Compile-time error (`duplicate case label`)**\n\n**Explanation:** Every `case` constant inside the same `switch` block must be unique.",hint:"Java requires distinct case constants.",marks:1},{q:"5. How many times does `do { x++; } while (x < 0);` execute if initially `x = 10`?\n(a) 0\n(b) 1\n(c) 10\n(d) Infinite",answer:"**Correct Answer: (b) 1**\n\n**Explanation:** `do-while` runs once first (`x` becomes `11`), then checks `11 < 0` (`false`) and stops.",hint:"Body runs before condition check.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Trace the output:
\`\`\`java
int i = 1, prod = 1;
while (i <= 5) {
    if (i % 2 != 0) prod *= i;
    i++;
}
System.out.println(prod);
\`\`\``,answer:"**Output:** `15`\n\n**Dry Run:** Multiplies odd values in `1..5`: `1 * 3 * 5 = 15`.",hint:"Product of odd integers 1, 3, 5.",marks:2},{q:"2. Rewrite this `if-else-if` chain using `switch`:\n```java\nif (op == '+') res = a + b;\nelse if (op == '-') res = a - b;\nelse res = 0;\n```",answer:"```java\nswitch (op) {\n    case '+': res = a + b; break;\n    case '-': res = a - b; break;\n    default:  res = 0;\n}\n```",hint:"Switch directly on char op.",marks:2},{q:"3. Evaluate `k` for `int m = 3, n = 4;`:\n```java\nint k = ++m * n-- - m--;\n```",answer:"**Answer:** `k = 12` (final `m = 3, n = 3`)\n\n**Dry Run:** `++m` makes `m=4` (`4`), `n--` uses `4` (`n=3`), `4 * 4 = 16`, `m--` uses `4` (`m=3`). Result: `16 - 4 = 12`.",hint:"4 * 4 - 4.",marks:2},{q:"4. Correct the code intended to print multiples of `4` from `4` to `20`:\n```java\nint x = 4;\nwhile (x >= 20) {\n    System.out.println(x);\n    x += 4;\n}\n```",answer:"**Error:** Condition `x >= 20` is false at `x = 4`, so loop runs `0` times.\n**Fix:** Change `while (x >= 20)` to `while (x <= 20)`.",hint:"Check relational operator direction.",marks:2},{q:"5. State two rules that every `case` expression in a Java `switch` must satisfy.",answer:"**Rules for `case` values:**\n1. Must be a **compile-time constant** (literal or `final` constant variable — not a non-final runtime variable).\n2. Must be **unique** within the same `switch` block (no duplicates) and type-compatible with the selector.",hint:"Constants + uniqueness.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"A shopkeeper gives festival discounts based on purchase amount `amt`:\n- Up to `Rs. 2000`: `5%` discount\n- `Rs. 2001` to `Rs. 5000`: `15%` discount\n- `Rs. 5001` to `Rs. 10000`: `25%` discount\n- Above `Rs. 10000`: `35%` discount plus a flat cashback of `Rs. 500`\nWrite a Java program to input `amt` and print discount, net payable amount, and gift message.",answer:`\`\`\`java
import java.util.Scanner;

public class FestivalDiscount {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter purchase amount (Rs.): ");
        double amt = sc.nextDouble();
        double disc = 0, cashback = 0;

        if (amt <= 0) {
            System.out.println("Invalid purchase amount.");
            sc.close();
            return;
        } else if (amt <= 2000) {
            disc = amt * 0.05;
        } else if (amt <= 5000) {
            disc = amt * 0.15;
        } else if (amt <= 10000) {
            disc = amt * 0.25;
        } else {
            disc = amt * 0.35;
            cashback = 500;
        }

        double netPay = amt - disc - cashback;
        System.out.println("Discount = Rs. " + disc);
        if (cashback > 0) System.out.println("Bonus Cashback = Rs. " + cashback);
        System.out.println("Net Payable = Rs. " + netPay);
        sc.close();
    }
}
\`\`\``,hint:"Compute rate on total purchase amt per slab.",marks:5},{q:"Write a Java program to compute and display the sum of the alternating series up to `n` terms:\n`S = 1 - 2 + 3 - 4 + 5 - ... ± n` using a `for` loop.",answer:`\`\`\`java
import java.util.Scanner;

public class AlternatingSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms n: ");
        int n = sc.nextInt();

        int sum = 0;
        for (int i = 1; i <= n; i++) {
            if (i % 2 == 1)
                sum += i;
            else
                sum -= i;
        }

        System.out.println("Sum of series = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Add odd terms, subtract even terms.",marks:5}]}],ss={paperId:gn,title:wn,duration:Sn,totalMarks:vn,prerequisites:kn,instructions:xn,sections:qn},Cn="ICSE-IX-UTL-12",In="ICSE Class IX Test Paper 12 — Compound Operators, Library Fine, Unit Converter switch & Perfect Number",An="45 Minutes",En=25,Pn="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",jn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Tn=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is stored in `int x;` after `int x = 10; x *= 2 + 3;`?\n(a) `23`\n(b) `50`\n(c) `26`\n(d) `15`",answer:"**Correct Answer: (b) `50`**\n\n**Explanation:** `x *= 2 + 3` means `x = x * (2 + 3) = 10 * 5 = 50` because compound assignment evaluates the entire right-hand expression first.",hint:"RHS (2 + 3) evaluates before multiplying.",marks:1},{q:"2. Which data type takes exactly `4 bytes` and stores integer values?\n(a) `short`\n(b) `int`\n(c) `long`\n(d) `float`",answer:"**Correct Answer: (b) `int`**\n\n**Explanation:** `int` is a 32-bit (4-byte) signed integer type (`float` is also 4 bytes, but stores floating-point numbers, not integer type).",hint:"32-bit integer.",marks:1},{q:"3. Which statement about `else if` ladder is true?\n(a) Multiple blocks can execute in one pass\n(b) Evaluated top-to-bottom until the first true condition matches\n(c) `else` block is mandatory\n(d) Only integers can be tested",answer:"**Correct Answer: (b) Evaluated top-to-bottom until the first true condition matches**\n\n**Explanation:** Once a condition evaluates to `true`, its block runs and the rest of the ladder is skipped.",hint:"Mutually exclusive top-down evaluation.",marks:1},{q:"4. What is the output of `System.out.println(true ? false : true);`?\n(a) `true`\n(b) `false`\n(c) Compile error\n(d) `1`",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** Since the condition is `true`, the first result branch (`false`) is selected.",hint:"Condition is true -> picks middle expression.",marks:1},{q:"5. In `for (int i = 0; i < 10; i++)`, what is the value of `i` during the last execution inside the body?\n(a) `8`\n(b) `9`\n(c) `10`\n(d) `11`",answer:"**Correct Answer: (b) `9`**\n\n**Explanation:** Condition `i < 10` stops as soon as `i` becomes `10`, so the last body pass runs with `i = 9`.",hint:"Strict inequality < 10.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int n = 5;
switch (n) {
    default: System.out.print("D ");
    case 1:  System.out.print("1 "); break;
    case 2:  System.out.print("2 ");
}
\`\`\``,answer:'**Output:** `D 1 `\n\n**Explanation:** `5` matches neither `case 1` nor `case 2`, so control jumps to `default`, prints `"D "`, falls through (no `break` in `default`) into `case 1` printing `"1 "`, and then breaks.',hint:"Notice default has no break before case 1.",marks:2},{q:'2. Convert the following `do-while` loop to a `for` loop:\n```java\nint x = 3;\ndo {\n    System.out.print(x + " ");\n    x *= 2;\n} while (x <= 24);\n```',answer:'```java\nfor (int x = 3; x <= 24; x *= 2) {\n    System.out.print(x + " ");\n}\n```\n*(Note: Output `3 6 12 24 ` matches because `x <= 24` is initially true.)*',hint:"Initial 3 <= 24 holds, so standard for loop is equivalent.",marks:2},{q:"3. Find the output:\n```java\nint a = 15, b = 4;\nSystem.out.println((double) (a / b));\nSystem.out.println((double) a / b);\n```",answer:"**Output:**\n`3.0`\n`3.75`\n\n**Explanation:** First line divides ints (`3`) then casts (`3.0`). Second casts `a` to `15.0` first, giving `15.0 / 4 = 3.75`.",hint:"Parentheses change cast timing.",marks:2},{q:`4. Trace the loop and state its final sum:
\`\`\`java
int s = 0;
for (int i = 1; i <= 6; i++) {
    if (6 % i == 0)
        s += i;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `12`\n\n**Explanation:** Divisors of `6` are `1, 2, 3, 6`. Sum = `1 + 2 + 3 + 6 = 12`.",hint:"Sums all factors of 6.",marks:2},{q:"5. Explain why `float f = 5.2;` fails to compile in Java and show two ways to fix it.",answer:"**Reason:** Decimal literal `5.2` is `double` (64-bit) by default and cannot be implicitly narrowed to 32-bit `float`.\n**Fixes:** (1) `float f = 5.2f;` or (2) `float f = (float) 5.2;`",hint:"Use f suffix or explicit (float) cast.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:'A library charges late book return fines for `d` late days:\n- First `5` days: `Rs. 1.00 / day`\n- Next `5` days (`6–10`): `Rs. 2.50 / day`\n- Next `10` days (`11–20`): `Rs. 5.00 / day`\n- Above `20` days: `Rs. 10.00 / day` + message `"Membership Suspended"`\nWrite a Java program to input late days `d` and calculate the fine.',answer:`\`\`\`java
import java.util.Scanner;

public class LibraryFine {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of late days: ");
        int d = sc.nextInt();
        double fine = 0.0;

        if (d <= 0) {
            System.out.println("No Fine.");
        } else {
            if (d <= 5) {
                fine = d * 1.0;
            } else if (d <= 10) {
                fine = 5 * 1.0 + (d - 5) * 2.5;
            } else if (d <= 20) {
                fine = 5 * 1.0 + 5 * 2.5 + (d - 10) * 5.0;
            } else {
                fine = 5 * 1.0 + 5 * 2.5 + 10 * 5.0 + (d - 20) * 10.0;
                System.out.println("Notice: Membership Suspended");
            }
            System.out.println("Total Library Fine = Rs. " + fine);
        }
        sc.close();
    }
}
\`\`\``,hint:"Accumulate tier fines step by step across 5, 10, 20 days.",marks:5},{q:"Write a Java program to input a positive integer `n` and check whether it is a **Perfect number** (sum of its proper divisors excluding itself equals `n`, e.g. `6 = 1 + 2 + 3`, `28 = 1 + 2 + 4 + 7 + 14`).",answer:`\`\`\`java
import java.util.Scanner;

public class PerfectNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int sum = 0;
        for (int i = 1; i <= n / 2; i++) {
            if (n % i == 0) {
                sum += i;
            }
        }

        if (n > 0 && sum == n)
            System.out.println(n + " is a Perfect Number.");
        else
            System.out.println(n + " is NOT a Perfect Number.");
        sc.close();
    }
}
\`\`\``,hint:"Proper divisors of n are strictly less than n (up to n/2).",marks:5}]}],as={paperId:Cn,title:In,duration:An,totalMarks:En,prerequisites:Pn,instructions:jn,sections:Tn},Wn="ICSE-IX-UTL-13",Jn="ICSE Class IX Test Paper 13 — Logical vs Bitwise Hints, Parking Tariff, Unit Switch & Spy/Neon Check",$n="45 Minutes",Mn=25,Nn="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Qn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Dn=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which boolean expression checks whether integer `yr` is a **Leap Year**?\n(a) `yr % 4 == 0`\n(b) `(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)`\n(c) `yr % 100 == 0 && yr % 4 == 0`\n(d) `yr % 4 == 0 || yr % 100 != 0`",answer:"**Correct Answer: (b) `(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)`**\n\n**Explanation:** Century years (`1900`, `2100`) must be divisible by `400` to be leap years, not merely `4`.",hint:"Remember century rule (divisible by 400).",marks:1},{q:"2. What is the value of `char c = 65 + 32;` in Java?\n(a) `'A'`\n(b) `'a'`\n(c) `'0'`\n(d) Compile error",answer:"**Correct Answer: (b) `'a'`**\n\n**Explanation:** `65 + 32 = 97` is a compile-time constant within `char` range, representing `'a'`.",hint:"ASCII 97.",marks:1},{q:"3. Which operator negates a boolean value?\n(a) `!=`\n(b) `!`\n(c) `~`\n(d) `not`",answer:"**Correct Answer: (b) `!`**\n\n**Explanation:** Logical NOT `!` reverses `true` to `false` and `false` to `true`.",hint:"Single exclamation mark.",marks:1},{q:"4. What is printed by `int x = 0; while (x++ < 3) { System.out.print(x); }`?\n(a) `012`\n(b) `123`\n(c) `1234`\n(d) `0123`",answer:"**Correct Answer: (b) `123`**\n\n**Explanation:** Checks `0<3` -> prints `1`; checks `1<3` -> prints `2`; checks `2<3` -> prints `3`; checks `3<3` (false) -> stops.",hint:"x increments AFTER comparison in condition.",marks:1},{q:"5. Which data type would accurately store a student's exam percentage like `94.75`?\n(a) `int`\n(b) `char`\n(c) `double`\n(d) `boolean`",answer:"**Correct Answer: (c) `double`**\n\n**Explanation:** Percentage with fractional precision requires a floating-point type (`double` or `float`).",hint:"Fractional number.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 4, y = 9;
if (x < 5 && y > 10)
    System.out.println("Alpha");
else if (x < 5 || y > 10)
    System.out.println("Beta");
else
    System.out.println("Gamma");
\`\`\``,answer:'**Output:** `Beta`\n\n**Explanation:** First condition `true && false` is `false`. Second condition `true || false` is `true`, printing `"Beta"`.',hint:"AND fails, OR succeeds.",marks:2},{q:"2. Write a `switch` statement on `char unit` (`'C'` Celsius->Fahrenheit, `'F'` Fahrenheit->Celsius) given input temperature `double t`.",answer:`\`\`\`java
switch (unit) {
    case 'C': case 'c':
        System.out.println("F = " + ((t * 9.0 / 5.0) + 32));
        break;
    case 'F': case 'f':
        System.out.println("C = " + ((t - 32) * 5.0 / 9.0));
        break;
    default:
        System.out.println("Invalid scale");
}
\`\`\``,hint:"Support both uppercase and lowercase case labels.",marks:2},{q:'3. Trace the `for` loop output:\n```java\nfor (int i = 1, j = 10; i < j; i += 3, j -= 2) {\n    System.out.print(i + "-" + j + " ");\n}\n```',answer:"**Output:** `1-10 4-8 `\n\n**Dry Run:** `i=1, j=10` (runs), then `i=4, j=8` (runs), then `i=7, j=6` (`7 < 6` is false -> stops).",hint:"Track both i and j together.",marks:2},{q:`4. Find and correct the error:
\`\`\`java
int ch = 2;
switch (ch) {
    case 1: System.out.println("One"); break;
    case 1 + 1: System.out.println("Two"); break;
    case ch: System.out.println("Same");
}
\`\`\``,answer:"**Error:** `case ch:` causes a compilation error (`constant expression required`) because `ch` is a variable, not a compile-time constant (`1 + 1` is valid).\n**Fix:** Replace `case ch:` with a constant literal or `default:`.",hint:"Variables cannot appear in case labels.",marks:2},{q:"5. Define **token** in Java and name any four types of Java tokens.",answer:`**Definition:** A token is the smallest meaningful individual unit of a Java program.
**Types (any four):** Keywords, Identifiers, Literals (Constants), Operators, Punctuators/Separators.`,hint:"Smallest lexical building block.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer and check whether it is a **Spy Number** (sum of its digits equals product of its digits, e.g. `1124`: sum `1+1+2+4=8`, product `1*1*2*4=8`).",answer:`\`\`\`java
import java.util.Scanner;

public class SpyNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sum = 0, prod = 1;
        while (temp > 0) {
            int d = temp % 10;
            sum += d;
            prod *= d;
            temp /= 10;
        }

        if (n > 0 && sum == prod)
            System.out.println(n + " is a Spy Number.");
        else
            System.out.println(n + " is NOT a Spy Number.");
        sc.close();
    }
}
\`\`\``,hint:"Track sum and product of digits simultaneously in one while loop.",marks:5},{q:"Write a menu-driven Java program using `switch` to check a number `n` based on user choice:\n- Option `1`: Check **Neon Number** (sum of digits of `n²` equals `n`, e.g., `9² = 81`, `8 + 1 = 9`)\n- Option `2`: Check **Buzz Number** (either divisible by `7` or ends with digit `7`)",answer:`\`\`\`java
import java.util.Scanner;

public class NeonOrBuzz {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Check Neon Number");
        System.out.println("2. Check Buzz Number");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();
        System.out.print("Enter integer n: ");
        int n = sc.nextInt();

        switch (ch) {
            case 1:
                int sq = n * n, sum = 0;
                while (sq > 0) {
                    sum += sq % 10;
                    sq /= 10;
                }
                System.out.println(sum == n ? (n + " is Neon") : (n + " is NOT Neon"));
                break;
            case 2:
                if (n % 7 == 0 || Math.abs(n) % 10 == 7)
                    System.out.println(n + " is a Buzz Number.");
                else
                    System.out.println(n + " is NOT a Buzz Number.");
                break;
            default:
                System.out.println("Invalid choice.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Neon sums digits of n*n; Buzz checks n%7==0 || n%10==7.",marks:5}]}],rs={paperId:Wn,title:Jn,duration:$n,totalMarks:Mn,prerequisites:Nn,instructions:Qn,sections:Dn},On="ICSE-IX-UTL-14",Bn="ICSE Class IX Test Paper 14 — Character Arithmetic, Speed Fines, Vending switch & Niven Number",Rn="45 Minutes",Fn=25,Ln="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",zn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Un=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the ASCII value of digit character `'0'`?\n(a) `0`\n(b) `32`\n(c) `48`\n(d) `65`",answer:"**Correct Answer: (c) `48`**\n\n**Explanation:** Character `'0'` has ASCII value `48`, up to `'9'` at `57`.",hint:"Between 45 and 50.",marks:1},{q:"2. What will `System.out.println('0' + '1');` display?\n(a) `01`\n(b) `1`\n(c) `97`\n(d) `49`",answer:"**Correct Answer: (c) `97`**\n\n**Explanation:** Adding two `char` literals promotes them to `int`: `48 + 49 = 97`!",hint:"ASCII('0')=48, ASCII('1')=49.",marks:1},{q:"3. Which statement properly terminates a `switch` case?\n(a) `continue;`\n(b) `break;`\n(c) `end;`\n(d) `stop;`",answer:"**Correct Answer: (b) `break;`**\n\n**Explanation:** `break;` leaves the `switch` block cleanly.",hint:"Standard Java jump keyword.",marks:1},{q:"4. What is the result of `int x = (int)(7.8 / 2);`?\n(a) `3.9`\n(b) `3`\n(c) `4`\n(d) `3.5`",answer:"**Correct Answer: (b) `3`**\n\n**Explanation:** `7.8 / 2 = 3.9`, then `(int)` truncates `.9`, leaving `3`.",hint:"Truncation discards decimal digits.",marks:1},{q:'5. How many times does the inner `println` execute?\n```java\nfor (int i = 1; i <= 5; i += 2)\n    for (int j = 1; j <= i; j++)\n        System.out.println("*");\n``` \n(a) `6`\n(b) `9`\n(c) `15`\n(d) `5`',answer:"**Correct Answer: (b) `9`**\n\n**Explanation:** `i = 1` prints `1` time; `i = 3` prints `3` times; `i = 5` prints `5` times. `1 + 3 + 5 = 9`.",hint:"1 + 3 + 5.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
char ch = 'C';
System.out.print((char)(ch + 2) + " ");
System.out.print(ch + 2);
\`\`\``,answer:"**Output:** `E 69`\n\n**Explanation:** `'C'` is `67`. `67 + 2 = 69`. First print casts to `char` (`'E'`); second prints integer `69`.",hint:"First has (char) cast, second does not.",marks:2},{q:"2. Convert the `switch` block into an `if-else-if` ladder:\n```java\nswitch (tier) {\n    case 1: discount = 20; break;\n    case 2: case 3: discount = 10; break;\n    default: discount = 5;\n}\n```",answer:`\`\`\`java
if (tier == 1)
    discount = 20;
else if (tier == 2 || tier == 3)
    discount = 10;
else
    discount = 5;
\`\`\``,hint:"Group case 2 and 3 with ||.",marks:2},{q:`3. Trace the output:
\`\`\`java
int x = 1, sum = 0;
while (x <= 8) {
    sum += x;
    x *= 2;
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `15`\n\n**Dry Run:** `x` visits `1, 2, 4, 8`. `sum = 1 + 2 + 4 + 8 = 15`.",hint:"Powers of 2 up to 8.",marks:2},{q:'4. Find the output:\n```java\nint n = 23;\nString msg = (n % 2 == 0) ? ((n > 20) ? "BigEven" : "SmallEven") : ((n > 20) ? "BigOdd" : "SmallOdd");\nSystem.out.println(msg);\n```',answer:'**Output:** `BigOdd`\n\n**Explanation:** `23 % 2 == 0` is false (goes to odd side); `23 > 20` is true -> `"BigOdd"`.',hint:"Check parity first, then > 20.",marks:2},{q:"5. State two differences between `for` and `while` loops (when to prefer each).",answer:"**1. `for` loop:** Preferred when the exact number of iterations is **known beforehand** (keeps initialization, condition, and update together).\n**2. `while` loop:** Preferred when the loop stops based on a **dynamic condition** (sentinel input, digit extraction until `n == 0`) whose iteration count isn't fixed upfront.",hint:"Fixed count vs condition/sentinel driven.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and check whether it is a **Niven (Harshad) Number** (a number divisible by the sum of its digits, e.g., `18` -> `1 + 8 = 9`, `18 % 9 == 0`).",answer:`\`\`\`java
import java.util.Scanner;

public class NivenNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, digitSum = 0;
        while (temp > 0) {
            digitSum += temp % 10;
            temp /= 10;
        }

        if (n > 0 && digitSum > 0 && n % digitSum == 0)
            System.out.println(n + " is a Niven (Harshad) Number.");
        else
            System.out.println(n + " is NOT a Niven Number.");
        sc.close();
    }
}
\`\`\``,hint:"Compute digitSum first, then test n % digitSum == 0.",marks:5},{q:"Write a Java program using a `for` loop to input `n` and display the sum of the series:\n`S = 1/2 + 2/3 + 3/4 + ... + n/(n + 1)`.",answer:`\`\`\`java
import java.util.Scanner;

public class FractionSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter value of n: ");
        int n = sc.nextInt();

        double sum = 0.0;
        for (int i = 1; i <= n; i++) {
            sum += (double) i / (i + 1);
        }

        System.out.println("Sum = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Cast i to (double) before dividing by (i + 1).",marks:5}]}],os={paperId:On,title:Bn,duration:Rn,totalMarks:Fn,prerequisites:Ln,instructions:zn,sections:Un},Xn="ICSE-IX-UTL-15",Hn="ICSE Class IX Test Paper 15 — Overflow Wrap-Around, Insurance Premium, Shape Switch & HCF/LCM Loops",Vn="45 Minutes",Gn=25,Yn="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Zn=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],_n=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is printed by `byte b = (byte) 128; System.out.println(b);`?\n(a) `128`\n(b) `0`\n(c) `-128`\n(d) `-127`",answer:"**Correct Answer: (c) `-128`**\n\n**Explanation:** Explicit casting wraps `128` (`127 + 1`) around 8-bit 2's complement minimum `-128`.",hint:"127 + 1 wraps to minimum byte value.",marks:1},{q:"2. Which data type occupies the smallest memory size in Java?\n(a) `boolean` / `byte` (`byte` = 1 byte)\n(b) `char`\n(c) `short`\n(d) `float`",answer:"**Correct Answer: (a) `byte` (`1 byte`)**\n\n**Explanation:** `byte` uses 8 bits (1 byte); `char` and `short` take 2 bytes; `float` takes 4 bytes.",hint:"8-bit type.",marks:1},{q:"3. Which keyword skips only ONE cycle of a loop?\n(a) `break`\n(b) `continue`\n(c) `return`\n(d) `default`",answer:"**Correct Answer: (b) `continue`**\n\n**Explanation:** `continue` skips the rest of the current iteration and continues the loop.",hint:"Continues with next pass.",marks:1},{q:"4. What is the result of `15 / 4.0`?\n(a) `3`\n(b) `3.0`\n(c) `3.75`\n(d) `4.0`",answer:"**Correct Answer: (c) `3.75`**\n\n**Explanation:** Because `4.0` is `double`, `15` promotes to `15.0`, yielding `3.75`.",hint:"Mixed int / double gives double.",marks:1},{q:"5. If a `while (true)` loop has no `break` inside it, how many times will it run?\n(a) `0`\n(b) `1`\n(c) `65535`\n(d) Infinitely (until stopped)",answer:"**Correct Answer: (d) Infinitely (until stopped)**\n\n**Explanation:** Constant `true` never becomes `false`.",hint:"Loop condition never turns false.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Evaluate step by step (`int a = 2, b = 5, c = 3;`):\n```java\nint r = a++ + ++b * c--;\n```",answer:"**Answer:** `r = 20` (with `a = 3, b = 6, c = 2`)\n\n**Dry Run:** `a++` yields `2` (`a=3`). `++b` yields `6` (`b=6`). `c--` yields `3` (`c=2`). Multiplication runs before addition: `6 * 3 = 18`, `2 + 18 = 20`.",hint:"2 + (6 * 3).",marks:2},{q:"2. Write a `do-while` loop to validate user input so it keeps prompting until the user enters a mark between `0` and `100` inclusive.",answer:'```java\nint marks;\ndo {\n    System.out.print("Enter marks (0-100): ");\n    marks = sc.nextInt();\n} while (marks < 0 || marks > 100);\n```',hint:"Repeat while input is outside [0, 100].",marks:2},{q:`3. Predict the output:
\`\`\`java
int x = 18, y = 24;
while (x != y) {
    if (x > y) x -= y;
    else y -= x;
}
System.out.println(x);
\`\`\``,answer:"**Output:** `6`\n\n**Dry Run:** Subtraction Euclidean algorithm for HCF/GCD: `(18,24) -> (18,6) -> (12,6) -> (6,6)`. Prints `6`.",hint:"HCF(18, 24).",marks:2},{q:'4. Find the syntax error in:\n```java\nswitch ("OK") {\n    case 1: System.out.println("Done"); break;\n}\n```',answer:'**Error:** Type mismatch (`int` case `1` cannot be matched against a `String` selector `"OK"`).\n**Fix:** Either use `case "OK":` or switch on an `int` expression.',hint:"Selector type must match case label types.",marks:2},{q:"5. State why `System.exit(0)` or `return` differs from `break` inside a menu-driven loop.",answer:"**Difference:** `break` exits **only** the innermost loop or `switch`, allowing code after it in `main()` to run. `return` exits the current method (`main`), and `System.exit(0)` immediately terminates the entire JVM.",hint:"Scope of exit: loop vs method vs JVM.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input two positive integers `a` and `b` and find BOTH their **HCF (GCD)** and **LCM** using a loop.",answer:`\`\`\`java
import java.util.Scanner;

public class HcfLcmLoop {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two positive integers: ");
        int a = sc.nextInt();
        int b = sc.nextInt();

        int x = a, y = b;
        while (y != 0) {
            int rem = x % y;
            x = y;
            y = rem;
        }
        int hcf = x;
        long lcm = ((long) a * b) / hcf;

        System.out.println("HCF = " + hcf);
        System.out.println("LCM = " + lcm);
        sc.close();
    }
}
\`\`\``,hint:"Compute HCF via remainder loop, then LCM = (a * b) / HCF.",marks:5},{q:"An insurance firm calculates yearly vehicle policy premium based on `type` (`1` = 2-Wheeler, `2` = Car) and engine `cc`:\n- For **2-Wheeler**: `cc <= 150` -> `Rs. 1200`; `cc > 150` -> `Rs. 2200`\n- For **Car**: `cc <= 1200` -> `Rs. 5500`; `cc > 1200` -> `Rs. 8500`\nWrite a Java program using `switch` + nested `if-else` to compute the premium.",answer:`\`\`\`java
import java.util.Scanner;

public class VehicleInsurance {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Two-Wheeler  2. Car");
        System.out.print("Enter vehicle type (1 or 2): ");
        int type = sc.nextInt();
        System.out.print("Enter engine CC: ");
        int cc = sc.nextInt();

        double premium = 0;
        switch (type) {
            case 1:
                premium = (cc <= 150) ? 1200 : 2200;
                System.out.println("Two-Wheeler Premium = Rs. " + premium);
                break;
            case 2:
                premium = (cc <= 1200) ? 5500 : 8500;
                System.out.println("Car Premium = Rs. " + premium);
                break;
            default:
                System.out.println("Invalid vehicle type.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Combine outer switch(type) with inner if/ternary on cc.",marks:5}]}],ls={paperId:Xn,title:Hn,duration:Vn,totalMarks:Gn,prerequisites:Yn,instructions:Zn,sections:_n},Kn="ICSE-IX-UTL-16",ne="ICSE Class IX Test Paper 16 — Semicolon Traps, Nested if Grading & Special (Krishnamurthy) Number",ee="45 Minutes",te=25,ie="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",se=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],ae=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:'1. What is printed by:\n```java\nint x = 5;\nif (x > 10);\n    System.out.println("Yes");\n``` \n(a) Nothing prints\n(b) `Yes`\n(c) Syntax error\n(d) `false`',answer:'**Correct Answer: (b) `Yes`**\n\n**Explanation:** The semicolon `;` immediately after `if (x > 10)` terminates an empty `if` body. Therefore `System.out.println("Yes");` executes unconditionally!',hint:"Notice the semicolon right after if(x > 10)!",marks:1},{q:"2. Which data type takes `8 bytes` and stores integer numbers?\n(a) `int`\n(b) `double`\n(c) `long`\n(d) `float`",answer:"**Correct Answer: (c) `long`**\n\n**Explanation:** `long` is a 64-bit (`8`-byte) integer type.",hint:"8-byte integer type.",marks:1},{q:"3. What is the result of `!(5 > 3 || 2 > 10)`?\n(a) `true`\n(b) `false`\n(c) `0`\n(d) Compile error",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** `5 > 3 || 2 > 10` is `true`; `!true` evaluates to `false`.",hint:"Negation of true.",marks:1},{q:"4. What is printed by `System.out.println(100 / 25 * 2);`?\n(a) `2`\n(b) `8`\n(c) `50`\n(d) `4`",answer:"**Correct Answer: (b) `8`**\n\n**Explanation:** `/` and `*` share precedence and evaluate left-to-right: `(100 / 25) * 2 = 4 * 2 = 8`.",hint:"Left-to-right associativity.",marks:1},{q:"5. How many times does `continue;` inside a `for` loop skip the loop update (`i++`)?\n(a) Always skips `i++`\n(b) Never skips `i++`\n(c) Skips `i++` on even numbers\n(d) Causes infinite loop always",answer:"**Correct Answer: (b) Never skips `i++`**\n\n**Explanation:** In a `for` loop, `continue` jumps straight to the **update expression (`i++`)** before re-testing the condition.",hint:"for loops run update before next condition test.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int a = 1, b = 1;
for (int i = 1; i <= 4; i++) {
    if (i == 3) continue;
    a += i;
    b *= i;
}
System.out.println(a + " " + b);
\`\`\``,answer:"**Output:** `8 8`\n\n**Dry Run:**\n- `i=1`: `a = 1 + 1 = 2`, `b = 1 * 1 = 1`\n- `i=2`: `a = 2 + 2 = 4`, `b = 1 * 2 = 2`\n- `i=3`: skipped (`continue`)\n- `i=4`: `a = 4 + 4 = 8`, `b = 2 * 4 = 8`.\nFinal output: `8 8`.",hint:"Check i=1, 2, 4 starting from a=1, b=1.",marks:2},{q:"2. Write a ternary expression to find the smallest of three integers `a`, `b`, and `c` into `int min`.",answer:"```java\nint min = (a < b) ? ((a < c) ? a : c) : ((b < c) ? b : c);\n```",hint:"Nested ternary comparing a<b, then comparing winner against c.",marks:2},{q:`3. Trace the \`while\` loop carefully:
\`\`\`java
int i = 1;
while (i <= 10) {
    if (i % 4 == 0) {
        i++;
        continue;
    }
    System.out.print(i + " ");
    i += 2;
}
\`\`\``,answer:"**Output:** `1 3 5 7 9 `\n\n**Explanation:** Since `i` starts at `1` and increments by `2`, `i` only takes odd values `1, 3, 5, 7, 9`, so `i % 4 == 0` never triggers!",hint:"Odd integers are never divisible by 4.",marks:2},{q:"4. Find the output:\n```java\ndouble x = 25;\nint y = (int) Math.sqrt(x) + 1;\nSystem.out.println(y * y);\n```",answer:"**Output:** `36`\n\n**Explanation:** `Math.sqrt(25)` is `5.0`, `(int)` gives `5`, `y = 5 + 1 = 6`, `6 * 6 = 36`.",hint:"y = 6.",marks:2},{q:"5. Write the difference between `entry-controlled` and `exit-controlled` loops with one Java keyword each.",answer:"**1. Entry-Controlled (`for`, `while`):** Tests the condition *before* entering the body. If initially false, runs `0` times.\n**2. Exit-Controlled (`do-while`):** Executes the body *at least once*, then tests the condition at the bottom.",hint:"0+ executions vs 1+ executions.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and check whether it is a **Special (Krishnamurthy / Strong) Number** (sum of factorials of its digits equals `n`, e.g., `145 = 1! + 4! + 5! = 1 + 24 + 120 = 145`).",answer:`\`\`\`java
import java.util.Scanner;

public class SpecialNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sumFact = 0;
        while (temp > 0) {
            int d = temp % 10;
            int fact = 1;
            for (int i = 1; i <= d; i++) {
                fact *= i;
            }
            sumFact += fact;
            temp /= 10;
        }

        if (n > 0 && sumFact == n)
            System.out.println(n + " is a Special (Krishnamurthy) Number.");
        else
            System.out.println(n + " is NOT a Special Number.");
        sc.close();
    }
}
\`\`\``,hint:"Extract each digit d and compute d! with an inner for loop.",marks:5},{q:"Write a menu-driven Java program using `switch` to display:\n- Choice `1`: All even numbers from `2` to `50` and their sum\n- Choice `2`: Multiplication table of a user-entered integer `n` (`n × 1` to `n × 10`)",answer:`\`\`\`java
import java.util.Scanner;

public class LoopSwitchMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Even numbers (2..50) & sum");
        System.out.println("2. Multiplication table of N");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                int sum = 0;
                for (int i = 2; i <= 50; i += 2) {
                    System.out.print(i + " ");
                    sum += i;
                }
                System.out.println("\\nSum = " + sum);
                break;
            case 2:
                System.out.print("Enter integer N: ");
                int n = sc.nextInt();
                for (int i = 1; i <= 10; i++) {
                    System.out.println(n + " x " + i + " = " + (n * i));
                }
                break;
            default:
                System.out.println("Invalid Choice");
        }
        sc.close();
    }
}
\`\`\``,hint:"Place dedicated for loop logic inside case 1 and case 2.",marks:5}]}],cs={paperId:Kn,title:ne,duration:ee,totalMarks:te,prerequisites:ie,instructions:se,sections:ae},re="ICSE-IX-UTL-17",oe="ICSE Class IX Test Paper 17 — Switch Constraints, Weight Slabs, Ternary Nesting & Duck Number Check",le="45 Minutes",ce=25,ue="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",pe=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],me=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the maximum positive value an `int` can store in Java (approx)?\n(a) `32,767`\n(b) `2^31 - 1` (~2.14 billion)\n(c) `2^16`\n(d) `127`",answer:"**Correct Answer: (b) `2^31 - 1` (~2.14 billion)**\n\n**Explanation:** A 32-bit signed `int` ranges from `-2,147,483,648` to `2,147,483,647`.",hint:"31 value bits + 1 sign bit.",marks:1},{q:"2. Which escape sequence produces a single quote `'` literal?\n(a) `\\\"`\n(b) `\\'`\n(c) `//'`\n(d) `\\s`",answer:"**Correct Answer: (b) `\\'`**\n\n**Explanation:** Used inside `char q = '\\'';` or Strings.",hint:"Backslash before single quote.",marks:1},{q:'3. In `if (a > b) System.out.println("A"); System.out.println("B");`, which line runs when `a <= b`?\n(a) Both A and B\n(b) Only A\n(c) Only B\n(d) Neither',answer:'**Correct Answer: (c) Only B**\n\n**Explanation:** Without `{ }`, `if` controls ONLY the very next statement (`println("A")`), so `println("B")` always executes.',hint:"Missing braces!",marks:1},{q:"4. What is the output of `System.out.println(true && !false);`?\n(a) `true`\n(b) `false`\n(c) `0`\n(d) Compile error",answer:"**Correct Answer: (a) `true`**\n\n**Explanation:** `!false` is `true`, and `true && true` is `true`.",hint:"!false becomes true.",marks:1},{q:"5. Which loop statement executes an update expression automatically at the end of every pass?\n(a) `while`\n(b) `do-while`\n(c) `for`\n(d) `if`",answer:"**Correct Answer: (c) `for`**\n\n**Explanation:** The `for (init; cond; update)` header executes `update` automatically after each iteration.",hint:"Three-part header loop.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 2;
switch (x) {
    case 1: x += 3;
    case 2: x += 5;
    case 3: x += 2; break;
    default: x += 10;
}
System.out.println(x);
\`\`\``,answer:"**Output:** `9`\n\n**Dry Run:** Matches `case 2`: `x = 2 + 5 = 7`. Falls through to `case 3` (no break in `case 2`): `x = 7 + 2 = 9`, then hits `break`.",hint:"Case 2 falls through into Case 3.",marks:2},{q:'2. Rewrite this `do-while` loop using `while` without changing its output:\n```java\nint i = 5;\ndo {\n    System.out.print(i + " ");\n    i += 5;\n} while (i <= 20);\n```',answer:'```java\nint i = 5;\nwhile (i <= 20) {\n    System.out.print(i + " ");\n    i += 5;\n}\n```',hint:"Both print 5 10 15 20.",marks:2},{q:"3. Evaluate `ans` when `a = 5, b = 3`:\n```java\nint ans = a % b + b % a;\n```",answer:"**Answer:** `ans = 5`\n\n**Explanation:** `5 % 3 = 2`. `3 % 5 = 3` (since `3 < 5`, remainder is `3`). Total: `2 + 3 = 5`.",hint:"When dividend < divisor (both positive), dividend % divisor = dividend.",marks:2},{q:`4. Find the output of:
\`\`\`java
int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i == 2 || i == 4) continue;
    s += i * i;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `35`\n\n**Explanation:** Adds squares of `1, 3, 5`: `1² + 3² + 5² = 1 + 9 + 25 = 35`.",hint:"1 + 9 + 25.",marks:2},{q:"5. State whether `switch (finalVar)` works if `final int k = 10;` is used as `case k:` and explain why.",answer:"**Yes, it works!** Because `k` is declared `final` and initialized with a compile-time constant (`10`), the Java compiler treats `k` as a compile-time constant expression allowed in `case k:`.",hint:"final primitives initialized with literals are compile-time constants.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input an integer and check whether it is a **Duck Number** (contains at least one `0` digit anywhere in it, e.g., `4023` or `105` — note trailing/middle `0`s count, and treat `0` itself or negative inputs appropriately).",answer:`\`\`\`java
import java.util.Scanner;

public class DuckNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n;
        boolean hasZero = false;
        while (temp > 0) {
            if (temp % 10 == 0) {
                hasZero = true;
                break;
            }
            temp /= 10;
        }

        if (n > 0 && hasZero)
            System.out.println(n + " is a Duck Number.");
        else
            System.out.println(n + " is NOT a Duck Number.");
        sc.close();
    }
}
\`\`\``,hint:"Extract digits via % 10 and check for digit == 0.",marks:5},{q:"A digital parcel locker prices packages by volume `V` (in cubic cm) and priority flag (`'E'` Express, `'S'` Standard) using `switch` + `if-else`:\n- Standard (`'S'`): `V <= 1000` -> `Rs. 60`, else `Rs. 120`\n- Express (`'E'`): `V <= 1000` -> `Rs. 140`, else `Rs. 250`\nWrite a Java program to accept `V` and code `ch`, then display the total fee.",answer:`\`\`\`java
import java.util.Scanner;

public class ParcelLockerFee {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter volume (cubic cm): ");
        int v = sc.nextInt();
        System.out.print("Enter type (S for Standard, E for Express): ");
        char ch = Character.toUpperCase(sc.next().charAt(0));

        double fee;
        switch (ch) {
            case 'S':
                fee = (v <= 1000) ? 60.0 : 120.0;
                System.out.println("Standard Delivery Fee = Rs. " + fee);
                break;
            case 'E':
                fee = (v <= 1000) ? 140.0 : 250.0;
                System.out.println("Express Delivery Fee = Rs. " + fee);
                break;
            default:
                System.out.println("Invalid delivery code.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Normalize char with Character.toUpperCase() or support both cases.",marks:5}]}],us={paperId:re,title:oe,duration:le,totalMarks:ce,prerequisites:ue,instructions:pe,sections:me},de="ICSE-IX-UTL-18",he="ICSE Class IX Test Paper 18 — Postfix Assignment Nuances, Movie Ticket Slabs & Pronic Number",be="45 Minutes",fe=25,ye="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",ge=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],we=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the output of `int x = 5; x = x++; System.out.println(x);`?\n(a) `6`\n(b) `5`\n(c) `7`\n(d) Compile error",answer:"**Correct Answer: (b) `5`**\n\n**Explanation:** `x++` saves old value `5`, increments `x` to `6`, and then assignment `x = ...` overwrites `x` back with `5`!",hint:"Classic Java postfix self-assignment trap.",marks:1},{q:"2. Which type can store `3.141592653589793` without losing 15 digits of precision?\n(a) `float`\n(b) `int`\n(c) `double`\n(d) `long`",answer:"**Correct Answer: (c) `double`**\n\n**Explanation:** `double` provides ~15 decimal digits of precision (`float` provides ~7).",hint:"64-bit floating point.",marks:1},{q:"3. Which keyword jumps back to the condition check of a `while` loop?\n(a) `break`\n(b) `continue`\n(c) `switch`\n(d) `goto`",answer:"**Correct Answer: (b) `continue`**\n\n**Explanation:** `continue` immediately jumps to the `while` condition check (or `for` update).",hint:"Also watch for infinite loops if update was placed after continue!",marks:1},{q:"4. What is the output of `System.out.println('A' == 65);`?\n(a) `false`\n(b) `true`\n(c) `65`\n(d) Compile error",answer:"**Correct Answer: (b) `true`**\n\n**Explanation:** Java promotes `char 'A'` to `int` (`65`), and `65 == 65` evaluates to `true`.",hint:"Char widens to ASCII int during comparison.",marks:1},{q:"5. What will `for (int i = 5; i >= 1; i--) System.out.print(i);` print?\n(a) `12345`\n(b) `5432`\n(c) `54321`\n(d) `543210`",answer:"**Correct Answer: (c) `54321`**\n\n**Explanation:** Counts backwards from `5` down to `1` inclusive.",hint:"Condition is i >= 1.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int a = 10;
if (a > 5)
    if (a < 8)
        System.out.print("X");
    else
        System.out.print("Y");
else
    System.out.print("Z");
\`\`\``,answer:'**Output:** `Y`\n\n**Explanation:** `10 > 5` is `true`, enters outer `if`. Inner `10 < 8` is `false`, so inner `else` prints `"Y"`.',hint:"Both if statements have matching else clauses.",marks:2},{q:"2. Rewrite the `for` loop as a `do-while` loop:\n```java\nfor (int k = 10; k <= 30; k += 10) {\n    System.out.println(k);\n}\n```",answer:"```java\nint k = 10;\ndo {\n    System.out.println(k);\n    k += 10;\n} while (k <= 30);\n```",hint:"10 <= 30 holds on start, so do-while matches.",marks:2},{q:`3. Find the output of:
\`\`\`java
int sum = 0;
for (int i = 1; i <= 4; i++) {
    sum += (i * (i + 1));
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `40`\n\n**Dry Run:** `1*2 + 2*3 + 3*4 + 4*5 = 2 + 6 + 12 + 20 = 40`.",hint:"2 + 6 + 12 + 20.",marks:2},{q:`4. Correct the two errors in this snippet:
\`\`\`java
int grade = 2;
switch (grade) {
    case 1: System.out.println("Gold"); break
    case 2: System.out.println("Silver"); break;
    default System.out.println("Bronze");
}
\`\`\``,answer:"**Errors & Fixes:**\n1. Missing semicolon after `break` in `case 1` -> `break;`.\n2. Missing colon after `default` -> `default:`.",hint:"Check punctuation on break and default.",marks:2},{q:"5. Define **type coercion** and contrast it briefly with explicit type casting.",answer:"**Type Coercion (Implicit Promotion):** Automatic conversion by Java during mixed-mode arithmetic or assignment from narrower to wider type (e.g., `int + double -> double`).\n**Explicit Casting:** Manual `(targetType)` syntax written by the programmer to convert incompatible or narrower types (e.g., `(int) 4.9`).",hint:"Automatic promotion vs programmer-specified (type).",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to check whether a given integer `n` is a **Pronic Number** (product of two consecutive integers: `n = k * (k + 1)`, e.g., `6 = 2 * 3`, `12 = 3 * 4`, `42 = 6 * 7`).",answer:`\`\`\`java
import java.util.Scanner;

public class PronicNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer: ");
        int n = sc.nextInt();

        boolean isPronic = false;
        for (int k = 0; k * (k + 1) <= n; k++) {
            if (k * (k + 1) == n) {
                isPronic = true;
                System.out.println(n + " = " + k + " * " + (k + 1) + " (Pronic Number)");
                break;
            }
        }

        if (!isPronic)
            System.out.println(n + " is NOT a Pronic Number.");
        sc.close();
    }
}
\`\`\``,hint:"Loop k from 0 upward until k*(k+1) > n.",marks:5},{q:"A multiplex sells movie tickets at base price `Rs. 250` per ticket (`qty` tickets). Discounts apply on total bill before tax:\n- `1–2` tickets: `0%` discount\n- `3–5` tickets: `10%` discount\n- `6` or more tickets: `20%` discount\nThen add `18% GST` on the discounted amount. Write a Java program to input `qty` and display ticket total, discount, GST, and final amount.",answer:`\`\`\`java
import java.util.Scanner;

public class MovieTickets {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of tickets: ");
        int qty = sc.nextInt();

        if (qty <= 0) {
            System.out.println("Invalid ticket quantity.");
            sc.close();
            return;
        }

        double baseTotal = qty * 250.0;
        double discRate = (qty >= 6) ? 0.20 : (qty >= 3) ? 0.10 : 0.0;
        double discount = baseTotal * discRate;
        double afterDisc = baseTotal - discount;
        double gst = afterDisc * 0.18;
        double net = afterDisc + gst;

        System.out.println("Base Amount = Rs. " + baseTotal);
        System.out.println("Discount = Rs. " + discount);
        System.out.println("GST (18%) = Rs. " + gst);
        System.out.println("Final Payable = Rs. " + net);
        sc.close();
    }
}
\`\`\``,hint:"Compute GST on the discounted price, not base price.",marks:5}]}],ps={paperId:de,title:he,duration:be,totalMarks:fe,prerequisites:ye,instructions:ge,sections:we},Se="ICSE-IX-UTL-19",ve="ICSE Class IX Test Paper 19 — Modulo Rules, Railway Fare Slabs & Twin Prime Verification",ke="45 Minutes",xe=25,qe="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Ce=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Ie=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the output of `System.out.println(-17 % 5);`?\n(a) `3`\n(b) `-3`\n(c) `-2`\n(d) `2`",answer:"**Correct Answer: (c) `-2`**\n\n**Explanation:** `17 % 5 = 2`; Java preserves the dividend's sign (`-`), giving `-2`.",hint:"Dividend is negative (-17).",marks:1},{q:"2. Which primitive type cannot hold decimal values?\n(a) `float`\n(b) `double`\n(c) `long`\n(d) None of these",answer:"**Correct Answer: (c) `long`**\n\n**Explanation:** `long` stores whole integers (`64`-bit); only `float` and `double` store fractional values.",hint:"long is an integer type.",marks:1},{q:'3. Which statement is valid in Java?\n(a) `int x = true;`\n(b) `boolean ok = (5 == 5);`\n(c) `char c = "A";`\n(d) `float f = 1.2;`',answer:"**Correct Answer: (b) `boolean ok = (5 == 5);`**\n\n**Explanation:** `(5 == 5)` evaluates to `true`, which assigns cleanly to `boolean ok`.",hint:"Relational operators produce booleans.",marks:1},{q:"4. If `switch` has NO `default` case and no `case` matches, what happens?\n(a) Compile error\n(b) Runtime exception\n(c) Skips the entire switch block silently\n(d) Executes the first case",answer:"**Correct Answer: (c) Skips the entire switch block silently**\n\n**Explanation:** `default` is optional in `switch`.",hint:"default is optional.",marks:1},{q:`5. How many numbers are printed by \`for (int i = 2; i < 10; i += 2) System.out.print(i);\`?
(a) 3
(b) 4
(c) 5
(d) 8`,answer:"**Correct Answer: (b) 4**\n\n**Explanation:** Prints `2, 4, 6, 8` (`4` numbers; stops before `10`).",hint:"Strict < 10.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Evaluate `x` step by step (`int a = 3, b = 4;`):\n```java\nint x = ++a + b++ * --a;\nSystem.out.println(x);\n```",answer:"**Output:** `16` (final `a = 3, b = 5`)\n\n**Dry Run:** `++a` makes `a=4` (`4`); `b++` uses `4` (`b=5`); `--a` makes `a=3` (`3`). Multiplication first: `4 * 3 = 12`, then `4 + 12 = 16`.",hint:"4 + (4 * 3).",marks:2},{q:"2. Write an `if-else` block that assigns `char grade` using `int marks`: `>=90` -> `'A'`, `>=75` -> `'B'`, `>=50` -> `'C'`, else `'F'`.",answer:"```java\nchar grade;\nif (marks >= 90) grade = 'A';\nelse if (marks >= 75) grade = 'B';\nelse if (marks >= 50) grade = 'C';\nelse grade = 'F';\n```",hint:"Descending threshold order prevents lower brackets from catching high scores.",marks:2},{q:`3. Predict the output:
\`\`\`java
int n = 1;
while (n <= 5) {
    System.out.print((n * n) + " ");
    n++;
}
\`\`\``,answer:"**Output:** `1 4 9 16 25 `\n\n**Explanation:** Prints squares of `1` through `5`.",hint:"Perfect squares from 1 to 5.",marks:2},{q:`4. Find the output and why:
\`\`\`java
char c = '1';
switch (c) {
    case 49: System.out.println("Matched 49"); break;
    default: System.out.println("Other");
}
\`\`\``,answer:"**Output:** `Matched 49`\n\n**Explanation:** ASCII value of `'1'` is `49`, so `case 49:` matches `char c = '1'`!",hint:"ASCII('1') is 49.",marks:2},{q:"5. Distinguish between `System.out.print()` and `System.out.println()`.",answer:"**1. `System.out.print()`:** Displays the output and keeps the cursor on the **same line**.\n**2. `System.out.println()`:** Displays the output and appends a **newline**, moving the cursor to the beginning of the next line.",hint:"Same line vs new line.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input two positive integers `p` and `q` and check whether they are **Twin Primes** (both `p` and `q` are prime AND `|p - q| == 2`, e.g., `(3, 5)`, `(11, 13)`, `(17, 19)`).",answer:`\`\`\`java
import java.util.Scanner;

public class TwinPrime {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two integers p and q: ");
        int p = sc.nextInt();
        int q = sc.nextInt();

        boolean primeP = p > 1, primeQ = q > 1;
        for (int i = 2; i * i <= p && primeP; i++) {
            if (p % i == 0) primeP = false;
        }
        for (int i = 2; i * i <= q && primeQ; i++) {
            if (q % i == 0) primeQ = false;
        }

        if (primeP && primeQ && Math.abs(p - q) == 2)
            System.out.println("(" + p + ", " + q + ") are Twin Primes.");
        else
            System.out.println("(" + p + ", " + q + ") are NOT Twin Primes.");
        sc.close();
    }
}
\`\`\``,hint:"Verify primality of both p and q AND Math.abs(p - q) == 2.",marks:5},{q:"A railway reservation counter prices distance `d` (in km) by travel class (`'A'` = AC, `'S'` = Sleeper):\n- **Sleeper (`'S'`)**: up to `200 km` -> `Rs. 1.50/km`; beyond `200 km` -> `Rs. 1.20/km` for extra km\n- **AC (`'A'`)**: up to `200 km` -> `Rs. 3.50/km`; beyond `200 km` -> `Rs. 3.00/km` for extra km\nWrite a Java program using `switch` and `if-else` to compute and display the ticket fare.",answer:`\`\`\`java
import java.util.Scanner;

public class RailwayFare {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter class (S = Sleeper, A = AC): ");
        char cls = Character.toUpperCase(sc.next().charAt(0));
        System.out.print("Enter distance (km): ");
        int d = sc.nextInt();

        double fare = 0;
        if (d <= 0) {
            System.out.println("Invalid distance.");
            sc.close();
            return;
        }

        switch (cls) {
            case 'S':
                fare = (d <= 200) ? d * 1.5 : (200 * 1.5 + (d - 200) * 1.2);
                System.out.println("Sleeper Fare = Rs. " + fare);
                break;
            case 'A':
                fare = (d <= 200) ? d * 3.5 : (200 * 3.5 + (d - 200) * 3.0);
                System.out.println("AC Fare = Rs. " + fare);
                break;
            default:
                System.out.println("Invalid class code.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Switch on travel class, then apply 200 km tiered fare calculation.",marks:5}]}],ms={paperId:Se,title:ve,duration:ke,totalMarks:xe,prerequisites:qe,instructions:Ce,sections:Ie},Ae="ICSE-IX-UTL-20",Ee="ICSE Class IX Test Paper 20 — Entry vs Exit Loop Contrast, BMI Slabs & Composite/Fibonacci Mix",Pe="45 Minutes",je=25,Te="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",We=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Je=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the result of `(int) (Math.random() * 6) + 1`?\n(a) Always `6`\n(b) A random integer from `1` to `6`\n(c) A random double `0.0` to `6.0`\n(d) A random integer from `0` to `5`",answer:"**Correct Answer: (b) A random integer from `1` to `6`**\n\n**Explanation:** `Math.random()` returns `[0.0, 1.0)`. Multiplying by `6` gives `[0.0, 6.0)`, `(int)` yields `{0,1,2,3,4,5}`, and `+ 1` shifts to `{1,2,3,4,5,6}` (a fair die roll).",hint:"Common ICSE Math.random() die expression.",marks:1},{q:"2. Which literal is of type `char`?\n(a) `\"c\"`\n(b) `'c'`\n(c) `c`\n(d) `'abc'`",answer:"**Correct Answer: (b) `'c'`**\n\n**Explanation:** A single character inside single quotes (`'...`) denotes a `char`. Double quotes denote `String`.",hint:"Single quotes with exactly one character.",marks:1},{q:"3. Which operator combines two conditions so the result is true if AT LEAST ONE is true?\n(a) `&&`\n(b) `||`\n(c) `!=`\n(d) `==`",answer:"**Correct Answer: (b) `||`**\n\n**Explanation:** Logical OR `||` is true whenever either or both operands are `true`.",hint:"Logical OR.",marks:1},{q:'4. What is printed by `int n = 10; System.out.println(++n + " " + n++);`?\n(a) `10 11`\n(b) `11 11`\n(c) `11 12`\n(d) `12 12`',answer:"**Correct Answer: (b) `11 11`**\n\n**Explanation:** `++n` increments `n` to `11` and yields `11`. Then `n++` yields `11` and increments `n` afterwards to `12`.",hint:"Left-to-right operand evaluation.",marks:1},{q:"5. Which loop guarantees it will NOT run at all if its condition is false initially?\n(a) `while`\n(b) `do-while`\n(c) Both `while` and `do-while`\n(d) Neither",answer:"**Correct Answer: (a) `while`**\n\n**Explanation:** `while` (like `for`) checks the condition at entry before the first pass.",hint:"Entry-controlled.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 3;
switch (x * 2) {
    case 4: System.out.print("Four "); break;
    case 6: System.out.print("Six ");
    case 8: System.out.print("Eight "); break;
    default: System.out.print("Def");
}
\`\`\``,answer:'**Output:** `Six Eight `\n\n**Explanation:** `3 * 2 = 6` matches `case 6`, prints `"Six "`, lacks `break` so falls into `case 8` printing `"Eight "`, then stops.',hint:"6 matches case 6 and falls through to case 8.",marks:2},{q:"2. Rewrite using `for` loop:\n```java\nint s = 0, i = 2;\nwhile (i <= 10) {\n    s += i;\n    i += 2;\n}\n```",answer:"```java\nint s = 0;\nfor (int i = 2; i <= 10; i += 2) {\n    s += i;\n}\n```",hint:"Sums even integers 2+4+6+8+10 = 30.",marks:2},{q:'3. Trace the `do-while` loop output:\n```java\nint n = 81;\ndo {\n    System.out.print(n + " ");\n    n /= 3;\n} while (n >= 3);\n```',answer:"**Output:** `81 27 9 3 `\n\n**Dry Run:** Divides by 3 each pass: `81 -> 27 -> 9 -> 3 -> 1` (stops because `1 >= 3` is false).",hint:"Powers of 3 descending down to 3.",marks:2},{q:'4. Spot the bug in this leap year check and fix it:\n```java\nif (year % 4 == 0)\n    System.out.println("Leap Year");\nelse\n    System.out.println("Not Leap");\n```',answer:"**Bug:** Fails on century years not divisible by `400` (e.g., `1900`, `2100` are divisible by `4` but NOT leap years).\n**Fix:** `if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))`",hint:"1900 is not a leap year.",marks:2},{q:"5. Explain the purpose of `Math.abs(x)` and `Math.round(x)` with one example each.",answer:"**1. `Math.abs(x)`:** Returns the non-negative magnitude (absolute value) of `x` (e.g., `Math.abs(-12)` -> `12`).\n**2. `Math.round(x)`:** Rounds a floating-point value to the nearest integer (`long` for `double`, `int` for `float`), e.g., `Math.round(4.6)` -> `5`.",hint:"Magnitude vs nearest integer rounding.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:'Write a Java program to input weight `w` (kg) and height `h` (meters), calculate **BMI** = `w / (h * h)`, and classify category using `if-else-if`:\n- `BMI < 18.5`: `"Underweight"`\n- `18.5 <= BMI < 25.0`: `"Normal Weight"`\n- `25.0 <= BMI < 30.0`: `"Overweight"`\n- `BMI >= 30.0`: `"Obese"`',answer:`\`\`\`java
import java.util.Scanner;

public class BMICalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter weight (kg): ");
        double w = sc.nextDouble();
        System.out.print("Enter height (m): ");
        double h = sc.nextDouble();

        if (h <= 0 || w <= 0) {
            System.out.println("Invalid weight or height.");
        } else {
            double bmi = w / (h * h);
            System.out.println("BMI = " + bmi);
            if (bmi < 18.5)
                System.out.println("Category: Underweight");
            else if (bmi < 25.0)
                System.out.println("Category: Normal Weight");
            else if (bmi < 30.0)
                System.out.println("Category: Overweight");
            else
                System.out.println("Category: Obese");
        }
        sc.close();
    }
}
\`\`\``,hint:"Compute double bmi = w / (h * h) then branch ascending/descending.",marks:5},{q:"Write a Java program to input an integer `n` (`n > 0`) and print all **Prime numbers from `1` up to `n`**, along with the **total count** of prime numbers found.",answer:`\`\`\`java
import java.util.Scanner;

public class PrimesUpToN {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter upper limit N: ");
        int n = sc.nextInt();

        int count = 0;
        System.out.print("Primes up to " + n + ": ");
        for (int num = 2; num <= n; num++) {
            boolean isPrime = true;
            for (int d = 2; d * d <= num; d++) {
                if (num % d == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                System.out.print(num + " ");
                count++;
            }
        }
        System.out.println("\\nTotal Primes = " + count);
        sc.close();
    }
}
\`\`\``,hint:"Outer loop tests num = 2..n; inner loop checks divisors 2..sqrt(num).",marks:5}]}],ds={paperId:Ae,title:Ee,duration:Pe,totalMarks:je,prerequisites:Te,instructions:We,sections:Je},$e="ICSE-IX-UTL-03",Me="ICSE Class IX Test Paper 3 — Operators Precedence, Ternary vs if, Menu switch & while Loops",Ne="45 Minutes",Qe=25,De="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Oe=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Be=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of the following is NOT a valid Java identifier?\n(a) `_totalMarks`\n(b) `$amount`\n(c) `2ndValue`\n(d) `value_2`",answer:"**Correct Answer: (c) `2ndValue`**\n\n**Explanation:** Java identifiers cannot begin with a digit (`0-9`). Only letters, `_`, and `$` are valid starting characters.",hint:"Identifiers cannot start with a number.",marks:1},{q:'2. What will `System.out.println(10 + 20 + "Java" + 10 + 20);` print?\n(a) `30Java30`\n(b) `30Java1020`\n(c) `1020Java1020`\n(d) `1020Java30`',answer:'**Correct Answer: (b) `30Java1020`**\n\n**Explanation:** `+` evaluates left-to-right. `10 + 20` adds numerically (`30`), `"30" + "Java"` concatenates (`"30Java"`), and subsequent `+ 10` and `+ 20` perform string concatenation.',hint:"Addition happens before the string, concatenation after it.",marks:1},{q:"3. Which statement in Java can replace a simple `if-else` returning a value?\n(a) switch statement\n(b) ternary operator `? :`\n(c) break statement\n(d) continue statement",answer:"**Correct Answer: (b) ternary operator `? :`**\n\n**Explanation:** `(condition) ? expr1 : expr2` returns a value directly based on a boolean condition.",hint:"It takes three operands.",marks:1},{q:"4. What happens if `break` is omitted in a `switch` case?\n(a) Compile-time error\n(b) Program crashes\n(c) Execution falls through into subsequent cases\n(d) Switch exits automatically",answer:"**Correct Answer: (c) Execution falls through into subsequent cases**\n\n**Explanation:** Without `break`, once a case matches, execution continues straight into the statements of the next cases until a `break` or end of `switch` is reached.",hint:"Known as fall-through.",marks:1},{q:`5. What is the output of \`int x = 1; while (x > 5) { x++; } System.out.println(x);\`?
(a) 0
(b) 1
(c) 5
(d) 6`,answer:"**Correct Answer: (b) 1**\n\n**Explanation:** Since `1 > 5` is false initially, the `while` loop executes zero times, leaving `x` unchanged at `1`.",hint:"while is entry-controlled.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Evaluate `res` step by step:\n```java\nint a = 8, b = 3;\nint res = a / b * b + a % b;\nSystem.out.println(res);\n```",answer:"**Output:** `8`\n\n**Explanation:**\n- `8 / 3 = 2` (integer division)\n- `2 * 3 = 6`\n- `8 % 3 = 2`\n- `res = 6 + 2 = 8`. (Satisfies Euclid's division identity: `quotient * divisor + remainder = dividend`).",hint:"/, *, and % have higher precedence than +.",marks:2},{q:"2. Rewrite using an `if-else` statement:\n```java\ndouble discount = (bill >= 5000) ? bill * 0.15 : bill * 0.05;\n```",answer:"**`if-else` Equivalent:**\n```java\ndouble discount;\nif (bill >= 5000) {\n    discount = bill * 0.15;\n} else {\n    discount = bill * 0.05;\n}\n```",hint:"Declare discount before the if-else block.",marks:2},{q:`3. Trace the output of the loop:
\`\`\`java
int n = 456, s = 0;
while (n > 0) {
    s = s * 10 + (n % 10);
    n /= 10;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `654`\n\n**Dry Run:**\n- Pass 1: `s = 0*10 + 6 = 6`, `n = 45`\n- Pass 2: `s = 6*10 + 5 = 65`, `n = 4`\n- Pass 3: `s = 65*10 + 4 = 654`, `n = 0`. Stops.",hint:"Reverses the digits of n.",marks:2},{q:'4. Find the error in the loop and correct it:\n```java\nfor (int i = 1; i <= 5; i++);\n{\n    System.out.println("Hello");\n}\n```',answer:'**Error:** Logical error — trailing semicolon `;` immediately after `for (...)` creates an empty loop body running 5 times, so `"Hello"` prints only **once** instead of 5 times.\n\n**Fix:** Remove the semicolon after `i++)`.',hint:"Check the punctuation at the end of the for header.",marks:2},{q:"5. Differentiate between `/` and `%` operators in Java with an example using negative or positive integers.",answer:"**1. `/` (Division):** Gives the quotient (`17 / 5 = 3`). If operands are doubles, gives fractional quotient (`17.0 / 5 = 3.4`).\n**2. `%` (Modulus):** Gives the remainder (`17 % 5 = 2`, `-17 % 5 = -2`). Sign matches the dividend.",hint:"Quotient vs Remainder.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:`Write a **menu-driven** Java program using \`switch\` to accept two numbers and perform:
1. Addition
2. Subtraction
3. Multiplication
4. Integer Remainder (handle divisor = 0 safely)
Display \`"Invalid Choice"\` for any other option.`,answer:`\`\`\`java
import java.util.Scanner;

public class MenuCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Add  2. Subtract  3. Multiply  4. Remainder");
        System.out.print("Enter your choice (1-4): ");
        int ch = sc.nextInt();

        System.out.print("Enter two integers: ");
        int a = sc.nextInt();
        int b = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.println("Sum = " + (a + b));
                break;
            case 2:
                System.out.println("Difference = " + (a - b));
                break;
            case 3:
                System.out.println("Product = " + (a * b));
                break;
            case 4:
                if (b != 0)
                    System.out.println("Remainder = " + (a % b));
                else
                    System.out.println("Error: Division by zero not allowed.");
                break;
            default:
                System.out.println("Invalid Choice");
        }
        sc.close();
    }
}
\`\`\``,hint:"Read choice and two ints, then switch(ch) with break on each case.",marks:5},{q:"Write a Java program to input a positive integer and check whether it is a **Palindrome number** (reads the same forwards and backwards, e.g., `1221`, `353`).",answer:`\`\`\`java
import java.util.Scanner;

public class PalindromeNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int num = sc.nextInt();

        int temp = num;
        int rev = 0;

        while (temp > 0) {
            int d = temp % 10;
            rev = rev * 10 + d;
            temp /= 10;
        }

        if (rev == num)
            System.out.println(num + " is a Palindrome number.");
        else
            System.out.println(num + " is NOT a Palindrome number.");
        sc.close();
    }
}
\`\`\``,hint:"Preserve original num in temp before reversing digits.",marks:5}]}],hs={paperId:$e,title:Me,duration:Ne,totalMarks:Qe,prerequisites:De,instructions:Oe,sections:Be},Re="ICSE-IX-UTL-21",Fe="ICSE Class IX Test Paper 21 — Pre-Term Revision I: Data Types, Menu Geometry & Alternating Series",Le="45 Minutes",ze=25,Ue="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Xe=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],He=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which conversion may result in loss of precision?\n(a) `byte` to `int`\n(b) `int` to `double`\n(c) `double` to `int`\n(d) `short` to `long`",answer:"**Correct Answer: (c) `double` to `int`**\n\n**Explanation:** Narrowing from `double` to `int` drops the fractional part and may overflow if outside `int` range.",hint:"Floating-point -> integer truncates decimals.",marks:1},{q:"2. What is the result of `System.out.println(9 / 2 * 2.0);`?\n(a) `9.0`\n(b) `8.0`\n(c) `8`\n(d) `4.5`",answer:"**Correct Answer: (b) `8.0`**\n\n**Explanation:** Left-to-right: `9 / 2 = 4` (both `int`), then `4 * 2.0 = 8.0`.",hint:"9 / 2 evaluates as integer division first.",marks:1},{q:"3. Which statement allows multi-way branching ONLY on equality against discrete constants?\n(a) `else-if` ladder\n(b) `switch`\n(c) `while`\n(d) Nested `if`",answer:"**Correct Answer: (b) `switch`**\n\n**Explanation:** `switch` tests exact equality with compile-time constants (`int`, `char`, `byte`, `short`, `String`).",hint:"Discrete case constants.",marks:1},{q:'4. What will `int a = 3, b = 3; if (a++ == 3 && ++b == 4) System.out.print("OK");` do?\n(a) Prints `OK`\n(b) Prints nothing\n(c) Compile error\n(d) Infinite loop',answer:"**Correct Answer: (a) Prints `OK`**\n\n**Explanation:** `a++ == 3` tests `3 == 3` (`true`), then `a=4`; `++b == 4` increments `b` to `4` and tests `4 == 4` (`true`).",hint:"Both comparisons succeed.",marks:1},{q:"5. How many times does `for (int i = 1; i <= 1; i++)` execute?\n(a) `0`\n(b) `1`\n(c) `2`\n(d) Infinite",answer:"**Correct Answer: (b) `1`**\n\n**Explanation:** `1 <= 1` is `true`; after one pass `i` becomes `2` and `2 <= 1` is `false`.",hint:"Single pass at i = 1.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint x = 12, y = 5;\nSystem.out.println((x % y) + " " + (y % x));\n```',answer:"**Output:** `2 5`\n\n**Explanation:** `12 % 5 = 2` and `5 % 12 = 5`.",hint:"5 divided by 12 leaves remainder 5.",marks:2},{q:`2. Convert the \`switch\` block into an \`else-if\` ladder:
\`\`\`java
switch (code) {
    case 'R': msg = "Stop"; break;
    case 'Y': msg = "Ready"; break;
    case 'G': msg = "Go"; break;
    default:  msg = "Signal Fault";
}
\`\`\``,answer:`\`\`\`java
if (code == 'R') msg = "Stop";
else if (code == 'Y') msg = "Ready";
else if (code == 'G') msg = "Go";
else msg = "Signal Fault";
\`\`\``,hint:"Traffic light rule conversion.",marks:2},{q:`3. Trace the output:
\`\`\`java
int p = 2;
for (int i = 1; i <= 4; i++) {
    System.out.print(p + " ");
    p = p * 2 + 1;
}
\`\`\``,answer:"**Output:** `2 5 11 23 `\n\n**Dry Run:** `2` -> `2*2+1=5` -> `5*2+1=11` -> `11*2+1=23`.",hint:"Next value = double + 1.",marks:2},{q:`4. Find why this code does not compile:
\`\`\`java
final int X = 10;
int n = 10;
switch (n) {
    case X: System.out.print("Ten"); break;
    case 10: System.out.print("Also Ten");
}
\`\`\``,answer:"**Error:** Compilation fails with **`duplicate case label`** because `final int X = 10` is a compile-time constant `10`, colliding with `case 10:`.",hint:"X and 10 represent the same constant value.",marks:2},{q:"5. State two advantages of using `switch` over a long `else-if` ladder when testing a single variable against integer/char constants.",answer:`**1. Readability:** Cleaner, structured layout when checking many discrete constant values.
**2. Performance / Clarity:** Avoids repeating the variable comparison in every branch and allows controlled fall-through for shared cases.`,hint:"Cleaner syntax + shared case grouping.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a **menu-driven** Java program using `switch` to find the **perimeter/circumference** of a:\n1. Circle (`2 * Math.PI * r`)\n2. Rectangle (`2 * (length + breadth)`)\n3. Equilateral Triangle (`3 * side`)\nRepeat the menu until the user selects Option `4` (Exit) using a `do-while` loop!",answer:`\`\`\`java
import java.util.Scanner;

public class PerimeterMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int ch;
        do {
            System.out.println("\\n1. Circle  2. Rectangle  3. Equilateral Triangle  4. Exit");
            System.out.print("Enter choice: ");
            ch = sc.nextInt();
            switch (ch) {
                case 1:
                    System.out.print("Enter radius: ");
                    double r = sc.nextDouble();
                    System.out.println("Circumference = " + (2 * Math.PI * r));
                    break;
                case 2:
                    System.out.print("Enter length & breadth: ");
                    double l = sc.nextDouble(), b = sc.nextDouble();
                    System.out.println("Perimeter = " + (2 * (l + b)));
                    break;
                case 3:
                    System.out.print("Enter side: ");
                    double s = sc.nextDouble();
                    System.out.println("Perimeter = " + (3 * s));
                    break;
                case 4:
                    System.out.println("Exiting...");
                    break;
                default:
                    System.out.println("Invalid Option!");
            }
        } while (ch != 4);
        sc.close();
    }
}
\`\`\``,hint:"Wrap the switch inside do { ... } while (ch != 4);.",marks:5},{q:"Write a Java program to input `x` and `n` and compute the sum of the power series:\n`S = x/1 - x²/2 + x³/3 - x⁴/4 + ... ± xⁿ/n` using a loop.",answer:`\`\`\`java
import java.util.Scanner;

public class AltPowerSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter x and n: ");
        double x = sc.nextDouble();
        int n = sc.nextInt();

        double sum = 0.0, num = 1.0;
        for (int i = 1; i <= n; i++) {
            num *= x;
            if (i % 2 == 1)
                sum += num / i;
            else
                sum -= num / i;
        }
        System.out.println("Series Sum = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Accumulate x^i incrementally with num *= x inside the loop.",marks:5}]}],bs={paperId:Re,title:Fe,duration:Le,totalMarks:ze,prerequisites:Ue,instructions:Xe,sections:He},Ve="ICSE-IX-UTL-22",Ge="ICSE Class IX Test Paper 22 — Pre-Term Revision II: Type Compatibility, Hotel Slabs & Dudeney Number",Ye="45 Minutes",Ze=25,_e="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Ke=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],nt=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which assignment causes a compile error?\n(a) `double d = 10;`\n(b) `int i = 'A';`\n(c) `char c = 'A' + 1;`\n(d) `byte b = 200;`",answer:"**Correct Answer: (d) `byte b = 200;`**\n\n**Explanation:** `200` exceeds `byte` maximum (`127`). Note `'A' + 1` is a constant `66`, which fits cleanly into `char`.",hint:"Signed byte upper limit is 127.",marks:1},{q:"2. What is the value of `int r = (5 > 2) ? (4 > 9 ? 1 : 2) : 3;`?\n(a) `1`\n(b) `2`\n(c) `3`\n(d) Compile error",answer:"**Correct Answer: (b) `2`**\n\n**Explanation:** `5 > 2` is true -> evaluates inner `(4 > 9 ? 1 : 2)` -> `4 > 9` is false -> returns `2`.",hint:"Follow the true outer branch into the false inner branch.",marks:1},{q:"3. Which Java condition accurately tests if `char ch` is a digit character?\n(a) `ch >= 0 && ch <= 9`\n(b) `ch >= '0' && ch <= '9'`\n(c) `ch == '0' || ch == '9'`\n(d) `ch <= '0' || ch >= '9'`",answer:"**Correct Answer: (b) `ch >= '0' && ch <= '9'`**\n\n**Explanation:** Character literals `'0'` through `'9'` have consecutive ASCII codes `48..57`, so `ch >= '0' && ch <= '9'` checks for digit characters accurately.",hint:"Compare with quoted char literals '0' and '9'.",marks:1},{q:"4. What is printed by `int x = 1; do { System.out.print(x++); } while (x < 1);`?\n(a) Nothing\n(b) `1`\n(c) `2`\n(d) `12`",answer:"**Correct Answer: (b) `1`**\n\n**Explanation:** Prints `1`, increments `x` to `2`, checks `2 < 1` (`false`), exits.",hint:"Exit-controlled loop runs once.",marks:1},{q:"5. Which data type is returned by relational operators (`<`, `>`, `==`, `!=`)?\n(a) `int`\n(b) `boolean`\n(c) `byte`\n(d) `char`",answer:"**Correct Answer: (b) `boolean`**\n\n**Explanation:** All relational comparisons yield either `true` or `false`.",hint:"Logical result type.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Predict the output:\n```java\nint a = 10, b = 3;\nSystem.out.println(a / b * 1.0);\nSystem.out.println((double) a / b);\n```",answer:"**Output:**\n`3.0`\n`3.3333333333333335`\n\n**Explanation:** `10 / 3` runs as integer division (`3`), then `* 1.0` converts `3` to `3.0`. Casting `a` first forces true floating-point division.",hint:"Order of int division vs promotion to double.",marks:2},{q:'2. Rewrite the `for` loop using `while`:\n```java\nfor (int x = 50; x > 0; x /= 2) {\n    System.out.print(x + " ");\n}\n```',answer:'```java\nint x = 50;\nwhile (x > 0) {\n    System.out.print(x + " ");\n    x /= 2;\n}\n```',hint:"Prints 50 25 12 6 3 1 .",marks:2},{q:`3. Trace the output:
\`\`\`java
int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i == 4) break;
    s += i * 2;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `12`\n\n**Dry Run:** `i=1 -> s=2`; `i=2 -> s=6`; `i=3 -> s=12`; `i=4 -> break`.",hint:"2 + 4 + 6.",marks:2},{q:'4. Find the error in:\n```java\nint x = 10;\nif (x > 5 && < 15) {\n    System.out.println("In Range");\n}\n```',answer:"**Error:** Missing left operand after `&&` (`&& < 15` is invalid syntax).\n**Fix:** Write full condition on each side: `if (x > 5 && x < 15)`.",hint:"Cannot omit variable after && in Java.",marks:2},{q:"5. What is a **sentinel-controlled loop**? Give a one-line example scenario.",answer:"**Definition:** A loop (`while` or `do-while`) that repeats until a special termination value (sentinel), such as `-1` or `0`, is entered by the user (e.g., summing exam marks until `-1` is typed).",hint:"Special stop value ends unknown number of inputs.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"A hotel charges room rent by stay duration `days` and room type (`'D'` Deluxe @ `Rs. 2500/day`, `'S'` Standard @ `Rs. 1500/day`):\n- If `days <= 3`: `0%` discount\n- If `4 <= days <= 7`: `10%` discount\n- If `days > 7`: `20%` discount\nWrite a Java program to input room code and stay days, and display gross bill, discount, and net bill.",answer:`\`\`\`java
import java.util.Scanner;

public class HotelTariff {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter room type (D=Deluxe, S=Standard): ");
        char r = Character.toUpperCase(sc.next().charAt(0));
        System.out.print("Enter number of days: ");
        int days = sc.nextInt();

        if (days <= 0) {
            System.out.println("Invalid stay duration.");
            sc.close();
            return;
        }

        double rate;
        switch (r) {
            case 'D': rate = 2500.0; break;
            case 'S': rate = 1500.0; break;
            default:
                System.out.println("Invalid room type.");
                sc.close();
                return;
        }

        double gross = days * rate;
        double discRate = (days > 7) ? 0.20 : (days >= 4) ? 0.10 : 0.0;
        double discount = gross * discRate;
        double net = gross - discount;

        System.out.println("Gross Rent = Rs. " + gross);
        System.out.println("Discount = Rs. " + discount);
        System.out.println("Net Payable = Rs. " + net);
        sc.close();
    }
}
\`\`\``,hint:"Determine base daily rate via switch, then discount slab by days.",marks:5},{q:"Write a Java program to input a positive integer `n` and check whether it is a **Dudeney Number** (cube of the sum of its digits equals `n`, e.g., `512`: sum `5 + 1 + 2 = 8`, `8³ = 512`).",answer:`\`\`\`java
import java.util.Scanner;

public class DudeneyNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sum = 0;
        while (temp > 0) {
            sum += temp % 10;
            temp /= 10;
        }

        if (n > 0 && (long) sum * sum * sum == n)
            System.out.println(n + " is a Dudeney Number.");
        else
            System.out.println(n + " is NOT a Dudeney Number.");
        sc.close();
    }
}
\`\`\``,hint:"Sum the digits, then verify sum^3 == n.",marks:5}]}],fs={paperId:Ve,title:Ge,duration:Ye,totalMarks:Ze,prerequisites:_e,instructions:Ke,sections:nt},et="ICSE-IX-UTL-23",tt="ICSE Class IX Test Paper 23 — Pre-Term Revision III: Increment Chains, Train Class switch & Factorial Series",it="45 Minutes",st=25,at="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",rt=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],ot=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is `y` after `int x = 2; int y = x++ + x++ + ++x;`?\n(a) `8`\n(b) `9`\n(c) `10`\n(d) `7`",answer:"**Correct Answer: (c) `10`**\n\n**Explanation:** `2 + 3 + 5 = 10` (values used left-to-right: first `x++` yields `2` -> `x=3`, second `x++` yields `3` -> `x=4`, third `++x` increments `x` to `5` -> yields `5`).",hint:"2 + 3 + 5.",marks:1},{q:"2. Which data type is best suited to represent a single yes/no flag?\n(a) `int`\n(b) `char`\n(c) `boolean`\n(d) `byte`",answer:"**Correct Answer: (c) `boolean`**\n\n**Explanation:** `boolean` directly represents `true` / `false` conditions.",hint:"Holds true/false.",marks:1},{q:"3. Which statement executes inside an `else` branch?\n(a) When `if` condition is true\n(b) When `if` condition is false\n(c) Always\n(d) Only inside loops",answer:"**Correct Answer: (b) When `if` condition is false**\n\n**Explanation:** `else` runs solely when the `if` condition evaluates to `false`.",hint:"Fallback path.",marks:1},{q:"4. What is the output of `System.out.println((int) 'a' - (int) 'A');`?\n(a) `0`\n(b) `-32`\n(c) `32`\n(d) `26`",answer:"**Correct Answer: (c) `32`**\n\n**Explanation:** `97 - 65 = 32`.",hint:"a is 97, A is 65.",marks:1},{q:"5. What does `for (int i = 10; i >= 10; i--)` run?\n(a) `0` times\n(b) `1` time\n(c) `10` times\n(d) Infinite",answer:"**Correct Answer: (b) `1` time**\n\n**Explanation:** Runs at `i = 10`, then `i--` makes `i = 9`, failing `9 >= 10`.",hint:"Runs once for i = 10.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint a = 4, b = 8;\na += b -= 2;\nSystem.out.println(a + " " + b);\n```',answer:"**Output:** `10 6`\n\n**Explanation:** Right-to-left compound assignment: `b = 8 - 2 = 6`, then `a = 4 + 6 = 10`.",hint:"Compound assignments associate right-to-left.",marks:2},{q:'2. Convert the nested `if` to a single compound boolean condition:\n```java\nif (age >= 18) {\n    if (hasVoterId == true) {\n        System.out.println("Allowed");\n    }\n}\n```',answer:'```java\nif (age >= 18 && hasVoterId) {\n    System.out.println("Allowed");\n}\n```',hint:"Combine nested if checks using &&.",marks:2},{q:`3. Trace the output:
\`\`\`java
int fact = 1, sum = 0;
for (int i = 1; i <= 4; i++) {
    fact *= i;
    sum += fact;
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `33`\n\n**Dry Run:** `1! + 2! + 3! + 4! = 1 + 2 + 6 + 24 = 33`.",hint:"Sum of factorials 1..4.",marks:2},{q:"4. Correct the infinite loop:\n```java\nfor (int i = 1; i <= 10; i--) {\n    System.out.println(i);\n}\n```",answer:"**Error:** Decrementing `i--` from `1` keeps `i` permanently `<= 10`.\n**Fix:** Change `i--` to `i++`.",hint:"Update goes the wrong direction.",marks:2},{q:"5. Explain what happens when a `double` value `19.99` is cast to `int`: is it rounded to `20` or truncated to `19`?",answer:"**Answer:** It is **truncated to `19`**! Casting `(int) 19.99` discards the fractional digits without rounding. (Use `Math.round(19.99)` if rounding to `20` is desired.)",hint:"Type casting truncates, never rounds.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input `n` and compute the sum of the factorial series:\n`S = 1/1! + 2/2! + 3/3! + ... + n/n!` using a single loop (`O(n)` without inner factorial loop).",answer:`\`\`\`java
import java.util.Scanner;

public class FactorialSeriesSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter n: ");
        int n = sc.nextInt();

        double sum = 0.0, fact = 1.0;
        for (int i = 1; i <= n; i++) {
            fact *= i;
            sum += i / fact;
        }
        System.out.println("Sum of series = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Maintain running factorial fact *= i inside the single loop.",marks:5},{q:"Write a menu-driven Java program using `switch` to display seat coach category & fare per ticket:\n- `1`: General (`Rs. 120`)\n- `2`: Sleeper (`Rs. 450`)\n- `3`: 3AC (`Rs. 1150`)\n- `4`: 2AC (`Rs. 1700`)\nInput choice and number of passengers `p`, apply `10%` group discount if `p >= 5`, and print total fare.",answer:`\`\`\`java
import java.util.Scanner;

public class TrainBooking {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. General (120)  2. Sleeper (450)  3. 3AC (1150)  4. 2AC (1700)");
        System.out.print("Select coach (1-4): ");
        int ch = sc.nextInt();
        System.out.print("Enter number of passengers: ");
        int p = sc.nextInt();

        if (p <= 0) {
            System.out.println("Invalid passenger count.");
            sc.close();
            return;
        }

        double price;
        switch (ch) {
            case 1: price = 120; break;
            case 2: price = 450; break;
            case 3: price = 1150; break;
            case 4: price = 1700; break;
            default:
                System.out.println("Invalid coach choice.");
                sc.close();
                return;
        }

        double total = price * p;
        if (p >= 5) {
            total = total * 0.90;
            System.out.println("10% Group Discount Applied!");
        }
        System.out.println("Total Fare = Rs. " + total);
        sc.close();
    }
}
\`\`\``,hint:"Use switch for unit ticket price, then multiply and apply 10% group discount.",marks:5}]}],ys={paperId:et,title:tt,duration:it,totalMarks:st,prerequisites:at,instructions:rt,sections:ot},lt="ICSE-IX-UTL-24",ct="ICSE Class IX Test Paper 24 — Pre-Term Revision IV: Numeric Promotion, Cyber Cafe Slabs & Tech/Happy Check",ut="45 Minutes",pt=25,mt="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",dt=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],ht=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. In `(byte b1 = 10; byte b2 = 20;)` what is the data type of `(b1 + b2)`?\n(a) `byte`\n(b) `short`\n(c) `int`\n(d) `long`",answer:"**Correct Answer: (c) `int`**\n\n**Explanation:** In Java, arithmetic on `byte`, `short`, and `char` operands promotes them automatically to `int`!",hint:"Small integer arithmetic promotes to int.",marks:1},{q:'2. What is the output of `System.out.println("5 + 2 = " + 5 + 2);`?\n(a) `5 + 2 = 7`\n(b) `5 + 2 = 52`\n(c) `7 = 52`\n(d) Compile error',answer:"**Correct Answer: (b) `5 + 2 = 52`**\n\n**Explanation:** Since a `String` appears on the left, both `+ 5` and `+ 2` act as string concatenation.",hint:"Need parentheses (5 + 2) for arithmetic.",marks:1},{q:"3. Which operator has LOWER precedence than relational (`<`, `>`) operators?\n(a) `*`\n(b) `++`\n(c) `&&`\n(d) `%`",answer:"**Correct Answer: (c) `&&`**\n\n**Explanation:** Relational comparisons finish before `&&` combines their boolean outcomes.",hint:"Compare x > 0 && x < 10.",marks:1},{q:"4. What is printed if `int n = 10;` executes `do { n -= 3; } while (n > 5); System.out.print(n);`?\n(a) `7`\n(b) `4`\n(c) `1`\n(d) `10`",answer:"**Correct Answer: (b) `4`**\n\n**Explanation:** Pass 1: `n` becomes `7` (`7 > 5` true); Pass 2: `n` becomes `4` (`4 > 5` false -> stops).",hint:"10 -> 7 -> 4.",marks:1},{q:"5. A variable declared inside the body of a `while` loop can be accessed:\n(a) Throughout the whole program\n(b) Anywhere inside `main()`\n(c) Only inside that `while` block\n(d) Only before the loop",answer:"**Correct Answer: (c) Only inside that `while` block**\n\n**Explanation:** Java variables follow block scope `{ ... }`.",hint:"Block-level scope.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 100;
for (int i = 1; i <= 3; i++) {
    x = x / 2;
    if (x < 30) break;
}
System.out.println(x);
\`\`\``,answer:"**Output:** `25`\n\n**Dry Run:** `i=1`: `x = 50` (`<30` false); `i=2`: `x = 25` (`<30` true -> `break`).",hint:"Stops right after 25.",marks:2},{q:'2. Rewrite using nested `if-else`:\n```java\nString tag = (x > 0) ? ((x % 2 == 0) ? "PE" : "PO") : "NP";\n```',answer:`\`\`\`java
String tag;
if (x > 0) {
    if (x % 2 == 0)
        tag = "PE";
    else
        tag = "PO";
} else {
    tag = "NP";
}
\`\`\``,hint:"Two-level if-else.",marks:2},{q:`3. Trace the output:
\`\`\`java
int a = 0;
for (int i = 1; i <= 5; i += 2) {
    for (int j = 1; j <= i; j += 2) {
        a++;
    }
}
System.out.println(a);
\`\`\``,answer:"**Output:** `6`\n\n**Dry Run:** `i=1` -> `j=1` (1); `i=3` -> `j=1,3` (2); `i=5` -> `j=1,3,5` (3). Total `a = 1 + 2 + 3 = 6`.",hint:"1 + 2 + 3.",marks:2},{q:"4. Explain what is wrong with `float avg = (5 + 6) / 2;` if the exact average `5.5` is expected, and fix it.",answer:"**Issue:** `(5 + 6) / 2` divides `11` by `2` using **integer division**, producing `5`, which becomes `5.0f` instead of `5.5f`.\n**Fix:** Divide by `2.0f`: `float avg = (5 + 6) / 2.0f;` (or `5.5f`).",hint:"Make divisor a float literal 2.0f.",marks:2},{q:"5. State the difference between `nextInt()` and `nextDouble()` of the `Scanner` class.",answer:"**`nextInt()`:** Reads the next token from input as a whole 32-bit `int` (throws `InputMismatchException` if decimal/text entered).\n**`nextDouble()`:** Reads an integer or floating-point decimal token as a 64-bit `double`.",hint:"Whole integer vs decimal double input.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to check whether a **4-digit** integer is a **Tech Number** (a number with an even number of digits that, when split into two equal halves, satisfies `(leftHalf + rightHalf)² == n`, e.g., `3025`: `(30 + 25)² = 55² = 3025`).",answer:`\`\`\`java
import java.util.Scanner;

public class TechNumber4Digit {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a 4-digit integer: ");
        int n = sc.nextInt();

        if (n >= 1000 && n <= 9999) {
            int firstHalf = n / 100;
            int secondHalf = n % 100;
            int sum = firstHalf + secondHalf;
            if (sum * sum == n)
                System.out.println(n + " is a Tech Number!");
            else
                System.out.println(n + " is NOT a Tech Number.");
        } else {
            System.out.println("Please enter a valid 4-digit integer.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Divide by 100 for left two digits and % 100 for right two digits.",marks:5},{q:"A cyber cafe charges browsing time `mins` (in minutes):\n- Up to `60 mins`: `Rs. 20` (minimum charge)\n- Next `60 mins` (`61–120`): `Rs. 0.50 / min` extra\n- Beyond `120 mins`: `Rs. 0.75 / min` extra\nWrite a Java program to input `mins` and display the exact bill.",answer:`\`\`\`java
import java.util.Scanner;

public class CyberCafeBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter browsing time in minutes: ");
        int mins = sc.nextInt();

        if (mins <= 0) {
            System.out.println("Invalid minutes.");
        } else {
            double bill;
            if (mins <= 60) {
                bill = 20.0;
            } else if (mins <= 120) {
                bill = 20.0 + (mins - 60) * 0.50;
            } else {
                bill = 20.0 + (60 * 0.50) + (mins - 120) * 0.75;
            }
            System.out.println("Total Cyber Cafe Bill = Rs. " + bill);
        }
        sc.close();
    }
}
\`\`\``,hint:"Base Rs. 20 covers first 60 minutes.",marks:5}]}],gs={paperId:lt,title:ct,duration:ut,totalMarks:pt,prerequisites:mt,instructions:dt,sections:ht},bt="ICSE-IX-UTL-25",ft="ICSE Class IX Test Paper 25 — Pre-Term Revision V: De Morgan Logic, Recharge switch & Digit Frequency",yt="45 Minutes",gt=25,wt="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",St=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],vt=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. By De Morgan's law, `!(a > 5 && b < 10)` is equivalent to:\n(a) `a <= 5 && b >= 10`\n(b) `a <= 5 || b >= 10`\n(c) `a < 5 || b > 10`\n(d) `a >= 5 || b <= 10`",answer:"**Correct Answer: (b) `a <= 5 || b >= 10`**\n\n**Explanation:** Negating `&&` flips to `||`, and flips `>` to `<=`, `<` to `>=`.",hint:"!(A && B) = !A || !B.",marks:1},{q:"2. Which primitive type holds single-precision IEEE 754 floating point?\n(a) `double`\n(b) `float`\n(c) `long`\n(d) `short`",answer:"**Correct Answer: (b) `float`**\n\n**Explanation:** `float` is 32-bit single-precision; `double` is 64-bit double-precision.",hint:"32-bit floating-point.",marks:1},{q:"3. What is printed by `int x = 1; while (x < 4) { x += 2; } System.out.print(x);`?\n(a) `3`\n(b) `4`\n(c) `5`\n(d) `1`",answer:"**Correct Answer: (c) `5`**\n\n**Explanation:** `1 -> 3` (`3 < 4` true) -> `5` (`5 < 4` false) -> stops and prints `5`.",hint:"Loop stops only after x crosses 4.",marks:1},{q:"4. What is the value of `(int) '9' - '0'`?\n(a) `9`\n(b) `57`\n(c) `0`\n(d) `48`",answer:"**Correct Answer: (a) `9`**\n\n**Explanation:** `57 - 48 = 9`. Common trick to convert a digit character to its integer value.",hint:"ASCII difference from '0'.",marks:1},{q:"5. In `switch (choice)`, which case handles all unmatched inputs?\n(a) `else:`\n(b) `other:`\n(c) `default:`\n(d) `fallback:`",answer:"**Correct Answer: (c) `default:`**\n\n**Explanation:** `default:` acts like the final `else` in a `switch` statement.",hint:"Standard Java keyword.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint x = 10, y = 20;\nint z = (x > y) ? x++ : y--;\nSystem.out.println(x + " " + y + " " + z);\n```',answer:"**Output:** `10 19 20`\n\n**Explanation:** `10 > 20` is false, so ONLY `y--` runs (`x++` is NOT evaluated!). `y--` returns `20` to `z`, then decrements `y` to `19`.",hint:"Ternary evaluates ONLY the chosen branch.",marks:2},{q:'2. Rewrite the `switch` block with an `if-else-if` ladder:\n```java\nswitch (plan) {\n    case 199: data = "1.5 GB/day"; break;\n    case 299: data = "2 GB/day"; break;\n    default:  data = "Custom";\n}\n```',answer:'```java\nif (plan == 199) data = "1.5 GB/day";\nelse if (plan == 299) data = "2 GB/day";\nelse data = "Custom";\n```',hint:"Simple equality checks.",marks:2},{q:`3. Trace the loop:
\`\`\`java
int n = 40702, c = 0;
while (n > 0) {
    if (n % 10 == 0) c++;
    n /= 10;
}
System.out.println(c);
\`\`\``,answer:"**Output:** `2`\n\n**Explanation:** Counts how many `0` digits exist in `40702` (`2` zeros).",hint:"Counts occurrences of digit 0.",marks:2},{q:'4. Spot the compile error:\n```java\nlong id = 5;\nswitch (id) {\n    case 5: System.out.println("Valid");\n}\n```',answer:"**Error:** `switch` does NOT accept `long` selectors (`incompatible types: possible lossy conversion from long to int`).\n**Fix:** Declare `int id = 5;` (or cast if small).",hint:"long is disallowed in switch.",marks:2},{q:"5. Write a Java expression to check if `int n` is divisible by BOTH `3` and `7`, OR ends with digit `5`.",answer:"```java\n((n % 3 == 0 && n % 7 == 0) || Math.abs(n) % 10 == 5)\n```",hint:"Parenthesize && inside || for clarity.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and a target digit `d` (`0–9`), and using a `while` loop count **how many times digit `d` appears** in `n`, as well as the sum of all OTHER digits (`!= d`).",answer:`\`\`\`java
import java.util.Scanner;

public class DigitFrequency {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer n: ");
        int n = sc.nextInt();
        System.out.print("Enter target digit d (0-9): ");
        int target = sc.nextInt();

        int temp = Math.abs(n), count = 0, otherSum = 0;
        if (temp == 0 && target == 0) {
            count = 1;
        } else {
            while (temp > 0) {
                int d = temp % 10;
                if (d == target)
                    count++;
                else
                    otherSum += d;
                temp /= 10;
            }
        }

        System.out.println("Frequency of " + target + " = " + count);
        System.out.println("Sum of other digits = " + otherSum);
        sc.close();
    }
}
\`\`\``,hint:"Extract digits with % 10; branch on d == target.",marks:5},{q:"Write a menu-driven mobile recharge program using `switch`:\n- Pack `'A'` (`Rs. 239`): `1.5 GB/day`, `28 days`\n- Pack `'B'` (`Rs. 479`): `1.5 GB/day`, `56 days`\n- Pack `'C'` (`Rs. 719`): `2.0 GB/day`, `84 days`\nInput pack letter and quantity of SIMs, add `18% GST`, and print itemized invoice.",answer:`\`\`\`java
import java.util.Scanner;

public class MobileRecharge {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Choose pack (A / B / C): ");
        char p = Character.toUpperCase(sc.next().charAt(0));
        System.out.print("Number of connections: ");
        int qty = sc.nextInt();

        double base = 0;
        String desc = "";
        switch (p) {
            case 'A': base = 239; desc = "1.5 GB/day (28 days)"; break;
            case 'B': base = 479; desc = "1.5 GB/day (56 days)"; break;
            case 'C': base = 719; desc = "2.0 GB/day (84 days)"; break;
            default:
                System.out.println("Invalid pack selected.");
                sc.close();
                return;
        }

        double sub = base * qty;
        double gst = sub * 0.18;
        System.out.println("Plan: " + desc);
        System.out.println("Subtotal: Rs. " + sub + ", GST (18%): Rs. " + gst);
        System.out.println("Grand Total: Rs. " + (sub + gst));
        sc.close();
    }
}
\`\`\``,hint:"Store pack price and description inside switch.",marks:5}]}],ws={paperId:bt,title:ft,duration:yt,totalMarks:gt,prerequisites:wt,instructions:St,sections:vt},kt="ICSE-IX-UTL-26",xt="ICSE Class IX Test Paper 26 — Challenge I: Precision Tracing, Utility Bill & Decimal-to-Binary Loop",qt="45 Minutes",Ct=25,It="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",At=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Et=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the result of `5 / 2.0 + 5 / 2`?\n(a) `5.0`\n(b) `4.5`\n(c) `4`\n(d) `5`",answer:"**Correct Answer: (b) `4.5`**\n\n**Explanation:** `2.5 + 2 = 4.5`.",hint:"2.5 + 2.",marks:1},{q:"2. Which loop header below runs **zero** times?\n(a) `for (int i = 0; i <= 0; i++)`\n(b) `for (int i = 5; i < 5; i++)`\n(c) `do { } while (false);`\n(d) `while (true)`",answer:"**Correct Answer: (b) `for (int i = 5; i < 5; i++)`**\n\n**Explanation:** `5 < 5` is `false` on initial check; `do-while` runs once; `0 <= 0` runs once.",hint:"Check condition 5 < 5.",marks:1},{q:"3. Which statement skips printing when `i == 5` inside a `for` loop?\n(a) `break;`\n(b) `continue;`\n(c) `default;`\n(d) `exit;`",answer:"**Correct Answer: (b) `continue;`**\n\n**Explanation:** Skips the rest of pass `i == 5` and proceeds to `i == 6`.",hint:"Skips single iteration.",marks:1},{q:"4. What is `boolean res = ('B' > 'A') && (10 != 10);`?\n(a) `true`\n(b) `false`\n(c) `1`\n(d) Compile error",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** `true && false` evaluates to `false`.",hint:"10 != 10 is false.",marks:1},{q:"5. Which data type is used for `sc.next().charAt(0)` return value?\n(a) `String`\n(b) `char`\n(c) `byte`\n(d) `int`",answer:"**Correct Answer: (b) `char`**\n\n**Explanation:** `charAt(0)` returns the single `char` at index 0.",hint:"Returns a single character.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `r` step by step (`int p = 6, q = 3;`):\n```java\nint r = --p / 2 + q++ * 4;\nSystem.out.println(r + " " + p + " " + q);\n```',answer:"**Output:** `14 5 4`\n\n**Dry Run:** `--p` sets `p=5`; `5 / 2 = 2` (int division). `q++` returns `3` (`q=4`), `3 * 4 = 12`. Total `2 + 12 = 14`.",hint:"5 / 2 evaluates to 2 (integer division).",marks:2},{q:'2. Convert the following `while` loop into a `for` loop:\n```java\nint c = 97;\nwhile (c <= 100) {\n    System.out.print((char) c + " ");\n    c++;\n}\n```',answer:'```java\nfor (int c = 97; c <= 100; c++) {\n    System.out.print((char) c + " ");\n}\n```\n*(Prints: `a b c d `)*',hint:"ASCII 97..100 prints a b c d.",marks:2},{q:`3. Trace the output:
\`\`\`java
int x = 1, y = 1;
while (x < 4) {
    y = y * x;
    x++;
}
System.out.println(x + " " + y);
\`\`\``,answer:"**Output:** `4 6`\n\n**Dry Run:** `x=1 -> y=1`; `x=2 -> y=2`; `x=3 -> y=6`, then `x` becomes `4` (`4 < 4` false).",hint:"Computes 3! = 6, stopping when x reaches 4.",marks:2},{q:"4. Find why `if (a == 1 || 2)` fails in Java and fix it.",answer:"**Error:** `2` is an `int`, not a `boolean`, so `|| 2` causes a type mismatch compile error.\n**Fix:** Repeat variable comparison: `if (a == 1 || a == 2)`.",hint:"Each side of || must be a boolean expression.",marks:2},{q:"5. Differentiate between **implicit casting** and **explicit casting** using `char` and `int`.",answer:"**Implicit (`char -> int`):** `int code = 'Z';` (`90`, no cast needed).\n**Explicit (`int -> char`):** `char ch = (char) 90;` (`'Z'`, `(char)` cast required because `int` is wider than `char`).",hint:"char fits in int, int may not fit in char.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive decimal integer `n` and display its **Binary equivalent** using a `while` loop (without using `Integer.toBinaryString()`). Also count the number of `1`-bits in it.",answer:`\`\`\`java
import java.util.Scanner;

public class DecimalToBinary {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer: ");
        int n = sc.nextInt();

        if (n == 0) {
            System.out.println("Binary = 0, Count of 1-bits = 0");
        } else {
            int temp = n, ones = 0;
            String bin = "";
            while (temp > 0) {
                int bit = temp % 2;
                if (bit == 1) ones++;
                bin = bit + bin;
                temp /= 2;
            }
            System.out.println("Binary of " + n + " = " + bin);
            System.out.println("Number of 1-bits = " + ones);
        }
        sc.close();
    }
}
\`\`\``,hint:"Prepend temp % 2 before existing binary string and divide temp by 2.",marks:5},{q:"A water supply board bills monthly usage `litres` (`if-else-if`):\n- First `5000` litres: `Rs. 150` (fixed)\n- Next `5000` litres (`5001–10000`): `Rs. 0.05 / litre` extra\n- Above `10000` litres: `Rs. 0.08 / litre` extra\nAdd `5%` municipal surcharge if bill exceeds `Rs. 500`. Write the complete Java program.",answer:`\`\`\`java
import java.util.Scanner;

public class WaterBoardBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter water consumed (litres): ");
        int l = sc.nextInt();

        double bill;
        if (l <= 5000) {
            bill = 150.0;
        } else if (l <= 10000) {
            bill = 150.0 + (l - 5000) * 0.05;
        } else {
            bill = 150.0 + (5000 * 0.05) + (l - 10000) * 0.08;
        }

        if (bill > 500.0) {
            bill += bill * 0.05;
        }
        System.out.println("Total Water Bill = Rs. " + bill);
        sc.close();
    }
}
\`\`\``,hint:"Check > 500 surcharge AFTER computing tiered usage bill.",marks:5}]}],Ss={paperId:kt,title:xt,duration:qt,totalMarks:Ct,prerequisites:It,instructions:At,sections:Et},Pt="ICSE-IX-UTL-27",jt="ICSE Class IX Test Paper 27 — Challenge II: Fall-Through Traces, Scholarship Rules & Magic Number",Tt="45 Minutes",Wt=25,Jt="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",$t=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Mt=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of these has the highest storage capacity?\n(a) `int`\n(b) `short`\n(c) `long`\n(d) `byte`",answer:"**Correct Answer: (c) `long`**\n\n**Explanation:** `long` uses 64 bits (`8 bytes`), storing integers up to `~9.22 × 10^18`.",hint:"64-bit integer type.",marks:1},{q:"2. What does `Math.floor(4.9) + Math.ceil(4.1)` evaluate to?\n(a) `8.0`\n(b) `9.0`\n(c) `10.0`\n(d) `9`",answer:"**Correct Answer: (b) `9.0`**\n\n**Explanation:** `Math.floor(4.9) = 4.0` and `Math.ceil(4.1) = 5.0`. `4.0 + 5.0 = 9.0`.",hint:"4.0 + 5.0.",marks:1},{q:"3. Which `switch` label executes ONLY if no previous `case` matched (assuming breaks are present)?\n(a) `case 0:`\n(b) `else:`\n(c) `default:`\n(d) `break:`",answer:"**Correct Answer: (c) `default:`**\n\n**Explanation:** `default` catches all non-matching selector values.",hint:"Fallback switch label.",marks:1},{q:"4. What is printed by `int x = 1; for ( ; x < 4; ) x++; System.out.print(x);`?\n(a) `1`\n(b) `3`\n(c) `4`\n(d) Compile error",answer:"**Correct Answer: (c) `4`**\n\n**Explanation:** Initialization and update expressions in a `for` loop may be omitted while keeping semicolons `;`. Loop ends when `x` hits `4`.",hint:"Omitting init/update in for header is legal.",marks:1},{q:"5. Which expression determines if integer `n` is a **3-digit positive integer**?\n(a) `n >= 100 || n <= 999`\n(b) `n >= 100 && n <= 999`\n(c) `n > 99 && n < 10000`\n(d) `n % 100 == 0`",answer:"**Correct Answer: (b) `n >= 100 && n <= 999`**\n\n**Explanation:** Smallest 3-digit positive integer is `100` and largest is `999`.",hint:"Closed interval [100, 999].",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output of this \`switch\` snippet:
\`\`\`java
int k = 1;
switch (k) {
    case 1: k += 2;
    case 3: k *= 2;
    case 5: k -= 1; break;
    default: k = 0;
}
System.out.println(k);
\`\`\``,answer:"**Output:** `5`\n\n**Dry Run:** Matches `case 1`: `k = 1 + 2 = 3`. Falls through `case 3`: `k = 3 * 2 = 6`. Falls through `case 5`: `k = 6 - 1 = 5`, then hits `break`.",hint:"Track fall-through step-by-step down to break.",marks:2},{q:'2. Rewrite using `switch`:\n```java\nif (day == 1) System.out.println("Monday");\nelse if (day == 2) System.out.println("Tuesday");\nelse System.out.println("Other");\n```',answer:'```java\nswitch (day) {\n    case 1: System.out.println("Monday"); break;\n    case 2: System.out.println("Tuesday"); break;\n    default: System.out.println("Other");\n}\n```',hint:"Direct case 1 / case 2 / default.",marks:2},{q:"3. Trace the `while` loop:\n```java\nint n = 98, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\nSystem.out.println(sum);\n```",answer:"**Output:** `17`\n\n**Dry Run:** `8 + 9 = 17`.",hint:"Sum of digits of 98.",marks:2},{q:"4. Correct the logic error in this factorial loop:\n```java\nint n = 5, f = 0;\nfor (int i = 1; i <= n; i++) {\n    f *= i;\n}\n```",answer:"**Error:** `f` is initialized to `0`, so `0 * i` stays `0` forever!\n**Fix:** Initialize `int f = 1;` (multiplicative identity).",hint:"Multiplication accumulator must start at 1.",marks:2},{q:"5. Define **Unicode** in Java and give the byte size of a Java `char`.",answer:"**Unicode:** A standardized 16-bit character encoding supporting characters from virtually all world languages and symbols (`\\u0000` to `\\uFFFF`). A `char` in Java takes **2 bytes (16 bits)**.",hint:"2 bytes / 16 bits.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and check whether it is a **Magic Number** (repeatedly sum the digits until a single digit remains; if that final digit is `1`, it is Magic! Example: `19 -> 1+9=10 -> 1+0=1` -> Magic!).",answer:`\`\`\`java
import java.util.Scanner;

public class MagicNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int num = n;
        while (num > 9) {
            int sum = 0;
            while (num > 0) {
                sum += num % 10;
                num /= 10;
            }
            num = sum;
        }

        if (num == 1)
            System.out.println(n + " is a Magic Number!");
        else
            System.out.println(n + " is NOT a Magic Number.");
        sc.close();
    }
}
\`\`\``,hint:"Outer loop continues while num > 9; inner loop sums digits.",marks:5},{q:'A university awards scholarships using `marks` (`0–100`) and annual family `income` (`Rs.`):\n- If `marks >= 90` and `income <= 300000`: `"100% Merit-cum-Means Scholarship"`\n- Else if `marks >= 90`: `"50% Merit Scholarship"`\n- Else if `marks >= 75` and `income <= 250000`: `"40% Support Grant"`\n- Else: `"Not Eligible"`\nWrite a Java program with input validation.',answer:`\`\`\`java
import java.util.Scanner;

public class ScholarshipCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter percentage marks (0-100): ");
        double marks = sc.nextDouble();
        System.out.print("Enter annual family income (Rs.): ");
        double income = sc.nextDouble();

        if (marks < 0 || marks > 100 || income < 0) {
            System.out.println("Invalid marks or income entered.");
        } else if (marks >= 90 && income <= 300000) {
            System.out.println("Award: 100% Merit-cum-Means Scholarship");
        } else if (marks >= 90) {
            System.out.println("Award: 50% Merit Scholarship");
        } else if (marks >= 75 && income <= 250000) {
            System.out.println("Award: 40% Support Grant");
        } else {
            System.out.println("Not Eligible");
        }
        sc.close();
    }
}
\`\`\``,hint:"Check strictest condition (marks >= 90 && income <= 300000) first!",marks:5}]}],vs={paperId:Pt,title:jt,duration:Tt,totalMarks:Wt,prerequisites:Jt,instructions:$t,sections:Mt},Nt="ICSE-IX-UTL-28",Qt="ICSE Class IX Test Paper 28 — Challenge III: Ternary Chains, Loop Jumps, Courier switch & Prime Factors",Dt="45 Minutes",Ot=25,Bt="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Rt=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Ft=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of the following stores the largest decimal precision?\n(a) `float`\n(b) `long`\n(c) `double`\n(d) `short`",answer:"**Correct Answer: (c) `double`**\n\n**Explanation:** `double` offers ~15–16 decimal digits of precision.",hint:"64-bit IEEE 754.",marks:1},{q:"2. What is the output of `System.out.println(2 + 3 * 4 / 2 - 1);`?\n(a) `9`\n(b) `7`\n(c) `5`\n(d) `1`",answer:"**Correct Answer: (b) `7`**\n\n**Explanation:** `3 * 4 = 12`, `12 / 2 = 6`, `2 + 6 - 1 = 7`.",hint:"2 + 6 - 1.",marks:1},{q:"3. Which statement is INVALID inside a `switch (char ch)` block?\n(a) `case 'x':`\n(b) `case 120:`\n(c) `case ch == 'x':`\n(d) `default:`",answer:"**Correct Answer: (c) `case ch == 'x':`**\n\n**Explanation:** `case` labels take constant values, never boolean expressions.",hint:"Boolean condition is invalid in a char case label.",marks:1},{q:"4. What is printed by:\n```java\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) break;\n    System.out.print(i);\n}\n``` \n(a) `135`\n(b) `1`\n(c) `12`\n(d) `24`",answer:"**Correct Answer: (b) `1`**\n\n**Explanation:** Prints `1`; on `i = 2`, `2 % 2 == 0` triggers `break` and exits immediately.",hint:"break exits at i = 2.",marks:1},{q:"5. If `int a = 5;`, what does `System.out.print(a == 5);` display?\n(a) `5`\n(b) `1`\n(c) `true`\n(d) `a == 5`",answer:"**Correct Answer: (c) `true`**\n\n**Explanation:** Equality check evaluates to boolean `true`.",hint:"Boolean literal.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Predict the output:\n```java\nint a = 1, b = 2, c = 3;\nint r = (a > b) ? a : ((b > c) ? b : c);\nSystem.out.println(r);\n```",answer:"**Output:** `3`\n\n**Explanation:** `1 > 2` false -> evaluates `2 > 3` (false) -> selects `c = 3` (largest of 3 numbers).",hint:"Finds maximum of a, b, c.",marks:2},{q:'2. Convert the `while` loop into a `do-while` loop:\n```java\nint i = 2;\nwhile (i <= 8) {\n    System.out.print(i + " ");\n    i += 2;\n}\n```',answer:'```java\nint i = 2;\ndo {\n    System.out.print(i + " ");\n    i += 2;\n} while (i <= 8);\n```',hint:"Prints 2 4 6 8.",marks:2},{q:`3. Trace the output:
\`\`\`java
int count = 0;
for (int i = 10; i <= 30; i += 5) {
    if (i == 20) continue;
    count += i;
}
System.out.println(count);
\`\`\``,answer:"**Output:** `80`\n\n**Dry Run:** `10 + 15 + (skip 20) + 25 + 30 = 80`.",hint:"10 + 15 + 25 + 30.",marks:2},{q:`4. Spot the bug in:
\`\`\`java
char ch = 'a';
if (ch >= 'A' || ch <= 'Z') {
    System.out.println("Uppercase!");
}
\`\`\``,answer:"**Bug:** Using `||` instead of `&&` makes `(ch >= 'A' || ch <= 'Z')` true for EVERY character (since `'a' >= 'A'` is `true`!).\n**Fix:** Change `||` to `&&`: `if (ch >= 'A' && ch <= 'Z')`.",hint:"Ranges require &&, not ||.",marks:2},{q:"5. List the four integer primitive types in Java in increasing order of bit size.",answer:"**Order:** `byte` (8 bits / 1 byte) → `short` (16 bits / 2 bytes) → `int` (32 bits / 4 bytes) → `long` (64 bits / 8 bytes).",hint:"1, 2, 4, 8 bytes.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` (`n > 1`) and print all its **prime factors** using a `for` / `while` loop. (Example: `36` -> `2 2 3 3` or unique factors `2 3` — clearly print repeated prime factorization `2 × 2 × 3 × 3`).",answer:`\`\`\`java
import java.util.Scanner;

public class PrimeFactors {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an integer (> 1): ");
        int n = sc.nextInt();

        if (n <= 1) {
            System.out.println("No prime factors.");
        } else {
            int temp = n;
            System.out.print("Prime factors of " + n + ": ");
            for (int d = 2; d <= temp; d++) {
                while (temp % d == 0) {
                    System.out.print(d + " ");
                    temp /= d;
                }
            }
            System.out.println();
        }
        sc.close();
    }
}
\`\`\``,hint:"Divide out each factor d completely with while (temp % d == 0).",marks:5},{q:"An international shipping app prices deliveries using region code (`1` = Asia `Rs. 400/kg`, `2` = Europe `Rs. 750/kg`, `3` = Americas `Rs. 900/kg`) and parcel weight `w` (`kg`). If `w > 10 kg`, apply a `12%` bulk freight discount. Write a Java program using `switch` + `if`.",answer:`\`\`\`java
import java.util.Scanner;

public class InternationalCourier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Regions: 1. Asia  2. Europe  3. Americas");
        System.out.print("Enter region code: ");
        int region = sc.nextInt();
        System.out.print("Enter parcel weight (kg): ");
        double w = sc.nextDouble();

        double rate;
        switch (region) {
            case 1: rate = 400.0; break;
            case 2: rate = 750.0; break;
            case 3: rate = 900.0; break;
            default:
                System.out.println("Invalid region code.");
                sc.close();
                return;
        }

        double total = w * rate;
        if (w > 10.0) {
            total *= 0.88;
            System.out.println("12% Bulk Freight Discount applied!");
        }
        System.out.println("Total Shipping Charge = Rs. " + total);
        sc.close();
    }
}
\`\`\``,hint:"Use switch for rate per kg, then check w > 10 for 12% discount.",marks:5}]}],ks={paperId:Nt,title:Qt,duration:Dt,totalMarks:Ot,prerequisites:Bt,instructions:Rt,sections:Ft},Lt="ICSE-IX-UTL-29",zt="ICSE Class IX Test Paper 29 — Challenge IV: Signed Overflow, Tax Slabs & Alternating Odd-Fraction Series",Ut="45 Minutes",Xt=25,Ht="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Vt=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Gt=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the result of `short s = (short) 32768;`?\n(a) `32768`\n(b) `0`\n(c) `-32768`\n(d) `-1`",answer:"**Correct Answer: (c) `-32768`**\n\n**Explanation:** Maximum signed `short` is `32767`; casting `32768` wraps around to `-32768`.",hint:"32767 + 1 wraps to minimum 16-bit signed value.",marks:1},{q:"2. What is printed by `System.out.println((double) 5 / 2 + 1);`?\n(a) `3.0`\n(b) `3.5`\n(c) `3`\n(d) `4.5`",answer:"**Correct Answer: (b) `3.5`**\n\n**Explanation:** `(double) 5 / 2 = 2.5`; `2.5 + 1 = 3.5`.",hint:"2.5 + 1.",marks:1},{q:"3. In `if-else`, when should curly braces `{ }` ALWAYS be used?\n(a) Never needed\n(b) Whenever a branch contains two or more statements\n(c) Only on `else`\n(d) Only with `int` variables",answer:"**Correct Answer: (b) Whenever a branch contains two or more statements**\n\n**Explanation:** Without `{ }`, only the first statement belongs to `if`/`else`. (Best practice: use braces consistently!).",hint:"Multi-statement block.",marks:1},{q:"4. What is the output of `int i = 0; while (++i <= 3) System.out.print(i);`?\n(a) `012`\n(b) `123`\n(c) `1234`\n(d) `0123`",answer:"**Correct Answer: (b) `123`**\n\n**Explanation:** Prefix `++i` updates first: checks `1<=3` (prints `1`), `2<=3` (prints `2`), `3<=3` (prints `3`), then `4<=3` (false).",hint:"++i increments before checking <= 3.",marks:1},{q:"5. Which jump statement immediately ends the current `switch` case?\n(a) `continue`\n(b) `break`\n(c) `skip`\n(d) `default`",answer:"**Correct Answer: (b) `break`**\n\n**Explanation:** `break` stops fall-through out of `switch`.",hint:"Prevents falling through.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `v` step by step (`int a = 9, b = 4;`):\n```java\nint v = a-- - --b + b++;\nSystem.out.println(v + " " + a + " " + b);\n```',answer:"**Output:** `9 8 4`\n\n**Dry Run:** `a--` uses `9` (`a=8`). `--b` sets `b=3` (`3`). `b++` uses `3` (`b=4`). So `v = 9 - 3 + 3 = 9`.",hint:"9 - 3 + 3.",marks:2},{q:'2. Convert the following `for` loop to `do-while`:\n```java\nfor (int x = 1; x <= 16; x *= 2) {\n    System.out.print(x + " ");\n}\n```',answer:'```java\nint x = 1;\ndo {\n    System.out.print(x + " ");\n    x *= 2;\n} while (x <= 16);\n```',hint:"Prints 1 2 4 8 16.",marks:2},{q:`3. Trace the \`switch\` output:
\`\`\`java
int x = 10;
switch (x % 4) {
    case 0: System.out.print("A"); break;
    case 1: System.out.print("B"); break;
    case 2: System.out.print("C"); break;
    default: System.out.print("D");
}
\`\`\``,answer:"**Output:** `C`\n\n**Explanation:** `10 % 4 = 2`, matching `case 2`.",hint:"Compute 10 % 4.",marks:2},{q:`4. Find the output:
\`\`\`java
int sum = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue;
    if (i > 7) break;
    sum += i;
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `16`\n\n**Dry Run:** Odd values up to `7`: `1 + 3 + 5 + 7 = 16`; at `i = 9`, `9 > 7` breaks.",hint:"1 + 3 + 5 + 7.",marks:2},{q:"5. Explain why `boolean` cannot be cast to `int` in Java (unlike C/C++).",answer:"**Answer:** Java is strictly strongly typed: `boolean` (`true`/`false`) is completely distinct from numeric types (`0`/`1`), so neither implicit conversion nor `(int) true` casting is allowed by the compiler.",hint:"Java enforces strict separation between boolean and numeric types.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to compute annual income tax for taxable income `inc`:\n- Up to `Rs. 2,50,000`: `Nil`\n- `Rs. 2,50,001` to `Rs. 5,00,000`: `5%` on amount exceeding `2,50,000`\n- `Rs. 5,00,001` to `Rs. 10,00,000`: `Rs. 12,500 + 20%` on amount exceeding `5,00,000`\n- Above `Rs. 10,00,000`: `Rs. 1,12,500 + 30%` on amount exceeding `10,00,000`\nDisplay calculated tax clearly.",answer:`\`\`\`java
import java.util.Scanner;

public class IncomeTaxSlab {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter annual taxable income (Rs.): ");
        double inc = sc.nextDouble();
        double tax = 0.0;

        if (inc <= 250000) {
            tax = 0.0;
        } else if (inc <= 500000) {
            tax = (inc - 250000) * 0.05;
        } else if (inc <= 1000000) {
            tax = 12500 + (inc - 500000) * 0.20;
        } else {
            tax = 112500 + (inc - 1000000) * 0.30;
        }

        System.out.println("Total Income Tax Payable = Rs. " + tax);
        sc.close();
    }
}
\`\`\``,hint:"Marginal tax computes percentage only on excess above the slab threshold.",marks:5},{q:"Write a Java program to compute the sum of the series up to `n` terms:\n`S = 1/1 - 1/3 + 1/5 - 1/7 + ...` (first `n` terms of odd reciprocals with alternating signs).",answer:`\`\`\`java
import java.util.Scanner;

public class OddReciprocalSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms n: ");
        int n = sc.nextInt();

        double sum = 0.0;
        int denom = 1;
        for (int i = 1; i <= n; i++) {
            if (i % 2 == 1)
                sum += 1.0 / denom;
            else
                sum -= 1.0 / denom;
            denom += 2;
        }
        System.out.println("Series Sum = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Denominator steps by +2 (1, 3, 5, 7...) while sign alternates per term index i.",marks:5}]}],xs={paperId:Lt,title:zt,duration:Ut,totalMarks:Xt,prerequisites:Ht,instructions:Vt,sections:Gt},Yt="ICSE-IX-UTL-30",Zt="ICSE Class IX Test Paper 30 — Grand Mock Test: Complete Up-to-Loops ICSE Class IX Assessment",_t="45 Minutes",Kt=25,ni="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",ei=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],ti=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which list contains ONLY valid Java primitive data types?\n(a) `int, float, String, boolean`\n(b) `byte, short, char, double`\n(c) `int, char, bool, long`\n(d) `byte, float, real, int`",answer:"**Correct Answer: (b) `byte, short, char, double`**\n\n**Explanation:** `String` is non-primitive, `bool` and `real` do not exist in Java (`boolean` and `float`/`double`).",hint:"Exclude String, bool, real.",marks:1},{q:"2. What is the output of `System.out.println((char)('a' + 2) + \"\" + (char)('Z' - 1));`?\n(a) `cY`\n(b) `bY`\n(c) `197`\n(d) `CY`",answer:"**Correct Answer: (a) `cY`**\n\n**Explanation:** `'a' + 2 = 'c'`, `'Z' - 1 = 'Y'`. Concatenating with `\"\"` produces `\"cY\"`.",hint:'Note empty string "" prevents numeric addition of chars.',marks:1},{q:"3. Which statement about `switch` in Java is FALSE?\n(a) Multiple `case` labels can share one body\n(b) `break` stops fall-through\n(c) `case` values can be `double` literals\n(d) `default` is optional",answer:"**Correct Answer: (c) `case` values can be `double` literals**\n\n**Explanation:** Floating-point types (`float`, `double`) are strictly forbidden in `switch`.",hint:"Floating-point is disallowed in switch.",marks:1},{q:"4. What is the value of `x` after `int x = 10; if (x++ == 10 && x++ == 12) x += 5;`?\n(a) `11`\n(b) `12`\n(c) `17`\n(d) `15`",answer:"**Correct Answer: (b) `12`**\n\n**Explanation:** First `x++ == 10` compares `10 == 10` (`true`), increments `x` to `11`. Second `x++ == 12` compares `11 == 12` (`false`), increments `x` to `12`. The `if` body does NOT run, so `x` stays `12`!",hint:"Trace both increments even though overall && fails.",marks:1},{q:"5. Which loop construct guarantees the loop body executes at least once?\n(a) `for`\n(b) `while`\n(c) `do-while`\n(d) `if`",answer:"**Correct Answer: (c) `do-while`**\n\n**Explanation:** Exit condition is evaluated after the body runs.",hint:"Exit-controlled.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Predict the output:\n```java\nint a = 5, b = 2, c = 8;\nint m = (a > b && a > c) ? a : (b > c ? b : c);\nSystem.out.println(m);\n```",answer:"**Output:** `8`\n\n**Explanation:** Computes the maximum of `(5, 2, 8)` using nested ternary + `&&`, outputting `8`.",hint:"Maximum of 5, 2, 8.",marks:2},{q:'2. Rewrite the following `switch` using an `else-if` ladder:\n```java\nswitch (op) {\n    case 1: System.out.println("Square: " + (n * n)); break;\n    case 2: System.out.println("Cube: " + (n * n * n)); break;\n    default: System.out.println("Invalid");\n}\n```',answer:`\`\`\`java
if (op == 1)
    System.out.println("Square: " + (n * n));
else if (op == 2)
    System.out.println("Cube: " + (n * n * n));
else
    System.out.println("Invalid");
\`\`\``,hint:"Exact equality conditions with else if.",marks:2},{q:`3. Trace the output and loop count:
\`\`\`java
int s = 0, i = 1;
while (i <= 10) {
    s += i;
    i += 3;
}
System.out.println("Sum=" + s + ", i=" + i);
\`\`\``,answer:"**Output:** `Sum=22, i=13` (**4** iterations)\n\n**Dry Run:** `i` visits `1, 4, 7, 10` (`1 + 4 + 7 + 10 = 22`), then increments to `13` and stops.",hint:"1 + 4 + 7 + 10.",marks:2},{q:'4. Find two errors in:\n```java\nbyte b = 100;\nint x = b * 2.5;\nif x > 100 System.out.print("High");\n```',answer:"**Errors:**\n1. `b * 2.5` is a `double`, so assigning to `int x` without cast `(int)(b * 2.5)` fails.\n2. Missing parentheses around `if` condition -> `if (x > 100)`.",hint:"Check double->int assignment and missing ( ) on if.",marks:2},{q:"5. State the difference between `break` and `continue` with a concise dry-run contrast.",answer:"**`break`:** Terminates the loop completely (e.g., for `i = 1..5`, `if (i == 3) break;` outputs `1 2`).\n**`continue`:** Skips only the current pass and moves to the next iteration (e.g., `if (i == 3) continue;` outputs `1 2 4 5`).",hint:"Full loop exit vs single-pass skip.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a menu-driven Java program using `switch` inside a `do-while` loop offering three options:\n1. Check whether an integer `n` is an **Automorphic Number** (its square `n²` ends with the same digits as `n`, e.g., `25² = 625`, ends with `25`; `76² = 5776`)\n2. Display the sum of digits of `n`\n3. Exit",answer:`\`\`\`java
import java.util.Scanner;

public class GrandMenuTest {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int ch;
        do {
            System.out.println("\\n1. Automorphic Check  2. Sum of Digits  3. Exit");
            System.out.print("Enter choice: ");
            ch = sc.nextInt();
            if (ch == 1 || ch == 2) {
                System.out.print("Enter positive integer n: ");
                int n = sc.nextInt();
                switch (ch) {
                    case 1:
                        long sq = (long) n * n;
                        int temp = n;
                        boolean match = true;
                        while (temp > 0) {
                            if (temp % 10 != sq % 10) {
                                match = false;
                                break;
                            }
                            temp /= 10;
                            sq /= 10;
                        }
                        System.out.println(match ? (n + " is Automorphic.") : (n + " is NOT Automorphic."));
                        break;
                    case 2:
                        int t = Math.abs(n), sum = 0;
                        while (t > 0) {
                            sum += t % 10;
                            t /= 10;
                        }
                        System.out.println("Sum of digits = " + sum);
                        break;
                }
            } else if (ch != 3) {
                System.out.println("Invalid Option.");
            }
        } while (ch != 3);
        System.out.println("Program Terminated.");
        sc.close();
    }
}
\`\`\``,hint:"Compare trailing digits of temp and sq in lockstep while temp > 0.",marks:5},{q:"Write a Java program to input `n` and compute the cumulative triangular sum series:\n`S = (1) + (1 + 2) + (1 + 2 + 3) + ... + (1 + 2 + ... + n)` using a loop.",answer:`\`\`\`java
import java.util.Scanner;

public class CumulativeTriangularSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter integer n: ");
        int n = sc.nextInt();

        int totalSum = 0, runningTerm = 0;
        for (int i = 1; i <= n; i++) {
            runningTerm += i;
            totalSum += runningTerm;
        }

        System.out.println("Total Series Sum = " + totalSum);
        sc.close();
    }
}
\`\`\``,hint:"Maintain runningTerm += i and accumulate totalSum += runningTerm.",marks:5}]}],qs={paperId:Yt,title:Zt,duration:_t,totalMarks:Kt,prerequisites:ni,instructions:ei,sections:ti},ii="ICSE-IX-UTL-04",si="ICSE Class IX Test Paper 4 — ASCII char Casting, else-if Slabs, switch Fall-Through & do-while",ai="45 Minutes",ri=25,oi="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",li=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],ci=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the ASCII value range for lowercase English letters `'a'` to `'z'`?\n(a) 65 to 90\n(b) 48 to 57\n(c) 97 to 122\n(d) 90 to 115",answer:"**Correct Answer: (c) 97 to 122**\n\n**Explanation:** `'A'`–`'Z'` is `65`–`90`, `'0'`–`'9'` is `48`–`57`, and `'a'`–`'z'` is `97`–`122`.",hint:"a is 97, add 25 for z.",marks:1},{q:"2. Which conversion happens automatically without a cast operator?\n(a) `double` to `int`\n(b) `int` to `byte`\n(c) `char` to `int`\n(d) `long` to `short`",answer:"**Correct Answer: (c) `char` to `int`**\n\n**Explanation:** `char` (16-bit unsigned) implicitly widens to `int` (32-bit signed). The others are narrowing conversions.",hint:"From smaller range to int.",marks:1},{q:"3. In a `switch` statement, where is `default` allowed to appear?\n(a) Only at the end\n(b) Only at the beginning\n(c) Anywhere inside the switch block\n(d) Only if there are 3 or more cases",answer:"**Correct Answer: (c) Anywhere inside the switch block**\n\n**Explanation:** Although customarily placed at the bottom, `default:` can legally be placed anywhere inside the `switch` block (just remember `break` if not last).",hint:"Java places no positional restriction on default.",marks:1},{q:"4. What is the output of `System.out.println(Math.pow(2, 3) + Math.sqrt(16));`?\n(a) `12`\n(b) `12.0`\n(c) `10.0`\n(d) `14.0`",answer:"**Correct Answer: (b) `12.0`**\n\n**Explanation:** Both `Math.pow(2, 3)` (`8.0`) and `Math.sqrt(16)` (`4.0`) return `double` values. `8.0 + 4.0 = 12.0`.",hint:"Math methods return double.",marks:1},{q:"5. Which statement about `do-while` syntax in Java is TRUE?\n(a) No semicolon after `while(condition)`\n(b) Requires a semicolon `;` after `while(condition)`\n(c) Condition is tested at the top\n(d) Cannot use `break` inside it",answer:"**Correct Answer: (b) Requires a semicolon `;` after `while(condition)`**\n\n**Explanation:** `do { ... } while (cond);` MUST end with a semicolon after the closing parenthesis.",hint:"Look at the end of do { } while (...);",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output of the \`switch\` with fall-through:
\`\`\`java
char grade = 'B';
switch (grade) {
    case 'A': System.out.print("Excel ");
    case 'B': System.out.print("Good ");
    case 'C': System.out.print("Pass "); break;
    default: System.out.print("Retry");
}
\`\`\``,answer:"**Output:** `Good Pass `\n\n**Explanation:** Case `'B'` matches and prints `\"Good \"`. Since there is no `break` after case `'B'`, execution falls through into case `'C'` printing `\"Pass \"`, then hits `break`.",hint:"Trace from matching case 'B' until break.",marks:2},{q:"2. Convert the following `while` loop into a `do-while` loop and state what changes if `n = 0` initially:\n```java\nint i = 1;\nwhile (i <= n) {\n    System.out.println(i);\n    i++;\n}\n```",answer:"**`do-while` Form:**\n```java\nint i = 1;\ndo {\n    System.out.println(i);\n    i++;\n} while (i <= n);\n```\n**Difference when `n = 0`:** The original `while` loop prints nothing (`0` runs), whereas `do-while` executes once and prints `1` before checking `2 <= 0`.",hint:"do-while runs at least once regardless of condition.",marks:2},{q:`3. Give the output:
\`\`\`java
char c = 'd';
char u = (char) (c - 32);
System.out.println(c + " -> " + u);
\`\`\``,answer:"**Output:** `d -> D`\n\n**Explanation:** `'d'` is ASCII `100`. `100 - 32 = 68`, which is the ASCII code of `'D'`.",hint:"Difference between lowercase and uppercase ASCII letters is 32.",marks:2},{q:`4. Find the output:
\`\`\`java
int x = 15, y = 20;
if (x > 10)
    if (y > 25)
        System.out.println("One");
    else
        System.out.println("Two");
\`\`\``,answer:'**Output:** `Two`\n\n**Explanation:** By the dangling-else rule in Java, `else` always pairs with the **nearest unmatched `if`** (`if (y > 25)`). Since `15 > 10` is true and `20 > 25` is false, `"Two"` is printed.',hint:"Dangling else binds to inner if(y > 25).",marks:2},{q:"5. Write a Java expression to test whether a character variable `ch` is an **uppercase vowel**.",answer:"**Java Boolean Expression:**\n```java\n(ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U')\n```",hint:"Compare ch against A, E, I, O, U using logical OR (||).",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"A courier service charges parcels based on weight `w` (in kg) using an `if-else-if` ladder:\n- First `5 kg`: `Rs. 100` (flat)\n- Next `5 kg` (`> 5` and `<= 10`): `Rs. 15` per extra kg\n- Above `10 kg`: `Rs. 25` per extra kg beyond 10 kg\nWrite a Java program to input weight `w` and display the total courier charge.",answer:`\`\`\`java
import java.util.Scanner;

public class CourierCharges {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter parcel weight (kg): ");
        double w = sc.nextDouble();
        double bill;

        if (w <= 0) {
            System.out.println("Invalid weight.");
            sc.close();
            return;
        } else if (w <= 5) {
            bill = 100.0;
        } else if (w <= 10) {
            bill = 100.0 + (w - 5) * 15.0;
        } else {
            bill = 100.0 + (5 * 15.0) + (w - 10) * 25.0;
        }

        System.out.println("Total Courier Charge = Rs. " + bill);
        sc.close();
    }
}
\`\`\``,hint:"Slab calculation builds cumulatively on previous slabs.",marks:5},{q:"Write a Java program using a `do-while` loop to keep accepting integers from the user until the user enters `0`, and then display the **count of positive numbers**, **count of negative numbers**, and **overall sum**.",answer:`\`\`\`java
import java.util.Scanner;

public class SentinelStats {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n, posCount = 0, negCount = 0, sum = 0;

        do {
            System.out.print("Enter integer (0 to stop): ");
            n = sc.nextInt();
            if (n > 0) {
                posCount++;
                sum += n;
            } else if (n < 0) {
                negCount++;
                sum += n;
            }
        } while (n != 0);

        System.out.println("Positive count = " + posCount);
        System.out.println("Negative count = " + negCount);
        System.out.println("Total sum = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Use do-while (n != 0) and do not count 0 as positive or negative.",marks:5}]}],Cs={paperId:ii,title:si,duration:ai,totalMarks:ri,prerequisites:oi,instructions:li,sections:ci},ui="ICSE-IX-UTL-05",pi="ICSE Class IX Test Paper 5 — Unary ++/--, Dangling else, break/continue & Digit Loops",mi="45 Minutes",di=25,hi="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",bi=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],fi=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of these is a reference (non-primitive) data type in Java?\n(a) `double`\n(b) `boolean`\n(c) `String`\n(d) `char`",answer:"**Correct Answer: (c) `String`**\n\n**Explanation:** `String` is a class in `java.lang`, making it a non-primitive / reference type. The 8 primitive types are `byte, short, int, long, float, double, char, boolean`.",hint:"Starts with a capital letter (it is a class).",marks:1},{q:"2. What is the result of `boolean b = (5 > 3) && (10 < 5);`?\n(a) `true`\n(b) `false`\n(c) `1`\n(d) Compile error",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** `5 > 3` is `true`, `10 < 5` is `false`. Logical AND (`true && false`) evaluates to `false`.",hint:"&& requires both sides to be true.",marks:1},{q:"3. Which keyword skips the remaining statements of the current loop iteration and proceeds to the next iteration?\n(a) `break`\n(b) `return`\n(c) `continue`\n(d) `skip`",answer:"**Correct Answer: (c) `continue`**\n\n**Explanation:** `continue` skips the rest of the current loop pass and jumps to the loop update/condition step.",hint:"Jumps to next iteration without exiting loop.",marks:1},{q:`4. What is the size of \`double\` in Java?
(a) 2 bytes
(b) 4 bytes
(c) 8 bytes
(d) 16 bytes`,answer:"**Correct Answer: (c) 8 bytes**\n\n**Explanation:** `float` uses 4 bytes (32-bit IEEE 754) while `double` uses 8 bytes (64-bit IEEE 754).",hint:"Double precision = 64 bits.",marks:1},{q:`5. How many times will \`"ICSE"\` be printed?
\`\`\`java
int i = 5;
while (i <= 10) {
    if (i == 8) break;
    System.out.println("ICSE");
    i++;
}
\`\`\` 
(a) 2 times
(b) 3 times
(c) 4 times
(d) 6 times`,answer:"**Correct Answer: (b) 3 times**\n\n**Explanation:** Prints for `i = 5, 6, 7`. When `i` becomes `8`, `break` immediately terminates the loop before printing.",hint:"Count i values before i == 8.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `k` step by step:\n```java\nint m = 7, n = 2;\nint k = m++ * --n + m % 3;\nSystem.out.println("k=" + k + ", m=" + m + ", n=" + n);\n```',answer:"**Output:** `k=9, m=8, n=1`\n\n**Dry Run:**\n- `m++` gives `7`, `m` becomes `8`.\n- `--n` decrements `n` to `1`, gives `1`.\n- `7 * 1 = 7`.\n- `m % 3 = 8 % 3 = 2`.\n- `k = 7 + 2 = 9`.",hint:"7 * 1 + 8 % 3.",marks:2},{q:`2. Rewrite the following \`switch\` block using \`else-if\` statements:
\`\`\`java
switch (dir) {
    case 'N': System.out.println("North"); break;
    case 'S': System.out.println("South"); break;
    default:  System.out.println("East/West");
}
\`\`\``,answer:`**Equivalent \`else-if\` Ladder:**
\`\`\`java
if (dir == 'N') {
    System.out.println("North");
} else if (dir == 'S') {
    System.out.println("South");
} else {
    System.out.println("East/West");
}
\`\`\``,hint:"Match each case using ==.",marks:2},{q:`3. Trace the output:
\`\`\`java
int x = 1, y = 10;
while (x < y) {
    System.out.print(x + ":" + y + " ");
    x += 2;
    y -= 2;
}
\`\`\``,answer:"**Output:** `1:10 3:8 5:6 `\n\n**Dry Run:**\n- Pass 1 (`1<10`): prints `1:10 `, `x=3, y=8`\n- Pass 2 (`3<8`): prints `3:8 `, `x=5, y=6`\n- Pass 3 (`5<6`): prints `5:6 `, `x=7, y=4` -> `7<4` false.",hint:"x increases by 2, y decreases by 2 each step.",marks:2},{q:"4. What is the difference between `=` and `==` in Java? Give an example where using `=` inside `if(...)` fails to compile.",answer:"**Difference:** `=` is the **assignment operator** (`a = 5;`), whereas `==` is the **equality comparison operator** returning `boolean` (`a == 5`).\n**Compile Error Example:** `if (a = 5)` fails to compile when `a` is an `int`, because `a = 5` evaluates to an `int` (not `boolean`) whereas `if` requires a `boolean` condition.",hint:"if conditions in Java strictly require boolean values.",marks:2},{q:"5. Write a single Java statement using the ternary operator to compute `absDiff` as the positive difference `|p - q|` between two integers `p` and `q`.",answer:"```java\nint absDiff = (p >= q) ? (p - q) : (q - p);\n```",hint:"Subtract smaller from larger.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input three sides `a, b, c` of a triangle, verify whether they form a **valid triangle**, and if valid, classify it as **Equilateral**, **Isosceles**, or **Scalene**.",answer:`\`\`\`java
import java.util.Scanner;

public class TriangleCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three sides a, b, c: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double c = sc.nextDouble();

        if (a > 0 && b > 0 && c > 0 && (a + b > c) && (b + c > a) && (a + c > b)) {
            if (a == b && b == c) {
                System.out.println("Equilateral Triangle");
            } else if (a == b || b == c || a == c) {
                System.out.println("Isosceles Triangle");
            } else {
                System.out.println("Scalene Triangle");
            }
        } else {
            System.out.println("Invalid Triangle");
        }
        sc.close();
    }
}
\`\`\``,hint:"Triangle Inequality: sum of any two sides > third side.",marks:5},{q:"Write a Java program to input a non-negative integer `N` (`0 <= N <= 20`) and display its **factorial** (`N!`) using a `for` loop, handling negative inputs safely with an `if` statement.",answer:`\`\`\`java
import java.util.Scanner;

public class FactorialProgram {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer N (<= 20): ");
        int n = sc.nextInt();

        if (n < 0) {
            System.out.println("Factorial is undefined for negative numbers.");
        } else {
            long fact = 1L;
            for (int i = 1; i <= n; i++) {
                fact *= i;
            }
            System.out.println(n + "! = " + fact);
        }
        sc.close();
    }
}
\`\`\``,hint:"Initialize long fact = 1L and multiply by i from 1 to n.",marks:5}]}],Is={paperId:ui,title:pi,duration:mi,totalMarks:di,prerequisites:hi,instructions:bi,sections:fi},yi="ICSE-IX-UTL-06",gi="ICSE Class IX Test Paper 6 — Mixed Expressions, Switch Shapes, Power Loops & Multipliers",wi="45 Minutes",Si=25,vi="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",ki=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],xi=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the data type of the expression `5 + 3.5f + 2L` in Java?\n(a) `int`\n(b) `long`\n(c) `float`\n(d) `double`",answer:"**Correct Answer: (c) `float`**\n\n**Explanation:** Under Java binary numeric promotion, `int` (`5`) and `long` (`2L`) promote to `float` when combined with `float` (`3.5f`).",hint:"No double is present; float is highest precision here.",marks:1},{q:"2. Which escape sequence moves the cursor to the next horizontal tab stop?\n(a) `\\n`\n(b) `\\t`\n(c) `\\b`\n(d) `\\r`",answer:"**Correct Answer: (b) `\\t`**\n\n**Explanation:** `\\t` inserts a horizontal tab, while `\\n` inserts a newline.",hint:"First letter of Tab.",marks:1},{q:'3. If `int a = 5;`, what is printed by `System.out.println(a > 5 ? "Hi" : "Bye");`?\n(a) `Hi`\n(b) `Bye`\n(c) `true`\n(d) Error',answer:'**Correct Answer: (b) `Bye`**\n\n**Explanation:** `5 > 5` is `false`, so the false branch `"Bye"` is selected.',hint:"5 is not strictly greater than 5.",marks:1},{q:"4. What is the initial value of a local variable declared as `int count;` inside `main()` before assignment?\n(a) `0`\n(b) `null`\n(c) Uninitialized (compile error if read)\n(d) `-1`",answer:`**Correct Answer: (c) Uninitialized (compile error if read)**

**Explanation:** Java does NOT give default values to local variables inside methods; reading them before assignment causes a compilation error.`,hint:"Local variables have no default value.",marks:1},{q:"5. Which loop executes while condition holds AND checks it before every pass?\n(a) `do-while`\n(b) `while`\n(c) `switch`\n(d) `if-else`",answer:"**Correct Answer: (b) `while`**\n\n**Explanation:** `while` is an entry-controlled loop that checks the boolean condition before entering each iteration.",hint:"Checks at entry.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Find the output:\n```java\nint x = 3, y = 2;\ndouble z = x / y + (double) x / y;\nSystem.out.println(z);\n```",answer:"**Output:** `2.5`\n\n**Explanation:** `x / y` is `3 / 2 = 1` (integer division). `(double) x / y` casts `x` to `3.0`, so `3.0 / 2 = 1.5`. Total: `1 + 1.5 = 2.5`.",hint:"1 + 1.5.",marks:2},{q:'2. Rewrite the following loop using `for` loop:\n```java\nint num = 100;\nwhile (num >= 20) {\n    System.out.print(num + " ");\n    num -= 20;\n}\n```',answer:'**Equivalent `for` Loop:**\n```java\nfor (int num = 100; num >= 20; num -= 20) {\n    System.out.print(num + " ");\n}\n```',hint:"Place initialization, condition, and update inside for( ; ; ).",marks:2},{q:`3. Predict the output of:
\`\`\`java
int a = 1;
switch (a + 1) {
    case 1: System.out.print("P"); break;
    case 2: System.out.print("Q"); break;
    case 3: System.out.print("R"); break;
    default: System.out.print("S");
}
\`\`\``,answer:"**Output:** `Q`\n\n**Explanation:** `a + 1` evaluates to `1 + 1 = 2`, matching `case 2`, printing `Q`, and breaking out.",hint:"Evaluate switch expression a + 1.",marks:2},{q:`4. Find the output of the loop:
\`\`\`java
int p = 1;
for (int i = 1; i <= 4; i++) {
    p = p * i;
}
System.out.println(p);
\`\`\``,answer:"**Output:** `24`\n\n**Dry Run:** `1 * 1 = 1` -> `1 * 2 = 2` -> `2 * 3 = 6` -> `6 * 4 = 24` (`4!`).",hint:"Computes 4 factorial.",marks:2},{q:"5. Explain why `short s = 5; s = s + 2;` gives a compilation error while `s += 2;` compiles cleanly.",answer:"**Explanation:** In `s + 2`, Java promotes `short s` to `int`, so `s + 2` has type `int`, which cannot be assigned back to `short` without an explicit cast (`s = (short)(s + 2);`). The compound assignment operator `s += 2;` implicitly inserts the cast `(short)(s + 2)`.",hint:"Arithmetic promotion vs compound assignment auto-cast.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a menu-driven Java program using `switch` to calculate the area of a:\n1. Circle (`πr²`, use `Math.PI * r * r`)\n2. Square (`side * side`)\n3. Right-angled Triangle (`0.5 * base * height`)",answer:`\`\`\`java
import java.util.Scanner;

public class AreaSwitch {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Circle  2. Square  3. Right Triangle");
        System.out.print("Choose option (1-3): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter radius: ");
                double r = sc.nextDouble();
                System.out.println("Area of Circle = " + (Math.PI * r * r));
                break;
            case 2:
                System.out.print("Enter side: ");
                double s = sc.nextDouble();
                System.out.println("Area of Square = " + (s * s));
                break;
            case 3:
                System.out.print("Enter base and height: ");
                double b = sc.nextDouble();
                double h = sc.nextDouble();
                System.out.println("Area of Triangle = " + (0.5 * b * h));
                break;
            default:
                System.out.println("Invalid Option");
        }
        sc.close();
    }
}
\`\`\``,hint:"Input respective dimensions inside each case.",marks:5},{q:"Write a Java program to input base `x` and non-negative integer exponent `n` and compute `x^n` using a loop (**without using `Math.pow()`**).",answer:`\`\`\`java
import java.util.Scanner;

public class PowerLoop {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter base x: ");
        double x = sc.nextDouble();
        System.out.print("Enter non-negative integer exponent n: ");
        int n = sc.nextInt();

        if (n < 0) {
            System.out.println("Exponent must be non-negative.");
        } else {
            double result = 1.0;
            for (int i = 1; i <= n; i++) {
                result *= x;
            }
            System.out.println(x + " ^ " + n + " = " + result);
        }
        sc.close();
    }
}
\`\`\``,hint:"Multiply result by x exactly n times (handles n = 0 naturally -> 1.0).",marks:5}]}],As={paperId:yi,title:gi,duration:wi,totalMarks:Si,prerequisites:vi,instructions:ki,sections:xi},qi="ICSE-IX-UTL-07",Ci="ICSE Class IX Test Paper 7 — Floating Precision vs int Division, Electricity Slabs & Prime Checking",Ii="45 Minutes",Ai=25,Ei="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Pi=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],ji=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which data type is most appropriate for storing the population of a country (`~1.4 billion`)?\n(a) `byte`\n(b) `short`\n(c) `int` or `long`\n(d) `boolean`",answer:"**Correct Answer: (c) `int` or `long`**\n\n**Explanation:** `int` handles up to ~2.14 billion (`2,147,483,647`), and `long` handles larger populations comfortably (whereas `short` maxes out at `32,767`).",hint:"short holds up to 32,767.",marks:1},{q:"2. What is the output of `System.out.println(7.0 / 2 + 7 / 2);`?\n(a) `7.0`\n(b) `6.5`\n(c) `6`\n(d) `7.5`",answer:"**Correct Answer: (b) `6.5`**\n\n**Explanation:** `7.0 / 2 = 3.5`, and `7 / 2 = 3` (integer division). `3.5 + 3 = 6.5`.",hint:"3.5 + 3.",marks:1},{q:`3. What does \`if (x > 0 && x % 5 == 0)\` check?
(a) x is negative and multiple of 5
(b) x is a positive multiple of 5
(c) x ends in 1
(d) x is either positive or divisible by 5`,answer:"**Correct Answer: (b) x is a positive multiple of 5**\n\n**Explanation:** Both `x > 0` (positive) and `x % 5 == 0` (divisible by 5) must be true.",hint:"Both conditions joined with AND.",marks:1},{q:"4. Which case label is INVALID inside `switch(ch)` where `char ch;`?\n(a) `case 'A':`\n(b) `case 65:`\n(c) `case \"A\":`\n(d) `default:`",answer:'**Correct Answer: (c) `case "A":`**\n\n**Explanation:** `"A"` with double quotes is a `String`, which is incompatible with a `char` selector.',hint:"Single quotes vs double quotes.",marks:1},{q:"5. A loop executes with `i = 1, 3, 5, 7, 9`. Which update expression produces this sequence?\n(a) `i++`\n(b) `i += 2`\n(c) `i *= 2`\n(d) `i -= 2`",answer:"**Correct Answer: (b) `i += 2`**\n\n**Explanation:** Increasing by a constant step of `2` from `1` yields `1, 3, 5, 7, 9`.",hint:"Common difference is 2.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `ans`:\n```java\nint a = 10, b = 5, c = 2;\nboolean ans = (a > b) && (b++ > 5) || (++c == 3);\nSystem.out.println(ans + " b=" + b + " c=" + c);\n```',answer:"**Output:** `true b=6 c=3`\n\n**Explanation:** `a > b` (`10 > 5`) is `true`. Next `b++ > 5` tests `5 > 5` (`false`), then `b` becomes `6`. Left side of `||` (`true && false`) is `false`, so `++c == 3` executes: `c` becomes `3`, `3 == 3` is `true`, final `ans = true`.",hint:"&& binds tighter than ||; trace short-circuit carefully.",marks:2},{q:`2. Rewrite using \`if-else\` statements:
\`\`\`java
switch (day) {
    case 1: case 7:
        System.out.println("Weekend"); break;
    case 2: case 3: case 4: case 5: case 6:
        System.out.println("Weekday"); break;
    default:
        System.out.println("Invalid Day");
}
\`\`\``,answer:`**Equivalent \`if-else-if\`:**
\`\`\`java
if (day == 1 || day == 7) {
    System.out.println("Weekend");
} else if (day >= 2 && day <= 6) {
    System.out.println("Weekday");
} else {
    System.out.println("Invalid Day");
}
\`\`\``,hint:"Stacked cases share the same branch using ||.",marks:2},{q:`3. Trace the output:
\`\`\`java
int n = 12;
for (int i = 1; i <= n; i++) {
    if (n % i == 0)
        System.out.print(i + " ");
}
\`\`\``,answer:"**Output:** `1 2 3 4 6 12 `\n\n**Explanation:** Prints all positive divisors (factors) of `12` in ascending order.",hint:"Check which integers divide 12 evenly.",marks:2},{q:`4. Find the logical error in this Prime-checking snippet and fix it:
\`\`\`java
boolean isPrime = true;
for (int i = 2; i < n; i++) {
    if (n % i == 0) isPrime = false;
    else isPrime = true;
}
\`\`\``,answer:"**Error:** Writing `else isPrime = true;` overwrites earlier divisor discoveries! For example, when `n = 9`, `i = 3` sets `false`, but `i = 4` sets it back to `true`.\n\n**Fix:** Remove the `else isPrime = true;` line (and handle `n <= 1` as `false`). Adding `break;` after `isPrime = false;` also speeds it up.",hint:"Once a divisor is found, it can never become prime again.",marks:2},{q:"5. State the difference in memory size and precision between `float` and `double`.",answer:"**1. `float`:** `4 bytes` (32 bits), single precision (~6–7 significant decimal digits), requires `f` suffix on literals.\n**2. `double`:** `8 bytes` (64 bits), double precision (~15 significant decimal digits), default type for decimal literals in Java.",hint:"32-bit vs 64-bit IEEE 754.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to compute an electricity bill for `u` units consumed based on the following ICSE tariff table:\n- First `100` units: `Rs. 2.00 / unit`\n- Next `200` units (`101–300`): `Rs. 3.50 / unit`\n- Beyond `300` units: `Rs. 5.00 / unit`\nAdd a fixed meter rent of `Rs. 150` to every bill.",answer:`\`\`\`java
import java.util.Scanner;

public class ElectricityBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter electricity units consumed: ");
        int u = sc.nextInt();
        double amt = 0;

        if (u < 0) {
            System.out.println("Invalid units.");
            sc.close();
            return;
        } else if (u <= 100) {
            amt = u * 2.0;
        } else if (u <= 300) {
            amt = 100 * 2.0 + (u - 100) * 3.5;
        } else {
            amt = 100 * 2.0 + 200 * 3.5 + (u - 300) * 5.0;
        }

        double totalBill = amt + 150.0;
        System.out.println("Total Electricity Bill = Rs. " + totalBill);
        sc.close();
    }
}
\`\`\``,hint:"Remember the fixed Rs. 150 meter rent at the end.",marks:5},{q:'Write a Java program to input a positive integer `n` and check whether it is a **Prime number** or a **Composite number** (also handle `n <= 1` as `"Neither Prime nor Composite"`).',answer:`\`\`\`java
import java.util.Scanner;

public class PrimeCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        if (n <= 1) {
            System.out.println(n + " is Neither Prime nor Composite.");
        } else {
            boolean isPrime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime)
                System.out.println(n + " is a Prime number.");
            else
                System.out.println(n + " is a Composite number.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Check divisors up to sqrt(n) and break once found.",marks:5}]}],Es={paperId:qi,title:Ci,duration:Ii,totalMarks:Ai,prerequisites:Ei,instructions:Pi,sections:ji},Ti="ICSE-IX-UTL-08",Wi="ICSE Class IX Test Paper 8 — Short-Circuit Logic, Character/Vowel switch & Fibonacci Series",Ji="45 Minutes",$i=25,Mi="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Ni=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Qi=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. In `false && (++x > 0)`, what happens to `x`?\n(a) Increments by 1\n(b) Remains unchanged due to short-circuiting\n(c) Decrements by 1\n(d) Causes runtime error",answer:"**Correct Answer: (b) Remains unchanged due to short-circuiting**\n\n**Explanation:** Because the left operand of `&&` is already `false`, Java skips evaluating `(++x > 0)` altogether.",hint:"&& short-circuits when left side is false.",marks:1},{q:'2. Which escape sequence prints a literal double quote `"` inside a Java string?\n(a) `\\\'`\n(b) `\\"`\n(c) `//"`\n(d) `\\q`',answer:'**Correct Answer: (b) `\\"`**\n\n**Explanation:** Prefixing `"` with a backslash escapes it so it prints as part of the string.',hint:"Backslash before double quote.",marks:1},{q:"3. What does `switch` check between selector and `case` constants?\n(a) `<`\n(b) `>`\n(c) `==` (exact equality)\n(d) `!=`",answer:"**Correct Answer: (c) `==` (exact equality)**\n\n**Explanation:** `switch` tests exact equality against compile-time constant case values (and cannot test range conditions like `x > 10`).",hint:"switch only checks equality.",marks:1},{q:'4. What is the output of `System.out.println(10 % 3 + " " + -10 % 3);`?\n(a) `1 1`\n(b) `1 -1`\n(c) `-1 1`\n(d) `1 2`',answer:"**Correct Answer: (b) `1 -1`**\n\n**Explanation:** In Java, remainder keeps the sign of the dividend (`-10`): `10 % 3 = 1` and `-10 % 3 = -1`.",hint:"Sign of % result matches the left operand.",marks:1},{q:"5. What is printed by `for (int i = 1; i <= 3; i++); System.out.print(i);`?\n(a) `123`\n(b) `4`\n(c) Compilation Error (`i` out of scope)\n(d) `3`",answer:"**Correct Answer: (c) Compilation Error (`i` out of scope)**\n\n**Explanation:** Because `i` is declared in the `for` header and the loop ends at `;`, `i` is out of scope on the `System.out.print(i)` line.",hint:"Check scope of loop variable i.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint a = 5, b = 10;\nif (a > 0 || ++b > 10) {\n    System.out.println(a + " " + b);\n}\n```',answer:"**Output:** `5 10`\n\n**Explanation:** `a > 0` (`5 > 0`) is `true`, so `||` short-circuits and `++b > 10` is NEVER evaluated! Hence `b` stays `10`.",hint:"|| skips right side when left side is true.",marks:2},{q:'2. Write a `switch` snippet (assuming `char ch` is a lowercase alphabet) to display `"Vowel"` if `ch` is a vowel and `"Consonant"` otherwise.',answer:`\`\`\`java
switch (ch) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        System.out.println("Vowel");
        break;
    default:
        System.out.println("Consonant");
}
\`\`\``,hint:"Group the five vowel cases with fall-through.",marks:2},{q:`3. Trace the \`while\` loop output:
\`\`\`java
int a = 0, b = 1;
while (a <= 10) {
    System.out.print(a + " ");
    int c = a + b;
    a = b;
    b = c;
}
\`\`\``,answer:"**Output:** `0 1 1 2 3 5 8 `\n\n**Dry Run:** Generates Fibonacci numbers `<= 10`. Next value `a` becomes `13`, failing `a <= 10`.",hint:"Fibonacci sequence.",marks:2},{q:'4. Correct the two errors in the following snippet:\n```java\nboolean flag = 1;\nif (flag = true) {\n    System.out.println("Active");\n}\n```',answer:"**Errors:**\n1. `boolean flag = 1;` is invalid (`1` is `int`, not `boolean`). Use `boolean flag = true;`.\n2. `if (flag = true)` assigns instead of comparing; use `if (flag == true)` or simply `if (flag)`.",hint:"Java booleans cannot take integer 1.",marks:2},{q:"5. Explain the purpose of `Scanner.next().charAt(0)` when taking single-character input in Java.",answer:"**Explanation:** `Scanner` has no built-in `nextChar()` method. `sc.next()` reads the next whitespace-delimited token as a `String`, and `.charAt(0)` extracts the first character (at index `0`) as a `char`.",hint:"Scanner reads String tokens, charAt(0) extracts index 0.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a single character `ch` and using `if-else-if` classify whether it is:\n- Uppercase Letter (`A–Z`)\n- Lowercase Letter (`a–z`)\n- Digit (`0–9`)\n- Special Symbol / Whitespace\n*(Use ASCII relational comparisons directly)*",answer:`\`\`\`java
import java.util.Scanner;

public class CharClassifier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a character: ");
        char ch = sc.next().charAt(0);

        if (ch >= 'A' && ch <= 'Z') {
            System.out.println(ch + " is an Uppercase Letter.");
        } else if (ch >= 'a' && ch <= 'z') {
            System.out.println(ch + " is a Lowercase Letter.");
        } else if (ch >= '0' && ch <= '9') {
            System.out.println(ch + " is a Digit.");
        } else {
            System.out.println(ch + " is a Special Character.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Compare ch directly against character bounds 'A'..'Z', 'a'..'z', '0'..'9'.",marks:5},{q:"Write a Java program to print the **first `N` terms of the Fibonacci series** (`0, 1, 1, 2, 3, 5, 8, ...`) AND display the **sum of all `N` printed terms**.",answer:`\`\`\`java
import java.util.Scanner;

public class FibonacciSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms N: ");
        int n = sc.nextInt();

        if (n <= 0) {
            System.out.println("Please enter a positive integer.");
        } else {
            long a = 0, b = 1, sum = 0;
            System.out.print("Fibonacci Series: ");
            for (int i = 1; i <= n; i++) {
                System.out.print(a + (i < n ? ", " : ""));
                sum += a;
                long next = a + b;
                a = b;
                b = next;
            }
            System.out.println("\\nSum of first " + n + " terms = " + sum);
        }
        sc.close();
    }
}
\`\`\``,hint:"Accumulate term `a` into `sum` before advancing `a = b; b = next;`.",marks:5}]}],Ps={paperId:Ti,title:Wi,duration:Ji,totalMarks:$i,prerequisites:Mi,instructions:Ni,sections:Qi},Di="ICSE-IX-UTL-09",Oi="ICSE Class IX Test Paper 9 — Escape Sequences, Income/Bonus Slabs, Grade switch & Digit Loops",Bi="45 Minutes",Ri=25,Fi="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Li=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],zi=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:'1. What is printed by `System.out.println("C:\\\\Java\\\\Code");`?\n(a) `C:\\\\Java\\\\Code`\n(b) `C:\\Java\\Code`\n(c) `C:/Java/Code`\n(d) Compile error',answer:"**Correct Answer: (b) `C:\\Java\\Code`**\n\n**Explanation:** Each `\\\\` escape sequence produces one literal backslash `\\` in the output.",hint:"\\\\ escapes to a single \\.",marks:1},{q:"2. Which primitive type cannot store negative numbers?\n(a) `byte`\n(b) `short`\n(c) `char`\n(d) `int`",answer:"**Correct Answer: (c) `char`**\n\n**Explanation:** `char` is the ONLY unsigned numeric primitive type in Java (`0` to `65535`).",hint:"Unicode code points are always >= 0.",marks:1},{q:"3. What does `(marks >= 90) ? 'A' : (marks >= 75) ? 'B' : 'C'` return if `marks = 75`?\n(a) `A`\n(b) `B`\n(c) `C`\n(d) `75`",answer:"**Correct Answer: (b) `B`**\n\n**Explanation:** `75 >= 90` is false; `75 >= 75` is true, so `'B'` is returned.",hint:"Note the >= operator.",marks:1},{q:"4. What is `int x = (int) 9.99 + (int) 1.99;`?\n(a) `11`\n(b) `12`\n(c) `10`\n(d) `11.98`",answer:"**Correct Answer: (c) `10`**\n\n**Explanation:** Casting to `(int)` truncates decimals (does NOT round): `9 + 1 = 10`.",hint:"Type cast truncates fractional part.",marks:1},{q:"5. If a `for` loop has no condition (`for(int i=1; ; i++)`) and no `break`, what occurs?\n(a) Syntax error\n(b) Runs 0 times\n(c) Runs once\n(d) Infinite loop",answer:"**Correct Answer: (d) Infinite loop**\n\n**Explanation:** An omitted condition in a `for` loop defaults to `true`, producing an infinite loop unless stopped via `break` or `return`.",hint:"Empty condition = true.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `x` and `y`:\n```java\nint x = 20;\nint y = (x++ > 20) ? 100 : 200;\nSystem.out.println(x + " " + y);\n```',answer:"**Output:** `21 200`\n\n**Explanation:** Postfix `x++` returns `20` for comparison (`20 > 20` is `false`), then increments `x` to `21`. Hence `y = 200`.",hint:"Compare 20 > 20 before x increments.",marks:2},{q:"2. Convert this `switch` into an `if-else-if` ladder:\n```java\nswitch (rating) {\n    case 5: bonus = 5000; break;\n    case 4: bonus = 3000; break;\n    case 3: bonus = 1500; break;\n    default: bonus = 0;\n}\n```",answer:`\`\`\`java
if (rating == 5) {
    bonus = 5000;
} else if (rating == 4) {
    bonus = 3000;
} else if (rating == 3) {
    bonus = 1500;
} else {
    bonus = 0;
}
\`\`\``,hint:"Direct equality checks with if / else if.",marks:2},{q:`3. Trace the output of:
\`\`\`java
int count = 0;
for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0 || i % 5 == 0)
        count++;
}
System.out.println(count);
\`\`\``,answer:"**Output:** `7`\n\n**Explanation:** Numbers in `1..15` divisible by `3` or `5` are: `3, 5, 6, 9, 10, 12, 15` -> total `7` values.",hint:"Count multiples of 3 or 5 up to 15 (do not double count 15!).",marks:2},{q:"4. Find why this `do-while` loop never terminates for `n = 10` and fix it:\n```java\nint n = 10;\ndo {\n    System.out.println(n);\n} while (n > 0);\n```",answer:"**Reason:** Loop variable `n` is never modified inside the loop body, so `10 > 0` remains `true` forever (infinite loop).\n**Fix:** Add `n--;` (or decrement step) inside the loop body.",hint:"Check loop update variable.",marks:2},{q:"5. Define a **constant** (`final` variable) in Java and write a declaration for gravitational acceleration `G = 9.8`.",answer:"**Definition:** A constant is a variable whose value cannot be changed after initialization, declared with the `final` keyword.\n**Example:** `final double G = 9.8;`",hint:"Use final keyword.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"An IT firm awards annual employee bonus using salary `sal` and years of service `yrs`:\n- If `yrs >= 10`: `20%` of salary\n- If `5 <= yrs < 10`: `12%` of salary\n- If `2 <= yrs < 5`: `7%` of salary\n- Otherwise (`yrs < 2`): `Rs. 1000` flat joining bonus\nWrite a Java program to input salary and years, then print bonus and total payout.",answer:`\`\`\`java
import java.util.Scanner;

public class EmployeeBonus {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter annual salary (Rs.): ");
        double sal = sc.nextDouble();
        System.out.print("Enter years of service: ");
        int yrs = sc.nextInt();

        double bonus;
        if (yrs >= 10) {
            bonus = sal * 0.20;
        } else if (yrs >= 5) {
            bonus = sal * 0.12;
        } else if (yrs >= 2) {
            bonus = sal * 0.07;
        } else {
            bonus = 1000.0;
        }

        System.out.println("Bonus = Rs. " + bonus);
        System.out.println("Total Payout = Rs. " + (sal + bonus));
        sc.close();
    }
}
\`\`\``,hint:"Check highest slab (>= 10) first in the else-if ladder.",marks:5},{q:"Write a Java program using a `while` loop to input an integer and count its **total number of digits** as well as the **largest single digit** present in it. (Example: `58291` -> `Digits = 5`, `Max digit = 9`).",answer:`\`\`\`java
import java.util.Scanner;

public class DigitCountAndMax {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        int n = sc.nextInt();
        int temp = Math.abs(n);

        int count = 0, maxDigit = 0;
        if (temp == 0) {
            count = 1;
            maxDigit = 0;
        } else {
            while (temp > 0) {
                int d = temp % 10;
                count++;
                if (d > maxDigit) {
                    maxDigit = d;
                }
                temp /= 10;
            }
        }

        System.out.println("Total Digits = " + count);
        System.out.println("Largest Digit = " + maxDigit);
        sc.close();
    }
}
\`\`\``,hint:"Handle 0 as 1 digit cleanly, then loop with % 10 and /= 10.",marks:5}]}],js={paperId:Di,title:Oi,duration:Bi,totalMarks:Ri,prerequisites:Fi,instructions:Li,sections:zi},Ui="ICSE-IX-UTL-10",Xi="ICSE Class IX Test Paper 10 — Narrowing Cast Pitfalls, Quadratic Nature, Seasonal switch & Armstrong Check",Hi="45 Minutes",Vi=25,Gi="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",Yi=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],Zi=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What happens when you assign `byte b = 130;` without a cast in Java?\n(a) `b` stores `130`\n(b) `b` wraps to `-126`\n(c) Compile-time error (`possible lossy conversion from int to byte`)\n(d) Runtime exception",answer:"**Correct Answer: (c) Compile-time error (`possible lossy conversion from int to byte`)**\n\n**Explanation:** `130` is outside `byte` range (`-128..127`), so Java rejects direct assignment without an explicit `(byte)` cast.",hint:"Wrap-around happens with an explicit cast (byte)130, not direct assignment.",marks:1},{q:"2. In `ax^2 + bx + c = 0`, what is the Java expression for discriminant `D = b^2 - 4ac`?\n(a) `b * 2 - 4 * a * c`\n(b) `(b * b) - (4 * a * c)`\n(c) `b^2 - 4ac`\n(d) `Math.sqrt(b*b - 4*a*c)`",answer:"**Correct Answer: (b) `(b * b) - (4 * a * c)`**\n\n**Explanation:** In Java `^` is bitwise XOR, not exponentiation; multiplication requires explicit `*`.",hint:"Java uses * for multiplication and ^ is NOT power.",marks:1},{q:"3. Which `switch` statement selector compiles validly in Java?\n(a) `boolean ok`\n(b) `float rate`\n(c) `long id`\n(d) `byte level`",answer:"**Correct Answer: (d) `byte level`**\n\n**Explanation:** `byte`, `short`, `int`, `char`, `String` (and enums) are permitted in `switch`; `boolean`, `float`, `double`, and `long` are not.",hint:"byte widens implicitly to int.",marks:1},{q:"4. What is the output of `System.out.println(1 + 2 * 3 - 4 / 2);`?\n(a) `2`\n(b) `5`\n(c) `3`\n(d) `7`",answer:"**Correct Answer: (b) `5`**\n\n**Explanation:** Precedence runs `*` and `/` first: `1 + 6 - 2 = 5`.",hint:"1 + 6 - 2.",marks:1},{q:`5. How many iterations does \`for (int i = 10; i < 10; i++)\` perform?
(a) 0
(b) 1
(c) 9
(d) 10`,answer:"**Correct Answer: (a) 0**\n\n**Explanation:** `10 < 10` is `false` on entry, so the body never runs.",hint:"Condition tested before first iteration.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int a = 3;
for (int i = 1; i <= 4; i++) {
    a += i;
    if (i == 3) break;
}
System.out.println(a);
\`\`\``,answer:"**Output:** `9`\n\n**Dry Run:**\n- `i=1`: `a = 3 + 1 = 4`\n- `i=2`: `a = 4 + 2 = 6`\n- `i=3`: `a = 6 + 3 = 9`, then `break` stops the loop.",hint:"a is updated BEFORE checking if (i == 3) break.",marks:2},{q:'2. Write an `if-else-if` ladder that takes integer `month` (`1–12`) and prints `"Winter"` (`12, 1, 2`), `"Spring/Summer"` (`3–6`), `"Monsoon"` (`7–9`), or `"Autumn"` (`10–11`).',answer:`\`\`\`java
if (month == 12 || month == 1 || month == 2)
    System.out.println("Winter");
else if (month >= 3 && month <= 6)
    System.out.println("Spring/Summer");
else if (month >= 7 && month <= 9)
    System.out.println("Monsoon");
else if (month >= 10 && month <= 11)
    System.out.println("Autumn");
else
    System.out.println("Invalid Month");
\`\`\``,hint:"Validate out-of-range months in final else.",marks:2},{q:"3. Evaluate the expression step by step when `p = 4, q = 5`:\n```java\nint z = p++ * 2 + --q * 3;\n```",answer:"**Answer:** `z = 20` (with `p = 5, q = 4`)\n\n**Explanation:** `p++` yields `4` (`4 * 2 = 8`), `p` becomes `5`. `--q` decrements `q` to `4` (`4 * 3 = 12`). Total `z = 8 + 12 = 20`.",hint:"8 + 12.",marks:2},{q:`4. Find the output of:
\`\`\`java
int i = 1, s = 0;
do {
    s += i;
    i += 2;
} while (i <= 7);
System.out.println(s);
\`\`\``,answer:"**Output:** `16`\n\n**Dry Run:** Adds odd values `1 + 3 + 5 + 7 = 16`. When `i` becomes `9`, `9 <= 7` is false.",hint:"Sum of first 4 odd numbers.",marks:2},{q:"5. Differentiate between `break` inside a `switch` and `break` inside a `for` loop.",answer:"**1. Inside `switch`:** Exits the `switch` block immediately to stop fall-through into lower cases (does not terminate an enclosing loop unless placed in the loop outside `switch`).\n**2. Inside `for` loop:** Immediately terminates the enclosing loop and transfers control to the statement right after the loop.",hint:"Each break exits only its innermost switch or loop.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input coefficients `a, b, c` (`a != 0`) of a quadratic equation `ax² + bx + c = 0`, compute the discriminant `d = b² - 4ac`, and display whether roots are:\n- **Real and Distinct** (also print both roots)\n- **Real and Equal** (print the equal root)\n- **Imaginary / No Real Roots**",answer:`\`\`\`java
import java.util.Scanner;

public class QuadraticNature {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter coefficients a, b, c: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double c = sc.nextDouble();

        if (a == 0) {
            System.out.println("Not a quadratic equation (a cannot be 0).");
        } else {
            double d = b * b - 4 * a * c;
            if (d > 0) {
                double r1 = (-b + Math.sqrt(d)) / (2 * a);
                double r2 = (-b - Math.sqrt(d)) / (2 * a);
                System.out.println("Real and Distinct Roots: " + r1 + ", " + r2);
            } else if (d == 0) {
                double r = -b / (2 * a);
                System.out.println("Real and Equal Roots: " + r);
            } else {
                System.out.println("Imaginary Roots (No Real Roots).");
            }
        }
        sc.close();
    }
}
\`\`\``,hint:"Branch on d > 0, d == 0, else (d < 0).",marks:5},{q:"Write a Java program to check whether a given 3-digit positive integer `n` is an **Armstrong number** (sum of cubes of its digits equals the number itself, e.g., `153 = 1³ + 5³ + 3³`).",answer:`\`\`\`java
import java.util.Scanner;

public class ArmstrongCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a 3-digit integer: ");
        int n = sc.nextInt();

        int temp = n, sum = 0;
        while (temp > 0) {
            int d = temp % 10;
            sum += (d * d * d);
            temp /= 10;
        }

        if (sum == n)
            System.out.println(n + " is an Armstrong Number.");
        else
            System.out.println(n + " is NOT an Armstrong Number.");
        sc.close();
    }
}
\`\`\``,hint:"Add d*d*d for each digit and compare against original n.",marks:5}]}],Ts={paperId:Ui,title:Xi,duration:Hi,totalMarks:Vi,prerequisites:Gi,instructions:Yi,sections:Zi};export{Es as A,Ps as B,js as C,Ts as D,en as J,es as Q,is as a,hs as b,Cs as c,Is as d,ss as e,as as f,rs as g,os as h,ls as i,cs as j,us as k,ps as l,ms as m,ds as n,bs as o,ts as p,fs as q,ys as r,gs as s,ws as t,Ss as u,vs as v,ks as w,xs as x,qs as y,As as z};
