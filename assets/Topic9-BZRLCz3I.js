import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as r}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as t}from"./FAQTemplate-16IfroqC.js";import{P as n}from"./PlainTextPrint-C6NaUtnE.js";import{P as s}from"./PythonFileLoader-VDf8uucH.js";import{L as i,a1 as a,ap as o,t as l,a9 as c}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const d=[{id:1,question:"What does 'CRUD' stand for in software systems and database engineering?",options:["Compile, Run, Update, Debug","Create, Read (Retrieve), Update, Delete","Copy, Rename, Unpickle, Dump","Client, Router, User, Domain"],correctAnswer:1,explanation:"CRUD denotes the four fundamental persistent storage operations: Create, Read, Update, and Delete.",hint:"Create, Read, Update, Delete."},{id:2,question:"In a CBSE menu-driven program, what control structure is used to repeatedly present the menu until the user selects 'Exit'?",options:["An infinite `while True:` loop containing `if-elif-else` branches and a `break` on Exit","A for loop with range(10)","A single if-statement","A try-except block without loop"],correctAnswer:0,explanation:"A `while True:` loop keeps the application active until the exit condition invokes `break` or `sys.exit()`.",hint:"while True loop."},{id:3,question:"Which function in the `sys` module terminates the program immediately?",options:["sys.exit()","sys.stop()","sys.terminate()","sys.end()"],correctAnswer:0,explanation:"`sys.exit()` raises `SystemExit` to cleanly shut down the Python interpreter.",hint:"sys.exit()."},{id:4,question:"Why is a menu-driven application structured into modular functions (`add_record()`, `display_all()`, `search_record()`, `update_record()`, `delete_record()`)?",options:["To adhere to procedural abstraction and modular design principles, making code readable and maintainable","Because Python forbids writing everything in one file","To make execution slower","To encrypt function names"],correctAnswer:0,explanation:"Modularizing operations into distinct functions promotes reusability, simplifies debugging, and earns full CBSE rubric marks.",hint:"Modular design and reusability."},{id:5,question:"Consider a menu offering choices 1 to 5. What should happen if the user inputs `9`?",options:["Crash the program","The else branch displays 'Invalid Choice! Please enter a number between 1 and 5'","Delete the database","Assume choice 1"],correctAnswer:1,explanation:"The trailing `else:` clause provides input validation, guiding the user back to valid menu choices.",hint:"Input validation in else branch."},{id:6,question:"In a menu-driven binary system, which option should open the file in `'ab'` mode?",options:["Create / Append New Record","Display All Records","Search Record","Exit"],correctAnswer:0,explanation:"Appending new records uses `'ab'` to add entries without deleting existing records.",hint:"Append new record uses 'ab'."},{id:7,question:"In a menu-driven binary system, which option should open the file in `'rb'` mode?",options:["Display All Records and Search Record","Create Record","Delete Record","Exit"],correctAnswer:0,explanation:"Both Display and Search are read-only operations that use mode `'rb'`.",hint:"Display and Search use 'rb'."},{id:8,question:`Assertion (A): Menu-driven systems in CBSE practical examinations represent the Capstone standard for Class 12 CS.
Reason (R): They combine file modes, pickling, unpickling, exception handling, data structures, and conditional loops into one project.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"The menu-driven binary project assesses the student's mastery across the entire Python curriculum.",hint:"Capstone project standard."},{id:9,question:"How can you prevent a crash if a user enters letters like `'abc'` when the menu expects an integer choice `int(input())`?",options:["Wrap input in try ... except ValueError: print('Please enter an integer!')","Use float()","Restart computer","Letters are automatically converted to numbers"],correctAnswer:0,explanation:"Catching `ValueError` handles non-numeric inputs gracefully without crashing the menu loop.",hint:"Catch ValueError."},{id:10,question:"Consider: `choice = input('Enter choice (1-6): ').strip()`. Why is comparing strings (e.g. `if choice == '1':`) safer than `int(input())`?",options:["String input never raises ValueError if user accidentally types letters or symbols","Strings are faster than numbers","Python only supports string inputs","It avoids memory usage"],correctAnswer:0,explanation:"Comparing strings directly avoids `int()` conversion errors entirely, making menu selection bulletproof.",hint:"String comparison avoids ValueError."},{id:11,question:"In a student management system, how can roll number uniqueness be enforced before inserting a new record?",options:["Search the binary file first; if roll already exists, display 'Roll Number already taken!' and reject entry","Python checks uniqueness automatically","Disk drives reject duplicates","Uniqueness cannot be checked in Python"],correctAnswer:0,explanation:"A pre-check query reads the file to confirm the primary key is not duplicate before pickling.",hint:"Pre-check query for uniqueness."},{id:12,question:"What should be displayed if the user selects 'Display All' when `student.dat` has zero records?",options:["'Database is currently empty. No records to display.'","Traceback crash","None","Infinite loop"],correctAnswer:0,explanation:"Friendly messages inform the user that the file contains no entries yet.",hint:"Empty database message."},{id:13,question:"Which file handling mode should NEVER be used inside the menu loop for routine additions?",options:["'ab'","'rb'","'wb' (destroys database!)","'rb+'"],correctAnswer:2,explanation:"Calling `'wb'` wipes all prior data, destroying the cumulative database.",hint:"wb destroys data."},{id:14,question:"How can records be displayed in a neat columnar table on the console?",options:[`Using f-strings with field width formatting, e.g. f"{rec['roll']:<5} | {rec['name']:<15} | {rec['marks']:<6.2f}"`,"Using commas only","Using print(rec)","Using f.table()"],correctAnswer:0,explanation:"F-string width specifiers (`:<15`) format text into clean aligned columns.",hint:"F-string width formatting."},{id:15,question:"Consider: `os.system('cls' if os.name == 'nt' else 'clear')`. What does this line do?",options:["Clears the terminal console screen for a clean menu display","Deletes files","Clears RAM memory","Closes Python"],correctAnswer:0,explanation:"It clears the terminal screen cross-platform (Windows `cls` vs Linux/Mac `clear`).",hint:"Clears console screen."},{id:16,question:"What is the recommended file naming convention for the primary database in CBSE Class 12 binary file programs?",options:["STUDENT.DAT or EMPLOYEE.DAT","temp.txt","data.json","test.csv"],correctAnswer:0,explanation:"Official CBSE problem statements conventionally specify `STUDENT.DAT` or `EMPLOYEE.DAT`.",hint:"STUDENT.DAT / EMPLOYEE.DAT."},{id:17,question:"Can the menu-driven system calculate statistical summaries like class average and top scorer?",options:["Yes, by adding a menu option that traverses records, aggregates marks, and computes statistics","No, binary files only support text","Only with third-party libraries","Only on 64-bit systems"],correctAnswer:0,explanation:"Traversing records allows calculating averages, pass percentages, and maximum marks.",hint:"Aggregate statistics option."},{id:18,question:"In a CBSE Class 12 practical exam, what total marks are awarded for a complete menu-driven project?",options:["8 Marks (Logic + Documentation + Output)","1 Mark","30 Marks","2 Marks"],correctAnswer:0,explanation:"In the 30-mark practical, the Python program carries 8 Marks (with 7 marks for report file, 5 for project, 3 for viva, etc.).",hint:"8 Marks in practical exam."},{id:19,question:"What does the `break` statement do when user selects Option 6 (Exit)?",options:["Terminates the while True menu loop, allowing the program to exit cleanly","Deletes the file","Restarts the menu","Closes the IDE"],correctAnswer:0,explanation:"`break` terminates the infinite `while True:` loop, ending execution gracefully.",hint:"Terminates while loop."},{id:20,question:"Why is exception handling for `FileNotFoundError` important in all menu options?",options:["Because if the user selects 'Display' or 'Search' before creating any records, the missing file raises FileNotFoundError","Because Python requires it","To speed up disk reads","To compress bytes"],correctAnswer:0,explanation:"Catching `FileNotFoundError` prevents crashing if a user tries reading before creating records.",hint:"Prevents crash on missing file."},{id:21,question:"How can user input for gender be validated to only accept 'M', 'F', or 'O'?",options:["while gender not in ['M', 'F', 'O']: gender = input('Enter Gender (M/F/O): ').upper()","gender = int(input())","gender = bool(input())","gender.validate()"],correctAnswer:0,explanation:"A validation `while` loop re-prompts until input matches valid choices.",hint:"Validation while loop."},{id:22,question:"Consider: `input('Press Enter to continue...')`. What purpose does this serve in a menu loop?",options:["Pauses output so the user can read results before the screen refreshes or menu reappears","Saves data to disk","Closes files","Terminates execution"],correctAnswer:0,explanation:"Pausing allows users to view search or report outputs before returning to the main menu.",hint:"Pauses output for user reading."},{id:23,question:"Assertion (A): A well-written menu-driven program never crashes due to unexpected user input.\nReason (R): It combines `try-except` blocks, `strip()` input sanitization, and `while` validation loops.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Defensive programming guarantees robust, crash-free execution under all user inputs.",hint:"Defensive programming."},{id:24,question:"What is the return type of `os.path.exists('student.dat')`?",options:["bool","int","str","None"],correctAnswer:0,explanation:"`os.path.exists()` returns a boolean (`True` or `False`).",hint:"bool type."},{id:25,question:"Which of the following is the optimal structure for a complete CBSE binary file management project?",options:["A Python script with separate functions for Add, Display, Search, Update, Delete, and a main menu loop","A 500-line single function with goto statements","A script that deletes files on exit","A script without functions"],correctAnswer:0,explanation:"Modular functional architecture with a clean menu dispatcher is the gold standard for CBSE Class 12 CS.",hint:"Modular functional architecture."}],p=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 9: COMPLETE MENU-DRIVEN BINARY FILE MANAGEMENT SYSTEM (CRUD)\r
======================================================================\r
\r
1. THE COMPLETE 5-OPERATION CRUD BLUEPRINT\r
   - [C] CREATE / ADD: Appends new dictionary record in 'ab' mode.\r
   - [R] READ / DISPLAY: Traverses all records in 'rb' mode using EOFError loop.\r
   - [U] UPDATE: Uses temp.dat to locate record by Roll No and update marks.\r
   - [D] DELETE: Uses temp.dat to filter out record by Roll No.\r
   - [S] SEARCH: Locates record by Roll No and displays details.\r
\r
2. ARCHITECTURAL MENU DISPATCHER PATTERN\r
   def main_menu():\r
       while True:\r
           print("=== STUDENT MANAGEMENT SYSTEM ===")\r
           print("1. Add Student Record")\r
           print("2. Display All Records")\r
           print("3. Search Record by Roll No")\r
           print("4. Update Student Marks")\r
           print("5. Delete Student Record")\r
           print("6. Exit")\r
           choice = input("Enter choice (1-6): ").strip()\r
           \r
           if choice == '1': add_record()\r
           elif choice == '2': display_all()\r
           elif choice == '3': search_record()\r
           elif choice == '4': update_record()\r
           elif choice == '5': delete_record()\r
           elif choice == '6':\r
               print("Thank you for using the system. Goodbye!")\r
               break\r
           else:\r
               print("Invalid selection! Please enter a number between 1 and 6.")\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,u=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 9: Complete Menu-Driven Binary File Management System (CRUD)\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
import pickle\r
import os\r
\r
DB_FILE = "student_master_db.dat"\r
\r
def add_record(filename=DB_FILE):\r
    print("\\n--- [1] ADD STUDENT RECORD ---")\r
    with open(filename, "ab") as f:\r
        while True:\r
            try:\r
                roll = int(input("Enter Roll Number: "))\r
                name = input("Enter Student Name: ").strip()\r
                marks = float(input("Enter Marks (0-100): "))\r
                city = input("Enter City: ").strip()\r
                \r
                rec = {"roll": roll, "name": name, "marks": marks, "city": city}\r
                pickle.dump(rec, f)\r
                print(f"[+] Record added for {name} (Roll {roll}).")\r
            except ValueError:\r
                print("[!] Invalid input! Roll must be integer, Marks must be numeric.")\r
                \r
            more = input("Add another student (y/n)? ").strip().lower()\r
            if more != 'y':\r
                break\r
\r
def display_all(filename=DB_FILE):\r
    print("\\n--- [2] ALL STUDENT RECORDS ---")\r
    if not os.path.exists(filename):\r
        print("[!] Database is empty or does not exist yet.")\r
        return\r
        \r
    print(f"{'ROLL':<6} | {'NAME':<15} | {'MARKS':<7} | {'CITY':<15}")\r
    print("-" * 50)\r
    count = 0\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                r = pickle.load(f)\r
                count += 1\r
                print(f"{r['roll']:<6} | {r['name']:<15} | {r['marks']:<7.2f} | {r['city']:<15}")\r
        except EOFError:\r
            pass\r
    print("-" * 50)\r
    print(f"Total Records: {count}")\r
\r
def search_record(filename=DB_FILE):\r
    print("\\n--- [3] SEARCH STUDENT BY ROLL NUMBER ---")\r
    if not os.path.exists(filename):\r
        print("[!] Database does not exist yet.")\r
        return\r
    try:\r
        target = int(input("Enter Roll Number to search: "))\r
    except ValueError:\r
        print("[!] Invalid Roll Number!")\r
        return\r
        \r
    found = False\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                r = pickle.load(f)\r
                if r["roll"] == target:\r
                    print(f"[+] MATCH FOUND: Roll {r['roll']} | {r['name']} | Marks: {r['marks']}% | City: {r['city']}")\r
                    found = True\r
                    break\r
        except EOFError:\r
            pass\r
    if not found:\r
        print(f"[-] Student with Roll Number {target} not found.")\r
\r
def update_marks(filename=DB_FILE):\r
    print("\\n--- [4] UPDATE STUDENT MARKS ---")\r
    if not os.path.exists(filename):\r
        print("[!] Database does not exist yet.")\r
        return\r
    try:\r
        target = int(input("Enter Roll Number to update: "))\r
        new_marks = float(input("Enter New Marks: "))\r
    except ValueError:\r
        print("[!] Invalid numerical input!")\r
        return\r
        \r
    temp_file = "temp_" + filename\r
    found = False\r
    with open(filename, "rb") as fin, open(temp_file, "wb") as fout:\r
        try:\r
            while True:\r
                r = pickle.load(fin)\r
                if r["roll"] == target:\r
                    r["marks"] = new_marks\r
                    found = True\r
                pickle.dump(r, fout)\r
        except EOFError:\r
            pass\r
            \r
    if found:\r
        os.remove(filename)\r
        os.rename(temp_file, filename)\r
        print(f"[+] Marks updated successfully for Roll {target}!")\r
    else:\r
        if os.path.exists(temp_file):\r
            os.remove(temp_file)\r
        print(f"[-] Student with Roll {target} not found.")\r
\r
def delete_record(filename=DB_FILE):\r
    print("\\n--- [5] DELETE STUDENT RECORD ---")\r
    if not os.path.exists(filename):\r
        print("[!] Database does not exist yet.")\r
        return\r
    try:\r
        target = int(input("Enter Roll Number to delete: "))\r
    except ValueError:\r
        print("[!] Invalid Roll Number!")\r
        return\r
        \r
    temp_file = "temp_" + filename\r
    deleted = False\r
    with open(filename, "rb") as fin, open(temp_file, "wb") as fout:\r
        try:\r
            while True:\r
                r = pickle.load(fin)\r
                if r["roll"] == target:\r
                    deleted = True\r
                else:\r
                    pickle.dump(r, fout)\r
        except EOFError:\r
            pass\r
            \r
    if deleted:\r
        os.remove(filename)\r
        os.rename(temp_file, filename)\r
        print(f"[+] Record for Roll {target} deleted successfully!")\r
    else:\r
        if os.path.exists(temp_file):\r
            os.remove(temp_file)\r
        print(f"[-] Student with Roll {target} not found.")\r
\r
if __name__ == "__main__":\r
    # Demonstration pipeline\r
    demo_db = "demo_student_system.dat"\r
    # Seed data\r
    with open(demo_db, "wb") as f:\r
        pickle.dump({"roll": 101, "name": "Mamata", "marks": 96.0, "city": "Barrackpore"}, f)\r
        pickle.dump({"roll": 102, "name": "Mahima", "marks": 94.0, "city": "Shyamnagar"}, f)\r
    print("Database initialized for demo.")\r
    display_all(demo_db)\r
`;function w(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Capstone CRUD Architecture"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Complete Menu-Driven Binary File Management System (Create, Display, Search, Update, Delete)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Integrate all five binary file operations into a production-grade, modular CLI application. Master the Capstone Project architecture tested in CBSE Class 12 practical examinations (8 Marks)."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-emerald-400 font-mono",children:"1. CREATE"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'ab'"})]}),e.jsx("p",{className:"text-slate-500",children:"Appends dictionary records sequentially."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-sky-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-sky-400 font-mono",children:"2. READ"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Traverses database via EOFError loop."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-purple-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-purple-400 font-mono",children:"3. SEARCH"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Linear search with found flag & break."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-amber-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-amber-400 font-mono",children:"4. UPDATE"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb' + 'wb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Staging file pattern for safe rewriting."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-rose-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-rose-400 font-mono",children:"5. DELETE"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb' + 'wb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Exclusion filtering via staging file."})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(i,{size:18})," Modular Menu Dispatcher Architecture"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl font-mono text-xs text-slate-300 space-y-1.5 border border-slate-800",children:[e.jsx("p",{className:"text-purple-400 font-bold",children:"while True:"}),e.jsx("p",{className:"pl-4",children:"display_menu_options()"}),e.jsx("p",{className:"pl-4",children:'choice = input("Enter choice (1-6): ").strip()'}),e.jsx("p",{className:"pl-4 text-emerald-400 font-bold",children:"if choice == '1': add_record()"}),e.jsx("p",{className:"pl-4 text-sky-400 font-bold",children:"elif choice == '2': display_all()"}),e.jsx("p",{className:"pl-4 text-purple-400 font-bold",children:"elif choice == '3': search_record()"}),e.jsx("p",{className:"pl-4 text-amber-400 font-bold",children:"elif choice == '4': update_marks()"}),e.jsx("p",{className:"pl-4 text-rose-400 font-bold",children:"elif choice == '5': delete_record()"}),e.jsx("p",{className:"pl-4 text-slate-400 font-bold",children:"elif choice == '6': break"}),e.jsx("p",{className:"pl-4 text-red-400",children:'else: print("Invalid Choice! Please enter 1-6.")'})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(a,{size:18,className:"text-purple-400"})," Complete CRUD System Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"menu_driven_binary_crud_lab.py"})]}),e.jsx(s,{fileModule:u,title:"menu_driven_binary_crud_lab.py",highlightLines:[12,34,57,85,114]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(o,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsx("li",{children:"• Writing all logic in one massive 200-line function without modular abstraction."}),e.jsx("li",{children:"• Not validating numeric inputs, causing process crashes when users type letters."}),e.jsxs("li",{children:["• Forgetting ",e.jsx("code",{children:"break"})," on Option 6, creating an inescapable loop!"]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(l,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Use string comparison (",e.jsx("code",{children:"choice == '1'"}),") to avoid ",e.jsx("code",{children:"ValueError"})," on input."]}),e.jsxs("li",{children:["• Check ",e.jsx("code",{children:"os.path.exists()"})," in Read/Search/Update/Delete functions."]}),e.jsx("li",{children:"• Display formatted column headers with f-string width specifiers."})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(c,{size:16})," CBSE Class 12 Practical Examination Standard (8 Marks)"]}),e.jsx("p",{children:"In your practical exam, the external examiner will ask you to demonstrate running your code in Python IDLE. Having a clean menu-driven structure with options 1 through 6 impresses examiners immediately and ensures full 8/8 marks!"})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 9 FAQs: Menu-Driven CRUD System",questions:d}),e.jsx(n,{content:p,title:"CBSE Class XII CS 083 – Topic 9 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic9_menu_crud.txt"}),e.jsx(r,{note:"To all my students at Coder & AccoTax: This menu-driven binary program is the crown jewel of Unit I! When Mamata, Mahima, and Susmita sit for their practical examination, this exact program structure will guarantee maximum marks. Copy this script and run it locally! — Sukanta Hui"})]})})}export{w as default};
