import{j as e,b as g}from"./vendor-react-core-ChRuzK86.js";import{F as _,T as w,P as B}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as S}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{g as j,ad as k,H as T,k as N,j as C,u as D,c as O,R,f as I,l as A,x as E}from"./vendor-icons-DglONwLN.js";const M=[{id:1,question:"What is the base (radix) of the Hexadecimal number system?",options:["2","8","10","16"],correctAnswer:3,explanation:"The Hexadecimal system uses base 16 and contains 16 distinct symbols: 0 to 9 representing numeric values 0–9, and letters A through F representing values 10 through 15.",hint:"Hexa (6) + Deci (10) = Base 16."},{id:2,question:"What is the decimal equivalent of the binary number (110101)₂?",options:["45","53","55","61"],correctAnswer:1,explanation:"(110101)₂ = 1×2⁵ + 1×2⁴ + 0×2³ + 1×2² + 0×2¹ + 1×2⁰ = 32 + 16 + 0 + 4 + 0 + 1 = 53₁₀.",hint:"Sum powers of 2 for each '1' bit: 32 + 16 + 4 + 1."},{id:3,question:"Convert decimal number (156)₁₀ to its binary representation:",options:["(10011100)₂","(10111100)₂","(10011010)₂","(11001100)₂"],correctAnswer:0,explanation:"156 / 2 = 78 (rem 0), 78 / 2 = 39 (rem 0), 39 / 2 = 19 (rem 1), 19 / 2 = 9 (rem 1), 9 / 2 = 4 (rem 1), 4 / 2 = 2 (rem 0), 2 / 2 = 1 (rem 0), 1 / 2 = 0 (rem 1). Reading remainders from bottom to top yields (10011100)₂.",hint:"128 + 16 + 8 + 4 = 156 -> Bits at positions 7, 4, 3, 2 are 1."},{id:4,question:"How many binary bits are required to represent a single Octal digit (base 8)?",options:["2 bits","3 bits","4 bits","8 bits"],correctAnswer:1,explanation:"Since 2³ = 8, exactly 3 binary bits are required and sufficient to represent any octal digit from 0 to 7 (e.g. 7₈ = 111₂).",hint:"2 to the power 3 equals 8."},{id:5,question:"How many binary bits are required to represent a single Hexadecimal digit (base 16)?",options:["2 bits","3 bits","4 bits","16 bits"],correctAnswer:2,explanation:"Since 2⁴ = 16, a single hexadecimal digit (0 to F) maps directly to a 4-bit nibble (e.g. F₁₆ = 1111₂).",hint:"2 to the power 4 equals 16 (a nibble)."},{id:6,question:"Convert the binary number (101101110)₂ directly into Octal:",options:["(556)₈","(566)₈","(554)₈","(567)₈"],correctAnswer:0,explanation:"Group bits in triplets from right to left: 101 | 101 | 110 -> 101₂ = 5, 101₂ = 5, 110₂ = 6. Result is (556)₈.",hint:"Group into 3-bit triplets from right to left: 101 101 110."},{id:7,question:"Convert the binary number (110110101111)₂ directly into Hexadecimal:",options:["(DAF)₁₆","(D8F)₁₆","(CBF)₁₆","(CAF)₁₆"],correctAnswer:0,explanation:"Group bits in nibbles (4-bit chunks) from right to left: 1101 | 1010 | 1111 -> 1101₂ = 13 (D), 1010₂ = 10 (A), 1111₂ = 15 (F). Result is (DAF)₁₆.",hint:"1101 = D, 1010 = A, 1111 = F."},{id:8,question:"Convert the Hexadecimal value (2B)₁₆ to Decimal:",options:["41","43","45","47"],correctAnswer:1,explanation:"(2B)₁₆ = 2×16¹ + B×16⁰ = 2×16 + 11×1 = 32 + 11 = 43₁₀.",hint:"B in hexadecimal represents the value 11."},{id:9,question:"What is the decimal equivalent of the fractional binary number (0.101)₂ [Enrichment]?",options:["0.5","0.625","0.75","0.875"],correctAnswer:1,explanation:"(0.101)₂ = 1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 1/2 + 0 + 1/8 = 0.5 + 0.125 = 0.625₁₀.",hint:"Powers of 2 for negative exponents: 2^-1 = 0.5, 2^-2 = 0.25, 2^-3 = 0.125."},{id:10,question:"Convert fractional decimal (0.375)₁₀ to Binary [Enrichment]:",options:["(0.011)₂","(0.101)₂","(0.110)₂","(0.001)₂"],correctAnswer:0,explanation:"Multiply by 2 successively: 0.375 × 2 = 0.75 (int 0), 0.75 × 2 = 1.5 (int 1, frac 0.5), 0.5 × 2 = 1.0 (int 1, frac 0.0). Reading integers top to bottom gives (0.011)₂.",hint:"Successive multiplication by 2."},{id:11,question:"Convert Octal (347)₈ to Binary:",options:["(011100111)₂","(011101111)₂","(100100111)₂","(011110111)₂"],correctAnswer:0,explanation:"Expand each octal digit into 3 binary bits: 3 -> 011, 4 -> 100, 7 -> 111. Result is (011100111)₂.",hint:"3 = 011, 4 = 100, 7 = 111."},{id:12,question:"Convert Hexadecimal (A5C)₁₆ to Binary:",options:["(101001011100)₂","(101001011010)₂","(101101011100)₂","(101010011100)₂"],correctAnswer:0,explanation:"Expand each hex digit into 4 bits: A (10) -> 1010, 5 -> 0101, C (12) -> 1100. Combining gives (101001011100)₂.",hint:"A=1010, 5=0101, C=1100."},{id:13,question:"Convert Octal (72)₈ to Decimal:",options:["56","58","60","62"],correctAnswer:1,explanation:"(72)₈ = 7×8¹ + 2×8⁰ = 56 + 2 = 58₁₀.",hint:"7 times 8 plus 2."},{id:14,question:"Convert Decimal (255)₁₀ to Hexadecimal:",options:["(EE)₁₆","(FE)₁₆","(FF)₁₆","(EF)₁₆"],correctAnswer:2,explanation:"255 / 16 = 15 with remainder 15. 15 = F in hex. Thus (FF)₁₆.",hint:"Maximum value representable in a single byte (8 bits all 1s = 255 = 0xFF)."},{id:15,question:"What is the binary sum of (1011)₂ + (0110)₂?",options:["(10001)₂","(10000)₂","(10010)₂","(10101)₂"],correctAnswer:0,explanation:"1011₂ (11) + 0110₂ (6) = 17₁₀ = (10001)₂ (16 + 1).",hint:"11 + 6 = 17 in decimal = 10001 in binary."},{id:16,question:"What is the base of the Octal number system?",options:["2","8","10","16"],correctAnswer:1,explanation:"The Octal number system uses base 8 and digits 0, 1, 2, 3, 4, 5, 6, 7.",hint:"Octal uses 8 symbols."},{id:17,question:"Which of the following is NOT a valid Octal number?",options:["(745)₈","(618)₈","(302)₈","(123)₈"],correctAnswer:1,explanation:"(618)₈ is invalid because the digit '8' does not exist in base 8 (valid digits are 0 through 7).",hint:"Look for digits greater than 7."},{id:18,question:"Which of the following is NOT a valid Hexadecimal number?",options:["(10A)₁₆","(B2G)₁₆","(C0D)₁₆","(F99)₁₆"],correctAnswer:1,explanation:"(B2G)₁₆ is invalid because 'G' is not a hexadecimal digit (valid alphabetic digits are A through F).",hint:"Hex letters range only from A to F."},{id:19,question:"Convert (101011.11)₂ to Decimal [Enrichment]:",options:["43.5","43.75","42.75","43.25"],correctAnswer:1,explanation:"Integer part: 101011₂ = 32 + 8 + 2 + 1 = 43. Fractional part: .11₂ = 1/2 + 1/4 = 0.5 + 0.25 = 0.75. Total = 43.75₁₀.",hint:"101011 is 43, .11 is 0.75."},{id:20,question:"Convert Octal (157)₈ to Hexadecimal:",options:["(6F)₁₆","(5F)₁₆","(7E)₁₆","(6E)₁₆"],correctAnswer:0,explanation:"Octal to Binary: 157₈ = 001 101 111₂ = (01101111)₂. Regroup into 4-bit nibbles: 0110 | 1111 -> 0110₂ = 6, 1111₂ = F. Result is (6F)₁₆.",hint:"Convert through binary as a bridge: Octal -> Binary -> Hex."},{id:21,question:"Why do computer scientists frequently use Hexadecimal and Octal notation?",options:["Because CPUs execute hexadecimal circuits directly","As a human-readable shorthand representation for long, unwieldy binary bitstrings","Because decimal numbers take more RAM storage","Because Python requires all integers in hexadecimal format"],correctAnswer:1,explanation:"Hexadecimal (1 hex digit = 4 bits) and Octal (1 octal digit = 3 bits) serve as compact, human-readable shorthand representations for binary memory addresses, byte values, and color codes (e.g. #FFFFFF).",hint:"Compact shorthand for long strings of 0s and 1s."},{id:22,question:"What is the decimal equivalent of (11.001)₂ [Enrichment]?",options:["3.125","3.25","3.5","3.0625"],correctAnswer:0,explanation:"Integer: 11₂ = 3. Fractional: .001₂ = 0×2⁻¹ + 0×2⁻² + 1×2⁻³ = 1/8 = 0.125. Total = 3.125₁₀.",hint:"11 is 3, 001 is 1/8 = 0.125."},{id:23,question:"In Python, which prefix denotes a hexadecimal integer literal?",options:["0b","0o","0x","0h"],correctAnswer:2,explanation:"In Python, `0x` or `0X` specifies hexadecimal (e.g. `0xFF` evaluates to `255`), `0b` denotes binary, and `0o` denotes octal.",hint:"0x is for Hex, 0b is for Binary, 0o is for Octal."},{id:24,question:"Convert Decimal (77)₁₀ to Octal:",options:["(114)₈","(115)₈","(116)₈","(125)₈"],correctAnswer:1,explanation:"77 / 8 = 9 (rem 5), 9 / 8 = 1 (rem 1), 1 / 8 = 0 (rem 1). Reading remainders upwards: (115)₈. Check: 1×64 + 1×8 + 5×1 = 77.",hint:"Divide by 8 repeatedly and read remainders."},{id:25,question:"Case Study: Debangshu is debugging a memory crash and finds the pointer address 0x7FFE9B40. How many bytes does this hexadecimal string represent?",options:["4 bytes (32 bits)","8 bytes (64 bits)","2 bytes (16 bits)","16 bytes (128 bits)"],correctAnswer:0,explanation:"The address has 8 hex digits (`7FFE9B40`). Since each hex digit equals 4 bits (half a byte), 8 hex digits = 8 × 4 = 32 bits = 4 bytes.",hint:"Each hex digit represents 4 bits. 8 digits * 4 bits = 32 bits = 4 bytes."}],L=`================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (SUBJECT CODE: 083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION (CSO) - 10 MARKS\r
MODULE 002_001: NUMBER SYSTEMS & RADIX CONVERSION MATHEMATICS\r
================================================================================\r
Educator: Sukanta Hui | Institute: Coder & AccoTax | Location: Barrackpore, Kolkata\r
Official Syllabus Aligned: 2024-25 / 2025-26 Senior Secondary Computer Science\r
\r
1. NUMBER SYSTEMS TAXONOMY\r
--------------------------------------------------------------------------------\r
A Positional Number System is a mathematical system where the value of a digit is\r
determined by the digit itself, its position (weight), and the base (radix) of the system:\r
Value = Sum of (Digit_i * Base^i)\r
\r
1. BINARY (Base 2 / Radix 2):\r
   - Digits: {0, 1}\r
   - Weight: Powers of 2 (2^0=1, 2^1=2, 2^2=4, 2^3=8, 2^4=16, 2^5=32, 2^6=64, 2^7=128...)\r
   - Standard unit for physical digital hardware (high/low voltage levels).\r
\r
2. OCTAL (Base 8 / Radix 8):\r
   - Digits: {0, 1, 2, 3, 4, 5, 6, 7}\r
   - Weight: Powers of 8 (8^0=1, 8^1=8, 8^2=64, 8^3=512...)\r
   - Relationship with Binary: 1 Octal digit = 3 Binary bits (2^3 = 8).\r
\r
3. DECIMAL (Base 10 / Radix 10):\r
   - Digits: {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}\r
   - Weight: Powers of 10 (10^0=1, 10^1=10, 10^2=100, 10^3=1000...)\r
   - Natural human counting system.\r
\r
4. HEXADECIMAL (Base 16 / Radix 16):\r
   - Digits: {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F}\r
   - Letters: A=10, B=11, C=12, D=13, E=14, F=15.\r
   - Weight: Powers of 16 (16^0=1, 16^1=16, 16^2=256, 16^3=4096...)\r
   - Relationship with Binary: 1 Hex digit = 4 Binary bits (1 Nibble) (2^4 = 16).\r
\r
2. MASTER CONVERSION ALGORITHMS\r
--------------------------------------------------------------------------------\r
A. ANY BASE TO DECIMAL:\r
   Multiply each digit by (Base^position) and calculate the sum.\r
   Example: (1101)₂ = 1*2³ + 1*2² + 0*2¹ + 1*2⁰ = 8 + 4 + 0 + 1 = 13₁₀\r
   Example: (3A5)₁₆ = 3*16² + 10*16¹ + 5*16⁰ = 3*256 + 160 + 5 = 933₁₀\r
\r
B. DECIMAL TO ANY BASE:\r
   Repeatedly divide the decimal integer by the target base, record remainders,\r
   and read remainders from BOTTOM TO TOP (Least Significant Remainder is top,\r
   Most Significant Remainder is bottom).\r
\r
C. BINARY <-> OCTAL SHORTCUT:\r
   - Binary -> Octal: Group binary bits in triplets (3 bits) from RIGHT TO LEFT for\r
     integer part. Replace each 3-bit group with its single octal digit.\r
     (101110)₂ = 101 | 110 = (56)₈\r
   - Octal -> Binary: Replace each octal digit with its exact 3-bit binary equivalent.\r
     (73)₈ = 111 | 011 = (111011)₂\r
\r
D. BINARY <-> HEXADECIMAL SHORTCUT:\r
   - Binary -> Hexadecimal: Group binary bits in nibbles (4 bits) from RIGHT TO LEFT.\r
     Replace each 4-bit group with its single hexadecimal symbol.\r
     (11011011)₂ = 1101 | 1011 = (DB)₁₆\r
   - Hexadecimal -> Binary: Replace each hex digit with its exact 4-bit binary nibble.\r
     (A4)₁₆ = 1010 | 0100 = (10100100)₂\r
\r
E. OCTAL <-> HEXADECIMAL:\r
   Always use BINARY as the intermediate conversion bridge:\r
   Octal (Base 8) <---> Binary (Base 2) <---> Hexadecimal (Base 16)\r
\r
3. [ENRICHMENT / ADVANCED CONCEPT] FRACTIONAL RADIX CONVERSIONS\r
--------------------------------------------------------------------------------\r
A. FRACTIONAL BINARY TO DECIMAL:\r
   Multiply fractional digits by negative powers of 2 (2⁻¹ = 0.5, 2⁻² = 0.25, 2⁻³ = 0.125, 2⁻⁴ = 0.0625).\r
   Example: (0.1011)₂ = 1*0.5 + 0*0.25 + 1*0.125 + 1*0.0625 = 0.6875₁₀\r
\r
B. FRACTIONAL DECIMAL TO BINARY:\r
   Repeatedly MULTIPLY the fractional part by 2. Record the integer part (0 or 1),\r
   keep the new fractional part, and repeat until fractional part reaches 0 or\r
   desired precision is reached. Read recorded integers from TOP TO BOTTOM.\r
   Example: (0.625)₁₀\r
   0.625 * 2 = 1.25 -> Int: 1, Frac: 0.25\r
   0.250 * 2 = 0.50 -> Int: 0, Frac: 0.50\r
   0.500 * 2 = 1.00 -> Int: 1, Frac: 0.00 (Done!)\r
   Result: (0.101)₂\r
\r
================================================================================\r
END OF REVISION NOTES - MODULE 002_001\r
================================================================================\r
`,H=`"""\r
================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (083) - UNIT I\r
MODULE 002_001: NUMBER SYSTEM & RADIX CONVERSION LABORATORY\r
Topic: Complete Radix Converter Suite (Binary, Octal, Decimal, Hexadecimal)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
"""\r
\r
from typing import Tuple\r
\r
\r
def decimal_to_base_detailed(dec_num: int, target_base: int) -> Tuple[str, list]:\r
    """Converts a decimal integer to any base (2, 8, 16) with step-by-step division steps."""\r
    if dec_num == 0:\r
        return "0", []\r
\r
    digits_map = "0123456789ABCDEF"\r
    steps = []\r
    current = dec_num\r
    result_chars = []\r
\r
    while current > 0:\r
        quotient = current // target_base\r
        remainder = current % target_base\r
        symbol = digits_map[remainder]\r
        steps.append({\r
            "current": current,\r
            "quotient": quotient,\r
            "remainder": remainder,\r
            "symbol": symbol\r
        })\r
        result_chars.append(symbol)\r
        current = quotient\r
\r
    converted_str = "".join(reversed(result_chars))\r
    return converted_str, steps\r
\r
\r
def fractional_decimal_to_binary(fractional_part: float, max_bits: int = 8) -> Tuple[str, list]:\r
    """[Enrichment] Converts fractional decimal (0.0 < f < 1.0) to binary using successive multiplication."""\r
    steps = []\r
    frac = fractional_part\r
    bits = []\r
\r
    for bit_index in range(max_bits):\r
        multiplied = frac * 2.0\r
        int_bit = int(multiplied)\r
        new_frac = multiplied - int_bit\r
        steps.append({\r
            "step": bit_index + 1,\r
            "expression": f"{frac:.4f} * 2",\r
            "multiplied": multiplied,\r
            "int_bit": int_bit,\r
            "new_frac": new_frac\r
        })\r
        bits.append(str(int_bit))\r
        frac = new_frac\r
        if abs(frac) < 1e-9:\r
            break\r
\r
    return "0." + "".join(bits), steps\r
\r
\r
def demonstrate_all_conversions(value_dec: int):\r
    """Prints comprehensive conversion tables across Binary, Octal, Decimal, and Hex."""\r
    bin_str, bin_steps = decimal_to_base_detailed(value_dec, 2)\r
    oct_str, oct_steps = decimal_to_base_detailed(value_dec, 8)\r
    hex_str, hex_steps = decimal_to_base_detailed(value_dec, 16)\r
\r
    print("=" * 60)\r
    print(f"RADIX CONVERSION AUDIT FOR DECIMAL ({value_dec})₁₀")\r
    print("=" * 60)\r
    print(f"Binary Representation (Base 2):  ({bin_str})₂")\r
    print(f"Octal Representation (Base 8):   ({oct_str})₈")\r
    print(f"Hexadecimal (Base 16):           ({hex_str})₁₆")\r
    print("-" * 60)\r
\r
    print("\\n--- Step-by-Step Division by 2 (Decimal to Binary) ---")\r
    for s in bin_steps:\r
        print(f"{s['current']:4d} ÷ 2 = {s['quotient']:4d} | Remainder = {s['symbol']}")\r
    print(f"Read upwards: ({bin_str})₂")\r
\r
\r
if __name__ == "__main__":\r
    # Test with standard Class XI exam numbers\r
    sample_decimal = 156\r
    demonstrate_all_conversions(sample_decimal)\r
\r
    # Fractional conversion demonstration [Enrichment]\r
    print("\\n" + "=" * 60)\r
    print("[ENRICHMENT] FRACTIONAL RADIX CONVERSION: (0.625)₁₀ -> BINARY")\r
    print("=" * 60)\r
    frac_bin, frac_steps = fractional_decimal_to_binary(0.625)\r
    for s in frac_steps:\r
        print(f"Step {s['step']}: {s['expression']} = {s['multiplied']:.3f} -> Extracted Bit: {s['int_bit']}")\r
    print(f"Result: {frac_bin}₂")\r
`,F=()=>{const[n,p]=g.useState(156),i=Math.max(0,Math.floor(Number(n)||0)),x=i.toString(2),m=i.toString(8),b=i.toString(16).toUpperCase(),d=((a,c)=>{if(a===0)return[{current:0,quotient:0,rem:0}];const t=[];let r=a;for(;r>0;){const l=Math.floor(r/c),o=r%c,y=o>9?String.fromCharCode(55+o):o;t.push({current:r,quotient:l,remainder:y}),r=l}return t})(i,2);return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(O,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive Multi-Base Radix Calculator & Step Visualizer"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Type any positive decimal number to dynamically view binary, octal, hexadecimal representations and step-by-step division."})]})]})}),e.jsxs("div",{className:"max-w-md",children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Decimal Number (Base 10):"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",min:"0",max:"1000000",value:n,onChange:a=>p(a.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-sky-500 font-mono font-bold",placeholder:"e.g. 156"}),e.jsxs("button",{onClick:()=>p(Math.floor(Math.random()*255)+1),className:"px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 shrink-0",children:[e.jsx(R,{size:14})," Random"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-sky-950/30 p-4 rounded-xl border border-sky-500/40 space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-sky-400 font-semibold",children:[e.jsx("span",{children:"BINARY (Base 2)"}),e.jsx("span",{className:"font-mono text-[10px] bg-sky-500/20 px-2 py-0.5 rounded",children:"0b"})]}),e.jsxs("p",{className:"text-lg font-mono font-extrabold text-white tracking-wider break-all",children:[x," ",e.jsx("sub",{className:"text-sky-400 text-xs font-sans",children:"2"})]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block pt-1",children:["Grouping: ",x.replace(/(.{4})/g,"$1 ").trim()]})]}),e.jsxs("div",{className:"bg-emerald-950/30 p-4 rounded-xl border border-emerald-500/40 space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-emerald-400 font-semibold",children:[e.jsx("span",{children:"OCTAL (Base 8)"}),e.jsx("span",{className:"font-mono text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded",children:"0o"})]}),e.jsxs("p",{className:"text-lg font-mono font-extrabold text-white tracking-wider",children:[m," ",e.jsx("sub",{className:"text-emerald-400 text-xs font-sans",children:"8"})]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block pt-1",children:["3-bit chunks: ",m.split("").map(a=>Number(a).toString(2).padStart(3,"0")).join(" ")]})]}),e.jsxs("div",{className:"bg-purple-950/30 p-4 rounded-xl border border-purple-500/40 space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-purple-400 font-semibold",children:[e.jsx("span",{children:"HEXADECIMAL (Base 16)"}),e.jsx("span",{className:"font-mono text-[10px] bg-purple-500/20 px-2 py-0.5 rounded",children:"0x"})]}),e.jsxs("p",{className:"text-lg font-mono font-extrabold text-white tracking-wider",children:[b," ",e.jsx("sub",{className:"text-purple-400 text-xs font-sans",children:"16"})]}),e.jsxs("span",{className:"text-[11px] text-slate-400 block pt-1",children:["4-bit nibbles: ",b.split("").map(a=>parseInt(a,16).toString(2).padStart(4,"0")).join(" ")]})]})]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2",children:[e.jsx(I,{size:15,className:"text-sky-400"})," Repeated Division by 2 (Decimal ",i," → Binary)"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-400 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-2 px-3",children:"Division Expression"}),e.jsx("th",{className:"py-2 px-3",children:"Quotient"}),e.jsx("th",{className:"py-2 px-3 text-sky-400 font-bold",children:"Remainder"}),e.jsx("th",{className:"py-2 px-3",children:"Significance"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60",children:d.map((a,c)=>e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"py-2 px-3",children:[a.current," ÷ 2"]}),e.jsx("td",{className:"py-2 px-3",children:a.quotient}),e.jsx("td",{className:"py-2 px-3 font-bold text-sky-300",children:a.remainder}),e.jsx("td",{className:"py-2 px-3 text-slate-400 text-[11px]",children:c===0?"LSB (Least Significant Bit)":c===d.length-1?"MSB (Most Significant Bit)":`Bit position ${c}`})]},c))})]})}),e.jsxs("div",{className:"bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs text-slate-300 flex items-center justify-between",children:[e.jsxs("span",{children:["Read remainders from ",e.jsx("strong",{children:"BOTTOM (MSB) to TOP (LSB)"}),":"]}),e.jsxs("span",{className:"font-mono font-bold text-sky-400",children:["(",x,")₂"]})]})]})]})};function P(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · 10 Marks"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Module 002_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core + Enrichment"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight",children:"Number Systems & Radix Conversions: Binary, Octal, Decimal & Hexadecimal"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed",children:"Master the mathematical foundations of digital data representation. Learn rigorous integer radix conversions, 3-bit octal / 4-bit hexadecimal shortcuts, and fractional base transformations."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-lg space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(j,{size:20})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold text-white tracking-tight",children:"In Simple Words: Counting in Different Currencies"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding positional weights and number system bases"})]})]}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Humans count in ",e.jsx("strong",{children:"Decimal (Base 10)"})," because we evolved with 10 fingers. Computers, however, operate using electronic transistors that only understand two physical states: ",e.jsx("strong",{children:"ON (1)"})," and ",e.jsx("strong",{children:"OFF (0)"}),". Octal (Base 8) and Hexadecimal (Base 16) are convenient shorthand dialects designed for humans to write long binary bitstreams cleanly."]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(F,{})}),e.jsxs("div",{className:"bg-slate-900/60 p-6 rounded-2xl border border-purple-500/30 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40",children:"Enrichment / Advanced Concept"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Fractional Radix Conversions (Successive Multiplication)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-sky-400 text-sm",children:"Fractional Decimal to Binary"}),e.jsxs("p",{className:"leading-relaxed",children:["To convert $(0.625)_",10,"$ to binary, multiply by 2 successively and extract the integer portion:"]}),e.jsxs("div",{className:"font-mono bg-slate-900 p-2 rounded text-[11px] space-y-0.5",children:[e.jsxs("div",{children:["0.625 × 2 = 1.250 → Extracted: ",e.jsx("strong",{children:"1"})]}),e.jsxs("div",{children:["0.250 × 2 = 0.500 → Extracted: ",e.jsx("strong",{children:"0"})]}),e.jsxs("div",{children:["0.500 × 2 = 1.000 → Extracted: ",e.jsx("strong",{children:"1"})," (Done)"]}),e.jsx("div",{className:"text-emerald-400 pt-1",children:"Read Top-to-Bottom: (0.101)₂"})]})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Fractional Binary to Decimal"}),e.jsxs("p",{className:"leading-relaxed",children:["Multiply digits following the radix point by decreasing negative powers of 2 ($2^",-1,"=0.5$, $2^",-2,"=0.25$, $2^",-3,"=0.125$):"]}),e.jsxs("div",{className:"font-mono bg-slate-900 p-2 rounded text-[11px] space-y-0.5",children:[e.jsx("div",{children:"(0.101)₂ = 1×2⁻¹ + 0×2⁻² + 1×2⁻³"}),e.jsx("div",{children:"= 0.5 + 0 + 0.125"}),e.jsx("div",{className:"text-sky-400 pt-1",children:"= (0.625)₁₀"})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(k,{size:18})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"Python Laboratory: Automated Radix Conversion Suite"}),e.jsx("p",{className:"text-xs text-slate-400",children:"A Python script executing integer repeated division and fractional successive multiplication algorithms."})]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 shadow-2xl",children:e.jsx(S,{fileModule:H,title:"radix_converter_suite.py – Radix Mathematics & Fractional Engine",highlightLines:[12,24,38,55]})})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(T,{size:18})}),e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"Real-World Case Studies: Number Systems in Engineering"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-sky-400",children:"1. HTML/CSS Hex Color Codes"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Colors are represented by 24-bit RGB values. `#38BDF8` breaks into three 8-bit hex pairs: Red `38` (56), Green `BD` (189), and Blue `F8` (248)."})]}),e.jsxs("div",{className:"bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-400",children:"2. Unix File Permissions (Octal)"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Linux permissions (`chmod 755`) use 3-digit octal. `7` = `111` (Read, Write, Execute), `5` = `101` (Read, Execute)."})]}),e.jsxs("div",{className:"bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-purple-400",children:"3. IPv6 & MAC Addresses"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Hardware Network MAC addresses (`00:1A:2B:3C:4D:5E`) utilize 48-bit hexadecimal strings to uniquely identify network interface cards."})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-rose-300 flex items-center gap-2",children:[e.jsx(N,{size:16})," Common Examination Pitfalls"]}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-rose-400 font-bold shrink-0",children:"✗"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Reading Remainders Downwards:"})," When converting decimal to binary/octal/hex, write remainders from ",e.jsx("strong",{children:"bottom to top"})," (MSB to LSB)."]})]}),e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-rose-400 font-bold shrink-0",children:"✗"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Invalid Digits in Base:"})," Writing digit 8 in octal or G in hexadecimal. Octal digits are only 0–7; Hex digits are 0–9 and A–F."]})]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx(C,{size:16})," Best Practices & Answering Strategy"]}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Use 3-bit / 4-bit Grouping:"})," Convert Octal ↔ Binary in 3-bit chunks; Hexadecimal ↔ Binary in 4-bit nibbles."]})]}),e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Pad with Leading Zeros:"})," Always pad integer binary groupings on the left (e.g. `11` → `0011` for hex or `011` for octal)."]})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(D,{size:18})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"Exam Preparation & Conceptual Self-Assessment (25 Questions)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Test your mastery of number system conversions, binary math, and hexadecimal representation."})]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(_,{questions:M})})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(w,{}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(B,{content:L,filename:"002_001_number_systems_conversion_notes.txt"})})]})]})})}const xe=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),q=[{question:"What is the binary equivalent of decimal number 43 using successive division?",options:["(101011)₂","(110101)₂","(101101)₂","(111001)₂"],correctAnswer:0,explanation:"43/2=21 (rem 1), 21/2=10 (rem 1), 10/2=5 (rem 0), 5/2=2 (rem 1), 2/2=1 (rem 0), 1/2=0 (rem 1). Reading bottom to top gives (101011)₂."},{question:"What is the octal equivalent of decimal number 198?",options:["(306)₈","(286)₈","(316)₈","(276)₈"],correctAnswer:0,explanation:"198/8 = 24 (rem 6), 24/8 = 3 (rem 0), 3/8 = 0 (rem 3). Reading bottom to top gives (306)₈."},{question:"When converting (254)₁₀ to Hexadecimal, the first remainder obtained is 14. Which symbol must replace 14?",options:["D","E","F","C"],correctAnswer:1,explanation:"In hexadecimal notation: 10=A, 11=B, 12=C, 13=D, 14=E, 15=F. Therefore, 14 is represented by 'E'."},{question:`Assertion (A): When converting a decimal integer to binary, remainders must be recorded from the last division step (bottom) up to the first (top).
Reason (R): The last remainder corresponds to the Most Significant Bit (MSB), which holds the highest positional weight (2ⁿ).`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"The first remainder obtained represents 2⁰ (LSB), while subsequent remainders represent higher powers of 2 up to the MSB."},{question:"What is the hexadecimal representation of decimal number 175?",options:["(AF)₁₆","(BA)₁₆","(FA)₁₆","(A7)₁₆"],correctAnswer:0,explanation:"175/16 = 10 with remainder 15 ('F'). 10/16 = 0 with remainder 10 ('A'). Reading bottom to top gives (AF)₁₆."}],W=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 1: DECIMAL TO BINARY, OCTAL, AND HEXADECIMAL CONVERSION\r
================================================================================\r
\r
1. THE SUCCESSIVE DIVISION ALGORITHM (INTEGER PART):\r
To convert an integer from Decimal (Base 10) to any target base 'R' (Binary Base 2, Octal Base 8, Hexadecimal Base 16):\r
- Step 1: Divide the decimal number by the target base R using integer division.\r
- Step 2: Record the integer quotient and the remainder (0 <= Remainder < R).\r
- Step 3: Replace the decimal number with the quotient obtained in Step 2.\r
- Step 4: Repeat Steps 1 through 3 until the quotient becomes 0.\r
- Step 5: Read the remainders from BOTTOM to TOP (the last remainder obtained is the Most Significant Bit/Digit - MSB, and the first remainder is the Least Significant Bit/Digit - LSB).\r
\r
2. WORKED EXAMPLES:\r
\r
Example 1: Convert (156)₁₀ to Binary (Base 2)\r
156 / 2 = 78 , Remainder: 0 (LSB)\r
 78 / 2 = 39 , Remainder: 0\r
 39 / 2 = 19 , Remainder: 1\r
 19 / 2 =  9 , Remainder: 1\r
  9 / 2 =  4 , Remainder: 1\r
  4 / 2 =  2 , Remainder: 0\r
  2 / 2 =  1 , Remainder: 0\r
  1 / 2 =  0 , Remainder: 1 (MSB)\r
