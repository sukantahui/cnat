import{b as m,j as e}from"./vendor-react-core-ChRuzK86.js";import{T as _,P as b,F as q}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{z as k,R as C,j as N,Q as M,u as S,N as A,O as j,l as E,n as V,an as T,P as W,K as R,by as O,a2 as D,a1 as P,s as B}from"./vendor-icons-DglONwLN.js";const o=[{id:1,question:"Which of the following functions in the csv module is used to write a single record to a CSV file?",options:["writer.writerow()","writer.writerows()","writer.writeline()","writer.dump()"],correctAnswer:0,explanation:"writer.writerow() writes a single row from a 1D sequence.",hint:"writer.writerow()."},{id:2,question:"What is the consequence of not using newline='' when opening a CSV file for writing on a Windows system?",options:["File is corrupted and unreadable","An extra blank line is inserted between consecutive records written","SyntaxError is raised","Permission denied error occurs"],correctAnswer:1,explanation:"On Windows, universal newline translation produces \\r\\r\\n, resulting in an empty row between records.",hint:"Extra blank line between records."},{id:3,question:"Which of the following creates a reader that parses Pipe-delimited records?",options:["csv.reader(f, sep='|')","csv.reader(f, delimiter='|')","csv.reader(f, split='|')","csv.reader(f, pipe=True)"],correctAnswer:1,explanation:"The parameter name is 'delimiter', e.g. csv.reader(f, delimiter='|').",hint:"delimiter='|'."},{id:4,question:"What is the return type of csv.reader(f) in Python?",options:["A list of all strings","An iterable reader stream object","A dictionary","A single string"],correctAnswer:1,explanation:"csv.reader returns an iterable reader stream object yielding rows on demand.",hint:"An iterable reader object."},{id:5,question:"What is the datatype of every field parsed from a CSV file by default?",options:["str","int","float","auto-detected"],correctAnswer:0,explanation:"All fields parsed from CSV are initially strings (str).",hint:"str."},{id:6,question:"How do you advance the reader past the column header row?",options:["next(reader)","reader.skip()","reader.pop()","reader.jump()"],correctAnswer:0,explanation:"next(reader) consumes and returns the first row, positioning the iterator at data rows.",hint:"next(reader)."},{id:7,question:"What method writes a sequence of multiple rows (list of lists) in a single call?",options:["writer.write()","writer.writerows()","writer.write_all()","writer.writelines()"],correctAnswer:1,explanation:"writer.writerows(nested_list) writes multiple rows.",hint:"writer.writerows()."},{id:8,question:"What happens if a field in your data contains a comma, e.g. 'Barrackpore, Kolkata'?",options:["csv.writer automatically wraps the field in double quotes","The comma is erased","Python throws an error","The string is truncated"],correctAnswer:0,explanation:"Under default QUOTE_MINIMAL, csv.writer encloses fields containing delimiters in quotes.",hint:"Automatically wrapped in double quotes."},{id:9,question:"Which mode should be used to append new student records without deleting existing data?",options:["'r'","'w'","'a'","'r+'"],correctAnswer:2,explanation:"'a' (append) mode appends records to the end of the file.",hint:"'a' (append mode)."},{id:10,question:"What error is raised if you compare row[3] > 90 directly without casting to float?",options:["TypeError","ValueError","IndexError","ZeroDivisionError"],correctAnswer:0,explanation:"Comparing 'str' and 'int' with '>' raises TypeError in Python 3.",hint:"TypeError."},{id:11,question:"What is the standard RFC document defining CSV format rules?",options:["RFC 822","RFC 4180","RFC 1918","RFC 793"],correctAnswer:1,explanation:"RFC 4180 is the standard specification for CSV files.",hint:"RFC 4180."},{id:12,question:"What does the csv.Sniffer class do?",options:["Detects malware","Deduces the delimiter and checks for headers in a CSV text sample","Compresses CSV","Encrypts records"],correctAnswer:1,explanation:"csv.Sniffer analyzes samples to detect delimiters and header rows.",hint:"Deduces delimiter & detects headers."},{id:13,question:"What line terminator does the built-in 'excel' dialect use?",options:["'\\n'","'\\r\\n'","'\\r'","';'"],correctAnswer:1,explanation:"The default line terminator in 'excel' dialect is '\\r\\n'.",hint:"'\\r\\n'."},{id:14,question:"How can you check if an imported CSV row is completely empty to prevent IndexError?",options:["if not row: continue","if len(row) == 0: continue","Both A and B are valid","Neither is valid"],correctAnswer:2,explanation:"Both 'if not row:' and 'if len(row) == 0:' safely identify and bypass empty lists.",hint:"Both A and B."},{id:15,question:"Which quoting constant quotes every field without exception?",options:["csv.QUOTE_MINIMAL","csv.QUOTE_ALL","csv.QUOTE_NONNUMERIC","csv.QUOTE_NONE"],correctAnswer:1,explanation:"csv.QUOTE_ALL forces quotes around every single field.",hint:"csv.QUOTE_ALL."},{id:16,question:"What is the registered dialect name for tab-separated values in Python?",options:["'tab'","'tsv'","'excel-tab'","'unix-tab'"],correctAnswer:2,explanation:"'excel-tab' is the built-in registered dialect for TSV.",hint:"'excel-tab'."},{id:17,question:"What is the maximum allowed length of the delimiter string in Python's standard csv module?",options:["1 character","2 characters","Unlimited","4 characters"],correctAnswer:0,explanation:"Python standard csv module strictly requires a 1-character string as delimiter.",hint:"1 character."},{id:18,question:"How can you update a record in a CSV file?",options:["Read rows into memory, modify target row, rewrite whole file using 'w' mode with writerows()","Use f.seek() in 'w' mode","Call reader.update()","Use pickle.dump()"],correctAnswer:0,explanation:"Loading records into a list, updating target row, and rewriting with 'w' mode is the standard approach.",hint:"Load to list, modify, rewrite."},{id:19,question:"How do you calculate the arithmetic average of marks from a CSV file?",options:["total_marks / count (where count > 0)","max - min","total_marks / 100","reader.average()"],correctAnswer:0,explanation:"Average is total marks divided by count of valid records.",hint:"total_marks / count."},{id:20,question:"What exception occurs if count == 0 and you compute total / count?",options:["ZeroDivisionError","ValueError","IndexError","TypeError"],correctAnswer:0,explanation:"Dividing by zero raises ZeroDivisionError.",hint:"ZeroDivisionError."},{id:21,question:"What class in the csv module writes dictionary data structures into CSV format based on fieldnames?",options:["csv.DictWriter","csv.MapWriter","csv.RecordWriter","csv.JsonWriter"],correctAnswer:0,explanation:"csv.DictWriter maps dictionaries to delimited CSV rows.",hint:"csv.DictWriter."},{id:22,question:"What method of csv.DictWriter writes the field names as the header line?",options:["writer.writeheader()","writer.header()","writer.writerow()","writer.columns()"],correctAnswer:0,explanation:"writer.writeheader() outputs the fieldnames as the first row.",hint:"writer.writeheader()."},{id:23,question:"Why should you use os.path.exists() before opening a file in read mode?",options:["To avoid FileNotFoundError if the file is missing","To check permissions","To delete the file","To speed up reading"],correctAnswer:0,explanation:"Checking file existence prevents unhandled FileNotFoundError exceptions.",hint:"Prevents FileNotFoundError."},{id:24,question:"Consider: target = '101'; for row in reader: if row[0] == target: print(row); found = True; break. Why call break?",options:["Stops loop immediately since primary key (Roll No) is unique, saving CPU cycles","Closes the file","Deletes target","Required by syntax"],correctAnswer:0,explanation:"Since primary keys are unique, halting search upon first match optimizes performance.",hint:"Halts loop once unique record is found."},{id:25,question:"In CBSE board marking schemes, what is the weightage of the CSV file handling question in Unit I?",options:["1 mark","2 to 4 marks","10 marks","15 marks"],correctAnswer:1,explanation:"CSV file handling programming questions typically carry 2 to 4 marks in the annual theory board exam.",hint:"2 to 4 marks."}],I=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: PERSISTENT DATA STORAGE - CSV FILE HANDLING\r
TOPIC 10: PRACTICE YOUR SKILL HERE (DIAGNOSTIC MASTERY ASSESSMENT)\r
\r
1. PURPOSE OF DIAGNOSTIC ASSESSMENT:\r
- 25 authentic, rigorous CBSE Class 12 board examination questions.\r
- Tests comprehensive mastery across all aspects of CSV file handling:\r
  * RFC 4180 rules & MIME types\r
  * csv module functions (reader, writer, DictReader, DictWriter)\r
  * The newline='' parameter and universal newline translation\r
  * Single-row writerow() vs batch writerows()\r
  * Custom delimiters (tabs, pipes, semicolons)\r
  * Iterable row traversal and next() header handling\r
  * Numerical filtering and string-to-number casting\r
  * Statistical aggregations (Sum, Avg, Max, Min)\r
  * Full CRUD architecture and board question patterns\r
