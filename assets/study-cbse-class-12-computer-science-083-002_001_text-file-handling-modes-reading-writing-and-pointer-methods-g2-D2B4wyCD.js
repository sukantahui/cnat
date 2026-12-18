import{b as m,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as N,P as v,T as C}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{x as E,D as _,p as A,C as j,s as q,a9 as T,ad as O,z as S,R as F,j as I,Q as P,u as M,N as B,O as R,l as W,n as D,an as H,P as U,K as L,by as z,a2 as Q,a1 as G}from"./vendor-icons-DglONwLN.js";const X=[{id:1,question:"Which statement best describes the purpose of a master reference Python laboratory script in CBSE Class 12 CS?",options:["It replaces reading textbooks entirely","It consolidates all required syllabus operations (modes, reading, writing, seeking, algorithms) into an executable reference file","It is only used during theoretical exams","It converts Python 2 code to Python 3"],correctAnswer:1,explanation:"A master reference lab file brings together standard operations, demonstrating syntax and expected console outputs in one place.",hint:"Consolidates all syllabus operations."},{id:2,question:"When downloading a `.py` script for local execution, which Python version is recommended for CBSE Class 12 CS (083)?",options:["Python 2.7","Python 3.8 to 3.12+","Jython","IronPython"],correctAnswer:1,explanation:"CBSE Class 12 examinations test standard CPython 3.x syntax, built-ins, and standard libraries.",hint:"Modern Python 3."},{id:3,question:"Why is UTF-8 encoding explicitly specified when opening files in production Python scripts?",options:["It doubles the speed of disk drives","It guarantees consistent cross-platform character encoding between Windows, macOS, and Linux","It compresses text by 50%","It protects files with passwords"],correctAnswer:1,explanation:"Specifying `encoding='utf-8'` prevents operating system default codec mismatches (e.g. cp1252 on Windows vs utf-8 on Linux).",hint:"Cross-platform consistency."},{id:4,question:"Which built-in file attribute provides the string filename or path passed to open()?",options:["f.path","f.name","f.location","f.uri"],correctAnswer:1,explanation:"`f.name` returns the string filename or path associated with the open file handle.",hint:"f.name attribute."},{id:5,question:"Which method is the most memory-safe pattern when writing downloadable log exports?",options:["with open('log.txt', 'w') as f: f.write(data)","f = open('log.txt', 'w'); f.write(data)","f = open('log.txt', 'r+')","os.write_file('log.txt')"],correctAnswer:0,explanation:"The `with` statement ensures the file is closed and buffers are flushed even if errors interrupt writing.",hint:"with open() context manager."},{id:6,question:"What is the expected file size of an empty text file created via `open('empty.txt', 'w').close()`?",options:["0 bytes","1 byte","128 bytes","Depends on OS allocation block"],correctAnswer:0,explanation:"An empty file with no written characters has a logical length of 0 bytes.",hint:"Zero bytes."},{id:7,question:"Which standard Python module is used to check if a file exists on disk before opening?",options:["os.path (e.g. os.path.exists())","sys.file","math.check","io.exists()"],correctAnswer:0,explanation:"`os.path.exists(path)` or `pathlib.Path(path).exists()` verifies file existence.",hint:"os.path.exists."},{id:8,question:"What is returned by `os.path.getsize('doc.txt')`?",options:["Number of lines","Number of words","Total file size in bytes","File owner ID"],correctAnswer:2,explanation:"`os.path.getsize()` returns the size of a file in physical bytes.",hint:"File size in bytes."},{id:9,question:"Which mode must be used if you want to inspect a file's contents without modifying or truncating it?",options:["'w'","'a'","'r'","'w+'"],correctAnswer:2,explanation:"Mode `'r'` is read-only and leaves file content completely unchanged.",hint:"Read-only mode."},{id:10,question:`Assertion (A): Downloadable revision text notes provide an offline-first reference for students.
Reason (R): Plain text files require no specialized word processor and render across all devices.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Plain text files (.txt) are universally portable, lightweight, and readable on any operating system without software dependencies.",hint:"Universal plain text portability."},{id:11,question:"What does `sys.getsizeof()` measure compared to `os.path.getsize()`?",options:["sys.getsizeof measures in-memory Python object size; os.path.getsize measures disk file size in bytes","They are identical","sys.getsizeof is for directories only","os.path.getsize counts characters"],correctAnswer:0,explanation:"`sys.getsizeof()` inspects RAM memory consumed by a Python variable; `os.path.getsize()` measures physical disk bytes.",hint:"RAM size vs disk file size."},{id:12,question:"Which file extension is standard for Python source code documents?",options:[".txt",".py",".pyc",".ipynb"],correctAnswer:1,explanation:"`.py` is the official standard extension for Python source files.",hint:".py extension."},{id:13,question:"What character separates directories in file paths on Windows vs POSIX systems?",options:["Windows uses backslash (\\); POSIX uses forward slash (/)","Both use forward slash only","Both use colons","Windows uses semicolon"],correctAnswer:0,explanation:"Windows natively uses `\\` (though Python accepts `/`), while Linux/macOS use `/`.",hint:"Backslash vs forward slash."},{id:14,question:"How does Python handle raw string paths like `r'C:\\data\\notes.txt'`?",options:["Ignores backslashes as escape characters","Reverses the path string","Converts backslashes to periods","Raises SyntaxError"],correctAnswer:0,explanation:"Prefixing a string with `r` creates a raw string literal where backslashes are not treated as escape sequences.",hint:"Raw string literal."},{id:15,question:"Consider: `f = open('test.txt', 'w')`. What does `f.writable()` return?",options:["True","False","None","Raises AttributeError"],correctAnswer:0,explanation:"Since the file was opened in `'w'` mode, `f.writable()` evaluates to `True`.",hint:"True for write mode."},{id:16,question:"Why is it good practice to keep master reference scripts self-contained with a `__main__` entry point?",options:["It allows the file to be run directly as a script or imported as a module without side effects","It speeds up compilation","It is required for file I/O","It prevents garbage collection"],correctAnswer:0,explanation:"`if __name__ == '__main__':` ensures demonstration code only executes when run as a standalone script.",hint:"if __name__ == '__main__'."},{id:17,question:"What happens if a text file contains non-ASCII characters like emojis and is read with `open('f.txt', encoding='ascii')`?",options:["Emojis are translated to text","Raises UnicodeDecodeError","Characters are skipped silently","File is erased"],correctAnswer:1,explanation:"ASCII only defines codes 0-127; encountering multibyte characters under ASCII codec raises `UnicodeDecodeError`.",hint:"UnicodeDecodeError."},{id:18,question:"Which mode flag allows reading and writing simultaneously while starting at the end of the file?",options:["'r+'","'w+'","'a+'","'x+'"],correctAnswer:2,explanation:"Mode `'a+'` opens for reading and appending; writes go to EOF and reads can reposition with `seek()`.",hint:"'a+' mode."},{id:19,question:"What does `f.fileno()` return for an open file object?",options:["The integer OS file descriptor","The line count","The file size","The mode string"],correctAnswer:0,explanation:"`f.fileno()` returns the low-level integer file descriptor assigned by the operating system kernel.",hint:"Low-level OS descriptor."},{id:20,question:"How can you read a text file into a single string while ensuring proper closure in one line?",options:["data = open('f.txt').read()","with open('f.txt') as f: data = f.read()","data = f.read(open('f.txt'))","read_file('f.txt')"],correctAnswer:1,explanation:"Using the `with` statement ensures the file descriptor is released immediately upon exiting the block.",hint:"with statement is safest."},{id:21,question:"In Python, which function from the `shutil` module copies a file from source to destination?",options:["shutil.copyfile(src, dst)","shutil.move(src, dst)","shutil.transfer(src, dst)","shutil.clone(src, dst)"],correctAnswer:0,explanation:"`shutil.copyfile(src, dst)` copies file content directly between two paths.",hint:"copyfile function."},{id:22,question:`Assertion (A): Downloadable master scripts in educational platforms provide repeatable lab environments.
Reason (R): Students can execute, modify, and observe tracing output locally on their own IDLE or VS Code setups.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Local execution reinforces classroom theory with immediate hands-on validation in IDLE or terminal.",hint:"Hands-on local experimentation."},{id:23,question:"What does `f.isatty()` return for a standard disk file handle?",options:["True","False","None","Raises AttributeError"],correctAnswer:1,explanation:"`isatty()` returns True only for terminal/console streams; for disk files, it returns `False`.",hint:"False for disk files."},{id:24,question:"What is the recommended tool in CBSE schools for running standard Class 12 Python programs?",options:["Python IDLE","Xcode","Eclipse","Android Studio"],correctAnswer:0,explanation:"Python IDLE is the standard, bundled development environment used in CBSE board practical examinations.",hint:"Python IDLE."},{id:25,question:"In CBSE board examination practical evaluations, how many marks are allocated to the Python file handling program?",options:["2 Marks","8 Marks","15 Marks","20 Marks"],correctAnswer:1,explanation:"In the 30-mark CBSE practical, the Python programming problem (typically File Handling or Stack) carries 8 Marks.",hint:"8 Marks in practical exam."}],V=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 10: DOWNLOADABLE DOCUMENTS & MASTER REVISION REPOSITORY\r
======================================================================\r
\r
1. COMPLETE MODULE 1 CONCEPTS RECAPITULATION\r
   - Stream abstraction: Flow of characters between RAM and secondary storage.\r
   - Access Modes:\r
     * 'r'  : Read-only (requires file to exist).\r
     * 'w'  : Write-only (creates or truncates to 0 bytes).\r
     * 'a'  : Append-only (creates if missing, appends at EOF).\r
     * 'r+' : Read and Write (preserves data, overwrites in-place).\r
     * 'w+' : Write and Read (wipes to 0 bytes upon opening!).\r
     * 'a+' : Append and Read (creates if missing, reads via seek).\r
   - Reading:\r
     * read()      -> Full string.\r
     * read(n)     -> Up to n characters.\r
     * readline()  -> One line (preserves \\n, '' at EOF).\r
     * readlines() -> List of lines.\r
     * for line in f -> Memory-efficient streaming.\r
   - Writing:\r
     * write(s)    -> Writes string, no automatic \\n.\r
     * writelines(L) -> Writes list of strings, NO automatic newlines between items!\r
   - File Pointer:\r
     * tell()      -> Current byte position.\r
     * seek(offset, whence=0) -> Moves cursor. (0: start, 1: curr, 2: end).\r
   - Safe Management:\r
     * with open(...) as f -> Context manager ensuring automatic closure.\r
\r
2. STANDARD BOARD ALGORITHMS CHECKLIST\r
   [x] Word counter (f.read().split())\r
   [x] Line filter (startswith('A') or startswith('M'))\r
   [x] Vowel & consonant analyzer (ch.lower() in 'aeiou')\r
   [x] Character classifier (isupper, islower, isdigit, isspace)\r
   [x] Exclusion line copying ('this' not in line and 'that' not in line)\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,k=`"""\r
======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
MASTER LABORATORY SCRIPT: COMPLETE TEXT FILE HANDLING OPERATIONS\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore, West Bengal\r
Target Students: Mamata, Mahima, Susmita, Debangshu, Swadeep, Tuhina\r
======================================================================\r
"""\r
\r
import os\r
\r
# --- SECTION 1: CREATION AND WRITING ---\r
def demo_create_and_write(filename="cbse_master.txt"):\r
    print("--- [1] CREATING & WRITING TO TEXT FILE ---")\r
    lines = [\r
        "Army Public School Barrackpore - Senior Secondary Wing.\\n",\r
        "CBSE Computer Science (Subject Code 083) Examination 2026.\\n",\r
        "Unit I: Computational Thinking and Programming - 2 carries 40 Marks.\\n",\r
        "Persistent text file handling is essential for practical mastery.\\n",\r
        "Make sure to practice Python-MySQL connectivity and Stacks as well!\\n"\r
    ]\r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.writelines(lines)\r
    print(f"[+] File '{filename}' created successfully. Size: {os.path.getsize(filename)} bytes.\\n")\r
\r
# --- SECTION 2: READING PRIMITIVES ---\r
def demo_reading_primitives(filename="cbse_master.txt"):\r
    print("--- [2] READING PRIMITIVES: read(), readline(), readlines() ---")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        print("[a] First 25 characters via read(25):", repr(f.read(25)))\r
        f.seek(0) # Rewind\r
        print("[b] First line via readline():", repr(f.readline().strip()))\r
        f.seek(0)\r
        all_lines = f.readlines()\r
        print(f"[c] Total lines via readlines(): {len(all_lines)}")\r
    print()\r
\r
# --- SECTION 3: POINTER MANIPULATION (TELL & SEEK) ---\r
def demo_pointer_mechanics(filename="cbse_master.txt"):\r
    print("--- [3] POINTER MECHANICS: tell() AND seek() ---")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        print("Initial pointer (tell):", f.tell()) # 0\r
        f.read(30)\r
        print("After reading 30 chars (tell):", f.tell()) # 30\r
        f.seek(0)\r
        print("Rewound to 0 via seek(0):", f.tell()) # 0\r
        f.seek(0, 2)\r
        print("Moved to EOF via seek(0, 2):", f.tell()) # End\r
    print()\r
\r
# --- SECTION 4: STANDARD BOARD ALGORITHMS ---\r
def algorithm_word_count(filename="cbse_master.txt", target="and"):\r
    count = 0\r
    with open(filename, "r", encoding="utf-8") as f:\r
        for word in f.read().split():\r
            clean = word.strip(",.?!:;").lower()\r
            if clean == target.lower():\r
                count += 1\r
    return count\r
\r
def algorithm_filter_lines(filename="cbse_master.txt", letters=("A", "M", "U")):\r
    matched = []\r
    with open(filename, "r", encoding="utf-8") as f:\r
        for line in f:\r
            stripped = line.strip()\r
            if stripped and stripped[0].upper() in letters:\r
                matched.append(stripped)\r
    return matched\r
\r
def algorithm_character_breakdown(filename="cbse_master.txt"):\r
    stats = {"upper": 0, "lower": 0, "digit": 0, "space": 0, "vowel": 0}\r
    with open(filename, "r", encoding="utf-8") as f:\r
        for ch in f.read():\r
            if ch.isupper(): stats["upper"] += 1\r
            if ch.islower(): stats["lower"] += 1\r
            if ch.isdigit(): stats["digit"] += 1\r
            if ch.isspace(): stats["space"] += 1\r
            if ch.lower() in "aeiou": stats["vowel"] += 1\r
    return stats\r
\r
# --- MAIN EXECUTION PIPELINE ---\r
if __name__ == "__main__":\r
    fname = "cbse_master.txt"\r
    demo_create_and_write(fname)\r
    demo_reading_primitives(fname)\r
    demo_pointer_mechanics(fname)\r
    \r
    print("--- [4] BOARD ALGORITHM RESULTS ---")\r
    print(f"Occurrences of word 'and': {algorithm_word_count(fname, 'and')}")\r
    print(f"Lines starting with A, M, or U: {algorithm_filter_lines(fname)}")\r
    print(f"Character statistics: {algorithm_character_breakdown(fname)}")\r
    print("\\n[+] Master laboratory demonstration completed successfully!")\r
`;function $(){const[a,d]=m.useState(!1),l=()=>{navigator.clipboard.writeText(k),d(!0),setTimeout(()=>d(!1),2e3)},u=()=>{const s=new Blob([k],{type:"text/x-python;charset=utf-8"}),h=URL.createObjectURL(s),o=document.createElement("a");o.href=h,o.download="text_file_handling_complete_master_lab.py",document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(h)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · File Handling · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Master Text File Handling Script & Complete Revision Pack"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Equip your local workstation with the complete text file handling codebase. Download the executable Python laboratory script, inspect the full source code, and print out the consolidated offline revision guide."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400",children:e.jsx(E,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-sky-500/20 text-sky-300 text-xs font-mono rounded-full font-semibold",children:".py Executable"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Master Python Laboratory Script"}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:["Contains complete runnable demonstrations for file opening modes, ",e.jsx("code",{children:"read()"}),", ",e.jsx("code",{children:"readline()"}),", ",e.jsx("code",{children:"readlines()"}),", ",e.jsx("code",{children:"write()"}),", ",e.jsx("code",{children:"writelines()"}),", ",e.jsx("code",{children:"tell()"}),", ",e.jsx("code",{children:"seek()"}),", and all 5 standard board counting algorithms."]})]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:u,className:"flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all transform active:scale-95",children:[e.jsx(_,{size:15})," Download .py Script"]}),e.jsxs("button",{onClick:l,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[a?e.jsx(A,{size:15,className:"text-emerald-400"}):e.jsx(j,{size:15}),a?"Copied!":"Copy Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400",children:e.jsx(q,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-mono rounded-full font-semibold",children:".txt Printable Note"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Consolidated Revision Document"}),e.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"A clean, unformatted plain-text revision document summarizing access mode rules, method signatures, return types, common board exam traps, and the top 5 algorithmic code templates."})]}),e.jsx("div",{className:"pt-2",children:e.jsxs("a",{href:"#printable-doc",className:"inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold rounded-xl border border-amber-500/30 transition-all",children:[e.jsx(T,{size:15})," Jump to Printable Note"]})})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(O,{size:18})," Master Script Preview (text_file_handling_complete_master_lab.py)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Python 3.x Compliant"})]}),e.jsx("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 max-h-96 overflow-y-auto",children:e.jsx("pre",{className:"font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap",children:k})})]}),e.jsx(N,{title:"CBSE Class XII CS 083 · Topic 10 FAQs: Laboratory Environment & Master Reference",questions:X}),e.jsx("div",{id:"printable-doc",children:e.jsx(v,{content:V,title:"CBSE Class XII CS 083 – Module 1 Master Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Master Text Note",downloadFileName:"text_file_handling_master_revision.txt"})}),e.jsx(C,{note:"Save this master Python script on your pendrive or home laptop! Before the board exam, reviewing this one script and its 5 algorithmic blueprints will refresh 100% of the text file handling syllabus in under 15 minutes. — Sukanta Hui"})]})})}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),c=[{id:1,question:"What is the return value of `f.read()` when the file pointer is at EOF?",options:["None","'' (empty string)","False","Raises EOFError"],correctAnswer:1,explanation:"In Python text file operations, reading past EOF returns an empty string `''`.",hint:"Empty string."},{id:2,question:"Which file access mode empties the file completely the instant `open()` is called?",options:["'r+'","'w'","'a'","'r'"],correctAnswer:1,explanation:"Mode `'w'` immediately truncates the file to 0 bytes upon opening.",hint:"Truncates to zero bytes."},{id:3,question:"What happens if `f.seek(5, 1)` is called on a text file opened in mode 'r' in Python 3?",options:["Advances 5 bytes","Raises io.UnsupportedOperation: can't do nonzero cur-relative seeks","Rewinds to 5","Returns None"],correctAnswer:1,explanation:"Python 3 text mode disallows non-zero seeks from current position (`whence=1`).",hint:"Unsupported operation in text mode."},{id:4,question:"Which method tells you the current byte position of the file cursor?",options:["f.seek()","f.tell()","f.pos()","f.cursor()"],correctAnswer:1,explanation:"`f.tell()` queries and returns the current integer byte offset.",hint:"tell method."},{id:5,question:"Does `f.writelines(['Cat', 'Dog'])` place a newline between 'Cat' and 'Dog' on disk?",options:["Yes, automatically","No, it writes 'CatDog' concatenated","Only if opened in write mode","Only on Windows"],correctAnswer:1,explanation:"`writelines()` never inserts delimiters; elements must already contain `'\\n'`.",hint:"No automatic delimiters."},{id:6,question:"Which keyword guarantees automatic file closure even if an exception crashes the program?",options:["try","with","finally","except"],correctAnswer:1,explanation:"The `with` statement utilizes the Context Manager Protocol to guarantee file closure.",hint:"with statement."},{id:7,question:"What exception is raised if `open('missing.txt', 'r')` is called for a non-existent file?",options:["FileNotFoundError","FileExistsError","IOError","ModeError"],correctAnswer:0,explanation:"Opening a missing file in `'r'` mode raises `FileNotFoundError`.",hint:"File is not found."},{id:8,question:"What does `len(f.readlines())` measure for an open file?",options:["Total words","Total lines","Total characters","Total bytes"],correctAnswer:1,explanation:"`readlines()` returns a list of line strings; `len()` gives the count of lines.",hint:"Number of lines."},{id:9,question:"What does `len(f.read())` measure for an open file?",options:["Total lines","Total words","Total characters (including spaces and newlines)","File descriptor integer"],correctAnswer:2,explanation:"`read()` returns the full string; `len()` gives the total character count.",hint:"Total characters."},{id:10,question:"In `f.seek(offset, whence)`, what does `whence = 2` specify?",options:["Offset relative to beginning","Offset relative to current position","Offset relative to the end of the file","Offset relative to line 2"],correctAnswer:2,explanation:"`whence = 2` measures distance relative to the terminal byte (EOF).",hint:"End of file."},{id:11,question:"What is the result of `f.closed` inside an active `with open('a.txt') as f:` block?",options:["True","False","None","Raises AttributeError"],correctAnswer:1,explanation:"Inside the active block, the file handle is currently open, so `f.closed` is `False`.",hint:"False while open."},{id:12,question:"What is the result of `f.closed` immediately after exiting the `with` block?",options:["True","False","None","Raises ValueError"],correctAnswer:0,explanation:"Upon exiting the block, the context manager automatically closes the file, making `f.closed` True.",hint:"True after block exit."},{id:13,question:"Which mode should you use to append a new log entry to `system.log` without erasing prior entries?",options:["'w'","'r+'","'a'","'w+'"],correctAnswer:2,explanation:"Append mode `'a'` preserves all previous records and places new writes at the end.",hint:"'a' for append."},{id:14,question:"How do you count words in a text file accurately in CBSE board questions?",options:["f.read().count(' ')","len(f.read().split())","len(f.readlines())","f.readline().count()"],correctAnswer:1,explanation:"`len(f.read().split())` tokenizes whitespace correctly, counting total words.",hint:"len of read().split()."},{id:15,question:`What is printed by:
\`\`\`python
f = open('test.txt', 'w')
f.write('Hello\\nWorld')
f.close()
f = open('test.txt', 'r')
print(f.readline())
\`\`\``,options:["'Hello'","'Hello\\n'","'World'","['Hello']"],correctAnswer:1,explanation:"`readline()` preserves the trailing newline character, printing `'Hello\\n'`.",hint:"Preserves trailing newline."},{id:16,question:"What error occurs if you try `f.write(500)` on a text file?",options:["TypeError","ValueError","AttributeError","SyntaxError"],correctAnswer:0,explanation:"Text streams require string arguments; passing an int raises `TypeError`.",hint:"TypeError."},{id:17,question:"What does `ch.lower() in 'aeiou'` check?",options:["If character is a consonant","If character is an alphabetic vowel (A, E, I, O, U)","If character is a digit","If character is punctuation"],correctAnswer:1,explanation:"Converting to lowercase and testing membership in `'aeiou'` checks for vowels.",hint:"Vowel test."},{id:18,question:"What does `os.remove('doc.txt')` do?",options:["Clears the text inside doc.txt","Permanently deletes doc.txt from the filesystem","Renames doc.txt","Closes doc.txt"],correctAnswer:1,explanation:"`os.remove()` deletes the physical file from secondary storage.",hint:"Deletes file from disk."},{id:19,question:"What does `line.rstrip('\\n')` do?",options:["Removes all spaces from line","Removes trailing newline '\\n' character from the right end of the string","Splits line into a list","Reverses the line"],correctAnswer:1,explanation:"`rstrip('\\n')` strips trailing newline characters cleanly.",hint:"Strips newline from right."},{id:20,question:"Consider: `f = open('data.txt', 'r+')`. Initial content is `'ABCDEF'`. After `f.write('99')`, what is in `data.txt`?",options:["'99ABCDEF'","'99CDEF'","'ABCDEF99'","'99'"],correctAnswer:1,explanation:"'r+' starts at byte 0 and overwrites in-place: 'AB' becomes '99', leaving '99CDEF'.",hint:"In-place overwrite at start."},{id:21,question:"Which mode creates the file if it does not exist, AND truncates it if it does?",options:["'r+'","'w+'","'a+'","'r'"],correctAnswer:1,explanation:"'w+' creates if missing and truncates existing content to 0 bytes upon opening.",hint:"w+ creates and truncates."},{id:22,question:"What does `f.readable()` return for `f = open('scores.txt', 'w')`?",options:["True","False","None","Raises ValueError"],correctAnswer:1,explanation:"Write mode is not readable, so `f.readable()` evaluates to `False`.",hint:"False for write mode."},{id:23,question:"How can you check if `line` starts with 'T' safely without risking IndexError on empty lines?",options:["line[0] == 'T'","line.startswith('T')","line.find('T') == 0","Both Option 2 and Option 3"],correctAnswer:3,explanation:"`line.startswith('T')` safely returns False on empty strings without throwing an exception.",hint:"startswith handles empty strings."},{id:24,question:"In Python file handling, what is an atomic file rename?",options:["A rename that cannot be interrupted halfway, replacing target in one step (e.g. os.replace)","Splitting atoms in CPU","Writing to a nuclear database","Creating an empty folder"],correctAnswer:0,explanation:"Atomic operations complete fully or not at all, preventing half-written file states.",hint:"All-or-nothing file rename."},{id:25,question:"What score percentage indicates solid mastery of CBSE Class 12 Text File Handling?",options:["50%","75%","90% or higher","100% only"],correctAnswer:2,explanation:"Achieving 90%+ demonstrates thorough readiness for CBSE Class 12 CS Unit I theory and practical examinations.",hint:"Aim for 90% or higher."}],K=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 11: PRACTICE YOUR SKILL - TIMED DIAGNOSTIC QUIZ REVISION\r
======================================================================\r
\r
1. DIAGNOSTIC CHECKLIST BEFORE STARTING THE QUIZ\r
   - Have you memorized the 6 access modes ('r', 'w', 'a', 'r+', 'w+', 'a+')?\r
   - Do you know which modes truncate ('w', 'w+') and which raise errors ('r', 'r+')?\r
   - Can you explain read() vs readline() vs readlines() return types?\r
   - Do you remember that write() and writelines() NEVER add automatic newlines?\r
   - Can you explain seek(offset, whence) and whence values 0, 1, 2?\r
   - Do you understand how 'with open(...) as f:' guarantees closure?\r
\r
2. BOARD EXAM STRATEGY\r
   - Read question headers carefully (e.g. "case-insensitive", "starting with").\r
   - Watch out for IndexError on empty lines: always use line.startswith()!\r
   - Underline whether you are counting characters, words, or lines.\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`;function Y(){const[a,d]=m.useState(0),[l,u]=m.useState({}),[s,h]=m.useState(!1),o=(t,n)=>{s||u(i=>({...i,[t]:n}))},x=()=>{u({}),h(!1),d(0)},g=()=>{let t=0;return c.forEach(n=>{l[n.id]===n.correctAnswer&&t++}),t},f=c[a],w=g(),y=Math.round(w/c.length*100);return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · File Handling · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Interactive Diagnostic Assessment"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Practice your Skill here: 25 Authentic CBSE Board Examination Questions"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Test your mastery of Python text file handling. Evaluate access modes, reading and writing methods, pointer manipulation (",e.jsx("code",{children:"seek"})," & ",e.jsx("code",{children:"tell"}),"), and standard CBSE board examination algorithm patterns."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 font-bold text-lg",children:[a+1,"/",c.length]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase tracking-wider font-semibold",children:"Question Progress"}),e.jsxs("h4",{className:"text-sm font-bold text-white",children:["Answered ",Object.keys(l).length," of ",c.length," Questions"]})]})]}),s&&e.jsxs("div",{className:"flex items-center gap-4 px-5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl",children:[e.jsx(S,{className:y>=75?"text-emerald-400":"text-amber-400",size:26}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 font-semibold uppercase",children:"Final Board Score"}),e.jsxs("p",{className:"text-base font-extrabold text-white",children:[w," / ",c.length," (",y,"%)"]})]})]}),e.jsx("div",{className:"flex items-center gap-2",children:s?e.jsxs("button",{onClick:x,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[e.jsx(F,{size:14})," Retake Assessment"]}):e.jsx("button",{onClick:()=>h(!0),disabled:Object.keys(l).length===0,className:"px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:"Submit Assessment"})})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-sky-400 tracking-wider uppercase font-mono",children:["Question #",f.id]}),e.jsx("span",{className:"text-xs text-slate-400",children:"CBSE Class 12 CS Blueprint"})]}),e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white leading-relaxed whitespace-pre-line",children:f.question})]}),e.jsx("div",{className:"space-y-3",children:f.options.map((t,n)=>{const i=l[f.id]===n,p=n===f.correctAnswer;let r="bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850";return s?p?r="bg-emerald-950/40 border-emerald-500 text-emerald-300":i&&!p&&(r="bg-red-950/40 border-red-500 text-red-300"):i&&(r="bg-sky-950/40 border-sky-500 text-sky-200 shadow-lg shadow-sky-500/10"),e.jsxs("button",{onClick:()=>o(f.id,n),className:"w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between "+r,children:[e.jsx("span",{className:"text-xs sm:text-sm leading-relaxed",children:t}),s&&p&&e.jsx(I,{size:18,className:"text-emerald-400 shrink-0 ml-3"}),s&&i&&!p&&e.jsx(P,{size:18,className:"text-red-400 shrink-0 ml-3"})]},n)})}),s&&e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 text-xs",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(M,{size:14})," Official CBSE Answer Key & Explanation:"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:f.explanation})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-slate-800/80",children:[e.jsxs("button",{onClick:()=>d(t=>Math.max(0,t-1)),disabled:a===0,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:[e.jsx(B,{size:16})," Previous"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[a+1," of ",c.length]}),e.jsxs("button",{onClick:()=>d(t=>Math.min(c.length-1,t+1)),disabled:a===c.length-1,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:["Next ",e.jsx(R,{size:16})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Question Navigator Palette"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:c.map((t,n)=>{const i=l[t.id]!==void 0,p=n===a;let r="bg-slate-900 text-slate-400 border-slate-800";return s?r=l[t.id]===t.correctAnswer?"bg-emerald-950 text-emerald-400 border-emerald-500":"bg-red-950 text-red-400 border-red-500":p?r="bg-sky-500 text-white font-bold border-sky-400":i&&(r="bg-sky-950/60 text-sky-300 border-sky-700"),e.jsx("button",{onClick:()=>d(n),className:"w-9 h-9 rounded-lg border text-xs font-mono font-semibold flex items-center justify-center transition-all "+r,children:t.id},n)})})]}),e.jsx(v,{content:K,title:"CBSE Class XII CS 083 – Diagnostic Quiz Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Diagnostic Note",downloadFileName:"topic11_quiz_revision.txt"}),e.jsx(C,{note:"Excellent work completing all 12 topics of Segment 2 Module 1! If you scored 22/25 or above on this diagnostic quiz, you are in top shape for the Board Examination Unit I file handling questions. Next up, we explore binary serialization and pickle CRUD operations! — Sukanta Hui"})]})})}const re=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),b=[{setId:1,title:"Set 1: File Modes, open(), close() & Basic Reading Methods",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the default mode when opening a file using Python's built-in open() function?
(a) 'w'
(b) 'r'
(c) 'a'
(d) 'rb'`,solution:"(b) 'r'. In Python, open('filename') defaults to read mode ('r') in text format.",markingScheme:"1 Mark for (b) 'r'."},{qNo:2,marks:1,question:"Differentiate between read() and readline() methods of file objects in Python.",solution:"read([n]) reads up to n bytes/characters (or the whole file as a single string if omitted), whereas readline([n]) reads characters up to and including the newline character (\\n) returning a single line as a string.",markingScheme:"1 Mark for clear difference in return value (entire text string vs single line string)."},{qNo:3,marks:1,question:`Which file mode opens a text file for reading and writing without truncating existing content if the file exists?
(a) 'w+'
(b) 'r+'
(c) 'a+'
(d) 'w'`,solution:"(b) 'r+'. 'r+' opens for both reading and writing with the file pointer at the beginning without truncating the file.",markingScheme:"1 Mark for (b) 'r+'."},{qNo:4,marks:1,question:"What happens if you open a non-existent file in 'w' mode versus 'r' mode?",solution:"In 'w' mode, Python creates a new empty file. In 'r' mode, Python raises a FileNotFoundError.",markingScheme:"1 Mark (0.5 for 'w' creates file, 0.5 for 'r' raises FileNotFoundError)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Suppose 'data.txt' contains:
Python 3.12
Computer Science
Find the output of:
f = open('data.txt', 'r')
s1 = f.read(6)
s2 = f.readline()
print(s1)
print(s2.strip())
f.close()`,solution:`f.read(6) reads first 6 characters: 'Python'
f.readline() continues from index 6 to the end of the line: ' 3.12\\n'
Output:
Python
3.12`,markingScheme:"1 Mark for 'Python', 1 Mark for '3.12'."},{qNo:6,marks:2,question:"Why is it best practice to use the 'with' statement when working with file objects in Python?",solution:"The 'with' statement creates a context manager that guarantees the file is properly closed automatically when the execution block exits, even if an exception occurs, preventing resource leaks.",markingScheme:"1 Mark for context management/automatic closure, 1 Mark for exception safety/resource cleanup."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Explain the role of tell() and seek() methods with their parameters in text file navigation.",solution:`1. tell(): Returns the current integer byte position of the file pointer.
2. seek(offset, whence): Moves the file pointer.
- offset: Number of bytes to move.
- whence: Reference point (0 = beginning [default], 1 = current position, 2 = end).
Note: In text mode in Python 3, non-zero offsets are only allowed when whence is 0 (beginning).`,markingScheme:"1 Mark for tell(), 1.5 Marks for seek() and parameters, 0.5 Mark for text mode limitation note."},{qNo:8,marks:3,question:"Write a function count_vowels(filename) that reads a text file and returns the total number of vowels (A, E, I, O, U, case-insensitive) present.",solution:`def count_vowels(filename):
    vowels = set('aeiouAEIOU')
    count = 0
    with open(filename, 'r') as f:
        text = f.read()
        for ch in text:
            if ch in vowels:
                count += 1
    return count`,markingScheme:"1 Mark for file opening with 'with', 1 Mark for iterating and checking vowels, 1 Mark for correct counting and return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with two user-defined functions:
1. create_log(filename): Accepts 5 lines of user input from the console and writes them to the specified text file.
2. filter_lines(src_file, target_file): Reads 'src_file' and copies only those lines that do NOT start with '#' (ignoring leading whitespace) to 'target_file'.
Display the contents of target_file after execution.`,solution:`def create_log(filename):
    with open(filename, 'w') as f:
        print('Enter 5 lines of log:')
        for _ in range(5):
            line = input()
            f.write(line + '\\n')

def filter_lines(src_file, target_file):
    with open(src_file, 'r') as fin, open(target_file, 'w') as fout:
        for line in fin:
            if not line.strip().startswith('#'):
                fout.write(line)

def main():
    create_log('raw_log.txt')
    filter_lines('raw_log.txt', 'clean_log.txt')
    print('Filtered File Contents:')
    with open('clean_log.txt', 'r') as f:
        print(f.read())`,markingScheme:"2 Marks for create_log() write logic, 2.5 Marks for filter_lines() condition and copy, 1.5 Marks for main driver and file display."}]}]},{setId:2,title:"Set 2: Text File Writing, writelines() & Word Counting",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Does the write() method in Python automatically append a newline ('\\n') character to the written string?",solution:"No. write() writes the exact string passed to it. Newline characters ('\\n') must be explicitly included.",markingScheme:"1 Mark for No with explanation."},{qNo:2,marks:1,question:`What parameter type does writelines() expect?
(a) A single string
(b) An iterable of strings (e.g. list or tuple of strings)
(c) An integer count
(d) A dictionary of keys`,solution:"(b) An iterable of strings. writelines() accepts any sequence/iterable of strings.",markingScheme:"1 Mark for (b)."},{qNo:3,marks:1,question:`Which mode opens a file for appending text while creating the file if it does not already exist?
(a) 'r'
(b) 'w'
(c) 'a'
(d) 'x'`,solution:"(c) 'a'. Append mode writes data to the end of the file and creates the file if it does not exist.",markingScheme:"1 Mark for (c) 'a'."},{qNo:4,marks:1,question:"What is the return value of file.write('Hello') in Python 3?",solution:"It returns the number of characters written (5 in this case).",markingScheme:"1 Mark for number of characters written."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the content of 'out.txt' after running:
lines = ['Alpha', 'Beta', 'Gamma']
with open('out.txt', 'w') as f:
    f.writelines(lines)`,solution:`writelines() does NOT add newlines between elements. All items are concatenated without separators.
File content: AlphaBetaGamma`,markingScheme:"1 Mark for recognizing no automatic newlines, 1 Mark for exact output: AlphaBetaGamma."},{qNo:6,marks:2,question:`Find the error in the following code and write the corrected version:
f = open('notes.txt', 'w')
f.write(100)
f.close()`,solution:`Error: write() argument must be str, not int (TypeError: write() argument must be str, not int).
Correction:
f.write(str(100)) or f.write('100')`,markingScheme:"1 Mark for identifying TypeError (int cannot be written), 1 Mark for str() conversion."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function count_words(filename) that reads 'filename' and returns the total number of words separated by whitespace.",solution:`def count_words(filename):
    with open(filename, 'r') as f:
        content = f.read()
        words = content.split()
        return len(words)`,markingScheme:"1 Mark for file reading, 1 Mark for split() usage, 1 Mark for returning count."},{qNo:8,marks:3,question:"Write a function count_word_frequency(filename, target_word) that counts how many times 'target_word' appears in a file (case-insensitive).",solution:`def count_word_frequency(filename, target_word):
    count = 0
    target = target_word.lower()
    with open(filename, 'r') as f:
        for line in f:
            words = line.split()
            for w in words:
                if w.strip('.,!?:;"').lower() == target:
                    count += 1
    return count`,markingScheme:"1 Mark for line-by-line reading, 1 Mark for lowercase comparison and punctuation stripping, 1 Mark for counting."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A text file named 'story.txt' contains multiple lines of English text. Write a user-defined function stats_story() in Python that displays:
1. Total number of lines
2. Total number of words
3. Total number of characters (including spaces)
4. Total number of lines starting with uppercase 'T' or 't'`,solution:`def stats_story():
    lines_count = 0
    words_count = 0
    chars_count = 0
    t_lines_count = 0
    
    with open('story.txt', 'r') as f:
        for line in f:
            lines_count += 1
            chars_count += len(line)
            words_count += len(line.split())
            if line.strip() and line.strip()[0] in 'Tt':
                t_lines_count += 1
                
    print(f'Total Lines: {lines_count}')
    print(f'Total Words: {words_count}')
    print(f'Total Characters: {chars_count}')
    print(f'Lines starting with T/t: {t_lines_count}')`,markingScheme:"1.5 Marks for lines & chars counting, 1.5 Marks for words counting, 1.5 Marks for 'T/t' line detection, 1.5 Marks for neat output display."}]}]},{setId:3,title:"Set 3: seek(), tell() & Relative File Pointer Traversal",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does seek(0, 0) do to the file pointer?
(a) Moves it to the end of the file
(b) Moves it to the beginning of the file
(c) Keeps it at current position
(d) Closes the file`,solution:"(b) Moves it to the beginning of the file.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What does tell() return when called immediately after opening a 500-byte file in 'a' mode?",solution:"500 (the end of the file, because append mode places the file pointer at the very end).",markingScheme:"1 Mark for 500 or 'end of file position'."},{qNo:3,marks:1,question:"Why does seek(10, 1) raise an UnsupportedOperation error in Python 3 text mode?",solution:"In Python 3 text mode, seeking relative to the current position (whence=1) or end (whence=2) with non-zero offsets is disallowed due to variable-width character encodings.",markingScheme:"1 Mark for explanation of text mode variable-width encoding restriction."},{qNo:4,marks:1,question:"What is the result of seek(0, 2)?",solution:"Moves the file pointer to the end of the file (0 bytes from whence 2).",markingScheme:"1 Mark for moves pointer to end of file."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Suppose 'sample.txt' has content: 'ABCDEFGH'. Trace output:
with open('sample.txt', 'r') as f:
    print(f.read(3))
    f.seek(1, 0)
    print(f.read(4))
    print(f.tell())`,solution:`1. f.read(3) -> 'ABC'
2. f.seek(1, 0) -> moves pointer to offset 1 ('B')
3. f.read(4) -> 'BCDE'
4. f.tell() -> current byte offset: 5
Output:
ABC
BCDE
5`,markingScheme:"0.5 Mark for ABC, 1 Mark for BCDE, 0.5 Mark for 5."},{qNo:6,marks:2,question:"Explain why flush() is useful when writing data to files in Python.",solution:"Python buffers file writes in memory for I/O efficiency. Calling flush() forces the buffer to immediately write all pending data to physical disk without closing the file.",markingScheme:"1 Mark for memory buffering concept, 1 Mark for forcing disk write without closure."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function display_last_n_lines(filename, n) that prints the last n lines of a text file.",solution:`def display_last_n_lines(filename, n):
    with open(filename, 'r') as f:
        lines = f.readlines()
        last_lines = lines[-n:] if n <= len(lines) else lines
        for line in last_lines:
            print(line, end='')`,markingScheme:"1 Mark for readlines(), 1.5 Marks for negative slicing [-n:], 0.5 Mark for proper display."},{qNo:8,marks:3,question:"Write a function replace_word(filename, old_word, new_word) that replaces all occurrences of old_word with new_word in place.",solution:`def replace_word(filename, old_word, new_word):
    with open(filename, 'r') as f:
        content = f.read()
    content = content.replace(old_word, new_word)
    with open(filename, 'w') as f:
        f.write(content)`,markingScheme:"1 Mark for reading content, 1 Mark for string replacement, 1 Mark for rewriting in 'w' mode."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a program that reads a text file 'exam.txt' and creates two new files:
1. 'upper.txt' containing all lines that begin with an uppercase letter.
2. 'other.txt' containing all remaining lines.
Also print the count of lines written to each file.`,solution:`def split_lines_by_case(source_file):
    upper_count = 0
    other_count = 0
    with open(source_file, 'r') as fin, \\
         open('upper.txt', 'w') as fupper, \\
         open('other.txt', 'w') as fother:
        for line in fin:
            stripped = line.strip()
            if stripped and stripped[0].isupper():
                fupper.write(line)
                upper_count += 1
            else:
                fother.write(line)
                other_count += 1
    print(f'Lines in upper.txt: {upper_count}')
    print(f'Lines in other.txt: {other_count}')`,markingScheme:"2 Marks for proper simultaneous file handles, 2 Marks for isupper() logic on stripped lines, 2 Marks for counting and printing."}]}]},{setId:4,title:"Set 4: Line Filtering, Uppercase/Vowel Detection & Character Counters",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does readline() return when the end of the file (EOF) is reached?
(a) '\\n'
(b) '' (empty string)
(c) None
(d) EOFError`,solution:"(b) '' (empty string). An empty line in a file returns '\\n', but reaching EOF returns ''.",markingScheme:"1 Mark for (b) '' (empty string)."},{qNo:2,marks:1,question:"Which string method removes trailing newline and whitespace characters when reading lines from a text file?",solution:"strip() or rstrip().",markingScheme:"1 Mark for strip() or rstrip()."},{qNo:3,marks:1,question:"State True or False: readlines() reads the entire file into a list of strings, with each line ending in a newline character unless it is the last line without one.",solution:"True.",markingScheme:"1 Mark for True."},{qNo:4,marks:1,question:"What is the advantage of iterating directly over a file object (e.g. for line in f:) instead of using f.readlines()?",solution:"Direct iteration uses a generator/buffer that streams one line at a time into memory, which is memory-efficient for large files.",markingScheme:"1 Mark for memory efficiency / lazy line-by-line reading."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
# assume notes.txt contains: Line1\\nLine2\\nLine3
with open('notes.txt', 'r') as f:
    lines = [l.strip() for l in f if '2' in l]
    print(lines)`,solution:"Output: ['Line2']",markingScheme:"2 Marks for ['Line2']."},{qNo:6,marks:2,question:"Write code to append the string 'END OF REPORT\\n' to an existing file 'report.txt'.",solution:`with open('report.txt', 'a') as f:
    f.write('END OF REPORT\\n')`,markingScheme:"1 Mark for 'a' mode, 1 Mark for write call with newline."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function count_case_chars(filename) that reads a file and displays the count of uppercase, lowercase, and digit characters.",solution:`def count_case_chars(filename):
    upper = lower = digits = 0
    with open(filename, 'r') as f:
        for ch in f.read():
            if ch.isupper(): upper += 1
            elif ch.islower(): lower += 1
            elif ch.isdigit(): digits += 1
    print(f'Upper: {upper}, Lower: {lower}, Digits: {digits}')`,markingScheme:"1 Mark for reading chars, 1.5 Marks for conditional checks, 0.5 Mark for printing."},{qNo:8,marks:3,question:"Write a function copy_non_empty(src, dest) that copies only non-blank lines from src to dest.",solution:`def copy_non_empty(src, dest):
    with open(src, 'r') as fin, open(dest, 'w') as fout:
        for line in fin:
            if line.strip():
                fout.write(line)`,markingScheme:"1 Mark for file opens, 1 Mark for strip() check, 1 Mark for write."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:"Write a function display_words_with_len(filename, min_len) in Python that reads 'filename' and displays all words whose length is greater than or equal to min_len, separated by a comma. Also display the total count of such qualifying words.",solution:`def display_words_with_len(filename, min_len):
    qualifying = []
    with open(filename, 'r') as f:
        for line in f:
            words = line.split()
            for w in words:
                clean_w = w.strip('.,!?:;"()[]{}')
                if len(clean_w) >= min_len:
                    qualifying.append(clean_w)
    print(', '.join(qualifying))
    print(f'Total matching words: {len(qualifying)}')`,markingScheme:"2 Marks for word splitting and cleaning, 2 Marks for length check & list accumulation, 2 Marks for formatted output & total count."}]}]},{setId:5,title:"Set 5: Text File Searching, Line Modification & Case Studies",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode must be used to open a file for updating (reading and appending)?
(a) 'a+'
(b) 'r+'
(c) 'w+'
(d) 'x+'`,solution:"(a) 'a+'. 'a+' opens for reading and appending without truncating existing data.",markingScheme:"1 Mark for (a) 'a+'."},{qNo:2,marks:1,question:`What is the return type of readlines()?
(a) str
(b) list
(c) tuple
(d) dict`,solution:"(b) list. It returns a list of strings where each string is a line from the file.",markingScheme:"1 Mark for (b) list."},{qNo:3,marks:1,question:"What does the parameter 2 in f.seek(0, 2) represent?",solution:"It represents reference point whence = os.SEEK_END (the end of the file).",markingScheme:"1 Mark for end of file reference."},{qNo:4,marks:1,question:"True or False: If a file opened in 'w' mode is closed and reopened in 'w' mode, previous contents are retained.",solution:"False. Opening in 'w' mode immediately truncates the file to 0 bytes.",markingScheme:"1 Mark for False with truncation explanation."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write Python statements to count how many times the word 'India' appears in 'country.txt'.",solution:`with open('country.txt', 'r') as f:
    count = f.read().split().count('India')
    print('Count:', count)`,markingScheme:"1 Mark for file reading & splitting, 1 Mark for count() invocation."},{qNo:6,marks:2,question:"Explain what happens when f.seek(5) is executed on a text file handle.",solution:"The file pointer is moved to byte offset 5 from the beginning of the file (default whence is 0). Subsequent read/write begins from byte 5.",markingScheme:"1 Mark for offset 5 from beginning, 1 Mark for subsequent I/O position."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function remove_comments(source_file, target_file) that copies lines from source_file to target_file, omitting any line where the first non-space character is '#'.",solution:`def remove_comments(source_file, target_file):
    with open(source_file, 'r') as fin, open(target_file, 'w') as fout:
        for line in fin:
            if not line.lstrip().startswith('#'):
                fout.write(line)`,markingScheme:"1 Mark for file handles, 1.5 Marks for lstrip().startswith('#') check, 0.5 Mark for write."},{qNo:8,marks:3,question:"Write a function hash_display(filename) that reads 'filename' and displays each character separated by '#', excluding spaces.",solution:`def hash_display(filename):
    with open(filename, 'r') as f:
        content = f.read()
        chars = [ch for ch in content if ch != ' ' and ch != '\\n']
        print('#'.join(chars))`,markingScheme:"1 Mark for file reading, 1 Mark for space/newline filtering, 1 Mark for join with '#' display."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python function count_words_ending_with(filename, letter) that:
1. Opens and reads 'filename'.
2. Finds and counts all words that end with the specified letter (case-insensitive).
3. Displays the qualifying words and the count.
4. Handles FileNotFoundError gracefully by displaying a user-friendly error message.`,solution:`def count_words_ending_with(filename, letter):
    target = letter.lower()
    try:
        with open(filename, 'r') as f:
            words = f.read().split()
            matching = [w for w in words if w.strip('.,!?"\\'').lower().endswith(target)]
            print('Matching words:', matching)
            print(f'Count of words ending with \\'{letter}\\': {len(matching)}')
    except FileNotFoundError:
        print(f'Error: File \\'{filename}\\' does not exist!')`,markingScheme:"1.5 Marks for try-except FileNotFoundError handling, 2 Marks for splitting & punctuation cleaning, 1.5 Marks for endswith check, 1 Mark for output."}]}]},{setId:6,title:"Set 6: File Exceptions, Safe File I/O & Line Numbering",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Which built-in exception is raised when trying to open a missing file in 'r' mode?",solution:"FileNotFoundError (subclass of OSError).",markingScheme:"1 Mark for FileNotFoundError."},{qNo:2,marks:1,question:"What does the flush() method do on a file stream?",solution:"Flushes the internal I/O write buffer directly to storage without closing the file.",markingScheme:"1 Mark for clearing write buffer to disk."},{qNo:3,marks:1,question:`What is the result of 'abc\\ndef'.splitlines()?
(a) ['abc\\n', 'def']
(b) ['abc', 'def']
(c) 'abcdef'
(d) ('abc', 'def')`,solution:"(b) ['abc', 'def']. splitlines() breaks on newlines and strips the newline character by default.",markingScheme:"1 Mark for (b)."},{qNo:4,marks:1,question:"State whether file.closed attribute is a boolean variable or a method call.",solution:"file.closed is a read-only boolean attribute (e.g. f.closed returns True/False), not a method.",markingScheme:"1 Mark for boolean attribute."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the output:
f = open('temp.txt', 'w')
f.write('Hello World')
f.close()
print(f.closed)`,solution:`f.closed evaluates to True because f.close() was executed.
Output:
True`,markingScheme:"2 Marks for True with explanation."},{qNo:6,marks:2,question:"Write a safe file opening function that takes a filename and returns the content or None if not found.",solution:`def safe_read(filename):
    try:
        with open(filename, 'r') as f:
            return f.read()
    except FileNotFoundError:
        return None`,markingScheme:"1 Mark for try-except block, 1 Mark for returning content or None."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function add_line_numbers(src_file, dest_file) that copies src_file to dest_file, prefixing each line with its 1-based line number (e.g. '1: First line').",solution:`def add_line_numbers(src_file, dest_file):
    with open(src_file, 'r') as fin, open(dest_file, 'w') as fout:
        for idx, line in enumerate(fin, start=1):
            fout.write(f'{idx}: {line}')`,markingScheme:"1 Mark for file opens, 1 Mark for enumerate(fin, start=1), 1 Mark for writing formatted line."},{qNo:8,marks:3,question:"Write a function longest_word(filename) that returns the longest word found in a text file.",solution:`def longest_word(filename):
    with open(filename, 'r') as f:
        words = f.read().split()
        clean_words = [w.strip('.,!?;:"()') for w in words]
        return max(clean_words, key=len) if clean_words else ''`,markingScheme:"1 Mark for file read & split, 1 Mark for punctuation cleaning, 1 Mark for max(..., key=len)."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete program in Python with two functions:
1. create_diary(): Prompts the user to enter entries repeatedly until they type 'STOP'. Writes each entry with a timestamp prefix to 'diary.txt'.
2. search_diary(keyword): Reads 'diary.txt' and prints all entries containing the given keyword.`,solution:`import datetime

def create_diary():
    with open('diary.txt', 'a') as f:
        print('Enter diary notes (type STOP to end):')
        while True:
            entry = input('> ')
            if entry.strip().upper() == 'STOP':
                break
            ts = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            f.write(f'[{ts}] {entry}\\n')

def search_diary(keyword):
    found = False
    with open('diary.txt', 'r') as f:
        for line in f:
            if keyword.lower() in line.lower():
                print(line.strip())
                found = True
    if not found:
        print(f'No entries found matching \\'{keyword}\\'.')`,markingScheme:"2.5 Marks for create_diary() loop & timestamp writing, 2.5 Marks for search_diary() filtering, 1 Mark for clean user interface."}]}]},{setId:7,title:"Set 7: Character vs Word vs Line Metrics & String Transformations",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"If a text file contains 3 lines of 10 characters each, what will len(f.readlines()) return?",solution:"3 (the number of lines, as readlines() returns a list where each element is one line).",markingScheme:"1 Mark for 3."},{qNo:2,marks:1,question:`Which method is used to reposition the file pointer to the beginning of the file?
(a) f.reset()
(b) f.seek(0)
(c) f.rewind()
(d) f.tell(0)`,solution:"(b) f.seek(0).",markingScheme:"1 Mark for (b)."},{qNo:3,marks:1,question:"What is the encoding used by default in open() on modern Python 3 installations on most systems?",solution:"Platform dependent, typically UTF-8 (or system locale default like cp1252 on older Windows).",markingScheme:"1 Mark for UTF-8 / locale default."},{qNo:4,marks:1,question:"Can writelines() write a list of integers directly to a file?",solution:"No. writelines() requires an iterable of string objects. Passing integers raises a TypeError.",markingScheme:"1 Mark for No (raises TypeError; requires strings)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output of the following code snippet:
text = 'CBSE Class XII\\nComputer Science\\n'
with open('info.txt', 'w') as f:
    f.write(text)
with open('info.txt', 'r') as f:
    print(len(f.read().split()))`,solution:`f.read().split() splits by whitespace:
['CBSE', 'Class', 'XII', 'Computer', 'Science']
Length: 5
Output: 5`,markingScheme:"1 Mark for splitting tokens, 1 Mark for length 5."},{qNo:6,marks:2,question:"Write code to count blank lines in 'document.txt'.",solution:`with open('document.txt', 'r') as f:
    blank_count = sum(1 for line in f if line.strip() == '')
    print('Blank lines:', blank_count)`,markingScheme:"1 Mark for line iteration and strip() == '', 1 Mark for counting."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function capitalize_words(src_file, dest_file) that reads src_file, converts each word to title case, and writes the transformed text to dest_file.",solution:`def capitalize_words(src_file, dest_file):
    with open(src_file, 'r') as fin, open(dest_file, 'w') as fout:
        for line in fin:
            fout.write(line.title())`,markingScheme:"1 Mark for opening files, 1.5 Marks for line.title() conversion, 0.5 Mark for writing."},{qNo:8,marks:3,question:"Write a function count_occurrences(filename, target) that counts total occurrences of a substring target (not just standalone words) in a file.",solution:`def count_occurrences(filename, target):
    with open(filename, 'r') as f:
        content = f.read()
        return content.count(target)`,markingScheme:"1 Mark for reading content, 1.5 Marks for content.count(target), 0.5 Mark for return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a program in Python that analyzes a text file 'article.txt' and outputs:
(a) Total count of alphabetic characters
(b) Total count of digits
(c) Total count of whitespace characters (spaces, tabs, newlines)
(d) Total count of special punctuation symbols`,solution:`def analyze_characters(filename):
    alpha = digits = spaces = specials = 0
    with open(filename, 'r') as f:
        content = f.read()
        for ch in content:
            if ch.isalpha():
                alpha += 1
            elif ch.isdigit():
                digits += 1
            elif ch.isspace():
                spaces += 1
            else:
                specials += 1
    print(f'Alphabets: {alpha}')
    print(f'Digits: {digits}')
    print(f'Whitespace: {spaces}')
    print(f'Special Symbols: {specials}')`,markingScheme:"1.5 Marks for isalpha/isdigit, 1.5 Marks for isspace, 1.5 Marks for specials category, 1.5 Marks for clean reporting."}]}]},{setId:8,title:"Set 8: Advanced Text File Processing & Selective Line Extraction",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does the 'w+' mode do if the specified file already exists?
(a) Appends to it
(b) Truncates it to 0 bytes and opens for read/write
(c) Raises an error
(d) Opens read-only`,solution:"(b) Truncates it to 0 bytes and opens for read/write.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"Which method returns a list of all lines from the current file pointer position to EOF?",solution:"readlines().",markingScheme:"1 Mark for readlines()."},{qNo:3,marks:1,question:"What is the effect of calling file.close() multiple times on the same file object?",solution:"In Python, calling close() on an already closed file does not raise an exception; it is safe and does nothing.",markingScheme:"1 Mark for no exception / safe idempotent operation."},{qNo:4,marks:1,question:"State whether f.seek(-5, 0) is valid in Python.",solution:"No, seeking to a negative position from the beginning (whence 0) raises an OSError / ValueError (negative seek position).",markingScheme:"1 Mark for invalid / raises error."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
with open('msg.txt', 'w') as f:
    f.write('Good Morning India')
with open('msg.txt', 'r') as f:
    f.seek(5)
    print(f.read(7))`,solution:`Offset 5 starts at 'M'. Reading 7 characters yields 'Morning'.
Output:
Morning`,markingScheme:"2 Marks for 'Morning'."},{qNo:6,marks:2,question:"What is the difference between f.read() and f.read(10)?",solution:"f.read() reads all remaining characters until EOF, while f.read(10) reads at most 10 characters from the current position.",markingScheme:"1 Mark for f.read() reads all, 1 Mark for f.read(10) reads up to 10 chars."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function extract_emails(filename) that scans a text file and prints all words containing the '@' symbol and a '.' domain.",solution:`def extract_emails(filename):
    with open(filename, 'r') as f:
        words = f.read().split()
        for w in words:
            clean = w.strip('.,!?:;"()[]<>')
            if '@' in clean and '.' in clean.split('@')[-1]:
                print(clean)`,markingScheme:"1 Mark for reading words, 1.5 Marks for email format check, 0.5 Mark for printing."},{qNo:8,marks:3,question:"Write a function delete_word(filename, target_word) that removes all occurrences of target_word from the file.",solution:`def delete_word(filename, target_word):
    with open(filename, 'r') as f:
        text = f.read()
    words = text.split()
    filtered = [w for w in words if w != target_word]
    with open(filename, 'w') as f:
        f.write(' '.join(filtered))`,markingScheme:"1 Mark for read & split, 1 Mark for filtering out target_word, 1 Mark for rewriting."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program that processes 'students.txt' where each line has the format 'RollNo,Name,Marks'.
1. Find and display the name and marks of the student who scored the highest marks.
2. Calculate and display the class average marks.`,solution:`def analyze_student_records(filename):
    highest_marks = -1
    topper_name = ''
    total_marks = 0
    count = 0
    
    with open(filename, 'r') as f:
        for line in f:
            line = line.strip()
            if not line: continue
            parts = line.split(',')
            if len(parts) == 3:
                roll, name, marks_str = parts
                marks = float(marks_str)
                total_marks += marks
                count += 1
                if marks > highest_marks:
                    highest_marks = marks
                    topper_name = name
                    
    if count > 0:
        print(f'Topper: {topper_name} with {highest_marks} marks')
        print(f'Class Average: {total_marks / count:.2f}')
    else:
        print('No student records found.')`,markingScheme:"2 Marks for line parsing & comma splitting, 2 Marks for topper logic, 2 Marks for average calculation & output."}]}]},{setId:9,title:"Set 9: Multi-File Operations, Merging & Content Verification",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Can multiple files be opened simultaneously in a single with statement in Python?",solution:"Yes, syntax: with open('f1.txt') as f1, open('f2.txt', 'w') as f2: ...",markingScheme:"1 Mark for Yes with valid syntax."},{qNo:2,marks:1,question:"What is the function of the tell() method in file handling?",solution:"Returns the current byte offset position of the file pointer within the file.",markingScheme:"1 Mark for current byte position of file pointer."},{qNo:3,marks:1,question:"Which method reads a file line by line lazily when used in an iterator loop?",solution:"Iterating directly on the file object (e.g. for line in file_obj:).",markingScheme:"1 Mark for file object iteration."},{qNo:4,marks:1,question:"State whether open('data.txt', 'x') will overwrite the file if it already exists.",solution:"No. Exclusive creation mode 'x' raises a FileExistsError if the file already exists.",markingScheme:"1 Mark for No (raises FileExistsError)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to merge the contents of 'file1.txt' and 'file2.txt' into 'merged.txt'.",solution:`with open('merged.txt', 'w') as fout:
    for fname in ['file1.txt', 'file2.txt']:
        with open(fname, 'r') as fin:
            fout.write(fin.read())`,markingScheme:"1 Mark for opening merged file, 1 Mark for reading & appending both files."},{qNo:6,marks:2,question:"Explain what happens when seek(0, 1) is executed.",solution:"Moves the file pointer 0 bytes relative to its current position, leaving the pointer unchanged.",markingScheme:"1 Mark for relative to current position, 1 Mark for pointer stays unchanged."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function compare_files(file1, file2) that returns True if two files have identical content, else False.",solution:`def compare_files(file1, file2):
    with open(file1, 'r') as f1, open(file2, 'r') as f2:
        return f1.read() == f2.read()`,markingScheme:"1.5 Marks for opening both files, 1.5 Marks for comparing contents and returning boolean."},{qNo:8,marks:3,question:"Write a function count_lines_starting_with(filename, prefix) that counts how many lines begin with prefix.",solution:`def count_lines_starting_with(filename, prefix):
    count = 0
    with open(filename, 'r') as f:
        for line in f:
            if line.startswith(prefix):
                count += 1
    return count`,markingScheme:"1 Mark for line reading, 1 Mark for startswith check, 1 Mark for return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:"Write a Python program with a function interleave_files(file1, file2, output_file) that combines two files line by line alternately into output_file. If one file has more lines, append the remaining lines at the end.",solution:`def interleave_files(file1, file2, output_file):
    with open(file1, 'r') as f1, open(file2, 'r') as f2, open(output_file, 'w') as fout:
        lines1 = f1.readlines()
        lines2 = f2.readlines()
        max_len = max(len(lines1), len(lines2))
        for i in range(max_len):
            if i < len(lines1):
                fout.write(lines1[i])
                if not lines1[i].endswith('\\n'): fout.write('\\n')
            if i < len(lines2):
                fout.write(lines2[i])
                if not lines2[i].endswith('\\n'): fout.write('\\n')`,markingScheme:"2 Marks for reading both files into lists, 2 Marks for alternating loop, 2 Marks for handling unequal lengths and newlines."}]}]},{setId:10,title:"Set 10: Comprehensive Text File Handling & Examination Mastery",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which of the following is NOT a valid file open mode in Python?
(a) 'ab+'
(b) 'rw'
(c) 'r+'
(d) 'w+'`,solution:"(b) 'rw'. Python uses 'r+' or 'w+' for read/write modes; 'rw' is invalid syntax.",markingScheme:"1 Mark for (b) 'rw'."},{qNo:2,marks:1,question:"What does the readline() method return when called at EOF?",solution:"An empty string ('').",markingScheme:"1 Mark for empty string."},{qNo:3,marks:1,question:"Why should file objects always be closed?",solution:"To release system file descriptors, ensure all buffered writes are flushed to disk, and prevent file corruption or locking.",markingScheme:"1 Mark for resource release and flushing buffers."},{qNo:4,marks:1,question:"What is the return type of f.tell()?",solution:"Integer representing current byte offset.",markingScheme:"1 Mark for integer byte offset."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
content = 'Hello World'
with open('greet.txt', 'w') as f:
    f.write(content)
with open('greet.txt', 'r') as f:
    f.seek(6)
    print(f.readline())`,solution:`Offset 6 starts at 'World'. readline() reads to end of line: 'World'.
Output:
World`,markingScheme:"2 Marks for 'World'."},{qNo:6,marks:2,question:"Explain the difference between r+ and w+ modes.",solution:"'r+' opens for reading and writing starting at the beginning without truncating the existing file. 'w+' truncates the existing file to 0 bytes (or creates it if missing) before opening for read and write.",markingScheme:"1 Mark for r+ retains existing content, 1 Mark for w+ truncates."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function word_stats(filename) that displays the shortest word and the longest word in a text file.",solution:`def word_stats(filename):
    with open(filename, 'r') as f:
        words = [w.strip('.,!?:;"()') for w in f.read().split()]
        words = [w for w in words if w]
        if words:
            print('Shortest:', min(words, key=len))
            print('Longest:', max(words, key=len))
        else:
            print('File is empty')`,markingScheme:"1 Mark for cleaning words, 1 Mark for min(..., key=len), 1 Mark for max(..., key=len)."},{qNo:8,marks:3,question:"Write a function count_this_these(filename) that counts occurrences of words 'this' and 'these' (case-insensitive).",solution:`def count_this_these(filename):
    count = 0
    with open(filename, 'r') as f:
        for word in f.read().split():
            if word.strip('.,!?:;"').lower() in ('this', 'these'):
                count += 1
    return count`,markingScheme:"1 Mark for reading words, 1 Mark for checking ('this', 'these') lowercase, 1 Mark for return count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:"Write a Python program with a function censor_words(src_file, dest_file, banned_list) that reads src_file and writes to dest_file, replacing every word present in banned_list with '****' while preserving line structure and punctuation.",solution:`def censor_words(src_file, dest_file, banned_list):
    banned_set = set(w.lower() for w in banned_list)
    with open(src_file, 'r') as fin, open(dest_file, 'w') as fout:
        for line in fin:
            words = line.split()
            censored_line = []
            for w in words:
                clean = w.strip('.,!?:;"()[]{}').lower()
                if clean in banned_set:
                    # Replace keeping trailing punctuation
                    trail = w[len(clean):] if w.lower().startswith(clean) else ''
                    censored_line.append('****' + trail)
                else:
                    censored_line.append(w)
            fout.write(' '.join(censored_line) + '\\n')`,markingScheme:"2 Marks for banned_set and line iteration, 2 Marks for checking word match, 2 Marks for writing censored line with line breaks."}]}]}],Z=[{id:1,question:"Text File Handling Exam Blueprint Strategy Question 1: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:2,question:"Text File Handling Exam Blueprint Strategy Question 2: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:3,question:"Text File Handling Exam Blueprint Strategy Question 3: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:4,question:"Text File Handling Exam Blueprint Strategy Question 4: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:5,question:"Text File Handling Exam Blueprint Strategy Question 5: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:6,question:"Text File Handling Exam Blueprint Strategy Question 6: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:7,question:"Text File Handling Exam Blueprint Strategy Question 7: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:8,question:"Text File Handling Exam Blueprint Strategy Question 8: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:9,question:"Text File Handling Exam Blueprint Strategy Question 9: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:10,question:"Text File Handling Exam Blueprint Strategy Question 10: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:11,question:"Text File Handling Exam Blueprint Strategy Question 11: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:12,question:"Text File Handling Exam Blueprint Strategy Question 12: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:13,question:"Text File Handling Exam Blueprint Strategy Question 13: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:14,question:"Text File Handling Exam Blueprint Strategy Question 14: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:15,question:"Text File Handling Exam Blueprint Strategy Question 15: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:16,question:"Text File Handling Exam Blueprint Strategy Question 16: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:17,question:"Text File Handling Exam Blueprint Strategy Question 17: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:18,question:"Text File Handling Exam Blueprint Strategy Question 18: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:19,question:"Text File Handling Exam Blueprint Strategy Question 19: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:20,question:"Text File Handling Exam Blueprint Strategy Question 20: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:21,question:"Text File Handling Exam Blueprint Strategy Question 21: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:22,question:"Text File Handling Exam Blueprint Strategy Question 22: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:23,question:"Text File Handling Exam Blueprint Strategy Question 23: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:24,question:"Text File Handling Exam Blueprint Strategy Question 24: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:25,question:"Text File Handling Exam Blueprint Strategy Question 25: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."}],J=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: TEXT FILE HANDLING (SAMPLE QUESTION PAPERS)\r
===================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
STRUCTURE OF EACH 20-MARK SET:\r
- Section A: 4 Questions x 1 Mark = 4 Marks (MCQs, conceptual checks)\r
- Section B: 2 Questions x 2 Marks = 4 Marks (Tracing, short answer, bug fixes)\r
- Section C: 2 Questions x 3 Marks = 6 Marks (Algorithms, word/vowel counts)\r
- Section D: 1 Question x 6 Marks = 6 Marks (Comprehensive modular program)\r
\r
CRITICAL RULES FOR TEXT FILES:\r
1. 'r' is default mode; FileNotFoundError occurs if file is missing.\r
2. 'w' creates or truncates the file to 0 bytes.\r
3. 'a' appends data to the end without truncation.\r
4. seek(offset, 0) moves from beginning. In text mode, non-zero offsets from current/end are invalid.\r
5. tell() returns the integer byte position of the file pointer.\r
6. 'with open(...) as f:' ensures deterministic file closure.\r
`;function ee(){const[a,d]=m.useState(1),[l,u]=m.useState({}),[s,h]=m.useState(2700),[o,x]=m.useState(!1);m.useEffect(()=>{let t=null;return o&&s>0?t=setInterval(()=>{h(n=>n-1)},1e3):s===0&&x(!1),()=>clearInterval(t)},[o,s]);const g=b.find(t=>t.setId===a)||b[0],f=t=>{u(n=>({...n,[t]:!n[t]}))},w=()=>{x(!1),h(2700)},y=t=>{const n=Math.floor(t/60),i=t%60;return`${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(S,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(S,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Text File Handling: Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(W,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(D,{className:`w-5 h-5 ${s<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${s<300?"text-rose-400":"text-amber-300"}`,children:y(s)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>x(!o),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:o?"Pause Timer":"Start Timer",children:o?e.jsx(H,{className:"w-4 h-4"}):e.jsx(U,{className:"w-4 h-4"})}),e.jsx("button",{onClick:w,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(L,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:b.map(t=>{const n=t.setId===a;return e.jsxs("button",{onClick:()=>{d(t.setId),u({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${n?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",t.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:t.title.split(":")[1]||t.title})]},t.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(z,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:g.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",g.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",g.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:g.sections.map((t,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:t.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[t.questions.length," ",t.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:t.questions.map(i=>{const p=`${g.setId}_${i.qNo}`,r=!!l[p];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",i.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:i.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",i.marks," ",i.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>f(p),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:r?"Hide Model Solution":"View Solution & Marking Scheme"}),r?e.jsx(Q,{className:"w-3.5 h-3.5"}):e.jsx(G,{className:"w-3.5 h-3.5"})]}),r&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:i.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:i.markingScheme})]})]})]})]},i.qNo)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(q,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(v,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:J})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(M,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(N,{questions:Z})]})]})}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));export{oe as T,re as a,ae as b};
