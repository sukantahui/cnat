import{j as e}from"./vendor-react-core-ChRuzK86.js";import{F as t,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{h as l,dE as d,a_ as c,d as p,k as r,j as i,u as o,b2 as m,F as u,_ as h,R as f,e as x,b6 as g,dF as b,ah as y,x as w}from"./vendor-icons-DglONwLN.js";const k=[{id:1,question:"What are the two standard approaches to store multiple student records in a binary file using `pickle`?",options:["Approach 1: Dump individual dictionaries sequentially; Approach 2: Store all dictionaries inside a single list and dump the list once","Approach 1: Convert to text; Approach 2: Convert to CSV","Approach 1: Use zip; Approach 2: Use tar","Approach 1: Use SQL; Approach 2: Use HTML"],correctAnswer:0,explanation:"Records can either be dumped one-by-one (requires loop + EOFError to read) or packed into a list of dictionaries dumped in a single call.",hint:"Sequential individual dumps vs single list dump."},{id:2,question:"If 10 student dictionaries are stored inside a single list `students = [{...}, ...]`, how many times must `pickle.dump()` be called to write them all?",options:["10 times","Exactly 1 time: pickle.dump(students, f)","100 times","2 times"],correctAnswer:1,explanation:"Pickle serializes the entire list object and all its contained dictionaries in a single operation.",hint:"Single dump of container list."},{id:3,question:"If 10 student dictionaries were pickled inside a single list `pickle.dump(students, f)`, how many times must `pickle.load(f)` be called to retrieve all 10 records?",options:["10 times inside a loop","Exactly 1 time: students = pickle.load(f)","Depends on EOFError","0 times"],correctAnswer:1,explanation:"A single `pickle.load(f)` call restores the entire container list with all 10 records intact.",hint:"Single load restores full list."},{id:4,question:"Consider a nested dictionary: `student = {'roll': 1, 'info': {'name': 'Mamata', 'marks': [95, 98, 92]}}`. Can `pickle.dump()` serialize this structure?",options:["No, nested dictionaries are not supported","Yes, pickle handles arbitrary levels of object nesting seamlessly","Only if marks is converted to a string","Only with json module"],correctAnswer:1,explanation:"Pickle seamlessly handles arbitrary levels of nested lists, dictionaries, tuples, and sets.",hint:"Arbitrary nesting supported."},{id:5,question:"What is an advantage of dumping records individually (Approach 1) over dumping a single list (Approach 2)?",options:["New records can be appended easily in 'ab' mode without reading all existing records into memory first","It uses more disk space","It requires no EOFError","It is slower"],correctAnswer:0,explanation:"With individual dumps, new records can simply be appended to the end of the file via `'ab'` mode without loading the whole file.",hint:"Append without full file load."},{id:6,question:"What is an advantage of dumping a single list of dictionaries (Approach 2)?",options:["A single pickle.load() retrieves the whole database without needing an EOFError while loop","It allows appending in 'ab' mode easily","It works in Notepad","It requires no import pickle"],correctAnswer:0,explanation:"Reading a single list avoids EOFError loops and allows direct list operations like `.sort()` and `.filter()`.",hint:"Single load without EOFError loop."},{id:7,question:"Consider the record: `rec = {'roll': 101, 'name': 'Mahima', 'marks': [90, 85, 95]}`. How do you compute the percentage?",options:["sum(rec['marks']) / len(rec['marks'])","rec['marks'] * 100","avg(rec['marks'])","rec['marks'].sum()"],correctAnswer:0,explanation:"`sum(rec['marks']) / len(rec['marks'])` calculates the average of the marks list.",hint:"sum() / len()."},{id:8,question:`Assertion (A): Pickling complex records preserves the data types of dictionary values (integers remain int, floats remain float).
Reason (R): Serialization stores type identifiers alongside raw binary data values.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Pickle encodes schema metadata so types are faithfully restored without manual casting.",hint:"Preserves native types."},{id:9,question:"How can you sort a list of student dictionaries by marks in descending order after loading from a binary file?",options:["students.sort(key=lambda x: x['marks'], reverse=True)","sort(students)","students.sort('marks')","pickle.sort(students)"],correctAnswer:0,explanation:"Using `key=lambda x: x['marks'], reverse=True` sorts dictionaries by marks in descending order.",hint:"sort with lambda key."},{id:10,question:"What error occurs if you try to append a single dictionary to a binary file where data was originally stored as a single list?",options:["File corruption or mismatched unpickling schema when reading subsequent records","SyntaxError","TypeError: cannot append to list","No error, Python merges them automatically"],correctAnswer:0,explanation:"Mixing storage schemas (dumping a list, then dumping a single dict) causes deserialization confusion.",hint:"Mismatched storage schema."},{id:11,question:"In a CBSE 3-mark practical question: 'Store employee records [EmpID, Name, Salary, Department] in emp.dat'. Which data structure is best to represent each employee?",options:["Dictionary (e.g. {'empid': id, 'name': n, 'salary': s, 'dept': d})","Single integer","Float number","String with semicolons"],correctAnswer:0,explanation:"A dictionary with descriptive keys is the canonical CBSE best-practice structure.",hint:"Dictionary with descriptive keys."},{id:12,question:"Consider: `emp = {'id': 101, 'name': 'Debangshu', 'allowances': {'da': 5000, 'hra': 8000}}`. What is `emp['allowances']['hra']`?",options:["5000","8000","13000","Raises KeyError"],correctAnswer:1,explanation:"Accessing nested dictionary keys retrieves the inner value: 8000.",hint:"Nested dictionary lookup."},{id:13,question:"What happens if you pickle a student object containing circular references (e.g. `a['friend'] = b; b['friend'] = a`)?",options:["Infinite recursion crash","Pickle handles circular references safely by tracking object IDs with memo tables","Deletes both objects","Raises RecursionError always"],correctAnswer:1,explanation:"Python's `pickle` engine maintains an internal memo table to handle circular references safely.",hint:"Internal memo table handles cycles."},{id:14,question:"Consider the code:\n```python\nwith open('students.dat', 'wb') as f:\n    pickle.dump([{'id': 1}, {'id': 2}], f)\n```\nWhat is the type of the unpickled object?",options:["dict","list of dicts","tuple","generator"],correctAnswer:1,explanation:"The outer container was a `list`, so unpickling yields `<class 'list'>` containing the dictionaries.",hint:"list of dicts."},{id:15,question:"When storing 1,000 student records, which approach is more RAM-efficient when reading records one-by-one to search for a single Roll number?",options:["Sequential individual dumps: only one record is in RAM at a time during the loop","Single list dump: all 1,000 records must be loaded into memory simultaneously","Both use identical RAM","Neither uses RAM"],correctAnswer:0,explanation:"Sequential dumps stream one dictionary into RAM at a time, maintaining constant O(1) memory usage.",hint:"Constant O(1) memory per record."},{id:16,question:"How do you access the name of the second student in a loaded list `students`?",options:["students[1]['name']","students[2]['name']","students['name'][1]","students.get(1)"],correctAnswer:0,explanation:"Python uses 0-based indexing; `students[1]` represents the second student dictionary.",hint:"Index 1 is the second element."},{id:17,question:`Assertion (A): Pickling a list of dictionaries is the easiest way to perform binary updates.
Reason (R): The list can be modified in RAM using standard list methods and rewritten to disk in one dump call.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Loading the full list, updating the dictionary in-memory, and dumping back in `'wb'` mode is simple and effective.",hint:"In-memory update and dump."},{id:18,question:"What function calculates the highest marks from a list of records `recs`?",options:["max(r['marks'] for r in recs)","recs.max('marks')","max(recs)","recs['marks'].highest()"],correctAnswer:0,explanation:"`max(r['marks'] for r in recs)` computes the maximum marks using a generator expression.",hint:"max with generator."},{id:19,question:"What happens if a field like `'bonus'` is added to some employee dictionaries but not others?",options:["Pickle fails with SchemaError","Pickle saves heterogeneous dictionaries without error; missing keys must be checked with 'in' or .get()","Fills with None automatically","Raises KeyError during dump"],correctAnswer:1,explanation:"Python dictionaries are dynamically typed; pickle stores whatever keys exist in each individual dictionary.",hint:"Dynamic heterogeneous dictionaries."},{id:20,question:"How do you safely query an optional key like `'bonus'` without risking `KeyError`?",options:["rec.get('bonus', 0)","rec['bonus']","rec.bonus()","rec.find('bonus')"],correctAnswer:0,explanation:"`dict.get('bonus', 0)` returns the value if present, or `0` if the key is missing.",hint:"dict.get with default."},{id:21,question:"Consider: `rec = {'roll': 1, 'grades': ('A', 'B', 'A')}`. What type is `rec['grades']`?",options:["list","tuple","str","set"],correctAnswer:1,explanation:"The parentheses define an immutable `tuple`.",hint:"tuple type."},{id:22,question:"In CBSE board examination practical files, what is Program #4 typically titled?",options:["'Create a binary file with name and roll number. Search for a given roll number and display name, if not found display appropriate message'","'Create a web server in Python'","'Write an operating system kernel'","'Compile C++ code in Python'"],correctAnswer:0,explanation:"Program #4 in official CBSE practical syllabus specifies creating and searching binary student records.",hint:"Official CBSE Program #4."},{id:23,question:"Can a set like `{'Physics', 'Chemistry'}` be stored as a dictionary value in pickled records?",options:["Yes, sets are picklable","No, sets are forbidden in pickle","Only frozen sets","Only on Linux"],correctAnswer:0,explanation:"Python sets are fully picklable and restored intact upon unpickling.",hint:"Sets are picklable."},{id:24,question:"What is the result of `len(rec)` for `rec = {'roll': 101, 'name': 'Mamata', 'marks': 96}`?",options:["3","1","6","Depends on string length"],correctAnswer:0,explanation:"The dictionary contains 3 distinct key-value pairs, so `len(rec)` is 3.",hint:"Number of keys."},{id:25,question:"In a CBSE 3-mark question: 'Write a program to display all student records where stream is 'SCIENCE''. Which condition is correct inside the unpickling loop?",options:["if rec.get('stream', '').upper() == 'SCIENCE': print(rec)","if 'SCIENCE' in rec: print(rec)","if rec['stream'] = 'SCIENCE': print(rec)","if stream == 'SCIENCE': print(rec)"],correctAnswer:0,explanation:"`rec.get('stream', '').upper() == 'SCIENCE'` safely checks the stream field case-insensitively.",hint:"get with upper case comparison."}],E=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 5: COMPLEX RECORDS STORAGE - LISTS OF DICTIONARIES & NESTED DATA\r
======================================================================\r
\r
1. THE TWO ARCHITECTURAL STORAGE PATTERNS\r
\r
   PATTERN A: SEQUENTIAL INDIVIDUAL RECORD DUMPS (RECOMMENDED FOR LARGE FILES)\r
   - Storing:\r
     with open("students.dat", "ab") as f:\r
         pickle.dump(student_dict_1, f)\r
         pickle.dump(student_dict_2, f)\r
   - Reading:\r
     with open("students.dat", "rb") as f:\r
         try:\r
             while True:\r
                 record = pickle.load(f)\r
         except EOFError:\r
             pass\r
   - Advantage: Can append new records anytime in 'ab' mode without loading\r
     entire database into RAM.\r
\r
   PATTERN B: CONTAINER LIST DUMP (RECOMMENDED FOR SMALL IN-MEMORY DATASETS)\r
   - Storing:\r
     with open("students.dat", "wb") as f:\r
         pickle.dump(all_students_list, f)  # Single dump call!\r
   - Reading:\r
     with open("students.dat", "rb") as f:\r
         all_students_list = pickle.load(f)  # Single load call!\r
   - Advantage: No EOFError while loop needed; easy list sorting and filtering.\r
\r
2. CBSE BOARD STANDARD RECORD SCHEMA\r
   record = {\r
       "roll": 101,\r
       "name": "Mamata",\r
       "stream": "Science",\r
       "marks": [95.0, 98.0, 92.5]  # Nested list of marks\r
   }\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,N=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 5: Complex Records Storage Laboratory - Lists of Dictionaries\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
import pickle\r
import os\r
\r
def demo_pattern_a_sequential_dumps(filename="students_seq.dat"):\r
    print("=" * 65)\r
    print("PATTERN A: SEQUENTIAL INDIVIDUAL DICTIONARY DUMPS")\r
    print("=" * 65)\r
    \r
    records = [\r
        {"roll": 101, "name": "Mamata", "marks": [96, 98, 92], "stream": "Science"},\r
        {"roll": 102, "name": "Mahima", "marks": [90, 94, 88], "stream": "Commerce"},\r
        {"roll": 103, "name": "Susmita", "marks": [95, 96, 97], "stream": "Science"}\r
    ]\r
    \r
    with open(filename, "wb") as f:\r
        for r in records:\r
            pickle.dump(r, f)\r
    print(f"[+] Dumped {len(records)} sequential records to '{filename}'.")\r
    \r
    print("[*] Reading back using try...except EOFError:")\r
    with open(filename, "rb") as f:\r
        try:\r
            while True:\r
                rec = pickle.load(f)\r
                avg = sum(rec["marks"]) / len(rec["marks"])\r
                print(f"  Roll {rec['roll']} | {rec['name']:<10} | Stream: {rec['stream']:<9} | Avg: {avg:.2f}%")\r
        except EOFError:\r
            pass\r
\r
def demo_pattern_b_container_list(filename="students_container.dat"):\r
    print("\\n" + "=" * 65)\r
    print("PATTERN B: CONTAINER LIST DUMP IN A SINGLE CALL")\r
    print("=" * 65)\r
    \r
    students_list = [\r
        {"roll": 201, "name": "Debangshu", "marks": 92.5, "stream": "Science"},\r
        {"roll": 202, "name": "Sachin", "marks": 89.0, "stream": "Humanities"},\r
        {"roll": 203, "name": "Swadeep", "marks": 95.0, "stream": "Science"}\r
    ]\r
    \r
    # Single dump call for the entire collection!\r
    with open(filename, "wb") as f:\r
        pickle.dump(students_list, f)\r
    print(f"[+] Dumped full container list to '{filename}'. Size: {os.path.getsize(filename)} bytes.")\r
    \r
    # Single load call retrieves the entire list!\r
    with open(filename, "rb") as f:\r
        loaded_list = pickle.load(f)\r
    print(f"[+] Retrieved list in ONE call. Type: {type(loaded_list)}, Total: {len(loaded_list)}")\r
    for s in loaded_list:\r
        print(f"  Loaded Student: {s['name']} (Roll {s['roll']}) -> {s['marks']}%")\r
\r
if __name__ == "__main__":\r
    demo_pattern_a_sequential_dumps()\r
    demo_pattern_b_container_list()\r
`;function A(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Database Schema Design"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Writing Complex Data: Storing Lists of Dictionaries and Nested Records"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Explore advanced schema design for binary persistence. Compare sequential record streaming versus container list serializations, manage nested dictionary hierarchies, and perform statistical aggregations."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(l,{size:18})," Pattern A: Sequential Record Dumps"]}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Each record dictionary is pickled individually. Allows appending new records to disk without loading existing records into RAM."}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-purple-300 space-y-1",children:[e.jsx("p",{children:"for rec in records: pickle.dump(rec, f)"}),e.jsx("p",{className:"text-slate-500",children:"# Read with try ... while True ... except EOFError"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(d,{size:18})," Pattern B: Container List Dump"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["All records are stored in a single Python list. One ",e.jsx("code",{children:"pickle.dump(list, f)"})," call writes everything; one ",e.jsx("code",{children:"pickle.load(f)"})," retrieves all."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("p",{children:"pickle.dump(students_list, f) # Single call"}),e.jsx("p",{className:"text-slate-500",children:"# Read with students = pickle.load(f)"})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(c,{size:18})," Real-World CBSE Student Record Schema"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl font-mono text-xs text-slate-300 space-y-1.5 border border-slate-800",children:[e.jsx("p",{className:"text-purple-400 font-bold",children:"student_record = {"}),e.jsxs("p",{className:"pl-4",children:['"roll": ',e.jsx("span",{className:"text-amber-300",children:"101"}),","]}),e.jsxs("p",{className:"pl-4",children:['"name": ',e.jsx("span",{className:"text-emerald-300",children:'"Mamata"'}),","]}),e.jsxs("p",{className:"pl-4",children:['"locality": ',e.jsx("span",{className:"text-emerald-300",children:'"Barrackpore"'}),","]}),e.jsxs("p",{className:"pl-4",children:['"marks": [',e.jsx("span",{className:"text-amber-300",children:"96"}),", ",e.jsx("span",{className:"text-amber-300",children:"98"}),", ",e.jsx("span",{className:"text-amber-300",children:"92"}),"], ",e.jsx("span",{className:"text-slate-500",children:"# Nested list"})]}),e.jsxs("p",{className:"pl-4",children:['"is_eligible": ',e.jsx("span",{className:"text-sky-300",children:"True"})]}),e.jsx("p",{className:"text-purple-400 font-bold",children:"}"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(p,{size:18,className:"text-purple-400"})," Complex Records Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"complex_records_storage_lab.py"})]}),e.jsx(a,{fileModule:N,title:"complex_records_storage_lab.py",highlightLines:[21,30,44,49]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(r,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsx("li",{children:"• Mixing Pattern A and Pattern B in the same file, causing unpickling schema confusion."}),e.jsxs("li",{children:["• Accessing nested keys without checking existence, triggering ",e.jsx("code",{children:"KeyError"}),"."]}),e.jsxs("li",{children:["• Forgetting that ",e.jsx("code",{children:"pickle.load()"})," on a container list returns a list, not individual dictionaries."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(i,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• In CBSE board exams, stick to ",e.jsx("strong",{children:"Pattern A (Sequential individual dumps)"})," unless specified otherwise."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:"dict.get('key', default)"})," for safe access to optional fields."]}),e.jsxs("li",{children:["• When averaging lists of marks, use ",e.jsx("code",{children:"sum(marks) / len(marks)"}),"."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:16})," CBSE Board Examination Structure"]}),e.jsxs("p",{children:['CBSE questions typically specify: "A binary file ',e.jsx("code",{children:"STUDENT.DAT"})," has structure ",e.jsx("code",{children:"[RollNo, Name, Marks]"}),'." Representing each record as a dictionary ',e.jsx("code",{children:"{'roll': r, 'name': n, 'marks': m}"})," and pickling sequentially is the industry and board gold standard."]})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 5 FAQs: Complex Records Storage",questions:k}),e.jsx(n,{content:E,title:"CBSE Class XII CS 083 – Topic 5 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic5_complex_records.txt"}),e.jsx(s,{note:"To all students at Barrackpore: Storing records as dictionaries makes searching and filtering incredibly intuitive! When we build Search, Update, and Delete in the upcoming topics, you will see how easy it is to test rec['roll'] == search_roll. Master this schema! — Sukanta Hui"})]})})}const G=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),j=[{id:1,question:"In a CBSE binary file search question, what algorithm is utilized to search through sequentially pickled records?",options:["Binary Search","Linear Search","Bubble Sort","Hash Indexing"],correctAnswer:1,explanation:"Because pickled records vary in byte length and lack random index tables, a linear search from byte 0 to EOF is required.",hint:"Linear search traversal."},{id:2,question:"What is the purpose of the boolean `found = False` flag in binary file search algorithms?",options:["To count total records","To track whether a matching record was discovered and trigger an 'Item not found' message if False after EOF","To stop the while loop immediately","To delete unmatched records"],correctAnswer:1,explanation:"The `found` flag prevents false-positive 'Record not found' messages during iteration and reports missing records after EOF.",hint:"Found confirmation flag."},{id:3,question:`Consider the code:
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
Reason (R): Serialized records have variable byte lengths, preventing instant calculation of middle record byte offsets.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Because pickled object lengths vary, one cannot jump to record N/2 without scanning prior records.",hint:"Variable length byte streams prevent binary search."},{id:17,question:"In a CBSE 3-mark question: 'Write a function search_emp(empid) to search and display details of employee with empid in emp.dat'. Which exception must be handled?",options:["EOFError","KeyError","NameError","ZeroDivisionError"],correctAnswer:0,explanation:"Handling `EOFError` is mandatory to safely terminate the linear search loop.",hint:"EOFError is mandatory."},{id:18,question:"What is output if 3 students match the search criteria in `student.dat`?",options:["All 3 student details are printed","Only the first one","Only the last one","Raises Error"],correctAnswer:0,explanation:"If `break` is omitted for non-unique queries, all 3 matching student records are displayed.",hint:"All matching records printed."},{id:19,question:"What happens if `open('student.dat', 'rb')` fails because the file does not exist?",options:["Raises FileNotFoundError","Raises EOFError","Creates the file","Returns False"],correctAnswer:0,explanation:"Attempting to read a missing file raises `FileNotFoundError`.",hint:"FileNotFoundError on missing file."},{id:20,question:"How can `FileNotFoundError` be handled gracefully in a search function?",options:["Wrap open() in try ... except FileNotFoundError: print('File does not exist yet!')","Use mode 'wb'","Delete the script","Ignore it"],correctAnswer:0,explanation:"Wrapping in `try ... except FileNotFoundError:` informs the user politely if the file hasn't been created yet.",hint:"Catch FileNotFoundError."},{id:21,question:"Consider: `rec = {'roll': 102, 'name': 'Mahima'}`. What does `rec['name'].startswith('M')` evaluate to?",options:["True","False","None","Raises AttributeError"],correctAnswer:0,explanation:"'Mahima' begins with 'M', so `startswith('M')` returns True.",hint:"True for 'Mahima'."},{id:22,question:"What is the return type of a search function designed to return a record dictionary?",options:["dict if found, None if not found","list only","str only","bool only"],correctAnswer:0,explanation:"Returning the found `dict` (or `None` on failure) is standard Pythonic functional design.",hint:"dict or None."},{id:23,question:"Can multiple search criteria be combined using boolean operators (e.g. `marks > 90 and city == 'Barrackpore'`)?",options:["Yes, using standard 'and' / 'or' operators","No, binary files allow single conditions only","Only with SQL","Only with lambda"],correctAnswer:0,explanation:"Standard Python compound boolean expressions work seamlessly on record dictionaries.",hint:"Compound boolean expressions."},{id:24,question:"In CBSE board marking schemes, what is awarded for checking `rec['roll'] == search_roll` inside the loop?",options:["1 mark","0 marks","Full 3 marks","1/4 mark"],correctAnswer:0,explanation:"The conditional match statement carries 1 full mark in the official marking rubric.",hint:"Match condition carries 1 mark."},{id:25,question:"A practical exam question states: 'Display message RECORD FOUND when student is found, otherwise display RECORD NOT FOUND'. Where should the NOT FOUND check be placed?",options:["After the while loop inside/after the except EOFError block (tested via 'if not found:')","Inside the while loop as an else branch","At the start of the function","Inside the open statement"],correctAnswer:0,explanation:"Testing `if not found:` after the loop has exhausted all records guarantees the message only displays when no match exists.",hint:"After loop exhaustion."}],v=`======================================================================\r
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
======================================================================`,R=`"""\r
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
`;function T(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full",children:"Core CRUD Query"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Searching Records: Locating Records by Roll Number, Employee ID, or Name"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Master sequential record querying in binary files. Implement linear search traversal, utilize the ",e.jsx("code",{children:"found"})," tracking flag, differentiate unique vs non-unique queries, and handle missing record boundaries gracefully."]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(m,{size:18})," Unique Key Search (Roll No / ID)"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["When searching by a primary key (like Roll Number), execute ",e.jsx("code",{children:"break"})," immediately upon discovering the match to skip remaining file bytes."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-sky-300 space-y-1",children:[e.jsx("p",{children:"if rec['roll'] == search_roll:"}),e.jsxs("p",{className:"pl-4",children:["print(rec); found = True; ",e.jsx("strong",{className:"text-white",children:"break"})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-400 flex items-center gap-2",children:[e.jsx(u,{size:18})," Non-Unique Query (City / Stream)"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["When multiple students can match (e.g. City = 'Barrackpore'), ",e.jsx("strong",{className:"text-purple-300",children:"DO NOT BREAK"}),"! Traverse until ",e.jsx("code",{children:"EOFError"})," to display all matching entries."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-purple-300 space-y-1",children:[e.jsx("p",{children:"if rec['city'].lower() == target.lower():"}),e.jsxs("p",{className:"pl-4",children:["print(rec); matches += 1 ",e.jsx("strong",{className:"text-slate-400",children:"# No break!"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(l,{size:18})," The 'found = False' Flag Pattern (Anti-Pitfall Design)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-red-950/20 border border-red-500/30 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-red-400",children:"Deadly Student Mistake"}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded font-mono text-slate-300",children:["if rec['roll'] == target:",e.jsx("br",{}),"  print(rec)",e.jsx("br",{}),"else:",e.jsx("br",{}),'  print("Not Found!") ',e.jsx("span",{className:"text-red-400",children:"# WRONG!"})]}),e.jsxs("p",{className:"text-slate-400",children:['This prints "Not Found!" for ',e.jsx("strong",{children:"every single student"})," in the file who isn't the target before finally reaching the match!"]})]}),e.jsxs("div",{className:"p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-400",children:"Correct Board Solution"}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded font-mono text-slate-300",children:["found = False",e.jsx("br",{}),"# Loop through all records...",e.jsx("br",{}),"if rec['roll'] == target: found = True; break",e.jsx("br",{}),"# AFTER loop finishes:",e.jsx("br",{}),'if not found: print("Record Not Found!")']}),e.jsxs("p",{className:"text-slate-400",children:['Guarantees the "Not Found" message is printed ',e.jsx("strong",{children:"exactly once"})," only if the key was truly absent across the entire file."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(h,{size:18,className:"text-purple-400"})," Binary Search Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"binary_search_records_lab.py"})]}),e.jsx(a,{fileModule:R,title:"binary_search_records_lab.py",highlightLines:[27,28,29,31,50]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(r,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Putting ",e.jsx("code",{children:'else: print("Not found")'})," inside the while loop."]}),e.jsxs("li",{children:["• Forgetting ",e.jsx("code",{children:"found = True"})," when a match occurs."]}),e.jsx("li",{children:"• Breaking out of the loop when searching by non-unique fields like City or Subject."})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(i,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Open exclusively in ",e.jsx("code",{children:"'rb'"})," mode for search functions."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:".lower()"})," on string keys to ensure case-insensitive matching."]}),e.jsxs("li",{children:["• Always test ",e.jsx("code",{children:"if not found:"})," outside the loop after EOF."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:16})," CBSE Practical Examination Standard (Program #4)"]}),e.jsxs("p",{children:['"Search for a given roll number in ',e.jsx("code",{children:"STUDENT.DAT"}),' and display name and marks. If not found, display appropriate message." This is the official CBSE practical syllabus program! Master the ',e.jsx("code",{children:"found = False"})," pattern to get full marks."]})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 6 FAQs: Searching Binary Records",questions:j}),e.jsx(n,{content:v,title:"CBSE Class XII CS 083 – Topic 6 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic6_binary_search.txt"}),e.jsx(s,{note:"To Mamata and Mahima: When writing the search function in your board exam paper, remember where 'if not found:' goes! It belongs AFTER the loop, outside the while block. Placing it inside is the #1 mistake students make. — Sukanta Hui"})]})})}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),S=[{id:1,question:"Why is updating a record in a binary file more challenging than simply appending a new record?",options:["Because the updated record may have a different serialized byte length than the original record","Because binary files cannot be opened in write mode","Because Python deletes the file automatically","Because pickle cannot overwrite integers"],correctAnswer:0,explanation:"If the new pickled record has more or fewer bytes than the original, in-place overwriting corrupts adjacent records or leaves trailing garbage bytes.",hint:"Variable serialized byte lengths."},{id:2,question:"What is the industry and CBSE recommended safest mechanism to update records in a binary file?",options:["The Temporary File Staging Pattern: read from source, write modified/unmodified records to temp.dat, then remove and rename","Rebooting the computer","Using mode 'w'","Calling f.update()"],correctAnswer:0,explanation:"Using a staging temporary file (`temp.dat`) guarantees 100% data integrity and handles arbitrary size changes safely.",hint:"Temporary file staging pattern."},{id:3,question:"Which Python standard library module provides `os.remove()` and `os.rename()` for the temporary file update pattern?",options:["sys","os","pickle","shutil"],correctAnswer:1,explanation:"The `os` module provides operating system filesystem primitives `os.remove()` and `os.rename()`.",hint:"os module."},{id:4,question:"In the temporary file update pattern, what must be done BEFORE calling `os.remove('student.dat')` and `os.rename('temp.dat', 'student.dat')`?",options:["Both source and destination file handles must be formally closed (f.close() or exit with block)","The computer must be restarted","f.seek(0) must be called","The file must be unpickled"],correctAnswer:0,explanation:"On Windows, attempting to remove or rename an open file raises `PermissionError: [WinError 32] The process cannot access the file because it is being used by another process`.",hint:"Files must be closed first."},{id:5,question:"Consider updating a student's marks in-place using mode `'rb+'`. How is the file pointer positioned back to the start of the matching record?",options:["By saving the byte position via `pos = f.tell()` before reading the record, then calling `f.seek(pos)` upon match","Calling f.seek(0)","Calling f.seek(-1)","Using f.rewind()"],correctAnswer:0,explanation:"Recording `pos = f.tell()` prior to `pickle.load(f)` captures the exact starting byte offset of that record.",hint:"Save pos = f.tell() before load."},{id:6,question:"What danger exists when doing in-place update with `'rb+'` if the updated record produces more bytes than the original?",options:["The new bytes overwrite and corrupt the header bytes of the subsequent student record!","The file doubles in size","Python refuses to run","No danger exists"],correctAnswer:0,explanation:"Overwriting in-place with a larger byte stream writes over the beginning bytes of the next record, ruining it.",hint:"Overwrites next record."},{id:7,question:"Why does the temporary file update pattern completely eliminate the byte-length corruption risk?",options:["Because records are sequentially rewritten from scratch into a fresh file stream","Because temp files are compressed","Because temp files ignore pickle","Because temp files have infinite size"],correctAnswer:0,explanation:"Each record is cleanly serialized into a brand new stream, regardless of whether it grew or shrank.",hint:"Clean sequential rewrite."},{id:8,question:`Assertion (A): The temporary file update pattern is the standard accepted solution in CBSE Class 12 board examinations.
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
What does \`temp.dat\` contain after this loop?`,options:["All records from stud.dat, with roll 101 updated to 98.5 marks","Only roll 101","Empty file","Only un-updated records"],correctAnswer:0,explanation:"Every record is dumped to `temp.dat`; for roll 101 the marks are modified before dumping.",hint:"All records copied with update."},{id:10,question:"In the temporary file update pattern, what happens if the target record to update is NOT found in the database?",options:["temp.dat contains identical records to original; original is safely replaced without changes","Raises FileNotFoundError","Original file is deleted without replacement","Crashes Python"],correctAnswer:0,explanation:"If no match occurs, `temp.dat` is an exact clone of the original file; reporting 'Record not found' alerts the user.",hint:"Safe clone if not found."},{id:11,question:"What should be done with `temp.dat` if `fin` could not be opened because `student.dat` was missing?",options:["Never create temp.dat if student.dat is missing","Rename temp.dat anyway","Delete the disk","Ignore"],correctAnswer:0,explanation:"Verify `os.path.exists('student.dat')` before creating the temporary file.",hint:"Verify existence first."},{id:12,question:"What does `os.remove('student.dat')` do?",options:["Deletes student.dat from disk","Clears RAM memory","Closes the file handle","Renames the file"],correctAnswer:0,explanation:"`os.remove()` deletes the specified file from secondary storage.",hint:"Deletes file."},{id:13,question:"What does `os.rename('temp.dat', 'student.dat')` do?",options:["Renames temp.dat to student.dat","Creates a copy","Deletes temp.dat","Opens the file in editor"],correctAnswer:0,explanation:"`os.rename(src, dst)` changes the name of `temp.dat` to `student.dat`.",hint:"Renames file."},{id:14,question:"What exception is raised if `os.rename('temp.dat', 'student.dat')` is called while `student.dat` still exists on Windows?",options:["FileExistsError","ValueError","KeyError","None"],correctAnswer:0,explanation:"On Windows, `os.rename()` fails if destination already exists; calling `os.remove(dst)` first or using `os.replace()` resolves this.",hint:"Must remove destination first on Windows."},{id:15,question:"Which function in Python 3.3+ performs an atomic rename, overwriting the destination file if it exists without needing explicit `os.remove()`?",options:["os.replace('temp.dat', 'student.dat')","os.swap()","os.overwrite()","os.move_force()"],correctAnswer:0,explanation:"`os.replace(src, dst)` atomically renames `src` to `dst`, overwriting `dst` cross-platform.",hint:"os.replace atomic rename."},{id:16,question:"Consider: `f = open('data.dat', 'rb+')`. How do you update the marks of student 101 in-place?",options:["pos = f.tell(); rec = pickle.load(f); if rec['roll'] == 101: rec['marks'] = 99; f.seek(pos); pickle.dump(rec, f)","pickle.dump(rec, f)","f.write(99)","f.update(101, 99)"],correctAnswer:0,explanation:"Recording `pos = f.tell()`, then rewinding `f.seek(pos)` and dumping updates the record in-place.",hint:"pos = tell, seek(pos), dump."},{id:17,question:"In a CBSE 3-mark practical question: 'Write a function update_marks(roll, new_marks) to update marks in student.dat'. How many marks are awarded for correctly rewriting the file?",options:["1 mark","0 marks","Full 3 marks","1/2 mark"],correctAnswer:0,explanation:"The file update logic (temporary file or in-place seek) carries 1 full mark in the marking rubric.",hint:"Update logic carries 1 mark."},{id:18,question:"Why is `with open(...) as fin, open(...) as fout:` especially helpful during updates?",options:["It opens both the source and temporary files simultaneously and guarantees both are closed upon block exit","It merges the files automatically","It converts files to JSON","It encrypts the records"],correctAnswer:0,explanation:"Dual context managers guarantee that both handles are released before any `os.remove` or `os.rename` calls.",hint:"Guarantees both closed."},{id:19,question:"What happens if a program crashes in the middle of writing `temp.dat` during an update?",options:["The original file student.dat remains completely untouched and safe!","Both files are destroyed","The computer halts","RAM is erased"],correctAnswer:0,explanation:"Because `student.dat` is not touched until `temp.dat` is complete, crashes never corrupt the original database.",hint:"Original remains safe."},{id:20,question:"Assertion (A): In-place updating with `'rb+'` is only 100% safe when the updated record byte length is identical to the original.\nReason (R): Any difference in serialized byte count causes truncation gaps or adjacent record corruption.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"In-place overwriting requires identical byte counts; otherwise staging files must be used.",hint:"Exact byte match required for in-place."},{id:21,question:"Consider: `rec['marks'] += 5`. What does this line do?",options:["Increments student's existing marks by 5 (e.g. grace marks)","Sets marks to 5","Deletes marks","Raises TypeError"],correctAnswer:0,explanation:"In-place addition `+=` adds 5 to the current value of `marks`.",hint:"Increment by 5."},{id:22,question:"What message should be displayed if the user requests an update for a non-existent roll number?",options:["'Record Not Found! No updates made.'","Raise ZeroDivisionError","Create dummy student","No message needed"],correctAnswer:0,explanation:"Clear feedback informs the user that the requested key was not present in the database.",hint:"Not found feedback."},{id:23,question:"Can a student's name be updated along with marks?",options:["Yes, any dictionary field can be modified before dumping to the temporary file","No, names are permanent","Only numbers can be updated","Only roll numbers"],correctAnswer:0,explanation:"Any key in the dictionary record can be updated before serialization.",hint:"Any dictionary key."},{id:24,question:"What is the return value of `os.remove('file.dat')`?",options:["None","Boolean True","0","Deleted file size"],correctAnswer:0,explanation:"`os.remove()` returns `None` upon successful deletion.",hint:"Returns None."},{id:25,question:"In CBSE board examinations, which algorithm guarantees maximum marks for file update questions?",options:["The Temporary File Staging Pattern (temp.dat + os.remove + os.rename)","Direct string slicing","Deleting the file and re-entering from keyboard","Using SQL inside Python"],correctAnswer:0,explanation:"The temporary file staging pattern is universally recognized and awarded maximum marks by CBSE evaluators.",hint:"Temporary file staging pattern."}],C=`======================================================================\r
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
======================================================================`,_=`"""\r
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
`;function I(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Core CRUD Mutation"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Updating Records in Binary Files: In-place Rewriting vs Temporary File Mechanism"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Master the art of modifying binary records safely. Understand why variable byte lengths make in-place overwriting perilous, and implement the bulletproof Temporary File Staging pattern using ",e.jsx("code",{children:"os.remove()"})," and ",e.jsx("code",{children:"os.rename()"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx(f,{size:18})," The 3-Step Staging Update Lifecycle"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-sky-300",children:"1. Stream & Mutate"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Open ",e.jsx("code",{children:"student.dat"})," in ",e.jsx("code",{children:"'rb'"})," and ",e.jsx("code",{children:"temp.dat"})," in ",e.jsx("code",{children:"'wb'"}),". Read records sequentially, update the target record, and write all records into ",e.jsx("code",{children:"temp.dat"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"2. Close & Unlock"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Exit the ",e.jsx("code",{children:"with"})," block. Both file handles are formally closed, releasing OS kernel locks so Windows permits file renaming."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"3. Remove & Promote"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Execute ",e.jsx("code",{children:"os.remove('student.dat')"})," to delete the outdated file, then call ",e.jsx("code",{children:"os.rename('temp.dat', 'student.dat')"})," to promote the updated database."]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-red-400 flex items-center gap-2",children:[e.jsx(r,{size:18})," In-Place 'rb+' Overwrite (High Risk)"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 leading-relaxed",children:[e.jsxs("li",{children:["• Requires saving ",e.jsx("code",{children:"pos = f.tell()"})," before every load."]}),e.jsxs("li",{children:["• If new record has more bytes, it ",e.jsx("strong",{className:"text-red-400",children:"overwrites the next record"}),"!"]}),e.jsx("li",{children:"• If new record has fewer bytes, trailing garbage bytes remain."})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(x,{size:18})," Temporary File Staging (100% Safe)"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 leading-relaxed",children:[e.jsx("li",{children:"• Serializes records cleanly into a fresh stream."}),e.jsx("li",{children:"• Completely immune to byte length variations."}),e.jsx("li",{children:"• If a power cut occurs during processing, original database remains safe."})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(g,{size:18,className:"text-purple-400"})," Binary Update Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"binary_update_records_lab.py"})]}),e.jsx(a,{fileModule:_,title:"binary_update_records_lab.py",highlightLines:[29,31,35,41,42]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(r,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Calling ",e.jsx("code",{children:"os.remove()"})," inside the ",e.jsx("code",{children:"with"})," block (causes ",e.jsx("code",{children:"PermissionError"})," on Windows)."]}),e.jsxs("li",{children:["• Forgetting to dump the unmodified records into ",e.jsx("code",{children:"temp.dat"}),", accidentally deleting all other students!"]}),e.jsxs("li",{children:["• Not removing ",e.jsx("code",{children:"temp.dat"})," if the student was not found."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(i,{size:16})," Pro Tips"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Remember the golden rule: dump ",e.jsx("strong",{children:"every record"})," to ",e.jsx("code",{children:"temp.dat"}),", modifying only the target."]}),e.jsxs("li",{children:["• Always perform file operations (",e.jsx("code",{children:"remove"}),", ",e.jsx("code",{children:"rename"}),") outside the ",e.jsx("code",{children:"with"})," block."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:"os.replace(temp, orig)"})," if you want a one-step atomic rename."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:16})," CBSE Practical Exam Standard (Program #6 in Lab Manual)"]}),e.jsxs("p",{children:['"Write a function to update the marks of a student given the roll number in a binary file ',e.jsx("code",{children:"STUDENT.DAT"}),'." Evaluators look for: 1) opening temp file, 2) copying and modifying, 3) ',e.jsx("code",{children:"os.remove()"}),", and 4) ",e.jsx("code",{children:"os.rename()"}),"."]})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 7 FAQs: Updating Binary Records",questions:S}),e.jsx(n,{content:C,title:"CBSE Class XII CS 083 – Topic 7 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic7_binary_update.txt"}),e.jsx(s,{note:"Susmita, Sachin, and Debangshu: Make sure you never forget to dump the UNMODIFIED records into temp.dat! If you only dump the updated record, all other students disappear from your database. Look at line 35 of the laboratory code: pickle.dump(rec, fout) executes for EVERY iteration! — Sukanta Hui"})]})})}const K=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),D=[{id:1,question:"How does record deletion operate in a sequential binary file in Python?",options:["By calling f.delete(record_id)","By copying all records to a temporary file EXCEPT the target record to be deleted, then replacing original with temp","By replacing the record bytes with spaces","By setting record = None inside the file"],correctAnswer:1,explanation:"Files do not support shrinking middle bytes; copying valid records while skipping the target to a temporary file is the standard deletion algorithm.",hint:"Copy valid records and skip target."},{id:2,question:"In the temporary file deletion algorithm, what condition decides whether a record is written to `temp.dat`?",options:["if rec['roll'] != target_roll: pickle.dump(rec, fout)","if rec['roll'] == target_roll: pickle.dump(rec, fout)","if rec['marks'] == 0: pickle.dump(rec, fout)","if len(rec) > 0: pickle.dump(rec, fout)"],correctAnswer:0,explanation:"If `rec['roll'] != target_roll`, the record is preserved; the matching record is simply skipped.",hint:"if not equal to target, write."},{id:3,question:"What happens to the targeted record that was skipped during copying to `temp.dat`?",options:["It remains in student.dat until student.dat is deleted via os.remove(), thereby disappearing permanently","It is saved in recycle bin","It is converted to text","It is archived in virtual memory"],correctAnswer:0,explanation:"Because it was never written to `temp.dat`, deleting the old file and renaming `temp.dat` permanently purges the record.",hint:"Not written to temp, so purged."},{id:4,question:"What tracking variable is standard to verify if any record was actually deleted?",options:["A boolean flag: deleted = False (set to True when target is skipped)","An integer file descriptor","A string variable","A float percentage"],correctAnswer:0,explanation:"The `deleted` flag tracks whether any record was omitted, allowing an appropriate message if the target was missing.",hint:"deleted = False flag."},{id:5,question:"What should be done if `deleted == False` after reading all records to EOF?",options:["Delete student.dat anyway","Remove temp.dat and inform user: 'Record not found, deletion aborted'","Raise RuntimeError","Restart computer"],correctAnswer:1,explanation:"If no matching record was found, deleting the temporary file and leaving the original file intact avoids unnecessary disk rewrites.",hint:"Clean up temp and report not found."},{id:6,question:"Which module in the Python standard library provides `remove()` and `rename()`?",options:["sys","os","pickle","pathlib"],correctAnswer:1,explanation:"The `os` module provides filesystem manipulation functions.",hint:"os module."},{id:7,question:"What error occurs on Windows if `os.remove('student.dat')` is called inside the `with` block?",options:["PermissionError: [WinError 32] The process cannot access the file because it is being used by another process","FileNotFoundError","EOFError","ModeError"],correctAnswer:0,explanation:"Windows locks open files, preventing deletion while active handles exist.",hint:"PermissionError."},{id:8,question:"Assertion (A): Deleting a record in binary files cannot be done using `f.seek()` in-place.\nReason (R): Removing bytes from the middle of a disk file requires shifting all subsequent bytes backward to prevent corrupt gaps.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Operating systems do not support middle-file byte deletion without stream shifting.",hint:"Middle byte deletion requires shifting."},{id:9,question:`Consider the code:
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
Reason (R): Records are streamed one-by-one from source to destination without loading the entire database into memory.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Streaming individual records keeps RAM consumption constant regardless of file size.",hint:"Constant O(1) memory footprint."},{id:18,question:"What happens if all student records in `student.dat` are deleted?",options:["temp.dat is an empty file (0 bytes), resulting in an empty student.dat after rename","File is corrupted","Raises ZeroDivisionError","Python deletes the directory"],correctAnswer:0,explanation:"Skipping all records produces an empty 0-byte file, representing a clean empty database.",hint:"Empty 0-byte database."},{id:19,question:"Can a deletion function return a count of deleted records?",options:["Yes, by incrementing a deleted_count variable whenever a record is skipped","No, return values are forbidden","Only boolean values","Only byte counts"],correctAnswer:0,explanation:"Returning `deleted_count` provides useful feedback to the caller.",hint:"Increment and return deleted count."},{id:20,question:"In a CBSE exam question: 'Delete all records where department is 'HR''. What is the skipping condition?",options:["if rec['department'].upper() != 'HR': pickle.dump(rec, fout)","if rec['department'] == 'HR': pickle.dump(rec, fout)","if 'HR' in rec: delete()","fout.write(rec - 'HR')"],correctAnswer:0,explanation:"Dumping only records where department is NOT 'HR' effectively deletes all HR employees.",hint:"Write non-HR records."},{id:21,question:"What is the consequence of forgetting `pickle.dump(rec, fout)` inside the `if` branch of the deletion loop?",options:["EVERY record is skipped, resulting in the entire database being emptied!","No consequence","Only one record deleted","SyntaxError"],correctAnswer:0,explanation:"Failing to write valid records causes all data to be lost upon file replacement.",hint:"Catastrophic total data loss."},{id:22,question:"Why is `import os` mandatory in binary file deletion scripts?",options:["To access os.remove() and os.rename() functions","To access pickle","To create folders","To speed up CPU"],correctAnswer:0,explanation:"`os.remove()` and `os.rename()` are defined in the `os` module.",hint:"Provides remove and rename."},{id:23,question:"Consider: `fout = open('temp.dat', 'wb')`. Why must mode be 'wb' and not 'ab'?",options:["Because temp.dat should always start fresh and empty for the new clean database","Because 'ab' is forbidden in Python","Because 'wb' is faster","Mode does not matter"],correctAnswer:0,explanation:"Using `'wb'` ensures any stale leftover data in `temp.dat` is wiped before copying.",hint:"Fresh empty staging file."},{id:24,question:"What should be printed if a deletion operation completes successfully?",options:["A clear confirmation: e.g. '[+] Record with Roll 101 successfully deleted.'","Blank line","Dump output","Binary bytes"],correctAnswer:0,explanation:"Clear confirmation enhances user experience and fulfills CBSE examination output requirements.",hint:"Confirmation message."},{id:25,question:"In CBSE Class 12 CS (083) practical syllabus, what program number is Record Deletion?",options:["Program #7 (Delete record from binary file)","Program #1","Program #25","Program #50"],correctAnswer:0,explanation:"Official CBSE suggested practical list designates Program #7 as binary record deletion.",hint:"Official CBSE Program #7."}],O=`======================================================================\r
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
======================================================================`,q=`"""\r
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
`;function F(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-semibold rounded-full",children:"Core CRUD Deletion"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Deleting Records in Binary Files: Utilizing Temporary File & os.remove() / os.rename()"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master non-destructive data filtering in Python. Learn how to purge obsolete student or employee records by transferring surviving records to a staging file and performing atomic file swaps."})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-purple-300 flex items-center gap-2",children:[e.jsx(b,{size:18})," The Exclusion Copy Deletion Logic"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl font-mono text-xs text-slate-300 space-y-2 border border-slate-800",children:[e.jsx("p",{className:"text-purple-400 font-bold",children:"while True:"}),e.jsx("p",{className:"pl-4",children:"rec = pickle.load(fin)"}),e.jsx("p",{className:"pl-4 text-rose-400 font-bold",children:"if rec['roll'] == target_roll:"}),e.jsxs("p",{className:"pl-8 text-rose-300 font-bold",children:["deleted = True ",e.jsx("span",{className:"text-slate-500",children:"# OMIT / SKIP: Do NOT dump to temp!"})]}),e.jsx("p",{className:"pl-4 text-emerald-400 font-bold",children:"else:"}),e.jsxs("p",{className:"pl-8 text-emerald-300 font-bold",children:["pickle.dump(rec, fout) ",e.jsx("span",{className:"text-slate-500",children:"# Keep valid record in temp!"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-sky-300",children:"Phase 1: Filtered Stream"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Open source file in ",e.jsx("code",{children:"'rb'"})," and staging file in ",e.jsx("code",{children:"'wb'"}),". Stream records, skipping the target match."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"Phase 2: Safe Closure"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Exit the ",e.jsx("code",{children:"with"})," block to release OS locks, ensuring Windows permits renaming and deletion."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"Phase 3: Atomic Swap"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:[e.jsx("code",{children:"os.remove('student.dat')"})," purges old database; ",e.jsx("code",{children:"os.rename('temp.dat', 'student.dat')"})," promotes new clean database."]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(y,{size:18,className:"text-rose-400"})," Binary Deletion Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"binary_delete_records_lab.py"})]}),e.jsx(a,{fileModule:q,title:"binary_delete_records_lab.py",highlightLines:[29,30,33,38,39]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(r,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Inverting condition: writing ",e.jsx("code",{children:"if rec['roll'] == target: dump()"})," (deletes everyone except target!)."]}),e.jsxs("li",{children:["• Leaving ",e.jsx("code",{children:"temp.dat"})," dangling on disk when deletion is aborted."]}),e.jsxs("li",{children:["• Calling ",e.jsx("code",{children:"os.remove()"})," before the file handles have closed."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(i,{size:16})," Pro Tips"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Test with ",e.jsx("code",{children:"if rec['roll'] != target: pickle.dump(rec, fout)"})," for concise logic."]}),e.jsxs("li",{children:["• Track with ",e.jsx("code",{children:"deleted = False"})," to confirm deletion status."]}),e.jsxs("li",{children:["• Clean up ",e.jsx("code",{children:"temp.dat"})," with ",e.jsx("code",{children:"os.remove(temp)"})," if no records matched."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:16})," CBSE Practical Exam Standard (Program #7 in Lab Manual)"]}),e.jsx("p",{children:'"Write a Python program to delete a student record from a binary file given the roll number using a temporary file." This question is worth 8 marks in practical exams! Follow this exact 5-step template for full credit.'})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 8 FAQs: Deleting Binary Records",questions:D}),e.jsx(n,{content:O,title:"CBSE Class XII CS 083 – Topic 8 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic8_binary_delete.txt"}),e.jsx(s,{note:"To Swadeep and Tuhina: Look closely at the logic of deletion! We do NOT delete anything inside the loop. We simply copy everything we WANT TO KEEP into temp.dat. The record we want to delete is simply IGNORED. That is the safest way to delete records in secondary storage. — Sukanta Hui"})]})})}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),B=[{id:1,question:"What does 'CRUD' stand for in software systems and database engineering?",options:["Compile, Run, Update, Debug","Create, Read (Retrieve), Update, Delete","Copy, Rename, Unpickle, Dump","Client, Router, User, Domain"],correctAnswer:1,explanation:"CRUD denotes the four fundamental persistent storage operations: Create, Read, Update, and Delete.",hint:"Create, Read, Update, Delete."},{id:2,question:"In a CBSE menu-driven program, what control structure is used to repeatedly present the menu until the user selects 'Exit'?",options:["An infinite `while True:` loop containing `if-elif-else` branches and a `break` on Exit","A for loop with range(10)","A single if-statement","A try-except block without loop"],correctAnswer:0,explanation:"A `while True:` loop keeps the application active until the exit condition invokes `break` or `sys.exit()`.",hint:"while True loop."},{id:3,question:"Which function in the `sys` module terminates the program immediately?",options:["sys.exit()","sys.stop()","sys.terminate()","sys.end()"],correctAnswer:0,explanation:"`sys.exit()` raises `SystemExit` to cleanly shut down the Python interpreter.",hint:"sys.exit()."},{id:4,question:"Why is a menu-driven application structured into modular functions (`add_record()`, `display_all()`, `search_record()`, `update_record()`, `delete_record()`)?",options:["To adhere to procedural abstraction and modular design principles, making code readable and maintainable","Because Python forbids writing everything in one file","To make execution slower","To encrypt function names"],correctAnswer:0,explanation:"Modularizing operations into distinct functions promotes reusability, simplifies debugging, and earns full CBSE rubric marks.",hint:"Modular design and reusability."},{id:5,question:"Consider a menu offering choices 1 to 5. What should happen if the user inputs `9`?",options:["Crash the program","The else branch displays 'Invalid Choice! Please enter a number between 1 and 5'","Delete the database","Assume choice 1"],correctAnswer:1,explanation:"The trailing `else:` clause provides input validation, guiding the user back to valid menu choices.",hint:"Input validation in else branch."},{id:6,question:"In a menu-driven binary system, which option should open the file in `'ab'` mode?",options:["Create / Append New Record","Display All Records","Search Record","Exit"],correctAnswer:0,explanation:"Appending new records uses `'ab'` to add entries without deleting existing records.",hint:"Append new record uses 'ab'."},{id:7,question:"In a menu-driven binary system, which option should open the file in `'rb'` mode?",options:["Display All Records and Search Record","Create Record","Delete Record","Exit"],correctAnswer:0,explanation:"Both Display and Search are read-only operations that use mode `'rb'`.",hint:"Display and Search use 'rb'."},{id:8,question:`Assertion (A): Menu-driven systems in CBSE practical examinations represent the Capstone standard for Class 12 CS.
Reason (R): They combine file modes, pickling, unpickling, exception handling, data structures, and conditional loops into one project.`,options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"The menu-driven binary project assesses the student's mastery across the entire Python curriculum.",hint:"Capstone project standard."},{id:9,question:"How can you prevent a crash if a user enters letters like `'abc'` when the menu expects an integer choice `int(input())`?",options:["Wrap input in try ... except ValueError: print('Please enter an integer!')","Use float()","Restart computer","Letters are automatically converted to numbers"],correctAnswer:0,explanation:"Catching `ValueError` handles non-numeric inputs gracefully without crashing the menu loop.",hint:"Catch ValueError."},{id:10,question:"Consider: `choice = input('Enter choice (1-6): ').strip()`. Why is comparing strings (e.g. `if choice == '1':`) safer than `int(input())`?",options:["String input never raises ValueError if user accidentally types letters or symbols","Strings are faster than numbers","Python only supports string inputs","It avoids memory usage"],correctAnswer:0,explanation:"Comparing strings directly avoids `int()` conversion errors entirely, making menu selection bulletproof.",hint:"String comparison avoids ValueError."},{id:11,question:"In a student management system, how can roll number uniqueness be enforced before inserting a new record?",options:["Search the binary file first; if roll already exists, display 'Roll Number already taken!' and reject entry","Python checks uniqueness automatically","Disk drives reject duplicates","Uniqueness cannot be checked in Python"],correctAnswer:0,explanation:"A pre-check query reads the file to confirm the primary key is not duplicate before pickling.",hint:"Pre-check query for uniqueness."},{id:12,question:"What should be displayed if the user selects 'Display All' when `student.dat` has zero records?",options:["'Database is currently empty. No records to display.'","Traceback crash","None","Infinite loop"],correctAnswer:0,explanation:"Friendly messages inform the user that the file contains no entries yet.",hint:"Empty database message."},{id:13,question:"Which file handling mode should NEVER be used inside the menu loop for routine additions?",options:["'ab'","'rb'","'wb' (destroys database!)","'rb+'"],correctAnswer:2,explanation:"Calling `'wb'` wipes all prior data, destroying the cumulative database.",hint:"wb destroys data."},{id:14,question:"How can records be displayed in a neat columnar table on the console?",options:[`Using f-strings with field width formatting, e.g. f"{rec['roll']:<5} | {rec['name']:<15} | {rec['marks']:<6.2f}"`,"Using commas only","Using print(rec)","Using f.table()"],correctAnswer:0,explanation:"F-string width specifiers (`:<15`) format text into clean aligned columns.",hint:"F-string width formatting."},{id:15,question:"Consider: `os.system('cls' if os.name == 'nt' else 'clear')`. What does this line do?",options:["Clears the terminal console screen for a clean menu display","Deletes files","Clears RAM memory","Closes Python"],correctAnswer:0,explanation:"It clears the terminal screen cross-platform (Windows `cls` vs Linux/Mac `clear`).",hint:"Clears console screen."},{id:16,question:"What is the recommended file naming convention for the primary database in CBSE Class 12 binary file programs?",options:["STUDENT.DAT or EMPLOYEE.DAT","temp.txt","data.json","test.csv"],correctAnswer:0,explanation:"Official CBSE problem statements conventionally specify `STUDENT.DAT` or `EMPLOYEE.DAT`.",hint:"STUDENT.DAT / EMPLOYEE.DAT."},{id:17,question:"Can the menu-driven system calculate statistical summaries like class average and top scorer?",options:["Yes, by adding a menu option that traverses records, aggregates marks, and computes statistics","No, binary files only support text","Only with third-party libraries","Only on 64-bit systems"],correctAnswer:0,explanation:"Traversing records allows calculating averages, pass percentages, and maximum marks.",hint:"Aggregate statistics option."},{id:18,question:"In a CBSE Class 12 practical exam, what total marks are awarded for a complete menu-driven project?",options:["8 Marks (Logic + Documentation + Output)","1 Mark","30 Marks","2 Marks"],correctAnswer:0,explanation:"In the 30-mark practical, the Python program carries 8 Marks (with 7 marks for report file, 5 for project, 3 for viva, etc.).",hint:"8 Marks in practical exam."},{id:19,question:"What does the `break` statement do when user selects Option 6 (Exit)?",options:["Terminates the while True menu loop, allowing the program to exit cleanly","Deletes the file","Restarts the menu","Closes the IDE"],correctAnswer:0,explanation:"`break` terminates the infinite `while True:` loop, ending execution gracefully.",hint:"Terminates while loop."},{id:20,question:"Why is exception handling for `FileNotFoundError` important in all menu options?",options:["Because if the user selects 'Display' or 'Search' before creating any records, the missing file raises FileNotFoundError","Because Python requires it","To speed up disk reads","To compress bytes"],correctAnswer:0,explanation:"Catching `FileNotFoundError` prevents crashing if a user tries reading before creating records.",hint:"Prevents crash on missing file."},{id:21,question:"How can user input for gender be validated to only accept 'M', 'F', or 'O'?",options:["while gender not in ['M', 'F', 'O']: gender = input('Enter Gender (M/F/O): ').upper()","gender = int(input())","gender = bool(input())","gender.validate()"],correctAnswer:0,explanation:"A validation `while` loop re-prompts until input matches valid choices.",hint:"Validation while loop."},{id:22,question:"Consider: `input('Press Enter to continue...')`. What purpose does this serve in a menu loop?",options:["Pauses output so the user can read results before the screen refreshes or menu reappears","Saves data to disk","Closes files","Terminates execution"],correctAnswer:0,explanation:"Pausing allows users to view search or report outputs before returning to the main menu.",hint:"Pauses output for user reading."},{id:23,question:"Assertion (A): A well-written menu-driven program never crashes due to unexpected user input.\nReason (R): It combines `try-except` blocks, `strip()` input sanitization, and `while` validation loops.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Defensive programming guarantees robust, crash-free execution under all user inputs.",hint:"Defensive programming."},{id:24,question:"What is the return type of `os.path.exists('student.dat')`?",options:["bool","int","str","None"],correctAnswer:0,explanation:"`os.path.exists()` returns a boolean (`True` or `False`).",hint:"bool type."},{id:25,question:"Which of the following is the optimal structure for a complete CBSE binary file management project?",options:["A Python script with separate functions for Add, Display, Search, Update, Delete, and a main menu loop","A 500-line single function with goto statements","A script that deletes files on exit","A script without functions"],correctAnswer:0,explanation:"Modular functional architecture with a clean menu dispatcher is the gold standard for CBSE Class 12 CS.",hint:"Modular functional architecture."}],P=`======================================================================\r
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
======================================================================`,M=`"""\r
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
`;function U(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · Binary Files · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Capstone CRUD Architecture"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Complete Menu-Driven Binary File Management System (Create, Display, Search, Update, Delete)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Integrate all five binary file operations into a production-grade, modular CLI application. Master the Capstone Project architecture tested in CBSE Class 12 practical examinations (8 Marks)."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-emerald-400 font-mono",children:"1. CREATE"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'ab'"})]}),e.jsx("p",{className:"text-slate-500",children:"Appends dictionary records sequentially."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-sky-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-sky-400 font-mono",children:"2. READ"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Traverses database via EOFError loop."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-purple-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-purple-400 font-mono",children:"3. SEARCH"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Linear search with found flag & break."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-amber-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-amber-400 font-mono",children:"4. UPDATE"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb' + 'wb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Staging file pattern for safe rewriting."})]}),e.jsxs("div",{className:"p-4 bg-slate-950/80 border border-rose-500/30 rounded-xl space-y-1",children:[e.jsx("span",{className:"font-bold text-rose-400 font-mono",children:"5. DELETE"}),e.jsxs("p",{className:"text-slate-400",children:["Mode: ",e.jsx("code",{children:"'rb' + 'wb'"})]}),e.jsx("p",{className:"text-slate-500",children:"Exclusion filtering via staging file."})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(l,{size:18})," Modular Menu Dispatcher Architecture"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-xl font-mono text-xs text-slate-300 space-y-1.5 border border-slate-800",children:[e.jsx("p",{className:"text-purple-400 font-bold",children:"while True:"}),e.jsx("p",{className:"pl-4",children:"display_menu_options()"}),e.jsx("p",{className:"pl-4",children:'choice = input("Enter choice (1-6): ").strip()'}),e.jsx("p",{className:"pl-4 text-emerald-400 font-bold",children:"if choice == '1': add_record()"}),e.jsx("p",{className:"pl-4 text-sky-400 font-bold",children:"elif choice == '2': display_all()"}),e.jsx("p",{className:"pl-4 text-purple-400 font-bold",children:"elif choice == '3': search_record()"}),e.jsx("p",{className:"pl-4 text-amber-400 font-bold",children:"elif choice == '4': update_marks()"}),e.jsx("p",{className:"pl-4 text-rose-400 font-bold",children:"elif choice == '5': delete_record()"}),e.jsx("p",{className:"pl-4 text-slate-400 font-bold",children:"elif choice == '6': break"}),e.jsx("p",{className:"pl-4 text-red-400",children:'else: print("Invalid Choice! Please enter 1-6.")'})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(w,{size:18,className:"text-purple-400"})," Complete CRUD System Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"menu_driven_binary_crud_lab.py"})]}),e.jsx(a,{fileModule:M,title:"menu_driven_binary_crud_lab.py",highlightLines:[12,34,57,85,114]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(r,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsx("li",{children:"• Writing all logic in one massive 200-line function without modular abstraction."}),e.jsx("li",{children:"• Not validating numeric inputs, causing process crashes when users type letters."}),e.jsxs("li",{children:["• Forgetting ",e.jsx("code",{children:"break"})," on Option 6, creating an inescapable loop!"]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(i,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Use string comparison (",e.jsx("code",{children:"choice == '1'"}),") to avoid ",e.jsx("code",{children:"ValueError"})," on input."]}),e.jsxs("li",{children:["• Check ",e.jsx("code",{children:"os.path.exists()"})," in Read/Search/Update/Delete functions."]}),e.jsx("li",{children:"• Display formatted column headers with f-string width specifiers."})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:16})," CBSE Class 12 Practical Examination Standard (8 Marks)"]}),e.jsx("p",{children:"In your practical exam, the external examiner will ask you to demonstrate running your code in Python IDLE. Having a clean menu-driven structure with options 1 through 6 impresses examiners immediately and ensures full 8/8 marks!"})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 9 FAQs: Menu-Driven CRUD System",questions:B}),e.jsx(n,{content:P,title:"CBSE Class XII CS 083 – Topic 9 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic9_menu_crud.txt"}),e.jsx(s,{note:"To all my students at Coder & AccoTax: This menu-driven binary program is the crown jewel of Unit I! When Mamata, Mahima, and Susmita sit for their practical examination, this exact program structure will guarantee maximum marks. Copy this script and run it locally! — Sukanta Hui"})]})})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));export{G as T,Y as a,K as b,Q as c,V as d};