\r
2. SCORING & BENCHMARKS:\r
- 90% - 100% (23-25 correct): Board Topper Level Mastery.\r
- 75% - 89% (19-22 correct): First Division Distinction.\r
- 60% - 74% (15-18 correct): Good Command, minor syntax revision recommended.\r
- Below 60% (Under 15 correct): Review Topics 0-8 before taking practical exam.`;function H(){const[a,f]=m.useState(0),[d,w]=m.useState({}),[r,h]=m.useState(!1),u=(n,t)=>{r||w(i=>({...i,[n]:t}))},g=()=>{w({}),h(!1),f(0)},p=()=>{let n=0;return o.forEach(t=>{d[t.id]===t.correctAnswer&&n++}),n},l=o[a],v=p(),x=Math.round(v/o.length*100);return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Interactive Diagnostic Assessment"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Practice your Skill here: 25 Authentic CBSE Board Examination Questions"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Test your mastery of Python CSV file handling. Evaluate RFC 4180 rules, csv module classes, ",e.jsx("code",{className:"text-emerald-300",children:"newline=''"})," parameters, ",e.jsx("code",{className:"text-emerald-300",children:"writerow()"})," vs ",e.jsx("code",{className:"text-emerald-300",children:"writerows()"}),", custom delimiters, row traversal, and CRUD patterns."]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-lg",children:[a+1,"/",o.length]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase tracking-wider font-semibold",children:"Question Progress"}),e.jsxs("h4",{className:"text-sm font-bold text-white",children:["Answered ",Object.keys(d).length," of ",o.length," Questions"]})]})]}),r&&e.jsxs("div",{className:"flex items-center gap-4 px-5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl",children:[e.jsx(k,{className:x>=75?"text-emerald-400":"text-amber-400",size:26}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs text-slate-400 font-semibold uppercase",children:"Final Board Score"}),e.jsxs("p",{className:"text-base font-extrabold text-white",children:[v," / ",o.length," (",x,"%)"]})]})]}),e.jsx("div",{className:"flex items-center gap-2",children:r?e.jsxs("button",{onClick:g,className:"flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[e.jsx(C,{size:14})," Retake Assessment"]}):e.jsx("button",{onClick:()=>h(!0),disabled:Object.keys(d).length===0,className:"px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:"Submit Assessment"})})]}),e.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-bold text-emerald-400 tracking-wider uppercase font-mono",children:["Question #",l.id]}),e.jsx("span",{className:"text-xs text-slate-400",children:"CBSE Class 12 CS Blueprint"})]}),e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white leading-relaxed whitespace-pre-line",children:l.question})]}),e.jsx("div",{className:"space-y-3",children:l.options.map((n,t)=>{const i=d[l.id]===t,c=t===l.correctAnswer;let s="bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850";return r?c?s="bg-emerald-950/40 border-emerald-500 text-emerald-300":i&&!c&&(s="bg-red-950/40 border-red-500 text-red-300"):i&&(s="bg-emerald-950/40 border-emerald-500 text-emerald-200 shadow-lg shadow-emerald-500/10"),e.jsxs("button",{onClick:()=>u(l.id,t),className:"w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between "+s,children:[e.jsx("span",{className:"text-xs sm:text-sm leading-relaxed",children:n}),r&&c&&e.jsx(N,{size:18,className:"text-emerald-400 shrink-0 ml-3"}),r&&i&&!c&&e.jsx(M,{size:18,className:"text-red-400 shrink-0 ml-3"})]},t)})}),r&&e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 text-xs",children:[e.jsxs("span",{className:"font-bold text-emerald-400 flex items-center gap-1.5",children:[e.jsx(S,{size:14})," Official CBSE Answer Key & Explanation:"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:l.explanation})]}),e.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-slate-800/80",children:[e.jsxs("button",{onClick:()=>f(n=>Math.max(0,n-1)),disabled:a===0,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:[e.jsx(A,{size:16})," Previous"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[a+1," of ",o.length]}),e.jsxs("button",{onClick:()=>f(n=>Math.min(o.length-1,n+1)),disabled:a===o.length-1,className:"flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:["Next ",e.jsx(j,{size:16})]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Question Navigator Palette"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:o.map((n,t)=>{const i=d[n.id]!==void 0,c=t===a;let s="bg-slate-900 text-slate-400 border-slate-800";return r?s=d[n.id]===n.correctAnswer?"bg-emerald-950 text-emerald-400 border-emerald-500":"bg-red-950 text-red-400 border-red-500":c?s="bg-emerald-500 text-white font-bold border-emerald-400":i&&(s="bg-emerald-950/60 text-emerald-300 border-emerald-700"),e.jsx("button",{onClick:()=>f(t),className:"w-9 h-9 rounded-lg border text-xs font-mono transition-all flex items-center justify-center "+s,children:n.id},n.id)})})]}),e.jsx(_,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Congratulations on completing Unit I CSV File Handling! If your diagnostic score is 80% or higher, you are in top shape for the board exam. Review the explanations for any question you missed, run the lab scripts on your computer, and you are ready to conquer Segment 3 (Data Structures: Stacks)!"}),e.jsx(b,{content:I,filename:"cbse_class12_csv_diagnostic_test_syllabus.txt",title:"Download Topic 10 Diagnostic Syllabus & Study Notes"})]})})}const $=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})),y=[{setId:1,title:"Set 1: CSV Module Basics, reader() & writer() Mechanics",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does CSV stand for in computer file formats?
(a) Centralized System Values
(b) Comma Separated Values
(c) Character String Variables
(d) Code Storage Vector`,solution:"(b) Comma Separated Values.",markingScheme:"1 Mark for (b) Comma Separated Values."},{qNo:2,marks:1,question:"Why is the parameter newline='' required when opening a CSV file for writing in Python 3 on Windows?",solution:"Without newline='', Python's text mode converts '\\n' to '\\r\\n' while the csv writer also adds its own line terminator '\\r\\n', resulting in unwanted blank lines between rows on Windows.",markingScheme:"1 Mark for explaining newline translation causing unwanted blank lines."},{qNo:3,marks:1,question:`What is the return type of each item returned by csv.reader() when iterating over it?
(a) str
(b) list of strings
(c) dict
(d) tuple of integers`,solution:"(b) list of strings. Each row is parsed into a list of string elements.",markingScheme:"1 Mark for (b) list of strings."},{qNo:4,marks:1,question:"What is the default delimiter in Python's csv module?",solution:"Comma (',').",markingScheme:"1 Mark for comma."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the error in the following code and write the correction:
import csv
f = open('data.csv', 'w')
writer = csv.writer(f)
writer.writerow('101', 'Rohit', 85)
f.close()`,solution:`Error: writerow() takes a single iterable argument (such as a list), but three arguments were passed.
Correction:
writer.writerow(['101', 'Rohit', 85])`,markingScheme:"1 Mark for identifying multiple arguments error, 1 Mark for enclosing in list [ ... ]."},{qNo:6,marks:2,question:"Differentiate between writerow() and writerows() methods of a csv.writer object.",solution:"writerow(row) writes a single row (1D sequence of fields) to the CSV file. writerows(rows) writes multiple rows (2D sequence/iterable of rows) at once.",markingScheme:"1 Mark for writerow (single row), 1 Mark for writerows (multiple rows)."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function read_csv_skip_header(filename) that opens a CSV file, reads and prints the header row separately, and then iterates through and prints each data row.",solution:`import csv

def read_csv_skip_header(filename):
    with open(filename, 'r', newline='') as f:
        reader = csv.reader(f)
        header = next(reader) # extracts first row
        print('Header:', header)
        print('--- Data Rows ---')
        for row in reader:
            print(row)`,markingScheme:"1 Mark for csv.reader and open with newline='', 1 Mark for next(reader) header extraction, 1 Mark for remaining rows loop."},{qNo:8,marks:3,question:"Write a function create_csv_with_pipe(filename, rows) that writes rows into a CSV file using a pipe ('|') delimiter.",solution:`import csv

def create_csv_with_pipe(filename, rows):
    with open(filename, 'w', newline='') as f:
        writer = csv.writer(f, delimiter='|')
        writer.writerows(rows)`,markingScheme:"1 Mark for open in 'w' with newline='', 1.5 Marks for delimiter='|' in csv.writer, 0.5 Mark for writer.writerows(rows)."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with two functions:
1. create_student_csv(filename): Accepts 5 student records from console (RollNo, Name, Percentage) and writes them to a CSV file with header ['Roll', 'Name', 'Percentage'].
2. display_distinction(filename): Reads the CSV file and displays records of all students who scored 75% or higher, along with the total count of such students.`,solution:`import csv

def create_student_csv(filename):
    with open(filename, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['Roll', 'Name', 'Percentage'])
        for _ in range(5):
            rno = input('Enter Roll: ')
            name = input('Enter Name: ')
            pct = float(input('Enter Percentage: '))
            writer.writerow([rno, name, pct])

def display_distinction(filename):
    count = 0
    with open(filename, 'r', newline='') as f:
        reader = csv.reader(f)
        header = next(reader)
        print(f'{header[0]:<8}{header[1]:<20}{header[2]:<12}')
        print('-' * 40)
        for row in reader:
            if float(row[2]) >= 75.0:
                print(f'{row[0]:<8}{row[1]:<20}{row[2]:<12}')
                count += 1
    print(f'Total Distinction Holders: {count}')`,markingScheme:"2.5 Marks for create_student_csv (header + 5 rows write), 2.5 Marks for display_distinction (skip header, float conversion, condition >= 75), 1 Mark for count display."}]}]},{setId:2,title:"Set 2: Tabular Filtering, Numerical Conversions & Column Metrics",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Why must numeric fields read from a CSV file be explicitly typecast before arithmetic operations?",solution:"Because csv.reader returns all fields strictly as string data types.",markingScheme:"1 Mark for all fields returned as strings."},{qNo:2,marks:1,question:`Which parameter of csv.writer specifies the character separating data fields?
(a) sep
(b) delimiter
(c) split_by
(d) marker`,solution:"(b) delimiter.",markingScheme:"1 Mark for (b) delimiter."},{qNo:3,marks:1,question:"What happens if a field contains the delimiter character itself (e.g., 'Kolkata, West Bengal') when written via csv.writer?",solution:"csv.writer automatically encloses the field in double quotes according to CSV quoting rules.",markingScheme:"1 Mark for automatic enclosing in quotes."},{qNo:4,marks:1,question:"What function reads the next single line from a csv.reader object without a for loop?",solution:"The built-in next() function (e.g. row = next(reader)).",markingScheme:"1 Mark for next()."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Given 'marks.csv' with contents:
Name,Maths,Science
Aman,80,90
Riya,70,95
Find the output:
import csv
with open('marks.csv', 'r') as f:
    r = csv.reader(f)
    next(r)
    for row in r:
        print(row[0], int(row[1]) + int(row[2]))`,solution:`Aman: 80 + 90 = 170
Riya: 70 + 95 = 165
Output:
Aman 170
Riya 165`,markingScheme:"1 Mark for Aman 170, 1 Mark for Riya 165."},{qNo:6,marks:2,question:"Write code to write three rows of items [[1, 'Pen'], [2, 'Book']] into 'items.csv' at once.",solution:`import csv
with open('items.csv', 'w', newline='') as f:
    csv.writer(f).writerows([[1, 'Pen'], [2, 'Book']])`,markingScheme:"1 Mark for open in 'w' with newline='', 1 Mark for writerows call."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function total_column_sum(filename, col_idx) that returns the sum of all numerical values in column col_idx, skipping the header.",solution:`import csv

def total_column_sum(filename, col_idx):
    total = 0.0
    with open(filename, 'r', newline='') as f:
        r = csv.reader(f)
        next(r) # skip header
        for row in r:
            if len(row) > col_idx:
                total += float(row[col_idx])
    return total`,markingScheme:"1 Mark for skip header, 1.5 Marks for float conversion and sum, 0.5 Mark for returning total."},{qNo:8,marks:3,question:"Write a function count_city_records(filename, city) that counts how many records belong to the given city in a CSV where city is at index 2.",solution:`import csv

def count_city_records(filename, city):
    count = 0
    with open(filename, 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            if len(row) > 2 and row[2].strip().lower() == city.lower():
                count += 1
    return count`,markingScheme:"1 Mark for reader loop, 1.5 Marks for case-insensitive city match, 0.5 Mark for returning count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A CSV file 'emp.csv' has columns: EmpID, Name, Dept, Salary.
Write a Python program with functions:
1. add_emp(eid, name, dept, salary): Appends record.
2. dept_salary_report(dept_name): Displays all employees belonging to dept_name and calculates their average salary.
3. display_highest_paid(): Displays the employee with the highest salary in the entire company.`,solution:`import csv

def add_emp(eid, name, dept, salary):
    with open('emp.csv', 'a', newline='') as f:
        csv.writer(f).writerow([eid, name, dept, salary])

def dept_salary_report(dept_name):
    total = count = 0
    with open('emp.csv', 'r', newline='') as f:
        r = csv.reader(f)
        header = next(r)
        for row in r:
            if row[2].lower() == dept_name.lower():
                print(f'{row[0]} | {row[1]} | {row[3]}')
                total += float(row[3])
                count += 1
    if count > 0:
        print(f'Average Salary in {dept_name}: {total / count:.2f}')
    else:
        print('No employees found in dept.')

def display_highest_paid():
    max_sal = -1
    topper = None
    with open('emp.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            sal = float(row[3])
            if sal > max_sal:
                max_sal = sal
                topper = row
    if topper:
        print(f'Highest Paid: {topper[1]} (ID {topper[0]}) with Rs. {topper[3]}')`,markingScheme:"1.5 Marks for add_emp, 2.5 Marks for dept_salary_report with average, 2 Marks for display_highest_paid."}]}]},{setId:3,title:"Set 3: Custom Delimiters (Tabs, Pipes) & Quoting Rules",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`How do you read a TSV (Tab Separated Values) file using the csv module?
(a) csv.reader(f, delimiter='\\t')
(b) csv.tsv_reader(f)
(c) csv.reader(f, tab=True)
(d) csv.reader(f, sep='tab')`,solution:"(a) csv.reader(f, delimiter='\\t').",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"What is the quoting parameter in csv.writer used for?",solution:"It controls when quotes should be generated around fields (e.g. csv.QUOTE_ALL, csv.QUOTE_MINIMAL, csv.QUOTE_NONNUMERIC).",markingScheme:"1 Mark for controlling field quoting behavior."},{qNo:3,marks:1,question:"True or False: A CSV file is essentially a plain text file structured with separators.",solution:"True.",markingScheme:"1 Mark for True."},{qNo:4,marks:1,question:"Which constant causes all non-numeric fields to be quoted when writing CSV files?",solution:"csv.QUOTE_NONNUMERIC.",markingScheme:"1 Mark for csv.QUOTE_NONNUMERIC."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to read a pipe-delimited file 'users.psv' and display the count of records.",solution:`import csv
with open('users.psv', 'r', newline='') as f:
    count = sum(1 for row in csv.reader(f, delimiter='|'))
print('Total records:', count)`,markingScheme:"1 Mark for delimiter='|', 1 Mark for counting rows."},{qNo:6,marks:2,question:"Explain what csv.QUOTE_ALL does when passed to csv.writer.",solution:"csv.QUOTE_ALL instructs the writer to enclose every field inside quotes, regardless of whether it contains delimiters or special characters.",markingScheme:"1 Mark for quotes every field, 1 Mark for regardless of content."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function convert_comma_to_tab(csv_file, tsv_file) that reads a comma-separated file and saves it as tab-separated.",solution:`import csv

def convert_comma_to_tab(csv_file, tsv_file):
    with open(csv_file, 'r', newline='') as fin, open(tsv_file, 'w', newline='') as fout:
        r = csv.reader(fin, delimiter=',')
        w = csv.writer(fout, delimiter='\\t')
        for row in r:
            w.writerow(row)`,markingScheme:"1 Mark for opening files with newline='', 1 Mark for reader(delimiter=',') and writer(delimiter='\\t'), 1 Mark for row copy."},{qNo:8,marks:3,question:"Write a function filter_by_min_salary(filename, min_sal) that reads 'staff.csv' (cols: id, name, salary) and prints only those with salary >= min_sal.",solution:`import csv

def filter_by_min_salary(filename, min_sal):
    with open(filename, 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            if float(row[2]) >= min_sal:
                print(row[0], row[1], row[2])`,markingScheme:"1 Mark for reading loop, 1.5 Marks for float condition, 0.5 Mark for printing."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete program with functions:
1. write_inventory_csv(items): Writes a list of items [item_code, name, cost_price, selling_price] with header to 'store.csv'.
2. calculate_profit_margin(): Reads 'store.csv', calculates profit = (selling_price - cost_price) for each item, and writes [item_code, name, profit] to 'profit.csv'.
3. display_most_profitable(): Prints the item yielding maximum profit.`,solution:`import csv

def write_inventory_csv(items):
    with open('store.csv', 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['ItemCode', 'Name', 'CP', 'SP'])
        w.writerows(items)

def calculate_profit_margin():
    with open('store.csv', 'r', newline='') as fin, open('profit.csv', 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        next(r) # skip header
        w.writerow(['ItemCode', 'Name', 'Profit'])
        for row in r:
            cp = float(row[2])
            sp = float(row[3])
            profit = sp - cp
            w.writerow([row[0], row[1], profit])

def display_most_profitable():
    max_profit = -999999
    best_item = None
    with open('profit.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            prof = float(row[2])
            if prof > max_profit:
                max_profit = prof
                best_item = row
    if best_item:
        print(f'Most Profitable: {best_item[1]} (Code {best_item[0]}) Profit: Rs. {best_item[2]}')`,markingScheme:"2 Marks for write_inventory_csv, 2 Marks for calculate_profit_margin (SP - CP calculation), 2 Marks for display_most_profitable."}]}]},{setId:4,title:"Set 4: Search, Count & Aggregate Operations on CSV Records",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does the method reader.line_num return during CSV iteration?
(a) Byte offset
(b) Current 1-based source line number
(c) Number of columns
(d) Number of characters`,solution:"(b) Current 1-based source line number.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"Can an empty row in a CSV file produce an empty list [] from csv.reader()?",solution:"Yes, an empty line in a CSV file returns an empty list [].",markingScheme:"1 Mark for Yes."},{qNo:3,marks:1,question:"Which method is used to write a single list as a line in a CSV file?",solution:"writer.writerow(row).",markingScheme:"1 Mark for writerow."},{qNo:4,marks:1,question:"What is the consequence of omitting newline='' when opening a CSV file for writing on Linux/macOS?",solution:"On Linux/macOS, default newline is '\\n' which matches standard POSIX line feeds, so extra blank lines usually don't appear, but using newline='' is required for portable cross-platform code.",markingScheme:"1 Mark for cross-platform portability / avoiding OS-dependent newline translations."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output:
import csv
rows = [['P1', '10'], ['P2', '20'], ['P3', '30']]
with open('p.csv', 'w', newline='') as f:
    csv.writer(f).writerows(rows)
with open('p.csv', 'r', newline='') as f:
    print(sum(int(r[1]) for r in csv.reader(f)))`,solution:`10 + 20 + 30 = 60.
Output:
60`,markingScheme:"1 Mark for summation logic, 1 Mark for 60."},{qNo:6,marks:2,question:"Write code to search for roll number '105' in 'students.csv' and print the student's name.",solution:`import csv
with open('students.csv', 'r', newline='') as f:
    for row in csv.reader(f):
        if row and row[0] == '105':
            print('Name:', row[1])
            break`,markingScheme:"1 Mark for matching row[0] == '105', 1 Mark for printing name."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function count_records_with_criteria(filename, col_idx, value) that returns the total count of rows where column col_idx matches value.",solution:`import csv

def count_records_with_criteria(filename, col_idx, value):
    count = 0
    with open(filename, 'r', newline='') as f:
        r = csv.reader(f)
        next(r) # skip header
        for row in r:
            if len(row) > col_idx and row[col_idx].strip() == str(value).strip():
                count += 1
    return count`,markingScheme:"1 Mark for skip header, 1.5 Marks for bounds and value check, 0.5 Mark for returning count."},{qNo:8,marks:3,question:"Write a function append_new_student(filename, roll, name, stream) that appends the row to the CSV file.",solution:`import csv

def append_new_student(filename, roll, name, stream):
    with open(filename, 'a', newline='') as f:
        csv.writer(f).writerow([roll, name, stream])`,markingScheme:"1.5 Marks for 'a' mode and newline='', 1.5 Marks for writerow."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to manage flight schedules in 'flights.csv' with columns: FlightNo, FromCity, ToCity, SeatsAvailable, Fare.
1. add_flight(fno, from_c, to_c, seats, fare)
2. search_direct_flights(from_c, to_c): Lists all flights between the cities having seats > 0.
3. cheap_flights(max_fare): Displays all flights with fare <= max_fare.`,solution:`import csv

def add_flight(fno, from_c, to_c, seats, fare):
    with open('flights.csv', 'a', newline='') as f:
        csv.writer(f).writerow([fno, from_c, to_c, seats, fare])

def search_direct_flights(from_c, to_c):
    with open('flights.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            if row[1].lower() == from_c.lower() and row[2].lower() == to_c.lower() and int(row[3]) > 0:
                print(f'Flight {row[0]}: Seats {row[3]}, Fare Rs. {row[4]}')

def cheap_flights(max_fare):
    with open('flights.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            if float(row[4]) <= max_fare:
                print(f'{row[0]}: {row[1]} -> {row[2]} (Rs. {row[4]})')`,markingScheme:"1.5 Marks for add_flight, 2.5 Marks for search_direct_flights conditions, 2 Marks for cheap_flights filtering."}]}]},{setId:5,title:"Set 5: Updating & Deleting Records in CSV Files",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Can you modify a specific field of a CSV file in-place without rewriting the file or copying rows?
(a) Yes
(b) No, because fields have variable text lengths
(c) Only for numbers
(d) Only if delimiter is comma`,solution:"(b) No, because fields have variable text lengths. Standard CSV editing requires rewriting to a temporary file or rewriting from memory.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What function from the os module is used to replace the original CSV file with an updated temporary file?",solution:"os.rename('temp.csv', 'original.csv') (after os.remove('original.csv') on Windows).",markingScheme:"1 Mark for os.rename / os.remove."},{qNo:3,marks:1,question:`What is the return type of csv.writer()?
(a) str
(b) _csv.writer object
(c) list
(d) None`,solution:"(b) _csv.writer object.",markingScheme:"1 Mark for (b)."},{qNo:4,marks:1,question:"True or False: writerow() can write a tuple as well as a list.",solution:"True. Any iterable sequence of values can be passed to writerow().",markingScheme:"1 Mark for True."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Explain the temporary file method to delete a record matching a given key in a CSV file.",solution:`1. Open the original CSV file in 'r' mode and a temp CSV file in 'w' mode.
2. Iterate through reader; if row key does not match target, write to temp.
3. Close both files, delete original file, and rename temp file to original.`,markingScheme:"1 Mark for copying non-matching rows, 1 Mark for file replacement via os module."},{qNo:6,marks:2,question:"Write code to update the salary of employee with ID 'E101' to 60000 in 'emp.csv'.",solution:`import csv, os
with open('emp.csv', 'r', newline='') as fin, open('temp.csv', 'w', newline='') as fout:
    r = csv.reader(fin)
    w = csv.writer(fout)
    for row in r:
        if row and row[0] == 'E101':
            row[3] = '60000'
        w.writerow(row)
os.remove('emp.csv')
os.rename('temp.csv', 'emp.csv')`,markingScheme:"1 Mark for updating row[3], 1 Mark for file replacement."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function delete_student_csv(filename, roll_to_delete) that removes the student record from filename using a temporary file.",solution:`import csv, os

def delete_student_csv(filename, roll_to_delete):
    deleted = False
    with open(filename, 'r', newline='') as fin, open('temp.csv', 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        for row in r:
            if row and row[0] == str(roll_to_delete):
                deleted = True
            else:
                w.writerow(row)
    os.remove(filename)
    os.rename('temp.csv', filename)
    return deleted`,markingScheme:"1 Mark for temp file loop, 1 Mark for skipping matched roll, 1 Mark for os.remove and rename."},{qNo:8,marks:3,question:"Write a function update_product_price(filename, item_id, new_price) that updates price in 'products.csv' (cols: id, name, price).",solution:`import csv, os

def update_product_price(filename, item_id, new_price):
    with open(filename, 'r', newline='') as fin, open('temp.csv', 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        for row in r:
            if row and row[0] == str(item_id):
                row[2] = str(new_price)
            w.writerow(row)
    os.remove(filename)
    os.rename('temp.csv', filename)`,markingScheme:"1 Mark for finding item_id, 1 Mark for updating price column, 1 Mark for clean rewrite."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program to manage bank customer records in 'accounts.csv' with columns: AccNo, Name, Type, Balance.
1. create_account(acc, name, atype, bal)
2. deposit(acc, amount): Adds amount to balance.
3. withdraw(acc, amount): Deducts amount if balance >= amount, else displays 'Insufficient Balance'.
4. display_all(): Displays all records neatly.`,solution:`import csv, os

def create_account(acc, name, atype, bal):
    with open('accounts.csv', 'a', newline='') as f:
        csv.writer(f).writerow([acc, name, atype, bal])

def update_balance(acc, amount, is_deposit):
    success = False
    with open('accounts.csv', 'r', newline='') as fin, open('temp_acc.csv', 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        for row in r:
            if row and row[0] == str(acc):
                bal = float(row[3])
                if is_deposit:
                    bal += amount
                    row[3] = str(bal)
                    success = True
                else:
                    if bal >= amount:
                        bal -= amount
                        row[3] = str(bal)
                        success = True
                    else:
                        print('Insufficient Balance!')
            w.writerow(row)
    os.remove('accounts.csv')
    os.rename('temp_acc.csv', 'accounts.csv')
    return success

def display_all():
    with open('accounts.csv', 'r', newline='') as f:
        for row in csv.reader(f):
            print(' | '.join(row))`,markingScheme:"1.5 Marks for create_account, 3 Marks for deposit/withdraw with validation and temp file rewrite, 1.5 Marks for display_all."}]}]},{setId:6,title:"Set 6: Dictionary Reader & Writer (DictReader & DictWriter)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does each iteration of csv.DictReader return?
(a) A list of strings
(b) A dictionary mapping column names to values
(c) A tuple of keys
(d) A single formatted string`,solution:"(b) A dictionary mapping column names to values.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:`Which method must be called to write the field names as the first line when using csv.DictWriter?
(a) writer.write_columns()
(b) writer.writeheader()
(c) writer.init_fields()
(d) writer.writerow_header()`,solution:"(b) writer.writeheader().",markingScheme:"1 Mark for (b) writeheader()."},{qNo:3,marks:1,question:"What parameter is required when creating a csv.DictWriter object in addition to the file handle?",solution:"fieldnames (a list or sequence of string field names).",markingScheme:"1 Mark for fieldnames."},{qNo:4,marks:1,question:"What happens if a dictionary written with DictWriter.writerow() has an extra key not listed in fieldnames?",solution:"It raises a ValueError: dict contains fields not in fieldnames.",markingScheme:"1 Mark for ValueError."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output:
import csv
with open('user.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=['uid', 'name'])
    w.writeheader()
    w.writerow({'uid': '1', 'name': 'Aditi'})
with open('user.csv', 'r', newline='') as f:
    r = csv.DictReader(f)
    for row in r:
        print(row['name'])`,solution:`Output:
Aditi`,markingScheme:"2 Marks for Aditi."},{qNo:6,marks:2,question:"State the main advantage of DictReader over standard reader().",solution:"DictReader maps each field to its column name header as dictionary keys, making code more readable and resilient to column reordering compared to integer indexing.",markingScheme:"1 Mark for access by column name, 1 Mark for resilience against index reordering."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function write_books_dict(filename, books) that writes a list of book dictionaries {'isbn', 'title', 'price'} to a CSV file using DictWriter.",solution:`import csv

def write_books_dict(filename, books):
    fields = ['isbn', 'title', 'price']
    with open(filename, 'w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(books)`,markingScheme:"1 Mark for fieldnames setup, 1 Mark for writeheader(), 1 Mark for writerows(books)."},{qNo:8,marks:3,question:"Write a function read_high_scorers_dict(filename) that reads 'results.csv' with DictReader and prints names of all students with marks >= 90.",solution:`import csv

def read_high_scorers_dict(filename):
    with open(filename, 'r', newline='') as f:
        reader = csv.DictReader(f)
        for row in reader:
            if float(row['marks']) >= 90:
                print(row['name'])`,markingScheme:"1 Mark for DictReader, 1.5 Marks for float(row['marks']) >= 90, 0.5 Mark for printing name."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program using DictReader and DictWriter to process 'sales.csv' containing: TransID, Product, Units, UnitPrice.
1. compute_total_revenue(): Reads 'sales.csv', computes Revenue = Units * UnitPrice for each row, and writes TransID, Product, Revenue into 'revenue.csv'.
2. summarize_product_units(): Displays the total units sold for each unique product.`,solution:`import csv

def compute_total_revenue():
    with open('sales.csv', 'r', newline='') as fin, open('revenue.csv', 'w', newline='') as fout:
        reader = csv.DictReader(fin)
        writer = csv.DictWriter(fout, fieldnames=['TransID', 'Product', 'Revenue'])
        writer.writeheader()
        for row in reader:
            rev = int(row['Units']) * float(row['UnitPrice'])
            writer.writerow({'TransID': row['TransID'], 'Product': row['Product'], 'Revenue': rev})

def summarize_product_units():
    product_sales = {}
    with open('sales.csv', 'r', newline='') as f:
        reader = csv.DictReader(f)
        for row in reader:
            prod = row['Product']
            units = int(row['Units'])
            product_sales[prod] = product_sales.get(prod, 0) + units
    for prod, units in product_sales.items():
        print(f'{prod}: {units} units sold')`,markingScheme:"3 Marks for compute_total_revenue (DictWriter writeheader & math calculation), 3 Marks for summarize_product_units (dictionary aggregation & output)."}]}]},{setId:7,title:"Set 7: Tabular Data Cleansing & Validation in CSV",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which exception occurs when float() fails on a non-numeric string read from a CSV column?
(a) TypeError
(b) ValueError
(c) KeyError
(d) DataError`,solution:"(b) ValueError.",markingScheme:"1 Mark for (b) ValueError."},{qNo:2,marks:1,question:"What is the purpose of lineterminator parameter in csv.writer?",solution:"It specifies the character sequence used to terminate lines produced by the writer (defaults to '\\r\\n').",markingScheme:"1 Mark for line termination sequence specification."},{qNo:3,marks:1,question:"How do you detect and skip empty rows while iterating through csv.reader?",solution:"Check `if not row:` or `if len(row) == 0:` before accessing columns.",markingScheme:"1 Mark for checking if row is empty."},{qNo:4,marks:1,question:"State whether csv files can contain mixed delimiters in the same row.",solution:"No. A CSV parser expects a uniform delimiter across all columns according to the specified format.",markingScheme:"1 Mark for No (uniform delimiter expected)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to validate that every row in 'data.csv' contains exactly 4 non-empty fields.",solution:`import csv
with open('data.csv', 'r', newline='') as f:
    for i, row in enumerate(csv.reader(f), start=1):
        if len(row) != 4 or any(fld.strip() == '' for fld in row):
            print(f'Invalid row at line {i}: {row}')`,markingScheme:"1 Mark for length 4 check, 1 Mark for non-empty field check."},{qNo:6,marks:2,question:"What happens if a CSV file is opened in 'r+' mode?",solution:"The file is opened for both reading and writing without truncation. However, writing variable length text rows in-place will overwrite following bytes.",markingScheme:"1 Mark for read/write without truncation, 1 Mark for byte overwrite risk."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function clean_csv(src_file, dest_file) that removes all leading and trailing whitespace from every field in src_file and writes the cleaned data to dest_file.",solution:`import csv

def clean_csv(src_file, dest_file):
    with open(src_file, 'r', newline='') as fin, open(dest_file, 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        for row in r:
            clean_row = [field.strip() for field in row]
            w.writerow(clean_row)`,markingScheme:"1 Mark for file setup, 1.5 Marks for list comprehension field.strip(), 0.5 Mark for writerow."},{qNo:8,marks:3,question:"Write a function filter_valid_emails(csv_file) that displays all rows where the email column (index 2) contains '@' and ends with a valid domain (e.g. '.com' or '.org').",solution:`import csv

def filter_valid_emails(csv_file):
    with open(csv_file, 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            if len(row) > 2:
                email = row[2].strip()
                if '@' in email and (email.endswith('.com') or email.endswith('.org')):
                    print(row)`,markingScheme:"1 Mark for row check, 1.5 Marks for email domain check, 0.5 Mark for print."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program that reads 'voters.csv' (VoterID, Name, Age, Constituency).
1. Segregate voters into two new CSV files:
   - 'eligible_voters.csv' (Age >= 18)
   - 'underage.csv' (Age < 18)
2. Handle non-numeric Age values gracefully by printing a warning and skipping the invalid row.
3. Display the final count of eligible voters and underage entries.`,solution:`import csv

def segregate_voters():
    eligible_count = 0
    underage_count = 0
    with open('voters.csv', 'r', newline='') as fin, \\
         open('eligible_voters.csv', 'w', newline='') as f_el, \\
         open('underage.csv', 'w', newline='') as f_un:
        r = csv.reader(fin)
        w_el = csv.writer(f_el)
        w_un = csv.writer(f_un)
        header = next(r)
        w_el.writerow(header)
        w_un.writerow(header)
        for row in r:
            if not row: continue
            try:
                age = int(row[2].strip())
                if age >= 18:
                    w_el.writerow(row)
                    eligible_count += 1
                else:
                    w_un.writerow(row)
                    underage_count += 1
            except ValueError:
                print(f'Warning: Invalid age {row[2]} in record {row}')
    print(f'Eligible Voters: {eligible_count}')
    print(f'Underage Entries: {underage_count}')`,markingScheme:"2 Marks for multiple file handlers & header copying, 2 Marks for try-except ValueError on age, 2 Marks for conditional distribution and counts."}]}]},{setId:8,title:"Set 8: Sorting, Grouping & Multi-Column Aggregations in CSV",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`How can you sort CSV rows by their second column in descending numerical order?
(a) rows.sort(key=lambda r: float(r[1]), reverse=True)
(b) rows.sort(col=2, desc=True)
(c) csv.sort(rows, 2)
(d) sorted(rows, key=2)`,solution:"(a) rows.sort(key=lambda r: float(r[1]), reverse=True).",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"What built-in collection type is best suited for grouping CSV records by category or department?",solution:"Dictionary (dict) or collections.defaultdict.",markingScheme:"1 Mark for dictionary / defaultdict."},{qNo:3,marks:1,question:"True or False: csv.reader reads the entire file into RAM at the moment it is initialized.",solution:"False. csv.reader is an iterator that yields one row at a time as requested.",markingScheme:"1 Mark for False (it is a lazy stream iterator)."},{qNo:4,marks:1,question:"What function joins a list of strings into a single delimited line?",solution:"str.join() (e.g. ','.join(row)).",markingScheme:"1 Mark for join()."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to find the highest price among all items in 'items.csv' (cols: id, name, price).",solution:`import csv
with open('items.csv', 'r', newline='') as f:
    r = csv.reader(f)
    next(r)
    max_p = max(float(row[2]) for row in r)
print('Highest Price:', max_p)`,markingScheme:"1 Mark for generator with float(row[2]), 1 Mark for max()."},{qNo:6,marks:2,question:"Explain how to group employee records by department using a Python dictionary.",solution:"Create an empty dictionary `groups = {}`. Iterate through rows; for each row extract `dept = row[2]`. Append the row to `groups.setdefault(dept, []).append(row)`.",markingScheme:"1 Mark for dictionary structure, 1 Mark for appending to list under key."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function sort_students_by_marks(csv_file, output_file) that sorts students by their percentage in descending order and writes to output_file.",solution:`import csv

def sort_students_by_marks(csv_file, output_file):
    with open(csv_file, 'r', newline='') as f:
        r = csv.reader(f)
        header = next(r)
        rows = list(r)
    rows.sort(key=lambda x: float(x[2]), reverse=True)
    with open(output_file, 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)`,markingScheme:"1 Mark for reading list & header, 1.5 Marks for sort with lambda key and reverse=True, 0.5 Mark for writerows."},{qNo:8,marks:3,question:"Write a function count_by_department(csv_file) that prints the total headcount in each department from 'staff.csv' (cols: id, name, dept).",solution:`import csv

def count_by_department(csv_file):
    counts = {}
    with open(csv_file, 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            dept = row[2]
            counts[dept] = counts.get(dept, 0) + 1
    for d, c in counts.items():
        print(f'{d}: {c}')`,markingScheme:"1 Mark for dictionary accumulation, 1.5 Marks for get(dept, 0) + 1, 0.5 Mark for print."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A CSV file 'scores.csv' stores [Roll, Name, Subject, Score]. Write a Python program with functions:
1. subject_averages(): Calculates and displays the average score for each unique subject.
2. find_subject_toppers(): Displays the student with the highest score in each subject.`,solution:`import csv

def subject_averages():
    sub_scores = {}
    with open('scores.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            sub = row[2]
            sc = float(row[3])
            if sub not in sub_scores: sub_scores[sub] = []
            sub_scores[sub].append(sc)
    for sub, scores in sub_scores.items():
        print(f'{sub} Average: {sum(scores)/len(scores):.2f}')

def find_subject_toppers():
    sub_toppers = {}
    with open('scores.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            sub = row[2]
            name = row[1]
            sc = float(row[3])
            if sub not in sub_toppers or sc > sub_toppers[sub][1]:
                sub_toppers[sub] = (name, sc)
    for sub, (name, sc) in sub_toppers.items():
        print(f'{sub} Topper: {name} ({sc})')`,markingScheme:"3 Marks for subject_averages (grouping by subject and computing mean), 3 Marks for find_subject_toppers (tracking max score per subject)."}]}]},{setId:9,title:"Set 9: Multi-CSV File Merging, Joins & Cross-Table Lookups",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What relational database operation corresponds to joining two CSV files on a common key column?
(a) Projection
(b) Selection
(c) Equi-Join / Natural Join
(d) Union`,solution:"(c) Equi-Join / Natural Join.",markingScheme:"1 Mark for (c)."},{qNo:2,marks:1,question:`How do you look up related records efficiently from a second CSV file?
(a) Store second CSV in a Python dictionary indexed by key
(b) Nested file reading loops reopening the file for each row
(c) Re-read entire disk sector
(d) Use recursion`,solution:"(a) Store the second CSV in a Python dictionary indexed by the common key for O(1) lookup time.",markingScheme:"1 Mark for dictionary lookup indexed by key."},{qNo:3,marks:1,question:"What happens if a row contains fewer fields than the header when processed by csv.DictReader?",solution:"Missing fields are assigned the value of restval (which defaults to None).",markingScheme:"1 Mark for assigned None / restval."},{qNo:4,marks:1,question:"True or False: writerow() can accept a dictionary if using csv.writer.",solution:"False. csv.writer expects a sequence (list/tuple) of values, not a dictionary. Use csv.DictWriter for dictionaries.",markingScheme:"1 Mark for False (DictWriter required for dicts)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to combine rows from 'jan_sales.csv' and 'feb_sales.csv' into 'total_sales.csv'.",solution:`import csv
with open('total_sales.csv', 'w', newline='') as fout:
    w = csv.writer(fout)
    for fname in ['jan_sales.csv', 'feb_sales.csv']:
        with open(fname, 'r', newline='') as fin:
            r = csv.reader(fin)
            w.writerows(r)`,markingScheme:"1 Mark for file looping, 1 Mark for writerows."},{qNo:6,marks:2,question:"Explain why reopening a file repeatedly inside a loop is bad practice.",solution:"It causes repeated disk I/O, heavy file system overhead, and severe performance degradation. Data should be loaded into memory (like a dictionary) once.",markingScheme:"1 Mark for disk I/O overhead, 1 Mark for memory caching recommendation."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function join_student_course(students_csv, courses_csv, output_csv) that combines student details (Roll, Name, CourseID) with course titles (CourseID, Title) into output_csv (Roll, Name, CourseTitle).",solution:`import csv

def join_student_course(students_csv, courses_csv, output_csv):
    # 1. Load courses into dictionary
    courses = {}
    with open(courses_csv, 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            courses[row[0]] = row[1]
            
    # 2. Join with students
    with open(students_csv, 'r', newline='') as fin, open(output_csv, 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        next(r)
        w.writerow(['Roll', 'Name', 'CourseTitle'])
        for row in r:
            cid = row[2]
            ctitle = courses.get(cid, 'Unknown')
            w.writerow([row[0], row[1], ctitle])`,markingScheme:"1 Mark for courses dictionary loading, 1.5 Marks for reading students and mapping course title, 0.5 Mark for writing joined CSV."},{qNo:8,marks:3,question:"Write a function find_unmatched_records(file1, file2) that prints all IDs present in file1 but missing from file2.",solution:`import csv

def find_unmatched_records(file1, file2):
    with open(file2, 'r', newline='') as f2:
        r2 = csv.reader(f2)
        next(r2)
        ids2 = set(row[0] for row in r2)
    with open(file1, 'r', newline='') as f1:
        r1 = csv.reader(f1)
        next(r1)
        for row in r1:
            if row[0] not in ids2:
                print('Unmatched in file2:', row[0])`,markingScheme:"1.5 Marks for set of IDs from file2, 1.5 Marks for checking membership not in ids2."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`You have two CSV files: 'students.csv' [Roll, Name] and 'marks.csv' [Roll, Subject, Marks]. Write a complete Python program with functions:
1. create_report_card(roll): Looks up the student's name from 'students.csv', then retrieves all subject marks for that roll from 'marks.csv', prints a formatted marksheet, and calculates the total percentage.
2. generate_class_gazette(): Merges all student records with their overall percentage and writes [Roll, Name, TotalMarks, Percentage] to 'gazette.csv'.`,solution:`import csv

def create_report_card(roll_target):
    # Get student name
    name = None
    with open('students.csv', 'r', newline='') as f:
        for row in csv.reader(f):
            if row and row[0] == str(roll_target):
                name = row[1]; break
    if not name:
        print('Student not found!'); return
        
    print(f'=== MARKSHEET: {name} (Roll: {roll_target}) ===')
    total = count = 0
    with open('marks.csv', 'r', newline='') as f:
        for row in csv.reader(f):
            if row and row[0] == str(roll_target):
                print(f'{row[1]}: {row[2]}')
                total += float(row[2])
                count += 1
    if count > 0:
        pct = total / count
        print(f'Total Marks: {total} | Percentage: {pct:.2f}%')

def generate_class_gazette():
    students = {}
    with open('students.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r: students[row[0]] = row[1]
        
    student_marks = {}
    with open('marks.csv', 'r', newline='') as f:
        r = csv.reader(f)
        next(r)
        for row in r:
            roll = row[0]
            m = float(row[2])
            student_marks.setdefault(roll, []).append(m)
            
    with open('gazette.csv', 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['Roll', 'Name', 'TotalMarks', 'Percentage'])
        for roll, name in students.items():
            marks = student_marks.get(roll, [])
            tot = sum(marks)
            pct = tot / len(marks) if marks else 0
            w.writerow([roll, name, tot, round(pct, 2)])`,markingScheme:"3 Marks for create_report_card (lookup name + fetch marks + percentage), 3 Marks for generate_class_gazette (dictionary mapping, total, percentage and gazette write)."}]}]},{setId:10,title:"Set 10: Complete CSV File Handling & Board Examination Mastery",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode must be passed to open() when reading a CSV file?
(a) 'r'
(b) 'rb'
(c) 'w'
(d) 'a'`,solution:"(a) 'r'. CSV files are text-based files opened in text read mode.",markingScheme:"1 Mark for (a) 'r'."},{qNo:2,marks:1,question:`What is returned by csv.reader()?
(a) An iterator object yielding rows as lists of strings
(b) A single string with whole file
(c) A dictionary
(d) A tuple of tuples`,solution:"(a) An iterator object yielding rows as lists of strings.",markingScheme:"1 Mark for (a)."},{qNo:3,marks:1,question:"What happens if delimiter='\\t' is used in csv.writer?",solution:"Fields are separated by tab characters instead of commas.",markingScheme:"1 Mark for tab character separation."},{qNo:4,marks:1,question:"State the importance of newline='' in open() for CSV writers.",solution:"Prevents automatic generation of blank lines between consecutive rows on Windows systems.",markingScheme:"1 Mark for preventing unwanted blank lines."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the output:
import csv
with open('nums.csv', 'w', newline='') as f:
    csv.writer(f).writerows([[1, 2], [3, 4]])
with open('nums.csv', 'r', newline='') as f:
    rows = list(csv.reader(f))
    print(rows[1][0], type(rows[1][0]))`,solution:`rows[1][0] is '3' (as a string).
Output:
3 <class 'str'>`,markingScheme:"1 Mark for '3', 1 Mark for <class 'str'>."},{qNo:6,marks:2,question:"State two differences between a text file and a CSV file.",solution:`1. A CSV file is a specialized text file where data is strictly structured in rows and columns separated by standard delimiters.
2. CSV files are parsed using the csv module into lists/dicts, whereas text files are read as raw unparsed strings/lines.`,markingScheme:"1 Mark for tabular structured data with delimiters, 1 Mark for parsing into lists/dicts."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function count_words_in_csv(filename) that counts the total number of words across all fields in all rows of a CSV file.",solution:`import csv

def count_words_in_csv(filename):
    total_words = 0
    with open(filename, 'r', newline='') as f:
        for row in csv.reader(f):
            for field in row:
                total_words += len(field.split())
    return total_words`,markingScheme:"1 Mark for nested iteration over rows and fields, 1.5 Marks for splitting fields into words, 0.5 Mark for returning count."},{qNo:8,marks:3,question:"Write a function backup_csv_with_timestamp(source_csv) that reads source_csv and writes a copy to a new file named backup_YYYYMMDD.csv.",solution:`import csv, datetime

def backup_csv_with_timestamp(source_csv):
    date_str = datetime.datetime.now().strftime('%Y%m%d')
    dest_name = f'backup_{date_str}.csv'
    with open(source_csv, 'r', newline='') as fin, open(dest_name, 'w', newline='') as fout:
        w = csv.writer(fout)
        for row in csv.reader(fin):
            w.writerow(row)
    print(f'Backup created: {dest_name}')`,markingScheme:"1 Mark for datetime formatting, 1.5 Marks for row copying, 0.5 Mark for output confirmation."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete modular Python program to manage hotel room reservations in 'hotel.csv' [RoomNo, GuestName, RoomType, TariffPerDay, DaysBooked].
1. add_reservation(room_no, name, rtype, tariff, days)
2. view_all_bookings()
3. calculate_bill(room_no): Finds the booking, computes Total = TariffPerDay * DaysBooked, prints the invoice, and removes the booking from 'hotel.csv' upon checkout using a temp file.
4. revenue_by_type(): Displays the total revenue earned categorized by RoomType.`,solution:`import csv, os

def add_reservation(room_no, name, rtype, tariff, days):
    with open('hotel.csv', 'a', newline='') as f:
        csv.writer(f).writerow([room_no, name, rtype, tariff, days])

def view_all_bookings():
    with open('hotel.csv', 'r', newline='') as f:
        for row in csv.reader(f):
            print(' | '.join(row))

def calculate_bill(room_no):
    checked_out = False
    with open('hotel.csv', 'r', newline='') as fin, open('temp_h.csv', 'w', newline='') as fout:
        r = csv.reader(fin)
        w = csv.writer(fout)
        for row in r:
            if row and row[0] == str(room_no):
                bill = float(row[3]) * int(row[4])
                print(f'Invoice for {row[1]}: Room {row[0]} ({row[2]}) -> Total: Rs. {bill}')
                checked_out = True
            else:
                w.writerow(row)
    os.remove('hotel.csv')
    os.rename('temp_h.csv', 'hotel.csv')
    return checked_out

def revenue_by_type():
    type_rev = {}
    with open('hotel.csv', 'r', newline='') as f:
        r = csv.reader(f)
        for row in r:
            if not row: continue
            rtype = row[2]
            rev = float(row[3]) * int(row[4])
            type_rev[rtype] = type_rev.get(rtype, 0.0) + rev
    for rt, rev in type_rev.items():
        print(f'{rt}: Rs. {rev:.2f}')`,markingScheme:"1 Mark for add_reservation, 1 Mark for view_all_bookings, 2 Marks for calculate_bill invoice & temp file removal, 2 Marks for revenue_by_type grouping."}]}]}],F=[{id:1,question:"CSV File Handling Exam Blueprint Strategy Question 1: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:2,question:"CSV File Handling Exam Blueprint Strategy Question 2: How should candidates approach Section B questions on newline parameter importance in open()?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:3,question:"CSV File Handling Exam Blueprint Strategy Question 3: How should candidates approach Section C questions on row-by-row iteration and float typecasting?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:4,question:"CSV File Handling Exam Blueprint Strategy Question 4: How should candidates approach Section D questions on DictReader/DictWriter fieldname mappings?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:5,question:"CSV File Handling Exam Blueprint Strategy Question 5: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:6,question:"CSV File Handling Exam Blueprint Strategy Question 6: How should candidates approach Section B questions on newline parameter importance in open()?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:7,question:"CSV File Handling Exam Blueprint Strategy Question 7: How should candidates approach Section C questions on row-by-row iteration and float typecasting?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:8,question:"CSV File Handling Exam Blueprint Strategy Question 8: How should candidates approach Section D questions on DictReader/DictWriter fieldname mappings?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:9,question:"CSV File Handling Exam Blueprint Strategy Question 9: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:10,question:"CSV File Handling Exam Blueprint Strategy Question 10: How should candidates approach Section B questions on newline parameter importance in open()?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:11,question:"CSV File Handling Exam Blueprint Strategy Question 11: How should candidates approach Section C questions on row-by-row iteration and float typecasting?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:12,question:"CSV File Handling Exam Blueprint Strategy Question 12: How should candidates approach Section D questions on DictReader/DictWriter fieldname mappings?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:13,question:"CSV File Handling Exam Blueprint Strategy Question 13: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:14,question:"CSV File Handling Exam Blueprint Strategy Question 14: How should candidates approach Section B questions on newline parameter importance in open()?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:15,question:"CSV File Handling Exam Blueprint Strategy Question 15: How should candidates approach Section C questions on row-by-row iteration and float typecasting?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:16,question:"CSV File Handling Exam Blueprint Strategy Question 16: How should candidates approach Section D questions on DictReader/DictWriter fieldname mappings?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:17,question:"CSV File Handling Exam Blueprint Strategy Question 17: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:18,question:"CSV File Handling Exam Blueprint Strategy Question 18: How should candidates approach Section B questions on newline parameter importance in open()?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:19,question:"CSV File Handling Exam Blueprint Strategy Question 19: How should candidates approach Section C questions on row-by-row iteration and float typecasting?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:20,question:"CSV File Handling Exam Blueprint Strategy Question 20: How should candidates approach Section D questions on DictReader/DictWriter fieldname mappings?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:21,question:"CSV File Handling Exam Blueprint Strategy Question 21: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:22,question:"CSV File Handling Exam Blueprint Strategy Question 22: How should candidates approach Section B questions on newline parameter importance in open()?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:23,question:"CSV File Handling Exam Blueprint Strategy Question 23: How should candidates approach Section C questions on row-by-row iteration and float typecasting?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:24,question:"CSV File Handling Exam Blueprint Strategy Question 24: How should candidates approach Section D questions on DictReader/DictWriter fieldname mappings?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."},{id:25,question:"CSV File Handling Exam Blueprint Strategy Question 25: How should candidates approach Section A questions on csv.reader and csv.writer syntax?",options:["Always specify newline='' when opening CSV files, typecast numeric fields explicitly, and use csv module methods","Read CSV files using split(',') on raw text without the csv module","Assume csv.reader returns integers and floats automatically without conversion","Omit file open modes and rely on default write behaviors"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate students on using `import csv`, opening files with `newline=''`, parsing rows as string lists, and explicit type conversion.",hint:"The csv module provides robust parsing, and newline='' is essential on Windows."}],Q=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: CSV FILE HANDLING (SAMPLE QUESTION PAPERS)\r
