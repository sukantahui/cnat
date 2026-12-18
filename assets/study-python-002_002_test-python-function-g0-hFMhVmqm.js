import{j as e,b as x}from"./vendor-react-core-ChRuzK86.js";import{P as y}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const w=({targetId:i,title:u,organizationDetails:g={}})=>{const h=()=>{try{const l=document.getElementById(i);if(!l){console.error(`Element with id "${i}" not found`),alert("Unable to print: Content not found");return}const m=l.cloneNode(!0);m.querySelectorAll("button, .no-print, .answer-content, .question-hint").forEach(t=>t.remove());const c=window.open("","_blank","width=800,height=600");if(!c){alert("Please allow pop-ups to print the question paper");return}const n={...{name:"Coder & AccoTax",address:"123 Education Street, Knowledge City, KC 123456",phone:"+91 1234567890",email:"info@coderandaccotax.com",website:"www.coderandaccotax.com",logo:null},...g},s=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});c.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${u||"Question Paper"}</title>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <script src="https://cdn.tailwindcss.com"><\/script>
            <style>
              /* Professional print styles with optimized spacing */
              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }
              
              body {
                font-family: 'Times New Roman', Georgia, 'Segoe UI', serif;
                background: white;
                padding: 12px;
                margin: 0;
                line-height: 1.35;
                color: #000000 !important;
                font-weight: normal;
              }
              
              .print-container {
                max-width: 1100px;
                margin: 0 auto;
                background: white;
              }
              
              /* Make all text darker */
              p, span, div, li, h1, h2, h3, h4, h5, h6, .paper-title, .section-title, .question-content {
                color: #000000 !important;
              }
              
              /* Organization Header - Sleek & Compact */
              .org-header {
                text-align: center;
                margin-bottom: 10px;
                padding-bottom: 6px;
                border-bottom: 2px solid #000000;
              }
              
              .org-name {
                font-size: 18px;
                font-weight: bold;
                color: #000000 !important;
                margin-bottom: 2px;
                letter-spacing: 0.5px;
                text-transform: uppercase;
              }
              
              .org-details {
                font-size: 10px;
                color: #000000 !important;
                line-height: 1.35;
              }
              
              .org-info-line {
                margin-top: 1px;
              }

              .org-issue-date {
                font-size: 9px;
                color: #444444 !important;
                margin-top: 2px;
                font-style: italic;
              }
              
              /* Question paper content */
              .question-paper {
                margin-top: 5px;
              }
              
              /* Header section - Compact */
              .paper-header {
                text-align: center;
                margin-bottom: 15px;
                padding-bottom: 8px;
                border-bottom: 1px solid #000000;
              }
              
              .paper-title {
                font-size: 18px;
                font-weight: bold;
                margin-bottom: 5px;
                color: #000000 !important;
              }
              
              .paper-id {
                font-size: 10px;
                color: #000000 !important;
                margin-bottom: 5px;
              }
              
              .paper-meta {
                display: flex;
                justify-content: space-between;
                font-size: 10px;
                color: #000000 !important;
                margin-top: 5px;
                padding: 5px 0;
                border-top: 1px solid #000000;
                border-bottom: 1px solid #000000;
                font-weight: 500;
              }
              
              /* Sections - Compact */
              .section {
                margin-bottom: 18px;
                page-break-inside: avoid;
              }
              
              .section-header {
                margin-bottom: 8px;
                background: #f0f0f0;
                padding: 5px 10px;
                border-left: 3px solid #000000;
              }
              
              .section-title {
                font-size: 14px;
                font-weight: bold;
                color: #000000 !important;
                margin-bottom: 2px;
              }
              
              .section-meta {
                font-size: 9px;
                color: #000000 !important;
                font-weight: 500;
              }
              
              /* Questions list - Compact */
              .questions-list {
                list-style: none;
                padding-left: 0;
                margin: 0;
              }
              
              .question-item {
                margin-bottom: 8px;
                page-break-inside: avoid;
              }
              
              .question-text {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                gap: 12px;
                line-height: 1.35;
                font-size: 12px;
              }
              
              .question-content {
                flex: 1;
                color: #000000 !important;
              }
              
              .question-marks {
                font-size: 11px;
                color: #000000 !important;
                font-weight: bold;
                white-space: nowrap;
              }
              
              /* Footer - Compact */
              .org-footer {
                text-align: center;
                margin-top: 20px;
                padding-top: 8px;
                border-top: 1px solid #000000;
                font-size: 8px;
                color: #000000 !important;
              }
              
              /* Code blocks - Compact but readable */
              pre {
                background: #f0f0f0 !important;
                border: 1px solid #000000 !important;
                border-radius: 4px !important;
                padding: 8px !important;
                margin: 8px 0 !important;
                overflow-x: auto !important;
                font-size: 10px !important;
                line-height: 1.3 !important;
                font-family: 'Courier New', 'Monaco', monospace !important;
                color: #000000 !important;
              }
              
              code {
                font-family: 'Courier New', 'Monaco', monospace !important;
                color: #000000 !important;
                font-size: 10px !important;
                background: #f0f0f0 !important;
                padding: 1px 3px !important;
                border-radius: 2px !important;
              }
              
              /* Special styling for code inside pre */
              pre code {
                background: transparent !important;
                padding: 0 !important;
              }
              
              /* Tables - Compact */
              table {
                width: 100%;
                border-collapse: collapse;
                margin: 10px 0;
              }
              
              th, td {
                border: 1px solid #000000;
                padding: 5px 8px;
                text-align: left;
                font-size: 10px;
                color: #000000 !important;
              }
              
              th {
                background: #f0f0f0;
                font-weight: bold;
              }
              
              /* Print-specific styles */
              @media print {
                body {
                  padding: 0.3in !important;
                  margin: 0 !important;
                  color: #000000 !important;
                  -webkit-print-color-adjust: exact !important;
                  print-color-adjust: exact !important;
                }
                
                .org-header {
                  margin-bottom: 12px !important;
                  padding-bottom: 6px !important;
                }
                
                .org-name {
                  font-size: 18px !important;
                }
                
                .paper-title {
                  font-size: 16px !important;
                }
                
                .section {
                  margin-bottom: 14px !important;
                }
                
                .section-header {
                  margin-bottom: 6px !important;
                  padding: 4px 8px !important;
                }
                
                .question-item {
                  margin-bottom: 6px !important;
                }
                
                .question-text {
                  font-size: 11px !important;
                  line-height: 1.3 !important;
                }
                
                .question-marks {
                  font-size: 10px !important;
                }
                
                .org-footer {
                  margin-top: 15px !important;
                  padding-top: 5px !important;
                }
                
                pre {
                  padding: 6px !important;
                  margin: 6px 0 !important;
                  font-size: 9px !important;
                }
                
                /* Page breaks */
                .page-break {
                  page-break-before: always;
                }
                
                .section {
                  page-break-inside: avoid;
                }
                
                pre {
                  page-break-inside: avoid;
                }
              }
              
              /* Instruction box - Compact */
              .instruction-box {
                background: #f0f0f0;
                border-left: 3px solid #000000;
                padding: 8px 10px;
                margin: 12px 0;
                font-size: 9px;
                color: #000000 !important;
              }
              
              hr {
                border: none;
                border-top: 1px solid #000000;
                margin: 12px 0;
              }
              
              /* Page number */
              @page {
                margin: 1.2cm;
              }
              
              /* Improve readability with compact layout */
              p, li {
                text-align: left;
                color: #000000 !important;
              }
              
              li {
                color: #000000 !important;
              }
            </style>
          </head>
          <body>
            <div class="print-container">
              <!-- Organization Header -->
              <div class="org-header">
                <div class="org-name">${n.name}</div>
                <div class="org-details">
                  <div>${n.address}</div>
                  <div class="org-info-line">
                    <span>Ph: ${n.phone}</span> &bull; 
                    <span>Email: ${n.email}</span>
                    ${n.website?` &bull; <span>Web: ${n.website}</span>`:""}
                  </div>
                  <div class="org-issue-date">Date of Issue: ${s}</div>
                </div>
              </div>
              
              <!-- Main Content -->
              <div class="question-paper">
                ${m.innerHTML}
              </div>
              
              <!-- Instructions -->
              <div class="instruction-box">
                <strong>📝 Instructions:</strong><br>
                • Answer all questions<br>
                • Write clearly and legibly<br>
                • Marks are indicated against each question<br>
                • Draw diagrams wherever necessary
              </div>
              
              <!-- Footer -->
              <div class="org-footer">
                <div>${n.name} - Empowering Education Through Technology</div>
                <div>This is a system-generated document. No signature required.</div>
                <div>Page 1 of 1</div>
              </div>
            </div>
            <script>
              // Auto trigger print when window loads
              window.onload = () => {
                setTimeout(() => {
                  window.print();
                  setTimeout(() => window.close(), 500);
                }, 500);
              };
            <\/script>
          </body>
        </html>
      `),c.document.close()}catch(l){console.error("Print error:",l),alert("An error occurred while trying to print. Please try again.")}};return e.jsxs("button",{onClick:h,className:"flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors shadow-md",children:[e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"})}),"Print Question Paper"]})},d=({data:i,isLoggedIn:u=!1,organizationDetails:g={}})=>{const[h,l]=x.useState({}),m=(n,s)=>{const t=`${n}-${s}`;l(a=>({...a,[t]:!a[t]}))},f=n=>{if(!n)return null;const s=/```python\n([\s\S]*?)```/g,t=[];let a=0,r;for(;(r=s.exec(n))!==null;){r.index>a&&t.push(e.jsx("span",{className:"whitespace-pre-wrap",children:n.slice(a,r.index)},`text-${a}`));const o=r[1].trim();t.push(e.jsx(y,{code:o,title:"Python Code"},`code-${r.index}`)),a=r.index+r[0].length}return a<n.length&&t.push(e.jsx("span",{className:"whitespace-pre-wrap",children:n.slice(a)},`text-${a}`)),t.length?t:e.jsx("span",{className:"whitespace-pre-wrap",children:n})},c=n=>{if(!n)return null;const s=/```python\n([\s\S]*?)```/g,t=[];let a=0,r;for(;(r=s.exec(n))!==null;){if(r.index>a){const p=n.slice(a,r.index);p.trim()&&t.push(e.jsx("p",{className:"whitespace-pre-wrap text-gray-300 print:text-black print:leading-tight",children:p},`text-${a}`))}const o=r[1].trim();t.push(e.jsx(y,{code:o,title:"Python Code"},`code-${r.index}`)),a=r.index+r[0].length}if(a<n.length){const o=n.slice(a);o.trim()&&t.push(e.jsx("p",{className:"whitespace-pre-wrap text-gray-300 print:text-black print:leading-tight",children:o},`text-${a}`))}return t.length?t:e.jsx("p",{className:"whitespace-pre-wrap text-gray-300 print:text-black print:leading-tight",children:n})},b=n=>n&&(n.includes("```python")||/class\s+\w+:|def\s+\w+\(|import\s+\w+/.test(n));return e.jsxs("div",{className:"max-w-4xl mx-auto p-6 bg-gray-900 shadow-lg rounded-xl text-gray-100 print:bg-white print:text-black print:p-4",children:[e.jsx("div",{className:"flex justify-end mb-4 no-print",children:e.jsx(w,{targetId:"print-content",title:i.title,organizationDetails:g})}),e.jsxs("div",{id:"print-content",className:"print:leading-tight",children:[e.jsxs("div",{className:"text-center border-b border-gray-700 print:border-black pb-4 mb-6 print:pb-2 print:mb-3",children:[e.jsx("h1",{className:"text-2xl font-bold text-white print:text-black print:text-xl print:mb-1",children:i.title}),e.jsxs("p",{className:"text-sm text-gray-400 print:text-gray-600 print:text-xs",children:["Paper ID: ",i.paperId]}),e.jsxs("div",{className:"flex justify-between mt-2 text-sm text-gray-400 print:text-gray-600 print:text-xs print:mt-1",children:[e.jsxs("span",{children:["Duration: ",i.duration]}),e.jsxs("span",{children:["Total Marks: ",i.totalMarks]})]}),i.prerequisites&&e.jsx("div",{className:"mt-3 text-xs text-gray-500 print:text-gray-600 print:text-xs print:mt-1",children:e.jsxs("span",{children:["Prerequisites: ",i.prerequisites]})})]}),i.instructions&&e.jsxs("div",{className:"mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700 print:bg-white print:border-black print:shadow-none print:p-3 print:mb-3",children:[e.jsx("h3",{className:"text-md font-semibold text-yellow-400 print:text-black mb-2 print:text-sm print:mb-1",children:"Instructions:"}),e.jsx("ul",{className:"list-disc pl-5 text-sm text-gray-300 print:text-black print:text-xs space-y-1 print:space-y-0.5",children:i.instructions.map((n,s)=>e.jsx("li",{className:"print:text-black print:leading-tight",children:n},s))})]}),i.sections.map((n,s)=>e.jsxs("div",{className:"mb-8 print:mb-4",children:[e.jsxs("div",{className:"mb-3 print:mb-2",children:[e.jsxs("h2",{className:"text-lg font-semibold text-white print:text-black print:text-base",children:["Section ",n.section,": ",n.type]}),e.jsxs("p",{className:"text-sm text-gray-400 print:text-gray-600 print:text-xs",children:["(",n.totalQuestions," Questions × ",n.marksPerQuestion," Marks)"]}),n.description&&e.jsx("p",{className:"text-xs text-gray-500 print:text-gray-600 print:text-xs print:mt-0.5",children:n.description})]}),e.jsx("ol",{className:"list-decimal pl-5 space-y-6 print:space-y-2",children:n.questions.map((t,a)=>{const r=`${s}-${a}`,o=h[r],p=t.answer&&b(t.answer);return e.jsxs("li",{className:"space-y-2 print:space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-start gap-4",children:[e.jsx("div",{className:"text-gray-200 print:text-black flex-1 font-medium print:text-sm",children:f(t.q)}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-sm text-gray-400 print:text-gray-600 font-mono print:text-xs",children:["[",t.marks," marks]"]}),u&&e.jsx("button",{onClick:()=>m(s,a),className:"px-2 py-1 text-xs rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors no-print",children:o?"Hide Answer":"Show Answer"})]})]}),t.hint&&e.jsxs("div",{className:"question-hint no-print print:hidden text-xs text-gray-500 italic pl-4",children:["💡 Hint: ",t.hint]}),u&&o&&t.answer&&e.jsx("div",{className:`answer-content mt-3 p-4 rounded-lg border ${p?"bg-gray-850":"bg-gray-800"} print:bg-white border-gray-700 print:border-black print:p-2 print:mt-1`,children:e.jsxs("div",{className:"text-sm print:text-xs",children:[e.jsxs("div",{className:"text-emerald-400 print:text-black text-xs font-semibold mb-2 flex items-center gap-2 print:mb-1",children:[e.jsx("span",{children:"📝 Answer:"}),p&&e.jsx("span",{className:"text-blue-400 print:text-gray-600",children:"(Includes Python Code)"})]}),c(t.answer)]})})]},a)})})]},s)),e.jsxs("div",{className:"mt-8 pt-4 border-t border-gray-700 print:border-gray-300 text-center text-xs text-gray-500 print:text-gray-600 print:mt-4 print:pt-2",children:[e.jsxs("p",{children:["© ",new Date().getFullYear()," Python Question Paper - All Rights Reserved"]}),e.jsx("p",{className:"mt-1 print:mt-0.5",children:"Good Luck!"})]})]}),e.jsx("style",{jsx:!0,children:`
        @media print {
          .print\\:bg-white {
            background-color: white !important;
          }
          .print\\:text-black {
            color: black !important;
          }
          .print\\:text-gray-600 {
            color: #4b5563 !important;
          }
          .print\\:border-black {
            border-color: black !important;
          }
          .print\\:border-gray-300 {
            border-color: #d1d5db !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          body, div, p, li, span, h1, h2, h3, h4 {
            line-height: 1.2 !important;
          }
          li, .list-disc li {
            line-height: 1.15 !important;
            margin-bottom: 2px !important;
          }
          .mb-8 {
            margin-bottom: 0.75rem !important;
          }
          .space-y-6 > * + * {
            margin-top: 0.5rem !important;
          }
          p {
            margin-bottom: 0.25rem !important;
            line-height: 1.2 !important;
          }
          pre, code {
            background-color: #f3f4f6 !important;
            color: black !important;
            border: 1px solid #d1d5db !important;
            line-height: 1.2 !important;
            margin: 0.25rem 0 !important;
          }
          h1, h2, h3 {
            margin-bottom: 0.25rem !important;
            margin-top: 0.25rem !important;
          }
          .p-4 {
            padding: 0.5rem !important;
          }
          .p-6 {
            padding: 1rem !important;
          }
        }
      `})]})},k="PY-FUNC-TOPIC0-DEF",v="Topic 0: Function Definitions, Calling & Execution Flow Assessment",_="45 Mins",P=25,q="Python syntax, def statement, function invocation",T=["Answer all questions systematically","Include Python code snippets and call stacks where applicable","Assume Python 3.10+"],N=[{section:"A",type:"Short Conceptual Questions",marksPerQuestion:2,totalQuestions:5,description:"Fundamental theory & syntax (2 Marks each)",questions:[{q:"What is the purpose of the 'def' keyword in Python?",marks:2,answer:"The `def` keyword creates a user-defined function object and binds it to a specified identifier name in the current namespace.\n\n```python\ndef calculate_tax(gross_income):\n    return gross_income * 0.10\n```"},{q:"What is the difference between function definition time and function execution time?",marks:2,answer:"At definition time, Python parses the syntax, compiles the body into bytecode, and creates default argument objects. At execution time, a new local frame/stack is created, arguments are bound, and code lines run sequentially."},{q:"What happens if a function does not contain a 'return' statement?",marks:2,answer:"In Python, functions without an explicit `return` statement automatically return `None` upon reaching the end of the function body."},{q:"Why must a function be defined before it is called in Python?",marks:2,answer:"Because Python is an interpreted language that reads top-to-bottom. If you call `greet()` before its `def greet():` line is reached, Python raises a `NameError: name 'greet' is not defined`."},{q:"What is the 'pass' keyword used for inside a function body?",marks:2,answer:"The `pass` keyword acts as a syntactic null-statement placeholder, preventing IndentationError when designing stub functions.\n\n```python\ndef process_payroll(employee_id):\n    pass  # To be implemented later\n```"}]},{section:"B",type:"Descriptive & Code Tracing",marksPerQuestion:5,totalQuestions:3,description:"In-depth explanations and flow tracing (5 Marks each)",questions:[{q:"Explain the Python Call Stack and execution frame lifecycle with an example involving nested function calls.",marks:5,answer:`When a function is called, Python pushes a new stack frame onto the Call Stack containing local variables and bytecode instruction pointers. When the function returns, its frame is popped.

\`\`\`python
def first():
    print('First start')
    second()
    print('First end')

def second():
    print('Inside second')

first()
# Call Stack Order: main → first() → second() → pop second() → pop first()
\`\`\``},{q:"Explain Docstrings in Python functions. How are they accessed at runtime and in automated documentation tools?",marks:5,answer:`Docstrings are triple-quoted string literals placed as the very first statement inside a function body. They document parameters, returns, and purpose.

\`\`\`python
def compute_emi(principal, rate, tenure):
    """Calculates monthly loan EMI with compound factor."""
    return (principal * rate) / tenure

print(compute_emi.__doc__)
help(compute_emi)
\`\`\``},{q:"Write a complete modular function that accepts student marks in 3 subjects, computes percentage, and returns both percentage and distinction status.",marks:5,answer:`\`\`\`python
def evaluate_student(name, marks1, marks2, marks3):
    total = marks1 + marks2 + marks3
    percentage = (total / 300) * 100
    is_distinction = percentage >= 75.0
    
    return {
        "name": name,
        "percentage": round(percentage, 2),
        "distinction": is_distinction
    }

# Test Case
result = evaluate_student("Mamata", 88, 92, 85)
print(result) # {'name': 'Mamata', 'percentage': 88.33, 'distinction': True}
\`\`\``}]}],j={paperId:k,title:v,duration:_,totalMarks:P,prerequisites:q,instructions:T,sections:N},A={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};function $(){return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(d,{data:j,isLoggedIn:!0,organizationDetails:A})})}const Ie=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),C="PY-FUNC-TOPIC1-ARGS",M="Topic 1: Arguments: Positional, Keyword, Default & Required Assessment",I="45 Mins",E=25,S="Function arguments and parameter binding rules",D=["Answer all questions with code examples","Highlight mutable default argument traps","Assume Python 3.10+"],W=[{section:"A",type:"Short Conceptual Questions",marksPerQuestion:2,totalQuestions:5,description:"Fundamental parameter rules (2 Marks each)",questions:[{q:"What is the difference between a parameter and an argument?",marks:2,answer:"A **parameter** is the variable defined in the function signature header (`def f(a, b):`). An **argument** is the actual value passed to the function during invocation (`f(10, 20)`)."},{q:"Why must positional arguments always precede keyword arguments in a function call?",marks:2,answer:"Because Python resolves positional arguments left-to-right by slot index first. Placing a positional argument after a keyword argument raises `SyntaxError: positional argument follows keyword argument`."},{q:"What are keyword-only arguments and how are they defined using the bare '*' separator?",marks:2,answer:'Parameters listed after a bare `*` can only be passed by name (keyword), never positionally.\n\n```python\ndef connect(host, port, *, timeout=30):\n    pass\n\nconnect("localhost", 8080, timeout=10) # Valid\n# connect("localhost", 8080, 10) # ❌ TypeError\n```'},{q:"What are positional-only parameters and how are they indicated with the '/' symbol?",marks:2,answer:"Parameters before `/` can only be passed positionally and cannot be passed by keyword name (introduced in Python 3.8).\n\n```python\ndef square(x, /):\n    return x ** 2\n\nsquare(5) # Valid\n# square(x=5) # ❌ TypeError\n```"},{q:"Why is 'def append_item(item, lst=[])' dangerous in Python?",marks:2,answer:"Default argument expressions are evaluated once at function definition time, NOT at each call. A mutable default like `lst=[]` retains state across multiple calls, causing unintentional data accumulation."}]},{section:"B",type:"Descriptive & Code Tracing",marksPerQuestion:5,totalQuestions:3,description:"In-depth argument engineering (5 Marks each)",questions:[{q:"Explain the Mutable Default Argument Trap and show how to fix it using the 'None' sentinel pattern.",marks:5,answer:`\`\`\`python
# ❌ BUG: Shared list across all invocations
def add_order_buggy(item, cart=[]):
    cart.append(item)
    return cart

# ✔ FIX: None sentinel pattern
def add_order_fixed(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

print(add_order_fixed("Book"))  # ['Book']
print(add_order_fixed("Pen"))   # ['Pen'] (Clean independent list!)
\`\`\``},{q:"Write a user registration function demonstrating Required Positional, Optional Default, and Keyword-Only arguments with validations.",marks:5,answer:`\`\`\`python
def register_user(username, email, role="student", *, send_email=True, city="Kolkata"):
    user_profile = {
        "username": username,
        "email": email,
        "role": role,
        "city": city,
        "email_notifications": send_email
    }
    return user_profile

# Valid Invocations:
u1 = register_user("mamata", "mamata@jadavpur.edu")
u2 = register_user("debangshu", "debangshu@gmail.com", "admin", city="Barrackpore", send_email=False)
\`\`\``},{q:"Trace and explain the output of a function mixing positional, keyword, and default parameters.",marks:5,answer:`\`\`\`python
def compute(a, b=10, c=20):
    return a + b * c

print(compute(5))           # 5 + 10 * 20 = 205
print(compute(5, 2))        # 5 + 2 * 20 = 45
print(compute(5, c=2))      # 5 + 10 * 2 = 25
print(compute(c=5, a=2))    # 2 + 10 * 5 = 52
\`\`\``}]}],z={paperId:C,title:M,duration:I,totalMarks:E,prerequisites:S,instructions:D,sections:W},Q={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};function B(){return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(d,{data:z,isLoggedIn:!0,organizationDetails:Q})})}const Ee=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),O="PY-FUNC-TOPIC2-VARARGS",F="Topic 2: Variable-Length Arguments (*args & **kwargs) Assessment",U="45 Mins",L=25,H="*args tuple packing, **kwargs dictionary packing, argument unpacking",R=["Answer all questions with code examples","Trace tuple and dictionary unpacking patterns","Assume Python 3.10+"],G=[{section:"A",type:"Short Conceptual Questions",marksPerQuestion:2,totalQuestions:5,description:"Varargs theory and syntax (2 Marks each)",questions:[{q:"What data structure does *args collect extra arguments into?",marks:2,answer:"`*args` packs any number of extra positional arguments into an immutable **tuple**.\n\n```python\ndef demo(*args):\n    print(type(args)) # <class 'tuple'>\n```"},{q:"What data structure does **kwargs collect extra arguments into?",marks:2,answer:"`**kwargs` packs any number of extra keyword arguments into a mutable **dictionary**.\n\n```python\ndef demo(**kwargs):\n    print(type(kwargs)) # <class 'dict'>\n```"},{q:"What is the mandatory ordering of parameters when mixing standard, *args, and **kwargs?",marks:2,answer:"Standard Positional → `*args` (varargs) → Keyword-Only Parameters → `**kwargs` (keyword varargs).\n\n```python\ndef handler(req_id, *flags, timeout=30, **headers):\n    pass\n```"},{q:"What is argument unpacking using '*' and '**' at function call sites?",marks:2,answer:"`*iterable` unpacks sequence elements as positional arguments; `**dict` unpacks key-value pairs as keyword arguments.\n\n```python\nnums = [10, 20, 30]\nprint(*nums) # Unpacks to print(10, 20, 30)\n```"},{q:"Can you use different names instead of *args and **kwargs?",marks:2,answer:"Yes, `*` and `**` are the actual operators. While `*args` and `**kwargs` are universal PEP 8 conventions, `*values` and `**options` are syntactically valid."}]},{section:"B",type:"Descriptive & Code Tracing",marksPerQuestion:5,totalQuestions:3,description:"Variadic function engineering (5 Marks each)",questions:[{q:"Write a variadic mathematical aggregator function that accepts any count of numbers and optional operation keywords ('sum', 'mean', 'product').",marks:5,answer:`\`\`\`python
def aggregate_numbers(*numbers, op="sum", round_digits=2):
    if not numbers:
        return 0.0
    
    if op == "sum":
        res = sum(numbers)
    elif op == "mean":
        res = sum(numbers) / len(numbers)
    elif op == "product":
        res = 1
        for n in numbers: res *= n
    else:
        raise ValueError(f"Unsupported operation: {op}")
    
    return round(res, round_digits)

print(aggregate_numbers(10, 20, 30, 40, op="mean"))     # 25.0
print(aggregate_numbers(2, 3, 4, 5, op="product"))       # 120
\`\`\``},{q:"Explain how wrapper / decorator functions use *args and **kwargs for universal argument forwarding.",marks:5,answer:`\`\`\`python
def audit_logger(func):
    def wrapper(*args, **kwargs):
        print(f"[AUDIT] Calling {func.__name__} with args={args}, kwargs={kwargs}")
        result = func(*args, **kwargs) # Perfect forwarding!
        print(f"[AUDIT] {func.__name__} returned {result}")
        return result
    return wrapper

@audit_logger
def generate_bill(customer, items_count, discount=0.0):
    return f"Bill for {customer}: {items_count} items with {discount*100}% off"

generate_bill("Susmita", 5, discount=0.10)
\`\`\``},{q:"Demonstrate dictionary merging and configuration overriding using **kwargs and unpacking.",marks:5,answer:`\`\`\`python
def create_database_client(host="localhost", port=5432, **custom_options):
    default_config = {
        "host": host,
        "port": port,
        "ssl": True,
        "timeout": 30
    }
    # Override defaults with caller's custom kwargs
    final_config = {**default_config, **custom_options}
    return final_config

client = create_database_client(host="db.jadavpur.edu", timeout=60, pool_size=10)
print(client)
# {'host': 'db.jadavpur.edu', 'port': 5432, 'ssl': True, 'timeout': 60, 'pool_size': 10}
\`\`\``}]}],V={paperId:O,title:F,duration:U,totalMarks:L,prerequisites:H,instructions:R,sections:G},K={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};function Y(){return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(d,{data:V,isLoggedIn:!0,organizationDetails:K})})}const Se=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),X="PY-FUNC-TOPIC3-RETURNS",J="Topic 3: Return Values, NoneType Handling & Tuple Unpacking Assessment",Z="45 Mins",ee=25,ne="Return statement, None semantics, multiple return values, tuple unpacking",te=["Answer all questions systematically","Show tuple unpacking syntax and early return guard clauses","Assume Python 3.10+"],ae=[{section:"A",type:"Short Conceptual Questions",marksPerQuestion:2,totalQuestions:5,description:"Return mechanics & semantics (2 Marks each)",questions:[{q:"How does Python return multiple values from a single function?",marks:2,answer:"When multiple comma-separated values are listed in a `return` statement (`return a, b`), Python automatically packs them into a single **tuple**."},{q:"What is tuple unpacking at the call site?",marks:2,answer:"Assigning the returned tuple to multiple distinct variables in a single line:\n\n```python\nmin_val, max_val = find_extrema([10, 5, 20, 8])\n```"},{q:"What is the difference between 'return' and 'return None'?",marks:2,answer:"They are functionally identical. Both immediately terminate function execution and return `None` to the caller."},{q:"What is an Early Return / Guard Clause pattern?",marks:2,answer:"Returning immediately upon encountering invalid input or base conditions to avoid deeply nested `if/else` ladders.\n\n```python\ndef get_user(user_id):\n    if user_id <= 0: return None # Guard clause\n    # Main logic...\n```"},{q:"Why is 'if result is None:' preferred over 'if result == None:'?",marks:2,answer:"`None` is a unique singleton in Python. The `is` operator tests object identity in memory directly, which is faster, safer, and recommended by PEP 8."}]},{section:"B",type:"Descriptive & Code Tracing",marksPerQuestion:5,totalQuestions:3,description:"In-depth return value architecture (5 Marks each)",questions:[{q:"Write a robust statistical summary function that returns minimum, maximum, mean, and median using tuple packing and unpacking.",marks:5,answer:`\`\`\`python
import statistics

def calculate_dataset_stats(data):
    if not data:
        return None, None, None, None
    
    min_val = min(data)
    max_val = max(data)
    mean_val = statistics.mean(data)
    median_val = statistics.median(data)
    
    return min_val, max_val, mean_val, median_val

# Unpacking results cleanly
scores = [78, 85, 92, 64, 89, 95]
lo, hi, avg, med = calculate_dataset_stats(scores)
print(f"Low: {lo}, High: {hi}, Mean: {avg:.2f}, Median: {med}")
\`\`\``},{q:"Explain how returning dictionaries or dataclasses provides self-documenting APIs compared to large tuple returns.",marks:5,answer:`Returning tuples with 5+ values leads to positional confusion. Returning a dictionary or dataclass provides named keys:

\`\`\`python
def get_student_report(name, marks):
    return {
        "name": name,
        "total": sum(marks),
        "average": sum(marks) / len(marks),
        "passed": all(m >= 40 for m in marks)
    }

report = get_student_report("Mamata", [85, 90, 78])
print(f"{report['name']} Average: {report['average']}")
\`\`\``},{q:"Trace and explain the execution flow of a function containing multiple conditional return paths.",marks:5,answer:`\`\`\`python
def classify_admission_tier(cgpa, entrance_rank):
    if cgpa >= 9.0 and entrance_rank <= 100:
        return "Merit Scholar - Tier 1"
    if cgpa >= 8.0 or entrance_rank <= 500:
        return "Standard Admission - Tier 2"
    return "Waitlist - Tier 3"

print(classify_admission_tier(9.2, 50))   # Merit Scholar - Tier 1
print(classify_admission_tier(7.5, 200))  # Standard Admission - Tier 2
print(classify_admission_tier(6.5, 800))  # Waitlist - Tier 3
\`\`\``}]}],re={paperId:X,title:J,duration:Z,totalMarks:ee,prerequisites:ne,instructions:te,sections:ae},ie={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};function se(){return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(d,{data:re,isLoggedIn:!0,organizationDetails:ie})})}const De=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),oe="PY-FUNC-TOPIC4-LAMBDAS",le="Topic 4: Lambda Expressions & Higher-Order Functions Assessment",ce="45 Mins",pe=25,de="Anonymous lambda functions, map, filter, sorted key functions",ue=["Answer all questions systematically","Show functional programming paradigms with Python code","Assume Python 3.10+"],me=[{section:"A",type:"Short Conceptual Questions",marksPerQuestion:2,totalQuestions:5,description:"Lambda syntax & restrictions (2 Marks each)",questions:[{q:"What is an anonymous lambda function in Python?",marks:2,answer:"A lambda function is an inline, anonymous function defined without a `def` statement using the `lambda` keyword: `lambda params: expression`."},{q:"What are the structural limitations of a Python lambda compared to a 'def' function?",marks:2,answer:"Lambdas can only contain a **single expression** (not statements like `while`, `for`, `try/except`, or multi-line assignments), and implicitly return that expression's value."},{q:"What is a Higher-Order Function?",marks:2,answer:"A higher-order function is a function that either takes another function as an argument (e.g. `map()`, `filter()`, `sorted()`) or returns a function as its result."},{q:"How does 'sorted()' use a lambda as its 'key' parameter?",marks:2,answer:"The `key` function extracts a comparison criteria for each element before sorting.\n\n```python\nstudents = [('Mamata', 92), ('Debangshu', 85)]\nstudents.sort(key=lambda s: s[1], reverse=True)\n```"},{q:"Why does PEP 8 discourage assigning lambdas to variable names (e.g. 'f = lambda x: x*2')?",marks:2,answer:"Because `def f(x): return x*2` is more readable, provides proper traceback function names (`__name__`), and supports docstrings."}]},{section:"B",type:"Descriptive & Code Tracing",marksPerQuestion:5,totalQuestions:3,description:"Functional pipeline engineering (5 Marks each)",questions:[{q:"Demonstrate data transformation using map(), filter(), and list comprehensions side-by-side on student score records.",marks:5,answer:`\`\`\`python
marks = [45, 78, 92, 38, 85, 60]

# 1. Filter passing marks (>= 50)
passed_filter = list(filter(lambda m: m >= 50, marks))
passed_comp = [m for m in marks if m >= 50]

# 2. Add 5 bonus marks with map()
bonus_map = list(map(lambda m: min(m + 5, 100), passed_filter))
bonus_comp = [min(m + 5, 100) for m in passed_comp]

print("Filtered Passed:", passed_comp) # [78, 92, 85, 60]
print("With Bonus:    ", bonus_comp)  # [83, 97, 90, 65]
\`\`\``},{q:"Write a multi-attribute sorting pipeline using lambdas to sort employee records first by department (ascending) then by salary (descending).",marks:5,answer:`\`\`\`python
employees = [
    {"name": "Mamata", "dept": "IT", "salary": 85000},
    {"name": "Debangshu", "dept": "HR", "salary": 65000},
    {"name": "Susmita", "dept": "IT", "salary": 95000},
    {"name": "Abhronila", "dept": "HR", "salary": 72000}
]

# Sort key tuple: (dept, -salary) for dual-criteria sorting
employees.sort(key=lambda e: (e["dept"], -e["salary"]))

for emp in employees:
    print(f"{emp['dept']:<4} | {emp['name']:<10} | ₹{emp['salary']:,}")
\`\`\``},{q:"Explain how functools.reduce() works with lambda expressions to compute cumulative aggregates.",marks:5,answer:`\`\`\`python
from functools import reduce

numbers = [1, 2, 3, 4, 5]
# Computes factorial: (((1*2)*3)*4)*5
factorial = reduce(lambda acc, x: acc * x, numbers, 1)
print("Factorial of 5:", factorial) # 120

# Finding maximum element with reduce
max_val = reduce(lambda a, b: a if a > b else b, [14, 88, 23, 95, 42])
print("Max Value:", max_val) # 95
\`\`\``}]}],ge={paperId:oe,title:le,duration:ce,totalMarks:pe,prerequisites:de,instructions:ue,sections:me},he={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};function fe(){return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(d,{data:ge,isLoggedIn:!0,organizationDetails:he})})}const We=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})),be="PY-FUNC-TOPIC5-SCOPE",ye="Topic 5: Variable Scope, LEGB Rule & Lifetime Analysis Assessment",xe="45 Mins",we=25,ke="Local, Enclosing, Global, Built-in namespaces, global, nonlocal",ve=["Answer all questions systematically","Trace namespace lookups and scope bindings","Assume Python 3.10+"],_e=[{section:"A",type:"Short Conceptual Questions",marksPerQuestion:2,totalQuestions:5,description:"LEGB Scope & Namespace Rules (2 Marks each)",questions:[{q:"What is the LEGB Rule for variable name resolution in Python?",marks:2,answer:"Python resolves identifiers by searching scopes in order:\n1. **L**ocal (inside current function)\n2. **E**nclosing (outer enclosing functions / closures)\n3. **G**lobal (module level)\n4. **B**uilt-in (Python builtins like `len`, `range`)"},{q:"What is the purpose of the 'global' keyword?",marks:2,answer:"The `global` keyword declares that a variable inside a function body refers to the module-level global namespace, allowing assignment/mutation of global state."},{q:"What is the purpose of the 'nonlocal' keyword?",marks:2,answer:"The `nonlocal` keyword allows an inner function in a closure to modify a variable bound in the nearest enclosing (outer) function's scope."},{q:"Why does 'UnboundLocalError' occur when assigning to a variable that exists globally?",marks:2,answer:"If a variable is assigned anywhere inside a function, Python marks it as local for the *entire* function scope. Referencing it before the assignment line raises `UnboundLocalError`."},{q:"What is variable shadowing in Python?",marks:2,answer:"When a local variable is given the same name as a global or built-in identifier (e.g. `list = [1, 2]`), shadowing and temporarily hiding the outer definition."}]},{section:"B",type:"Descriptive & Code Tracing",marksPerQuestion:5,totalQuestions:3,description:"Namespace & closure engineering (5 Marks each)",questions:[{q:"Demonstrate closures and state retention using the 'nonlocal' keyword to build a stateful bank account balance tracker.",marks:5,answer:`\`\`\`python
def create_bank_account(initial_balance):
    balance = initial_balance  # Enclosing state
    
    def transaction(amount, transaction_type="deposit"):
        nonlocal balance
        if transaction_type == "deposit":
            balance += amount
        elif transaction_type == "withdraw":
            if amount > balance:
                return f"Insufficient funds! Balance: ₹{balance:,.2f}"
            balance -= amount
        return f"Transaction Successful. Current Balance: ₹{balance:,.2f}"
    
    return transaction

# Independent account closures for Mamata and Debangshu
mamata_acc = create_bank_account(10000)
print(mamata_acc(5000, "deposit"))   # Current Balance: ₹15,000.00
print(mamata_acc(2000, "withdraw"))  # Current Balance: ₹13,000.00
\`\`\``},{q:"Trace and explain the UnboundLocalError bug and show two ways to properly resolve it.",marks:5,answer:`\`\`\`python
# ❌ BUG:
counter = 10
def increment_buggy():
    # Python marks 'counter' local because of +=, so print fails!
    counter += 1 # UnboundLocalError: local variable 'counter' referenced before assignment

# ✔ FIX 1: Explicit global declaration
def increment_global():
    global counter
    counter += 1
    return counter

# ✔ FIX 2: Pure functional style (passing and returning value)
def increment_pure(val):
    return val + 1
\`\`\``},{q:"Explain the lifetime of local variables compared to global variables in terms of memory and garbage collection.",marks:5,answer:"Local variables exist only during the execution of their stack frame. Once the function returns, its frame is popped and local variables are decremented in reference count and collected by GC. Global variables persist in the module namespace until program exit."}]}],ze={paperId:be,title:ye,duration:xe,totalMarks:we,prerequisites:ke,instructions:ve,sections:_e},Pe="PYTHON-FUNCTIONS-50-SET-01",qe="Python Programming - Functions (50 Marks)",Te="1.5 Hours",Ne=50,je="Basic Python syntax, variables, data types, loops, and conditionals",Ae=["All questions are compulsory","Write Python code where required","Assume Python 3.8+","Proper indentation and comments may carry partial marks"],$e=[{section:"A",type:"Short Answer",marksPerQuestion:2,totalQuestions:5,description:"Answer in 2-3 lines",questions:[{q:"What is a function in Python? Write the syntax for defining a function with one parameter.",marks:2,answer:"A function is a reusable block of code that performs a specific task. It helps in modularity and code reuse.\n\n```python\ndef my_function(param):\n    # function body\n    return result\n```"},{q:"Distinguish between function declaration and function calling with an example.",marks:2,answer:`Function declaration defines the function (using def), while function calling executes it.

\`\`\`python
def greet():          # declaration
    print("Hello")

greet()               # calling
\`\`\``},{q:"What are default parameter values? Provide a suitable example.",marks:2,answer:`Default parameters are assigned a default value that is used if the caller does not supply a value for that argument.

\`\`\`python
def power(base, exp=2):
    return base ** exp

print(power(3))    # uses exp=2 → 9
print(power(3, 3)) # overrides → 27
\`\`\``},{q:"Explain the difference between *args and **kwargs in function definitions.",marks:2,answer:`*args collects extra positional arguments as a tuple, while **kwargs collects extra keyword arguments as a dictionary.

\`\`\`python
def demo(*args, **kwargs):
    print(args)   # tuple
    print(kwargs) # dict

demo(1,2,3, name="Alice", age=25)
\`\`\``},{q:"What is a lambda function? Write a lambda that returns the square of a number.",marks:2,answer:"A lambda is an anonymous, single‑expression function defined using the `lambda` keyword.\n\n```python\nsquare = lambda x: x ** 2\nprint(square(5))  # 25\n```"}]},{section:"B",type:"Descriptive",marksPerQuestion:5,totalQuestions:4,description:"Explain with examples",questions:[{q:"Explain the different types of arguments in Python functions: positional, keyword, default, and required. Provide examples for each.",marks:5,answer:`**1. Positional arguments** – must be passed in the correct order:
\`\`\`python
def add(a, b): return a + b
add(3, 5)
\`\`\`

**2. Keyword arguments** – passed by parameter name, order doesn't matter:
\`\`\`python
add(b=5, a=3)
\`\`\`

**3. Default arguments** – have a default value; can be omitted:
\`\`\`python
def greet(name, msg="Hello"):
    print(f"{msg}, {name}")
greet("Alice")          # Hello, Alice
greet("Bob", "Hi")      # Hi, Bob
\`\`\`

**4. Required arguments** – have no default; must be provided by the caller:
\`\`\`python
# 'name' is required, 'msg' is default
def show(name, msg="Hi"):
    print(name, msg)
show("John")  # 'name' is required
\`\`\`

All argument types can be mixed, but positional must come before keyword/default.`},{q:"Explain variable‑length arguments (*args and **kwargs) with a complete example. Also demonstrate unpacking arguments in function calls using * and **.",marks:5,answer:`*args collects extra positional arguments as a tuple; **kwargs collects extra keyword arguments as a dictionary.

\`\`\`python
def summarize(*args, **kwargs):
    print("Positional args:", args)
    print("Keyword args:", kwargs)

summarize(10, 20, 30, name="Python", version=3.9)
\`\`\`

**Unpacking in function calls:**
\`\`\`python
def multiply(a, b, c):
    return a * b * c

# Unpack list/tuple
nums = [2, 3, 4]
print(multiply(*nums))   # 24

# Unpack dictionary
data = {'a':2, 'b':3, 'c':5}
print(multiply(**data))  # 30
\`\`\`

**Practical use:**
\`\`\`python
def log(level, *messages, **metadata):
    print(f"[{level}]", *messages)
    for key, value in metadata.items():
        print(f"  {key}: {value}")

log("INFO", "User logged in", "IP:192.168.1.1", user="Alice", time="10:00")
\`\`\``},{q:"Explain the return statement in Python. How can a function return multiple values? What happens if a function does not have a return statement?",marks:5,answer:`The \`return\` statement exits a function and optionally passes back a value to the caller.

**Returning multiple values:**
Python returns multiple values as a tuple, which can be unpacked.
\`\`\`python
def get_stats(numbers):
    return min(numbers), max(numbers), sum(numbers)/len(numbers)

min_val, max_val, avg = get_stats([10, 20, 30])
print(min_val, max_val, avg)  # 10 30 20.0
\`\`\`

**Function without return:**
If no return statement is executed, the function returns \`None\`.
\`\`\`python
def greet(name):
    print(f"Hello {name}")

result = greet("Alice")
print(result)  # None
\`\`\`

\`None\` is a singleton object representing absence of a value. It evaluates to \`False\` in boolean contexts.`},{q:"Explain local and global scope in Python. How does the 'global' keyword work? Provide an example demonstrating variable lifetime and namespace.",marks:5,answer:`**Local scope:** Variables defined inside a function are local to that function.
**Global scope:** Variables defined at the top level of a module are global.

\`\`\`python
global_var = 10   # global scope

def my_func():
    local_var = 5   # local scope
    print(global_var)   # can read global
    # global_var = 20   # would create a local variable, not modify global

def modify_global():
    global global_var   # declare intent to modify global
    global_var = 20

my_func()
modify_global()
print(global_var)  # 20
\`\`\`

**Lifetime:**
- Global variables exist from module load until program end.
- Local variables exist only while the function is executing; they are destroyed when the function returns.

**Namespace concept:**
Python uses LEGB rule: Local → Enclosing → Global → Built-in.
\`\`\`python
x = "global"
def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print(x)   # local
    inner()
    print(x)       # enclosing
outer()
print(x)           # global
\`\`\`

Use \`nonlocal\` to modify variables in enclosing (nested) scopes.`}]},{section:"C",type:"Programming",marksPerQuestion:10,totalQuestions:2,description:"Write complete Python programs",questions:[{q:"Write a Python program that defines a function `process_numbers(*args, **kwargs)`. The function should:\n- Accept any number of positional numbers (args) and keyword arguments (kwargs).\n- Calculate and return the sum of all positional numbers.\n- If a keyword argument `multiplier` is present, multiply the sum by that multiplier.\n- If `round_to` is present, round the result to that many decimal places.\n- Demonstrate the function with at least three different calls, including unpacking of a list and a dictionary.",marks:10,hint:"Use *args for numbers, **kwargs for options",answer:`\`\`\`python
def process_numbers(*args, **kwargs):
    """
    Sum all positional numbers, apply multiplier and rounding based on kwargs.
    """
    total = sum(args)
    
    if 'multiplier' in kwargs:
        total *= kwargs['multiplier']
    
    if 'round_to' in kwargs:
        total = round(total, kwargs['round_to'])
    
    return total

# Demonstration
print("1.", process_numbers(10, 20, 30))                     # 60
print("2.", process_numbers(1, 2, 3, 4, multiplier=2))       # (1+2+3+4)*2 = 20
print("3.", process_numbers(5, 7, 2.5, multiplier=1.5, round_to=1))  # (14.5)*1.5=21.75 → 21.8

# Unpacking examples
num_list = [100, 200, 300]
options = {'multiplier': 0.1, 'round_to': 2}
print("4.", process_numbers(*num_list, **options))           # (600)*0.1=60.0 → 60.00

# Mixed unpacking
num_tuple = (2, 4, 6)
print("5.", process_numbers(1, *num_tuple, multiplier=3))    # (1+2+4+6)*3=39
\`\`\``},{q:"Write a Python function `calculate(a, b, operation)` that takes two numbers and a string operation ('add', 'subtract', 'multiply', 'divide'). The function should perform the requested operation and return the result. If an invalid operation is given, return `None`. Then write a main program that:\n- Asks the user for two numbers and an operation.\n- Calls the function and prints the result (or an error message if operation is invalid).\n- Also demonstrate calling the function with keyword arguments (e.g., `calculate(b=5, a=3, operation='add')`).",marks:10,hint:"Use if-elif-else; handle division by zero by returning 'Error: Division by zero'.",answer:`\`\`\`python
def calculate(a, b, operation):
    """Performs basic arithmetic and returns result or None for invalid op."""
    if operation == 'add':
        return a + b
    elif operation == 'subtract':
        return a - b
    elif operation == 'multiply':
        return a * b
    elif operation == 'divide':
        if b == 0:
            return 'Error: Division by zero'
        return a / b
    else:
        return None

# Main program
if __name__ == "__main__":
    # User input
    try:
        x = float(input("Enter first number: "))
        y = float(input("Enter second number: "))
        op = input("Enter operation (add/subtract/multiply/divide): ").strip().lower()
        
        result = calculate(x, y, op)
        
        if result is None:
            print("Invalid operation!")
        else:
            print(f"Result: {result}")
    except ValueError:
        print("Please enter valid numbers.")
    
    # Demonstration of keyword arguments
    print("\\nKeyword argument demo:")
    res = calculate(b=10, a=20, operation='subtract')
    print(f"20 - 10 = {res}")
\`\`\``}]}],Qe={paperId:Pe,title:qe,duration:Te,totalMarks:Ne,prerequisites:je,instructions:Ae,sections:$e};export{d as P,Ie as T,Qe as a,w as b,Ee as c,Se as d,De as e,We as f,ze as p};
