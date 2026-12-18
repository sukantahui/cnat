import{b as h,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as v,P as I,T as O}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{D as B,ad as C,u as j,s as N,a9 as D,x as y,q as L,p as E,C as k,z as G,l as w,R as _,j as M,Q as q,g as X,N as P,O as Y}from"./vendor-icons-DglONwLN.js";const U=[{id:1,question:"Which of the following ICs contains four independent 2-input NAND gates?",options:["IC 7400","IC 7402","IC 7404","IC 7408"],correctAnswer:0,explanation:"IC 7400 is the standard TTL Quad 2-Input NAND gate IC.",hint:"7400 is the NAND gate chip."},{id:2,question:"Which of the following ICs contains four independent 2-input NOR gates?",options:["IC 7400","IC 7402","IC 7408","IC 7432"],correctAnswer:1,explanation:"IC 7402 is the standard TTL Quad 2-Input NOR gate IC.",hint:"7402 is the NOR gate chip."},{id:3,question:"Which of the following ICs contains six independent NOT gates (Hex Inverter)?",options:["IC 7404","IC 7408","IC 7432","IC 7486"],correctAnswer:0,explanation:"IC 7404 is the standard TTL Hex Inverter IC (contains 6 NOT gates).",hint:"7404 = Inverter."},{id:4,question:"Which of the following ICs contains four independent 2-input AND gates?",options:["IC 7400","IC 7404","IC 7408","IC 7432"],correctAnswer:2,explanation:"IC 7408 contains four 2-input AND gates.",hint:"7408 = AND."},{id:5,question:"Which of the following ICs contains four independent 2-input OR gates?",options:["IC 7402","IC 7408","IC 7432","IC 7486"],correctAnswer:2,explanation:"IC 7432 contains four 2-input OR gates.",hint:"7432 = OR."},{id:6,question:"Which of the following ICs contains four independent 2-input XOR gates?",options:["IC 7400","IC 7408","IC 7486","IC 74266"],correctAnswer:2,explanation:"IC 7486 contains four 2-input XOR gates.",hint:"7486 = XOR."},{id:7,question:"How many NAND gates are required to realize an OR gate?",options:["1","2","3","4"],correctAnswer:2,explanation:"Three NAND gates: 2 for inverting A and B, and 1 for $(A'B')' = A + B$.",hint:"3 NAND gates."},{id:8,question:"How many NOR gates are required to realize an AND gate?",options:["1","2","3","4"],correctAnswer:2,explanation:"Three NOR gates: 2 for inverting A and B, and 1 for $(A'+B')' = AB$.",hint:"3 NOR gates."},{id:9,question:"What is the Boolean expression for the Carry Out of a Full Adder?",options:["Cout = AB + Cin(A ⊕ B)","Cout = A ⊕ B ⊕ Cin","Cout = A + B + Cin","Cout = A · B · Cin"],correctAnswer:0,explanation:"The Carry Out of a Full Adder is $C_{out} = AB + C_{in}(A \\oplus B)$.",hint:"Carry out equation."},{id:10,question:"What is the Boolean expression for the Sum bit of a Full Adder?",options:["Sum = A ⊕ B ⊕ Cin","Sum = AB + Cin","Sum = A + B + Cin","Sum = (A ⊕ B)' · Cin"],correctAnswer:0,explanation:"The Sum bit of a Full Adder is $Sum = A \\oplus B \\oplus C_{in}$.",hint:"Sum bit is 3-variable XOR."},{id:11,question:"What is the dual of A + (B · C) = (A + B) · (A + C)?",options:["A · (B + C) = A·B + A·C","A' · (B + C) = A'B + A'C","A + BC = A + B + C","A · BC = ABC"],correctAnswer:0,explanation:"The dual of the 2nd Distributive Law is the 1st Distributive Law: $A(B+C) = AB + AC$.",hint:"Swap + and . everywhere."},{id:12,question:"What is the simplified form of A + A'B + AB'?",options:["A + B","A + B + B' = 1","AB","0"],correctAnswer:0,explanation:"$A + A'B + AB' = (A + AB') + A'B = A + A'B = A + B$.",hint:"A absorbs AB' then A absorbs A'B."},{id:13,question:"What is a 2-level SOP circuit composed of?",options:["AND gates at Level 1 feeding into an OR gate at Level 2","OR gates feeding into an AND gate","NAND gates only","Inverters only"],correctAnswer:0,explanation:"SOP circuits have AND gates at level 1 and an OR gate at level 2.",hint:"AND-OR architecture."},{id:14,question:"What is the dual of the identity: A · A' = 0?",options:["A + A' = 1","A · 1 = A","A + 0 = A","A · 0 = 0"],correctAnswer:0,explanation:"Swap '·' with '+' and '0' with '1': $A + A' = 1$.",hint:"Complement law for OR."},{id:15,question:"What is the result of (A ⊕ B)' ⊕ B?",options:["A'","A","B","1"],correctAnswer:0,explanation:"$(A \\oplus B)' \\oplus B = (A \\odot B) \\oplus B = (AB + A'B') \\oplus B = A'$.",hint:"Expands to A'."},{id:16,question:"How many input combinations does a 5-variable truth table contain?",options:["16","32","64","128"],correctAnswer:1,explanation:"$2^5 = 32$ rows.",hint:"2^5 = 32."},{id:17,question:"According to De Morgan's 2nd Law, (AB)' is equivalent to:",options:["A' + B'","A'B'","A + B","(A + B)'"],correctAnswer:0,explanation:"$(AB)' = A' + B'$.",hint:"NAND = Bubbled OR."},{id:18,question:"According to De Morgan's 1st Law, (A + B)' is equivalent to:",options:["A' · B'","A' + B'","A · B","(A · B)'"],correctAnswer:0,explanation:"$(A + B)' = A' \\cdot B'$.",hint:"NOR = Bubbled AND."},{id:19,question:"Which Boolean theorem states: A + AB = A?",options:["Identity Law","Absorption Law 1","Associative Law","Distributive Law"],correctAnswer:1,explanation:"Absorption Law 1 states $A + AB = A(1 + B) = A(1) = A$.",hint:"Absorption law."},{id:20,question:"Which Boolean theorem states: (A')' = A?",options:["Involution Law (Double Inversion)","Idempotent Law","Complement Law","Null Law"],correctAnswer:0,explanation:"Involution Law states that double negation restores the original variable.",hint:"Involution law."},{id:21,question:"Which of the following statements about a Tautology is correct?",options:["Its truth table output is 1 for all input rows","Its truth table output is 0 for all input rows","It contains only one variable","It is always False"],correctAnswer:0,explanation:"A Tautology is universally True (evaluates to 1) for every row in its truth table.",hint:"All 1s = Tautology."},{id:22,question:"Which of the following statements about a Fallacy / Contradiction is correct?",options:["Its truth table output is 0 for all input rows","Its truth table output is 1 for all input rows","It is a valid theorem","It requires 3 inputs"],correctAnswer:0,explanation:"A Fallacy / Contradiction is universally False (evaluates to 0) for every row in its truth table.",hint:"All 0s = Fallacy."},{id:23,question:"In Python, which built-in operator computes the bitwise inversion (NOT)?",options:["not","~","!","^"],correctAnswer:1,explanation:"The tilde `~` is Python's bitwise NOT operator.",hint:"Tilde operator ~."},{id:24,question:"What is the output of the Python expression: `bool(1 & 0 | 1)`?",options:["True","False","1","0"],correctAnswer:0,explanation:"`1 & 0` is 0. `0 | 1` is 1. `bool(1)` is True.",hint:"Evaluates to True."},{id:25,question:"Why does CBSE Class XI CS 083 include Boolean Logic in Unit 1 Computer Systems & Organisation?",options:["Because Boolean logic and digital logic gates form the mathematical foundation for all CPU ALUs, memory latches, registers, and digital hardware architectures","Because it is required to play video games","Because it replaces Python syntax","Because it is only used in web browsers"],correctAnswer:0,explanation:"Understanding Boolean algebra and logic gates explains how physical silicon transistors perform mathematical computation and data manipulation inside modern computer processors.",hint:"Foundational hardware theory."}],H=`================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (SUBJECT CODE: 083)\r
UNIT 1: COMPUTER SYSTEMS AND ORGANISATION (CSO)\r
MODULE 002: BOOLEAN LOGIC, POSTULATES, LOGIC GATES & CIRCUIT DESIGN\r
COMPLETE REVISION HANDBOOK & FORMULA CHEAT SHEET\r
Educator: Sukanta Hui (Coder & AccoTax, Barrackpore, Kolkata)\r
================================================================================\r
\r
1. SYLLABUS OVERVIEW & MARKS DISTRIBUTION\r
--------------------------------------------------------------------------------\r
* Subject: Computer Science (083) - Class XI\r
* Unit I: Computer Systems & Organisation (10 Marks Theory)\r
* Weightage of Boolean Logic & Gates: ~3 to 5 Marks (MCQs, Proofs, Circuit Diagrams)\r
\r
2. CORE FORMULA & TRUTH TABLE SUMMARY\r
--------------------------------------------------------------------------------\r
Gate Name | Graphic Symbol Shape | Boolean Equation | Condition for Output = 1 | TTL IC\r
----------+----------------------+------------------+--------------------------+-------\r
NOT Gate  | Triangle + Bubble    | Y = A'           | Input is 0               | 7404\r
AND Gate  | Flat back, curved    | Y = A · B        | ALL inputs are 1         | 7408\r
OR Gate   | Curved back, pointed | Y = A + B        | AT LEAST ONE input is 1  | 7432\r
NAND Gate | AND shape + Bubble   | Y = (A · B)'     | ANY input is 0           | 7400\r
NOR Gate  | OR shape + Bubble    | Y = (A + B)'     | ALL inputs are 0         | 7402\r
XOR Gate  | Arch + OR shape      | Y = A ⊕ B        | Inputs are DIFFERENT     | 7486\r
XNOR Gate | Arch + OR + Bubble   | Y = (A ⊕ B)'     | Inputs are IDENTICAL     | 74266\r
\r
3. UNIVERSAL GATE REALIZATION CHEAT SHEET\r
--------------------------------------------------------------------------------\r
Target Gate | Realization using NAND (IC 7400)      | Realization using NOR (IC 7402)\r
------------+---------------------------------------+----------------------------------\r
NOT Gate    | 1 Gate : (A · A)' = A'                | 1 Gate : (A + A)' = A'\r
AND Gate    | 2 Gates: ((A · B)')' = A · B          | 3 Gates: (A' + B')' = A · B\r
OR Gate     | 3 Gates: (A' · B')' = A + B           | 2 Gates: ((A + B)')' = A + B\r
XOR Gate    | 4 Gates: A'B + AB'                    | 5 Gates: (A+B)(A'+B')\r
XNOR Gate   | 5 Gates: AB + A'B'                    | 4 Gates: (A+B')(A'+B)\r
\r
4. BOOLEAN POSTULATES & THEOREMS CATALOGUE\r
--------------------------------------------------------------------------------\r
1. Identity Laws:       A + 0 = A            | A · 1 = A\r
2. Null / Boundedness:  A + 1 = 1            | A · 0 = 0\r
3. Idempotent Laws:     A + A = A            | A · A = A\r
4. Complement Laws:     A + A' = 1           | A · A' = 0\r
5. Involution Law:      (A')' = A\r
6. Commutative Laws:    A + B = B + A        | A · B = B · A\r
7. Associative Laws:    (A+B)+C = A+(B+C)    | (A·B)·C = A·(B·C)\r
8. Distributive Laws:   A(B+C) = AB + AC     | A + BC = (A+B)(A+C)\r
9. Absorption Laws:     A + AB = A           | A(A+B) = A\r
                        A + A'B = A + B      | A(A'+B) = AB\r
10. De Morgan's 1st Law:(A + B)' = A' · B'   (NOR == Bubbled AND)\r
11. De Morgan's 2nd Law:(A · B)' = A' + B'   (NAND == Bubbled OR)\r
\r
5. DUALITY PRINCIPLE RULES\r
--------------------------------------------------------------------------------\r
Rule 1: Interchange '+' (OR) and '·' (AND).\r
Rule 2: Interchange constants '0' and '1'.\r
Rule 3: Keep variable letters and their complements UNCHANGED!\r
\r
6. ARITHMETIC DIGITAL CIRCUITS\r
--------------------------------------------------------------------------------\r
(A) Half Adder (2 inputs: A, B):\r
    - Sum   = A ⊕ B\r
    - Carry = A · B\r
\r
(B) Full Adder (3 inputs: A, B, Cin):\r
    - Sum  = A ⊕ B ⊕ Cin\r
    - Cout = AB + Cin · (A ⊕ B)\r
================================================================================\r
`,g=`# module_002_boolean_logic_master_lab.py\r
# CBSE Class XI Computer Science (Subject Code: 083)\r
# Unit 1: Computer Systems and Organisation (CSO) - Module 002: Boolean Logic & Gates\r
# Educator: Sukanta Hui (Coder & AccoTax, Barrackpore, West Bengal, India)\r
\r
"""\r
================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (083) - MASTER BOOLEAN LOGIC LABORATORY SUITE\r
================================================================================\r
Comprehensive Python digital logic laboratory suite implementing:\r
1. Primary Logic Gates (NOT, AND, OR)\r
2. Universal Logic Realizations (NAND and NOR Gate Universality)\r
3. Exclusive Logic Gates (XOR and XNOR & Parity Bit Generators)\r
4. Multi-Variable Truth Table Generator with Tautology/Fallacy Detection\r
5. Algebraic Laws & De Morgan's Theorem Verifier\r
6. Arithmetic Digital Circuits: Half Adder & Full Adder Simulation\r
================================================================================\r
"""\r
\r
import itertools\r
from typing import Callable, Dict, List, Tuple\r
\r
class MasterLogicLab:\r
    # -------------------------------------------------------------\r
    # 1. PRIMARY LOGIC GATES (IC 7404, 7408, 7432)\r
    # -------------------------------------------------------------\r
    @staticmethod\r
    def not_gate(a: int) -> int:\r
        """NOT Gate (Inverter): Y = A' (IC 7404)"""\r
        return 1 - a\r
\r
    @staticmethod\r
    def and_gate(a: int, b: int) -> int:\r
        """2-Input AND Gate: Y = A · B (IC 7408)"""\r
        return a & b\r
\r
    @staticmethod\r
    def or_gate(a: int, b: int) -> int:\r
        """2-Input OR Gate: Y = A + B (IC 7432)"""\r
        return a | b\r
\r
    # -------------------------------------------------------------\r
    # 2. UNIVERSAL LOGIC GATES (IC 7400, 7402)\r
    # -------------------------------------------------------------\r
    @staticmethod\r
    def nand_gate(a: int, b: int) -> int:\r
        """NAND Gate: Y = (A · B)' (IC 7400)"""\r
        return 0 if (a == 1 and b == 1) else 1\r
\r
    @staticmethod\r
    def nor_gate(a: int, b: int) -> int:\r
        """NOR Gate: Y = (A + B)' (IC 7402)"""\r
        return 1 if (a == 0 and b == 0) else 0\r
\r
    # NAND Universal Realizations\r
    @classmethod\r
    def not_via_nand(cls, a: int) -> int:\r
        return cls.nand_gate(a, a)\r
\r
    @classmethod\r
    def and_via_nand(cls, a: int, b: int) -> int:\r
        return cls.nand_gate(cls.nand_gate(a, b), cls.nand_gate(a, b))\r
\r
    @classmethod\r
    def or_via_nand(cls, a: int, b: int) -> int:\r
        return cls.nand_gate(cls.nand_gate(a, a), cls.nand_gate(b, b))\r
\r
    # -------------------------------------------------------------\r
    # 3. EXCLUSIVE LOGIC GATES (IC 7486, 74266)\r
    # -------------------------------------------------------------\r
    @staticmethod\r
    def xor_gate(a: int, b: int) -> int:\r
        """XOR Gate: Y = A ⊕ B = A'B + AB' (IC 7486)"""\r
        return a ^ b\r
\r
    @staticmethod\r
    def xnor_gate(a: int, b: int) -> int:\r
        """XNOR Gate: Y = (A ⊕ B)' = AB + A'B' (IC 74266)"""\r
        return 1 if (a == b) else 0\r
\r
    # -------------------------------------------------------------\r
    # 4. DIGITAL ARITHMETIC CIRCUITS (HALF & FULL ADDER)\r
    # -------------------------------------------------------------\r
    @classmethod\r
    def half_adder(cls, a: int, b: int) -> Tuple[int, int]:\r
        """Half Adder: Sum = A ⊕ B, Carry = A · B"""\r
        sum_bit = cls.xor_gate(a, b)\r
        carry_bit = cls.and_gate(a, b)\r
        return sum_bit, carry_bit\r
\r
    @classmethod\r
    def full_adder(cls, a: int, b: int, cin: int) -> Tuple[int, int]:\r
        """Full Adder: Sum = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B)"""\r
        xor1 = cls.xor_gate(a, b)\r
        sum_bit = cls.xor_gate(xor1, cin)\r
        and1 = cls.and_gate(a, b)\r
        and2 = cls.and_gate(cin, xor1)\r
        cout = cls.or_gate(and1, and2)\r
        return sum_bit, cout\r
\r
    # -------------------------------------------------------------\r
    # 5. AUTOMATED TRUTH TABLE GENERATOR & CLASSIFIER\r
    # -------------------------------------------------------------\r
    @classmethod\r
    def evaluate_truth_table(cls, title: str, var_names: List[str], eval_func: Callable):\r
        num_vars = len(var_names)\r
        total_rows = 1 << num_vars\r
        print("\\n" + "=" * 65)\r
        print(f" TRUTH TABLE: {title}")\r
        print("=" * 65)\r
        header = " | ".join(f"{v:^3}" for v in var_names) + " | Output Y"\r
        print(f"Row | {header}")\r
        print("-" * 65)\r
\r
        outputs = []\r
        for i, inputs in enumerate(itertools.product([0, 1], repeat=num_vars)):\r
            y = eval_func(*inputs)\r
            outputs.append(y)\r
            row_str = " | ".join(f"{val:^3}" for val in inputs)\r
            print(f"m{i:<2} | {row_str} |   {y}")\r
\r
        if all(y == 1 for y in outputs):\r
            print(">> Classification: TAUTOLOGY (Universally True)")\r
        elif all(y == 0 for y in outputs):\r
            print(">> Classification: FALLACY / CONTRADICTION (Universally False)")\r
        else:\r
            print(f">> Classification: CONTINGENCY ({sum(outputs)} ONES, {total_rows - sum(outputs)} ZEROS)")\r
\r
def run_all_laboratory_experiments():\r
    print("=" * 70)\r
    print("  CBSE CLASS XI CS (083) - MASTER DIGITAL LOGIC EXPERIMENT SUITE")\r
    print("  Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)")\r
    print("=" * 70)\r
\r
    # Exp 1: De Morgan's 1st Law Table\r
    MasterLogicLab.evaluate_truth_table(\r
        "De Morgan's 1st Law: (A + B)' == A' · B'",\r
        ["A", "B"],\r
        lambda a, b: 1 if (1 - (a | b)) == ((1 - a) & (1 - b)) else 0\r
    )\r
\r
    # Exp 2: 3-Variable Majority Circuit Y = AB + BC + CA\r
    MasterLogicLab.evaluate_truth_table(\r
        "3-Variable Majority Voter: Y = AB + BC + CA",\r
        ["A", "B", "C"],\r
        lambda a, b, c: (a & b) | (b & c) | (c & a)\r
    )\r
\r
    # Exp 3: Full Adder Simulation\r
    print("\\n" + "=" * 65)\r
    print(" FULL ADDER 3-BIT BINARY ADDITION TRACE")\r
    print("=" * 65)\r
    print(f"{'A':<3} {'B':<3} {'Cin':<4} | {'Sum':<5} {'Cout':<5} | {'Decimal Addition'}")\r
    print("-" * 65)\r
    for a in [0, 1]:\r
        for b in [0, 1]:\r
            for cin in [0, 1]:\r
                s, cout = MasterLogicLab.full_adder(a, b, cin)\r
                print(f"{a:<3} {b:<3} {cin:<4} | {s:<5} {cout:<5} | {a} + {b} + {cin} = {a + b + cin} ({cout}{s}_2)")\r
\r
if __name__ == "__main__":\r
    run_all_laboratory_experiments()\r
`;function F(){const[l,b]=h.useState(!1),[s,d]=h.useState("resources"),c=()=>{navigator.clipboard.writeText(g),b(!0),setTimeout(()=>b(!1),2e3)},m=()=>{const n=new Blob([g],{type:"text/x-python;charset=utf-8"}),u=URL.createObjectURL(n),A=document.createElement("a");A.href=u,A.download="module_002_boolean_logic_master_lab.py",document.body.appendChild(A),A.click(),document.body.removeChild(A),URL.revokeObjectURL(u)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Downloadable Revision Hub"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight",children:"Downloadable Documents & Master Laboratory Scripts"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Export offline study notes, formula cheat sheets, universal realization proofs, and the complete Python digital logic laboratory suite for Unit 1 Computer Systems and Organisation (CSO)."})]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-3",children:[{id:"resources",label:"1. Download Center",icon:B},{id:"python",label:"2. Master Python Script",icon:C},{id:"faqs",label:"3. Revision FAQs (25 Qs)",icon:j},{id:"notes",label:"4. Printable Document",icon:N}].map(n=>{const u=n.icon;return e.jsxs("button",{onClick:()=>d(n.id),className:`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${s===n.id?"bg-sky-500 text-white shadow-lg shadow-sky-500/25 border-b-2 border-sky-400":"bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40"}`,children:[e.jsx(u,{size:16}),e.jsx("span",{children:n.label})]},n.id)})}),s==="resources"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-sky-500/40 transition",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(N,{size:20})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Module 002 Complete Revision Handbook"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Comprehensive textbook-aligned revision guide covering all Boolean logic gates, truth tables, universal realizations (NAND/NOR), postulates, and circuit synthesis diagrams."}),e.jsxs("button",{onClick:()=>d("notes"),className:"inline-flex items-center gap-2 px-4 py-2 bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-xs font-semibold rounded-xl border border-sky-500/30 transition cursor-pointer",children:[e.jsx(D,{size:14})," Open Printable Document"]})]}),e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-emerald-500/40 transition",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(C,{size:20})}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Digital Logic Suite"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Self-contained Python executable containing gate simulators, truth table generators, algebraic theorem verifiers, and Full Adder simulations."}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs("button",{onClick:m,className:"inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl shadow transition cursor-pointer",children:[e.jsx(B,{size:14})," Download (.py)"]}),e.jsxs("button",{onClick:()=>d("python"),className:"inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition cursor-pointer",children:[e.jsx(y,{size:14})," View Code"]})]})]})]}),e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2",children:[e.jsx(L,{size:16,className:"text-amber-400"})," Standard TTL 7400-Series IC Quick Reference"]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-center text-xs font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-rose-400 font-bold text-base",children:"7404"}),e.jsx("div",{className:"text-slate-400 text-[10px]",children:"Hex NOT Gate"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-sky-400 font-bold text-base",children:"7408"}),e.jsx("div",{className:"text-slate-400 text-[10px]",children:"Quad AND Gate"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-emerald-400 font-bold text-base",children:"7432"}),e.jsx("div",{className:"text-slate-400 text-[10px]",children:"Quad OR Gate"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-amber-400 font-bold text-base",children:"7400"}),e.jsx("div",{className:"text-slate-400 text-[10px]",children:"Quad NAND Gate"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-base",children:"7402"}),e.jsx("div",{className:"text-slate-400 text-[10px]",children:"Quad NOR Gate"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-purple-400 font-bold text-base",children:"7486"}),e.jsx("div",{className:"text-slate-400 text-[10px]",children:"Quad XOR Gate"})]})]})]})]}),s==="python"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(y,{size:18,className:"text-emerald-400"}),e.jsx("span",{className:"text-xs font-mono font-bold text-white",children:"module_002_boolean_logic_master_lab.py"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("button",{onClick:c,className:"flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer",children:[l?e.jsx(E,{size:14,className:"text-emerald-400"}):e.jsx(k,{size:14}),e.jsx("span",{children:l?"Copied!":"Copy Code"})]}),e.jsxs("button",{onClick:m,className:"flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-lg shadow transition cursor-pointer",children:[e.jsx(B,{size:14}),e.jsx("span",{children:"Download .py"})]})]})]}),e.jsx("div",{className:"bg-slate-950 rounded-2xl p-4 border border-slate-800 overflow-x-auto max-h-[600px] overflow-y-auto font-mono text-xs text-slate-300",children:e.jsx("pre",{className:"whitespace-pre",children:g})})]}),s==="faqs"&&e.jsx(v,{title:"CBSE Class XI Computer Science (083) – Module 002 Comprehensive FAQs",questions:U}),s==="notes"&&e.jsx(I,{content:H,title:"CBSE Class XI CS 083 – Module 002 Complete Revision Handbook",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Revision Note",downloadFileName:"module_002_boolean_logic_handbook.txt"}),e.jsx(O,{note:"Make sure to download and test the master Python digital logic suite locally using 'python module_002_boolean_logic_master_lab.py'. It reinforces how Boolean algebra powers binary circuits and helps you excel in CBSE Class XI Computer Science practicals and theory examinations alike! — Sukanta Hui"})]})})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),i=[{id:1,question:"Which of the following logic gates outputs 1 only when all of its inputs are 1?",options:["OR Gate","AND Gate","NOR Gate","XOR Gate"],answer:"AND Gate",explanation:"An AND gate performs logical multiplication and outputs 1 if and only if all input signals are 1.",explanationBn:"AND গেট শুধুমাত্র তখনই ১ আউটপুট দেয় যখন সমস্ত ইনপুট ১ হয়।"},{id:2,question:"Which pair of digital gates are classified as Universal Logic Gates?",options:["AND and OR Gates","NAND and NOR Gates","XOR and XNOR Gates","NOT and Buffer Gates"],answer:"NAND and NOR Gates",explanation:"NAND and NOR gates are universal because any Boolean function can be realized using only NAND or only NOR gates.",explanationBn:"NAND এবং NOR গেটকে সার্বজনীন গেট বলা হয় কারণ এদের দিয়ে যেকোনো ডিজিটাল সার্কিট তৈরি করা সম্ভব।"},{id:3,question:"How many 2-input NAND gates are required to realize a NOT gate (Inverter)?",options:["1","2","3","4"],answer:"1",explanation:"Tying both inputs of a NAND gate together yields (A · A)' = A', which uses exactly 1 NAND gate.",explanationBn:"একটি NAND গেটের দুটি ইনপুট একসাথে সংযুক্ত করলে (A.A)' = A' পাওয়া যায়, অর্থাৎ ১টি গেট প্রয়োজন।"},{id:4,question:"How many 2-input NAND gates are required to construct a 2-input AND gate?",options:["1","2","3","4"],answer:"2",explanation:"Two NAND gates are required: the first computes (AB)', and the second acts as an inverter ((AB)')' = AB.",explanationBn:"২টি NAND গেট প্রয়োজন: প্রথমটি (AB)' তৈরি করে এবং দ্বিতীয়টি তাকে ইনভার্ট করে AB দেয়।"},{id:5,question:"How many 2-input NAND gates are required to construct a 2-input OR gate?",options:["2","3","4","5"],answer:"3",explanation:"Three NAND gates are required: 2 inverters for A' and B', and a 3rd NAND computing (A' · B')' = A + B (by De Morgan's Law).",explanationBn:"৩টি NAND গেট প্রয়োজন: A' ও B' তৈরি করতে ২টি এবং শেষটিতে (A'B')' = A+B পেতে ৩য়টি লাগে।"},{id:6,question:"What is the Boolean algebraic definition of an XOR (Exclusive-OR) gate for inputs A and B?",options:["Y = AB + A'B'","Y = A'B + AB'","Y = A + B","Y = A · B"],answer:"Y = A'B + AB'",explanation:"XOR produces 1 when inputs differ: Y = A ⊕ B = A'B + AB'.",explanationBn:"XOR গেটের বুলিয়ান সমীকরণ হলো Y = A'B + AB'।"},{id:7,question:"What is the Boolean algebraic definition of an XNOR (Exclusive-NOR) gate for inputs A and B?",options:["Y = A'B + AB'","Y = AB + A'B'","Y = (A + B)'","Y = A' + B'"],answer:"Y = AB + A'B'",explanation:"XNOR produces 1 when inputs are equal: Y = (A ⊕ B)' = AB + A'B'.",explanationBn:"XNOR গেটের বুলিয়ান সমীকরণ হলো Y = AB + A'B'।"},{id:8,question:"What is De Morgan's First Law?",options:["(A + B)' = A' · B'","(A · B)' = A' + B'","(A + B)' = A + B","A · B = A + B"],answer:"(A + B)' = A' · B'",explanation:"De Morgan's First Law states: (A + B)' = A' · B' (The complement of a sum is the product of complements).",explanationBn:"ডি মর্গানের প্রথম সূত্র: (A + B)' = A' · B'।"},{id:9,question:"What is De Morgan's Second Law?",options:["(A + B)' = A' · B'","(A · B)' = A' + B'","(A · B)' = A' · B'","(A')' = A"],answer:"(A · B)' = A' + B'",explanation:"De Morgan's Second Law states: (A · B)' = A' + B' (The complement of a product is the sum of complements).",explanationBn:"ডি মর্গানের দ্বিতীয় সূত্র: (A · B)' = A' + B'।"},{id:10,question:"Which of the following is the dual of the identity A + 0 = A?",options:["A · 1 = A","A + 1 = 1","A · 0 = 0","A' · 1 = A"],answer:"A · 1 = A",explanation:"By the Duality Principle, replacing '+' with '·' and '0' with '1' gives A · 1 = A.",explanationBn:"দ্বৈততার নীতি অনুসারে '+' কে '·' এবং '০' কে '১' করলে A · 1 = A পাওয়া যায়।"},{id:11,question:"What is the dual of the Boolean expression: A + B · C?",options:["A · (B + C)","A' · (B' + C')","(A + B) · C","A + B + C"],answer:"A · (B + C)",explanation:"Interchanging '+' and '·' yields A · (B + C). Literal variables remain uncomplemented.",explanationBn:"অপারেটর অদলবদল করলে পাওয়া যায় A · (B + C)।"},{id:12,question:"What is the output of the Boolean function F = A + A'B in simplified form?",options:["A","B","A + B","AB"],answer:"A + B",explanation:"By the Distributive Law / 3rd Absorption Law: A + A'B = (A + A')(A + B) = (1)(A + B) = A + B.",explanationBn:"A + A'B = (A + A')(A + B) = 1 · (A + B) = A + B।"},{id:13,question:"What is the value of the Boolean identity A · (A + B)?",options:["B","A","AB","A + B"],answer:"A",explanation:"By the Absorption Law: A · (A + B) = A · A + A · B = A + AB = A.",explanationBn:"শোষণ সূত্র অনুসারে A · (A + B) = A।"},{id:14,question:"How many rows are present in the truth table of a 4-variable Boolean function?",options:["8","12","16","32"],answer:"16",explanation:"Number of rows in an n-variable truth table = 2^n. For 4 variables: 2^4 = 16 rows.",explanationBn:"৪টি ভেরিয়েবলের জন্য ট্রুথ টেবিলে মোট ২^৪ = ১৬টি সারি থাকে।"},{id:15,question:"A Boolean expression that evaluates to 1 (True) for all possible input combinations is called a:",options:["Tautology","Fallacy / Contradiction","Contingency","Minterm"],answer:"Tautology",explanation:"A Tautology is universally True for all rows in its truth table.",explanationBn:"যে বুলিয়ান রাশি সমস্ত ইনপুটের জন্য সর্বদা ১ আউটপুট দেয় তাকে Tautology বলে।"},{id:16,question:"A Boolean expression that evaluates to 0 (False) for all possible input combinations is called a:",options:["Tautology","Fallacy / Contradiction","Contingency","Maxterm"],answer:"Fallacy / Contradiction",explanation:"A Fallacy or Contradiction is universally False (evaluates to 0) for all input rows.",explanationBn:"যে বুলিয়ান রাশি সমস্ত ইনপুটের জন্য সর্বদা ০ আউটপুট দেয় তাকে Fallacy বা Contradiction বলে।"},{id:17,question:"In a binary Half Adder, what is the equation for the Sum bit?",options:["Sum = A ⊕ B","Sum = A · B","Sum = A + B","Sum = (A ⊕ B)'"],answer:"Sum = A ⊕ B",explanation:"The Sum bit in binary addition is produced by an XOR gate: Sum = A ⊕ B.",explanationBn:"হাফ অ্যাডারের Sum বিটটি XOR গেট দ্বারা উৎপন্ন হয়: Sum = A ⊕ B।"},{id:18,question:"In a binary Half Adder, what is the equation for the Carry bit?",options:["Carry = A ⊕ B","Carry = A · B","Carry = A + B","Carry = (A · B)'"],answer:"Carry = A · B",explanation:"The Carry bit in binary addition is produced by an AND gate: Carry = A · B.",explanationBn:"হাফ অ্যাডারের Carry বিটটি AND গেট দ্বারা উৎপন্ন হয়: Carry = A · B।"},{id:19,question:"What is the standard TTL 7400-series IC number for a Hex Inverter (NOT gate)?",options:["IC 7400","IC 7404","IC 7408","IC 7432"],answer:"IC 7404",explanation:"IC 7404 is the standard TTL Hex Inverter IC.",explanationBn:"IC 7404 হলো হেক্স ইনভার্টার (NOT গেট) আইসি।"},{id:20,question:"What is the standard TTL 7400-series IC number for a Quad 2-Input NAND gate?",options:["IC 7400","IC 7402","IC 7408","IC 7486"],answer:"IC 7400",explanation:"IC 7400 is the standard TTL Quad 2-Input NAND gate IC.",explanationBn:"IC 7400 হলো কোয়াড ২-ইনপুট NAND গেট আইসি।"},{id:21,question:"What is the standard TTL 7400-series IC number for a Quad 2-Input XOR gate?",options:["IC 7408","IC 7432","IC 7486","IC 74266"],answer:"IC 7486",explanation:"IC 7486 is the standard TTL Quad 2-Input XOR gate IC.",explanationBn:"IC 7486 হলো কোয়াড ২-ইনপুট XOR গেট আইসি।"},{id:22,question:"What is the result of the Involution Law: (A')'?",options:["0","1","A'","A"],answer:"A",explanation:"Law of Involution (double negation): (A')' = A.",explanationBn:"ডাবল ইনভার্শন বা ইনভোলিউশন সূত্র অনুযায়ী (A')' = A।"},{id:23,question:"What is the value of the Boolean term A + 1?",options:["A","0","1","2"],answer:"1",explanation:"By the Boundedness / Null Law for OR: A + 1 = 1.",explanationBn:"বুলিয়ান যুক্তিতে A + 1 = 1।"},{id:24,question:"What is the value of the Boolean term A · 0?",options:["0","1","A","A'"],answer:"0",explanation:"By the Boundedness / Null Law for AND: A · 0 = 0.",explanationBn:"বুলিয়ান যুক্তিতে A · 0 = 0।"},{id:25,question:"What is the value of A ⊕ A?",options:["0","1","A","A'"],answer:"0",explanation:"XOR of identical inputs always produces 0: A ⊕ A = A'A + AA' = 0 + 0 = 0.",hint:"Identical inputs in XOR yield 0.",explanationBn:"একই ইনপুট XOR করলে সর্বদা ০ আউটপুট আসে: A ⊕ A = 0।"},{id:26,question:"What is the value of A ⊕ A'?",options:["0","1","A","A'"],answer:"1",explanation:"XOR of complementary inputs always produces 1: A ⊕ A' = A'(A') + A(A')' = A' + A = 1.",explanationBn:"বিপরীত ইনপুট XOR করলে সর্বদা ১ আউটপুট আসে: A ⊕ A' = 1।"},{id:27,question:"Which of the following circuits synthesizes the Sum-of-Products (SOP) canonical form in 2 levels?",options:["AND-OR Circuit","OR-AND Circuit","NAND-NOR Circuit","Inverter-Buffer Circuit"],answer:"AND-OR Circuit",explanation:"An SOP expression (e.g. AB + CD) is implemented by Level 1 AND gates feeding into a Level 2 OR gate.",explanationBn:"SOP রাশিমালাকে ২-লেভেল AND-OR সার্কিট দ্বারা রূপায়ন করা হয়।"},{id:28,question:"Which Boolean theorem states: A + (B · C) = (A + B) · (A + C)?",options:["Distributive Law of OR over AND","Associative Law","Absorption Law","Commutative Law"],answer:"Distributive Law of OR over AND",explanation:"In Boolean algebra, OR distributes over AND: A + BC = (A + B)(A + C).",explanationBn:"এটি হলো OR-এর AND-এর উপর বণ্টন সূত্র (Distributive Law of OR over AND)।"},{id:29,question:"What logic gate is mathematically equivalent to a 'Bubbled OR' gate (OR gate with inverted inputs)?",options:["NOR Gate","NAND Gate","AND Gate","XOR Gate"],answer:"NAND Gate",explanation:"By De Morgan's 2nd Law: A' + B' = (A · B)'. Thus a bubbled OR gate is identical to a NAND gate.",explanationBn:"ডি মর্গানের সূত্রে A' + B' = (AB)', যা একটি NAND গেটের সমতুল্য।"},{id:30,question:"What logic gate is mathematically equivalent to a 'Bubbled AND' gate (AND gate with inverted inputs)?",options:["NAND Gate","NOR Gate","OR Gate","XNOR Gate"],answer:"NOR Gate",explanation:"By De Morgan's 1st Law: A' · B' = (A + B)'. Thus a bubbled AND gate is identical to a NOR gate.",explanationBn:"ডি মর্গানের সূত্রে A' · B' = (A + B)', যা একটি NOR গেটের সমতুল্য।"}],W=`================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (SUBJECT CODE: 083)\r
UNIT 1: COMPUTER SYSTEMS AND ORGANISATION (CSO)\r
TOPIC 11: PRACTICE YOUR SKILL HERE - 30-MARK BOARD EXAMINATION CHALLENGE\r
Educator: Sukanta Hui (Coder & AccoTax, Barrackpore, Kolkata)\r
================================================================================\r
\r
SECTION A: HIGH-YIELD SUBJECTIVE QUESTIONS & MODEL ANSWERS (15 MARKS)\r
--------------------------------------------------------------------------------\r
\r
[Q1] Prove algebraically that A + A'B = A + B. (2 Marks)\r
Answer:\r
  LHS = A + A'B\r
      = (A + A')(A + B)       [By Distributive Law: X + YZ = (X + Y)(X + Z)]\r
      = (1) · (A + B)         [By Complement Law: A + A' = 1]\r
      = A + B                 [By Identity Law: 1 · X = X]\r
      = RHS (Hence Proved).\r
\r
[Q2] Why are NAND and NOR gates called Universal Gates? Draw the logic circuit to realize an OR gate using only NAND gates. (3 Marks)\r
Answer:\r
  (a) Definition (1 Mark):\r
      NAND and NOR gates are called universal gates because any other fundamental Boolean logic gate (NOT, AND, OR) and any combinational logic circuit can be constructed entirely using only NAND gates or only NOR gates without requiring any other gate type.\r
  (b) Realization of OR gate using NAND (2 Marks):\r
      - Gate 1: Invert A using NAND-1 -> A' = (A · A)'\r
      - Gate 2: Invert B using NAND-2 -> B' = (B · B)'\r
      - Gate 3: Feed A' and B' into NAND-3 -> Y = (A' · B')'\r
      - Algebraic Proof: By De Morgan's Law, Y = (A')' + (B')' = A + B.\r
\r
[Q3] State and prove De Morgan's First Law using a truth table. (3 Marks)\r
Answer:\r
  (a) Statement (1 Mark):\r
      "The complement of a Boolean sum is equal to the product of individual complements: (A + B)' = A' · B'."\r
  (b) Truth Table Proof (2 Marks):\r
      A | B | A+B | (A+B)' (LHS) | A' | B' | A'·B' (RHS)\r
      --+---+-----+--------------+----+----+------------\r
      0 | 0 |  0  |      1       | 1  | 1  |     1\r
      0 | 1 |  1  |      0       | 1  | 0  |     0\r
      1 | 0 |  1  |      0       | 0  | 1  |     0\r
      1 | 1 |  1  |      0       | 0  | 0  |     0\r
      Since the column for LHS is identical to the column for RHS for all rows, the law is proved by the Method of Perfect Induction.\r
\r
[Q4] Write the dual of the following Boolean expressions: (2 Marks)\r
  (a) A + B' · C + 0\r
  (b) (X + Y) · (X' + Z) = XZ + X'Y\r
Answer:\r
  (a) Dual = A · (B' + C) · 1 = A(B' + C)\r
  (b) Dual = (X · Y) + (X' · Z) = (X + Z) · (X' + Y)\r
\r
[Q5] Draw the logic circuit diagram for the Boolean function: F(A, B, C) = (A + B') · (A' + C) · B (3 Marks)\r
Answer:\r
  - Level 1: Inverter 1 produces B', Inverter 2 produces A'.\r
  - Level 2: OR Gate 1 combines (A, B') -> G1; OR Gate 2 combines (A', C) -> G2.\r
  - Level 3: 3-Input AND Gate combines G1, G2, and B to produce output F.\r
\r
[Q6] Write the Boolean equation for the Sum and Carry of a binary Half Adder and draw its circuit diagram. (2 Marks)\r
Answer:\r
  - Sum   = A ⊕ B = A'B + AB'  (XOR Gate)\r
  - Carry = A · B              (AND Gate)\r
================================================================================\r
`;function z(){const[l,b]=h.useState("mcq"),[s,d]=h.useState(0),[c,m]=h.useState({}),[n,u]=h.useState(!1),A=(t,a)=>{n||m(x=>({...x,[t]:a}))},R=()=>{m({}),u(!1),d(0)},T=()=>{let t=0;return i.forEach(a=>{c[a.id]===a.answer&&t++}),t},r=i[s],f=T(),S=Math.round(f/i.length*100);return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Interactive Examination Simulator"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight",children:"Practice your Skill here: 30-Question Board Exam Challenge"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Test your complete mastery of Boolean Logic, Logic Gates, Truth Tables, Universal Realizations, Boolean Postulates, and De Morgan's Laws with this 30-mark interactive board exam simulator aligned with CBSE Class XI Computer Science (083) standards."})]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-3",children:[{id:"mcq",label:"1. 30 MCQs Exam Simulator",icon:G},{id:"subjective",label:"2. High-Yield Subjective Drills",icon:w},{id:"faqs",label:"3. Practice FAQs (30 Qs)",icon:j},{id:"notes",label:"4. Printable Document",icon:N}].map(t=>{const a=t.icon;return e.jsxs("button",{onClick:()=>b(t.id),className:`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${l===t.id?"bg-sky-500 text-white shadow-lg shadow-sky-500/25 border-b-2 border-sky-400":"bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/40"}`,children:[e.jsx(a,{size:16}),e.jsx("span",{children:t.label})]},t.id)})}),l==="mcq"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-800/60 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-lg",children:s+1}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Current Question"}),e.jsxs("div",{className:"text-sm font-bold text-white",children:["Question ",s+1," of ",i.length]})]})]}),e.jsxs("div",{className:"flex items-center gap-6",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Attempted"}),e.jsxs("div",{className:"text-sm font-bold text-amber-400",children:[Object.keys(c).length," / ",i.length]})]}),n&&e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Final Score"}),e.jsxs("div",{className:"text-sm font-extrabold text-emerald-400",children:[f," / ",i.length," (",S,"%)"]})]})]}),e.jsx("div",{className:"flex gap-2",children:n?e.jsxs("button",{onClick:R,className:"flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition cursor-pointer",children:[e.jsx(_,{size:14})," Retake Test"]}):e.jsx("button",{onClick:()=>u(!0),disabled:Object.keys(c).length===0,className:"px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-xl shadow transition cursor-pointer",children:"Submit Exam"})})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400",children:"Question Palette:"}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:i.map((t,a)=>{const x=c[t.id]!==void 0,p=s===a;let o="bg-slate-900 text-slate-400 border-slate-800";return p?o="ring-2 ring-sky-500 bg-sky-500/20 text-white font-bold border-sky-400":n?o=c[t.id]===t.answer?"bg-emerald-500/20 text-emerald-400 border-emerald-500/40 font-bold":"bg-rose-500/20 text-rose-400 border-rose-500/40":x&&(o="bg-sky-500/10 text-sky-300 border-sky-500/30"),e.jsx("button",{onClick:()=>d(a),className:`w-8 h-8 rounded-lg text-xs font-mono border transition flex items-center justify-center cursor-pointer ${o}`,children:a+1},t.id)})})]}),r&&e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6",children:[e.jsx("div",{className:"flex items-start justify-between gap-4",children:e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"text-xs font-semibold text-sky-400 uppercase tracking-wider block",children:["Question #",r.id," · 1 Mark"]}),e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white leading-relaxed",children:r.question})]})}),e.jsx("div",{className:"space-y-3",children:r.options.map((t,a)=>{const x=c[r.id]===t,p=t===r.answer;let o="bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900";return x&&(o="bg-sky-500/10 border-sky-500 text-white shadow-md"),n&&(p?o="bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold":x&&!p&&(o="bg-rose-500/20 border-rose-500 text-rose-300")),e.jsxs("button",{onClick:()=>A(r.id,t),disabled:n,className:`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${o}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"w-7 h-7 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-bold font-mono text-slate-400 shrink-0",children:String.fromCharCode(65+a)}),e.jsx("span",{className:"text-xs sm:text-sm font-medium",children:t})]}),n&&p&&e.jsx(M,{size:18,className:"text-emerald-400 shrink-0"}),n&&x&&!p&&e.jsx(q,{size:18,className:"text-rose-400 shrink-0"})]},a)})}),n&&e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(X,{size:16,className:"text-amber-400"}),e.jsx("span",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider",children:"Detailed Solution & Insight"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed font-sans",children:r.explanation}),r.explanationBn&&e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-2 font-sans italic",children:["বাংলা ব্যাখ্যা: ",r.explanationBn]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-slate-800",children:[e.jsxs("button",{onClick:()=>d(t=>Math.max(0,t-1)),disabled:s===0,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800 transition cursor-pointer",children:[e.jsx(P,{size:16})," Previous"]}),e.jsxs("button",{onClick:()=>d(t=>Math.min(i.length-1,t+1)),disabled:s===i.length-1,className:"flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-600 disabled:opacity-40 text-white text-xs font-bold rounded-xl shadow transition cursor-pointer",children:["Next ",e.jsx(Y,{size:16})]})]})]})]}),l==="subjective"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-700/60 pb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(w,{size:20})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"High-Yield Subjective Board Questions & Marking Schemes"}),e.jsx("p",{className:"text-xs text-slate-400",children:"2-mark and 3-mark analytical, proof, and circuit drawing problems."})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-sky-400 uppercase tracking-wider",children:"Question 1 · Algebraic Proof"}),e.jsx("span",{className:"text-xs font-mono text-amber-400 font-bold",children:"2 Marks"})]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Prove algebraically: A + A'B = A + B"}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{children:"LHS = A + A'B"}),e.jsx("div",{children:"    = (A + A')(A + B)     [Distributive Law: X + YZ = (X+Y)(X+Z)]"}),e.jsx("div",{children:"    = (1) · (A + B)         [Complement Law: A + A' = 1]"}),e.jsx("div",{children:"    = A + B                 [Identity Law: 1 · X = X]"}),e.jsx("div",{className:"text-emerald-400 font-bold",children:"    = RHS (Hence Proved)"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider",children:"Question 2 · Universal Realization"}),e.jsx("span",{className:"text-xs font-mono text-amber-400 font-bold",children:"3 Marks"})]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Why are NAND and NOR called Universal Gates? Realize an OR gate using only NAND gates with an algebraic proof."}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Definition (1M):"})," They can synthesize any Boolean function or primary gate (NOT, AND, OR) without needing any other gate type."]}),e.jsxs("p",{className:"font-mono text-sky-300",children:[e.jsx("strong",{children:"Realization (2M):"})," Invert A → (A·A)' = A'; Invert B → (B·B)' = B'; Feed into 3rd NAND → Y = (A' · B')' = (A')' + (B')' = A + B (By De Morgan's Law)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-purple-400 uppercase tracking-wider",children:"Question 3 · Duality"}),e.jsx("span",{className:"text-xs font-mono text-amber-400 font-bold",children:"2 Marks"})]}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Write the duals of: (a) A + B'C + 0, (b) (X+Y)(X'+Z) = XZ + X'Y"}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{children:"(a) Dual = A · (B' + C) · 1 = A(B' + C)"}),e.jsx("div",{children:"(b) Dual = (X · Y) + (X' · Z) = (X + Z) · (X' + Y)"})]})]})]})]})}),l==="faqs"&&e.jsx(v,{title:"CBSE Class XI Computer Science (083) – Board Examination Practice FAQs",questions:i}),l==="notes"&&e.jsx(I,{content:W,title:"CBSE Class XI CS 083 – 30-Mark Practice Exam & Subjective Solutions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Practice Solutions Document",downloadFileName:"topic11_practice_drills.txt"}),e.jsx(O,{note:"Excellent work! Completing Module 002 (Boolean Logic, Postulates, Logic Gates & Circuit Design) builds a solid foundation for your CBSE Class XI Computer Science (083) curriculum. Review your mistakes in the 30-MCQ challenge, memorize the universal gate counts (1-2-3-4-5), and keep practicing circuit drawing with pencil and ruler! — Sukanta Hui"})]})})}const K=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"}));export{V as T,K as a};
