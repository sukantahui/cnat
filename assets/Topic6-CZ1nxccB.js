import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as r}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as n}from"./FAQTemplate-16IfroqC.js";import{P as t}from"./PlainTextPrint-C6NaUtnE.js";import{P as a}from"./PythonFileLoader-DZ61U3Y_.js";import{cw as s,aY as i,L as o,S as l,am as c,t as d,a9 as h}from"./vendor-icons-C-6Ij7BC.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const p=[{id:1,question:"In a CBSE binary file search question, what algorithm is utilized to search through sequentially pickled records?",options:["Binary Search","Linear Search","Bubble Sort","Hash Indexing"],correctAnswer:1,explanation:"Because pickled records vary in byte length and lack random index tables, a linear search from byte 0 to EOF is required.",hint:"Linear search traversal."},{id:2,question:"What is the purpose of the boolean `found = False` flag in binary file search algorithms?",options:["To count total records","To track whether a matching record was discovered and trigger an 'Item not found' message if False after EOF","To stop the while loop immediately","To delete unmatched records"],correctAnswer:1,explanation:"The `found` flag prevents false-positive 'Record not found' messages during iteration and reports missing records after EOF.",hint:"Found confirmation flag."},{id:3,question:`Consider the code:
\`\`\`python
with open('student.dat', 'rb') as f:
    found = False
    try:
        while True:
            rec = pickle.load(f)
            if rec['roll'] == search_roll:
                print(rec)
                found = True
                break
    except EOFError:
        if not found:
            print('Record not found!')
\`\`\`
Why is \`break\` placed after finding the record?`,options:["To avoid unnecessary reads once the unique Roll Number is located","To prevent EOFError","To close the file handle","To delete the record"],correctAnswer:0,explanation:"Since Roll Numbers are unique primary keys, breaking early optimizes performance by skipping remaining records.",hint:"Stops search once unique key found."},{id:4,question:"If searching for records by non-unique fields (e.g. `rec['city'] == 'Barrackpore'`), should `break` be called upon the first match?",options:["Yes, always break","No, the loop must continue to EOF to display all matching students from that city","Only if city is capitalized","Raises SyntaxError"],correctAnswer:1,explanation:"Non-unique queries must examine every record to locate all occurrences, breaking only on EOF.",hint:"Must find all matches."},{id:5,question:"Which string method should be applied when searching for a student by name case-insensitively?",options:["name.strip()","search_name.lower() in rec['name'].lower()","name.split()","name.capitalize()"],correctAnswer:1,explanation:"Lowercasing both search term and record field ensures case-insensitive matching.",hint:"Lowercasing both operands."},{id:6,question:"What happens if `found = False` is omitted and `else: print('Not found')` is attached to `if rec['roll'] == search_roll:`?",options:["Prints 'Not found' for EVERY non-matching record before reaching the target!","Works perfectly","Raises IndentationError","Terminates loop"],correctAnswer:0,explanation:"Attaching `else` directly inside the loop erroneously prints 'Not found' for every single preceding record.",hint:"Common student trap!"},{id:7,question:"What file access mode should be used when implementing a search function?",options:["'wb'","'ab'","'rb'","'rb+'"],correctAnswer:2,explanation:"Mode `'rb'` is read-only, preventing any accidental modification or truncation of existing records.",hint:"Read-only 'rb'."},{id:8,question:"Assertion (A): Searching a binary file by Roll number requires handling `EOFError`.\nReason (R): If the searched Roll number is absent, `pickle.load()` reads to the end of the file and raises `EOFError`.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Unsuccessful searches exhaust all records and hit EOF, raising `EOFError`.",hint:"Missing record reaches EOF."},{id:9,question:"Consider: `rec = {'roll': 101, 'name': 'Mamata', 'marks': 96}`. How do you test if `marks` are in the range 90 to 100 inclusive?",options:["if 90 <= rec['marks'] <= 100:","if rec['marks'] between 90 and 100:","if rec['marks'] in range(90, 100):","if rec['marks'] >= 90 and <= 100:"],correctAnswer:0,explanation:"Python supports chained comparisons: `90 <= rec['marks'] <= 100`.",hint:"Chained comparison."},{id:10,question:"What should a search function display if `student.dat` is completely empty (0 bytes)?",options:["Crashes with ZeroDivisionError","Immediately hits EOFError and cleanly displays 'Record not found!'","Displays None","Creates a dummy student"],correctAnswer:1,explanation:"The first `pickle.load()` raises `EOFError`; the `except` block catches it and reports not found.",hint:"Clean error handling."},{id:11,question:"A CBSE practical question asks: 'Search for all books with price > 500 in book.dat'. What should be printed for each match?",options:["Book title and price","Only byte offset","File name","EOF status"],correctAnswer:0,explanation:"The question expects meaningful record details (Book title, code, price) to be formatted and printed.",hint:"Display record attributes."},{id:12,question:"How can you count how many records matched a search query?",options:["Initialize match_count = 0 and increment it inside if condition: match_count += 1","Use f.count()","Call len(f)","Use pickle.match_count()"],correctAnswer:0,explanation:"Tracking an integer counter increments on each match and can be printed at the end.",hint:"Increment match counter."},{id:13,question:"Consider: `search_name = input('Enter name: ')`. How can we guard against accidental leading/trailing spaces?",options:["search_name.strip()","search_name.split()","search_name.rstrip('\\n')","search_name.replace(' ', '')"],correctAnswer:0,explanation:"`search_name.strip()` strips accidental whitespace from user input.",hint:"strip method."},{id:14,question:"What error occurs if you search for key `rec['grade']` when some dictionaries lack the `'grade'` key?",options:["KeyError","ValueError","TypeError","EOFError"],correctAnswer:0,explanation:"Accessing a non-existent dictionary key directly via `rec['grade']` raises `KeyError`.",hint:"KeyError."},{id:15,question:"How can you safely access a dictionary key without risking `KeyError` during a search?",options:["rec.get('grade', None)","rec['grade']","rec.find('grade')","rec.grade"],correctAnswer:0,explanation:"`rec.get('grade')` returns `None` (or a default value) instead of raising `KeyError`.",hint:"dict.get method."},{id:16,question:`Assertion (A): Binary search (O(log n)) cannot be performed directly on standard sequentially pickled binary files.
Reason (R): Serialized records have variable byte lengths, preventing instant calculation of middle record byte offsets.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Because pickled object lengths vary, one cannot jump to record N/2 without scanning prior records.",hint:"Variable length byte streams prevent binary search."},{id:17,question:"In a CBSE 3-mark question: 'Write a function search_emp(empid) to search and display details of employee with empid in emp.dat'. Which exception must be handled?",options:["EOFError","KeyError","NameError","ZeroDivisionError"],correctAnswer:0,explanation:"Handling `EOFError` is mandatory to safely terminate the linear search loop.",hint:"EOFError is mandatory."},{id:18,question:"What is output if 3 students match the search criteria in `student.dat`?",options:["All 3 student details are printed","Only the first one","Only the last one","Raises Error"],correctAnswer:0,explanation:"If `break` is omitted for non-unique queries, all 3 matching student records are displayed.",hint:"All matching records printed."},{id:19,question:"What happens if `open('student.dat', 'rb')` fails because the file does not exist?",options:["Raises FileNotFoundError","Raises EOFError","Creates the file","Returns False"],correctAnswer:0,explanation:"Attempting to read a missing file raises `FileNotFoundError`.",hint:"FileNotFoundError on missing file."},{id:20,question:"How can `FileNotFoundError` be handled gracefully in a search function?",options:["Wrap open() in try ... except FileNotFoundError: print('File does not exist yet!')","Use mode 'wb'","Delete the script","Ignore it"],correctAnswer:0,explanation:"Wrapping in `try ... except FileNotFoundError:` informs the user politely if the file hasn't been created yet.",hint:"Catch FileNotFoundError."},{id:21,question:"Consider: `rec = {'roll': 102, 'name': 'Mahima'}`. What does `rec['name'].startswith('M')` evaluate to?",options:["True","False","None","Raises AttributeError"],correctAnswer:0,explanation:"'Mahima' begins with 'M', so `startswith('M')` returns True.",hint:"True for 'Mahima'."},{id:22,question:"What is the return type of a search function designed to return a record dictionary?",options:["dict if found, None if not found","list only","str only","bool only"],correctAnswer:0,explanation:"Returning the found `dict` (or `None` on failure) is standard Pythonic functional design.",hint:"dict or None."},{id:23,question:"Can multiple search criteria be combined using boolean operators (e.g. `marks > 90 and city == 'Barrackpore'`)?",options:["Yes, using standard 'and' / 'or' operators","No, binary files allow single conditions only","Only with SQL","Only with lambda"],correctAnswer:0,explanation:"Standard Python compound boolean expressions work seamlessly on record dictionaries.",hint:"Compound boolean expressions."},{id:24,question:"In CBSE board marking schemes, what is awarded for checking `rec['roll'] == search_roll` inside the loop?",options:["1 mark","0 marks","Full 3 marks","1/4 mark"],correctAnswer:0,explanation:"The conditional match statement carries 1 full mark in the official marking rubric.",hint:"Match condition carries 1 mark."},{id:25,question:"A practical exam question states: 'Display message RECORD FOUND when student is found, otherwise display RECORD NOT FOUND'. Where should the NOT FOUND check be placed?",options:["After the while loop inside/after the except EOFError block (tested via 'if not found:')","Inside the while loop as an else branch","At the start of the function","Inside the open statement"],correctAnswer:0,explanation:"Testing `if not found:` after the loop has exhausted all records guarantees the message only displays when no match exists.",hint:"After loop exhaustion."}],u=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 6: SEARCHING RECORDS - SEARCH BY ROLL NUMBER, ID, OR NAME\r
======================================================================\r
\r
1. THE LINEAR SEARCH ALGORITHM IN BINARY FILES\r
   - Sequentially deserialize records one by one using pickle.load(f).\r
   - Compare the search key against the record attribute.\r
   - Maintain a boolean flag: found = False.\r
   - When a match is found:\r
     * Display record details.\r
     * Set found = True.\r
     * If the key is UNIQUE (e.g. Roll No): execute 'break'.\r
     * If the key is NON-UNIQUE (e.g. City/Stream): DO NOT break.\r
   - When EOF is reached (except EOFError):\r
     * If found is still False: display "Record not found".\r
\r
2. CANONICAL SEARCH FUNCTION TEMPLATE (CBSE 3-MARK QUESTION)\r
   import pickle\r
\r
   def search_by_roll(filename="student.dat", target_roll=101):\r
       found = False\r
       try:\r
           with open(filename, "rb") as f:\r
               try:\r
                   while True:\r
                       rec = pickle.load(f)\r
                       if rec["roll"] == target_roll:\r
                           print(f"[+] Record Found: Roll {rec['roll']} | {rec['name']} | Marks: {rec['marks']}")\r
                           found = True\r
                           break\r
               except EOFError:\r
                   pass\r
       except FileNotFoundError:\r
           print("[!] Error: File does not exist yet.")\r
           return\r
\r
       if not found:\r
           print(f"[-] Record with Roll {target_roll} not found.")\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,m=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 6: Binary Record Search Laboratory (Unique & Non-Unique Keys)\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
import pickle\r
import os\r
\r
def setup_search_database(filename="students_search.dat"):\r
    records = [\r
        {"roll": 101, "name": "Mamata", "city": "Barrackpore", "marks": 96.5},\r
        {"roll": 102, "name": "Mahima", "city": "Shyamnagar", "marks": 94.0},\r
        {"roll": 103, "name": "Susmita", "city": "Ichapur", "marks": 97.0},\r
        {"roll": 104, "name": "Debangshu", "city": "Barrackpore", "marks": 91.5},\r
        {"roll": 105, "name": "Sachin", "city": "Barrackpore", "marks": 89.0}\r
    ]\r
    with open(filename, "wb") as f:\r
        for r in records:\r
            pickle.dump(r, f)\r
    print(f"[+] Database initialized with {len(records)} student records.\\n")\r
\r
def search_unique_roll(filename, target_roll):\r
    print("=" * 65)\r
    print(f"SEARCH 1: UNIQUE KEY SEARCH (Roll Number = {target_roll})")\r
    print("=" * 65)\r
    found = False\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                rec = pickle.load(f)\r
                if rec["roll"] == target_roll:\r
                    print(f"[+] MATCH FOUND: Roll {rec['roll']} -> {rec['name']} from {rec['city']} (Marks: {rec['marks']})")\r
                    found = True\r
                    break # Unique key, stop searching!\r
        except EOFError:\r
            pass\r
            \r
    if not found:\r
        print(f"[-] Record with Roll {target_roll} not found in database.")\r
\r
def search_non_unique_city(filename, target_city):\r
    print("\\n" + "=" * 65)\r
    print(f"SEARCH 2: NON-UNIQUE QUERY (Students from '{target_city}')")\r
    print("=" * 65)\r
    matches = 0\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                rec = pickle.load(f)\r
                if rec["city"].lower() == target_city.lower():\r
                    matches += 1\r
                    print(f"  [{matches}] Roll {rec['roll']} | {rec['name']:<12} | Marks: {rec['marks']}")\r
        except EOFError:\r
            pass\r
            \r
    if matches == 0:\r
        print(f"[-] No students found from {target_city}.")\r
    else:\r
        print(f"[+] Total students found from {target_city}: {matches}")\r
\r
if __name__ == "__main__":\r
    db = "students_search.dat"\r
    setup_search_database(db)\r
    search_unique_roll(db, 103) # Found\r
    search_unique_roll(db, 999) # Not found\r
    search_non_unique_city(db, "Barrackpore") # Multiple matches\r
`;function w(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full",children:"Core CRUD Query"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Searching Records: Locating Records by Roll Number, Employee ID, or Name"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Master sequential record querying in binary files. Implement linear search traversal, utilize the ",e.jsx("code",{children:"found"})," tracking flag, differentiate unique vs non-unique queries, and handle missing record boundaries gracefully."]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(s,{size:18})," Unique Key Search (Roll No / ID)"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["When searching by a primary key (like Roll Number), execute ",e.jsx("code",{children:"break"})," immediately upon discovering the match to skip remaining file bytes."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("p",{children:"if rec['roll'] == search_roll:"}),e.jsxs("p",{className:"pl-4",children:["print(rec); found = True; ",e.jsx("strong",{className:"text-white",children:"break"})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(i,{size:18})," Non-Unique Query (City / Stream)"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["When multiple students can match (e.g. City = 'Barrackpore'), ",e.jsx("strong",{className:"text-purple-300",children:"DO NOT BREAK"}),"! Traverse until ",e.jsx("code",{children:"EOFError"})," to display all matching entries."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-purple-300 space-y-1",children:[e.jsx("p",{children:"if rec['city'].lower() == target.lower():"}),e.jsxs("p",{className:"pl-4",children:["print(rec); matches += 1 ",e.jsx("strong",{className:"text-slate-400",children:"# No break!"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:18})," The 'found = False' Flag Pattern (Anti-Pitfall Design)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-red-950/20 border border-red-500/30 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-red-400",children:"Deadly Student Mistake"}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded font-mono text-slate-300",children:["if rec['roll'] == target:",e.jsx("br",{}),"  print(rec)",e.jsx("br",{}),"else:",e.jsx("br",{}),'  print("Not Found!") ',e.jsx("span",{className:"text-red-400",children:"# WRONG!"})]}),e.jsxs("p",{className:"text-slate-400",children:['This prints "Not Found!" for ',e.jsx("strong",{children:"every single student"})," in the file who isn't the target before finally reaching the match!"]})]}),e.jsxs("div",{className:"p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-400",children:"Correct Board Solution"}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded font-mono text-slate-300",children:["found = False",e.jsx("br",{}),"# Loop through all records...",e.jsx("br",{}),"if rec['roll'] == target: found = True; break",e.jsx("br",{}),"# AFTER loop finishes:",e.jsx("br",{}),'if not found: print("Record Not Found!")']}),e.jsxs("p",{className:"text-slate-400",children:['Guarantees the "Not Found" message is printed ',e.jsx("strong",{children:"exactly once"})," only if the key was truly absent across the entire file."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(l,{size:18,className:"text-purple-400"})," Binary Search Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"binary_search_records_lab.py"})]}),e.jsx(a,{fileModule:m,title:"binary_search_records_lab.py",highlightLines:[27,28,29,31,50]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(c,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Putting ",e.jsx("code",{children:'else: print("Not found")'})," inside the while loop."]}),e.jsxs("li",{children:["• Forgetting ",e.jsx("code",{children:"found = True"})," when a match occurs."]}),e.jsx("li",{children:"• Breaking out of the loop when searching by non-unique fields like City or Subject."})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(d,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Open exclusively in ",e.jsx("code",{children:"'rb'"})," mode for search functions."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:".lower()"})," on string keys to ensure case-insensitive matching."]}),e.jsxs("li",{children:["• Always test ",e.jsx("code",{children:"if not found:"})," outside the loop after EOF."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(h,{size:16})," CBSE Practical Examination Standard (Program #4)"]}),e.jsxs("p",{children:['"Search for a given roll number in ',e.jsx("code",{children:"STUDENT.DAT"}),' and display name and marks. If not found, display appropriate message." This is the official CBSE practical syllabus program! Master the ',e.jsx("code",{children:"found = False"})," pattern to get full marks."]})]}),e.jsx(n,{title:"CBSE Class XII CS 083 · Topic 6 FAQs: Searching Binary Records",questions:p}),e.jsx(t,{content:u,title:"CBSE Class XII CS 083 – Topic 6 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic6_binary_search.txt"}),e.jsx(r,{note:"To Mamata and Mahima: When writing the search function in your board exam paper, remember where 'if not found:' goes! It belongs AFTER the loop, outside the while block. Placing it inside is the #1 mistake students make. — Sukanta Hui"})]})})}export{w as default};
