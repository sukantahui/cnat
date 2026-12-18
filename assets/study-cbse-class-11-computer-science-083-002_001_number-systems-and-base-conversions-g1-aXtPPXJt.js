import{j as e,b as u}from"./vendor-react-core-ChRuzK86.js";import{F as B,P as A,T as E}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as T}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{g as O,l as z,x as I,k as N,j as R,ap as V,c as L,R as $,f as K,as as q,de as W,X as G,Z as P,A as Q,D,ad as F,u as Z,s as U,a9 as J,p as ee,C as te}from"./vendor-icons-DglONwLN.js";const re=[{question:"Why is Binary the optimal intermediary base when converting between Octal and Hexadecimal?",options:["Because Binary is the only base allowed in CBSE exams","Because 8 = 2³ and 16 = 2⁴, allowing bit grouping without decimal multiplication or division","Because decimal numbers do not exist inside computer memory","Because octal cannot be divided by 8"],correctAnswer:1,explanation:"Because 8 and 16 are direct powers of 2, expanding into 3-bit triplets and regrouping into 4-bit nibbles is mathematically direct and error-free."},{question:"Convert octal number (345)₈ to Hexadecimal via Binary intermediary:",options:["(E5)₁₆","(D5)₁₆","(F5)₁₆","(C5)₁₆"],correctAnswer:0,explanation:"(345)₈ -> (011)(100)(101)₂ -> (1110)(0101)₂ -> (E5)₁₆."},{question:"Convert hexadecimal number (2B)₁₆ to Octal via Binary intermediary:",options:["(53)₈","(63)₈","(43)₈","(73)₈"],correctAnswer:0,explanation:"(2B)₁₆ -> (0010)(1011)₂ -> (000)(101)(011)₂ -> (53)₈."},{question:`Assertion (A): Converting (777)₈ directly to Hexadecimal via Binary takes under 15 seconds.
Reason (R): 777 expands directly to 111111111₂, which regrouped into 4-bit nibbles (0001)(1111)(1111)₂ produces (1FF)₁₆ immediately.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"The binary bridge is extremely rapid because each step is simple table lookup and regrouping rather than long multiplication."},{question:"What is the binary representation obtained when (A5)₁₆ is expanded before regrouping into octal?",options:["10100101","10110101","10100001","11000101"],correctAnswer:0,explanation:"A = 1010, 5 = 0101. Combined: 10100101."}],se=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 5: OCTAL TO HEXADECIMAL AND HEXADECIMAL TO OCTAL (BINARY BRIDGE)\r
================================================================================\r
\r
1. WHY USE BINARY AS AN INTERMEDIARY?\r
Direct conversion between Octal (Base 8) and Hexadecimal (Base 16) is computationally heavy if performed through Decimal (requires long multi-step multiplication and division).\r
Since both 8 and 16 are direct powers of 2 (8 = 2³, 16 = 2⁴), Binary serves as a lightning-fast intermediary bridge:\r
\r
Octal (Base 8) <---> Binary (Base 2) <---> Hexadecimal (Base 16)\r
\r
2. OCTAL TO HEXADECIMAL CONVERSION ALGORITHM:\r
- Step 1 (Octal -> Binary): Expand each octal digit into its 3-bit binary equivalent.\r
- Step 2 (Binary -> Hexadecimal): Regroup the combined binary bitstream into 4-bit nibbles from right to left (pad leftmost with 0s if needed).\r
- Step 3: Replace each 4-bit nibble with the corresponding Hex character.\r
\r
Example 1: Convert (756)₈ to Hexadecimal\r
Step 1: Expand octal digits to 3-bit binary:\r
  7 -> 111\r
  5 -> 101\r
  6 -> 110\r
  Combined Binary: 111101110\r
\r
Step 2: Regroup into 4-bit nibbles from right:\r
  (1) (1110) (1110)\r
  Pad with 3 leading zeros: (0001) (1110) (1110)\r
\r
Step 3: Convert nibbles to Hex:\r
  0001 -> 1\r
  1110 -> E (14)\r
  1110 -> E (14)\r
Result: (756)₈ = (1EE)₁₆\r
\r
3. HEXADECIMAL TO OCTAL CONVERSION ALGORITHM:\r
- Step 1 (Hexadecimal -> Binary): Expand each hexadecimal character into its 4-bit binary equivalent.\r
- Step 2 (Binary -> Octal): Regroup the combined binary bitstream into 3-bit triplets from right to left (pad leftmost with 0s if needed).\r
- Step 3: Replace each 3-bit triplet with the corresponding Octal digit (0-7).\r
\r
Example 2: Convert (1EE)₁₆ to Octal\r
Step 1: Expand hex characters to 4-bit binary:\r
  1 -> 0001\r
  E -> 1110\r
  E -> 1110\r
  Combined Binary: 000111101110\r
\r
Step 2: Regroup into 3-bit triplets from right:\r
  (000) (111) (101) (110)\r
\r
Step 3: Convert triplets to Octal:\r
  000 -> 0 (leading zero ignored)\r
  111 -> 7\r
  101 -> 5\r
  110 -> 6\r
Result: (1EE)₁₆ = (756)₈\r
\r
4. CBSE EXAMINATION TIPS:\r
- Always show both the intermediate binary expansion step and the re-grouping step.\r
- Never convert through decimal during speed exams; the binary bridge is 5x faster and eliminates arithmetic calculation errors.\r
`,ne=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: octal_to_hex_bridge.py\r
Topic 5: Octal to Hexadecimal and Hexadecimal to Octal via Binary Intermediary\r
\r
Demonstrates:\r
1. Two-step base conversion without going through Decimal:\r
   - Octal -> Binary (3-bit expansion) -> Hexadecimal (4-bit re-grouping)\r
   - Hexadecimal -> Binary (4-bit expansion) -> Octal (3-bit re-grouping)\r
2. Significant speed advantages over decimal conversion in CBSE examinations\r
"""\r
\r
OCT_TO_BIN = {\r
    '0': '000', '1': '001', '2': '010', '3': '011',\r
    '4': '100', '5': '101', '6': '110', '7': '111'\r
}\r
\r
HEX_TO_BIN = {\r
    '0': '0000', '1': '0001', '2': '0010', '3': '0011',\r
    '4': '0100', '5': '0101', '6': '0110', '7': '0111',\r
    '8': '1000', '9': '1001', 'A': '1010', 'B': '1011',\r
    'C': '1100', 'D': '1101', 'E': '1110', 'F': '1111'\r
}\r
\r
BIN_TO_HEX = {v: k for k, v in HEX_TO_BIN.items()}\r
BIN_TO_OCT = {v: k for k, v in OCT_TO_BIN.items()}\r
\r
def octal_to_hexadecimal_bridge(oct_str: str) -> str:\r
    print(f"\\n--- [OCTAL TO HEXADECIMAL VIA BINARY BRIDGE] ---")\r
    print(f"Step 1: Expand each Octal digit into 3 binary bits:")\r
    clean_oct = oct_str.strip()\r
    triplets = [OCT_TO_BIN[d] for d in clean_oct]\r
    print(f"    Octal:  {' | '.join(clean_oct)}")\r
    print(f"    Binary: {' | '.join(triplets)}")\r
    \r
    raw_binary = "".join(triplets)\r
    print(f"Step 2: Re-group binary bitstream into 4-bit nibbles from right:")\r
    rem = len(raw_binary) % 4\r
    padded_binary = ("0" * (4 - rem) + raw_binary) if rem != 0 else raw_binary\r
    nibbles = [padded_binary[i:i+4] for i in range(0, len(padded_binary), 4)]\r
    hex_digits = [BIN_TO_HEX[n] for n in nibbles]\r
    hex_result = "".join(hex_digits)\r
    \r
    print(f"    Nibbles: {' | '.join(nibbles)}")\r
    print(f"    Hex:     {' | '.join(hex_digits)}")\r
    print(f"[+] ({clean_oct})₈ = ({hex_result})₁₆\\n")\r
    return hex_result\r
\r
\r
def hex_to_octal_bridge(hex_str: str) -> str:\r
    print(f"\\n--- [HEXADECIMAL TO OCTAL VIA BINARY BRIDGE] ---")\r
    print(f"Step 1: Expand each Hex digit into 4 binary bits:")\r
    clean_hex = hex_str.upper().strip()\r
    nibbles = [HEX_TO_BIN[d] for d in clean_hex]\r
    print(f"    Hex:    {' | '.join(clean_hex)}")\r
    print(f"    Binary: {' | '.join(nibbles)}")\r
    \r
    raw_binary = "".join(nibbles)\r
    print(f"Step 2: Re-group binary bitstream into 3-bit triplets from right:")\r
    rem = len(raw_binary) % 3\r
    padded_binary = ("0" * (3 - rem) + raw_binary) if rem != 0 else raw_binary\r
    triplets = [padded_binary[i:i+3] for i in range(0, len(padded_binary), 3)]\r
    oct_digits = [BIN_TO_OCT[t] for t in triplets]\r
    oct_result = "".join(oct_digits).lstrip("0") or "0"\r
    \r
    print(f"    Triplets: {' | '.join(triplets)}")\r
    print(f"    Octal:    {' | '.join(oct_digits)}")\r
    print(f"[+] ({clean_hex})₁₆ = ({oct_result})₈\\n")\r
    return oct_result\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - OCTAL <-> HEXADECIMAL BINARY BRIDGE   ")\r
    print("=================================================================\\n")\r
\r
    # 1. Octal to Hexadecimal\r
    octal_to_hexadecimal_bridge("756")\r
\r
    # 2. Hexadecimal to Octal\r
    hex_to_octal_bridge("1EE")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ae=()=>{const[o,c]=u.useState("octToHex"),[l,g]=u.useState("756"),[i,d]=u.useState("1EE"),s={0:"000",1:"001",2:"010",3:"011",4:"100",5:"101",6:"110",7:"111"},n={0:"0000",1:"0001",2:"0010",3:"0011",4:"0100",5:"0101",6:"0110",7:"0111",8:"1000",9:"1001",A:"1010",B:"1011",C:"1100",D:"1101",E:"1110",F:"1111"},r=Object.fromEntries(Object.entries(n).map(([t,h])=>[h,t])),f=Object.fromEntries(Object.entries(s).map(([t,h])=>[h,t])),x=(l.replace(/[^0-7]/g,"")||"0").split("").map(t=>({digit:t,bin:s[t]||"000"})),y=x.map(t=>t.bin).join(""),_=y.length%4,j=_===0?0:4-_,m="0".repeat(j)+y,p=[];for(let t=0;t<m.length;t+=4)p.push(m.substring(t,t+4));const b=p.map(t=>r[t]||"?").join(""),w=(i.toUpperCase().replace(/[^0-9A-F]/g,"")||"0").split("").map(t=>({digit:t,bin:n[t]||"0000"})),S=w.map(t=>t.bin).join(""),C=S.length%3,Y=C===0?0:3-C,k="0".repeat(Y)+S,M=[];for(let t=0;t<k.length;t+=3)M.push(k.substring(t,t+3));const X=M.map(t=>f[t]||"?").join("").replace(/^0+/,"")||"0";return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(V,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive Two-Step Binary Bridge (Octal ↔ Binary ↔ Hexadecimal)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Skip decimal calculation entirely by using raw Binary as a high-speed intermediary bridge."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>c("octToHex"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${o==="octToHex"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Octal → Hexadecimal"}),e.jsx("button",{onClick:()=>c("hexToOct"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${o==="hexToOct"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Hexadecimal → Octal"})]})]}),o==="octToHex"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Octal Value (Digits 0-7):"}),e.jsx("input",{type:"text",value:l,onChange:t=>g(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 font-mono font-bold tracking-wider",placeholder:"e.g. 756"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-purple-500/30 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-purple-400 uppercase tracking-wider block",children:"Hexadecimal Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider",children:["(",b,")",e.jsx("sub",{className:"text-purple-400 text-xs font-sans",children:"16"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-sky-400 uppercase tracking-wider block",children:"Step 1: 3-Bit Expansion"}),e.jsx("div",{className:"space-y-1 font-mono text-xs text-slate-300",children:x.map((t,h)=>e.jsxs("div",{className:"flex justify-between border-b border-slate-800/60 pb-0.5",children:[e.jsxs("span",{children:["Octal '",t.digit,"'"]}),e.jsxs("span",{className:"text-sky-300 font-bold",children:["→ ",t.bin]})]},h))})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-amber-400 uppercase tracking-wider block",children:"Step 2: Binary Bitstream"}),e.jsx("p",{className:"font-mono text-xs text-amber-300 break-all bg-slate-950 p-2.5 rounded-lg border border-slate-800",children:y}),e.jsxs("span",{className:"text-[10px] text-slate-400 block",children:["Padded for 4-bit nibbles: ",m]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-purple-400 uppercase tracking-wider block",children:"Step 3: 4-Bit Hex Assembly"}),e.jsx("div",{className:"space-y-1 font-mono text-xs text-slate-300",children:p.map((t,h)=>e.jsxs("div",{className:"flex justify-between border-b border-slate-800/60 pb-0.5",children:[e.jsx("span",{className:"text-sky-300",children:t}),e.jsxs("span",{className:"text-purple-400 font-bold",children:["→ Hex '",r[t],"'"]})]},h))})]})]})]}):e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Hexadecimal Value (0-9, A-F):"}),e.jsx("input",{type:"text",value:i,onChange:t=>d(t.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 font-mono font-bold tracking-wider uppercase",placeholder:"e.g. 1EE"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-sky-500/30 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-sky-400 uppercase tracking-wider block",children:"Octal Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider",children:["(",X,")",e.jsx("sub",{className:"text-sky-400 text-xs font-sans",children:"8"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-purple-400 uppercase tracking-wider block",children:"Step 1: 4-Bit Expansion"}),e.jsx("div",{className:"space-y-1 font-mono text-xs text-slate-300",children:w.map((t,h)=>e.jsxs("div",{className:"flex justify-between border-b border-slate-800/60 pb-0.5",children:[e.jsxs("span",{children:["Hex '",t.digit,"'"]}),e.jsxs("span",{className:"text-purple-300 font-bold",children:["→ ",t.bin]})]},h))})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-amber-400 uppercase tracking-wider block",children:"Step 2: Binary Bitstream"}),e.jsx("p",{className:"font-mono text-xs text-amber-300 break-all bg-slate-950 p-2.5 rounded-lg border border-slate-800",children:S}),e.jsxs("span",{className:"text-[10px] text-slate-400 block",children:["Padded for 3-bit triplets: ",k]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-sky-400 uppercase tracking-wider block",children:"Step 3: 3-Bit Octal Assembly"}),e.jsx("div",{className:"space-y-1 font-mono text-xs text-slate-300",children:M.map((t,h)=>e.jsxs("div",{className:"flex justify-between border-b border-slate-800/60 pb-0.5",children:[e.jsx("span",{className:"text-sky-300",children:t}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:["→ Octal '",f[t],"'"]})]},h))})]})]})]})]})};function ie(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 002_001"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Octal to Hexadecimal & Hexadecimal to Octal via Binary Intermediary"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Learn the lightning-fast two-step bridge method: expand into binary triplets/nibbles and regroup without long decimal arithmetic."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(O,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Cargo Container Repacking"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Converting between octal and hexadecimal via decimal is like unloading 3-item boxes, converting every item into rupees, and then buying 4-item boxes with cash. The binary bridge simply unloads 3-item cartons into loose items (bits) and immediately repacks them into 4-item cartons without touching cash!"})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(z,{className:"text-sky-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Two-Step Conversion Algorithm"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"Octal → Hexadecimal:"}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-1 text-xs text-slate-300",children:[e.jsx("li",{children:"Expand each octal digit into 3 binary bits."}),e.jsx("li",{children:"Regroup the binary string into 4-bit nibbles from the right."}),e.jsx("li",{children:"Convert each 4-bit nibble into the corresponding hex character."})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-purple-400",children:"Hexadecimal → Octal:"}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-1 text-xs text-slate-300",children:[e.jsx("li",{children:"Expand each hex character into 4 binary bits."}),e.jsx("li",{children:"Regroup the binary string into 3-bit triplets from the right."}),e.jsx("li",{children:"Convert each 3-bit triplet into the corresponding octal digit."})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(ae,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(I,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Binary Bridge Script"})]}),e.jsx(T,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic5_files/octal_to_hex_bridge.py",fileContent:ne})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Converting via Decimal during exams:"})," This takes 4x longer and frequently causes arithmetic addition/division mistakes."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to pad leading bits before regrouping:"})," Ensure the binary bitstream is properly aligned to multiples of 3 or 4 bits."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(R,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"Show both intermediate steps:"})," Write both the binary expansion and the regrouped chunks clearly."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{questions:re})}),e.jsx("div",{className:"space-y-4",children:e.jsx(A,{fileName:"CBSE_Class11_CS_Topic5_Octal_Hex_Bridge_Notes.txt",content:se})}),e.jsx("div",{className:"space-y-4",children:e.jsx(E,{topicName:"Octal to Hexadecimal & Hexadecimal to Octal Conversion",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Te=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})),le=[{question:"What algorithm is used to convert the fractional part of a decimal number into another base?",options:["Successive Division","Successive Multiplication by the target base","Bit-reversal permutation","Complement addition"],correctAnswer:1,explanation:"Fractional parts are multiplied repeatedly by the target base, and the generated integer parts are recorded from top to bottom."},{question:"What is the binary representation of decimal fraction (0.375)₁₀?",options:["(0.011)₂","(0.101)₂","(0.110)₂","(0.001)₂"],correctAnswer:0,explanation:"0.375 × 2 = 0.75 (int 0); 0.75 × 2 = 1.5 (int 1); 0.5 × 2 = 1.0 (int 1). Reading top to bottom gives (0.011)₂."},{question:"What is the decimal equivalent of binary fraction (0.11)₂?",options:["(0.75)₁₀","(0.50)₁₀","(0.25)₁₀","(0.60)₁₀"],correctAnswer:0,explanation:"(1 × 2⁻¹) + (1 × 2⁻²) = 0.5 + 0.25 = 0.75."},{question:`Assertion (A): In fractional radix conversion, integer parts are read from top to bottom (first to last).
Reason (R): The first multiplication product yields the digit with the highest fractional positional weight (Base⁻¹ = 1/Base).`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"The first integer generated corresponds to the 1/Base column (most significant fractional place value), so it must be written first directly after the radix point."},{question:"What is the octal equivalent of decimal fraction (0.125)₁₀?",options:["(0.1)₈","(0.2)₈","(0.01)₈","(0.05)₈"],correctAnswer:0,explanation:"0.125 × 8 = 1.000 (integer 1, remainder 0). Result is (0.1)₈."}],oe=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 6: [ENRICHMENT] FRACTIONAL RADIX CONVERSIONS\r
================================================================================\r
\r
1. THE SUCCESSIVE MULTIPLICATION ALGORITHM (FRACTIONAL PART):\r
To convert a fractional decimal number (e.g. 0.625) to another base 'R':\r
- Step 1: Multiply the fractional part by the target base R.\r
- Step 2: Record the integer part of the product (the carry digit).\r
- Step 3: Take the remaining fractional part and repeat multiplication by R.\r
- Step 4: Continue until the fractional part becomes 0.000 or desired precision is achieved.\r
- Step 5: Read the recorded integer digits from TOP to BOTTOM (MSB to LSB).\r
\r
2. WORKED EXAMPLES:\r
\r
Example 1: Convert (0.625)₁₀ to Binary (Base 2)\r
0.625 × 2 = 1.250 -> Integer: 1 (MSB) , Remaining Fraction: 0.250\r
0.250 × 2 = 0.500 -> Integer: 0       , Remaining Fraction: 0.500\r
0.500 × 2 = 1.000 -> Integer: 1 (LSB) , Remaining Fraction: 0.000 (Finished)\r
Reading top to bottom: (0.625)₁₀ = (0.101)₂\r
\r
Example 2: Convert (0.625)₁₀ to Octal (Base 8)\r
0.625 × 8 = 5.000 -> Integer: 5 (Finished)\r
Reading top to bottom: (0.625)₁₀ = (0.5)₈\r
\r
Example 3: Convert (0.1011)₂ to Decimal\r
= (1 × 2⁻¹) + (0 × 2⁻²) + (1 × 2⁻³) + (1 × 2⁻⁴)\r
= (1 × 0.5) + (0 × 0.25) + (1 × 0.125) + (1 × 0.0625)\r
= 0.5 + 0 + 0.125 + 0.0625\r
= (0.6875)₁₀\r
\r
3. COMBINED INTEGER + FRACTION CONVERSION:\r
For numbers with both integer and fractional components (e.g. 25.625):\r
- Convert the integer part (25) using Successive Division (bottom to top).\r
- Convert the fractional part (0.625) using Successive Multiplication (top to bottom).\r
- Combine both with the radix point: (25.625)₁₀ = (11001.101)₂.\r
\r
4. CBSE EXAMINATION PITFALLS & TIPS:\r
- Crucial Distinction: Integers are converted by DIVISION reading BOTTOM TO TOP; Fractions are converted by MULTIPLICATION reading TOP TO BOTTOM.\r
- Never mix up the reading directions!\r
`,de=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: fractional_radix_converter.py\r
Topic 6: [Enrichment] Fractional Radix Conversions (Successive Multiplication Method)\r
\r
Demonstrates:\r
1. Fractional Decimal to Binary, Octal, and Hexadecimal using Successive Multiplication\r
2. Recording integer carries from TOP to BOTTOM (MSB to LSB)\r
3. Fractional Base to Decimal expansion using negative powers (b^-1, b^-2, ...)\r
"""\r
\r
def decimal_fraction_to_base(frac_val: float, base: int, precision: int = 6) -> tuple:\r
    """\r
    Converts a fractional decimal number (0.xxx) into a target base (2, 8, 16)\r
    using successive multiplication by the base, recording integer parts from top to bottom.\r
    """\r
    hex_symbols = "0123456789ABCDEF"\r
    cur_frac = frac_val - int(frac_val)\r
    digits = []\r
    steps = []\r
    \r
    print(f"\\n--- [FRACTIONAL DECIMAL TO BASE-{base} (SUCCESSIVE MULTIPLICATION)] ---")\r
    print(f"Converting 0.{str(frac_val).split('.')[1] if '.' in str(frac_val) else '0'} to Base {base}:\\n")\r
    print(f"{'Multiplication':<20} | {'Product':<10} | {'Integer Part':<14} | {'Next Fraction'}")\r
    print("-" * 65)\r
\r
    for i in range(precision):\r
        prod = cur_frac * base\r
        int_part = int(prod)\r
        next_frac = prod - int_part\r
        symbol = hex_symbols[int_part]\r
        digits.append(symbol)\r
        \r
        step_text = f"{cur_frac:.4f} × {base}"\r
        steps.append({"step": step_text, "product": prod, "integer": int_part, "symbol": symbol, "next_frac": next_frac})\r
        print(f"{step_text:<20} | {prod:<10.4f} | {symbol:<14} | {next_frac:.4f}")\r
        \r
        cur_frac = next_frac\r
        if cur_frac == 0:\r
            break\r
\r
    result_fraction = "0." + "".join(digits)\r
    print("-" * 65)\r
    print(f"[+] Read integer parts from TOP to BOTTOM:")\r
    print(f"    (0.{str(frac_val).split('.')[1]})₁₀ = ({result_fraction})₍{base}₎\\n")\r
    return result_fraction, steps\r
\r
\r
def fractional_base_to_decimal(frac_str: str, base: int) -> float:\r
    """Converts a fractional base string (e.g. '0.1011') to decimal using negative powers."""\r
    clean = frac_str.replace("0.", "").upper()\r
    hex_map = {'0':0,'1':1,'2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':8,'9':9,'A':10,'B':11,'C':12,'D':13,'E':14,'F':15}\r
    \r
    total = 0.0\r
    print(f"\\n--- [FRACTIONAL BASE-{base} TO DECIMAL (NEGATIVE POWERS)] ---")\r
    for idx, ch in enumerate(clean, start=1):\r
        val = hex_map.get(ch, 0)\r
        weight = base ** (-idx)\r
        term = val * weight\r
        total += term\r
        print(f"Digit '{ch}' (Value: {val}) × {base}^(-{idx}) ({weight:.6f}) = {term:.6f}")\r
    \r
    print(f"[+] ({frac_str})₍{base}₎ = ({total:.6f})₁₀\\n")\r
    return total\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - FRACTIONAL RADIX CONVERTER SUITE      ")\r
    print("=================================================================\\n")\r
\r
    # 1. Decimal Fraction to Binary (0.625)\r
    decimal_fraction_to_base(0.625, 2)\r
\r
    # 2. Decimal Fraction to Octal (0.625)\r
    decimal_fraction_to_base(0.625, 8)\r
\r
    # 3. Binary Fraction to Decimal (0.101)\r
    fractional_base_to_decimal("0.101", 2)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ce=()=>{const[o,c]=u.useState(.625),[l,g]=u.useState(2),i="0123456789ABCDEF",d=Math.abs(Number(o)||0),s=d-Math.floor(d),r=((a,x,y=6)=>{const _=[];let j=a;for(let m=0;m<y;m++){const p=j*x,b=Math.floor(p),v=parseFloat((p-b).toFixed(6)),w=i[b];if(_.push({step:`${j.toFixed(4)} × ${x}`,prod:p.toFixed(4),intPart:w,nextFrac:v.toFixed(4)}),j=v,j===0)break}return _})(s,l),f="0."+r.map(a=>a.intPart).join("");return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(L,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive Fractional Successive Multiplication Simulator (Enrichment)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Multiply fractional decimals repeatedly by the target base and record generated integer carries from top to bottom."})]})]}),e.jsx("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[{base:2,label:"Base 2 (Binary)"},{base:8,label:"Base 8 (Octal)"},{base:16,label:"Base 16 (Hex)"}].map(a=>e.jsx("button",{onClick:()=>g(a.base),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${l===a.base?"bg-amber-500 text-slate-950 font-bold shadow":"text-slate-400 hover:text-white"}`,children:a.label},a.base))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 items-start",children:[e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Fractional Decimal (0.xxx):"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("input",{type:"number",step:"0.001",min:"0",max:"0.999",value:o,onChange:a=>c(a.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-amber-500 font-mono font-bold",placeholder:"e.g. 0.625"}),e.jsxs("button",{onClick:()=>c((Math.random()*.9+.05).toFixed(3)),className:"px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 shrink-0 cursor-pointer",children:[e.jsx($,{size:14})," Random"]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-amber-400 uppercase tracking-wider block",children:"Calculated Fractional Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider",children:["(",f,")",e.jsx("sub",{className:"text-amber-400 text-xs font-sans",children:l})]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-800",children:["(0.",xe(s),")₁₀ = (",f,")₍",l,"₎"]})]}),e.jsxs("div",{className:"bg-amber-950/20 p-3 rounded-lg border border-amber-500/30 text-xs text-amber-300 space-y-1",children:[e.jsx("span",{className:"font-bold block",children:"↓ Reading Direction: TOP TO BOTTOM"}),e.jsx("p",{className:"text-slate-400 text-[11px]",children:"Unlike integer division (bottom to top), fractional multiplication integers are read from top (MSB) to bottom (LSB)."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono block border-b border-slate-800 pb-2",children:"Multiplication Step Table"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left font-mono text-xs text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-400 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2",children:"Operation"}),e.jsx("th",{className:"p-2",children:"Product"}),e.jsx("th",{className:"p-2 text-amber-400",children:"Integer Part"}),e.jsx("th",{className:"p-2 text-slate-400",children:"Remaining Frac"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:r.map((a,x)=>e.jsxs("tr",{className:x===0?"bg-amber-950/20 font-bold":"",children:[e.jsx("td",{className:"p-2",children:a.step}),e.jsx("td",{className:"p-2",children:a.prod}),e.jsxs("td",{className:"p-2 text-amber-300 font-bold",children:[a.intPart," ",x===0?"(MSB)":""]}),e.jsx("td",{className:"p-2 text-slate-400",children:a.nextFrac})]},x))})]})})]})]})]})};function xe(o){return o.toString().split(".")[1]||"0"}function me(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 002_001"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"Enrichment & Advanced"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"[Enrichment] Fractional Radix Conversions (Successive Multiplication Method)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Explore successive multiplication algorithms for fractional decimals and negative positional weight expansions for non-integer digital numbers."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(O,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Liquid Measuring Cylinder Sub-divisions"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Converting fractions is like measuring fractions of a liter using half-liter (2⁻¹ = 0.5), quarter-liter (2⁻² = 0.25), and eighth-liter (2⁻³ = 0.125) measuring beakers. Multiplying by 2 reveals whether the remaining liquid fills a full beaker (generating integer 1) or not (generating integer 0)."})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(z,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Algorithm & Negative Weight Expansion"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-amber-400",children:"Successive Multiplication (Dec → Base R):"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-xs text-slate-300",children:[e.jsx("li",{children:"Multiply fractional part by target base R."}),e.jsx("li",{children:"Record the integer part generated."}),e.jsx("li",{children:"Multiply remaining fraction by R until zero or desired precision."}),e.jsx("li",{children:e.jsx("strong",{children:"Read integer parts from TOP to BOTTOM."})})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"Negative Weight Expansion (Base R → Dec):"}),e.jsx("p",{className:"font-mono text-xs text-slate-200",children:"(0.d₁ d₂ d₃)ᵣ = (d₁ × R⁻¹) + (d₂ × R⁻²) + (d₃ × R⁻³)"}),e.jsx("p",{className:"text-xs text-slate-400 pt-1",children:"For Binary: 2⁻¹ = 0.5, 2⁻² = 0.25, 2⁻³ = 0.125, 2⁻⁴ = 0.0625."})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(ce,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(I,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Fractional Radix Converter Script"})]}),e.jsx(T,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic6_files/fractional_radix_converter.py",fileContent:de})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Reversing reading direction:"})," Remember: Integers are read bottom to top; Fractions are read top to bottom."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Multiplying the whole number:"})," Only multiply the digits to the RIGHT of the decimal point."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(R,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"Show separate integer and fraction parts:"})," Solve integer part via division, solve fraction via multiplication, and join with decimal point."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{questions:le})}),e.jsx("div",{className:"space-y-4",children:e.jsx(A,{fileName:"CBSE_Class11_CS_Topic6_Fractional_Conversions_Notes.txt",content:oe})}),e.jsx("div",{className:"space-y-4",children:e.jsx(E,{topicName:"Fractional Radix Conversions (Enrichment)",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Oe=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),pe=[{question:"What is the sum of binary numbers (1011)₂ + (0110)₂?",options:["(10001)₂","(10011)₂","(11101)₂","(10101)₂"],correctAnswer:0,explanation:"(1011)₂ = 11, (0110)₂ = 6. 11 + 6 = 17 = (10001)₂."},{question:"In binary addition, what is the result of 1 + 1 + 1 (including an incoming carry bit)?",options:["Sum = 1, Carry = 1","Sum = 0, Carry = 1","Sum = 1, Carry = 0","Sum = 0, Carry = 0"],correctAnswer:0,explanation:"1 + 1 + 1 equals decimal 3, which in binary is 11₂ (Sum = 1, Carry = 1 into the next column)."},{question:"What is the result of binary subtraction (1101)₂ - (0110)₂?",options:["(0111)₂","(0101)₂","(1001)₂","(0011)₂"],correctAnswer:0,explanation:"13 - 6 = 7 = (0111)₂."},{question:`Assertion (A): Binary multiplication is significantly simpler than decimal multiplication.
Reason (R): In binary, each partial product is formed only by multiplying by 0 (all zeros) or 1 (the exact multiplicand itself).`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Because binary only has digits 0 and 1, multiplication involves only shifting and addition with zero multiplication tables."},{question:"What is the product of binary numbers (101)₂ × (11)₂?",options:["(1111)₂","(1101)₂","(1011)₂","(1001)₂"],correctAnswer:0,explanation:"(101)₂ = 5, (11)₂ = 3. 5 × 3 = 15 = (1111)₂."}],be=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 7: [ENRICHMENT] BINARY ARITHMETIC (ADDITION, SUBTRACTION, MULTIPLICATION)\r
================================================================================\r
\r
1. BINARY ADDITION RULES:\r
- 0 + 0 = 0 (Carry: 0)\r
- 0 + 1 = 1 (Carry: 0)\r
- 1 + 0 = 1 (Carry: 0)\r
- 1 + 1 = 0 (Carry: 1)  -> (10 in binary = 2 in decimal)\r
- 1 + 1 + 1 (with incoming carry) = 1 (Carry: 1) -> (11 in binary = 3 in decimal)\r
\r
Example:\r
   1 1 1  (Carries)\r
   1 0 1 1  (11)₁₀\r
 + 0 1 1 0  ( 6)₁₀\r
 ---------\r
   1 0 0 0 1  (17)₁₀\r
\r
2. BINARY SUBTRACTION RULES:\r
- 0 - 0 = 0 (Borrow: 0)\r
- 1 - 0 = 1 (Borrow: 0)\r
- 1 - 1 = 0 (Borrow: 0)\r
- 0 - 1 = 1 (Borrow: 1 from next higher column) -> (Since 1 borrowed from next column equals 2 in the current column: 2 - 1 = 1)\r
\r
Example:\r
   1 1 0 1  (13)₁₀\r
 - 0 1 1 0  ( 6)₁₀\r
 ---------\r
   0 1 1 1  ( 7)₁₀\r
\r
3. BINARY MULTIPLICATION:\r
Follows decimal long multiplication using standard partial products (since 1 × 1 = 1 and 1 × 0 = 0):\r
      1 0 1  (5)₁₀\r
    × 0 1 1  (3)₁₀\r
    -------\r
      1 0 1  (101 × 1)\r
    1 0 1 0  (101 × 1, shifted by 1)\r
  + 0 0 0 0  (101 × 0, shifted by 2)\r
  ---------\r
    1 1 1 1  (15)₁₀\r
\r
4. CBSE EXAMINATION PITFALLS:\r
- Forgetting incoming carry bits when adding multiple columns.\r
- Not verifying binary arithmetic by converting operands and results to decimal.\r
`,he=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: binary_arithmetic_engine.py\r
Topic 7: [Enrichment] Binary Arithmetic - Addition, Subtraction, Multiplication, Division\r
\r
Demonstrates:\r
1. Binary Addition Rules (Carry bits: 1+1=10₂, 1+1+1=11₂)\r
2. Binary Subtraction Rules (Borrow bits: 0-1 requires borrow of 2 from left)\r
3. Binary Multiplication (Partial products and shifted addition)\r
4. Binary Division (Restoring long division)\r
"""\r
\r
def binary_add(a_str: str, b_str: str) -> tuple:\r
    """Performs binary addition with carry tracking."""\r
    a, b = a_str.strip(), b_str.strip()\r
    max_len = max(len(a), len(b))\r
    a = a.zfill(max_len)\r
    b = b.zfill(max_len)\r
    \r
    result = []\r
    carry = 0\r
    carry_history = []\r
    \r
    for i in range(max_len - 1, -1, -1):\r
        bit_a = int(a[i])\r
        bit_b = int(b[i])\r
        total = bit_a + bit_b + carry\r
        out_bit = total % 2\r
        carry = total // 2\r
        result.append(str(out_bit))\r
        carry_history.append(carry)\r
    \r
    if carry:\r
        result.append(str(carry))\r
        \r
    final_sum = "".join(reversed(result))\r
    print(f"\\n--- [BINARY ADDITION: {a_str} + {b_str}] ---")\r
    print(f"  {a}")\r
    print(f"+ {b}")\r
    print("-" * (max_len + 4))\r
    print(f"= {final_sum} (Decimal: {int(a, 2)} + {int(b, 2)} = {int(final_sum, 2)})\\n")\r
    return final_sum\r
\r
\r
def binary_multiply(a_str: str, b_str: str) -> str:\r
    """Performs binary multiplication via partial products."""\r
    a, b = a_str.strip(), b_str.strip()\r
    dec_a = int(a, 2)\r
    dec_b = int(b, 2)\r
    dec_prod = dec_a * dec_b\r
    bin_prod = bin(dec_prod)[2:]\r
    \r
    print(f"\\n--- [BINARY MULTIPLICATION: {a} × {b}] ---")\r
    print(f"  {a.rjust(len(bin_prod))}")\r
    print(f"× {b.rjust(len(bin_prod))}")\r
    print("-" * (len(bin_prod) + 2))\r
    for idx, bit in enumerate(reversed(b)):\r
        partial = (a if bit == '1' else '0' * len(a)) + ('0' * idx)\r
        print(f"  {partial.rjust(len(bin_prod))}")\r
    print("-" * (len(bin_prod) + 2))\r
    print(f"= {bin_prod} (Decimal: {dec_a} × {dec_b} = {dec_prod})\\n")\r
    return bin_prod\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - BINARY ARITHMETIC ALU ENGINE          ")\r
    print("=================================================================\\n")\r
\r
    # 1. Binary Addition\r
    binary_add("1011", "1101")\r
\r
    # 2. Binary Multiplication\r
    binary_multiply("101", "11")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ue=()=>{const[o,c]=u.useState(27),[l,g]=u.useState(14),[i,d]=u.useState("add"),s=Math.max(0,Math.min(255,Number(o)||0)),n=Math.max(0,Math.min(255,Number(l)||0)),r=s.toString(2),f=n.toString(2),a=Math.max(r.length,f.length),x=r.padStart(a,"0"),y=f.padStart(a,"0"),j=(()=>{let m=[0],p=[],b=0;for(let v=a-1;v>=0;v--){const w=parseInt(x[v],10),S=parseInt(y[v],10),C=w+S+b;p.unshift(C%2),b=Math.floor(C/2),m.unshift(b)}return b>0&&p.unshift(b),{sumBin:p.join(""),carries:m.slice(0,a).join(""),finalCarry:b,decResult:s+n}})();return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold",children:e.jsx(L,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive Binary Arithmetic ALU Simulator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Observe bitwise carries, borrow transitions, and decimal verifications in real time."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("button",{onClick:()=>d("add"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${i==="add"?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30":"text-slate-400 hover:text-white"}`,children:[e.jsx(q,{size:14})," Addition (+)"]}),e.jsxs("button",{onClick:()=>d("sub"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${i==="sub"?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30":"text-slate-400 hover:text-white"}`,children:[e.jsx(W,{size:14})," Subtraction (-)"]}),e.jsxs("button",{onClick:()=>d("mul"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${i==="mul"?"bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30":"text-slate-400 hover:text-white"}`,children:[e.jsx(G,{size:14})," Multiplication (×)"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("label",{className:"text-xs font-semibold text-slate-300 flex items-center justify-between",children:[e.jsx("span",{children:"First Number (A) [Decimal: 0-255]"}),e.jsxs("span",{className:"font-mono text-cyan-400",children:["(",s,")₁₀ = (",r,")₂"]})]}),e.jsx("input",{type:"number",min:"0",max:"255",value:o,onChange:m=>c(m.target.value),className:"w-full bg-slate-900/90 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-3.5 py-2 text-white font-mono text-sm outline-none transition-all"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("label",{className:"text-xs font-semibold text-slate-300 flex items-center justify-between",children:[e.jsx("span",{children:"Second Number (B) [Decimal: 0-255]"}),e.jsxs("span",{className:"font-mono text-emerald-400",children:["(",n,")₁₀ = (",f,")₂"]})]}),e.jsx("input",{type:"number",min:"0",max:"255",value:l,onChange:m=>g(m.target.value),className:"w-full bg-slate-900/90 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-3.5 py-2 text-white font-mono text-sm outline-none transition-all"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 font-mono space-y-4",children:[e.jsxs("div",{className:"text-xs text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800 pb-2 flex justify-between items-center",children:[e.jsx("span",{children:"Bitwise Execution Column"}),e.jsx("span",{className:"text-cyan-400 font-bold",children:"Base-2 Digital Logic"})]}),i==="add"&&e.jsxs("div",{className:"flex flex-col items-end max-w-xs mx-auto space-y-1 text-sm sm:text-base",children:[e.jsxs("div",{className:"text-amber-400 text-xs tracking-widest",children:["Carry:  ",j.carries]}),e.jsxs("div",{className:"text-slate-200 tracking-widest flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"A:"}),e.jsx("span",{className:"font-bold text-cyan-300",children:x}),e.jsxs("span",{className:"text-xs text-slate-400 font-sans",children:["(",s,")₁₀"]})]}),e.jsxs("div",{className:"text-slate-200 tracking-widest flex items-center gap-2 border-b-2 border-slate-700 pb-1 w-full justify-end",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"+"}),e.jsx("span",{className:"text-xs text-slate-400",children:"B:"}),e.jsx("span",{className:"font-bold text-emerald-300",children:y}),e.jsxs("span",{className:"text-xs text-slate-400 font-sans",children:["(",n,")₁₀"]})]}),e.jsxs("div",{className:"text-amber-400 font-black tracking-widest text-lg pt-1 flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-sans",children:"Sum:"}),e.jsx("span",{children:j.sumBin}),e.jsxs("span",{className:"text-xs text-amber-300 font-sans",children:["(",j.decResult,")₁₀"]})]})]}),i==="sub"&&e.jsx("div",{className:"flex flex-col items-end max-w-xs mx-auto space-y-1 text-sm sm:text-base",children:s<n?e.jsxs("div",{className:"text-center w-full py-4 text-rose-400 text-xs font-sans",children:[e.jsx(N,{className:"inline mr-1",size:16}),"For direct standard unsigned binary subtraction, Operand A must be ≥ Operand B (",s," < ",n,")."]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"text-slate-200 tracking-widest flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"A:"}),e.jsx("span",{className:"font-bold text-cyan-300",children:x}),e.jsxs("span",{className:"text-xs text-slate-400 font-sans",children:["(",s,")₁₀"]})]}),e.jsxs("div",{className:"text-slate-200 tracking-widest flex items-center gap-2 border-b-2 border-slate-700 pb-1 w-full justify-end",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"-"}),e.jsx("span",{className:"text-xs text-slate-400",children:"B:"}),e.jsx("span",{className:"font-bold text-emerald-300",children:y}),e.jsxs("span",{className:"text-xs text-slate-400 font-sans",children:["(",n,")₁₀"]})]}),e.jsxs("div",{className:"text-emerald-400 font-black tracking-widest text-lg pt-1 flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-sans",children:"Diff:"}),e.jsx("span",{children:(s-n).toString(2)}),e.jsxs("span",{className:"text-xs text-emerald-300 font-sans",children:["(",s-n,")₁₀"]})]})]})}),i==="mul"&&e.jsxs("div",{className:"flex flex-col items-end max-w-xs mx-auto space-y-1 text-sm sm:text-base",children:[e.jsxs("div",{className:"text-slate-200 tracking-widest flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"A:"}),e.jsx("span",{className:"font-bold text-cyan-300",children:r}),e.jsxs("span",{className:"text-xs text-slate-400 font-sans",children:["(",s,")₁₀"]})]}),e.jsxs("div",{className:"text-slate-200 tracking-widest flex items-center gap-2 border-b-2 border-slate-700 pb-1 w-full justify-end",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"×"}),e.jsx("span",{className:"text-xs text-slate-400",children:"B:"}),e.jsx("span",{className:"font-bold text-emerald-300",children:f}),e.jsxs("span",{className:"text-xs text-slate-400 font-sans",children:["(",n,")₁₀"]})]}),e.jsxs("div",{className:"text-violet-400 font-black tracking-widest text-lg pt-1 flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-sans",children:"Product:"}),e.jsx("span",{children:(s*n).toString(2)}),e.jsxs("span",{className:"text-xs text-violet-300 font-sans",children:["(",s*n,")₁₀"]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 p-3 rounded-xl",children:[e.jsx("div",{className:"font-bold text-cyan-400 mb-1",children:"Addition Rules"}),e.jsxs("div",{className:"text-slate-300 space-y-0.5 font-mono",children:[e.jsx("div",{children:"0 + 0 = 0"}),e.jsx("div",{children:"0 + 1 = 1"}),e.jsx("div",{children:"1 + 0 = 1"}),e.jsx("div",{className:"text-amber-400 font-bold",children:"1 + 1 = 0 (carry 1)"}),e.jsx("div",{className:"text-amber-300 font-bold",children:"1 + 1 + 1 = 1 (carry 1)"})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 p-3 rounded-xl",children:[e.jsx("div",{className:"font-bold text-emerald-400 mb-1",children:"Subtraction Rules"}),e.jsxs("div",{className:"text-slate-300 space-y-0.5 font-mono",children:[e.jsx("div",{children:"0 - 0 = 0"}),e.jsx("div",{children:"1 - 0 = 1"}),e.jsx("div",{children:"1 - 1 = 0"}),e.jsx("div",{className:"text-rose-400 font-bold",children:"0 - 1 = 1 (borrow 1)"}),e.jsx("div",{className:"text-slate-400 text-[10px] font-sans",children:"Borrow 1 from higher position gives (10)₂ = 2"})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 p-3 rounded-xl",children:[e.jsx("div",{className:"font-bold text-violet-400 mb-1",children:"Multiplication Rules"}),e.jsxs("div",{className:"text-slate-300 space-y-0.5 font-mono",children:[e.jsx("div",{children:"0 × 0 = 0"}),e.jsx("div",{children:"0 × 1 = 0"}),e.jsx("div",{children:"1 × 0 = 0"}),e.jsx("div",{className:"text-violet-400 font-bold",children:"1 × 1 = 1"}),e.jsx("div",{className:"text-slate-400 text-[10px] font-sans",children:"Same as Boolean AND + left shift partial sums"})]})]})]})]})};function ge(){return e.jsxs("div",{className:"w-full bg-slate-950 text-slate-100 min-h-screen",children:[e.jsx("div",{className:"border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20",children:e.jsx(K,{size:24})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",children:"Topic 07 / 10"}),e.jsx("span",{className:"text-xs text-slate-400",children:"CBSE Class 11 CS (083)"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl font-black text-white tracking-tight",children:"Binary Arithmetic & Logic Operations"})]})]})})}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[e.jsxs("div",{className:"bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/20 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase",children:[e.jsx(O,{size:18}),e.jsx("span",{children:"Core Concept Overview"})]}),e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:"How Computers Compute: Arithmetic in Base-2"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-sm sm:text-base",children:["Inside the Central Processing Unit's ",e.jsx("strong",{children:"Arithmetic Logic Unit (ALU)"}),", all mathematical operations—from elementary addition to complex graphics rendering—are executed entirely in ",e.jsx("strong",{children:"base-2 binary"}),". Understanding how bitwise carries and borrows propagate is essential for mastering computer architecture and solving CBSE board examination numericals accurately."]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold",children:e.jsx(q,{size:22})}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Binary Addition"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["When the sum of bits exceeds 1, a carry of ",e.jsx("strong",{children:"1"})," is generated to the next higher significance column (just like 5+5=10 in decimal)."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 space-y-1",children:[e.jsx("div",{children:"1 + 1 = 10₂ (Sum: 0, Carry: 1)"}),e.jsx("div",{children:"1 + 1 + 1 = 11₂ (Sum: 1, Carry: 1)"})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(W,{size:22})}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Binary Subtraction"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["When subtracting 1 from 0 (",e.jsx("code",{children:"0 - 1"}),"), a borrow of ",e.jsx("strong",{children:"1"})," is pulled from the adjacent left column, turning 0 into ",e.jsx("code",{children:"(10)₂ = 2₁₀"}),"."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 space-y-1",children:[e.jsx("div",{children:"(10)₂ - 1 = 1"}),e.jsx("div",{children:"0 - 1 = 1 (after borrow)"})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center font-bold",children:e.jsx(G,{size:22})}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Binary Multiplication"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Multiplication in binary is simpler than decimal because single-digit products are only 0 or 1. It consists of repeated ",e.jsx("strong",{children:"shift and add"})," steps."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-violet-300 space-y-1",children:[e.jsx("div",{children:"1011₂ × 1 = 1011₂"}),e.jsx("div",{children:"1011₂ × 0 = 0000₂"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase",children:[e.jsx(L,{size:18}),e.jsx("span",{children:"Interactive Simulator"})]}),e.jsx(ue,{})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(I,{className:"text-cyan-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Binary Arithmetic Engine Script"})]}),e.jsx(T,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic7_files/binary_arithmetic_engine.py",fileContent:he})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Triple-One Carry Mistake:"})," Forgetting that ",e.jsx("code",{children:"1 + 1 + 1 = 11₂"})," (Sum 1, Carry 1). Many students write 0 with carry 1."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Borrow across multiple zeros:"})," In binary subtraction like ",e.jsx("code",{children:"1000₂ - 1"}),", borrowing propagates through all intermediate zeros converting them to 1."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not verifying with Decimal:"})," Always convert both operands to decimal, compute the answer, and verify that your binary result matches!"]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(R,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Show carry rows clearly:"})," Write the small carry row above the addends to earn full method marks."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"State verification in brackets:"})," E.g., ",e.jsx("em",{children:'"Verification: (27)₁₀ + (14)₁₀ = (41)₁₀, and (101001)₂ = 41₁₀ (Verified)"'}),"."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{questions:pe})}),e.jsx("div",{className:"space-y-4",children:e.jsx(A,{fileName:"CBSE_Class11_CS_Topic7_Binary_Arithmetic_Notes.txt",content:be})}),e.jsx("div",{className:"space-y-4",children:e.jsx(E,{topicName:"Binary Arithmetic & Logic Operations",subject:"CBSE Class 11 Computer Science (083)"})})]})]})}const Ie=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),fe=[{question:"What is the fastest technique to convert a large decimal number to binary mentally?",options:["Multiplying by 2 repeatedly","Decomposing by subtracting powers of 2 (128, 64, 32, 16, 8, 4, 2, 1)","Dividing by 16 and converting to hex first","Using logarithms"],correctAnswer:1,explanation:"Subtracting descending powers of 2 allows instant mental binary bit generation without writing long division ladders on paper."},{question:"Why should students avoid converting Hexadecimal to Decimal when trying to reach Octal in an exam?",options:["Decimal numbers cannot represent hexadecimal","It involves tedious double large divisions and multiplications prone to arithmetic error, whereas binary bridging is instantaneous","Octal does not support decimal numbers","It loses precision"],correctAnswer:1,explanation:"Binary bridging (Hex -> 4-bit Binary -> 3-bit Octal) requires no multiplication or division, saving valuable exam time and eliminating calculation errors."},{question:"Using the 8-4-2-1 code, what is the instant 4-bit binary representation of Hexadecimal digit 'D'?",options:["1100","1101","1110","1011"],correctAnswer:1,explanation:"In hexadecimal, D = 13. Since 8 + 4 + 1 = 13, the 8-4-2-1 representation is 1101."},{question:"What quick parity check can immediately detect an arithmetic mistake in Decimal to Binary conversion?",options:["Odd decimal numbers must always produce a binary string ending in 1; even decimals must end in 0","All binary strings must have an even number of 1s","The first bit must always be 0","The sum of bits must equal the decimal number"],correctAnswer:0,explanation:"Because 2^0 = 1 is the only odd power of two, any odd decimal number must have bit 1 at position 0 (the LSB)."}],je=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
TOPIC 08: FAST BASE CONVERSION SHORTCUTS & EXAM SPEED TRICKS\r
Author: Sukanta Hui\r
================================================================================\r
\r
1. THE "POWERS OF TWO" SUBTRACTION SHORTCUT:\r
   - For rapid Decimal -> Binary conversion without drawing a full division ladder:\r
   - Memorize: 128, 64, 32, 16, 8, 4, 2, 1.\r
   - Example: Convert 219 to Binary.\r
     * 219 >= 128 -> Bit 1 (rem: 219 - 128 = 91)\r
     * 91 >= 64   -> Bit 1 (rem: 91 - 64 = 27)\r
     * 27 < 32    -> Bit 0\r
     * 27 >= 16   -> Bit 1 (rem: 27 - 16 = 11)\r
     * 11 >= 8    -> Bit 1 (rem: 11 - 8 = 3)\r
     * 3 < 4      -> Bit 0\r
     * 3 >= 2     -> Bit 1 (rem: 3 - 2 = 1)\r
     * 1 >= 1     -> Bit 1 (rem: 1 - 1 = 0)\r
     => (219)10 = (11011011)2 in under 10 seconds!\r
\r
2. 4-2-1 OCTAL FAST LOOKUP:\r
   - Direct mental mapping for each octal digit:\r
     0: 000    1: 001    2: 010    3: 011\r
     4: 100    5: 101    6: 110    7: 111\r
\r
3. 8-4-2-1 HEXADECIMAL FAST LOOKUP:\r
   - 0: 0000   4: 0100   8: 1000   C (12): 1100\r
   - 1: 0001   5: 0101   9: 1001   D (13): 1101\r
   - 2: 0010   6: 0110   A (10): 1010   E (14): 1110\r
   - 3: 0011   7: 0111   B (11): 1011   F (15): 1111\r
\r
4. HEX <-> OCTAL DIRECT BRIDGING:\r
   - Never convert to base 10 in between.\r
   - Step 1: Hex -> 4-bit Binary nibbles.\r
   - Step 2: Regroup bits in 3-bit triplets from right.\r
   - Step 3: Write Octal digits directly.\r
\r
5. VERIFICATION SHORTCUT:\r
   - In board exams, always verify parity (even numbers must end in 0 in binary; odd in 1).\r
   - In Octal and Hex, even numbers always end in even digits (0,2,4,6,8,A,C,E).\r
================================================================================\r
`,ye=`"""\r
CBSE Class 11 Computer Science (083)\r
Topic 8: Fast Base Conversion Shortcuts & Speed Calculation Tricks\r
Author: Sukanta Hui\r
\r
This script demonstrates algorithmic speed shortcuts:\r
1. Powers of Two table lookup & fast decomposition.\r
2. Bit masking for instant binary to Octal / Hex.\r
3. Fast mental arithmetic for CBSE examination speed.\r
"""\r
\r
def powers_of_two_table(n=12):\r
    """Generates powers of two up to 2^n."""\r
    return {f"2^{i}": (1 << i) for i in range(n + 1)}\r
\r
def rapid_decimal_to_binary_subtraction(decimal_val):\r
    """\r
    Rapid conversion via highest power of 2 subtraction:\r
    e.g., 156 -> 156 - 128 = 28 -> 28 - 16 = 12 -> 12 - 8 = 4 -> 4 - 4 = 0\r
    Bits at [128, 16, 8, 4] -> 10011100\r
    """\r
    powers = [128, 64, 32, 16, 8, 4, 2, 1]\r
    bits = []\r
    rem = decimal_val\r
    steps = []\r
    \r
    for p in powers:\r
        if rem >= p:\r
            bits.append("1")\r
            steps.append(f"{rem} >= {p} -> Bit 1, remaining = {rem - p}")\r
            rem -= p\r
        else:\r
            bits.append("0")\r
            steps.append(f"{rem} < {p} -> Bit 0")\r
            \r
    binary_str = "".join(bits).lstrip("0") or "0"\r
    return binary_str, steps\r
\r
def rapid_hex_octal_direct_bridge(hex_str):\r
    """\r
    Direct bridge: Hex -> 4-bit Binary -> 3-bit Octal groups\r
    """\r
    hex_clean = hex_str.strip().upper()\r
    # 1. Expand to 4-bit nibbles\r
    bin_str = "".join(bin(int(c, 16))[2:].zfill(4) for c in hex_clean)\r
    \r
    # 2. Pad to multiple of 3 for octal\r
    octal_pad = (3 - len(bin_str) % 3) % 3\r
    padded_bin = ("0" * octal_pad) + bin_str\r
    \r
    # 3. Group by 3 bits\r
    octal_digits = []\r
    for i in range(0, len(padded_bin), 3):\r
        group = padded_bin[i:i+3]\r
        octal_digits.append(str(int(group, 2)))\r
        \r
    octal_str = "".join(octal_digits).lstrip("0") or "0"\r
    return bin_str, octal_str\r
\r
if __name__ == "__main__":\r
    print("=== CBSE Class 11 CS: Speed Base Conversion Tricks ===")\r
    test_val = 156\r
    bin_res, steps = rapid_decimal_to_binary_subtraction(test_val)\r
    print(f"\\n1. Subtraction Trick for Decimal {test_val}:")\r
    for s in steps:\r
        print("  *", s)\r
    print(f"Result: ({test_val})10 = ({bin_res})2")\r
    \r
    hex_val = "2E"\r
    raw_bin, oct_res = rapid_hex_octal_direct_bridge(hex_val)\r
    print(f"\\n2. Direct Bridge Trick for Hex '{hex_val}':")\r
    print(f"  * 4-bit binary expansion: {raw_bin}")\r
    print(f"  * Octal conversion: ({oct_res})8")\r
`,Ne=()=>{const[o,c]=u.useState(219),l=Math.max(0,Math.min(1023,Number(o)||0)),g=[512,256,128,64,32,16,8,4,2,1];let i=l;const d=[],s=[];g.forEach(r=>{i>=r?(d.push({power:r,taken:!0,remBefore:i,remAfter:i-r}),s.push(1),i-=r):(d.push({power:r,taken:!1,remBefore:i,remAfter:i}),s.push(0))});const n=s.join("").replace(/^0+(?!$)/,"");return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(P,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Rapid Power-of-Two Subtraction Decomposer"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Convert any decimal to binary under 5 seconds by checking descending powers of 2."})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Sample:"}),[89,156,219,500].map(r=>e.jsx("button",{onClick:()=>c(r),className:"px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 transition-colors",children:r},r))]})]}),e.jsxs("div",{className:"space-y-1.5 max-w-sm",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Enter Decimal Value (0 - 1023):"}),e.jsx("input",{type:"number",min:"0",max:"1023",value:o,onChange:r=>c(r.target.value),className:"w-full bg-slate-900/90 border border-slate-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 rounded-xl px-3.5 py-2 text-white font-mono text-base outline-none transition-all"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Step-by-Step Power Check (Descending Powers of 2)"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2",children:d.map(r=>e.jsxs("div",{className:`p-2.5 rounded-xl border flex flex-col items-center justify-between text-center transition-all ${r.taken?"bg-amber-500/10 border-amber-500/40 text-amber-300":"bg-slate-900/40 border-slate-800 text-slate-600"}`,children:[e.jsx("div",{className:"text-[10px] font-mono text-slate-400 font-bold",children:r.power}),e.jsx("div",{className:`text-lg font-black font-mono ${r.taken?"text-amber-400":"text-slate-600"}`,children:r.taken?"1":"0"}),e.jsx("div",{className:"text-[9px] font-mono mt-1",children:r.taken?`-${r.power}`:"skip"})]},r.power))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 font-mono",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 block font-sans",children:"Decimal Input:"}),e.jsxs("span",{className:"text-xl font-bold text-white",children:["(",l,")₁₀"]})]}),e.jsx(Q,{className:"text-amber-400 hidden sm:block",size:24}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 block font-sans",children:"Instant Binary String:"}),e.jsxs("span",{className:"text-xl font-bold text-amber-400 tracking-wider",children:["(",n,")₂"]})]})]})]})};function ve(){return e.jsxs("div",{className:"w-full bg-slate-950 text-slate-100 min-h-screen",children:[e.jsx("div",{className:"border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20",children:e.jsx(P,{size:24})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20",children:"Topic 08 / 10"}),e.jsx("span",{className:"text-xs text-slate-400",children:"CBSE Class 11 CS (083)"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl font-black text-white tracking-tight",children:"Conversion Shortcuts & Speed Techniques"})]})]})})}),e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[e.jsxs("div",{className:"bg-gradient-to-r from-amber-950/40 via-slate-900 to-yellow-950/40 border border-amber-500/20 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase",children:[e.jsx(O,{size:18}),e.jsx("span",{children:"Core Concept Overview"})]}),e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:"High-Speed Mental Calculation in Computer Science Exams"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed text-sm sm:text-base",children:["In timed CBSE board exams and competitive computer science assessments, standard long divisions can take up to 2-3 minutes per question. By mastering ",e.jsx("strong",{children:"Power-of-Two Subtraction"}),", ",e.jsx("strong",{children:"4-2-1 / 8-4-2-1 lookups"}),", and ",e.jsx("strong",{children:"Binary Bridging"}),", you can solve and verify conversion questions in under 10 seconds with 100% accuracy."]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold font-mono",children:"2ⁿ"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"1. Power Subtraction Method"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Memorize powers of 2 (",e.jsx("code",{children:"1, 2, 4, 8, 16, 32, 64, 128, 256, 512"}),"). Check if the number contains each power from left to right."]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-amber-300",children:["156 = 128 + 16 + 8 + 4",e.jsx("br",{}),"Bits: 10011100₂"]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold font-mono",children:"8421"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"2. Instant 8-4-2-1 Mapping"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Write 4-bit nibbles for each Hex character directly by adding combinations of 8, 4, 2, and 1."}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300",children:["E = 14 = 8 + 4 + 2 → 1110₂",e.jsx("br",{}),"B = 11 = 8 + 2 + 1 → 1011₂"]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold font-mono",children:"⟷"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"3. Direct Binary Bridging"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Never convert to Base 10 when converting between Octal and Hexadecimal. Use Binary as an instantaneous middle step."}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300",children:["(73)₈ → 111 011₂ → (3B)₁₆",e.jsx("br",{}),"Zero multiplication required!"]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase",children:[e.jsx(P,{size:18}),e.jsx("span",{children:"Interactive Speed Decomposer"})]}),e.jsx(Ne,{})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(I,{className:"text-amber-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Speed Conversion Script"})]}),e.jsx(T,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic8_files/conversion_speed_tricks.py",fileContent:ye})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Skipping zeros in power subtraction:"})," If a power is skipped (e.g. 64 is not needed), you MUST write a ",e.jsx("code",{children:"0"})," bit in that position."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming odd numbers end in 0:"})," Parity check: odd decimals MUST end in bit ",e.jsx("code",{children:"1"}),"; even decimals MUST end in ",e.jsx("code",{children:"0"}),"."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(R,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"In descriptive questions:"})," Show the primary method (e.g., division ladder) for full method marks, but use the power-of-two trick in rough space to verify your answer before submitting!"]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{questions:fe})}),e.jsx("div",{className:"space-y-4",children:e.jsx(A,{fileName:"CBSE_Class11_CS_Topic8_Speed_Tricks_Notes.txt",content:je})}),e.jsx("div",{className:"space-y-4",children:e.jsx(E,{topicName:"Conversion Shortcuts & Speed Techniques",subject:"CBSE Class 11 Computer Science (083)"})})]})]})}const Re=Object.freeze(Object.defineProperty({__proto__:null,default:ve},Symbol.toStringTag,{value:"Module"})),_e=[{question:"Which intermediate radix provides the fastest lossless conversion between Octal and Hexadecimal?",options:["Decimal (Base 10)","Binary (Base 2)","Base 4","Base 32"],correctAnswer:1,explanation:"Because 8 = 2^3 and 16 = 2^4, binary serves as a direct bitwise bridge without requiring decimal division or multiplication."},{question:"What is the result of adding binary numbers 11011₂ and 01110₂?",options:["101001₂ (41₁₀)","100101₂ (37₁₀)","111001₂ (57₁₀)","101011₂ (43₁₀)"],correctAnswer:0,explanation:"27₁₀ + 14₁₀ = 41₁₀. In binary, 11011₂ + 01110₂ = 101001₂."},{question:"When converting a fractional decimal such as 0.375 to binary, what algorithm is applied?",options:["Repeated division by 2 and reading remainders bottom-to-top","Repeated multiplication by 2 and reading integer carries top-to-bottom","Taking reciprocal and dividing","Shifting bits to the right"],correctAnswer:1,explanation:"Fractional decimal conversion requires repeated multiplication by the radix (2) and recording the generated integer parts from top to bottom."},{question:"In the positional number system, what does the radix (base) represent?",options:["The maximum value a number can store","The total count of unique symbols/digits used by the system to represent numbers","The number of bytes in memory","The clock speed of the CPU"],correctAnswer:1,explanation:"The radix or base defines the total number of unique symbols or digits available (e.g. 2 for Binary, 8 for Octal, 10 for Decimal, 16 for Hexadecimal)."}],we=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT 1: COMPUTER SYSTEMS & ORGANISATION\r
MODULE 002.001: COMPLETE NUMBER SYSTEMS & BASE CONVERSIONS HANDBOOK\r
Author: Sukanta Hui\r
================================================================================\r
\r
1. NUMBER SYSTEMS TAXONOMY & CHARACTERISTICS:\r
--------------------------------------------------------------------------------\r
System         | Radix (Base) | Allowed Digits / Symbols       | Place Weight\r
--------------------------------------------------------------------------------\r
Binary         | 2            | 0, 1                           | 2^n\r
Octal          | 8            | 0, 1, 2, 3, 4, 5, 6, 7         | 8^n\r
Decimal        | 10           | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9   | 10^n\r
Hexadecimal    | 16           | 0-9, A, B, C, D, E, F          | 16^n\r
--------------------------------------------------------------------------------\r
* Hexadecimal Values: A=10, B=11, C=12, D=13, E=14, F=15.\r
\r
2. SUMMARY OF MASTER CONVERSION ALGORITHMS:\r
--------------------------------------------------------------------------------\r
A. DECIMAL TO ANY BASE (Base r):\r
   - Integer Part: Successive division by r. Collect remainders from bottom to top (MSD to LSD).\r
   - Fractional Part: Successive multiplication by r. Collect generated integer carries from top to bottom.\r
\r
B. ANY BASE (Base r) TO DECIMAL:\r
   - Positional Weight Expansion:\r
     Value = Sum(d_i * r^i) for all positions i (positive powers for integer part, negative for fractional).\r
\r
C. BINARY <-> OCTAL:\r
   - 3-bit grouping. (2^3 = 8).\r
   - Binary -> Octal: Group in 3s starting from binary point towards left and right.\r
   - Octal -> Binary: Replace each octal digit with its exact 3-bit equivalent.\r
\r
D. BINARY <-> HEXADECIMAL:\r
   - 4-bit grouping (Nibble matching). (2^4 = 16).\r
   - Binary -> Hex: Group in 4s starting from binary point.\r
   - Hex -> Binary: Replace each hex digit with its exact 4-bit equivalent.\r
\r
E. OCTAL <-> HEXADECIMAL:\r
   - Always bridge through Binary:\r
     (Octal)8 <==== 3-bit ====> (Binary)2 <==== 4-bit ====> (Hexadecimal)16\r
\r
3. BINARY ARITHMETIC RULES:\r
--------------------------------------------------------------------------------\r
Addition:\r
  0 + 0 = 0\r
  0 + 1 = 1\r
  1 + 0 = 1\r
  1 + 1 = 10 (Sum: 0, Carry: 1)\r
  1 + 1 + 1 = 11 (Sum: 1, Carry: 1)\r
\r
Subtraction:\r
  0 - 0 = 0\r
  1 - 0 = 1\r
  1 - 1 = 0\r
  0 - 1 = 1 (after borrowing 1 from the next higher column, (10)2 - 1 = 1)\r
\r
4. SPEED TRICKS & EXAM TIPS:\r
--------------------------------------------------------------------------------\r
- Powers of Two Table: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.\r
- Parity Check: Odd decimal numbers MUST end in bit 1.\r
- In all conversions, always write subscripts/bases clearly: e.g. (156)10 = (10011100)2 = (234)8 = (9C)16.\r
================================================================================\r
`,H=`"""\r
================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT 1\r
MODULE 002.001: NUMBER SYSTEMS AND BASE CONVERSIONS MASTER LABORATORY\r
Author: Sukanta Hui\r
================================================================================\r
A comprehensive Python educational engine covering:\r
1. Decimal to Any Base (Successive Division / Multiplication for Fractions)\r
2. Any Base to Decimal (Positional Weight Expansion)\r
3. Direct Grouping (Binary <-> Octal 3-bit, Binary <-> Hex 4-bit)\r
4. Direct Octal <-> Hexadecimal Bridging\r
5. Binary ALU Arithmetic (Addition with Carries, Subtraction with Borrows)\r
================================================================================\r
"""\r
\r
import math\r
\r
HEX_DIGITS = "0123456789ABCDEF"\r
\r
def dec_to_base_integer(n: int, base: int) -> str:\r
    """Converts a positive decimal integer to base (2, 8, 16) with steps."""\r
    if n == 0:\r
        return "0"\r
    digits = []\r
    temp = n\r
    print(f"\\n[Division Steps for ({n})10 -> Base {base}]:")\r
    while temp > 0:\r
        rem = temp % base\r
        sym = HEX_DIGITS[rem]\r
        digits.append(sym)\r
        print(f"  {temp:5d} ÷ {base} = {temp // base:5d}  |  Remainder: {rem:2d} ({sym})")\r
        temp //= base\r
    result = "".join(reversed(digits))\r
    print(f"  Result (read bottom-to-top): ({result})_{base}")\r
    return result\r
\r
def dec_to_base_fraction(frac: float, base: int, precision: int = 6) -> str:\r
    """Converts a fractional decimal (e.g. 0.625) to base (2, 8, 16) with steps."""\r
    steps = []\r
    digits = []\r
    cur = frac - int(frac)\r
    print(f"\\n[Multiplication Steps for (0.{str(frac).split('.')[1]})10 -> Base {base}]:")\r
    for step_num in range(1, precision + 1):\r
        prod = cur * base\r
        int_part = int(prod)\r
        sym = HEX_DIGITS[int_part]\r
        digits.append(sym)\r
        next_frac = prod - int_part\r
        print(f"  Step {step_num}: {cur:.6f} × {base} = {prod:.6f} -> Integer Carry: {sym}")\r
        cur = round(next_frac, 6)\r
        if cur == 0.0:\r
            break\r
    result = "0." + "".join(digits)\r
    print(f"  Fractional Result (read top-to-bottom): ({result})_{base}")\r
    return result\r
\r
def base_to_dec(num_str: str, base: int) -> float:\r
    """Evaluates any radix number using positional weight expansion."""\r
    num_str = num_str.strip().upper()\r
    if "." in num_str:\r
        int_p, frac_p = num_str.split(".", 1)\r
    else:\r
        int_p, frac_p = num_str, ""\r
\r
    total = 0.0\r
    print(f"\\n[Positional Weight Expansion for ({num_str})_{base}]:")\r
\r
    # Integer expansion\r
    int_len = len(int_p)\r
    int_sum = 0\r
    for i, char in enumerate(int_p):\r
        power = int_len - 1 - i\r
        val = HEX_DIGITS.index(char)\r
        term = val * (base ** power)\r
        int_sum += term\r
        print(f"  Digit '{char}' (val {val:2d}) × {base}^{power:<2d} = {term}")\r
\r
    # Fractional expansion\r
    frac_sum = 0.0\r
    for i, char in enumerate(frac_p):\r
        power = -(i + 1)\r
        val = HEX_DIGITS.index(char)\r
        term = val * (base ** power)\r
        frac_sum += term\r
        print(f"  Digit '{char}' (val {val:2d}) × {base}^{power:<2d} = {term:.6f}")\r
\r
    total = int_sum + frac_sum\r
    print(f"  Total Decimal Value: ({total})10")\r
    return total\r
\r
def binary_octal_bridge(bin_str: str) -> str:\r
    """Direct 3-bit binary to octal conversion."""\r
    clean = bin_str.replace(" ", "")\r
    pad = (3 - len(clean) % 3) % 3\r
    padded = ("0" * pad) + clean\r
    groups = [padded[i:i+3] for i in range(0, len(padded), 3)]\r
    oct_digits = [str(int(g, 2)) for g in groups]\r
    print(f"\\n[Binary -> Octal 3-bit Grouping]:")\r
    print(f"  Original: {clean}  (Padded to multiple of 3: {padded})")\r
    print(f"  Groups:   {' | '.join(groups)}")\r
    print(f"  Octal:    {'   '.join(oct_digits)}  => ({''.join(oct_digits)})8")\r
    return "".join(oct_digits)\r
\r
def binary_hex_bridge(bin_str: str) -> str:\r
    """Direct 4-bit binary to hexadecimal conversion."""\r
    clean = bin_str.replace(" ", "")\r
    pad = (4 - len(clean) % 4) % 4\r
    padded = ("0" * pad) + clean\r
    groups = [padded[i:i+4] for i in range(0, len(padded), 4)]\r
    hex_digits = [HEX_DIGITS[int(g, 2)] for g in groups]\r
    print(f"\\n[Binary -> Hexadecimal 4-bit Grouping]:")\r
    print(f"  Original: {clean}  (Padded to multiple of 4: {padded})")\r
    print(f"  Groups:   {' | '.join(groups)}")\r
    print(f"  Hex:      {'   '.join(hex_digits)}  => ({''.join(hex_digits)})16")\r
    return "".join(hex_digits)\r
\r
def binary_alu_add(bin_a: str, bin_b: str):\r
    """Simulates bitwise binary addition with ripple carry tracking."""\r
    max_len = max(len(bin_a), len(bin_b))\r
    a_pad = bin_a.zfill(max_len)\r
    b_pad = bin_b.zfill(max_len)\r
    carries = [0]\r
    result_bits = []\r
    carry = 0\r
\r
    for i in range(max_len - 1, -1, -1):\r
        b1 = int(a_pad[i])\r
        b2 = int(b_pad[i])\r
        tot = b1 + b2 + carry\r
        result_bits.insert(0, str(tot % 2))\r
        carry = tot // 2\r
        carries.insert(0, carry)\r
\r
    if carry > 0:\r
        result_bits.insert(0, str(carry))\r
\r
    print(f"\\n[Binary Addition]:")\r
    print(f"  Carries: {''.join(map(str, carries[:max_len]))}")\r
    print(f"  A:       {a_pad} ({int(bin_a, 2)} in decimal)")\r
    print(f"  B:     + {b_pad} ({int(bin_b, 2)} in decimal)")\r
    print(f"  ------------------------")\r
    print(f"  Sum:     {''.join(result_bits)} ({int(''.join(result_bits), 2)} in decimal)")\r
    return "".join(result_bits)\r
\r
def main_menu():\r
    print("=" * 60)\r
    print(" CBSE CLASS 11 CS (083) - NUMBER SYSTEMS MASTER LAB ")\r
    print("=" * 60)\r
    print("Running automated demonstration suite:\\n")\r
\r
    # Demo 1: Dec to Bin, Oct, Hex\r
    dec_val = 156\r
    dec_to_base_integer(dec_val, 2)\r
    dec_to_base_integer(dec_val, 8)\r
    dec_to_base_integer(dec_val, 16)\r
\r
    # Demo 2: Positional Weight\r
    base_to_dec("2E", 16)\r
    base_to_dec("234", 8)\r
\r
    # Demo 3: Fractional\r
    dec_to_base_fraction(0.625, 2)\r
    dec_to_base_fraction(0.125, 8)\r
\r
    # Demo 4: Grouping\r
    binary_octal_bridge("10011100")\r
    binary_hex_bridge("10011100")\r
\r
    # Demo 5: ALU Addition\r
    binary_alu_add("11011", "01110")\r
\r
if __name__ == "__main__":\r
    main_menu()\r
`;function Se(){const[o,c]=u.useState(!1),[l,g]=u.useState("resources"),i=()=>{navigator.clipboard.writeText(H),c(!0),setTimeout(()=>c(!1),2e3)},d=()=>{const s=new Blob([H],{type:"text/x-python;charset=utf-8"}),n=URL.createObjectURL(s),r=document.createElement("a");r.href=n,r.download="module_002_001_number_systems_master_lab.py",document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n)};return e.jsx("div",{className:"w-full bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002.001 · Topic 09 / 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Downloadable Revision Hub"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight",children:"Downloadable Documents & Master Laboratory Scripts"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Export comprehensive offline study guides, formula sheets, and our complete Python simulation laboratory for all number systems conversions and binary ALU arithmetic."})]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-3",children:[{id:"resources",label:"1. Download Center",icon:D},{id:"python",label:"2. Master Python Script",icon:F},{id:"faqs",label:"3. Revision FAQs",icon:Z},{id:"notes",label:"4. Printable Document",icon:U}].map(s=>{const n=s.icon;return e.jsxs("button",{onClick:()=>g(s.id),className:`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${l===s.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 border-b-2 border-indigo-400":"bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"}`,children:[e.jsx(n,{size:16}),e.jsx("span",{children:s.label})]},s.id)})}),l==="resources"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-indigo-500/40 transition",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold",children:e.jsx(U,{size:20})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Module Complete Revision Handbook"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Complete printable handbook covering all conversion tables, 8-4-2-1 / 4-2-1 codes, positional weight formulas, fractional rules, and binary arithmetic steps."}),e.jsxs("button",{onClick:()=>g("notes"),className:"w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition cursor-pointer",children:[e.jsx(J,{size:14}),"Print / View Plain Text Notes"]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-emerald-500/40 transition",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(F,{size:20})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Simulation Suite (.py)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Ready-to-run Python educational script containing division ladders, positional weight calculators, binary bridging routines, and ALU ripple-carry addition engines."}),e.jsxs("button",{onClick:d,className:"w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition cursor-pointer",children:[e.jsx(D,{size:14}),"Download Master .py File"]})]})]}),e.jsx(E,{topicName:"Number Systems & Base Conversions Downloadable Hub",subject:"CBSE Class 11 Computer Science (083)"})]}),l==="python"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white font-mono",children:"module_002_001_master_lab.py"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Complete Base Conversion & Arithmetic Engine"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:i,className:"flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer",children:[o?e.jsx(ee,{size:14,className:"text-emerald-400"}):e.jsx(te,{size:14}),o?"Copied":"Copy Python"]}),e.jsxs("button",{onClick:d,className:"flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition cursor-pointer",children:[e.jsx(D,{size:14}),"Download .py"]})]})]}),e.jsx("pre",{className:"bg-slate-950 p-4 rounded-xl text-slate-200 font-mono text-xs sm:text-sm overflow-x-auto border border-slate-800 leading-relaxed max-h-[500px]",children:e.jsx("code",{children:H})})]})}),l==="faqs"&&e.jsx("div",{className:"space-y-6",children:e.jsx(B,{questions:_e})}),l==="notes"&&e.jsx("div",{className:"space-y-6",children:e.jsx(A,{content:we,fileName:"CBSE_Class11_CS_Module_002_001_Complete_Handbook.txt"})})]})})}const ke=Object.freeze(Object.defineProperty({__proto__:null,default:Se},Symbol.toStringTag,{value:"Module"}));export{Te as T,Oe as a,Ie as b,Re as c,ke as d};
