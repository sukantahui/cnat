import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as r}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as t}from"./FAQTemplate-16IfroqC.js";import{P as n}from"./PlainTextPrint-C6NaUtnE.js";import{P as i}from"./PythonFileLoader-DZ61U3Y_.js";import{aN as s,p as o,S as a,aD as l,T as d,Z as c,ap as p,a9 as h}from"./vendor-icons-JkhsCBm6.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const u=[{id:1,question:"Why cannot a record in the middle of a CSV file be directly updated in-place like a fixed-length record?",options:["CSV files are locked by the OS","CSV records have variable string lengths; replacing a line with longer or shorter text would corrupt subsequent line offsets","CSV does not allow write mode","Python forbids in-place modifications on files"],correctAnswer:1,explanation:"Because CSV rows have varying character lengths, writing in-place overwrites or misaligns subsequent records.",hint:"Variable record lengths make in-place updates impractical."},{id:2,question:"What is the standard memory-based approach to updating a CSV record in Python?",options:["Use SQL UPDATE query","Read all rows into a list, modify the target row in memory, and rewrite the whole file using 'w' mode with writerows()","Use f.seek() to update bytes","Use pickle.load()"],correctAnswer:1,explanation:"Loading records into a list, updating the matched row, and rewriting with 'w' mode is clean, reliable, and standard in CBSE projects.",hint:"Load to list, modify, rewrite with writerows()."},{id:3,question:"What module from Python standard library is used along with os.remove() and os.rename() when doing file-based updates?",options:["sys","os","csv","shutil"],correctAnswer:1,explanation:"The 'os' module provides os.remove() to delete files and os.rename() to rename files.",hint:"os."},{id:4,question:"When deleting a record using a temporary file 'temp.csv', which records are written to 'temp.csv'?",options:["Only the record being deleted","All records EXCEPT the target record being deleted","All records unchanged","An empty header"],correctAnswer:1,explanation:"Writing all records except the target to temp.csv effectively deletes the target record.",hint:"All records EXCEPT the target."},{id:5,question:"What function call checks whether 'data.csv' exists on disk before attempting to open it?",options:["os.path.exists('data.csv')","csv.exists('data.csv')","sys.file_exists('data.csv')","f.is_open()"],correctAnswer:0,explanation:"os.path.exists(path) returns True if the specified file or directory exists.",hint:"os.path.exists()."},{id:6,question:"In the function add_record(), which file mode should be used to avoid erasing existing data?",options:["'w'","'r'","'a'","'r+'"],correctAnswer:2,explanation:"'a' (append) mode adds new rows to the end of the file preserving existing records.",hint:"'a' (append mode)."},{id:7,question:"What happens if os.rename('temp.csv', 'records.csv') is called on Windows when 'records.csv' is still open in another handle?",options:["Windows silently replaces it","PermissionError: [WinError 32] The process cannot access the file because it is being used by another process","File is erased","Python hangs"],correctAnswer:1,explanation:"Windows locks open files, preventing renames or deletes until handles are closed.",hint:"PermissionError."},{id:8,question:"Why is with open(...) preferred over manually calling f.close() in menu-driven systems?",options:["It runs faster","It guarantees the file handle is properly closed even if exceptions or user cancellations occur","It encrypts the CSV","It prints a menu"],correctAnswer:1,explanation:"Context managers guarantee automatic file cleanup upon exiting the block.",hint:"Guarantees file handle cleanup."},{id:9,question:"In a menu-driven program, what construct provides continuous interactive execution until the user selects 'Exit'?",options:["for i in range(100):","while True:","if choice == 6:","try ... except:"],correctAnswer:1,explanation:"An infinite 'while True:' loop keeps the menu active until explicitly broken by a break statement.",hint:"while True: loop."},{id:10,question:"Consider: if row[0] == target_roll: row[3] = str(new_marks). Why convert new_marks to str?",options:["It is not strictly required by writerow, but maintains consistent string representation in list","Because integers crash Python","Because CSV cannot store floats","To prevent rounding errors"],correctAnswer:0,explanation:"csv.writer converts numbers automatically, but converting to str keeps row items consistently typed.",hint:"Maintains consistent string representation."},{id:11,question:"How do you preserve the header row when rewriting a modified CSV file?",options:["writer.writerow(header) before writing records, or include header as records[0]","The header is automatically restored by Python","Headers cannot be rewritten","Open in append mode"],correctAnswer:0,explanation:"You must include the header as the first item in writerows() or call writerow(header) explicitly.",hint:"Include header as first record written."},{id:12,question:"What is the role of strip() in target = input('Enter Roll: ').strip()?",options:["Removes accidental leading and trailing spaces from user input","Converts string to uppercase","Encrypts input","Deletes target"],correctAnswer:0,explanation:"strip() cleans accidental whitespaces that would prevent exact string matches.",hint:"Removes leading/trailing whitespace."},{id:13,question:"Consider: while True: ... if choice == '6': break. What does 'break' do?",options:["Restarts computer","Terminates the while loop and exits the menu","Deletes the CSV","Raises exception"],correctAnswer:1,explanation:"'break' exits the enclosing while loop immediately.",hint:"Exits the while loop."},{id:14,question:"What happens if a user inputs a non-numeric string when int(input()) is called in the menu?",options:["Menu defaults to 0","ValueError is raised","Menu exits cleanly","Input is repeated"],correctAnswer:1,explanation:"int() on a non-numeric string throws ValueError.",hint:"ValueError."},{id:15,question:"How can input choice validation be made bulletproof without crashing on letters?",options:["choice = input('Enter choice (1-6): ').strip() and compare strings ('1', '2', ...)","Wrap int(input()) in try-except ValueError","Both A and B are robust techniques","Neither technique works"],correctAnswer:2,explanation:"Comparing input as strings or using try-except ValueError prevents invalid input crashes.",hint:"Both string checking and try-except."},{id:16,question:"In CBSE Class 12 board practicals, how many marks is a full menu-driven file handling program typically worth?",options:["2 marks","4 to 8 marks (in lab project / practical exam)","20 marks","30 marks"],correctAnswer:1,explanation:"A full menu-driven CRUD script forms a core component of the practical exam and student project (4 to 8 marks).",hint:"4 to 8 marks."},{id:17,question:"When writing records to a CSV file from user input, what datatype does input() return?",options:["str","int","float","list"],correctAnswer:0,explanation:"The built-in input() function always returns a string (str).",hint:"str."},{id:18,question:"What exception occurs if next(reader) is called on an empty file?",options:["StopIteration","IndexError","EOFError","FileNotFoundError"],correctAnswer:0,explanation:"Iterators raise StopIteration when exhausted.",hint:"StopIteration."},{id:19,question:"How can StopIteration on empty files be safely caught?",options:["try: header = next(reader) except StopIteration: return","if reader.has_next():","if len(reader) > 0:","header = next?(reader)"],correctAnswer:0,explanation:"Wrapping next(reader) in try-except StopIteration safely handles empty files.",hint:"try-except StopIteration."},{id:20,question:"Why should you never write a header row when opening in 'a' (append) mode?",options:["It raises a syntax error","It creates duplicate header rows in the middle of your dataset every time a record is added","The file becomes read-only","Excel deletes the file"],correctAnswer:1,explanation:"Writing headers in append mode inserts column titles repeatedly between data rows, corrupting tabular consistency.",hint:"Creates duplicate headers between data rows."},{id:21,question:"What does the function os.remove(filename) do?",options:["Clears the file contents but keeps file on disk","Permanently deletes the file from disk","Renames the file","Moves file to trash"],correctAnswer:1,explanation:"os.remove() removes/deletes the file path from the file system.",hint:"Permanently deletes file from disk."},{id:22,question:"Consider: os.rename('temp.csv', 'students.csv'). What happens to the old 'students.csv'?",options:["It must be deleted or os.replace() used, otherwise Windows raises FileExistsError","It is automatically backed up","It merges with temp","It is zipped"],correctAnswer:0,explanation:"On Windows, os.rename() will fail if the destination already exists (use os.remove() first or os.replace()).",hint:"Must be removed first or use os.replace()."},{id:23,question:"Which function in Python standard library replaces destination file atomically across platforms?",options:["os.replace(src, dst)","os.overwrite(src, dst)","csv.replace(src, dst)","shutil.swap()"],correctAnswer:0,explanation:"os.replace(src, dst) atomically renames src to dst, silently replacing dst if it exists.",hint:"os.replace()."},{id:24,question:"In a product inventory system, how do you reduce the quantity in stock when an order is placed?",options:["row[3] = str(int(row[3]) - order_qty)","row[3] -= order_qty directly","update(row[3])","delete(row[3])"],correctAnswer:0,explanation:"Convert the string stock count to int, subtract order quantity, and convert back to string.",hint:"Convert to int, subtract, convert to str."},{id:25,question:"What is the primary design benefit of structuring a CSV system into modular functions (Add, Display, Search, Update)?",options:["Increases execution speed by 10x","Improves readability, testability, maintenance, and directly matches CBSE marking rubrics","Decreases file size on disk","Allows Python to run without an interpreter"],correctAnswer:1,explanation:"Modular functional programming is clean, easy to debug, and directly aligns with CBSE question requirements.",hint:"Readability, maintenance & CBSE rubrics."}],m=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: PERSISTENT DATA STORAGE - CSV FILE HANDLING\r
TOPIC 8: MENU-DRIVEN CSV MANAGEMENT SYSTEM (CRUD OPERATIONS)\r
\r
1. CRUD ARCHITECTURE IN CSV FILES:\r
- CREATE (Append Record):\r
  * Open file in 'a' mode with newline=''.\r
  * Take user input for fields.\r
  * Use csv.writer(f).writerow([id, name, score]).\r
