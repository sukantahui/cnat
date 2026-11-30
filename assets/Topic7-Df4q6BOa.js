import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as r}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as n}from"./FAQTemplate-16IfroqC.js";import{P as a}from"./PlainTextPrint-C6NaUtnE.js";import{P as s}from"./PythonFileLoader-DZ61U3Y_.js";import{R as i,am as t,a as o,cy as d,t as l,a9 as c}from"./vendor-icons-C-6Ij7BC.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const p=[{id:1,question:"Why is updating a record in a binary file more challenging than simply appending a new record?",options:["Because the updated record may have a different serialized byte length than the original record","Because binary files cannot be opened in write mode","Because Python deletes the file automatically","Because pickle cannot overwrite integers"],correctAnswer:0,explanation:"If the new pickled record has more or fewer bytes than the original, in-place overwriting corrupts adjacent records or leaves trailing garbage bytes.",hint:"Variable serialized byte lengths."},{id:2,question:"What is the industry and CBSE recommended safest mechanism to update records in a binary file?",options:["The Temporary File Staging Pattern: read from source, write modified/unmodified records to temp.dat, then remove and rename","Rebooting the computer","Using mode 'w'","Calling f.update()"],correctAnswer:0,explanation:"Using a staging temporary file (`temp.dat`) guarantees 100% data integrity and handles arbitrary size changes safely.",hint:"Temporary file staging pattern."},{id:3,question:"Which Python standard library module provides `os.remove()` and `os.rename()` for the temporary file update pattern?",options:["sys","os","pickle","shutil"],correctAnswer:1,explanation:"The `os` module provides operating system filesystem primitives `os.remove()` and `os.rename()`.",hint:"os module."},{id:4,question:"In the temporary file update pattern, what must be done BEFORE calling `os.remove('student.dat')` and `os.rename('temp.dat', 'student.dat')`?",options:["Both source and destination file handles must be formally closed (f.close() or exit with block)","The computer must be restarted","f.seek(0) must be called","The file must be unpickled"],correctAnswer:0,explanation:"On Windows, attempting to remove or rename an open file raises `PermissionError: [WinError 32] The process cannot access the file because it is being used by another process`.",hint:"Files must be closed first."},{id:5,question:"Consider updating a student's marks in-place using mode `'rb+'`. How is the file pointer positioned back to the start of the matching record?",options:["By saving the byte position via `pos = f.tell()` before reading the record, then calling `f.seek(pos)` upon match","Calling f.seek(0)","Calling f.seek(-1)","Using f.rewind()"],correctAnswer:0,explanation:"Recording `pos = f.tell()` prior to `pickle.load(f)` captures the exact starting byte offset of that record.",hint:"Save pos = f.tell() before load."},{id:6,question:"What danger exists when doing in-place update with `'rb+'` if the updated record produces more bytes than the original?",options:["The new bytes overwrite and corrupt the header bytes of the subsequent student record!","The file doubles in size","Python refuses to run","No danger exists"],correctAnswer:0,explanation:"Overwriting in-place with a larger byte stream writes over the beginning bytes of the next record, ruining it.",hint:"Overwrites next record."},{id:7,question:"Why does the temporary file update pattern completely eliminate the byte-length corruption risk?",options:["Because records are sequentially rewritten from scratch into a fresh file stream","Because temp files are compressed","Because temp files ignore pickle","Because temp files have infinite size"],correctAnswer:0,explanation:"Each record is cleanly serialized into a brand new stream, regardless of whether it grew or shrank.",hint:"Clean sequential rewrite."},{id:8,question:`Assertion (A): The temporary file update pattern is the standard accepted solution in CBSE Class 12 board examinations.
Reason (R): It is simple, universally robust, and does not depend on fixed record byte lengths.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"CBSE marking schemes consistently award full marks for the clean temporary file replacement pattern.",hint:"Standard board solution."},{id:9,question:`Consider the code:
\`\`\`python
with open('stud.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
    try:
        while True:
            rec = pickle.load(fin)
            if rec['roll'] == 101:
                rec['marks'] = 98.5
            pickle.dump(rec, fout)
    except EOFError:
        pass
\`\`\`
What does \`temp.dat\` contain after this loop?`,options:["All records from stud.dat, with roll 101 updated to 98.5 marks","Only roll 101","Empty file","Only un-updated records"],correctAnswer:0,explanation:"Every record is dumped to `temp.dat`; for roll 101 the marks are modified before dumping.",hint:"All records copied with update."},{id:10,question:"In the temporary file update pattern, what happens if the target record to update is NOT found in the database?",options:["temp.dat contains identical records to original; original is safely replaced without changes","Raises FileNotFoundError","Original file is deleted without replacement","Crashes Python"],correctAnswer:0,explanation:"If no match occurs, `temp.dat` is an exact clone of the original file; reporting 'Record not found' alerts the user.",hint:"Safe clone if not found."},{id:11,question:"What should be done with `temp.dat` if `fin` could not be opened because `student.dat` was missing?",options:["Never create temp.dat if student.dat is missing","Rename temp.dat anyway","Delete the disk","Ignore"],correctAnswer:0,explanation:"Verify `os.path.exists('student.dat')` before creating the temporary file.",hint:"Verify existence first."},{id:12,question:"What does `os.remove('student.dat')` do?",options:["Deletes student.dat from disk","Clears RAM memory","Closes the file handle","Renames the file"],correctAnswer:0,explanation:"`os.remove()` deletes the specified file from secondary storage.",hint:"Deletes file."},{id:13,question:"What does `os.rename('temp.dat', 'student.dat')` do?",options:["Renames temp.dat to student.dat","Creates a copy","Deletes temp.dat","Opens the file in editor"],correctAnswer:0,explanation:"`os.rename(src, dst)` changes the name of `temp.dat` to `student.dat`.",hint:"Renames file."},{id:14,question:"What exception is raised if `os.rename('temp.dat', 'student.dat')` is called while `student.dat` still exists on Windows?",options:["FileExistsError","ValueError","KeyError","None"],correctAnswer:0,explanation:"On Windows, `os.rename()` fails if destination already exists; calling `os.remove(dst)` first or using `os.replace()` resolves this.",hint:"Must remove destination first on Windows."},{id:15,question:"Which function in Python 3.3+ performs an atomic rename, overwriting the destination file if it exists without needing explicit `os.remove()`?",options:["os.replace('temp.dat', 'student.dat')","os.swap()","os.overwrite()","os.move_force()"],correctAnswer:0,explanation:"`os.replace(src, dst)` atomically renames `src` to `dst`, overwriting `dst` cross-platform.",hint:"os.replace atomic rename."},{id:16,question:"Consider: `f = open('data.dat', 'rb+')`. How do you update the marks of student 101 in-place?",options:["pos = f.tell(); rec = pickle.load(f); if rec['roll'] == 101: rec['marks'] = 99; f.seek(pos); pickle.dump(rec, f)","pickle.dump(rec, f)","f.write(99)","f.update(101, 99)"],correctAnswer:0,explanation:"Recording `pos = f.tell()`, then rewinding `f.seek(pos)` and dumping updates the record in-place.",hint:"pos = tell, seek(pos), dump."},{id:17,question:"In a CBSE 3-mark practical question: 'Write a function update_marks(roll, new_marks) to update marks in student.dat'. How many marks are awarded for correctly rewriting the file?",options:["1 mark","0 marks","Full 3 marks","1/2 mark"],correctAnswer:0,explanation:"The file update logic (temporary file or in-place seek) carries 1 full mark in the marking rubric.",hint:"Update logic carries 1 mark."},{id:18,question:"Why is `with open(...) as fin, open(...) as fout:` especially helpful during updates?",options:["It opens both the source and temporary files simultaneously and guarantees both are closed upon block exit","It merges the files automatically","It converts files to JSON","It encrypts the records"],correctAnswer:0,explanation:"Dual context managers guarantee that both handles are released before any `os.remove` or `os.rename` calls.",hint:"Guarantees both closed."},{id:19,question:"What happens if a program crashes in the middle of writing `temp.dat` during an update?",options:["The original file student.dat remains completely untouched and safe!","Both files are destroyed","The computer halts","RAM is erased"],correctAnswer:0,explanation:"Because `student.dat` is not touched until `temp.dat` is complete, crashes never corrupt the original database.",hint:"Original remains safe."},{id:20,question:"Assertion (A): In-place updating with `'rb+'` is only 100% safe when the updated record byte length is identical to the original.\nReason (R): Any difference in serialized byte count causes truncation gaps or adjacent record corruption.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"In-place overwriting requires identical byte counts; otherwise staging files must be used.",hint:"Exact byte match required for in-place."},{id:21,question:"Consider: `rec['marks'] += 5`. What does this line do?",options:["Increments student's existing marks by 5 (e.g. grace marks)","Sets marks to 5","Deletes marks","Raises TypeError"],correctAnswer:0,explanation:"In-place addition `+=` adds 5 to the current value of `marks`.",hint:"Increment by 5."},{id:22,question:"What message should be displayed if the user requests an update for a non-existent roll number?",options:["'Record Not Found! No updates made.'","Raise ZeroDivisionError","Create dummy student","No message needed"],correctAnswer:0,explanation:"Clear feedback informs the user that the requested key was not present in the database.",hint:"Not found feedback."},{id:23,question:"Can a student's name be updated along with marks?",options:["Yes, any dictionary field can be modified before dumping to the temporary file","No, names are permanent","Only numbers can be updated","Only roll numbers"],correctAnswer:0,explanation:"Any key in the dictionary record can be updated before serialization.",hint:"Any dictionary key."},{id:24,question:"What is the return value of `os.remove('file.dat')`?",options:["None","Boolean True","0","Deleted file size"],correctAnswer:0,explanation:"`os.remove()` returns `None` upon successful deletion.",hint:"Returns None."},{id:25,question:"In CBSE board examinations, which algorithm guarantees maximum marks for file update questions?",options:["The Temporary File Staging Pattern (temp.dat + os.remove + os.rename)","Direct string slicing","Deleting the file and re-entering from keyboard","Using SQL inside Python"],correctAnswer:0,explanation:"The temporary file staging pattern is universally recognized and awarded maximum marks by CBSE evaluators.",hint:"Temporary file staging pattern."}],m=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 7: UPDATING RECORDS IN BINARY FILES - TEMPORARY FILE STAGING\r
======================================================================\r
\r
1. WHY THE TEMPORARY FILE PATTERN IS THE GOLD STANDARD\r
   - Serialized pickle records have variable byte lengths.\r
   - If an updated record has a different byte size, in-place overwriting ('rb+')\r
     will corrupt the following record or leave trailing garbage bytes.\r
   - Staging through 'temp.dat' guarantees 100% data integrity!\r
\r
2. STEP-BY-STEP ALGORITHM (CBSE BOARD BLUEPRINT)\r
   Step 1: Open 'student.dat' in 'rb' mode and 'temp.dat' in 'wb' mode.\r
   Step 2: Read records one by one using pickle.load(fin) in a try-while-except EOFError loop.\r
   Step 3: If record matches target roll number:\r
           - Update the required field (e.g. rec['marks'] = new_marks).\r
           - Set found = True.\r
   Step 4: Dump the record (whether updated or unchanged) into 'temp.dat'.\r
   Step 5: Catch EOFError and CLOSE BOTH FILES (exiting 'with' block).\r
   Step 6: If found is True:\r
           - os.remove('student.dat')\r
           - os.rename('temp.dat', 'student.dat')\r
           - Print "Record updated successfully."\r
           Else:\r
           - os.remove('temp.dat')  # Clean up staging file\r
           - Print "Record not found."\r
\r
3. CRITICAL WINDOWS WARNING\r
   - Never call os.remove() or os.rename() inside the 'with' block!\r
   - On Windows, open file locks cause:\r
     PermissionError: [WinError 32] The process cannot access the file.\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,u=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 7: Binary File Record Updating Laboratory (Temporary File Pattern)\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
import pickle\r
import os\r
\r
def setup_update_database(filename="students_update.dat"):\r
    records = [\r
        {"roll": 101, "name": "Mamata", "marks": 91.0},\r
        {"roll": 102, "name": "Mahima", "marks": 88.5},\r
        {"roll": 103, "name": "Susmita", "marks": 94.0}\r
    ]\r
    with open(filename, "wb") as f:\r
        for r in records:\r
            pickle.dump(r, f)\r
    print(f"[+] Initialized '{filename}' with records: {records}\\n")\r
\r
def update_student_marks(filename, target_roll, new_marks):\r
    print("=" * 65)\r
    print(f"UPDATING RECORD: Roll {target_roll} -> New Marks: {new_marks}")\r
    print("=" * 65)\r
    \r
    temp_filename = "temp_" + filename\r
    found = False\r
    \r
    # Step 1 & 2: Process through temporary staging file\r
    with open(filename, "rb") as fin, open(temp_filename, "wb") as fout:\r
        try:\r
            while True:\r
                rec = pickle.load(fin)\r
                if rec["roll"] == target_roll:\r
                    old_marks = rec["marks"]\r
                    rec["marks"] = new_marks\r
                    found = True\r
                    print(f"[+] Updated Roll {target_roll} ({rec['name']}): {old_marks} -> {new_marks}")\r
                # Dump every record (modified or unmodified) to temp file\r
                pickle.dump(rec, fout)\r
        except EOFError:\r
            pass\r
            \r
    # Step 3: Atomic file replacement OUTSIDE with block\r
    if found:\r
        os.remove(filename)\r
        os.rename(temp_filename, filename)\r
        print(f"[+] Database '{filename}' updated successfully!")\r
    else:\r
        if os.path.exists(temp_filename):\r
            os.remove(temp_filename)\r
        print(f"[-] Record with Roll {target_roll} not found. No changes made.")\r
\r
def display_database(filename):\r
    print("\\n[*] CURRENT DATABASE CONTENTS:")\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                rec = pickle.load(f)\r
                print(f"    Roll {rec['roll']} | {rec['name']:<10} | Marks: {rec['marks']}")\r
        except EOFError:\r
            pass\r
\r
if __name__ == "__main__":\r
    db = "students_update.dat"\r
    setup_update_database(db)\r
    display_database(db)\r
    \r
    # Successful update\r
    update_student_marks(db, 102, 95.0)\r
    display_database(db)\r
    \r
    # Attempt update on missing record\r
    update_student_marks(db, 999, 100.0)\r
`;function v(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Core CRUD Mutation"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Updating Records in Binary Files: In-place Rewriting vs Temporary File Mechanism"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Master the art of modifying binary records safely. Understand why variable byte lengths make in-place overwriting perilous, and implement the bulletproof Temporary File Staging pattern using ",e.jsx("code",{children:"os.remove()"})," and ",e.jsx("code",{children:"os.rename()"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx(i,{size:18})," The 3-Step Staging Update Lifecycle"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-sky-300",children:"1. Stream & Mutate"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Open ",e.jsx("code",{children:"student.dat"})," in ",e.jsx("code",{children:"'rb'"})," and ",e.jsx("code",{children:"temp.dat"})," in ",e.jsx("code",{children:"'wb'"}),". Read records sequentially, update the target record, and write all records into ",e.jsx("code",{children:"temp.dat"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"2. Close & Unlock"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Exit the ",e.jsx("code",{children:"with"})," block. Both file handles are formally closed, releasing OS kernel locks so Windows permits file renaming."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"3. Remove & Promote"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Execute ",e.jsx("code",{children:"os.remove('student.dat')"})," to delete the outdated file, then call ",e.jsx("code",{children:"os.rename('temp.dat', 'student.dat')"})," to promote the updated database."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-red-400 flex items-center gap-2",children:[e.jsx(t,{size:18})," In-Place 'rb+' Overwrite (High Risk)"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 leading-relaxed",children:[e.jsxs("li",{children:["• Requires saving ",e.jsx("code",{children:"pos = f.tell()"})," before every load."]}),e.jsxs("li",{children:["• If new record has more bytes, it ",e.jsx("strong",{className:"text-red-400",children:"overwrites the next record"}),"!"]}),e.jsx("li",{children:"• If new record has fewer bytes, trailing garbage bytes remain."})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(o,{size:18})," Temporary File Staging (100% Safe)"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 leading-relaxed",children:[e.jsx("li",{children:"• Serializes records cleanly into a fresh stream."}),e.jsx("li",{children:"• Completely immune to byte length variations."}),e.jsx("li",{children:"• If a power cut occurs during processing, original database remains safe."})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(d,{size:18,className:"text-purple-400"})," Binary Update Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"binary_update_records_lab.py"})]}),e.jsx(s,{fileModule:u,title:"binary_update_records_lab.py",highlightLines:[29,31,35,41,42]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(t,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Calling ",e.jsx("code",{children:"os.remove()"})," inside the ",e.jsx("code",{children:"with"})," block (causes ",e.jsx("code",{children:"PermissionError"})," on Windows)."]}),e.jsxs("li",{children:["• Forgetting to dump the unmodified records into ",e.jsx("code",{children:"temp.dat"}),", accidentally deleting all other students!"]}),e.jsxs("li",{children:["• Not removing ",e.jsx("code",{children:"temp.dat"})," if the student was not found."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(l,{size:16})," Pro Tips"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Remember the golden rule: dump ",e.jsx("strong",{children:"every record"})," to ",e.jsx("code",{children:"temp.dat"}),", modifying only the target."]}),e.jsxs("li",{children:["• Always perform file operations (",e.jsx("code",{children:"remove"}),", ",e.jsx("code",{children:"rename"}),") outside the ",e.jsx("code",{children:"with"})," block."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:"os.replace(temp, orig)"})," if you want a one-step atomic rename."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(c,{size:16})," CBSE Practical Exam Standard (Program #6 in Lab Manual)"]}),e.jsxs("p",{children:['"Write a function to update the marks of a student given the roll number in a binary file ',e.jsx("code",{children:"STUDENT.DAT"}),'." Evaluators look for: 1) opening temp file, 2) copying and modifying, 3) ',e.jsx("code",{children:"os.remove()"}),", and 4) ",e.jsx("code",{children:"os.rename()"}),"."]})]}),e.jsx(n,{title:"CBSE Class XII CS 083 · Topic 7 FAQs: Updating Binary Records",questions:p}),e.jsx(a,{content:m,title:"CBSE Class XII CS 083 – Topic 7 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic7_binary_update.txt"}),e.jsx(r,{note:"Susmita, Sachin, and Debangshu: Make sure you never forget to dump the UNMODIFIED records into temp.dat! If you only dump the updated record, all other students disappear from your database. Look at line 35 of the laboratory code: pickle.dump(rec, fout) executes for EVERY iteration! — Sukanta Hui"})]})})}export{v as default};
