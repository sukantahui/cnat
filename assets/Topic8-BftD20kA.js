import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as t}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as r}from"./FAQTemplate-16IfroqC.js";import{P as n}from"./PlainTextPrint-C6NaUtnE.js";import{P as s}from"./PythonFileLoader-DZ61U3Y_.js";import{d_ as i,T as o,ap as a,t as l,a9 as d}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const c=[{id:1,question:"How does record deletion operate in a sequential binary file in Python?",options:["By calling f.delete(record_id)","By copying all records to a temporary file EXCEPT the target record to be deleted, then replacing original with temp","By replacing the record bytes with spaces","By setting record = None inside the file"],correctAnswer:1,explanation:"Files do not support shrinking middle bytes; copying valid records while skipping the target to a temporary file is the standard deletion algorithm.",hint:"Copy valid records and skip target."},{id:2,question:"In the temporary file deletion algorithm, what condition decides whether a record is written to `temp.dat`?",options:["if rec['roll'] != target_roll: pickle.dump(rec, fout)","if rec['roll'] == target_roll: pickle.dump(rec, fout)","if rec['marks'] == 0: pickle.dump(rec, fout)","if len(rec) > 0: pickle.dump(rec, fout)"],correctAnswer:0,explanation:"If `rec['roll'] != target_roll`, the record is preserved; the matching record is simply skipped.",hint:"if not equal to target, write."},{id:3,question:"What happens to the targeted record that was skipped during copying to `temp.dat`?",options:["It remains in student.dat until student.dat is deleted via os.remove(), thereby disappearing permanently","It is saved in recycle bin","It is converted to text","It is archived in virtual memory"],correctAnswer:0,explanation:"Because it was never written to `temp.dat`, deleting the old file and renaming `temp.dat` permanently purges the record.",hint:"Not written to temp, so purged."},{id:4,question:"What tracking variable is standard to verify if any record was actually deleted?",options:["A boolean flag: deleted = False (set to True when target is skipped)","An integer file descriptor","A string variable","A float percentage"],correctAnswer:0,explanation:"The `deleted` flag tracks whether any record was omitted, allowing an appropriate message if the target was missing.",hint:"deleted = False flag."},{id:5,question:"What should be done if `deleted == False` after reading all records to EOF?",options:["Delete student.dat anyway","Remove temp.dat and inform user: 'Record not found, deletion aborted'","Raise RuntimeError","Restart computer"],correctAnswer:1,explanation:"If no matching record was found, deleting the temporary file and leaving the original file intact avoids unnecessary disk rewrites.",hint:"Clean up temp and report not found."},{id:6,question:"Which module in the Python standard library provides `remove()` and `rename()`?",options:["sys","os","pickle","pathlib"],correctAnswer:1,explanation:"The `os` module provides filesystem manipulation functions.",hint:"os module."},{id:7,question:"What error occurs on Windows if `os.remove('student.dat')` is called inside the `with` block?",options:["PermissionError: [WinError 32] The process cannot access the file because it is being used by another process","FileNotFoundError","EOFError","ModeError"],correctAnswer:0,explanation:"Windows locks open files, preventing deletion while active handles exist.",hint:"PermissionError."},{id:8,question:"Assertion (A): Deleting a record in binary files cannot be done using `f.seek()` in-place.\nReason (R): Removing bytes from the middle of a disk file requires shifting all subsequent bytes backward to prevent corrupt gaps.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Operating systems do not support middle-file byte deletion without stream shifting.",hint:"Middle byte deletion requires shifting."},{id:9,question:`Consider the code:
\`\`\`python
with open('emp.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
    try:
        while True:
            rec = pickle.load(fin)
            if rec['empid'] != 105:
                pickle.dump(rec, fout)
    except EOFError:
        pass
\`\`\`
Which employee is excluded from \`temp.dat\`?`,options:["Employee with empid 105","All employees except 105","All employees","None"],correctAnswer:0,explanation:"Only records where `empid != 105` are dumped; employee 105 is omitted.",hint:"Excluded employee 105."},{id:10,question:"What is the final step to commit the deletion to disk?",options:["os.remove('emp.dat'); os.rename('temp.dat', 'emp.dat')","fout.flush() only","fin.close() only","pickle.dump(None, fout)"],correctAnswer:0,explanation:"Deleting the old database and renaming the temporary file commits the deletion.",hint:"remove original, rename temp."},{id:11,question:"In a CBSE 3-mark question: 'Write a function delete_student(roll) to delete student with roll number from student.dat'. What is the weightage of the file renaming step?",options:["1/2 mark to 1 mark","0 marks","Full 3 marks","1/4 mark"],correctAnswer:0,explanation:"CBSE marking schemes allocate 1/2 to 1 mark for the correct `os.remove` and `os.rename` commands.",hint:"Step marking awards rename."},{id:12,question:"How can multiple records matching a condition (e.g. `marks < 33`) be deleted simultaneously?",options:["By checking `if rec['marks'] >= 33: pickle.dump(rec, fout)` (skips all failing students)","By calling os.remove() inside the loop","By calling f.seek(0)","Multiple deletions are impossible"],correctAnswer:0,explanation:"Only writing records that satisfy `marks >= 33` skips and deletes all failing students in one pass.",hint:"Skip all failing students."},{id:13,question:"What happens if a user confirms deletion before execution (e.g. `confirm = input('Are you sure (y/n)?')`)?",options:["Good engineering practice: prevents accidental loss of data","Causes SyntaxError","Slows down execution","Forbidden by CBSE"],correctAnswer:0,explanation:"Interactive confirmation safeguards against unintentional destructive deletions.",hint:"Safeguard against data loss."},{id:14,question:"Consider: `os.path.exists('temp.dat')`. What does this return if `temp.dat` is on disk?",options:["True","False","None","Raises AttributeError"],correctAnswer:0,explanation:"`os.path.exists()` returns `True` if the file exists.",hint:"True if file exists."},{id:15,question:"What error occurs if `os.rename('temp.dat', 'student.dat')` is attempted when `temp.dat` was never created?",options:["FileNotFoundError","FileExistsError","EOFError","KeyError"],correctAnswer:0,explanation:"Renaming a non-existent source file raises `FileNotFoundError`.",hint:"FileNotFoundError."},{id:16,question:"How many times is `student.dat` read during the deletion process?",options:["Exactly once from byte 0 to EOF","Twice","10 times","Depends on number of records"],correctAnswer:0,explanation:"Linear streaming reads each record exactly once in a single sequential pass.",hint:"Single pass."},{id:17,question:`Assertion (A): Deleting records via temporary files maintains consistent O(1) RAM usage.
Reason (R): Records are streamed one-by-one from source to destination without loading the entire database into memory.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Streaming individual records keeps RAM consumption constant regardless of file size.",hint:"Constant O(1) memory footprint."},{id:18,question:"What happens if all student records in `student.dat` are deleted?",options:["temp.dat is an empty file (0 bytes), resulting in an empty student.dat after rename","File is corrupted","Raises ZeroDivisionError","Python deletes the directory"],correctAnswer:0,explanation:"Skipping all records produces an empty 0-byte file, representing a clean empty database.",hint:"Empty 0-byte database."},{id:19,question:"Can a deletion function return a count of deleted records?",options:["Yes, by incrementing a deleted_count variable whenever a record is skipped","No, return values are forbidden","Only boolean values","Only byte counts"],correctAnswer:0,explanation:"Returning `deleted_count` provides useful feedback to the caller.",hint:"Increment and return deleted count."},{id:20,question:"In a CBSE exam question: 'Delete all records where department is 'HR''. What is the skipping condition?",options:["if rec['department'].upper() != 'HR': pickle.dump(rec, fout)","if rec['department'] == 'HR': pickle.dump(rec, fout)","if 'HR' in rec: delete()","fout.write(rec - 'HR')"],correctAnswer:0,explanation:"Dumping only records where department is NOT 'HR' effectively deletes all HR employees.",hint:"Write non-HR records."},{id:21,question:"What is the consequence of forgetting `pickle.dump(rec, fout)` inside the `if` branch of the deletion loop?",options:["EVERY record is skipped, resulting in the entire database being emptied!","No consequence","Only one record deleted","SyntaxError"],correctAnswer:0,explanation:"Failing to write valid records causes all data to be lost upon file replacement.",hint:"Catastrophic total data loss."},{id:22,question:"Why is `import os` mandatory in binary file deletion scripts?",options:["To access os.remove() and os.rename() functions","To access pickle","To create folders","To speed up CPU"],correctAnswer:0,explanation:"`os.remove()` and `os.rename()` are defined in the `os` module.",hint:"Provides remove and rename."},{id:23,question:"Consider: `fout = open('temp.dat', 'wb')`. Why must mode be 'wb' and not 'ab'?",options:["Because temp.dat should always start fresh and empty for the new clean database","Because 'ab' is forbidden in Python","Because 'wb' is faster","Mode does not matter"],correctAnswer:0,explanation:"Using `'wb'` ensures any stale leftover data in `temp.dat` is wiped before copying.",hint:"Fresh empty staging file."},{id:24,question:"What should be printed if a deletion operation completes successfully?",options:["A clear confirmation: e.g. '[+] Record with Roll 101 successfully deleted.'","Blank line","Dump output","Binary bytes"],correctAnswer:0,explanation:"Clear confirmation enhances user experience and fulfills CBSE examination output requirements.",hint:"Confirmation message."},{id:25,question:"In CBSE Class 12 CS (083) practical syllabus, what program number is Record Deletion?",options:["Program #7 (Delete record from binary file)","Program #1","Program #25","Program #50"],correctAnswer:0,explanation:"Official CBSE suggested practical list designates Program #7 as binary record deletion.",hint:"Official CBSE Program #7."}],p=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 8: DELETING RECORDS IN BINARY FILES - TEMPORARY FILE PATTERN\r
======================================================================\r
\r
1. WHY DIRECT DELETION IS NOT POSSIBLE\r
   - Binary files are sequential byte streams.\r
   - Deleting a record in the middle would require shifting all subsequent bytes\r
     to fill the gap, which standard file I/O does not support natively.\r
   - Solution: The Temporary File Pattern.\r
\r
2. THE TEMPORARY FILE DELETION ALGORITHM\r
   Step 1: Open 'student.dat' in 'rb' mode (source) and 'temp.dat' in 'wb' mode.\r
   Step 2: Read records sequentially using pickle.load(fin) in a try-except EOFError loop.\r
   Step 3: If record['roll'] == target_roll:\r
           - DO NOT DUMP IT TO TEMP FILE! (Simply skip it).\r
           - Set deleted = True.\r
           Else:\r
           - pickle.dump(record, fout)  # Preserve all other records!\r
   Step 4: Close both files (exit 'with' block).\r
   Step 5: If deleted is True:\r
           - os.remove('student.dat')\r
           - os.rename('temp.dat', 'student.dat')\r
           - Print "Record deleted successfully."\r
           Else:\r
           - os.remove('temp.dat')\r
           - Print "Record not found. Deletion aborted."\r
\r
3. BEST PRACTICES FOR FULL BOARD MARKS\r
   - Import both 'pickle' and 'os'.\r
   - Ensure 'with' block closes files BEFORE os.remove / os.rename.\r
   - Track deletion status with a boolean flag.\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,m=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 8: Binary Record Deletion Laboratory (Temporary File Pattern)\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
import pickle\r
import os\r
\r
def setup_delete_database(filename="students_delete.dat"):\r
    records = [\r
        {"roll": 101, "name": "Mamata", "marks": 96.0},\r
        {"roll": 102, "name": "Mahima", "marks": 94.0},\r
        {"roll": 103, "name": "Susmita", "marks": 95.5},\r
        {"roll": 104, "name": "Debangshu", "city": "Barrackpore", "marks": 92.0}\r
    ]\r
    with open(filename, "wb") as f:\r
        for r in records:\r
            pickle.dump(r, f)\r
    print(f"[+] Initialized '{filename}' with {len(records)} records.\\n")\r
\r
def delete_student_record(filename, target_roll):\r
    print("=" * 65)\r
    print(f"DELETING RECORD: Roll Number = {target_roll}")\r
    print("=" * 65)\r
    \r
    temp_filename = "temp_" + filename\r
    deleted = False\r
    \r
    with open(filename, "rb") as fin, open(temp_filename, "wb") as fout:\r
        try:\r
            while True:\r
                rec = pickle.load(fin)\r
                if rec["roll"] == target_roll:\r
                    deleted = True\r
                    print(f"[+] Omitting Roll {rec['roll']} ({rec['name']}) from new file...")\r
                else:\r
                    # Write all non-matching records to temp file\r
                    pickle.dump(rec, fout)\r
        except EOFError:\r
            pass\r
            \r
    # File replacement outside with block\r
    if deleted:\r
        os.remove(filename)\r
        os.rename(temp_filename, filename)\r
        print(f"[+] Record with Roll {target_roll} deleted successfully!")\r
    else:\r
        if os.path.exists(temp_filename):\r
            os.remove(temp_filename)\r
        print(f"[-] Record with Roll {target_roll} not found. No records deleted.")\r
\r
def display_records(filename):\r
    print("\\n[*] CURRENT DATABASE RECORDS:")\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                rec = pickle.load(f)\r
                print(f"    Roll {rec['roll']} | {rec['name']:<12} | Marks: {rec['marks']}")\r
        except EOFError:\r
            pass\r
\r
if __name__ == "__main__":\r
    db = "students_delete.dat"\r
    setup_delete_database(db)\r
    display_records(db)\r
    \r
    # Delete student with Roll 102\r
    delete_student_record(db, 102)\r
    display_records(db)\r
    \r
    # Attempt delete on non-existent roll\r
    delete_student_record(db, 999)\r
`;function k(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-semibold rounded-full",children:"Core CRUD Deletion"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Deleting Records in Binary Files: Utilizing Temporary File & os.remove() / os.rename()"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master non-destructive data filtering in Python. Learn how to purge obsolete student or employee records by transferring surviving records to a staging file and performing atomic file swaps."})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx(i,{size:18})," The Exclusion Copy Deletion Logic"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl font-mono text-xs text-slate-300 space-y-2 border border-slate-800",children:[e.jsx("p",{className:"text-purple-400 font-bold",children:"while True:"}),e.jsx("p",{className:"pl-4",children:"rec = pickle.load(fin)"}),e.jsx("p",{className:"pl-4 text-rose-400 font-bold",children:"if rec['roll'] == target_roll:"}),e.jsxs("p",{className:"pl-8 text-rose-300 font-bold",children:["deleted = True ",e.jsx("span",{className:"text-slate-500",children:"# OMIT / SKIP: Do NOT dump to temp!"})]}),e.jsx("p",{className:"pl-4 text-emerald-400 font-bold",children:"else:"}),e.jsxs("p",{className:"pl-8 text-emerald-300 font-bold",children:["pickle.dump(rec, fout) ",e.jsx("span",{className:"text-slate-500",children:"# Keep valid record in temp!"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-sky-300",children:"Phase 1: Filtered Stream"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Open source file in ",e.jsx("code",{children:"'rb'"})," and staging file in ",e.jsx("code",{children:"'wb'"}),". Stream records, skipping the target match."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"Phase 2: Safe Closure"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Exit the ",e.jsx("code",{children:"with"})," block to release OS locks, ensuring Windows permits renaming and deletion."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"Phase 3: Atomic Swap"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:[e.jsx("code",{children:"os.remove('student.dat')"})," purges old database; ",e.jsx("code",{children:"os.rename('temp.dat', 'student.dat')"})," promotes new clean database."]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(o,{size:18,className:"text-rose-400"})," Binary Deletion Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"binary_delete_records_lab.py"})]}),e.jsx(s,{fileModule:m,title:"binary_delete_records_lab.py",highlightLines:[29,30,33,38,39]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(a,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Inverting condition: writing ",e.jsx("code",{children:"if rec['roll'] == target: dump()"})," (deletes everyone except target!)."]}),e.jsxs("li",{children:["• Leaving ",e.jsx("code",{children:"temp.dat"})," dangling on disk when deletion is aborted."]}),e.jsxs("li",{children:["• Calling ",e.jsx("code",{children:"os.remove()"})," before the file handles have closed."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(l,{size:16})," Pro Tips"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Test with ",e.jsx("code",{children:"if rec['roll'] != target: pickle.dump(rec, fout)"})," for concise logic."]}),e.jsxs("li",{children:["• Track with ",e.jsx("code",{children:"deleted = False"})," to confirm deletion status."]}),e.jsxs("li",{children:["• Clean up ",e.jsx("code",{children:"temp.dat"})," with ",e.jsx("code",{children:"os.remove(temp)"})," if no records matched."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(d,{size:16})," CBSE Practical Exam Standard (Program #7 in Lab Manual)"]}),e.jsx("p",{children:'"Write a Python program to delete a student record from a binary file given the roll number using a temporary file." This question is worth 8 marks in practical exams! Follow this exact 5-step template for full credit.'})]}),e.jsx(r,{title:"CBSE Class XII CS 083 · Topic 8 FAQs: Deleting Binary Records",questions:c}),e.jsx(n,{content:p,title:"CBSE Class XII CS 083 – Topic 8 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic8_binary_delete.txt"}),e.jsx(t,{note:"To Swadeep and Tuhina: Look closely at the logic of deletion! We do NOT delete anything inside the loop. We simply copy everything we WANT TO KEEP into temp.dat. The record we want to delete is simply IGNORED. That is the safest way to delete records in secondary storage. — Sukanta Hui"})]})})}export{k as default};
