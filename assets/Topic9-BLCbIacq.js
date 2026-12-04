import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as t}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as n}from"./FAQTemplate-16IfroqC.js";import{P as i}from"./PlainTextPrint-C6NaUtnE.js";import{P as r}from"./PythonFileLoader-DZ61U3Y_.js";import{a_ as s,dH as a,L as o,F as l,ap as c,t as d,a9 as p}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const h=[{id:1,question:"In Python text file processing, why can't we directly 'insert' a word into the middle of a text file without overwriting subsequent characters?",options:["Because text files are sequential byte streams on disk","Because Python lacks string slicing","Because file systems forbid writing to files","Because of RAM limits"],correctAnswer:0,explanation:"Files on disk are linear byte streams; writing into the middle overwrites the existing bytes rather than shifting them right.",hint:"Sequential byte stream on disk."},{id:2,question:"What is the standard, safest technique in Python to replace words across an entire text file?",options:["Read file content into memory string, perform str.replace(), and rewrite file in 'w' mode (or write to temporary file)","Use seek() with -1 offset","Open file in 'r+' and call f.replace()","Call os.replace_word()"],correctAnswer:0,explanation:"Reading the text, replacing strings with `str.replace()`, and rewriting to disk or staging via a temp file is the standard pattern.",hint:"Read, replace, rewrite."},{id:3,question:"Which method in Python performs string replacement?",options:["s.change(old, new)","s.replace(old, new)","s.swap(old, new)","s.substitute(old, new)"],correctAnswer:1,explanation:"`str.replace(old, new)` returns a copy with all occurrences of substring `old` replaced by `new`.",hint:"replace method."},{id:4,question:"A CBSE practical question asks: 'Copy all lines from STORY.TXT to CLEAN.TXT, excluding any line that contains the word 'this' or 'that''. Which condition filters the lines?",options:["if 'this' not in line.lower() and 'that' not in line.lower(): fout.write(line)","if line.count('this') > 0: fout.write(line)","if line == 'this': fout.write(line)","fout.write(line.replace('this', ''))"],correctAnswer:0,explanation:"Checking `not in` for both words ensures only lines without 'this' and 'that' are copied to the output file.",hint:"not in condition for both."},{id:5,question:"Which module in Python's standard library provides atomic file renaming and removal for file replacement tasks?",options:["sys","os","filemgr","math"],correctAnswer:1,explanation:"The `os` module provides `os.remove()` and `os.rename()` / `os.replace()`.",hint:"os module."},{id:6,question:"What does `os.replace(src, dst)` do?",options:["Replaces a string inside a file","Atomically renames file src to dst, overwriting dst if it exists","Deletes both files","Compresses src into dst"],correctAnswer:1,explanation:"`os.replace(src, dst)` renames `src` to `dst` atomically, replacing `dst` if it already exists.",hint:"Atomic file renaming."},{id:7,question:"Consider: `text = 'Apple and Banana'.replace('a', '@')`. What is the value of `text`?",options:["'Apple @nd B@n@n@'","'Apple and Banana'","'@pple @nd B@n@n@'","'Apple and B@n@n@'"],correctAnswer:0,explanation:"Notice `'A'` is uppercase so it is untouched; lowercase `'a'` is replaced, resulting in `'Apple @nd B@n@n@'`.",hint:"Case-sensitive replacement."},{id:8,question:"How can case-insensitive word replacement be performed in Python without regular expressions?",options:["Tokenize words, compare lowercased versions, rebuild string, and write back","Use str.replace_ignore_case()","Open file with mode 'w+i'","Python does not support it"],correctAnswer:0,explanation:"Iterating through tokens or lines and testing `w.lower()` allows controlled case-insensitive replacement.",hint:"Token comparison and rebuild."},{id:9,question:"Assertion (A): Opening a file in `'r+'` mode and calling `f.write(new_text)` will shift subsequent existing text to the right.\nReason (R): Text files dynamically expand memory when new characters are inserted.",options:["Both A and R are true","Both A and R are false","A is true but R is false","A is false but R is true"],correctAnswer:1,explanation:"Both statements are false: `'r+'` overwrites bytes in place over existing data and does not shift text.",hint:"Overwrites in place without shifting."},{id:10,question:"What happens if `new_text` is shorter than `old_text` when doing an in-place `'r+'` write?",options:["Trailing characters of the previous text remain visible in the file","The file is truncated automatically","The OS pads with spaces","Raises ValueError"],correctAnswer:0,explanation:"Writing shorter strings leaves remaining trailing characters intact unless explicitly truncated with `f.truncate()`.",hint:"Trailing characters linger."},{id:11,question:"Which method truncates an open file to its current file pointer position?",options:["f.truncate()","f.cut()","f.slice()","f.trim()"],correctAnswer:0,explanation:"`f.truncate()` reduces the file size to the specified byte offset (or current pointer if omitted).",hint:"truncate method."},{id:12,question:"Consider the code:\n```python\nwith open('notes.txt', 'r') as fin, open('temp.txt', 'w') as fout:\n    for line in fin:\n        fout.write(line.replace('Barrackpore', 'Kolkata'))\n```\nWhat does this achieve?",options:["Updates notes.txt directly","Creates temp.txt where every occurrence of 'Barrackpore' is replaced with 'Kolkata'","Deletes notes.txt","Counts occurrences of Kolkata"],correctAnswer:1,explanation:"It streams lines from `notes.txt`, performs string substitution, and writes the updated lines into `temp.txt`.",hint:"Writes replaced text to temp.txt."},{id:13,question:"In the staging file replacement pattern, what two OS operations finalize the update of `original.txt` from `temp.txt`?",options:["os.remove('original.txt') followed by os.rename('temp.txt', 'original.txt')","os.copy('temp.txt', 'original.txt')","os.delete() and os.create()","os.sync() only"],correctAnswer:0,explanation:"Removing the original file and renaming the staging file is the standard cross-platform update recipe.",hint:"remove original, rename temp."},{id:14,question:"How do you find the line number where the word 'CRITICAL' first appears in `system.log`?",options:["for idx, line in enumerate(f, start=1): if 'CRITICAL' in line: return idx","f.find('CRITICAL')","f.index('CRITICAL')","enumerate(f.read())"],correctAnswer:0,explanation:"`enumerate(f, start=1)` yields 1-based line numbers alongside line strings, allowing immediate return upon match.",hint:"enumerate with start=1."},{id:15,question:"What does `str.find(sub)` return if the substring `sub` is not found?",options:["0","-1","None","Raises ValueError"],correctAnswer:1,explanation:"`str.find()` returns `-1` if the target substring does not exist.",hint:"Returns -1 on failure."},{id:16,question:"What does `str.index(sub)` do if the substring `sub` is not found?",options:["Returns -1","Returns None","Raises ValueError","Returns False"],correctAnswer:2,explanation:"Unlike `find()`, `str.index()` raises a `ValueError` when the substring is missing.",hint:"Raises ValueError on failure."},{id:17,question:"Which approach is most efficient to replace words in a 5 MB file?",options:["with open('f.txt', 'r') as f: c = f.read().replace('old', 'new'); with open('f.txt', 'w') as f: f.write(c)","Byte by byte search using f.read(1)","Rebooting computer","Calling f.seek(1000)"],correctAnswer:0,explanation:"For small-to-medium files (5 MB), reading full content into RAM string, replacing, and rewriting is fast and simple.",hint:"Read into memory, replace, rewrite."},{id:18,question:"What is the return type of `str.replace()`?",options:["None (modifies in place)","A new string with replacements","A list of strings","An integer count"],correctAnswer:1,explanation:"Strings are immutable in Python; `replace()` returns a brand new string.",hint:"Strings are immutable."},{id:19,question:`Assertion (A): Strings in Python cannot be modified in-place inside file streams.
Reason (R): Python string objects are immutable data structures.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Because Python strings cannot be mutated in place, string methods always generate new string objects.",hint:"String immutability."},{id:20,question:"What does `s.replace('Python', 'Java', 1)` do?",options:["Replaces all occurrences","Replaces only the first occurrence of 'Python'","Replaces starting from index 1","Raises TypeError"],correctAnswer:1,explanation:"The optional third argument specifies `count`, limiting replacements to the first `count` occurrences.",hint:"Optional max count parameter."},{id:21,question:"Consider: `line = 'This is a test'`. Executing `' '.join(['THAT' if w == 'This' else w for w in line.split()])` produces what?",options:["'THAT is a test'","'This is a test'","'THATisatest'","['THAT', 'is', 'a', 'test']"],correctAnswer:0,explanation:"List comprehension replaces exact token 'This' with 'THAT' and joins with spaces.",hint:"Token replacement."},{id:22,question:"A CBSE question asks: 'Write a program to copy all lines not starting with '#' from config.txt to clean.txt'. What condition is used?",options:["if not line.strip().startswith('#'): fout.write(line)","if line[0] != '#': fout.write(line)","if '#' not in line: fout.write(line)","fout.write(line - '#')"],correctAnswer:0,explanation:"`line.strip().startswith('#')` cleanly detects comments while ignoring leading whitespace.",hint:"strip().startswith('#')."},{id:23,question:"What is the effect of calling `os.remove('missing_file.txt')`?",options:["Creates missing_file.txt","Raises FileNotFoundError","Returns False silently","Empties the directory"],correctAnswer:1,explanation:"Attempting to delete a non-existent file raises `FileNotFoundError`.",hint:"FileNotFoundError on remove."},{id:24,question:"Why is a temporary file pattern preferred over direct in-memory rewrite when processing massive multi-gigabyte files?",options:["It prevents loading the entire multi-gigabyte file into RAM, streaming line-by-line instead","It makes disks run cooler","It avoids needing open()","It compresses text automatically"],correctAnswer:0,explanation:"Streaming line-by-line from source to temporary file maintains a constant O(1) RAM footprint.",hint:"Constant O(1) memory footprint."},{id:25,question:"In a CBSE 3-mark question: 'Write a function REMOVE_WORD(fname, word) to remove all occurrences of word from fname'. What is the most concise solution?",options:["with open(fname, 'r') as f: txt = f.read(); with open(fname, 'w') as f: f.write(txt.replace(word, ''))","f.remove(word)","with open(fname) as f: f.delete(word)","os.remove_word(fname, word)"],correctAnswer:0,explanation:"Reading the content string, applying `.replace(word, '')`, and rewriting the file in `'w'` mode is the standard full-credit CBSE solution.",hint:"Read, replace with empty string, rewrite."}],f=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 9: WORD SEARCH AND FILE CONTENT REPLACEMENT ALGORITHMS\r
======================================================================\r
\r
1. WHY DIRECT IN-PLACE INSERTION/DELETION IS IMPOSSIBLE\r
   - Disk files are linear, contiguous streams of bytes.\r
   - Writing into the middle of an open file overwrites existing bytes.\r
   - To insert or delete text without overwriting adjacent data, the remaining\r
     bytes must be shifted, or the file must be rewritten.\r
\r
2. CORE ALGORITHM 1: IN-MEMORY STRING REPLACEMENT (FOR MODERATE FILES)\r
   def replace_text(filename, old_word, new_word):\r
       # Step 1: Read all content\r
       with open(filename, 'r', encoding='utf-8') as f:\r
           content = f.read()\r
       \r
       # Step 2: Perform string substitution\r
       updated_content = content.replace(old_word, new_word)\r
       \r
       # Step 3: Rewrite file in 'w' mode\r
       with open(filename, 'w', encoding='utf-8') as f:\r
           f.write(updated_content)\r
\r
3. CORE ALGORITHM 2: LINE FILTERING & COPYING (CBSE PRACTICAL FAVORITE)\r
   # Copy lines excluding lines containing 'this' or 'that'\r
   def filter_copy(source_file, target_file):\r
       with open(source_file, 'r', encoding='utf-8') as fin, \\\r
            open(target_file, 'w', encoding='utf-8') as fout:\r
           for line in fin:\r
               lower_line = line.lower()\r
               if 'this' not in lower_line and 'that' not in lower_line:\r
                   fout.write(line)\r
\r
4. CORE ALGORITHM 3: STREAMING REPLACEMENT VIA TEMPORARY FILE (LARGE FILES)\r
   import os\r
\r
   def replace_streaming(filename, old_word, new_word):\r
       temp_filename = "temp_" + filename\r
       with open(filename, 'r', encoding='utf-8') as fin, \\\r
            open(temp_filename, 'w', encoding='utf-8') as fout:\r
           for line in fin:\r
               fout.write(line.replace(old_word, new_word))\r
       \r
       # Atomic replacement\r
       os.remove(filename)\r
       os.rename(temp_filename, filename)\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,m=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 9: Word Search, Line Filtering, and File Replacement Laboratory\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
import os\r
\r
def setup_demo_files():\r
    content = (\r
        "This is line number 1 with some notes.\\n"\r
        "Python is powerful and easy to learn.\\n"\r
        "Remember that file handling is crucial for CBSE 083.\\n"\r
        "Practice coding daily at Barrackpore learning center.\\n"\r
        "This final line concludes the sample document.\\n"\r
    )\r
    with open("source_story.txt", "w", encoding="utf-8") as f:\r
        f.write(content)\r
\r
def search_word_positions(filename, target="is"):\r
    print(f"[*] Searching for word '{target}' with line tracking:")\r
    matches = []\r
    with open(filename, "r", encoding="utf-8") as f:\r
        for line_no, line in enumerate(f, start=1):\r
            words = line.split()\r
            for w_idx, w in enumerate(words, start=1):\r
                clean = w.strip(",.?!:;").lower()\r
                if clean == target.lower():\r
                    matches.append((line_no, w_idx, line.strip()))\r
    return matches\r
\r
def filter_out_words(source_file, dest_file, banned_words=("this", "that")):\r
    print(f"[*] Copying lines excluding banned words: {banned_words}...")\r
    copied_count = 0\r
    with open(source_file, "r", encoding="utf-8") as fin, open(dest_file, "w", encoding="utf-8") as fout:\r
        for line in fin:\r
            lower = line.lower()\r
            # If any banned word is in line, skip it\r
            if any(banned in lower for banned in banned_words):\r
                continue\r
            fout.write(line)\r
            copied_count += 1\r
    print(f"[+] Clean file '{dest_file}' created with {copied_count} lines.")\r
\r
def replace_in_file(filename, old_str, new_str):\r
    print(f"[*] Replacing '{old_str}' with '{new_str}' in '{filename}'...")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        text = f.read()\r
    updated = text.replace(old_str, new_str)\r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.write(updated)\r
    print(f"[+] Replacement successfully written to '{filename}'.")\r
\r
if __name__ == "__main__":\r
    setup_demo_files()\r
    print("=" * 60)\r
    print("1. SEARCHING FOR WORD OCCURRENCES")\r
    print("=" * 60)\r
    results = search_word_positions("source_story.txt", "is")\r
    for r in results:\r
        print(f"  Line {r[0]}, Word #{r[1]} -> '{r[2]}'")\r
\r
    print("\\n" + "=" * 60)\r
    print("2. COPYING WITH LINE EXCLUSION (FILTERING)")\r
    print("=" * 60)\r
    filter_out_words("source_story.txt", "clean_story.txt", banned_words=("this", "that"))\r
    print("[Cleaned File Content]:\\n" + open("clean_story.txt").read())\r
\r
    print("=" * 60)\r
    print("3. IN-PLACE FILE STRING REPLACEMENT")\r
    print("=" * 60)\r
    replace_in_file("clean_story.txt", "Barrackpore", "Barrackpore & Kolkata")\r
    print("[Updated Content]:\\n" + open("clean_story.txt").read())\r
`;function _(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · File Handling · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/30 text-xs font-semibold rounded-full",children:"Core Practical Program"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Word Search and File Content Replacement Algorithms"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Explore stream rewriting mechanics in Python. Master the CBSE practical requirement of copying files with word exclusions (e.g. filtering lines with 'this' or 'that') and implementing atomic file replacements via staging files."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-teal-500/20 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-400 flex items-center gap-2",children:[e.jsx(s,{size:18})," Pattern 1: Exclusion Line Filter (Practical Exam)"]}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Read lines sequentially from source file. If a banned word (e.g. 'this', 'that') exists in the line, discard it. Otherwise, write line to target destination."}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-teal-300 space-y-1",children:[e.jsx("p",{children:"if 'this' not in line and 'that' not in line:"}),e.jsx("p",{className:"pl-4",children:"fout.write(line)"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/20 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(a,{size:18})," Pattern 2: Atomic In-Memory Replacement"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Read the entire text string into RAM, perform ",e.jsx("code",{children:"str.replace(old, new)"}),", and rewrite to the target file in ",e.jsx("code",{children:"'w'"})," mode."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("p",{children:"text = fin.read().replace('was', 'is')"}),e.jsx("p",{children:"fout.write(text)"})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:18})," The Staging File Pattern (Safe Industrial Standard)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"Step 1: Stream to Temp"}),e.jsxs("p",{className:"text-slate-400",children:["Lines are read from ",e.jsx("code",{children:"data.txt"}),", modified, and written into a temporary file ",e.jsx("code",{children:"temp.txt"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-bold text-rose-300",children:"Step 2: Remove Original"}),e.jsxs("p",{className:"text-slate-400",children:["Once both handles close, delete the old file with ",e.jsx("code",{children:"os.remove('data.txt')"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"Step 3: Rename Temp"}),e.jsxs("p",{className:"text-slate-400",children:["Atomically promote the temp file: ",e.jsx("code",{children:"os.rename('temp.txt', 'data.txt')"}),"."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(l,{size:18,className:"text-sky-400"})," Search & Replacement Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"word_search_and_replacement_lab.py"})]}),e.jsx(r,{fileModule:m,title:"word_search_and_replacement_lab.py",highlightLines:[22,33,44,47]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(c,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Attempting to remove or rename files while their file handles are still open inside a ",e.jsx("code",{children:"with"})," block (causes ",e.jsx("code",{children:"PermissionError"})," on Windows)."]}),e.jsxs("li",{children:["• Expecting ",e.jsx("code",{children:"'r+'"})," write to push existing text forward instead of overwriting existing bytes."]}),e.jsxs("li",{children:["• Forgetting that ",e.jsx("code",{children:"replace()"})," is case-sensitive unless normalized."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(d,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Always perform ",e.jsx("code",{children:"os.remove()"})," and ",e.jsx("code",{children:"os.rename()"})," outside the ",e.jsx("code",{children:"with"})," blocks after files are guaranteed closed."]}),e.jsxs("li",{children:["• In line exclusion practicals, use ",e.jsx("code",{children:"line.lower()"})," for checking banned keywords."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:"os.replace(temp, target)"})," for atomic replacement on modern OS systems."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(p,{size:16})," CBSE Practical Examination Standard (Program #3 in Lab Manual)"]}),e.jsx("p",{children:`"Write a Python program to read lines from a text file STORY.TXT and copy those lines to CLEAN.TXT which do NOT contain the word 'this' or 'that'." This is an official CBSE suggested lab program worth 8 marks in the practical exam!`})]}),e.jsx(n,{title:"CBSE Class XII CS 083 · Topic 9 FAQs: Search & Replace Algorithms",questions:h}),e.jsx(i,{content:f,title:"CBSE Class XII CS 083 – Topic 9 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic9_search_replace.txt"}),e.jsx(t,{note:"Debangshu and Sachin: Pay close attention to Program #3 in your practical record book. The question says 'copy lines NOT containing this or that'. Notice how we use 'with open(src) as fin, open(dst, 'w') as fout:' to stream lines cleanly. Practice this script on your computers! — Sukanta Hui"})]})})}export{_ as default};
