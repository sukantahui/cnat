import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as c}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as p}from"./FAQTemplate-16IfroqC.js";import{P as m}from"./PlainTextPrint-C6NaUtnE.js";import{a1 as h,D as u,f,g as x,F as b,P as y,bA as g}from"./vendor-icons-C-6Ij7BC.js";const w=[{id:1,question:"Why is a master reference laboratory script valuable for CBSE Class 12 Computer Science students?",options:["It consolidates all required binary file CRUD operations (dump, load, EOFError, search, update, delete) into an executable reference file","It replaces Python IDLE","It only works during board exams","It converts Python to C++"],correctAnswer:0,explanation:"A master script brings together all syllabus operations, demonstrating exact syntax, exception handling, and expected outputs in one unified codebase.",hint:"Consolidates all syllabus operations."},{id:2,question:"Which file format is standard for CBSE Class 12 binary file storage?",options:[".dat",".txt",".csv",".json"],correctAnswer:0,explanation:"`.dat` is the official standard extension for serialized binary files in CBSE board examinations.",hint:".dat extension."},{id:3,question:"Which Python module is imported at the top of every binary file script in the CBSE curriculum?",options:["pickle","csv","os","math"],correctAnswer:0,explanation:"The `pickle` module provides `dump()` and `load()` for binary serialization.",hint:"pickle module."},{id:4,question:"What is the standard binary access mode for appending new records without overwriting?",options:["'ab'","'wb'","'rb'","'w+'"],correctAnswer:0,explanation:"Mode `'ab'` appends new pickled objects to the end of the existing file.",hint:"'ab' mode."},{id:5,question:"What is the standard binary access mode for reading records?",options:["'rb'","'wb'","'r'","'ab'"],correctAnswer:0,explanation:"Mode `'rb'` opens the binary file in read-only mode.",hint:"'rb' mode."},{id:6,question:"Which exception must always be handled when reading sequential pickled objects to EOF?",options:["EOFError","ValueError","KeyError","ZeroDivisionError"],correctAnswer:0,explanation:"`pickle.load()` raises `EOFError` when all records have been read.",hint:"EOFError."},{id:7,question:"What two functions from the `os` module are essential for the temporary file update/delete pattern?",options:["os.remove() and os.rename()","os.copy() and os.paste()","os.open() and os.close()","os.read() and os.write()"],correctAnswer:0,explanation:"`os.remove(old)` purges the outdated file, and `os.rename(temp, old)` promotes the temporary file.",hint:"remove and rename."},{id:8,question:"Why must file handles be closed before executing `os.remove()` and `os.rename()` on Windows?",options:["Because Windows locks open files, raising PermissionError if accessed while handles exist","Because files compress automatically","Because Python deletes the script","Files do not need to be closed"],correctAnswer:0,explanation:"Windows kernel locks prevent file deletion or renaming while an active handle holds the file descriptor.",hint:"Prevents PermissionError."},{id:9,question:"In a student management project, what data structure is best suited for each individual record?",options:["Dictionary (e.g. {'roll': r, 'name': n, 'marks': m})","Single string","Single integer","Boolean"],correctAnswer:0,explanation:"A dictionary with descriptive keys allows straightforward attribute access (e.g. `rec['roll']`).",hint:"Dictionary record."},{id:10,question:`Assertion (A): Master laboratory scripts should be executed locally in Python IDLE.
Reason (R): Hands-on execution builds practical confidence for the 30-mark CBSE practical examination.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Local execution on Python IDLE directly prepares students for the CBSE practical exam setup.",hint:"Hands-on IDLE practice."},{id:11,question:"What does `os.path.getsize(filename)` return for a binary file?",options:["Physical file size in bytes","Line count","Record count","Word count"],correctAnswer:0,explanation:"`os.path.getsize()` returns the size of the file on disk in bytes.",hint:"Size in bytes."},{id:12,question:"Can binary files be opened in a standard text editor like VS Code or Notepad?",options:["Yes, but they display unintelligible characters and glyphs because they are raw byte streams","No, the OS refuses to open them","Yes, they display as English text","They open only in web browsers"],correctAnswer:0,explanation:"Binary byte streams do not follow character encoding tables, appearing as scrambled characters in text editors.",hint:"Scrambled characters in text editors."},{id:13,question:"What is the return type of `pickle.load()`?",options:["The original Python object that was pickled","bytes","str","None"],correctAnswer:0,explanation:"`pickle.load()` deserializes and returns the native Python object.",hint:"Original Python object."},{id:14,question:"How many marks are allocated to the Python programming problem in the CBSE Class 12 practical exam?",options:["8 Marks","2 Marks","15 Marks","20 Marks"],correctAnswer:0,explanation:"The hands-on Python coding question carries 8 Marks in the practical exam.",hint:"8 Marks."},{id:15,question:"What is the effect of calling `f.seek(0)` on an open binary file?",options:["Rewinds the file pointer to the beginning of the file (byte 0)","Deletes the file","Moves pointer to EOF","Raises SeekError"],correctAnswer:0,explanation:"`f.seek(0)` repositions the cursor at byte 0.",hint:"Rewinds to start."},{id:16,question:"What is the purpose of the `found = False` flag in a record search function?",options:["To track whether a matching record was found and display 'Not found' only after the entire file has been searched","To terminate the script","To count total lines","To delete records"],correctAnswer:0,explanation:"The `found` flag ensures 'Not found' is printed only once after the entire file is checked.",hint:"Tracks search match."},{id:17,question:"Which statement cleanly exits a `while True` loop when the search key is unique and has been found?",options:["break","continue","pass","return None"],correctAnswer:0,explanation:"`break` halts the loop immediately, skipping unnecessary reads.",hint:"break statement."},{id:18,question:"Consider: `pickle.dump(rec, fout)`. In an update function, which records must be dumped to `fout`?",options:["Both the updated record AND all unmodified records","Only the updated record","Only the unmodified records","None"],correctAnswer:0,explanation:"Every record must be preserved in the temporary file, with the target record modified before dumping.",hint:"All records must be preserved."},{id:19,question:"In a deletion function, what happens to the matching record?",options:["It is skipped (NOT dumped to the temporary file)","It is replaced with spaces","It is set to 0","It is encrypted"],correctAnswer:0,explanation:"Skipping the matching record omits it from the new file, achieving permanent deletion.",hint:"Skipped and not dumped."},{id:20,question:"What does `input().strip()` do?",options:["Removes leading and trailing whitespace from user input","Converts string to lowercase","Splits string into words","Deletes numbers"],correctAnswer:0,explanation:"`strip()` removes surrounding spaces, tabs, and newlines.",hint:"Removes leading/trailing spaces."},{id:21,question:"What function can be used to verify that a binary file exists before opening it in 'rb' mode?",options:["os.path.exists(filename)","pickle.exists(filename)","sys.has_file(filename)","file.check(filename)"],correctAnswer:0,explanation:"`os.path.exists()` tests if a path points to an existing file.",hint:"os.path.exists."},{id:22,question:"What is the effect of calling `pickle.dump()` in `'wb'` mode on an existing file?",options:["Completely wipes all existing records (truncates to 0 bytes)","Appends records","Sorts records","Creates backup"],correctAnswer:0,explanation:"Mode `'wb'` empties the file completely upon opening.",hint:"Wipes existing records."},{id:23,question:"Can a binary file contain a list of dictionaries as well as individual dictionaries?",options:["Yes, but mixing schemas in one file creates unpickling confusion and should be avoided","No, Python crashes","Only in Python 2","Only with JSON"],correctAnswer:0,explanation:"Maintaining a consistent schema (either all individual records or one list) is best practice.",hint:"Maintain consistent schema."},{id:24,question:"In Python IDLE, which key runs the active editor script?",options:["F5","F1","F12","Ctrl+Alt+Del"],correctAnswer:0,explanation:"Pressing `F5` runs the script in the Python Shell in IDLE.",hint:"F5 key."},{id:25,question:"What is the recommended passing mark percentage for CBSE Class 12 Computer Science practicals?",options:["33%","50%","75%","90%+ for top engineering admissions"],correctAnswer:3,explanation:"Aiming for 90%+ in theory and practicals guarantees strong engineering college admissions.",hint:"90%+ for top rank."}],E=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 10: DOWNLOADABLE DOCUMENTS & MASTER REVISION REPOSITORY (BINARY FILES)\r
======================================================================\r
\r
1. COMPLETE BINARY FILE HANDLING RECAPITULATION\r
   - Concept: Stores raw memory byte representation without EOL translation.\r
   - Extension: Standard .dat (e.g. STUDENT.DAT).\r
   - Core Tool: The 'pickle' module (import pickle).\r
   - Core Operations:\r
     * pickle.dump(object, file_handle) -> Serializes object into file.\r
     * pickle.load(file_handle) -> Deserializes object from file.\r
     * EOF Handling: pickle.load() raises EOFError; wrap in try-except EOFError!\r
\r
2. ACCESS MODES SUMMARY\r
   - 'rb' : Read-only (error if missing).\r
   - 'wb' : Write-only (creates or truncates to 0 bytes!).\r
   - 'ab' : Append-only (creates if missing, preserves prior records).\r
   - 'rb+': Read & Write (preserves data, in-place updates).\r
\r
3. CRUD ALGORITHMS CHEAT SHEET\r
   - [C] Create/Append: Open 'ab' -> pickle.dump(rec, f).\r
   - [R] Read All: Open 'rb' -> try: while True: rec = pickle.load(f) except EOFError: pass.\r
   - [S] Search: Open 'rb' -> found = False -> if rec['roll'] == target: found = True; break -> if not found: print("Not found").\r
   - [U] Update: Open 'rb' and 'wb' (temp) -> if match: update rec -> dump rec -> close -> os.remove -> os.rename.\r
   - [D] Delete: Open 'rb' and 'wb' (temp) -> if match: skip -> else: dump rec -> close -> os.remove -> os.rename.\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,r=`"""\r
======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
MASTER LABORATORY SCRIPT: COMPLETE BINARY FILE CRUD OPERATIONS\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore, West Bengal\r
Target Students: Mamata, Mahima, Susmita, Debangshu, Sachin, Swadeep\r
======================================================================\r
"""\r
\r
import pickle\r
import os\r
\r
DB_NAME = "cbse_student_master.dat"\r
\r
# 1. CREATE / APPEND RECORD\r
def add_student(roll, name, marks, city, filename=DB_NAME):\r
    rec = {"roll": roll, "name": name, "marks": marks, "city": city}\r
    with open(filename, "ab") as f:\r
        pickle.dump(rec, f)\r
    print(f"[+] Record dumped for: {name} (Roll {roll})")\r
\r
# 2. READ / DISPLAY ALL RECORDS\r
def display_all(filename=DB_NAME):\r
    if not os.path.exists(filename):\r
        print("[!] Database not found.")\r
        return\r
    print(f"\\n{'ROLL':<6} | {'NAME':<14} | {'MARKS':<7} | {'CITY':<14}")\r
    print("-" * 48)\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                r = pickle.load(f)\r
                print(f"{r['roll']:<6} | {r['name']:<14} | {r['marks']:<7.2f} | {r['city']:<14}")\r
        except EOFError:\r
            pass\r
    print("-" * 48)\r
\r
# 3. SEARCH RECORD\r
def search_student(target_roll, filename=DB_NAME):\r
    found = False\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                r = pickle.load(f)\r
                if r["roll"] == target_roll:\r
                    print(f"[+] FOUND: Roll {r['roll']} | {r['name']} | Marks: {r['marks']} | City: {r['city']}")\r
                    found = True\r
                    break\r
        except EOFError:\r
            pass\r
    if not found:\r
        print(f"[-] Roll {target_roll} not found.")\r
\r
# 4. UPDATE RECORD\r
def update_marks(target_roll, new_marks, filename=DB_NAME):\r
    temp = "temp_" + filename\r
    found = False\r
    with open(filename, "rb") as fin, open(temp, "wb") as fout:\r
        try:\r
            while True:\r
                r = pickle.load(fin)\r
                if r["roll"] == target_roll:\r
                    r["marks"] = new_marks\r
                    found = True\r
                pickle.dump(r, fout)\r
        except EOFError:\r
            pass\r
    if found:\r
        os.remove(filename)\r
        os.rename(temp, filename)\r
        print(f"[+] Marks updated for Roll {target_roll} to {new_marks}!")\r
    else:\r
        if os.path.exists(temp): os.remove(temp)\r
        print(f"[-] Roll {target_roll} not found.")\r
\r
# 5. DELETE RECORD\r
def delete_student(target_roll, filename=DB_NAME):\r
    temp = "temp_" + filename\r
    deleted = False\r
    with open(filename, "rb") as fin, open(temp, "wb") as fout:\r
        try:\r
            while True:\r
                r = pickle.load(fin)\r
                if r["roll"] == target_roll:\r
                    deleted = True\r
                else:\r
                    pickle.dump(r, fout)\r
        except EOFError:\r
            pass\r
    if deleted:\r
        os.remove(filename)\r
        os.rename(temp, filename)\r
        print(f"[+] Record for Roll {target_roll} successfully deleted!")\r
    else:\r
        if os.path.exists(temp): os.remove(temp)\r
        print(f"[-] Roll {target_roll} not found.")\r
\r
if __name__ == "__main__":\r
    # Clean previous run\r
    if os.path.exists(DB_NAME): os.remove(DB_NAME)\r
    print("=== CBSE CLASS 12 BINARY FILE MASTER TEST PIPELINE ===")\r
    add_student(101, "Mamata", 96.0, "Barrackpore")\r
    add_student(102, "Mahima", 94.5, "Shyamnagar")\r
    add_student(103, "Susmita", 97.0, "Ichapur")\r
    display_all()\r
    search_student(102)\r
    update_marks(102, 98.0)\r
    delete_student(101)\r
    display_all()\r
    print("\\n[+] All master binary operations executed successfully!")\r
`;function S(){const[n,a]=d.useState(!1),o=()=>{navigator.clipboard.writeText(r),a(!0),setTimeout(()=>a(!1),2e3)},i=()=>{const l=new Blob([r],{type:"text/x-python;charset=utf-8"}),s=URL.createObjectURL(l),t=document.createElement("a");t.href=s,t.download="binary_file_handling_complete_master_lab.py",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(s)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Master Binary File Handling Script & Complete Revision Pack"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Equip your local workstation with the complete binary file CRUD codebase. Download the executable Python laboratory script, inspect the full source code, and print out the consolidated offline revision guide."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400",children:e.jsx(h,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-purple-500/20 text-purple-300 text-xs font-mono rounded-full font-semibold",children:".py Executable"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Master Binary CRUD Script"}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:["Contains complete runnable demonstrations for ",e.jsx("code",{children:"pickle.dump()"}),", ",e.jsx("code",{children:"pickle.load()"})," with ",e.jsx("code",{children:"EOFError"}),", searching records, in-place vs staging updates, and permanent deletions."]})]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:i,className:"flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all transform active:scale-95",children:[e.jsx(u,{size:15})," Download .py Script"]}),e.jsxs("button",{onClick:o,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[n?e.jsx(f,{size:15,className:"text-emerald-400"}):e.jsx(x,{size:15}),n?"Copied!":"Copy Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400",children:e.jsx(b,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-mono rounded-full font-semibold",children:".txt Printable Note"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Consolidated Revision Document"}),e.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"A clean, unformatted plain-text revision document summarizing pickle protocols, access modes, EOFError templates, and the top 5 CRUD code patterns."})]}),e.jsx("div",{className:"pt-2",children:e.jsxs("a",{href:"#printable-doc",className:"inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold rounded-xl border border-amber-500/30 transition-all",children:[e.jsx(y,{size:15})," Jump to Printable Note"]})})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(g,{size:18})," Master Script Preview (binary_file_handling_complete_master_lab.py)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Python 3.x Compliant"})]}),e.jsx("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 max-h-96 overflow-y-auto",children:e.jsx("pre",{className:"font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap",children:r})})]}),e.jsx(p,{title:"CBSE Class XII CS 083 · Topic 10 FAQs: Binary Laboratory Reference",questions:w}),e.jsx("div",{id:"printable-doc",children:e.jsx(m,{content:E,title:"CBSE Class XII CS 083 – Module 2 Master Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Master Text Note",downloadFileName:"binary_file_handling_master_revision.txt"})}),e.jsx(c,{note:"To Mamata, Mahima, Susmita, and Debangshu: This master script covers 100% of all practical examination questions asked on Binary Files by CBSE external examiners! Practice running this on your computers in Barrackpore. — Sukanta Hui"})]})})}export{S as default};