- READ (Display Records):\r
  * Open in 'r' mode with newline=''.\r
  * Skip header using next(reader).\r
  * Loop through rows, guard empty lines (if not row: continue).\r
- SEARCH (Find Record):\r
  * Input search key (e.g. Roll No).\r
  * Loop through rows, match row[0] == search_key.\r
  * Use found = False flag; break on unique match.\r
- UPDATE / MODIFY (Edit Record):\r
  * CSV files cannot be modified in-place at arbitrary byte positions.\r
  * Strategy A: Load all rows into memory list, modify matching row, overwrite file with 'w' mode and writerows().\r
  * Strategy B (Large files): Read from original file, write unmodified/updated rows to 'temp.csv', remove original with os.remove(), rename temp with os.rename().\r
- DELETE (Remove Record):\r
  * Load all rows, filter out target record, rewrite file; or use temp file strategy omitting target row.\r
\r
2. MENU LOOP PATTERN:\r
  while True:\r
      print("1. Add Record\\n2. Display All\\n3. Search\\n4. Update\\n5. Delete\\n6. Exit")\r
      ch = int(input("Enter choice: "))\r
      if ch == 1: Add()\r
      elif ch == 2: Display()\r
      elif ch == 3: Search()\r
      elif ch == 4: Update()\r
      elif ch == 5: Delete()\r
      elif ch == 6: break`,x=`"""\r
CBSE Class 12 Computer Science - CSV File Handling\r
Topic 8: Full Menu-Driven CSV Student Management System\r
Author: Sukanta Hui, Coder & AccoTax\r
"""\r
\r
import csv\r
import os\r
\r
CSV_FILE = "school_records.csv"\r
\r
def initialize_csv():\r
    if not os.path.exists(CSV_FILE):\r
        with open(CSV_FILE, "w", newline="", encoding="utf-8") as f:\r
            writer = csv.writer(f)\r
            writer.writerow(["RollNo", "Name", "Stream", "Marks"])\r
