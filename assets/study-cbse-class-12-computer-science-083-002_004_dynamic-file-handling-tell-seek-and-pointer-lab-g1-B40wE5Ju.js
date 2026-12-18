import{b as i,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as o,P as l,T as d}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as c}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{E as p,b as x,s as m,u}from"./vendor-icons-DglONwLN.js";import"./study-python-001_003_operators-and-expressions-g0-BMAnqb_0.js";import"./vendor-monaco-BTXDUMke.js";import"./vendor-prism-BM9Myt4o.js";const f=[{id:1,question:"Does calling f.tell() move the file pointer?",options:["Yes, advances by 1","No, it only returns current offset","Resets cursor to 0","Moves to EOF"],correctAnswer:1,explanation:"tell() is purely read-only inspection and never alters the cursor location.",hint:"Read-only status check."},{id:2,question:'Given b"COMPUTER", f.seek(3); f.read(2); what does f.tell() print?',options:["3","4","5","6"],correctAnswer:2,explanation:'f.seek(3) moves to index 3 ("P"). f.read(2) reads 2 bytes ("PU"), leaving cursor at 3 + 2 = 5.',hint:"3 + 2 = 5."},{id:3,question:'Given "CS083\\nEXAM" (10 bytes in text/ASCII), if f.seek(6) runs, what does f.read(4) output?',options:['"CS08"','"EXAM"','"\\nEXA"','""'],correctAnswer:1,explanation:'Indices: C(0) S(1) 0(2) 8(3) 3(4) \\n(5) E(6) X(7) A(8) M(9). Starting at byte 6 reads "EXAM".',hint:"\\n is index 5, so E starts at index 6."}],h=`CBSE CLASS XII CS (083) - TOPIC 5 MASTER CHEAT SHEET\r
=========================================================\r
Quick Dry-Run Rules for Board Exams:\r
\r
1. Remember 0-based byte indexing: spaces " " and "\\n" count as bytes!\r
2. On Windows, "\\n" in text mode translates to "\\r\\n" on disk; in binary mode ('rb'), each char in b"..." = 1 byte.\r
3. Dry-Run Checklist:\r
   [Step 1] Start cursor at 0 (unless 'a'/'a+' -> EOF).\r
   [Step 2] Every f.read(n) advances cursor by +n.\r
   [Step 3] f.seek(k, 0) sets cursor = k.\r
   [Step 4] f.seek(k, 1) sets cursor = cursor + k (binary mode).\r
   [Step 5] f.seek(-k, 2) sets cursor = total_bytes - k (binary mode).\r
   [Step 6] f.tell() prints cursor WITHOUT moving it!\r
`,b=`# Topic 5: CBSE Class XII CS (083) Exam Output Prediction Practice\r
# Suppose poem.txt contains: "CODING IN PYTHON IS FUN" (23 characters)\r
\r
with open("poem.txt", "w") as f:\r
    f.write("CODING IN PYTHON IS FUN")\r
\r
with open("poem.txt", "rb") as f:\r
    print("A:", f.read(6))        # b'CODING' -> ptr = 6\r
    print("B:", f.tell())         # 6\r
    f.seek(4, 1)                  # ptr = 6 + 4 = 10\r
    print("C:", f.read(6))        # b'PYTHON' -> ptr = 16\r
    f.seek(-3, 2)                 # 23 - 3 = 20\r
    print("D:", f.read())         # b'FUN'    -> ptr = 23\r
    f.seek(0)                     # rewind to 0\r
    print("E:", f.tell())         # 0\r
`,g=[{q:`1. File "alpha.txt" stores "ABCDEFGH". Predict output:
f = open("alpha.txt", "r")
f.seek(3)
print(f.read(2), f.tell())`,a:`DE 5
Explanation: seek(3) lands on index 3 ("D"). Reading 2 chars gives "DE" and advances pointer to 3 + 2 = 5.`},{q:`2. Binary file "bin.dat" stores b"0123456789". Predict output:
f = open("bin.dat", "rb")
f.seek(-4, 2)
print(f.read(3))`,a:`b'678'
Explanation: Length = 10. 10 - 4 = byte 6 ("6"). Reading 3 bytes returns b'678'.`},{q:`3. Binary file "msg.dat" stores b"PYTHON3". Predict output:
f = open("msg.dat", "rb")
f.read(5)
f.seek(-3, 1)
print(f.tell(), f.read(2))`,a:`2 b'TH'
Explanation: read(5) puts cursor at 5. seek(-3, 1) jumps 5 - 3 = 2. f.tell() is 2; f.read(2) reads indices 2,3 = b'TH'.`},{q:`4. File "greet.txt" contains "HI" (2 bytes). What prints?
f = open("greet.txt", "a+")
print(f.tell())
f.seek(0)
print(f.read())`,a:`2
HI
Explanation: In "a+" mode cursor starts at EOF (2). Then f.seek(0) rewinds cursor to read "HI".`}];function C(){const[r,n]=i.useState({}),a=s=>n(t=>({...t,[s]:!t[s]}));return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-950 via-indigo-950/40 to-slate-950 border border-indigo-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Dynamic File Handling · Topic 5"}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3",children:"CBSE Board Exam Practice: Output Tracing & Master Cheat Sheet"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed",children:["Test your ",e.jsx("code",{children:"tell()"})," and ",e.jsx("code",{children:"seek()"})," tracing speed with classic CBSE 1-mark and 2-mark dry-run challenges. Click ",e.jsx("strong",{children:"Show Answer"})," to check your trace!"]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:g.map((s,t)=>e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3",children:[e.jsx("pre",{className:"bg-slate-900 p-3 rounded-xl font-mono text-xs text-sky-300 whitespace-pre-wrap leading-relaxed",children:s.q}),e.jsxs("button",{onClick:()=>a(t),className:"px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer",children:[r[t]?e.jsx(p,{size:13}):e.jsx(x,{size:13}),e.jsx("span",{children:r[t]?"Hide Answer":"Show Answer"})]}),r[t]&&e.jsx("pre",{className:"bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-xl font-mono text-xs text-emerald-200 whitespace-pre-wrap leading-relaxed",children:s.a})]},t))}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(m,{size:18,className:"text-indigo-400"})," Complete Tracing Verification Script"]}),e.jsx(c,{fileModule:b,title:"cbse_seek_tell_output_lab.py",highlightLines:[7,8,9,10,11,13]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 flex items-start gap-3 text-xs text-slate-300",children:[e.jsx(u,{size:18,className:"text-sky-400 shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-sky-300 block mb-1",children:"Exam Tip:"}),"Draw small numbered boxes (`0, 1, 2, ...`) in rough work when tracing ",e.jsx("code",{children:"seek()"}),"/",e.jsx("code",{children:"tell()"}),"! Never forget that spaces and ",e.jsx("code",{children:"\\n"})," also occupy byte positions."]})]}),e.jsx(o,{title:"Board Exam Output Quiz – tell() & seek()",questions:f}),e.jsx(l,{content:h,title:"Master Cheat Sheet – tell() & seek()",downloadFileName:"topic5_master_cheat_sheet.txt"}),e.jsx(d,{note:"Master these dry-run questions and binary in-place updates (pos = f.tell() before pickle.load()) — you'll score full marks effortlessly in File Handling! — Sukanta Hui"})]})})}export{C as default};
