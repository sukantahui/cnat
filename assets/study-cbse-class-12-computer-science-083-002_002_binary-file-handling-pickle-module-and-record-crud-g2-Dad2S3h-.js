import{b as u,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as S,P as v,T as N}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{x as M,D as A,p as O,C as j,s as _,a9 as F,ad as C,z as E,R as T,j as B,Q as P,u as q,N as I,O as R,l as D,n as W,an as z,P as H,K as Q,by as U,a2 as L,a1 as Y}from"./vendor-icons-DglONwLN.js";const G=[{id:1,question:"Why is a master reference laboratory script valuable for CBSE Class 12 Computer Science students?",options:["It consolidates all required binary file CRUD operations (dump, load, EOFError, search, update, delete) into an executable reference file","It replaces Python IDLE","It only works during board exams","It converts Python to C++"],correctAnswer:0,explanation:"A master script brings together all syllabus operations, demonstrating exact syntax, exception handling, and expected outputs in one unified codebase.",hint:"Consolidates all syllabus operations."},{id:2,question:"Which file format is standard for CBSE Class 12 binary file storage?",options:[".dat",".txt",".csv",".json"],correctAnswer:0,explanation:"`.dat` is the official standard extension for serialized binary files in CBSE board examinations.",hint:".dat extension."},{id:3,question:"Which Python module is imported at the top of every binary file script in the CBSE curriculum?",options:["pickle","csv","os","math"],correctAnswer:0,explanation:"The `pickle` module provides `dump()` and `load()` for binary serialization.",hint:"pickle module."},{id:4,question:"What is the standard binary access mode for appending new records without overwriting?",options:["'ab'","'wb'","'rb'","'w+'"],correctAnswer:0,explanation:"Mode `'ab'` appends new pickled objects to the end of the existing file.",hint:"'ab' mode."},{id:5,question:"What is the standard binary access mode for reading records?",options:["'rb'","'wb'","'r'","'ab'"],correctAnswer:0,explanation:"Mode `'rb'` opens the binary file in read-only mode.",hint:"'rb' mode."},{id:6,question:"Which exception must always be handled when reading sequential pickled objects to EOF?",options:["EOFError","ValueError","KeyError","ZeroDivisionError"],correctAnswer:0,explanation:"`pickle.load()` raises `EOFError` when all records have been read.",hint:"EOFError."},{id:7,question:"What two functions from the `os` module are essential for the temporary file update/delete pattern?",options:["os.remove() and os.rename()","os.copy() and os.paste()","os.open() and os.close()","os.read() and os.write()"],correctAnswer:0,explanation:"`os.remove(old)` purges the outdated file, and `os.rename(temp, old)` promotes the temporary file.",hint:"remove and rename."},{id:8,question:"Why must file handles be closed before executing `os.remove()` and `os.rename()` on Windows?",options:["Because Windows locks open files, raising PermissionError if accessed while handles exist","Because files compress automatically","Because Python deletes the script","Files do not need to be closed"],correctAnswer:0,explanation:"Windows kernel locks prevent file deletion or renaming while an active handle holds the file descriptor.",hint:"Prevents PermissionError."},{id:9,question:"In a student management project, what data structure is best suited for each individual record?",options:["Dictionary (e.g. {'roll': r, 'name': n, 'marks': m})","Single string","Single integer","Boolean"],correctAnswer:0,explanation:"A dictionary with descriptive keys allows straightforward attribute access (e.g. `rec['roll']`).",hint:"Dictionary record."},{id:10,question:`Assertion (A): Master laboratory scripts should be executed locally in Python IDLE.
Reason (R): Hands-on execution builds practical confidence for the 30-mark CBSE practical examination.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Local execution on Python IDLE directly prepares students for the CBSE practical exam setup.",hint:"Hands-on IDLE practice."},{id:11,question:"What does `os.path.getsize(filename)` return for a binary file?",options:["Physical file size in bytes","Line count","Record count","Word count"],correctAnswer:0,explanation:"`os.path.getsize()` returns the size of the file on disk in bytes.",hint:"Size in bytes."},{id:12,question:"Can binary files be opened in a standard text editor like VS Code or Notepad?",options:["Yes, but they display unintelligible characters and glyphs because they are raw byte streams","No, the OS refuses to open them","Yes, they display as English text","They open only in web browsers"],correctAnswer:0,explanation:"Binary byte streams do not follow character encoding tables, appearing as scrambled characters in text editors.",hint:"Scrambled characters in text editors."},{id:13,question:"What is the return type of `pickle.load()`?",options:["The original Python object that was pickled","bytes","str","None"],correctAnswer:0,explanation:"`pickle.load()` deserializes and returns the native Python object.",hint:"Original Python object."},{id:14,question:"How many marks are allocated to the Python programming problem in the CBSE Class 12 practical exam?",options:["8 Marks","2 Marks","15 Marks","20 Marks"],correctAnswer:0,explanation:"The hands-on Python coding question carries 8 Marks in the practical exam.",hint:"8 Marks."},{id:15,question:"What is the effect of calling `f.seek(0)` on an open binary file?",options:["Rewinds the file pointer to the beginning of the file (byte 0)","Deletes the file","Moves pointer to EOF","Raises SeekError"],correctAnswer:0,explanation:"`f.seek(0)` repositions the cursor at byte 0.",hint:"Rewinds to start."},{id:16,question:"What is the purpose of the `found = False` flag in a record search function?",options:["To track whether a matching record was found and display 'Not found' only after the entire file has been searched","To terminate the script","To count total lines","To delete records"],correctAnswer:0,explanation:"The `found` flag ensures 'Not found' is printed only once after the entire file is checked.",hint:"Tracks search match."},{id:17,question:"Which statement cleanly exits a `while True` loop when the search key is unique and has been found?",options:["break","continue","pass","return None"],correctAnswer:0,explanation:"`break` halts the loop immediately, skipping unnecessary reads.",hint:"break statement."},{id:18,question:"Consider: `pickle.dump(rec, fout)`. In an update function, which records must be dumped to `fout`?",options:["Both the updated record AND all unmodified records","Only the updated record","Only the unmodified records","None"],correctAnswer:0,explanation:"Every record must be preserved in the temporary file, with the target record modified before dumping.",hint:"All records must be preserved."},{id:19,question:"In a deletion function, what happens to the matching record?",options:["It is skipped (NOT dumped to the temporary file)","It is replaced with spaces","It is set to 0","It is encrypted"],correctAnswer:0,explanation:"Skipping the matching record omits it from the new file, achieving permanent deletion.",hint:"Skipped and not dumped."},{id:20,question:"What does `input().strip()` do?",options:["Removes leading and trailing whitespace from user input","Converts string to lowercase","Splits string into words","Deletes numbers"],correctAnswer:0,explanation:"`strip()` removes surrounding spaces, tabs, and newlines.",hint:"Removes leading/trailing spaces."},{id:21,question:"What function can be used to verify that a binary file exists before opening it in 'rb' mode?",options:["os.path.exists(filename)","pickle.exists(filename)","sys.has_file(filename)","file.check(filename)"],correctAnswer:0,explanation:"`os.path.exists()` tests if a path points to an existing file.",hint:"os.path.exists."},{id:22,question:"What is the effect of calling `pickle.dump()` in `'wb'` mode on an existing file?",options:["Completely wipes all existing records (truncates to 0 bytes)","Appends records","Sorts records","Creates backup"],correctAnswer:0,explanation:"Mode `'wb'` empties the file completely upon opening.",hint:"Wipes existing records."},{id:23,question:"Can a binary file contain a list of dictionaries as well as individual dictionaries?",options:["Yes, but mixing schemas in one file creates unpickling confusion and should be avoided","No, Python crashes","Only in Python 2","Only with JSON"],correctAnswer:0,explanation:"Maintaining a consistent schema (either all individual records or one list) is best practice.",hint:"Maintain consistent schema."},{id:24,question:"In Python IDLE, which key runs the active editor script?",options:["F5","F1","F12","Ctrl+Alt+Del"],correctAnswer:0,explanation:"Pressing `F5` runs the script in the Python Shell in IDLE.",hint:"F5 key."},{id:25,question:"What is the recommended passing mark percentage for CBSE Class 12 Computer Science practicals?",options:["33%","50%","75%","90%+ for top engineering admissions"],correctAnswer:3,explanation:"Aiming for 90%+ in theory and practicals guarantees strong engineering college admissions.",hint:"90%+ for top rank."}],K=`======================================================================\r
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
======================================================================`,x=`"""\r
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
`;function $(){const[s,c]=u.useState(!1),l=()=>{navigator.clipboard.writeText(x),c(!0),setTimeout(()=>c(!1),2e3)},h=()=>{const i=new Blob([x],{type:"text/x-python;charset=utf-8"}),f=URL.createObjectURL(i),a=document.createElement("a");a.href=f,a.download="binary_file_handling_complete_master_lab.py",document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(f)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Master Binary File Handling Script & Complete Revision Pack"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Equip your local workstation with the complete binary file CRUD codebase. Download the executable Python laboratory script, inspect the full source code, and print out the consolidated offline revision guide."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400",children:e.jsx(M,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-purple-500/20 text-purple-300 text-xs font-mono rounded-full font-semibold",children:".py Executable"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Master Binary CRUD Script"}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:["Contains complete runnable demonstrations for ",e.jsx("code",{children:"pickle.dump()"}),", ",e.jsx("code",{children:"pickle.load()"})," with ",e.jsx("code",{children:"EOFError"}),", searching records, in-place vs staging updates, and permanent deletions."]})]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:h,className:"flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all transform active:scale-95",children:[e.jsx(A,{size:15})," Download .py Script"]}),e.jsxs("button",{onClick:l,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[s?e.jsx(O,{size:15,className:"text-emerald-400"}):e.jsx(j,{size:15}),s?"Copied!":"Copy Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400",children:e.jsx(_,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-mono rounded-full font-semibold",children:".txt Printable Note"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Consolidated Revision Document"}),e.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"A clean, unformatted plain-text revision document summarizing pickle protocols, access modes, EOFError templates, and the top 5 CRUD code patterns."})]}),e.jsx("div",{className:"pt-2",children:e.jsxs("a",{href:"#printable-doc",className:"inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold rounded-xl border border-amber-500/30 transition-all",children:[e.jsx(F,{size:15})," Jump to Printable Note"]})})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(C,{size:18})," Master Script Preview (binary_file_handling_complete_master_lab.py)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Python 3.x Compliant"})]}),e.jsx("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 max-h-96 overflow-y-auto",children:e.jsx("pre",{className:"font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap",children:x})})]}),e.jsx(S,{title:"CBSE Class XII CS 083 · Topic 10 FAQs: Binary Laboratory Reference",questions:G}),e.jsx("div",{id:"printable-doc",children:e.jsx(v,{content:K,title:"CBSE Class XII CS 083 – Module 2 Master Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Master Text Note",downloadFileName:"binary_file_handling_master_revision.txt"})}),e.jsx(N,{note:"To Mamata, Mahima, Susmita, and Debangshu: This master script covers 100% of all practical examination questions asked on Binary Files by CBSE external examiners! Practice running this on your computers in Barrackpore. — Sukanta Hui"})]})})}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),d=[{id:1,question:"What is the primary function used to serialize Python objects into a binary file?",options:["pickle.dump()","pickle.load()","pickle.write()","pickle.save()"],correctAnswer:0,explanation:"`pickle.dump(obj, f)` writes serialized bytes to the binary file handle.",hint:"pickle.dump."},{id:2,question:"What is the primary function used to deserialize Python objects from a binary file?",options:["pickle.load()","pickle.dump()","pickle.read()","pickle.get()"],correctAnswer:0,explanation:"`pickle.load(f)` reads serialized bytes from the binary file and returns the Python object.",hint:"pickle.load."},{id:3,question:"What exception is raised when `pickle.load()` reads past the end of the file?",options:["EOFError","FileNotFoundError","StopIteration","ValueError"],correctAnswer:0,explanation:"`pickle.load()` raises `EOFError` upon encountering EOF.",hint:"EOFError."},{id:4,question:"Which mode must be used to append records to an existing binary file without truncating it?",options:["'ab'","'wb'","'rb'","'w+'"],correctAnswer:0,explanation:"Mode `'ab'` appends new pickled objects to the end of the existing file.",hint:"'ab' mode."},{id:5,question:"What does mode `'wb'` do to an existing binary file upon opening?",options:["Truncates it to 0 bytes","Appends records","Preserves it","Raises FileExistsError"],correctAnswer:0,explanation:"Mode `'wb'` empties the file completely, resetting its length to zero.",hint:"Truncates to zero bytes."},{id:6,question:"Why is the temporary file pattern preferred for updating binary records?",options:["Because updated records may have different serialized byte lengths than the original records","Because temp files are compressed","Because Python deletes the original file automatically","Because pickle requires two files"],correctAnswer:0,explanation:"Pickled records have variable byte lengths; staging files prevent adjacent record corruption.",hint:"Handles variable byte lengths."},{id:7,question:"What condition in a deletion loop preserves all non-target records in `temp.dat`?",options:["if rec['roll'] != target_roll: pickle.dump(rec, fout)","if rec['roll'] == target_roll: pickle.dump(rec, fout)","if rec['marks'] > 0: pickle.dump(rec, fout)","if len(rec) > 0: pickle.dump(rec, fout)"],correctAnswer:0,explanation:"Dumping only when `rec['roll'] != target_roll` skips and deletes the target record.",hint:"if not equal to target."},{id:8,question:"Which module provides `os.remove()` and `os.rename()`?",options:["os","sys","pickle","shutil"],correctAnswer:0,explanation:"The `os` module provides filesystem manipulation functions.",hint:"os module."},{id:9,question:"What error occurs if `os.remove('file.dat')` is called while `file.dat` is still open on Windows?",options:["PermissionError","FileNotFoundError","KeyError","EOFError"],correctAnswer:0,explanation:"Windows raises `PermissionError` if an open file is deleted.",hint:"PermissionError."},{id:10,question:"What is the purpose of the `found = False` flag in a search function?",options:["To track whether the record was located and report 'Record not found' only after EOF","To stop the loop immediately","To count total records","To delete records"],correctAnswer:0,explanation:"The `found` flag ensures 'Not found' is printed only once after the entire file is checked.",hint:"Tracks search match."},{id:11,question:"When searching by a unique key (like Roll Number), why is `break` executed upon match?",options:["To avoid unnecessary reads once the unique record has been found","To prevent EOFError","To close the file","To delete the record"],correctAnswer:0,explanation:"`break` halts iteration immediately once the unique primary key is found.",hint:"Halts on unique match."},{id:12,question:"What does `f.tell()` return in binary mode?",options:["The current integer byte position in the file","The record index","The file name","None"],correctAnswer:0,explanation:"`f.tell()` returns the exact byte offset cursor.",hint:"Current byte position."},{id:13,question:"What does `f.seek(0)` do on a binary file?",options:["Rewinds the file pointer to byte 0 (beginning)","Moves to EOF","Deletes the file","Raises SeekError"],correctAnswer:0,explanation:"`f.seek(0)` repositions the pointer at byte 0.",hint:"Rewinds to start."},{id:14,question:"In `f.seek(offset, whence)`, what does `whence = 2` specify?",options:["Reference from the end of the file","Reference from beginning","Reference from current position","Reference from line 2"],correctAnswer:0,explanation:"`whence = 2` offsets relative to EOF.",hint:"End of file."},{id:15,question:"Can `f.seek(-10, 2)` be executed in binary mode ('rb')?",options:["Yes, binary mode allows seeking backwards from EOF","No, negative seeks are forbidden","Only in Python 2","Only on Linux"],correctAnswer:0,explanation:"Binary mode fully supports negative seeks from EOF.",hint:"Valid in binary mode."},{id:16,question:"What data type is returned when reading from a binary file using `f.read(5)`?",options:["bytes","str","int","list"],correctAnswer:0,explanation:"Binary file reads return `bytes` objects.",hint:"bytes object."},{id:17,question:"What does `pickle.dumps(obj)` return?",options:["A bytes object representing the serialized obj","A string","None","True"],correctAnswer:0,explanation:"`pickle.dumps()` serializes in-memory and returns `bytes`.",hint:"Returns bytes object."},{id:18,question:"What does `pickle.loads(bytes_data)` do?",options:["Deserializes bytes_data into a live Python object","Writes to file","Deletes bytes","Returns hex string"],correctAnswer:0,explanation:"`pickle.loads()` reconstructs the original Python object from bytes.",hint:"Deserializes bytes to object."},{id:19,question:"What happens if you open an existing file in `'rb+'` mode?",options:["Opens for reading and writing without truncation; pointer at byte 0","Wipes file to 0 bytes","Raises FileNotFoundError always","Pointer starts at end"],correctAnswer:0,explanation:"Mode `'rb+'` allows read/write on an existing file without wiping data.",hint:"Preserves file content."},{id:20,question:"What happens if you open a non-existent file in `'rb+'` mode?",options:["Raises FileNotFoundError","Creates the file","Opens in 'wb' mode","Returns False"],correctAnswer:0,explanation:"Mode `'rb+'` requires the file to exist; if missing, it raises `FileNotFoundError`.",hint:"FileNotFoundError if missing."},{id:21,question:"Consider: `f = open('scores.dat', 'wb')`. What does `f.writable()` return?",options:["True","False","None","Raises AttributeError"],correctAnswer:0,explanation:"Mode `'wb'` is writable, so `f.writable()` evaluates to `True`.",hint:"True for write mode."},{id:22,question:"Consider: `f = open('scores.dat', 'rb')`. What does `f.writable()` return?",options:["False","True","None","Raises AttributeError"],correctAnswer:0,explanation:"Mode `'rb'` is read-only, so `f.writable()` evaluates to `False`.",hint:"False for read mode."},{id:23,question:"In a student database, how can you display students scoring marks between 90 and 100?",options:["if 90 <= rec['marks'] <= 100: print(rec)","if rec['marks'] between 90 and 100: print(rec)","if rec['marks'] in (90, 100): print(rec)","if rec['marks'] = 90: print(rec)"],correctAnswer:0,explanation:"Chained comparison `90 <= rec['marks'] <= 100` tests the range.",hint:"Chained comparison."},{id:24,question:"What is the return value of `pickle.dump(rec, f)`?",options:["None","Boolean True","Number of bytes written","The record object"],correctAnswer:0,explanation:"`pickle.dump()` writes to the stream and returns `None`.",hint:"Returns None."},{id:25,question:"What is the primary architectural advantage of binary files over text files?",options:["Direct memory byte image storage with zero character encoding/decoding and zero EOL translation overhead","They open in Microsoft Word","They are smaller in font size","They use commas"],correctAnswer:0,explanation:"Binary files mirror memory bytes directly without conversion overhead.",hint:"Direct byte image without conversion."}],V=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 11: PRACTICE YOUR SKILL - TIMED DIAGNOSTIC QUIZ REVISION\r
======================================================================\r
\r
1. DIAGNOSTIC CHECKLIST BEFORE STARTING THE QUIZ\r
   - Can you write the exact pickle.dump(obj, f) and pickle.load(f) syntax?\r
   - Do you remember to wrap pickle.load(f) in try...except EOFError:?\r
   - Do you know the difference between 'wb' (truncates) and 'ab' (preserves)?\r
   - Can you explain why the Temporary File Pattern is used for updates & deletes?\r
   - Can you write the found = False search template?\r
\r
2. BOARD EXAM SCORING ADVICE\r
   - Underline key requirements: 'append', 'search', 'update', 'delete'.\r
   - Always close files or use 'with open(...) as f:'.\r
   - Handle FileNotFoundError and EOFError defensively!\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`;function X(){const[s,c]=u.useState(0),[l,h]=u.useState({}),[i,f]=u.useState(!1),a=(r,t)=>{i||h(n=>({...n,[r]:t}))},k=()=>{h({}),f(!1),c(0)},b=()=>{let r=0;return d.forEach(t=>{l[t.id]===t.correctAnswer&&r++}),r},p=d[s],y=b(),g=Math.round(y/d.length*100);return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Interactive Diagnostic Assessment"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Practice your Skill here: 25 Authentic CBSE Board Examination Questions"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Test your mastery of Python binary file handling. Evaluate serialization (",e.jsx("code",{children:"pickle.dump"}),"), deserialization (",e.jsx("code",{children:"pickle.load"})," & ",e.jsx("code",{children:"EOFError"}),"), access modes (",e.jsx("code",{children:"'rb'"}),", ",e.jsx("code",{children:"'wb'"}),", ",e.jsx("code",{children:"'ab'"}),", ",e.jsx("code",{children:"'rb+'"}),"), and full CRUD implementation patterns."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-lg",children:[s+1,"/",d.length]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase tracking-wider font-semibold",children:"Question Progress"}),e.jsxs("h4",{className:"text-sm font-bold text-white",children:["Answered ",Object.keys(l).length," of ",d.length," Questions"]})]})]}),i&&e.jsxs("div",{className:"flex items-center gap-4 px-5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl",children:[e.jsx(E,{className:g>=75?"text-emerald-400":"text-amber-400",size:26}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 font-semibold uppercase",children:"Final Board Score"}),e.jsxs("p",{className:"text-base font-extrabold text-white",children:[y," / ",d.length," (",g,"%)"]})]})]}),e.jsx("div",{className:"flex items-center gap-2",children:i?e.jsxs("button",{onClick:k,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[e.jsx(T,{size:14})," Retake Assessment"]}):e.jsx("button",{onClick:()=>f(!0),disabled:Object.keys(l).length===0,className:"px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:"Submit Assessment"})})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-purple-400 tracking-wider uppercase font-mono",children:["Question #",p.id]}),e.jsx("span",{className:"text-xs text-slate-400",children:"CBSE Class 12 CS Blueprint"})]}),e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white leading-relaxed whitespace-pre-line",children:p.question})]}),e.jsx("div",{className:"space-y-3",children:p.options.map((r,t)=>{const n=l[p.id]===t,m=t===p.correctAnswer;let o="bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850";return i?m?o="bg-emerald-950/40 border-emerald-500 text-emerald-300":n&&!m&&(o="bg-red-950/40 border-red-500 text-red-300"):n&&(o="bg-purple-950/40 border-purple-500 text-purple-200 shadow-lg shadow-purple-500/10"),e.jsxs("button",{onClick:()=>a(p.id,t),className:"w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between "+o,children:[e.jsx("span",{className:"text-xs sm:text-sm leading-relaxed",children:r}),i&&m&&e.jsx(B,{size:18,className:"text-emerald-400 shrink-0 ml-3"}),i&&n&&!m&&e.jsx(P,{size:18,className:"text-red-400 shrink-0 ml-3"})]},t)})}),i&&e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 text-xs",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(q,{size:14})," Official CBSE Answer Key & Explanation:"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:p.explanation})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-slate-800/80",children:[e.jsxs("button",{onClick:()=>c(r=>Math.max(0,r-1)),disabled:s===0,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:[e.jsx(I,{size:16})," Previous"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[s+1," of ",d.length]}),e.jsxs("button",{onClick:()=>c(r=>Math.min(d.length-1,r+1)),disabled:s===d.length-1,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:["Next ",e.jsx(R,{size:16})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Question Navigator Palette"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:d.map((r,t)=>{const n=l[r.id]!==void 0,m=t===s;let o="bg-slate-900 text-slate-400 border-slate-800";return i?o=l[r.id]===r.correctAnswer?"bg-emerald-950 text-emerald-400 border-emerald-500":"bg-red-950 text-red-400 border-red-500":m?o="bg-purple-500 text-white font-bold border-purple-400":n&&(o="bg-purple-950/60 text-purple-300 border-purple-700"),e.jsx("button",{onClick:()=>c(t),className:"w-9 h-9 rounded-lg border text-xs font-mono font-semibold flex items-center justify-center transition-all "+o,children:r.id},t)})})]}),e.jsx(v,{content:V,title:"CBSE Class XII CS 083 – Diagnostic Quiz Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Diagnostic Note",downloadFileName:"topic11_quiz_revision.txt"}),e.jsx(N,{note:"Outstanding achievement! You have mastered all 12 topics of Binary File Handling with pickle. If you scored 22+ on this diagnostic quiz, you are 100% prepared for any binary file programming or tracing question CBSE throws at you. Next, we conquer CSV files! — Sukanta Hui"})]})})}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})),w=[{setId:1,title:"Set 1: Binary Modes, Pickle Module & dump() / load() Basics",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which Python standard library module is required to read and write complex Python objects to a binary file?
(a) binary
(b) pickle
(c) serial
(d) struct`,solution:"(b) pickle. The pickle module implements binary protocols for serializing and deserializing a Python object structure.",markingScheme:"1 Mark for (b) pickle."},{qNo:2,marks:1,question:"What is the difference between dump() and load() functions in the pickle module?",solution:"dump(data, file) writes (serializes) a Python object to an open binary file. load(file) reads (deserializes) a Python object from an open binary file.",markingScheme:"1 Mark (0.5 for dump writes/serializes, 0.5 for load reads/deserializes)."},{qNo:3,marks:1,question:`Which exception is raised when load() attempts to read past the end of a binary file?
(a) FileNotFoundError
(b) ValueError
(c) EOFError
(d) StopIteration`,solution:"(c) EOFError. When unpickling reaches the end of file, pickle.load() raises EOFError.",markingScheme:"1 Mark for (c) EOFError."},{qNo:4,marks:1,question:"State whether binary files undergo any automatic line-break conversions like '\\r\\n' to '\\n'.",solution:"No. Binary files store raw bytes with zero character encoding translation or newline conversion.",markingScheme:"1 Mark for No (stores raw bytes without conversion)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Identify errors in the following code and write the corrected version:
import pickle
data = {'rno': 1, 'name': 'Aarav'}
f = open('student.dat', 'w')
pickle.dump(f, data)
f.close()`,solution:`Errors:
1. File mode must be binary ('wb'), not 'w'.
2. The parameter order for pickle.dump is (data, file), not (file, data).
Corrected Code:
f = open('student.dat', 'wb')
pickle.dump(data, f)
f.close()`,markingScheme:"1 Mark for 'wb' mode correction, 1 Mark for pickle.dump(data, f) parameter order."},{qNo:6,marks:2,question:"Why can't binary files be viewed cleanly using a regular text editor like Notepad?",solution:"Binary files contain arbitrary byte streams, headers, and protocol markers that do not map to printable ASCII/Unicode characters, rendering them as unreadable gibberish in text editors.",markingScheme:"1 Mark for non-printable raw byte sequences, 1 Mark for lack of character encoding."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write the standard loop construct using try-except to read all objects from a binary file until EOF.",solution:`import pickle

with open('records.dat', 'rb') as f:
    try:
        while True:
            rec = pickle.load(f)
            print(rec)
    except EOFError:
        pass # End of file reached safely`,markingScheme:"1 Mark for while True loop with pickle.load(f), 1.5 Marks for try-except EOFError handling, 0.5 Mark for 'rb' mode."},{qNo:8,marks:3,question:"Write a function append_student(rec) that appends a dictionary rec to a binary file 'students.dat'.",solution:`import pickle

def append_student(rec):
    with open('students.dat', 'ab') as f:
        pickle.dump(rec, f)`,markingScheme:"1.5 Marks for 'ab' mode, 1.5 Marks for pickle.dump(rec, f)."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'inventory.dat' stores items where each record is a list [item_id, item_name, quantity, price]. Write a complete Python program with two functions:
1. add_items(): Inputs items from user until they choose to stop, dumping each record into 'inventory.dat'.
2. display_low_stock(threshold): Reads all records and displays those whose quantity is strictly less than threshold.`,solution:`import pickle

def add_items():
    with open('inventory.dat', 'ab') as f:
        while True:
            iid = int(input('Enter Item ID: '))
            name = input('Enter Item Name: ')
            qty = int(input('Enter Quantity: '))
            price = float(input('Enter Price: '))
            pickle.dump([iid, name, qty, price], f)
            more = input('Add more items? (y/n): ').lower()
            if more != 'y':
                break

def display_low_stock(threshold):
    print(f'=== ITEMS WITH QUANTITY < {threshold} ===')
    found = False
    with open('inventory.dat', 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2] < threshold:
                    print(f'ID: {rec[0]} | Name: {rec[1]} | Qty: {rec[2]} | Price: {rec[3]}')
                    found = True
        except EOFError:
            pass
    if not found:
        print('No items below threshold.')`,markingScheme:"2.5 Marks for add_items() loop & 'ab' pickle.dump, 2.5 Marks for display_low_stock() EOFError loop & condition check, 1 Mark for clean display formatting."}]}]},{setId:2,title:"Set 2: Record Searching & Filtering in Binary Files",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode should be used to append records to an existing binary file without overwriting previous data?
(a) 'wb'
(b) 'ab'
(c) 'rb+'
(d) 'w+'`,solution:"(b) 'ab'. Append binary mode positions the file pointer at the end of the file.",markingScheme:"1 Mark for (b) 'ab'."},{qNo:2,marks:1,question:"What is unpickling in Python?",solution:"Unpickling is the inverse process of pickling, where a byte stream from a binary file is converted back into an active Python object hierarchy in memory.",markingScheme:"1 Mark for converting byte stream back to Python object hierarchy."},{qNo:3,marks:1,question:"True or False: A binary file can store heterogeneous Python data types like dictionaries, lists, and tuples in the same file.",solution:"True. Each pickle.dump() serializes whatever Python object is passed.",markingScheme:"1 Mark for True."},{qNo:4,marks:1,question:"What happens if you open an existing binary file in 'wb' mode?",solution:"The existing file is truncated to 0 bytes and all previous data is deleted.",markingScheme:"1 Mark for truncation to 0 bytes / deletion of old data."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output of the code below:
import pickle
with open('test.dat', 'wb') as f:
    pickle.dump([10, 20], f)
    pickle.dump([30, 40], f)
with open('test.dat', 'rb') as f:
    r1 = pickle.load(f)
    print(r1[0] + r1[1])`,solution:`The first pickle.load(f) reads the first list [10, 20].
r1[0] + r1[1] = 10 + 20 = 30.
Output:
30`,markingScheme:"1 Mark for identifying first list [10, 20], 1 Mark for sum 30."},{qNo:6,marks:2,question:"Why is a while True loop inside a try-except EOFError block necessary when reading multiple records using pickle.load()?",solution:"pickle.load() unpickles exactly one object per call. Since binary files do not have a built-in count of objects, looping until EOFError is the standard and robust way to consume all pickled objects.",markingScheme:"1 Mark for one object per call, 1 Mark for EOFError signal."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function search_employee(emp_id) in Python to search for an employee in 'emp.dat' where records are dictionaries {'eid': int, 'name': str, 'salary': float}. Display details if found, else print 'Employee not found'.",solution:`import pickle

def search_employee(emp_id):
    found = False
    with open('emp.dat', 'rb') as f:
        try:
            while True:
                emp = pickle.load(f)
                if emp['eid'] == emp_id:
                    print(f"Found: Name: {emp['name']}, Salary: {emp['salary']}")
                    found = True
                    break
        except EOFError:
            pass
    if not found:
        print('Employee not found')`,markingScheme:"1 Mark for file opening and try-except EOFError, 1.5 Marks for matching emp['eid'], 0.5 Mark for not found message."},{qNo:8,marks:3,question:"Write a function count_books(author_name) to count how many books by the specified author exist in 'books.dat' where each record is a dictionary {'bno': int, 'title': str, 'author': str, 'price': float}.",solution:`import pickle

def count_books(author_name):
    count = 0
    with open('books.dat', 'rb') as f:
        try:
            while True:
                b = pickle.load(f)
                if b['author'].lower() == author_name.lower():
                    count += 1
        except EOFError:
            pass
    return count`,markingScheme:"1 Mark for reading loop, 1.5 Marks for case-insensitive author match, 0.5 Mark for returning count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'student.dat' contains records of students with structure [RollNo, Name, Marks]. Write a Python program with functions:
1. insert_student(roll, name, marks): Appends the record.
2. scholarship_students(): Displays all students who have scored 90 marks or above, along with the total count of such students.`,solution:`import pickle

def insert_student(roll, name, marks):
    with open('student.dat', 'ab') as f:
        pickle.dump([roll, name, marks], f)

def scholarship_students():
    count = 0
    print('=== SCHOLARSHIP ELIGIBLE CANDIDATES (>= 90 MARKS) ===')
    with open('student.dat', 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2] >= 90:
                    print(f'Roll: {rec[0]} | Name: {rec[1]} | Marks: {rec[2]}')
                    count += 1
        except EOFError:
            pass
    print(f'Total Scholarship Students: {count}')`,markingScheme:"2 Marks for insert_student() in 'ab' mode, 2.5 Marks for scholarship_students() search logic and >= 90 condition, 1.5 Marks for count display."}]}]},{setId:3,title:"Set 3: Record Updating Using In-Place Seeking or Temporary Files",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode allows both reading and updating a binary file?
(a) 'rb+'
(b) 'r+'
(c) 'ab'
(d) 'wb'`,solution:"(a) 'rb+'. 'rb+' opens the binary file for both reading and writing without truncation.",markingScheme:"1 Mark for (a) 'rb+'."},{qNo:2,marks:1,question:"Why is updating records in a binary file using 'rb+' challenging if the updated object changes in size?",solution:"Pickled byte streams have variable lengths. If a modified record's byte size differs from the original, dumping it in-place can overwrite or misalign subsequent records.",markingScheme:"1 Mark for explanation of variable byte length and byte collision."},{qNo:3,marks:1,question:`Which standard module is used to rename and delete files on the operating system?
(a) sys
(b) os
(c) io
(d) shutil`,solution:"(b) os. Functions os.remove() and os.rename() handle file removal and renaming.",markingScheme:"1 Mark for (b) os."},{qNo:4,marks:1,question:"What does f.tell() return when called on a binary file object?",solution:"The exact current byte offset of the file pointer from the beginning of the file.",markingScheme:"1 Mark for exact byte offset."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Explain the two-file (temp file) strategy used to update or delete records in binary files.",solution:`1. Open original file in 'rb' mode and a 'temp.dat' file in 'wb' mode.
2. Read records sequentially; write updated or retained records into 'temp.dat'.
3. Close both files, remove the original file (os.remove), and rename 'temp.dat' to the original file name (os.rename).`,markingScheme:"1 Mark for copying to temp with modification/filter, 1 Mark for os.remove and os.rename."},{qNo:6,marks:2,question:"Write code to delete 'student.dat' from the disk safely using the os module.",solution:`import os
if os.path.exists('student.dat'):
    os.remove('student.dat')`,markingScheme:"1 Mark for os.path.exists check, 1 Mark for os.remove."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function update_marks_in_memory(filename, roll, new_marks) that loads all records into a Python list, updates the target student's marks, and rewrites the file in 'wb' mode.",solution:`import pickle

def update_marks_in_memory(filename, roll, new_marks):
    records = []
    found = False
    with open(filename, 'rb') as f:
        try:
            while True:
                records.append(pickle.load(f))
        except EOFError:
            pass
    for r in records:
        if r[0] == roll:
            r[2] = new_marks
            found = True
            break
    with open(filename, 'wb') as f:
        for r in records:
            pickle.dump(r, f)
    return found`,markingScheme:"1 Mark for loading all records, 1 Mark for list modification, 1 Mark for rewriting with 'wb' mode."},{qNo:8,marks:3,question:"Write a function delete_item(item_id) that deletes a record from 'items.dat' using a temporary file.",solution:`import pickle, os

def delete_item(item_id):
    found = False
    with open('items.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                rec = pickle.load(fin)
                if rec[0] != item_id:
                    pickle.dump(rec, fout)
                else:
                    found = True
        except EOFError:
            pass
    os.remove('items.dat')
    os.rename('temp.dat', 'items.dat')
    return found`,markingScheme:"1 Mark for reading fin and writing fout, 1 Mark for skipping target rec[0] == item_id, 1 Mark for os.remove and os.rename."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'salary.dat' stores employee records: {'eid': int, 'name': str, 'dept': str, 'salary': float}. Write a complete Python function hike_department_salary(dept_name, percentage) that:
1. Increases the salary of all employees in dept_name by the given percentage.
2. Uses a temporary file approach.
3. Prints the old and new salaries of all affected employees.
4. Displays the total number of employees whose salaries were updated.`,solution:`import pickle, os

def hike_department_salary(dept_name, percentage):
    updated_count = 0
    with open('salary.dat', 'rb') as fin, open('temp_sal.dat', 'wb') as fout:
        try:
            while True:
                emp = pickle.load(fin)
                if emp['dept'].lower() == dept_name.lower():
                    old_sal = emp['salary']
                    emp['salary'] += emp['salary'] * (percentage / 100)
                    print(f"Emp {emp['name']} (ID {emp['eid']}): {old_sal} -> {emp['salary']}")
                    updated_count += 1
                pickle.dump(emp, fout)
        except EOFError:
            pass
            
    os.remove('salary.dat')
    os.rename('temp_sal.dat', 'salary.dat')
    print(f'Total employees updated in {dept_name}: {updated_count}')`,markingScheme:"2 Marks for temp file setup and loop, 2 Marks for department matching and percentage calculation, 2 Marks for os.remove/rename and reporting."}]}]},{setId:4,title:"Set 4: Multiple Record Pickling, Protocols & Nested Structures",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the return value of pickle.dump()?
(a) True
(b) None
(c) Number of bytes written
(d) The object itself`,solution:"(b) None. pickle.dump() writes data directly to the stream and returns None.",markingScheme:"1 Mark for (b) None."},{qNo:2,marks:1,question:"Can an entire list of dictionaries be dumped in a single pickle.dump() call?",solution:"Yes. Python can pickle any composite structure including a list of dictionaries in one single call.",markingScheme:"1 Mark for Yes with explanation."},{qNo:3,marks:1,question:"What is the advantage of pickling an entire list of records at once versus record by record?",solution:"Dumping the entire list requires only a single I/O operation and unpickles in one load() call without needing an EOFError loop.",markingScheme:"1 Mark for single I/O operation / no EOF loop needed."},{qNo:4,marks:1,question:"What is pickle.HIGHEST_PROTOCOL?",solution:"An integer constant specifying the highest binary serialization protocol version available in the installed Python interpreter.",markingScheme:"1 Mark for highest available protocol constant."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
import pickle
data = [[1, 'A'], [2, 'B']]
with open('pairs.dat', 'wb') as f:
    pickle.dump(data, f)
with open('pairs.dat', 'rb') as f:
    res = pickle.load(f)
    print(len(res), res[1][1])`,solution:`res is the list [[1, 'A'], [2, 'B']].
len(res) is 2.
res[1][1] is 'B'.
Output:
2 B`,markingScheme:"1 Mark for 2, 1 Mark for B."},{qNo:6,marks:2,question:"What error occurs if you call pickle.load(f) on a file opened in 'r' (text) mode?",solution:"TypeError: file must have 'read' and 'readline' attributes or UnpicklingError/TypeError: 'str' does not have expected buffer interface.",markingScheme:"1 Mark for TypeError / UnpicklingError, 1 Mark for explaining text mode mismatch."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function save_bulk_students(filename, student_list) that serializes a whole list of student dictionaries into a binary file.",solution:`import pickle

def save_bulk_students(filename, student_list):
    with open(filename, 'wb') as f:
        pickle.dump(student_list, f)`,markingScheme:"1 Mark for 'wb' mode, 1.5 Marks for pickle.dump(student_list, f), 0.5 Mark for function signature."},{qNo:8,marks:3,question:"Write a function read_bulk_students(filename) that reads the bulk student list from filename and returns only students scoring above 75.",solution:`import pickle

def read_bulk_students(filename):
    with open(filename, 'rb') as f:
        all_students = pickle.load(f)
    return [s for s in all_students if s['marks'] > 75]`,markingScheme:"1.5 Marks for loading the single list object, 1.5 Marks for list comprehension filtering > 75."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'flights.dat' stores flights where each record is a dictionary {'fno': str, 'source': str, 'destination': str, 'fare': float, 'seats': int}. Write functions:
1. add_flight(fno, src, dest, fare, seats)
2. search_flights(src, dest): Displays all flights between src and dest with fare <= 5000 and seats > 0.
3. book_seat(fno): Decrements available seats for flight fno by 1 and updates the file.`,solution:`import pickle, os

def add_flight(fno, src, dest, fare, seats):
    with open('flights.dat', 'ab') as f:
        pickle.dump({'fno': fno, 'source': src, 'destination': dest, 'fare': fare, 'seats': seats}, f)

def search_flights(src, dest):
    with open('flights.dat', 'rb') as f:
        try:
            while True:
                fl = pickle.load(f)
                if fl['source'].lower() == src.lower() and fl['destination'].lower() == dest.lower() and fl['fare'] <= 5000 and fl['seats'] > 0:
                    print(f"Flight {fl['fno']} | Fare: {fl['fare']} | Seats: {fl['seats']}")
        except EOFError:
            pass

def book_seat(fno):
    booked = False
    with open('flights.dat', 'rb') as fin, open('temp_f.dat', 'wb') as fout:
        try:
            while True:
                fl = pickle.load(fin)
                if fl['fno'].upper() == fno.upper() and fl['seats'] > 0:
                    fl['seats'] -= 1
                    booked = True
                pickle.dump(fl, fout)
        except EOFError:
            pass
    os.remove('flights.dat')
    os.rename('temp_f.dat', 'flights.dat')
    return booked`,markingScheme:"1.5 Marks for add_flight, 2 Marks for search_flights criteria, 2.5 Marks for book_seat decrement & temp file rewrite."}]}]},{setId:5,title:"Set 5: In-Place Binary Pointer Navigation with seek() & tell()",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Unlike text files, does binary mode ('rb') allow arbitrary relative seeks like f.seek(-10, 1) and f.seek(-20, 2)?",solution:"Yes. In binary mode, relative seeking from the current position (1) and end of file (2) with positive or negative offsets is fully supported.",markingScheme:"1 Mark for Yes (binary mode supports arbitrary byte seeks)."},{qNo:2,marks:1,question:"What does f.seek(0, 2) do in a binary file?",solution:"Moves the file pointer directly to the end of the file.",markingScheme:"1 Mark for moves pointer to EOF."},{qNo:3,marks:1,question:"What will f.tell() return after f.seek(0, 2) on a binary file containing 256 bytes?",solution:"256 (the total size of the file in bytes).",markingScheme:"1 Mark for 256."},{qNo:4,marks:1,question:"State the purpose of pickle.loads() versus pickle.load().",solution:"pickle.load() reads from an open file-like stream, whereas pickle.loads() reads from a bytes object in memory.",markingScheme:"1 Mark for file stream vs bytes object."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write Python code to determine the size in bytes of a binary file 'data.dat' using seek() and tell().",solution:`with open('data.dat', 'rb') as f:
    f.seek(0, 2)
    size = f.tell()
print('Size:', size, 'bytes')`,markingScheme:"1 Mark for seek(0, 2), 1 Mark for tell()."},{qNo:6,marks:2,question:"Why must you record f.tell() BEFORE calling pickle.load() if you intend to update that specific record in-place using 'rb+' mode?",solution:"Calling pickle.load(f) advances the file pointer past the record. Recording f.tell() beforehand captures the starting byte offset, so you can f.seek() back to overwrite it.",markingScheme:"1 Mark for load advances pointer, 1 Mark for recording starting offset to seek back."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function update_marks_inplace(roll_target, new_marks) that opens 'students.dat' in 'rb+' mode, records pos = f.tell() before each load(), and seeks back to overwrite when matched.",solution:`import pickle

def update_marks_inplace(roll_target, new_marks):
    with open('students.dat', 'rb+') as f:
        try:
            while True:
                pos = f.tell()
                rec = pickle.load(f)
                if rec[0] == roll_target:
                    rec[2] = new_marks
                    f.seek(pos)
                    pickle.dump(rec, f)
                    break
        except EOFError:
            pass`,markingScheme:"1 Mark for 'rb+' mode & pos = f.tell(), 1 Mark for f.seek(pos), 1 Mark for pickle.dump overwrite."},{qNo:8,marks:3,question:"Write a function count_total_records(filename) that returns the total count of pickled objects in a binary file.",solution:`import pickle

def count_total_records(filename):
    count = 0
    with open(filename, 'rb') as f:
        try:
            while True:
                pickle.load(f)
                count += 1
        except EOFError:
            pass
    return count`,markingScheme:"1 Mark for loop structure, 1.5 Marks for EOFError termination, 0.5 Mark for returning count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program for a banking system storing accounts in 'accounts.dat' with structure [acc_no, holder_name, balance]. Implement:
1. create_account(acc_no, name, init_balance)
2. deposit(acc_no, amount): Adds amount to balance using in-place seek or temp file and prints updated balance.
3. withdraw(acc_no, amount): Deducts amount if sufficient balance exists, else prints 'Insufficient funds'.`,solution:`import pickle, os

def create_account(acc_no, name, init_balance):
    with open('accounts.dat', 'ab') as f:
        pickle.dump([acc_no, name, init_balance], f)

def transact(acc_no, amount, is_deposit):
    success = False
    with open('accounts.dat', 'rb') as fin, open('temp_acc.dat', 'wb') as fout:
        try:
            while True:
                acc = pickle.load(fin)
                if acc[0] == acc_no:
                    if is_deposit:
                        acc[2] += amount
                        print(f'Deposited {amount}. New Balance: {acc[2]}')
                        success = True
                    else:
                        if acc[2] >= amount:
                            acc[2] -= amount
                            print(f'Withdrawn {amount}. New Balance: {acc[2]}')
                            success = True
                        else:
                            print('Insufficient funds!')
                pickle.dump(acc, fout)
        except EOFError:
            pass
    os.remove('accounts.dat')
    os.rename('temp_acc.dat', 'accounts.dat')
    return success`,markingScheme:"2 Marks for create_account, 2 Marks for deposit logic, 2 Marks for withdrawal check & file rewrite."}]}]},{setId:6,title:"Set 6: Exception Handling & Data Integrity in Binary Records",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which error occurs if a non-pickled file is attempted to be read with pickle.load()?
(a) pickle.UnpicklingError
(b) SyntaxError
(c) NameError
(d) KeyError`,solution:"(a) pickle.UnpicklingError (or EOFError/ValueError depending on header bytes).",markingScheme:"1 Mark for (a) UnpicklingError."},{qNo:2,marks:1,question:"State whether pickle module can safely serialize custom class instances in Python.",solution:"Yes. Python's pickle module can serialize and deserialize custom user-defined class instances.",markingScheme:"1 Mark for Yes."},{qNo:3,marks:1,question:"What is the purpose of the 'wb+' file mode?",solution:"Creates an empty binary file (truncating existing data) and opens it for both reading and writing.",markingScheme:"1 Mark for truncate to 0 bytes and open for read/write."},{qNo:4,marks:1,question:"Why should you avoid unpickling data from untrusted sources?",solution:"Pickle is not secure against erroneous or maliciously constructed data. Unpickling can execute arbitrary code during deserialization.",markingScheme:"1 Mark for security risk / arbitrary code execution."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to verify if a binary file 'records.dat' exists before attempting to read it.",solution:`import os
if os.path.exists('records.dat'):
    # Proceed with reading
    pass
else:
    print('File does not exist')`,markingScheme:"1 Mark for os.path.exists, 1 Mark for conditional handling."},{qNo:6,marks:2,question:"Explain the difference between dump() and dumps().",solution:"dump(obj, file) writes the serialized object to an open file stream. dumps(obj) serializes the object to a bytes string in memory.",markingScheme:"1 Mark for dump writes to file, 1 Mark for dumps returns bytes."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function safe_load_all(filename) that safely loads all records from filename and catches FileNotFoundError, UnpicklingError, and EOFError.",solution:`import pickle

def safe_load_all(filename):
    records = []
    try:
        with open(filename, 'rb') as f:
            while True:
                try:
                    records.append(pickle.load(f))
                except EOFError:
                    break
    except FileNotFoundError:
        print(f'Error: {filename} not found.')
    except pickle.UnpicklingError:
        print('Corrupt data detected.')
    return records`,markingScheme:"1 Mark for inner EOFError break, 1 Mark for outer FileNotFoundError, 1 Mark for UnpicklingError."},{qNo:8,marks:3,question:"Write a function copy_binary_records(src, dest) that reads all records from src and writes them to dest using pickle.",solution:`import pickle

def copy_binary_records(src, dest):
    with open(src, 'rb') as fin, open(dest, 'wb') as fout:
        try:
            while True:
                rec = pickle.load(fin)
                pickle.dump(rec, fout)
        except EOFError:
            pass`,markingScheme:"1 Mark for file opens, 1.5 Marks for load-dump loop, 0.5 Mark for EOFError handling."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to manage hospital patient records in 'patients.dat' with structure [pid, name, disease, admitted_days]. Functions:
1. admit_patient(pid, name, disease, days)
2. discharge_patient(pid): Removes the patient record from the file using a temporary file and prints a discharge bill (Rs. 1500 per day).
3. count_patients_by_disease(disease_name): Returns count of patients admitted for that disease.`,solution:`import pickle, os

def admit_patient(pid, name, disease, days):
    with open('patients.dat', 'ab') as f:
        pickle.dump([pid, name, disease, days], f)

def discharge_patient(pid):
    discharged = False
    with open('patients.dat', 'rb') as fin, open('temp_pat.dat', 'wb') as fout:
        try:
            while True:
                p = pickle.load(fin)
                if p[0] == pid:
                    bill = p[3] * 1500
                    print(f'Discharging {p[1]}. Admitted: {p[3]} days. Total Bill: Rs. {bill}')
                    discharged = True
                else:
                    pickle.dump(p, fout)
        except EOFError:
            pass
    os.remove('patients.dat')
    os.rename('temp_pat.dat', 'patients.dat')
    return discharged

def count_patients_by_disease(disease_name):
    count = 0
    with open('patients.dat', 'rb') as f:
        try:
            while True:
                p = pickle.load(f)
                if p[2].lower() == disease_name.lower():
                    count += 1
        except EOFError:
            pass
    return count`,markingScheme:"1.5 Marks for admit_patient, 2.5 Marks for discharge bill calculation & temp file deletion, 2 Marks for count_patients_by_disease."}]}]},{setId:7,title:"Set 7: Record Sorting, Aggregations & Statistical Analysis",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Can binary files directly store tuples containing numbers, strings, and lists?
(a) Yes
(b) No
(c) Only if length is 2
(d) Only numbers`,solution:"(a) Yes. Python's pickle module can serialize nested arbitrary tuples.",markingScheme:"1 Mark for (a) Yes."},{qNo:2,marks:1,question:"What is the result of len(f.read()) if f is opened in 'rb' mode?",solution:"Returns the total number of bytes in the file.",markingScheme:"1 Mark for total number of bytes."},{qNo:3,marks:1,question:"True or False: pickle.load() can read multiple objects in a single call.",solution:"False. Each pickle.load() call reads exactly one serialized object.",markingScheme:"1 Mark for False."},{qNo:4,marks:1,question:"What does os.rename(old, new) do if 'new' already exists on Windows?",solution:"On Windows, it raises a FileExistsError if the target file already exists.",markingScheme:"1 Mark for FileExistsError."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to sort records stored in 'scores.dat' in descending order of score.",solution:`import pickle
recs = []
with open('scores.dat', 'rb') as f:
    try:
        while True: recs.append(pickle.load(f))
    except EOFError: pass
recs.sort(key=lambda x: x['score'], reverse=True)
print(recs)`,markingScheme:"1 Mark for reading into list, 1 Mark for sorting with key lambda and reverse=True."},{qNo:6,marks:2,question:"State how to find the average marks of all students in 'student.dat' [roll, name, marks].",solution:`import pickle
total = count = 0
with open('student.dat', 'rb') as f:
    try:
        while True:
            rec = pickle.load(f)
            total += rec[2]
            count += 1
    except EOFError: pass
avg = total / count if count else 0
print('Average:', avg)`,markingScheme:"1 Mark for accumulating total and count, 1 Mark for division avg."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function find_topper(filename) that returns the name and marks of the student with the highest marks from a binary file.",solution:`import pickle

def find_topper(filename):
    topper_name = ''
    max_marks = -1
    with open(filename, 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2] > max_marks:
                    max_marks = rec[2]
                    topper_name = rec[1]
        except EOFError:
            pass
    return topper_name, max_marks`,markingScheme:"1 Mark for file loop, 1.5 Marks for max_marks tracking, 0.5 Mark for returning tuple."},{qNo:8,marks:3,question:"Write a function count_gender_ratio(filename) that displays the count of Male ('M') and Female ('F') employees in 'staff.dat' [id, name, gender, sal].",solution:`import pickle

def count_gender_ratio(filename):
    m_count = f_count = 0
    with open(filename, 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2].upper() == 'M': m_count += 1
                elif rec[2].upper() == 'F': f_count += 1
        except EOFError:
            pass
    print(f'Male: {m_count}, Female: {f_count}')`,markingScheme:"1 Mark for reading loop, 1.5 Marks for conditional counting, 0.5 Mark for output."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with functions:
1. create_catalog(): Dumps 5 product records [pid, title, category, price] into 'catalog.dat'.
2. filter_by_category(cat_name): Displays all products in that category.
3. price_summary(): Displays maximum price, minimum price, and average price across all products.`,solution:`import pickle

def create_catalog():
    products = [
        [101, 'Mouse', 'Electronics', 450.0],
        [102, 'Keyboard', 'Electronics', 1200.0],
        [103, 'Notebook', 'Stationery', 80.0],
        [104, 'Pen Drive', 'Electronics', 650.0],
        [105, 'Marker', 'Stationery', 40.0]
    ]
    with open('catalog.dat', 'wb') as f:
        for p in products:
            pickle.dump(p, f)

def filter_by_category(cat_name):
    with open('catalog.dat', 'rb') as f:
        try:
            while True:
                p = pickle.load(f)
                if p[2].lower() == cat_name.lower():
                    print(f'{p[0]}: {p[1]} (Rs. {p[3]})')
        except EOFError:
            pass

def price_summary():
    prices = []
    with open('catalog.dat', 'rb') as f:
        try:
            while True:
                p = pickle.load(f)
                prices.append(p[3])
        except EOFError:
            pass
    if prices:
        print(f'Max: {max(prices)}, Min: {min(prices)}, Avg: {sum(prices)/len(prices):.2f}')`,markingScheme:"2 Marks for create_catalog, 2 Marks for filter_by_category, 2 Marks for price_summary statistics."}]}]},{setId:8,title:"Set 8: Complex Record Updates & Conditional Batch Modifications",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which function from the os module is used to delete an existing file?
(a) os.delete()
(b) os.remove()
(c) os.unlink_all()
(d) os.erase()`,solution:"(b) os.remove() (or os.unlink()).",markingScheme:"1 Mark for (b) os.remove()."},{qNo:2,marks:1,question:"What is the purpose of os.rename('temp.dat', 'main.dat')?",solution:"Renames the file 'temp.dat' to 'main.dat', completing the temporary file replacement cycle.",markingScheme:"1 Mark for replacing temporary file with target filename."},{qNo:3,marks:1,question:"Can pickle store user-defined functions or lambda expressions directly?",solution:"Standard pickle serializes function names and module references, but cannot pickle dynamic anonymous functions (lambdas) without third-party extensions.",markingScheme:"1 Mark for limitation on lambdas / serializes references only."},{qNo:4,marks:1,question:"State the default protocol in Python 3.12 pickle module.",solution:"Protocol 4 (default since Python 3.8; Protocol 5 added in Python 3.8 as option).",markingScheme:"1 Mark for Protocol 4."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
import pickle
with open('nums.dat', 'wb') as f:
    for x in range(3):
        pickle.dump(x * 10, f)
with open('nums.dat', 'rb') as f:
    total = 0
    try:
        while True: total += pickle.load(f)
    except EOFError: pass
    print('Total:', total)`,solution:`Objects dumped: 0, 10, 20.
Sum: 0 + 10 + 20 = 30.
Output:
Total: 30`,markingScheme:"1 Mark for identifying 0, 10, 20, 1 Mark for Total: 30."},{qNo:6,marks:2,question:"Why should we avoid calling os.remove('data.dat') before closing the open file handle on Windows?",solution:"On Windows, an open file descriptor creates an active lock. Calling os.remove() on an open file raises PermissionError / WindowsError.",markingScheme:"1 Mark for active file locking, 1 Mark for PermissionError on Windows."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function give_grace_marks(filename, grace=5) that adds 5 marks to all students having marks between 28 and 32 in 'students.dat' [roll, name, marks] using a temp file.",solution:`import pickle, os

def give_grace_marks(filename, grace=5):
    with open(filename, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                s = pickle.load(fin)
                if 28 <= s[2] <= 32:
                    s[2] = min(33, s[2] + grace)
                pickle.dump(s, fout)
        except EOFError:
            pass
    os.remove(filename)
    os.rename('temp.dat', filename)`,markingScheme:"1 Mark for temp file setup, 1.5 Marks for conditional mark increment, 0.5 Mark for file rename."},{qNo:8,marks:3,question:"Write a function delete_inactive_users(filename) that deletes users with status == 'inactive' from 'users.dat' {'uid': int, 'username': str, 'status': str}.",solution:`import pickle, os

def delete_inactive_users(filename):
    with open(filename, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                u = pickle.load(fin)
                if u['status'].lower() != 'inactive':
                    pickle.dump(u, fout)
        except EOFError:
            pass
    os.remove(filename)
    os.rename('temp.dat', filename)`,markingScheme:"1.5 Marks for skipping inactive users, 1.5 Marks for os.remove and os.rename."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'vehicles.dat' stores vehicle details [reg_no, model, year, price]. Write a complete Python program with functions:
1. add_vehicle(reg_no, model, year, price)
2. search_by_model(model_name): Displays all vehicles of that model.
3. apply_depreciation(dep_percent): Reduces the price of all vehicles older than 5 years (current year = 2026) by dep_percent and updates the binary file.`,solution:`import pickle, os

def add_vehicle(reg_no, model, year, price):
    with open('vehicles.dat', 'ab') as f:
        pickle.dump([reg_no, model, year, price], f)

def search_by_model(model_name):
    with open('vehicles.dat', 'rb') as f:
        try:
            while True:
                v = pickle.load(f)
                if v[1].lower() == model_name.lower():
                    print(f'Reg: {v[0]} | Year: {v[2]} | Price: {v[3]}')
        except EOFError:
            pass

def apply_depreciation(dep_percent):
    with open('vehicles.dat', 'rb') as fin, open('temp_v.dat', 'wb') as fout:
        try:
            while True:
                v = pickle.load(fin)
                if (2026 - v[2]) > 5:
                    v[3] -= v[3] * (dep_percent / 100)
                pickle.dump(v, fout)
        except EOFError:
            pass
    os.remove('vehicles.dat')
    os.rename('temp_v.dat', 'vehicles.dat')`,markingScheme:"1.5 Marks for add_vehicle, 1.5 Marks for search_by_model, 3 Marks for depreciation condition (2026 - year > 5) & temp file rewrite."}]}]},{setId:9,title:"Set 9: Binary File Merging, Splitting & Data Verification",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`How do you open a binary file to read raw bytes directly without unpickling?
(a) open(filename, 'rb') and call f.read()
(b) open(filename, 'r')
(c) pickle.read_bytes()
(d) open(filename, 'b')`,solution:"(a) open(filename, 'rb') and call f.read().",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:`What is the return type of f.read(5) on an 'rb' file stream?
(a) str
(b) bytes
(c) bytearray
(d) list`,solution:"(b) bytes. Reading from binary mode returns a bytes object.",markingScheme:"1 Mark for (b) bytes."},{qNo:3,marks:1,question:"State whether seek(0, 0) resets the file pointer to the first byte in binary mode.",solution:"Yes. seek(0, 0) moves the pointer to byte offset 0 from the start.",markingScheme:"1 Mark for Yes."},{qNo:4,marks:1,question:"What built-in function converts an integer to its binary byte representation?",solution:"int.to_bytes() or bytes([integer]).",markingScheme:"1 Mark for to_bytes() or bytes()."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to merge two binary files 'part1.dat' and 'part2.dat' into 'complete.dat' by copying raw bytes.",solution:`with open('complete.dat', 'wb') as fout:
    for fname in ['part1.dat', 'part2.dat']:
        with open(fname, 'rb') as fin:
            fout.write(fin.read())`,markingScheme:"1 Mark for opening destination in 'wb', 1 Mark for sequential raw byte reads and writes."},{qNo:6,marks:2,question:"Explain the difference between pickling a dictionary versus pickling a list of dictionaries.",solution:"Pickling individual dictionaries writes multiple independent pickled objects requiring a loop with EOFError to load. Pickling a list of dictionaries serializes the entire collection as a single object requiring only one load() call.",markingScheme:"1 Mark for multiple objects vs single collection object, 1 Mark for loading mechanism."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function split_records(source_file, pass_file, fail_file) that reads student records [roll, name, marks] and writes records with marks >= 33 to pass_file and < 33 to fail_file.",solution:`import pickle

def split_records(source_file, pass_file, fail_file):
    with open(source_file, 'rb') as fsrc, \\
         open(pass_file, 'wb') as fpass, \\
         open(fail_file, 'wb') as ffail:
        try:
            while True:
                s = pickle.load(fsrc)
                if s[2] >= 33:
                    pickle.dump(s, fpass)
                else:
                    pickle.dump(s, ffail)
        except EOFError:
            pass`,markingScheme:"1 Mark for opening three binary files, 1.5 Marks for conditional dump, 0.5 Mark for EOFError handling."},{qNo:8,marks:3,question:"Write a function verify_binary_file(filename) that counts how many valid pickled objects can be successfully loaded and reports if corruption occurs.",solution:`import pickle

def verify_binary_file(filename):
    count = 0
    try:
        with open(filename, 'rb') as f:
            try:
                while True:
                    pickle.load(f)
                    count += 1
            except EOFError:
                print(f'File intact. Total records: {count}')
    except Exception as e:
        print(f'Corruption or error: {e}')`,markingScheme:"1 Mark for reading loop, 1 Mark for reporting record count, 1 Mark for exception handling."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to manage a library system with 'library.dat' storing [acc_no, title, author, is_issued].
1. add_book(acc_no, title, author)
2. issue_book(acc_no): Sets is_issued to True if currently False, else prints 'Already issued'. Updates the file.
3. return_book(acc_no): Sets is_issued to False. Updates the file.
4. display_available_books(): Displays all books where is_issued is False.`,solution:`import pickle, os

def add_book(acc_no, title, author):
    with open('library.dat', 'ab') as f:
        pickle.dump([acc_no, title, author, False], f)

def update_status(acc_no, new_status):
    updated = False
    with open('library.dat', 'rb') as fin, open('temp_lib.dat', 'wb') as fout:
        try:
            while True:
                b = pickle.load(fin)
                if b[0] == acc_no:
                    if b[3] == new_status:
                        print('Status already matches.')
                    else:
                        b[3] = new_status
                        updated = True
                pickle.dump(b, fout)
        except EOFError:
            pass
    os.remove('library.dat')
    os.rename('temp_lib.dat', 'library.dat')
    return updated

def display_available_books():
    with open('library.dat', 'rb') as f:
        try:
            while True:
                b = pickle.load(f)
                if not b[3]:
                    print(f'Acc No: {b[0]} | Title: {b[1]} | Author: {b[2]}')
        except EOFError:
            pass`,markingScheme:"1.5 Marks for add_book, 2.5 Marks for update_status logic & temp rewrite, 2 Marks for display_available_books."}]}]},{setId:10,title:"Set 10: Complete Binary CRUD & Examination Mastery",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which of the following is true regarding pickle.dump(obj, f)?
(a) obj is converted to ASCII string
(b) obj is serialized to binary format
(c) f must be opened in text mode
(d) returns the pickled string`,solution:"(b) obj is serialized to binary format.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What is the purpose of passing whence=2 to seek() in binary mode?",solution:"It sets the reference position to the end of the file.",markingScheme:"1 Mark for reference point end of file."},{qNo:3,marks:1,question:"Why should you never write pickle.load(f) outside a try-except block when reading an unknown number of records?",solution:"Because pickle.load(f) will raise an unhandled EOFError crash when the end of file is reached.",markingScheme:"1 Mark for unhandled EOFError crash."},{qNo:4,marks:1,question:"What is returned by pickle.load(f) if f contains no bytes (0 byte file)?",solution:"It immediately raises EOFError.",markingScheme:"1 Mark for raises EOFError."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the output:
import pickle
with open('vals.dat', 'wb') as f:
    pickle.dump({'x': 100}, f)
with open('vals.dat', 'rb') as f:
    d = pickle.load(f)
    print(d.get('x', 0) * 2)`,solution:`d is {'x': 100}.
d.get('x', 0) returns 100.
100 * 2 = 200.
Output:
200`,markingScheme:"1 Mark for retrieving 100, 1 Mark for 200."},{qNo:6,marks:2,question:"State two differences between text files and binary files in Python.",solution:`1. Text files store human-readable characters with newline translation; binary files store raw unencoded bytes.
2. Text files are accessed via read()/write(); binary objects are serialized via pickle.dump()/pickle.load().`,markingScheme:"1 Mark for encoding/representation difference, 1 Mark for access method difference."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function delete_by_roll(roll_no) to delete a student record from 'student.dat' [roll, name, marks] using a temporary file.",solution:`import pickle, os

def delete_by_roll(roll_no):
    found = False
    with open('student.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                s = pickle.load(fin)
                if s[0] != roll_no:
                    pickle.dump(s, fout)
                else:
                    found = True
        except EOFError:
            pass
    os.remove('student.dat')
    os.rename('temp.dat', 'student.dat')
    return found`,markingScheme:"1 Mark for temp file loop, 1 Mark for skipping matched roll_no, 1 Mark for file cleanup."},{qNo:8,marks:3,question:"Write a function display_all_records(filename) that reads and displays all records formatted in a table.",solution:`import pickle

def display_all_records(filename):
    print(f"{'Roll':<8}{'Name':<20}{'Marks':<8}")
    print('-' * 36)
    with open(filename, 'rb') as f:
        try:
            while True:
                r = pickle.load(f)
                print(f"{r[0]:<8}{r[1]:<20}{r[2]:<8}")
        except EOFError:
            pass`,markingScheme:"1 Mark for header formatting, 1.5 Marks for formatted print in loop, 0.5 Mark for EOFError handling."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a comprehensive Python program for a student management system implementing full CRUD on 'students.dat' [roll, name, marks]:
1. add_record(roll, name, marks)
2. read_all()
3. search_record(roll)
4. update_record(roll, new_marks)
5. delete_record(roll)`,solution:`import pickle, os

FNAME = 'students.dat'

def add_record(roll, name, marks):
    with open(FNAME, 'ab') as f:
        pickle.dump([roll, name, marks], f)

def read_all():
    with open(FNAME, 'rb') as f:
        try:
            while True:
                print(pickle.load(f))
        except EOFError:
            pass

def search_record(roll):
    with open(FNAME, 'rb') as f:
        try:
            while True:
                r = pickle.load(f)
                if r[0] == roll:
                    return r
        except EOFError:
            return None

def update_record(roll, new_marks):
    with open(FNAME, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                r = pickle.load(fin)
                if r[0] == roll:
                    r[2] = new_marks
                pickle.dump(r, fout)
        except EOFError:
            pass
    os.remove(FNAME)
    os.rename('temp.dat', FNAME)

def delete_record(roll):
    with open(FNAME, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                r = pickle.load(fin)
                if r[0] != roll:
                    pickle.dump(r, fout)
        except EOFError:
            pass
    os.remove(FNAME)
    os.rename('temp.dat', FNAME)`,markingScheme:"1 Mark for add_record, 1 Mark for read_all, 1 Mark for search_record, 1.5 Marks for update_record, 1.5 Marks for delete_record."}]}]}],Z=[{id:1,question:"Binary File Handling Exam Strategy Question 1: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:2,question:"Binary File Handling Exam Strategy Question 2: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:3,question:"Binary File Handling Exam Strategy Question 3: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:4,question:"Binary File Handling Exam Strategy Question 4: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:5,question:"Binary File Handling Exam Strategy Question 5: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:6,question:"Binary File Handling Exam Strategy Question 6: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:7,question:"Binary File Handling Exam Strategy Question 7: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:8,question:"Binary File Handling Exam Strategy Question 8: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:9,question:"Binary File Handling Exam Strategy Question 9: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:10,question:"Binary File Handling Exam Strategy Question 10: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:11,question:"Binary File Handling Exam Strategy Question 11: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:12,question:"Binary File Handling Exam Strategy Question 12: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:13,question:"Binary File Handling Exam Strategy Question 13: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:14,question:"Binary File Handling Exam Strategy Question 14: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:15,question:"Binary File Handling Exam Strategy Question 15: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:16,question:"Binary File Handling Exam Strategy Question 16: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:17,question:"Binary File Handling Exam Strategy Question 17: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:18,question:"Binary File Handling Exam Strategy Question 18: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:19,question:"Binary File Handling Exam Strategy Question 19: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:20,question:"Binary File Handling Exam Strategy Question 20: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:21,question:"Binary File Handling Exam Strategy Question 21: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:22,question:"Binary File Handling Exam Strategy Question 22: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:23,question:"Binary File Handling Exam Strategy Question 23: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:24,question:"Binary File Handling Exam Strategy Question 24: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:25,question:"Binary File Handling Exam Strategy Question 25: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."}],J=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: BINARY FILE HANDLING & PICKLE MODULE (SAMPLE PAPERS)\r
============================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
KEY POINTS:\r
1. Module: pickle\r
2. Functions:\r
   - pickle.dump(object, file_pointer) -> serializes to binary\r
   - pickle.load(file_pointer) -> deserializes one object\r
3. Modes: 'rb', 'wb', 'ab', 'rb+', 'wb+', 'ab+'\r
4. Reading all records:\r
   try:\r
       while True:\r
           record = pickle.load(f)\r
   except EOFError:\r
       pass\r
5. Updating / Deleting:\r
   Use temporary file strategy (read from original, write modified to temp, os.remove, os.rename).\r
`;function ee(){const[s,c]=u.useState(1),[l,h]=u.useState({}),[i,f]=u.useState(2700),[a,k]=u.useState(!1);u.useEffect(()=>{let r=null;return a&&i>0?r=setInterval(()=>{f(t=>t-1)},1e3):i===0&&k(!1),()=>clearInterval(r)},[a,i]);const b=w.find(r=>r.setId===s)||w[0],p=r=>{h(t=>({...t,[r]:!t[r]}))},y=()=>{k(!1),f(2700)},g=r=>{const t=Math.floor(r/60),n=r%60;return`${t.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(E,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(E,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Binary File Handling & Pickle CRUD: Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(D,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(W,{className:`w-5 h-5 ${i<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${i<300?"text-rose-400":"text-amber-300"}`,children:g(i)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>k(!a),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:a?"Pause Timer":"Start Timer",children:a?e.jsx(z,{className:"w-4 h-4"}):e.jsx(H,{className:"w-4 h-4"})}),e.jsx("button",{onClick:y,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(Q,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:w.map(r=>{const t=r.setId===s;return e.jsxs("button",{onClick:()=>{c(r.setId),h({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${t?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",r.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:r.title.split(":")[1]||r.title})]},r.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(U,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:b.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",b.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",b.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:b.sections.map((r,t)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:r.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[r.questions.length," ",r.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:r.questions.map(n=>{const m=`${b.setId}_${n.qNo}`,o=!!l[m];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",n.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:n.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",n.marks," ",n.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>p(m),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:o?"Hide Model Solution":"View Solution & Marking Scheme"}),o?e.jsx(L,{className:"w-3.5 h-3.5"}):e.jsx(Y,{className:"w-3.5 h-3.5"})]}),o&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:n.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:n.markingScheme})]})]})]})]},n.qNo)})})]},t))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(_,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(v,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:J})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(q,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(S,{questions:Z})]})]})}const se=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));export{ae as T,oe as a,se as b};