\r
def add_record():\r
    print("\\n--- ADD STUDENT RECORD ---")\r
    roll = input("Enter Roll Number: ").strip()\r
    name = input("Enter Student Name: ").strip()\r
    stream = input("Enter Stream (Science/Commerce/Humanities): ").strip()\r
    marks = float(input("Enter Marks: "))\r
    \r
    with open(CSV_FILE, "a", newline="", encoding="utf-8") as f:\r
        writer = csv.writer(f)\r
        writer.writerow([roll, name, stream, marks])\r
    print("Record added successfully!")\r
\r
def display_all():\r
    print("\\n--- ALL REGISTERED STUDENTS ---")\r
    if not os.path.exists(CSV_FILE):\r
        print("Database file does not exist.")\r
        return\r
        \r
    with open(CSV_FILE, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        try:\r
            header = next(reader)\r
        except StopIteration:\r
            print("File is empty.")\r
            return\r
            \r
        print(f"{header[0]:<10} {header[1]:<20} {header[2]:<15} {header[3]:<8}")\r
        print("-" * 55)\r
        count = 0\r
        for row in reader:\r
            if not row: continue\r
            count += 1\r
            print(f"{row[0]:<10} {row[1]:<20} {row[2]:<15} {row[3]:<8}")\r
        print("-" * 55)\r
        print(f"Total students: {count}")\r
\r
def search_record():\r
    print("\\n--- SEARCH RECORD ---")\r
    target_roll = input("Enter Roll Number to search: ").strip()\r
    with open(CSV_FILE, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        header = next(reader)\r
        found = False\r
        for row in reader:\r
            if not row: continue\r
            if row[0] == target_roll:\r
                print(f"FOUND: Roll={row[0]} | Name={row[1]} | Stream={row[2]} | Marks={row[3]}")\r
                found = True\r
                break\r
        if not found:\r
            print(f"Record with Roll No '{target_roll}' not found.")\r
\r
def update_record():\r
    print("\\n--- UPDATE RECORD MARKS ---")\r
    target_roll = input("Enter Roll Number to update: ").strip()\r
    records = []\r
    found = False\r
    \r
    with open(CSV_FILE, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        for row in reader:\r
            if not row: continue\r
            if row[0] == target_roll:\r
                new_marks = float(input(f"Enter new marks for {row[1]} (Old: {row[3]}): "))\r
                row[3] = str(new_marks)\r
                found = True\r
            records.append(row)\r
            \r
    if found:\r
        with open(CSV_FILE, "w", newline="", encoding="utf-8") as f:\r
            csv.writer(f).writerows(records)\r
        print("Record updated successfully!")\r
    else:\r
        print("Record not found. Update aborted.")\r
\r
def delete_record():\r
    print("\\n--- DELETE RECORD ---")\r
    target_roll = input("Enter Roll Number to delete: ").strip()\r
    records = []\r
    found = False\r
    \r
    with open(CSV_FILE, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        for row in reader:\r
            if not row: continue\r
            if row[0] == target_roll:\r
                found = True\r
                print(f"Removing record: {row[1]}...")\r
                continue  # Skip this record to delete it\r
            records.append(row)\r
            \r
    if found:\r
        with open(CSV_FILE, "w", newline="", encoding="utf-8") as f:\r
            csv.writer(f).writerows(records)\r
        print("Record deleted successfully!")\r
    else:\r
        print("Record not found.")\r
\r
def menu():\r
    initialize_csv()\r
    while True:\r
        print("\\n====================================")\r
        print("   STUDENT CSV MANAGEMENT SYSTEM    ")\r
        print("====================================")\r
        print("1. Add Student Record")\r
        print("2. Display All Records")\r
        print("3. Search Record by Roll No")\r
        print("4. Update Student Marks")\r
        print("5. Delete Student Record")\r
        print("6. Exit")\r
        choice = input("Enter your choice (1-6): ").strip()\r
        \r
        if choice == "1": add_record()\r
        elif choice == "2": display_all()\r
        elif choice == "3": search_record()\r
        elif choice == "4": update_record()\r
        elif choice == "5": delete_record()\r
        elif choice == "6":\r
            print("Exiting program. Goodbye!")\r
            break\r
        else:\r
            print("Invalid choice! Please select 1 to 6.")\r
\r
if __name__ == "__main__":\r
    menu()`;function C(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Capstone Project Architecture"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Menu-Driven Student Marks / Product Inventory CSV Management System"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Synthesize all CSV concepts into a robust, industry-grade menu-driven application. Implement modular Create, Read, Search, Update, and Delete (CRUD) operations adhering strictly to CBSE Class 12 examination rubrics."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(s,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"1. Add Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Open in 'a' mode, take input, call writer.writerow()."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-sky-500/10 rounded-xl text-sky-400 w-fit",children:e.jsx(o,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"2. Display All"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Open in 'r' mode, skip header, tabular columnar alignment."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-blue-500/10 rounded-xl text-blue-400 w-fit",children:e.jsx(a,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"3. Search Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Match primary key, found boolean flag, early loop break."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400 w-fit",children:e.jsx(l,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"4. Update Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Read into memory list, modify row, rewrite with writerows()."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-rose-500/10 rounded-xl text-rose-400 w-fit",children:e.jsx(d,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"5. Delete Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter out matching row, rewrite file with remaining records."})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(c,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"csv_crud_system_lab.py"})]}),e.jsx(i,{code:x,fileName:"csv_crud_system_lab.py",title:"Complete Menu-Driven CRUD CSV Management System"})]}),e.jsxs("div",{className:"bg-amber-950/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx(p,{size:22}),"Critical Update / Delete Pitfall"]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20 text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-bold text-red-400",children:"Why in-place updates fail on CSV:"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Unlike fixed-length binary records, CSV records are variable-length text strings. If you try to update ",e.jsx("code",{className:"text-slate-200",children:'"101,Roy,90"'})," with ",e.jsx("code",{className:"text-slate-200",children:'"101,Bhattacharya,98.5"'}),", the new string is longer and overwrites the start of the next row!"]}),e.jsxs("p",{className:"text-emerald-400 font-semibold pt-1",children:["Golden Pattern: Always load records into a list, update the matched item, and rewrite the file completely using ",e.jsx("code",{className:"text-emerald-300",children:"writerows()"}),"!"]})]})]}),e.jsx(r,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"For your Class 12 board practical project, organizing your script into clear functions (Add, ShowAll, Search, Modify, Remove) with a while True menu guarantees maximum presentation marks. External examiners love seeing defensive programming—handling empty files and displaying friendly error messages!"}),e.jsx(n,{content:m,filename:"cbse_class12_csv_menu_driven_system.txt",title:"Download Topic 8 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-rose-500/10 rounded-xl text-rose-400",children:e.jsx(h,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(t,{questions:u})]})]})})}export{C as default};
