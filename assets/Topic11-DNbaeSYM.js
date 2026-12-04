import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as c}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as u}from"./FAQTemplate-16IfroqC.js";import{P as m}from"./PlainTextPrint-C6NaUtnE.js";import{bB as p,D as h,f,g as x,F as b,t as y}from"./vendor-icons-JkhsCBm6.js";const g=[{id:1,question:"Which document provides the consolidated cheatsheet for Module 2?",options:["topic11_note.txt","README.txt","package.json","index.html"],correctAnswer:0,explanation:"`topic11_note.txt` is the master consolidation document for Functions and Scope.",hint:"Topic 11 note file."},{id:2,question:"What is the script name of the master Python lab suite for Module 2?",options:["module2_functions_scope_master_lab.py","test.py","run.py","main.py"],correctAnswer:0,explanation:"`module2_functions_scope_master_lab.py` contains all runnable test modules for Module 2.",hint:"Module 2 master script."},{id:3,question:"Why is modularity using user-defined modules encouraged in CBSE software projects?",options:["Promotes code reuse, enables parallel team development, and keeps files clean and organized","Required to run Python","Eliminates syntax errors","Makes files smaller than 1KB"],correctAnswer:0,explanation:"User-defined modules separate concerns, allowing functions to be maintained and reused across projects.",hint:"Modularity advantages."},{id:4,question:"What is the official subject code for CBSE Class 12 Computer Science?",options:["083","165","402","802"],correctAnswer:0,explanation:"083 is the subject code for Computer Science.",hint:"Subject code 083."},{id:5,question:"What does `import math; print(dir(math))` output?",options:["A list of all mathematical constants and functions available in the math module","A description of math","A syntax error","Memory address"],correctAnswer:0,explanation:"`dir()` returns all attribute and function names exposed by the module.",hint:"dir function output."},{id:6,question:"What character encoding is used in standard Python plain text files?",options:["UTF-8","ASCII","ISO-8859","UTF-16"],correctAnswer:0,explanation:"UTF-8 is the universal standard encoding for Python 3 text files and code.",hint:"Universal UTF-8."},{id:7,question:"Which button allows copying the entire master Python lab script directly to your clipboard?",options:["Copy Full Code Button","Export","Save As","Inspect"],correctAnswer:0,explanation:"The interface features a dedicated Copy button with instant confirmation feedback.",hint:"Built-in Copy button."},{id:8,question:"What is the default return value of any Python function if `return` is omitted?",options:["None","0","False","Empty string"],correctAnswer:0,explanation:"Functions without an explicit return statement return `None`.",hint:"Implicit return value."},{id:9,question:"What is the execution guard used to run unit tests only when a module file is executed directly?",options:["if __name__ == '__main__':","if __main__ == True:","if run():","if main:"],correctAnswer:0,explanation:"`if __name__ == '__main__':` is the standard Python execution guard idiom.",hint:"Standard execution guard."},{id:10,question:"Which module must be imported to generate random floating-point values?",options:["random","math","sys","os"],correctAnswer:0,explanation:"The `random` module provides `random.random()`, `random.uniform()`, etc.",hint:"random module."},{id:11,question:"What is the difference between `import random` and `from random import randint`?",options:["`import random` requires `random.randint()`; `from random import randint` enables direct `randint()` calls","They are identical","One is deprecated","One raises TypeError"],correctAnswer:0,explanation:"Direct import places the function name in the local namespace, eliminating the module prefix.",hint:"Namespace qualification."},{id:12,question:"Can a user-defined function share the same name as a built-in function (e.g. `def len(x):`)?",options:["Yes, but it shadows the built-in function in that module's scope","No, Python forbids it with SyntaxError","Only in classes","Causes crash"],correctAnswer:0,explanation:"Due to the LEGB rule, a module-level definition shadows the built-in name in that scope.",hint:"LEGB shadowing."},{id:13,question:"What keyword is used to modify a global variable from inside a function?",options:["global","nonlocal","extern","var"],correctAnswer:0,explanation:"The `global` keyword declares that an identifier refers to the module-level global namespace.",hint:"global keyword."},{id:14,question:"What happens when an actual argument is an immutable integer?",options:["The function cannot modify the caller's variable","The caller's variable is mutated in-place","Raises TypeError","Memory is cleared"],correctAnswer:0,explanation:"Immutable arguments simulate pass-by-value semantics; the caller's object is protected.",hint:"Immutable protection."},{id:15,question:"What happens when an actual argument is a mutable list and is modified in-place?",options:["The caller's original list is modified directly in memory","The caller is unaffected","Raises ReferenceError","List is deleted"],correctAnswer:0,explanation:"In-place modifications mutate the shared object, immediately visible to the caller.",hint:"Mutable shared modification."},{id:16,question:"What error occurs if positional arguments follow keyword arguments?",options:["SyntaxError: positional argument follows keyword argument","TypeError","ValueError","None"],correctAnswer:0,explanation:"Positional arguments must strictly precede all keyword arguments in a function call.",hint:"Positional after keyword."},{id:17,question:"What error occurs if default parameters are placed before non-default parameters in the header?",options:["SyntaxError: non-default argument follows default argument","TypeError","ValueError","None"],correctAnswer:0,explanation:"Default parameters must strictly follow all non-default parameters in the function definition.",hint:"Default placement error."},{id:18,question:"What is the type of the object returned by `return 10, 20`?",options:["<class 'tuple'>","<class 'list'>","<class 'int'>","<class 'set'>"],correctAnswer:0,explanation:"Comma-separated return values are packaged into a tuple.",hint:"Tuple packing."},{id:19,question:"What is the output of `math.sqrt(49)` in Python?",options:["7.0","7","49","Error"],correctAnswer:0,explanation:"`math.sqrt()` returns a floating-point result: `7.0`.",hint:"sqrt returns float."},{id:20,question:"What does `random.randint(1, 10)` return?",options:["An integer N where 1 <= N <= 10 (both endpoints inclusive)","An integer up to 9","A float","A list"],correctAnswer:0,explanation:"`randint` includes both lower and upper endpoints.",hint:"Both bounds inclusive."},{id:21,question:"What is the lifetime of a function's local variables?",options:["Duration of the function call execution","Permanent","Until script terminates","1 minute"],correctAnswer:0,explanation:"Local variables are allocated when called and deallocated upon return.",hint:"Function call duration."},{id:22,question:"What is the order of the LEGB rule?",options:["Local, Enclosing, Global, Built-in","Logical, External, Global, Binary","List, Element, Global, Byte","Local, Extended, Global, Basic"],correctAnswer:0,explanation:"LEGB: Local -> Enclosing -> Global -> Built-in.",hint:"LEGB acronym."},{id:23,question:"What error is raised if a local variable is referenced before local assignment?",options:["UnboundLocalError","NameError","SyntaxError","TypeError"],correctAnswer:0,explanation:"Accessing a locally assigned variable before assignment raises `UnboundLocalError`.",hint:"Unbound local error."},{id:24,question:"Where should user-authored reusable `.py` files be stored for easy import?",options:["In the same working directory as the importing script or in a directory in sys.path","On the Desktop only","In Windows System32","In Temp folder"],correctAnswer:0,explanation:"Python automatically searches the current script directory first.",hint:"Current directory import."},{id:25,question:"What is the final step after reviewing downloadable documents in Module 2?",options:["Proceed to Topic 12 to test mastery via the diagnostic examination simulator","Close IDE","Delete script","Skip to Unit III"],correctAnswer:0,explanation:"Topic 12 provides the comprehensive 25-question diagnostic board examination simulator to test your understanding.",hint:"Diagnostic quiz."}],E=`===============================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE 083) - MASTER REVISION BUNDLE\r
MODULE 2: FUNCTIONS, SCOPE RULES (LEGB), PARAMETER PASSING & MODULES\r
Author: Sukanta Hui | Institute: Coder & AccoTax\r
===============================================================================\r
\r
CONSOLIDATED CHEATSHEET FOR BOARD EXAMINATIONS:\r
\r
1. FUNCTION HEADER & DEFINITION:\r
   - Keyword: 'def' followed by function identifier, formal parameters, and colon (:).\r
   - Void functions return 'None' implicitly.\r
\r
2. PARAMETERS VS ARGUMENTS:\r
   - Formal Parameters: In the function def header (local placeholders).\r
   - Actual Arguments: In the function call (values, variables, or expressions).\r
\r
3. CALL SEMANTICS:\r
   - Positional arguments MUST precede keyword arguments (func(10, b=20)).\r
   - Default parameters MUST appear at the end of the parameter list (def f(a, b=10):).\r
   - Non-default arguments cannot follow default arguments.\r
\r
4. MULTIPLE RETURN VALUES:\r
   - Comma-separated returns trigger implicit TUPLE PACKING (return a, b, c).\r
   - Unpacking into multiple variables: x, y, z = func().\r
\r
5. SCOPE & THE LEGB RULE:\r
   - Local -> Enclosing -> Global -> Built-in.\r
   - Search stops at the first namespace where the name is found.\r
   - If not found in any of the four, raises NameError.\r
\r
6. THE 'GLOBAL' KEYWORD:\r
   - Required ONLY when rebinding (= or +=) a global variable from inside a local function.\r
   - Reading global variables does not require the global statement.\r
\r
7. PARAMETER PASSING (PASS-BY-OBJECT-REFERENCE):\r
   - In-place mutation of mutable arguments (lists, dicts) modifies caller's object.\r
   - Rebinding parameter or operations on immutable arguments leaves caller untouched.\r
\r
8. MODULES & IMPORTING:\r
   - 'import module': requires 'module.func()' prefix.\r
   - 'from module import func': direct 'func()' access.\r
   - Guard idiom: 'if __name__ == "__main__":'\r
===============================================================================`,o=`# =====================================================================\r
# CBSE Class 12 Computer Science (083) - Master Lab Suite\r
# Complete Module 2: Functions, Scope Rules & Modular Architecture\r
# Author: Sukanta Hui | Institute: Coder & AccoTax\r
# =====================================================================\r
\r
"""\r
This master executable Python script contains verified laboratory implementations\r
for all functions, parameters, scope rules (LEGB), the global statement,\r
pass-by-object-reference, and modular imports required by CBSE Class 12 CS (083).\r
"""\r
\r
import math\r
import random\r
\r
# Module-Level Global Variable\r
TOTAL_CALLS = 0\r
\r
def demonstrate_functions(x, y=10, *extra):\r
    """Demonstrates positional, default, and variable arguments."""\r
    global TOTAL_CALLS\r
    TOTAL_CALLS += 1\r
    total = x + y + sum(extra)\r
    return total, TOTAL_CALLS\r
\r
def demonstrate_pass_by_reference(my_list, my_num):\r
    """\r
    my_list: mutable (will be altered in caller)\r
    my_num: immutable (will NOT be altered in caller)\r
    """\r
    my_list.append("NEW_ITEM")\r
    my_num += 100\r
    return my_list, my_num\r
\r
def demonstrate_legb_resolution():\r
    """Demonstrates LEGB namespace resolution hierarchy."""\r
    resolved_val = "LOCAL"\r
    return f"Resolved identifier: {resolved_val}"\r
\r
if __name__ == '__main__':\r
    print("--- 1. Testing Multi-Argument Function ---")\r
    res, count = demonstrate_functions(5, 20, 1, 2, 3)\r
    print(f"Result = {res}, Total Calls Recorded = {count}")\r
\r
    print("\\n--- 2. Testing Pass-by-Object-Reference ---")\r
    data_list = [10, 20]\r
    num_val = 50\r
    print(f"Before: list={data_list}, num={num_val}")\r
    demonstrate_pass_by_reference(data_list, num_val)\r
    print(f"After: list={data_list} (mutated!), num={num_val} (unchanged!)")\r
\r
    print("\\n--- 3. Testing LEGB Resolution ---")\r
    print(demonstrate_legb_resolution())\r
    print("\\n--- Module 2 Laboratory Suite Executed Successfully ---")\r
`;function S(){const[n,r]=d.useState(!1),i=()=>{navigator.clipboard.writeText(o),r(!0),setTimeout(()=>r(!1),2e3)},s=()=>{const l=new Blob([o],{type:"text/x-python;charset=utf-8"}),a=URL.createObjectURL(l),t=document.createElement("a");t.href=a,t.download="module2_functions_scope_master_lab.py",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(a)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Downloadable Hub"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents & Master Functions Laboratory Suite"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Consolidated offline revision assets for Module 2. Download the complete runnable Python master functions script, copy code directly to your clipboard, and access the high-yield examination cheatsheet."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center",children:e.jsx(p,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Functions Lab"}),e.jsx("p",{className:"text-xs text-slate-400",children:"module2_functions_scope_master_lab.py"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Contains verified runnable functions covering positional & keyword arguments, default parameters, LEGB scope resolution, global variables, and pass-by-object-reference."}),e.jsxs("div",{className:"flex flex-wrap gap-2.5 pt-2",children:[e.jsxs("button",{onClick:s,className:"px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition",children:[e.jsx(h,{size:14})," Download .py Script"]}),e.jsxs("button",{onClick:i,className:"px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition",children:[n?e.jsx(f,{size:14,className:"text-emerald-400"}):e.jsx(x,{size:14}),n?"Copied to Clipboard!":"Copy Full Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center",children:e.jsx(b,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Module 2 Revision Cheatsheet"}),e.jsx("p",{className:"text-xs text-slate-400",children:"topic11_note.txt"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Complete exam-aligned reference document detailing function syntax, formal vs actual parameters, default argument placement rules, and the LEGB hierarchy."}),e.jsx("div",{className:"pt-2",children:e.jsxs("span",{className:"text-xs font-semibold text-emerald-400 flex items-center gap-1.5",children:[e.jsx(y,{size:14})," Ready for offline download below"]})})]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(u,{title:"CBSE Class XII CS (083) – 25 Diagnostic Questions: Module 2 Resource Utilization",questions:g})}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(c,{note:"Functions, parameter passing, and scope rules form the bedrock of CBSE Class 12 CS! Master the 8 core rules in this cheatsheet, and you will comfortably secure all 15+ marks allocated to function questions in the theory paper. — Sukanta Hui"}),e.jsx(m,{content:E,title:"CBSE Class XII CS 083 – Module 2 Functions & Scope Master Document",filename:"module2_functions_scope_notes.txt"})]})]})})}export{S as default};