Reading bottom to top: (156)₁₀ = (10011100)₂\r
\r
Example 2: Convert (156)₁₀ to Octal (Base 8)\r
156 / 8 = 19 , Remainder: 4 (LSB)\r
 19 / 8 =  2 , Remainder: 3\r
  2 / 8 =  0 , Remainder: 2 (MSB)\r
Reading bottom to top: (156)₁₀ = (234)₈\r
\r
Example 3: Convert (156)₁₀ to Hexadecimal (Base 16)\r
156 / 16 = 9 , Remainder: 12 (Letter 'C') (LSB)\r
  9 / 16 = 0 , Remainder:  9 (MSB)\r
Reading bottom to top: (156)₁₀ = (9C)₁₆\r
\r
3. HEXADECIMAL DIGIT SYMBOLS (10 to 15):\r
10 = A, 11 = B, 12 = C, 13 = D, 14 = E, 15 = F\r
\r
4. CBSE EXAMINATION PITFALLS & TIPS:\r
- Common Mistake: Reading remainders from TOP to BOTTOM instead of BOTTOM to TOP.\r
- Common Mistake: Writing remainder 12 as "12" in hexadecimal instead of single digit symbol 'C'.\r
- Always show the complete vertical division ladder in subjective 2-mark or 3-mark questions.\r
`,U=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: decimal_to_all_bases.py\r
Topic 1: Decimal to Binary, Octal, and Hexadecimal Conversion (Successive Division Method)\r
\r
Demonstrates:\r
1. Successive Division by Target Base (2, 8, 16)\r
2. Recording Remainders from Bottom to Top (MSB to LSB)\r
3. Step-by-step trace formatting suitable for CBSE board examination answers\r
"""\r
\r
def decimal_to_base_with_trace(decimal_num: int, base: int) -> tuple:\r
    """\r
    Converts a positive decimal integer into the specified target base (2, 8, or 16)\r
    using the successive division method, recording step-by-step quotients and remainders.\r
    """\r
    base_names = {2: "Binary", 8: "Octal", 16: "Hexadecimal"}\r
    hex_symbols = "0123456789ABCDEF"\r
    \r
    print(f"\\n--- [DECIMAL TO {base_names.get(base, f'BASE-{base}').upper()} (SUCCESSIVE DIVISION BY {base})] ---")\r
    print(f"Converting ({decimal_num})₁₀ to Base {base}:\\n")\r
    print(f"{'Division Step':<16} | {'Quotient':<10} | {'Remainder':<12} | {'Symbol'}")\r
    print("-" * 55)\r
\r
    if decimal_num == 0:\r
        print(f"0 / {base:<13} | 0          | 0            | 0")\r
        return "0", [{"quotient": 0, "remainder": "0"}]\r
\r
    steps = []\r
    remainders = []\r
    current = decimal_num\r
\r
    while current > 0:\r
        quotient = current // base\r
        rem = current % base\r
        symbol = hex_symbols[rem]\r
        remainders.append(symbol)\r
        steps.append({"step": f"{current} / {base}", "quotient": quotient, "remainder": rem, "symbol": symbol})\r
        print(f"{current} / {base:<12} | {quotient:<10} | {rem:<12} | {symbol}")\r
        current = quotient\r
\r
    # Read remainders from bottom to top (Most Significant Digit to Least Significant Digit)\r
    converted_result = "".join(reversed(remainders))\r
    print("-" * 55)\r
    print(f"[+] Read remainders from BOTTOM to TOP (MSB -> LSB):")\r
    print(f"    ({decimal_num})₁₀ = ({converted_result})₍{base}₎\\n")\r
    return converted_result, steps\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - SUCCESSIVE DIVISION CONVERTER SUITE   ")\r
    print("=================================================================\\n")\r
\r
    test_decimal = 156\r
\r
    # 1. Decimal to Binary (Base 2)\r
    decimal_to_base_with_trace(test_decimal, 2)\r
\r
    # 2. Decimal to Octal (Base 8)\r
    decimal_to_base_with_trace(test_decimal, 8)\r
\r
    # 3. Decimal to Hexadecimal (Base 16)\r
    decimal_to_base_with_trace(test_decimal, 16)\r
\r
if __name__ == "__main__":\r
    main()\r
`,z=()=>{const[n,p]=g.useState(156),[i,x]=g.useState(2),m=Math.max(0,Math.floor(Number(n)||0)),b="0123456789ABCDEF",d=((t,r)=>{if(t===0)return[{dividend:0,quotient:0,rem:0,symbol:"0"}];const l=[];let o=t;for(;o>0;){const y=Math.floor(o/r),h=o%r,v=b[h];l.push({dividend:o,quotient:y,rem:h,symbol:v}),o=y}return l})(m,i),a=d.map(t=>t.symbol).reverse().join(""),c=i===2?"Binary":i===8?"Octal":"Hexadecimal";return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(O,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive Successive Division Ladder Engine"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Enter any decimal integer and target base to trace quotient-remainder steps and bottom-to-top assembly."})]})]}),e.jsx("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[{base:2,label:"Base 2 (Binary)"},{base:8,label:"Base 8 (Octal)"},{base:16,label:"Base 16 (Hex)"}].map(t=>e.jsx("button",{onClick:()=>x(t.base),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${i===t.base?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:t.label},t.base))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 items-start",children:[e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Decimal Number (Base 10):"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("input",{type:"number",min:"0",max:"100000",value:n,onChange:t=>p(t.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-sky-500 font-mono font-bold",placeholder:"e.g. 156"}),e.jsxs("button",{onClick:()=>p(Math.floor(Math.random()*500)+1),className:"px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 shrink-0 cursor-pointer",children:[e.jsx(R,{size:14})," Random"]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-sky-500/30 space-y-2",children:[e.jsxs("span",{className:"text-[11px] font-bold text-sky-400 uppercase tracking-wider block",children:["Resulting ",c," Value:"]}),e.jsxs("p",{className:"text-xl font-mono font-extrabold text-white tracking-wider",children:["(",a,")",e.jsx("sub",{className:"text-sky-400 text-xs font-sans",children:i})]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-800",children:["(",m,")₁₀ = (",a,")₍",i,"₎"]})]}),e.jsxs("div",{className:"bg-amber-950/20 p-3 rounded-lg border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2",children:[e.jsx(j,{size:16,className:"shrink-0"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Golden Rule:"})," Always read the remainders starting from the bottom (MSB) up to the top (LSB)."]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono",children:"Division Ladder"}),e.jsx("span",{className:"text-[10px] text-emerald-400 font-bold",children:"Bottom → Top (MSB → LSB)"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left font-mono text-xs text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-400 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2",children:"Divisor"}),e.jsx("th",{className:"p-2",children:"Dividend"}),e.jsx("th",{className:"p-2",children:"Quotient"}),e.jsx("th",{className:"p-2 text-sky-400",children:"Remainder"}),e.jsx("th",{className:"p-2 text-emerald-400",children:"Digit"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:d.map((t,r)=>{const l=r===d.length-1,o=r===0;return e.jsxs("tr",{className:l?"bg-emerald-950/30 font-bold":o?"bg-sky-950/20":"",children:[e.jsx("td",{className:"p-2 text-amber-400",children:i}),e.jsx("td",{className:"p-2",children:t.dividend}),e.jsx("td",{className:"p-2",children:t.quotient}),e.jsx("td",{className:"p-2 text-sky-300",children:t.rem}),e.jsxs("td",{className:"p-2 text-emerald-300 font-bold",children:[t.symbol," ",l?"(MSB)":o?"(LSB)":""]})]},r)})})]})})]})]})]})};function G(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 002_001"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Decimal to Binary, Octal, and Hexadecimal Conversion (Successive Division Method)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master the standard successive integer division algorithm used to convert decimal base-10 numbers into binary (base 2), octal (base 8), and hexadecimal (base 16) formats."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(j,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Currency Denomination Bundling"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine you have 156 currency coins and you want to pack them into standard boxes holding 2, 8, or 16 items each. At each division step, the remaining loose coins that don't make a complete box become the remainder digit, while the complete boxes are passed to the next higher packaging tier."})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(A,{className:"text-sky-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"The Successive Division Algorithm"})]}),e.jsx("div",{className:"space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed",children:e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-sky-300",children:"Algorithm Steps:"}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-1.5 text-xs text-slate-300",children:[e.jsx("li",{children:"Divide the decimal integer by the target base R (2 for Binary, 8 for Octal, 16 for Hex)."}),e.jsx("li",{children:"Record the quotient and remainder. For Hexadecimal, map remainders 10 through 15 to letters A through F."}),e.jsx("li",{children:"Set the decimal value to the quotient obtained and repeat the division until the quotient reaches 0."}),e.jsx("li",{children:"Write the sequence of remainders in reverse order (bottom to top), where the bottom-most remainder is the MSB (Most Significant Bit) and the top-most is the LSB (Least Significant Bit)."})]})]})})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(z,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(E,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Successive Division Implementation"})]}),e.jsx(S,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic1_files/decimal_to_all_bases.py",fileContent:U})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Writing remainders top to bottom:"})," This completely reverses the binary/octal value and results in 0 marks."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Writing 12 instead of 'C' in Hexadecimal:"})," (12)₁₀ is represented by single hex symbol 'C'."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always draw the L-division ladder clearly:"})," Show every division step with divisor, quotient, and remainder columns."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Include base subscripts:"})," Clearly write (156)₁₀ = (10011100)₂."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(_,{questions:q})}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{fileName:"CBSE_Class11_CS_Topic1_Decimal_To_Bases_Notes.txt",content:W})}),e.jsx("div",{className:"space-y-4",children:e.jsx(w,{topicName:"Decimal to Binary, Octal & Hexadecimal Conversion",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const me=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})),V=[{question:"What is the decimal equivalent of binary number (110110)₂?",options:["(54)₁₀","(52)₁₀","(48)₁₀","(56)₁₀"],correctAnswer:0,explanation:"1×32 + 1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 32 + 16 + 4 + 2 = 54."},{question:"What is the decimal equivalent of octal number (345)₈?",options:["(229)₁₀","(235)₁₀","(220)₁₀","(245)₁₀"],correctAnswer:0,explanation:"(3 × 8²) + (4 × 8¹) + (5 × 8⁰) = (3 × 64) + (4 × 8) + (5 × 1) = 192 + 32 + 5 = 229."},{question:"What is the decimal equivalent of hexadecimal number (1B4)₁₆?",options:["(436)₁₀","(420)₁₀","(450)₁₀","(412)₁₀"],correctAnswer:0,explanation:"(1 × 16²) + (B × 16¹) + (4 × 16⁰) = (1 × 256) + (11 × 16) + (4 × 1) = 256 + 176 + 4 = 436."},{question:`Assertion (A): In any number system with base R, the rightmost integer digit is always multiplied by R⁰.
Reason (R): In positional notation, powers of the base start at 0 at the units position and increase by 1 for each step to the left.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"The positional weight of the units column is always Base⁰ = 1, followed by Base¹, Base², etc."},{question:"What is the value of hexadecimal (FF)₁₆ in the decimal system?",options:["(255)₁₀","(256)₁₀","(254)₁₀","(1515)₁₀"],correctAnswer:0,explanation:"(15 × 16¹) + (15 × 16⁰) = 240 + 15 = 255."}],Y=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 2: BINARY, OCTAL, AND HEXADECIMAL TO DECIMAL CONVERSION\r
================================================================================\r
\r
1. THE POSITIONAL WEIGHT EXPANSION METHOD:\r
In any positional number system with base 'R', the decimal value of an n-digit integer (d_{n-1} d_{n-2} ... d_1 d_0)_R is calculated by multiplying each digit by its positional power of the base (R^i) and summing all terms:\r
\r
Decimal Value = (d_{n-1} × R^{n-1}) + (d_{n-2} × R^{n-2}) + ... + (d_1 × R¹) + (d_0 × R⁰)\r
\r
2. WORKED EXAMPLES:\r
\r
A. BINARY TO DECIMAL:\r
Convert (101101)₂ to Decimal:\r
= (1 × 2⁵) + (0 × 2⁴) + (1 × 2³) + (1 × 2²) + (0 × 2¹) + (1 × 2⁰)\r
= (1 × 32) + (0 × 16) + (1 × 8) + (1 × 4) + (0 × 2) + (1 × 1)\r
= 32 + 0 + 8 + 4 + 0 + 1\r
= (45)₁₀\r
\r
B. OCTAL TO DECIMAL:\r
Convert (572)₈ to Decimal:\r
= (5 × 8²) + (7 × 8¹) + (2 × 8⁰)\r
= (5 × 64) + (7 × 8) + (2 × 1)\r
= 320 + 56 + 2\r
= (378)₁₀\r
\r
C. HEXADECIMAL TO DECIMAL:\r
Convert (2AF)₁₆ to Decimal:\r
(Remember: A = 10, F = 15)\r
= (2 × 16²) + (A × 16¹) + (F × 16⁰)\r
= (2 × 256) + (10 × 16) + (15 × 1)\r
= 512 + 160 + 15\r
= (687)₁₀\r
\r
3. POWERS OF BASES FOR RAPID CALCULATION:\r
- Base 2 Powers:  2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64, 2⁷=128, 2⁸=256\r
- Base 8 Powers:  8⁰=1, 8¹=8, 8²=64, 8³=512, 8⁴=4096\r
- Base 16 Powers: 16⁰=1, 16¹=16, 16²=256, 16³=4096, 16⁴=65536\r
\r
4. CBSE EXAMINATION PITFALLS & TIPS:\r
- Common Mistake: Writing that any number raised to the power 0 equals 0 (e.g. 16⁰ = 0).\r
  Correct: Any non-zero base raised to power 0 is ALWAYS equal to 1 (R⁰ = 1).\r
- For Hexadecimal, always substitute the numeric values for letters (A=10, B=11, C=12, D=13, E=14, F=15) before multiplying.\r
`,X=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: base_to_decimal_expander.py\r
Topic 2: Binary, Octal, and Hexadecimal to Decimal Conversion (Positional Weight Expansion Method)\r
\r
Demonstrates:\r
1. Positional Weight Formula: Sum(Digit_i * Base^i)\r
2. Evaluation of Binary, Octal, and Hexadecimal to Decimal\r
3. Step-by-step intermediate calculation logs suitable for exam scripts\r
"""\r
\r
def base_to_decimal_with_expansion(num_str: str, base: int) -> tuple:\r
    """\r
    Converts a number string in base 2, 8, or 16 into Decimal (Base 10)\r
    using the positional weight expansion method.\r
    """\r
    hex_map = {\r
        '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7,\r
        '8': 8, '9': 9, 'A': 10, 'B': 11, 'C': 12, 'D': 13, 'E': 14, 'F': 15\r
    }\r
    \r
    clean_str = num_str.upper().strip()\r
    length = len(clean_str)\r
    total_decimal = 0\r
    expansion_terms = []\r
    \r
    print(f"\\n--- [BASE-{base} TO DECIMAL (POSITIONAL WEIGHT EXPANSION)] ---")\r
    print(f"Converting ({clean_str})₍{base}₎ to Decimal:\\n")\r
    \r
    for i, char in enumerate(clean_str):\r
        power = length - 1 - i\r
        digit_value = hex_map.get(char, 0)\r
        weight = base ** power\r
        subtotal = digit_value * weight\r
        total_decimal += subtotal\r
        \r
        term_str = f"({digit_value} × {base}^{power})"\r
        expansion_terms.append((term_str, subtotal, char, power, digit_value, weight))\r
        print(f"Position {power}: Digit '{char}' (Value: {digit_value}) × {base}^{power} ({weight}) = {subtotal}")\r
    \r
    formula_line = " + ".join([t[0] for t in expansion_terms])\r
    sum_line = " + ".join([str(t[1]) for t in expansion_terms])\r
    \r
    print("-" * 60)\r
    print(f"Formula Expansion: {formula_line}")\r
    print(f"Subtotals Sum:     {sum_line}")\r
    print(f"[+] Result: ({clean_str})₍{base}₎ = ({total_decimal})₁₀\\n")\r
    return total_decimal, expansion_terms\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - POSITIONAL WEIGHT EXPANSION SUITE     ")\r
    print("=================================================================\\n")\r
\r
    # 1. Binary to Decimal\r
    base_to_decimal_with_expansion("10011100", 2)\r
\r
    # 2. Octal to Decimal\r
    base_to_decimal_with_expansion("234", 8)\r
\r
    # 3. Hexadecimal to Decimal\r
    base_to_decimal_with_expansion("9C", 16)\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=()=>{const[n,p]=g.useState(2),[i,x]=g.useState("101101"),m={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15},b=i.toUpperCase().trim()||"0",f=b.length;let d=0;const a=[];for(let t=0;t<f;t++){const r=b[t],l=f-1-t,o=m[r]!==void 0?m[r]:0,y=Math.pow(n,l),h=o*y;d+=h,a.push({char:r,power:l,digitVal:o,weight:y,subtotal:h})}const c=t=>{p(t),t===2?x("101101"):t===8?x("572"):t===16&&x("2AF")};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold",children:e.jsx(O,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive Positional Weight Expansion Calculator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Break down any binary, octal, or hexadecimal value into individual positional power terms and sum to decimal."})]})]}),e.jsx("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[{base:2,label:"Binary (Base 2)"},{base:8,label:"Octal (Base 8)"},{base:16,label:"Hex (Base 16)"}].map(t=>e.jsx("button",{onClick:()=>c(t.base),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n===t.base?"bg-purple-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:t.label},t.base))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 items-start",children:[e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:["Enter ",n===2?"Binary (0,1)":n===8?"Octal (0-7)":"Hexadecimal (0-9, A-F)"," Value:"]}),e.jsx("input",{type:"text",value:i,onChange:t=>x(t.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-purple-500 font-mono font-bold uppercase tracking-wider",placeholder:"e.g. 101101"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-purple-500/30 space-y-2",children:[e.jsx("span",{className:"text-[11px] font-bold text-purple-400 uppercase tracking-wider block",children:"Calculated Decimal (Base 10) Equivalent:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider",children:["(",d,")",e.jsx("sub",{className:"text-purple-400 text-xs font-sans",children:"10"})]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-800",children:["(",b,")₍",n,"₎ = (",d,")₁₀"]})]}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"text-slate-500 font-bold block",children:"Summary Expansion:"}),e.jsxs("p",{className:"text-purple-300 leading-relaxed",children:["= ",a.map(t=>`${t.subtotal}`).join(" + ")]}),e.jsxs("p",{className:"text-emerald-400 font-bold",children:["= ",d]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono block border-b border-slate-800 pb-2",children:"Positional Weights & Subtotals"}),e.jsx("div",{className:"space-y-2 font-mono text-xs",children:a.map((t,r)=>e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-slate-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-5 h-5 rounded bg-purple-500/20 text-purple-300 text-center font-bold text-[11px] leading-5",children:t.char}),e.jsxs("span",{children:["(",t.digitVal," × ",n,e.jsx("sup",{children:t.power}),")"]})]}),e.jsxs("div",{className:"text-right",children:[e.jsxs("span",{className:"text-slate-500 text-[10px] block",children:[t.digitVal," × ",t.weight]}),e.jsxs("span",{className:"font-bold text-emerald-400",children:["= ",t.subtotal]})]})]},r))})]})]})]})};function Q(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 002_001"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Binary, Octal, and Hexadecimal to Decimal Conversion (Positional Weight Method)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Convert any positional base string into decimal by evaluating individual digit products with ascending powers of the base."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(j,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Odometer Place Values"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Just like the decimal number 342 means (3 × 10²) + (4 × 10¹) + (2 × 10⁰) = 300 + 40 + 2, every number in base R works identically: each digit's contribution is its face value multiplied by the base raised to its column position index."})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(A,{className:"text-purple-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Positional Weight Expansion Formula"})]}),e.jsx("div",{className:"space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed",children:e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-purple-300",children:"General Radix Expansion:"}),e.jsx("p",{className:"font-mono text-slate-200",children:"Decimal Value = (dₙ₋₁ × Rⁿ⁻¹) + (dₙ₋₂ × Rⁿ⁻²) + ... + (d₁ × R¹) + (d₀ × R⁰)"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-xs text-slate-400 pt-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"For Binary (R = 2):"})," Powers are ..., 64, 32, 16, 8, 4, 2, 1"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"For Octal (R = 8):"})," Powers are ..., 512, 64, 8, 1"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"For Hexadecimal (R = 16):"})," Powers are ..., 4096, 256, 16, 1"]})]})]})})]}),e.jsx("div",{className:"space-y-4",children:e.jsx($,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(E,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Positional Weight Expansion Script"})]}),e.jsx(S,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic2_files/base_to_decimal_expander.py",fileContent:X})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Treating Base⁰ as 0:"})," Remember that 2⁰ = 1, 8⁰ = 1, 16⁰ = 1. Never multiply the units digit by 0!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting Hexadecimal Letter Values:"})," Remember: A=10, B=11, C=12, D=13, E=14, F=15."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"Show Full Expansion Steps:"})," Write (d × Baseᵖᵒʷᵉʳ) explicitly before summing the terms."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(_,{questions:V})}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{fileName:"CBSE_Class11_CS_Topic2_Base_To_Decimal_Notes.txt",content:Y})}),e.jsx("div",{className:"space-y-4",children:e.jsx(w,{topicName:"Binary, Octal & Hexadecimal to Decimal Conversion",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),K=[{question:"Why can binary numbers be directly converted to octal using 3-bit grouping?",options:["Because 8 is divisible by 3","Because 8 = 2³, meaning exactly 3 binary bits represent each octal digit (0-7)","Because octal systems only support 3-digit numbers","Because 8 bits equal 1 byte"],correctAnswer:1,explanation:"Since 8 is 2³, each 3-bit binary combination (from 000 to 111) maps uniquely to one octal digit (0 to 7)."},{question:"Convert binary number (1011101)₂ into Octal using 3-bit grouping:",options:["(135)₈","(125)₈","(145)₈","(137)₈"],correctAnswer:0,explanation:"Group from right: (001) (011) (101) -> 1, 3, 5 -> (135)₈."},{question:"Convert octal number (623)₈ into its binary equivalent:",options:["(110010011)₂","(110100011)₂","(110010110)₂","(101010011)₂"],correctAnswer:0,explanation:"6 -> 110, 2 -> 010, 3 -> 011. Concatenating gives (110010011)₂."},{question:`Assertion (A): When grouping binary integer bits into triplets, grouping must start from the rightmost bit (LSB).
Reason (R): Starting from the right ensures that any required padding with zero bits affects only the most significant (leftmost) place value without altering the numeric magnitude.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Padding zeros on the far left (MSB) preserves the integer value, whereas grouping from the left would shift positional place values."},{question:"What is the common student mistake when converting octal digit 2 into binary in the middle of a number like (527)₈?",options:["Writing '10' instead of the full 3-bit triplet '010'","Writing '000' instead of '010'","Multiplying 2 by 8","Subtracting 1 from 2"],correctAnswer:0,explanation:"Omitting the leading 0 in the 3-bit representation (writing 10 instead of 010) corrupts the positional bit alignment."}],J=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 3: BINARY TO OCTAL AND OCTAL TO BINARY CONVERSION (3-BIT SHORTCUT)\r
================================================================================\r
\r
1. THE MATHEMATICAL RELATIONSHIP:\r
Because 8 = 2³, exactly THREE binary bits correspond to ONE octal digit (0 to 7).\r
This eliminates the need to convert through decimal as an intermediary.\r
\r
2. OCTAL TO 3-BIT BINARY CONVERSION TABLE:\r
| Octal Digit | 3-Bit Binary |\r
| :---: | :---: |\r
| 0 | 000 |\r
| 1 | 001 |\r
| 2 | 010 |\r
| 3 | 011 |\r
| 4 | 100 |\r
| 5 | 101 |\r
| 6 | 110 |\r
| 7 | 111 |\r
\r
3. BINARY TO OCTAL CONVERSION PROCEDURE:\r
- Step 1: Divide the binary integer into groups of 3 bits, starting from the RIGHT (Least Significant Bit - LSB) moving towards the LEFT.\r
- Step 2: If the leftmost group has fewer than 3 bits, pad with leading zeros on the left.\r
- Step 3: Replace each 3-bit group with its corresponding octal digit (0-7).\r
\r
Example 1: Convert (11010110)₂ to Octal\r
Group from right: (11) (010) (110)\r
Pad left group:   (011) (010) (110)\r
Convert triplets:   3     2     6\r
Result: (11010110)₂ = (326)₈\r
\r
4. OCTAL TO BINARY CONVERSION PROCEDURE:\r
- Step 1: Take each octal digit individually.\r
- Step 2: Write its exact 3-bit binary representation (e.g., 5 -> 101, 2 -> 010, 1 -> 001).\r
- Step 3: Concatenate all 3-bit blocks together.\r
\r
Example 2: Convert (742)₈ to Binary\r
7 -> 111\r
4 -> 100\r
2 -> 010\r
Result: (742)₈ = (111100010)₂\r
\r
5. CBSE EXAMINATION PITFALLS & TIPS:\r
- Common Mistake: Writing 2 as "10" instead of the full 3-bit triplet "010" in the middle of a number (e.g., (52)₈ -> 10110 instead of 101010). Every octal digit must expand to EXACTLY 3 bits!\r
- Grouping must ALWAYS start from the right (LSB) for the integer part.\r
`,Z=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: binary_octal_grouper.py\r
Topic 3: Binary to Octal (3-Bit Grouping) and Octal to Binary Conversion\r
\r
Demonstrates:\r
1. Binary to Octal: Grouping bits into triplets (3-bit chunks) from right to left (padding with leading zeros if needed)\r
2. Octal to Binary: Expanding each octal digit (0-7) into its exact 3-bit binary equivalent\r
3. 2^3 = 8 bit-equivalence relationship\r
"""\r
\r
OCTAL_TO_BIN_MAP = {\r
    '0': '000', '1': '001', '2': '010', '3': '011',\r
    '4': '100', '5': '101', '6': '110', '7': '111'\r
}\r
\r
BIN_TO_OCTAL_MAP = {v: k for k, v in OCTAL_TO_BIN_MAP.items()}\r
\r
def binary_to_octal_grouping(bin_str: str) -> tuple:\r
    """Converts a binary integer string to octal using 3-bit grouping."""\r
    clean_bin = bin_str.replace(" ", "").strip()\r
    \r
    # Pad with leading zeros so length is a multiple of 3\r
    remainder = len(clean_bin) % 3\r
    padded_bin = ("0" * (3 - remainder) + clean_bin) if remainder != 0 else clean_bin\r
    \r
    # Split into 3-bit chunks\r
    chunks = [padded_bin[i:i+3] for i in range(0, len(padded_bin), 3)]\r
    octal_digits = [BIN_TO_OCTAL_MAP[c] for c in chunks]\r
    octal_result = "".join(octal_digits)\r
    \r
    print(f"\\n--- [BINARY TO OCTAL (3-BIT GROUPING)] ---")\r
    print(f"Original Binary: {clean_bin}")\r
    print(f"Padded (x3):     {padded_bin}")\r
    print(f"Triplets:        {' | '.join(chunks)}")\r
    print(f"Octal Digits:    {' | '.join(octal_digits)}")\r
    print(f"[+] ({clean_bin})₂ = ({octal_result})₈\\n")\r
    return octal_result, chunks, octal_digits\r
\r
\r
def octal_to_binary_expansion(oct_str: str) -> tuple:\r
    """Converts an octal string to binary by expanding each digit into 3 bits."""\r
    clean_oct = oct_str.strip()\r
    triplets = []\r
    \r
    for digit in clean_oct:\r
        if digit not in OCTAL_TO_BIN_MAP:\r
            raise ValueError(f"Invalid octal digit: {digit}")\r
        triplets.append(OCTAL_TO_BIN_MAP[digit])\r
    \r
    full_binary = "".join(triplets).lstrip("0") or "0"\r
    print(f"\\n--- [OCTAL TO BINARY (3-BIT EXPANSION)] ---")\r
    print(f"Octal Input:     {' | '.join(list(clean_oct))}")\r
    print(f"3-Bit Expansions:{' | '.join(triplets)}")\r
    print(f"[+] ({clean_oct})₈ = ({full_binary})₂\\n")\r
    return full_binary, triplets\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - BINARY <-> OCTAL CONVERSION SUITE     ")\r
    print("=================================================================\\n")\r
\r
    # 1. Binary to Octal\r
    binary_to_octal_grouping("101110010")\r
    binary_to_octal_grouping("1101011")  # Needs padding\r
\r
    # 2. Octal to Binary\r
    octal_to_binary_expansion("562")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=()=>{const[n,p]=g.useState("binToOct"),[i,x]=g.useState("11010110"),[m,b]=g.useState("326"),f={0:"000",1:"001",2:"010",3:"011",4:"100",5:"101",6:"110",7:"111"},d={"000":"0","001":"1","010":"2","011":"3",100:"4",101:"5",110:"6",111:"7"},a=i.replace(/[^01]/g,"")||"0",c=a.length%3,t=c===0?0:3-c,r="0".repeat(t)+a,l=[];for(let s=0;s<r.length;s+=3)l.push(r.substring(s,s+3));const o=l.map(s=>d[s]||"?").join(""),h=(m.replace(/[^0-7]/g,"")||"0").split("").map(s=>({digit:s,bin:f[s]||"000"})),v=h.map(s=>s.bin).join("");return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(I,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive 3-Bit Grouping & Expansion Visualizer (Binary ↔ Octal)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Leverage 2³ = 8 to convert directly between Binary triplets and Octal digits with zero decimal arithmetic."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>p("binToOct"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n==="binToOct"?"bg-emerald-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Binary → Octal (Grouping)"}),e.jsx("button",{onClick:()=>p("octToBin"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n==="octToBin"?"bg-emerald-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Octal → Binary (Expansion)"})]})]}),n==="binToOct"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Binary Number (0s and 1s):"}),e.jsx("input",{type:"text",value:i,onChange:s=>x(s.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono font-bold tracking-wider",placeholder:"e.g. 11010110"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-emerald-500/30 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-emerald-400 uppercase tracking-wider block",children:"Octal Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider",children:["(",o,")",e.jsx("sub",{className:"text-emerald-400 text-xs font-sans",children:"8"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono block border-b border-slate-800 pb-2",children:"Step-by-Step 3-Bit Grouping (Right to Left):"}),t>0&&e.jsxs("p",{className:"text-xs text-amber-300 font-mono",children:["[!] Added ",t," leading zero(s) on the left to form full 3-bit triplets: ",e.jsx("span",{className:"text-white font-bold",children:r})]}),e.jsx("div",{className:"flex flex-wrap gap-3 pt-2",children:l.map((s,u)=>e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-emerald-500/40 text-center space-y-1 min-w-[75px]",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 uppercase block font-mono",children:["Triplet #",u+1]}),e.jsx("span",{className:"text-base font-mono font-bold text-sky-300 block",children:s}),e.jsx("span",{className:"text-xs text-slate-500 block",children:"↓"}),e.jsx("span",{className:"text-base font-mono font-extrabold text-emerald-400 block",children:d[s]})]},u))})]})]}):e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Octal Number (Digits 0-7):"}),e.jsx("input",{type:"text",value:m,onChange:s=>b(s.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono font-bold tracking-wider",placeholder:"e.g. 326"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-emerald-500/30 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-emerald-400 uppercase tracking-wider block",children:"Binary Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider break-all",children:["(",v,")",e.jsx("sub",{className:"text-emerald-400 text-xs font-sans",children:"2"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono block border-b border-slate-800 pb-2",children:"Individual 3-Bit Expansion Steps:"}),e.jsx("div",{className:"flex flex-wrap gap-3 pt-2",children:h.map((s,u)=>e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-emerald-500/40 text-center space-y-1 min-w-[75px]",children:[e.jsxs("span",{className:"text-xs font-mono font-extrabold text-emerald-400 block",children:["Digit: ",s.digit]}),e.jsx("span",{className:"text-xs text-slate-500 block",children:"↓"}),e.jsx("span",{className:"text-base font-mono font-bold text-sky-300 block",children:s.bin})]},u))})]})]})]})};function te(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 002_001"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full",children:"Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Binary to Octal (3-Bit Grouping) and Octal to Binary Conversion"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Learn the 3-bit grouping shortcut based on 2³ = 8 to rapidly convert between Binary and Octal representations without intermediary base conversions."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(j,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: 3-Egg Egg Carton Packaging"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Since 8 is 2³, each octal digit is like a pre-packaged box holding exactly 3 binary bits. Converting between binary and octal is simply grouping loose individual bits into 3-bit cartons or unpacking 3-bit cartons into raw binary digits."})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(A,{className:"text-emerald-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"3-Bit Binary to Octal Conversion Table"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs",children:[{oct:"0",bin:"000"},{oct:"1",bin:"001"},{oct:"2",bin:"010"},{oct:"3",bin:"011"},{oct:"4",bin:"100"},{oct:"5",bin:"101"},{oct:"6",bin:"110"},{oct:"7",bin:"111"}].map(n=>e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between",children:[e.jsxs("span",{className:"font-bold text-emerald-400 text-sm",children:["Octal ",n.oct]}),e.jsx("span",{className:"text-sky-300 font-bold tracking-wider",children:n.bin})]},n.oct))})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(ee,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(E,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python 3-Bit Grouping & Expansion Script"})]}),e.jsx(S,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic3_files/binary_octal_grouper.py",fileContent:Z})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Grouping from left to right for integers:"})," Grouping must ALWAYS start from the right (LSB). Grouping from left shifts the bits and gives the wrong answer."]}),e.jsxs("li",{children:[e.jsx("strong",{children:'Writing 2 as "10" instead of "010":'})," In octal to binary conversion, every octal digit must produce exactly 3 bits."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"Show the 3-bit bracket groups:"})," Write (011) (010) (110) clearly before writing the final octal answer."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(_,{questions:K})}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{fileName:"CBSE_Class11_CS_Topic3_Binary_Octal_Notes.txt",content:J})}),e.jsx("div",{className:"space-y-4",children:e.jsx(w,{topicName:"Binary to Octal & Octal to Binary Conversion",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const be=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})),se=[{question:"Why does 4-bit binary grouping work directly for converting to Hexadecimal?",options:["Because 16 is divisible by 4","Because 16 = 2⁴, which means exactly 4 binary bits (one nibble) map uniquely to each hexadecimal digit (0 to F)","Because hexadecimal was invented 4 centuries ago","Because CPUs only support 4-bit memory addresses"],correctAnswer:1,explanation:"Since 16 = 2⁴, any 4-bit binary combination from 0000 to 1111 corresponds to a unique hex digit from 0 to F."},{question:"Convert binary number (10111100)₂ into Hexadecimal using 4-bit grouping:",options:["(BC)₁₆","(CB)₁₆","(AB)₁₆","(BD)₁₆"],correctAnswer:0,explanation:"(1011) -> B (11), (1100) -> C (12). Concatenating gives (BC)₁₆."},{question:"Convert hexadecimal number (4D8)₁₆ into its binary equivalent:",options:["(010011011000)₂","(010011101000)₂","(010011001000)₂","(011011011000)₂"],correctAnswer:0,explanation:"4 -> 0100, D -> 1101 (13), 8 -> 1000. Concatenating gives (010011011000)₂."},{question:`Assertion (A): When converting (7B)₁₆ to binary, digit 7 must be expanded to '0111' and B to '1011'.
Reason (R): Every single hexadecimal digit must always be represented by an exact 4-bit binary nibble to maintain positional integrity.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Writing incomplete bit lengths like '111' for 7 instead of '0111' causes positional bit corruption in multi-digit numbers."},{question:"What is the 4-bit binary equivalent of hexadecimal digit 'F'?",options:["1111","1110","1001","0111"],correctAnswer:0,explanation:"'F' equals decimal 15, which in 4-bit binary is 1111 (8 + 4 + 2 + 1)."}],ne=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 002_001 NUMBER SYSTEMS AND BASE CONVERSIONS\r
TOPIC 4: BINARY TO HEXADECIMAL AND HEXADECIMAL TO BINARY (4-BIT SHORTCUT)\r
================================================================================\r
\r
1. THE MATHEMATICAL RELATIONSHIP:\r
Because 16 = 2⁴, exactly FOUR binary bits (one Nibble) correspond to ONE hexadecimal digit (0 to 9, A to F).\r
\r
2. HEXADECIMAL TO 4-BIT BINARY CONVERSION TABLE:\r
| Hex Digit | Decimal Value | 4-Bit Binary (Nibble) |\r
| :---: | :---: | :---: |\r
| 0 | 0 | 0000 |\r
| 1 | 1 | 0001 |\r
| 2 | 2 | 0010 |\r
| 3 | 3 | 0011 |\r
| 4 | 4 | 0100 |\r
| 5 | 5 | 0101 |\r
| 6 | 6 | 0110 |\r
| 7 | 7 | 0111 |\r
| 8 | 8 | 1000 |\r
| 9 | 9 | 1001 |\r
| A | 10 | 1010 |\r
| B | 11 | 1011 |\r
| C | 12 | 1100 |\r
| D | 13 | 1101 |\r
| E | 14 | 1110 |\r
| F | 15 | 1111 |\r
\r
3. BINARY TO HEXADECIMAL CONVERSION PROCEDURE:\r
- Step 1: Divide the binary integer into groups of 4 bits (nibbles), starting from the RIGHT (LSB) moving towards the LEFT.\r
- Step 2: If the leftmost group has fewer than 4 bits, pad with leading zeros on the left.\r
- Step 3: Replace each 4-bit nibble with its corresponding hex character (0-9, A-F).\r
\r
Example 1: Convert (1101111101)₂ to Hexadecimal\r
Group from right: (11) (0111) (1101)\r
Pad left group:   (0011) (0111) (1101)\r
Convert nibbles:    3       7       D\r
Result: (1101111101)₂ = (37D)₁₆\r
\r
4. HEXADECIMAL TO BINARY CONVERSION PROCEDURE:\r
- Step 1: Take each hexadecimal digit individually.\r
- Step 2: Write its exact 4-bit binary representation (e.g., A -> 1010, 3 -> 0011).\r
- Step 3: Concatenate all 4-bit nibbles together.\r
\r
Example 2: Convert (9E5)₁₆ to Binary\r
9 -> 1001\r
E -> 1110 (14)\r
5 -> 0101\r
Result: (9E5)₁₆ = (100111100101)₂\r
\r
5. CBSE EXAMINATION PITFALLS & TIPS:\r
- Common Mistake: Writing 3 as "11" instead of the full 4-bit nibble "0011". Every single hex digit MUST expand to exactly 4 binary bits!\r
- Hexadecimal characters A-F must be written in uppercase in board exam answers.\r
`,re=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Number Systems & Radix Conversion Algorithms\r
File: binary_hex_grouper.py\r
Topic 4: Binary to Hexadecimal (4-Bit Grouping) and Hexadecimal to Binary Conversion\r
\r
Demonstrates:\r
1. Binary to Hexadecimal: Grouping bits into nibbles (4-bit chunks) from right to left (padding with leading zeros if needed)\r
2. Hexadecimal to Binary: Expanding each hex character (0-9, A-F) into its exact 4-bit binary equivalent\r
3. 2^4 = 16 bit-equivalence relationship\r
"""\r
\r
HEX_TO_BIN_MAP = {\r
    '0': '0000', '1': '0001', '2': '0010', '3': '0011',\r
    '4': '0100', '5': '0101', '6': '0110', '7': '0111',\r
    '8': '1000', '9': '1001', 'A': '1010', 'B': '1011',\r
    'C': '1100', 'D': '1101', 'E': '1110', 'F': '1111'\r
}\r
\r
BIN_TO_HEX_MAP = {v: k for k, v in HEX_TO_BIN_MAP.items()}\r
\r
def binary_to_hex_grouping(bin_str: str) -> tuple:\r
    """Converts a binary integer string to hexadecimal using 4-bit nibble grouping."""\r
    clean_bin = bin_str.replace(" ", "").strip()\r
    \r
    # Pad with leading zeros so length is a multiple of 4\r
    remainder = len(clean_bin) % 4\r
    padded_bin = ("0" * (4 - remainder) + clean_bin) if remainder != 0 else clean_bin\r
    \r
    # Split into 4-bit chunks (nibbles)\r
    nibbles = [padded_bin[i:i+4] for i in range(0, len(padded_bin), 4)]\r
    hex_digits = [BIN_TO_HEX_MAP[n] for n in nibbles]\r
    hex_result = "".join(hex_digits)\r
    \r
    print(f"\\n--- [BINARY TO HEXADECIMAL (4-BIT NIBBLE GROUPING)] ---")\r
    print(f"Original Binary: {clean_bin}")\r
    print(f"Padded (x4):     {padded_bin}")\r
    print(f"Nibbles:         {' | '.join(nibbles)}")\r
    print(f"Hex Digits:      {' | '.join(hex_digits)}")\r
    print(f"[+] ({clean_bin})₂ = ({hex_result})₁₆\\n")\r
    return hex_result, nibbles, hex_digits\r
\r
\r
def hex_to_binary_expansion(hex_str: str) -> tuple:\r
    """Converts a hexadecimal string to binary by expanding each character into 4 bits."""\r
    clean_hex = hex_str.upper().strip()\r
    nibbles = []\r
    \r
    for digit in clean_hex:\r
        if digit not in HEX_TO_BIN_MAP:\r
            raise ValueError(f"Invalid hexadecimal digit: {digit}")\r
        nibbles.append(HEX_TO_BIN_MAP[digit])\r
    \r
    full_binary = "".join(nibbles).lstrip("0") or "0"\r
    print(f"\\n--- [HEXADECIMAL TO BINARY (4-BIT EXPANSION)] ---")\r
    print(f"Hex Input:       {' | '.join(list(clean_hex))}")\r
    print(f"4-Bit Expansions:{' | '.join(nibbles)}")\r
    print(f"[+] ({clean_hex})₁₆ = ({full_binary})₂\\n")\r
    return full_binary, nibbles\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - BINARY <-> HEXADECIMAL CONVERTER      ")\r
    print("=================================================================\\n")\r
\r
    # 1. Binary to Hexadecimal\r
    binary_to_hex_grouping("10011100")\r
    binary_to_hex_grouping("1101111101")  # Needs padding\r
\r
    # 2. Hexadecimal to Binary\r
    hex_to_binary_expansion("2AF")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ae=()=>{const[n,p]=g.useState("binToHex"),[i,x]=g.useState("10011100"),[m,b]=g.useState("9C"),f={0:"0000",1:"0001",2:"0010",3:"0011",4:"0100",5:"0101",6:"0110",7:"0111",8:"1000",9:"1001",A:"1010",B:"1011",C:"1100",D:"1101",E:"1110",F:"1111"},d=Object.fromEntries(Object.entries(f).map(([s,u])=>[u,s])),a=i.replace(/[^01]/g,"")||"0",c=a.length%4,t=c===0?0:4-c,r="0".repeat(t)+a,l=[];for(let s=0;s<r.length;s+=4)l.push(r.substring(s,s+4));const o=l.map(s=>d[s]||"?").join(""),h=(m.toUpperCase().replace(/[^0-9A-F]/g,"")||"0").split("").map(s=>({digit:s,bin:f[s]||"0000"})),v=h.map(s=>s.bin).join("");return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold",children:e.jsx(T,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive 4-Bit Nibble Visualizer (Binary ↔ Hexadecimal)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Leverage 2⁴ = 16 to directly map between 4-bit binary nibbles and single hexadecimal characters (0-9, A-F)."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>p("binToHex"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n==="binToHex"?"bg-purple-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Binary → Hex (4-Bit Grouping)"}),e.jsx("button",{onClick:()=>p("hexToBin"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n==="hexToBin"?"bg-purple-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Hex → Binary (4-Bit Expansion)"})]})]}),n==="binToHex"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Binary Number (0s and 1s):"}),e.jsx("input",{type:"text",value:i,onChange:s=>x(s.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 font-mono font-bold tracking-wider",placeholder:"e.g. 10011100"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-purple-500/30 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-purple-400 uppercase tracking-wider block",children:"Hexadecimal Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider",children:["(",o,")",e.jsx("sub",{className:"text-purple-400 text-xs font-sans",children:"16"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono block border-b border-slate-800 pb-2",children:"Step-by-Step 4-Bit Nibble Grouping (Right to Left):"}),t>0&&e.jsxs("p",{className:"text-xs text-amber-300 font-mono",children:["[!] Added ",t," leading zero(s) on the left to form full 4-bit nibbles: ",e.jsx("span",{className:"text-white font-bold",children:r})]}),e.jsx("div",{className:"flex flex-wrap gap-3 pt-2",children:l.map((s,u)=>e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-purple-500/40 text-center space-y-1 min-w-[85px]",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 uppercase block font-mono",children:["Nibble #",u+1]}),e.jsx("span",{className:"text-base font-mono font-bold text-sky-300 block",children:s}),e.jsx("span",{className:"text-xs text-slate-500 block",children:"↓"}),e.jsx("span",{className:"text-base font-mono font-extrabold text-purple-400 block",children:d[s]})]},u))})]})]}):e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Enter Hexadecimal Value (0-9, A-F):"}),e.jsx("input",{type:"text",value:m,onChange:s=>b(s.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 font-mono font-bold tracking-wider uppercase",placeholder:"e.g. 9C"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-purple-500/30 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-purple-400 uppercase tracking-wider block",children:"Binary Output:"}),e.jsxs("p",{className:"text-2xl font-mono font-extrabold text-white tracking-wider break-all",children:["(",v,")",e.jsx("sub",{className:"text-purple-400 text-xs font-sans",children:"2"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider font-mono block border-b border-slate-800 pb-2",children:"Individual 4-Bit Nibble Expansion Steps:"}),e.jsx("div",{className:"flex flex-wrap gap-3 pt-2",children:h.map((s,u)=>e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-purple-500/40 text-center space-y-1 min-w-[85px]",children:[e.jsxs("span",{className:"text-xs font-mono font-extrabold text-purple-400 block",children:["Hex: ",s.digit]}),e.jsx("span",{className:"text-xs text-slate-500 block",children:"↓"}),e.jsx("span",{className:"text-base font-mono font-bold text-sky-300 block",children:s.bin})]},u))})]})]})]})};function ie(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 002_001"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Binary to Hexadecimal (4-Bit Grouping) and Hexadecimal to Binary Conversion"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master 4-bit nibble grouping (2⁴ = 16) to translate between raw binary bitstreams and human-readable hexadecimal notation."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(j,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: 4-Wheel Axle Assembly"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"In modern automobile manufacturing, four individual tires are mounted together to form one complete wheelset axle. Hexadecimal characters act as compact 4-tire axles for binary bits, reducing long 16-bit binary strings (1111111111111111) into a clean 4-character hex label (FFFF)."})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(A,{className:"text-purple-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"4-Bit Binary (Nibble) to Hexadecimal Table"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs",children:[{hex:"0",val:0,bin:"0000"},{hex:"1",val:1,bin:"0001"},{hex:"2",val:2,bin:"0010"},{hex:"3",val:3,bin:"0011"},{hex:"4",val:4,bin:"0100"},{hex:"5",val:5,bin:"0101"},{hex:"6",val:6,bin:"0110"},{hex:"7",val:7,bin:"0111"},{hex:"8",val:8,bin:"1000"},{hex:"9",val:9,bin:"1001"},{hex:"A",val:10,bin:"1010"},{hex:"B",val:11,bin:"1011"},{hex:"C",val:12,bin:"1100"},{hex:"D",val:13,bin:"1101"},{hex:"E",val:14,bin:"1110"},{hex:"F",val:15,bin:"1111"}].map(n=>e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"font-bold text-purple-400 text-sm",children:["Hex ",n.hex]}),e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["(",n.val,")₁₀"]})]}),e.jsx("span",{className:"text-sky-300 font-bold tracking-wider",children:n.bin})]},n.hex))})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(ae,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(E,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python 4-Bit Nibble Grouping & Expansion Script"})]}),e.jsx(S,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/002_001_number-systems-and-base-conversions/topic4_files/binary_hex_grouper.py",fileContent:re})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(N,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(N,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Writing incomplete nibbles:"})," For example, writing hex '3' as '11' instead of '0011'. Every hex digit must expand to exactly 4 binary bits."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing Hex letters:"})," Remember: A=10, B=11, C=12, D=13, E=14, F=15."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"Show 4-bit nibble groupings:"})," Write (0011) (0111) (1101) clearly before showing the final hex answer (37D)₁₆."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(_,{questions:se})}),e.jsx("div",{className:"space-y-4",children:e.jsx(B,{fileName:"CBSE_Class11_CS_Topic4_Binary_Hex_Notes.txt",content:ne})}),e.jsx("div",{className:"space-y-4",children:e.jsx(w,{topicName:"Binary to Hexadecimal & Hexadecimal to Binary Conversion",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const he=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"}));export{xe as T,me as a,pe as b,be as c,he as d};