==================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
KEY CONCEPTS:\r
1. Module: import csv\r
2. csv.reader(file_obj, delimiter=',') -> yields list of strings\r
3. csv.writer(file_obj, delimiter=',') -> writerow(list), writerows(list_of_lists)\r
4. ALWAYS use newline='' in open('file.csv', 'w', newline='') to prevent blank lines on Windows.\r
5. All fields returned by reader are strings; use int() / float() for arithmetic.\r
6. Headers can be skipped using next(reader).\r
7. DictReader and DictWriter allow column access by name.\r
`;function U(){const[a,f]=m.useState(1),[d,w]=m.useState({}),[r,h]=m.useState(2700),[u,g]=m.useState(!1);m.useEffect(()=>{let n=null;return u&&r>0?n=setInterval(()=>{h(t=>t-1)},1e3):r===0&&g(!1),()=>clearInterval(n)},[u,r]);const p=y.find(n=>n.setId===a)||y[0],l=n=>{w(t=>({...t,[n]:!t[n]}))},v=()=>{g(!1),h(2700)},x=n=>{const t=Math.floor(n/60),i=n%60;return`${t.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(k,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(k,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"CSV File Handling & Tabular Data: Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(E,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(V,{className:`w-5 h-5 ${r<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${r<300?"text-rose-400":"text-amber-300"}`,children:x(r)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>g(!u),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:u?"Pause Timer":"Start Timer",children:u?e.jsx(T,{className:"w-4 h-4"}):e.jsx(W,{className:"w-4 h-4"})}),e.jsx("button",{onClick:v,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(R,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:y.map(n=>{const t=n.setId===a;return e.jsxs("button",{onClick:()=>{f(n.setId),w({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${t?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",n.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:n.title.split(":")[1]||n.title})]},n.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(O,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:p.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",p.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",p.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:p.sections.map((n,t)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:n.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[n.questions.length," ",n.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:n.questions.map(i=>{const c=`${p.setId}_${i.qNo}`,s=!!d[c];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",i.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:i.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",i.marks," ",i.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>l(c),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:s?"Hide Model Solution":"View Solution & Marking Scheme"}),s?e.jsx(D,{className:"w-3.5 h-3.5"}):e.jsx(P,{className:"w-3.5 h-3.5"})]}),s&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:i.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:i.markingScheme})]})]})]})]},i.qNo)})})]},t))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(B,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(b,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:Q})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(S,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(q,{questions:F})]})]})}const K=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));export{$ as T,K as a};
