import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as c}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as p}from"./FAQTemplate-16IfroqC.js";import{P as h}from"./PlainTextPrint-C6NaUtnE.js";import{a1 as f,D as m,f as u,g as x,F as w,P as b,bB as g}from"./vendor-icons-JkhsCBm6.js";const y=[{id:1,question:"Which statement best describes the purpose of a master reference Python laboratory script in CBSE Class 12 CS?",options:["It replaces reading textbooks entirely","It consolidates all required syllabus operations (modes, reading, writing, seeking, algorithms) into an executable reference file","It is only used during theoretical exams","It converts Python 2 code to Python 3"],correctAnswer:1,explanation:"A master reference lab file brings together standard operations, demonstrating syntax and expected console outputs in one place.",hint:"Consolidates all syllabus operations."},{id:2,question:"When downloading a `.py` script for local execution, which Python version is recommended for CBSE Class 12 CS (083)?",options:["Python 2.7","Python 3.8 to 3.12+","Jython","IronPython"],correctAnswer:1,explanation:"CBSE Class 12 examinations test standard CPython 3.x syntax, built-ins, and standard libraries.",hint:"Modern Python 3."},{id:3,question:"Why is UTF-8 encoding explicitly specified when opening files in production Python scripts?",options:["It doubles the speed of disk drives","It guarantees consistent cross-platform character encoding between Windows, macOS, and Linux","It compresses text by 50%","It protects files with passwords"],correctAnswer:1,explanation:"Specifying `encoding='utf-8'` prevents operating system default codec mismatches (e.g. cp1252 on Windows vs utf-8 on Linux).",hint:"Cross-platform consistency."},{id:4,question:"Which built-in file attribute provides the string filename or path passed to open()?",options:["f.path","f.name","f.location","f.uri"],correctAnswer:1,explanation:"`f.name` returns the string filename or path associated with the open file handle.",hint:"f.name attribute."},{id:5,question:"Which method is the most memory-safe pattern when writing downloadable log exports?",options:["with open('log.txt', 'w') as f: f.write(data)","f = open('log.txt', 'w'); f.write(data)","f = open('log.txt', 'r+')","os.write_file('log.txt')"],correctAnswer:0,explanation:"The `with` statement ensures the file is closed and buffers are flushed even if errors interrupt writing.",hint:"with open() context manager."},{id:6,question:"What is the expected file size of an empty text file created via `open('empty.txt', 'w').close()`?",options:["0 bytes","1 byte","128 bytes","Depends on OS allocation block"],correctAnswer:0,explanation:"An empty file with no written characters has a logical length of 0 bytes.",hint:"Zero bytes."},{id:7,question:"Which standard Python module is used to check if a file exists on disk before opening?",options:["os.path (e.g. os.path.exists())","sys.file","math.check","io.exists()"],correctAnswer:0,explanation:"`os.path.exists(path)` or `pathlib.Path(path).exists()` verifies file existence.",hint:"os.path.exists."},{id:8,question:"What is returned by `os.path.getsize('doc.txt')`?",options:["Number of lines","Number of words","Total file size in bytes","File owner ID"],correctAnswer:2,explanation:"`os.path.getsize()` returns the size of a file in physical bytes.",hint:"File size in bytes."},{id:9,question:"Which mode must be used if you want to inspect a file's contents without modifying or truncating it?",options:["'w'","'a'","'r'","'w+'"],correctAnswer:2,explanation:"Mode `'r'` is read-only and leaves file content completely unchanged.",hint:"Read-only mode."},{id:10,question:`Assertion (A): Downloadable revision text notes provide an offline-first reference for students.
Reason (R): Plain text files require no specialized word processor and render across all devices.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Plain text files (.txt) are universally portable, lightweight, and readable on any operating system without software dependencies.",hint:"Universal plain text portability."},{id:11,question:"What does `sys.getsizeof()` measure compared to `os.path.getsize()`?",options:["sys.getsizeof measures in-memory Python object size; os.path.getsize measures disk file size in bytes","They are identical","sys.getsizeof is for directories only","os.path.getsize counts characters"],correctAnswer:0,explanation:"`sys.getsizeof()` inspects RAM memory consumed by a Python variable; `os.path.getsize()` measures physical disk bytes.",hint:"RAM size vs disk file size."},{id:12,question:"Which file extension is standard for Python source code documents?",options:[".txt",".py",".pyc",".ipynb"],correctAnswer:1,explanation:"`.py` is the official standard extension for Python source files.",hint:".py extension."},{id:13,question:"What character separates directories in file paths on Windows vs POSIX systems?",options:["Windows uses backslash (\\); POSIX uses forward slash (/)","Both use forward slash only","Both use colons","Windows uses semicolon"],correctAnswer:0,explanation:"Windows natively uses `\\` (though Python accepts `/`), while Linux/macOS use `/`.",hint:"Backslash vs forward slash."},{id:14,question:"How does Python handle raw string paths like `r'C:\\data\\notes.txt'`?",options:["Ignores backslashes as escape characters","Reverses the path string","Converts backslashes to periods","Raises SyntaxError"],correctAnswer:0,explanation:"Prefixing a string with `r` creates a raw string literal where backslashes are not treated as escape sequences.",hint:"Raw string literal."},{id:15,question:"Consider: `f = open('test.txt', 'w')`. What does `f.writable()` return?",options:["True","False","None","Raises AttributeError"],correctAnswer:0,explanation:"Since the file was opened in `'w'` mode, `f.writable()` evaluates to `True`.",hint:"True for write mode."},{id:16,question:"Why is it good practice to keep master reference scripts self-contained with a `__main__` entry point?",options:["It allows the file to be run directly as a script or imported as a module without side effects","It speeds up compilation","It is required for file I/O","It prevents garbage collection"],correctAnswer:0,explanation:"`if __name__ == '__main__':` ensures demonstration code only executes when run as a standalone script.",hint:"if __name__ == '__main__'."},{id:17,question:"What happens if a text file contains non-ASCII characters like emojis and is read with `open('f.txt', encoding='ascii')`?",options:["Emojis are translated to text","Raises UnicodeDecodeError","Characters are skipped silently","File is erased"],correctAnswer:1,explanation:"ASCII only defines codes 0-127; encountering multibyte characters under ASCII codec raises `UnicodeDecodeError`.",hint:"UnicodeDecodeError."},{id:18,question:"Which mode flag allows reading and writing simultaneously while starting at the end of the file?",options:["'r+'","'w+'","'a+'","'x+'"],correctAnswer:2,explanation:"Mode `'a+'` opens for reading and appending; writes go to EOF and reads can reposition with `seek()`.",hint:"'a+' mode."},{id:19,question:"What does `f.fileno()` return for an open file object?",options:["The integer OS file descriptor","The line count","The file size","The mode string"],correctAnswer:0,explanation:"`f.fileno()` returns the low-level integer file descriptor assigned by the operating system kernel.",hint:"Low-level OS descriptor."},{id:20,question:"How can you read a text file into a single string while ensuring proper closure in one line?",options:["data = open('f.txt').read()","with open('f.txt') as f: data = f.read()","data = f.read(open('f.txt'))","read_file('f.txt')"],correctAnswer:1,explanation:"Using the `with` statement ensures the file descriptor is released immediately upon exiting the block.",hint:"with statement is safest."},{id:21,question:"In Python, which function from the `shutil` module copies a file from source to destination?",options:["shutil.copyfile(src, dst)","shutil.move(src, dst)","shutil.transfer(src, dst)","shutil.clone(src, dst)"],correctAnswer:0,explanation:"`shutil.copyfile(src, dst)` copies file content directly between two paths.",hint:"copyfile function."},{id:22,question:`Assertion (A): Downloadable master scripts in educational platforms provide repeatable lab environments.
Reason (R): Students can execute, modify, and observe tracing output locally on their own IDLE or VS Code setups.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Local execution reinforces classroom theory with immediate hands-on validation in IDLE or terminal.",hint:"Hands-on local experimentation."},{id:23,question:"What does `f.isatty()` return for a standard disk file handle?",options:["True","False","None","Raises AttributeError"],correctAnswer:1,explanation:"`isatty()` returns True only for terminal/console streams; for disk files, it returns `False`.",hint:"False for disk files."},{id:24,question:"What is the recommended tool in CBSE schools for running standard Class 12 Python programs?",options:["Python IDLE","Xcode","Eclipse","Android Studio"],correctAnswer:0,explanation:"Python IDLE is the standard, bundled development environment used in CBSE board practical examinations.",hint:"Python IDLE."},{id:25,question:"In CBSE board examination practical evaluations, how many marks are allocated to the Python file handling program?",options:["2 Marks","8 Marks","15 Marks","20 Marks"],correctAnswer:1,explanation:"In the 30-mark CBSE practical, the Python programming problem (typically File Handling or Stack) carries 8 Marks.",hint:"8 Marks in practical exam."}],A=`======================================================================\r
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
======================================================================`,n=`"""\r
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
`;function k(){const[s,r]=d.useState(!1),a=()=>{navigator.clipboard.writeText(n),r(!0),setTimeout(()=>r(!1),2e3)},o=()=>{const l=new Blob([n],{type:"text/x-python;charset=utf-8"}),i=URL.createObjectURL(l),t=document.createElement("a");t.href=i,t.download="text_file_handling_complete_master_lab.py",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(i)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · File Handling · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Master Text File Handling Script & Complete Revision Pack"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Equip your local workstation with the complete text file handling codebase. Download the executable Python laboratory script, inspect the full source code, and print out the consolidated offline revision guide."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400",children:e.jsx(f,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-sky-500/20 text-sky-300 text-xs font-mono rounded-full font-semibold",children:".py Executable"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Master Python Laboratory Script"}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:["Contains complete runnable demonstrations for file opening modes, ",e.jsx("code",{children:"read()"}),", ",e.jsx("code",{children:"readline()"}),", ",e.jsx("code",{children:"readlines()"}),", ",e.jsx("code",{children:"write()"}),", ",e.jsx("code",{children:"writelines()"}),", ",e.jsx("code",{children:"tell()"}),", ",e.jsx("code",{children:"seek()"}),", and all 5 standard board counting algorithms."]})]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:o,className:"flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all transform active:scale-95",children:[e.jsx(m,{size:15})," Download .py Script"]}),e.jsxs("button",{onClick:a,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[s?e.jsx(u,{size:15,className:"text-emerald-400"}):e.jsx(x,{size:15}),s?"Copied!":"Copy Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400",children:e.jsx(w,{size:24})}),e.jsx("span",{className:"px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-mono rounded-full font-semibold",children:".txt Printable Note"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:"Consolidated Revision Document"}),e.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"A clean, unformatted plain-text revision document summarizing access mode rules, method signatures, return types, common board exam traps, and the top 5 algorithmic code templates."})]}),e.jsx("div",{className:"pt-2",children:e.jsxs("a",{href:"#printable-doc",className:"inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold rounded-xl border border-amber-500/30 transition-all",children:[e.jsx(b,{size:15})," Jump to Printable Note"]})})]})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(g,{size:18})," Master Script Preview (text_file_handling_complete_master_lab.py)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Python 3.x Compliant"})]}),e.jsx("div",{className:"p-4 bg-slate-900 rounded-xl border border-slate-800 max-h-96 overflow-y-auto",children:e.jsx("pre",{className:"font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap",children:n})})]}),e.jsx(p,{title:"CBSE Class XII CS 083 · Topic 10 FAQs: Laboratory Environment & Master Reference",questions:y}),e.jsx("div",{id:"printable-doc",children:e.jsx(h,{content:A,title:"CBSE Class XII CS 083 – Module 1 Master Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Master Text Note",downloadFileName:"text_file_handling_master_revision.txt"})}),e.jsx(c,{note:"Save this master Python script on your pendrive or home laptop! Before the board exam, reviewing this one script and its 5 algorithmic blueprints will refresh 100% of the text file handling syllabus in under 15 minutes. — Sukanta Hui"})]})})}export{k as default};
