import{j as e,b as w}from"./vendor-react-core-ChRuzK86.js";import{T as n,P as s,F as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as o}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{v as g,aA as b,k as t,h as y,Z as l,u as i,_ as h,F as v,aF as N,dH as S,c as C,z as j,cl as A,bI as E,b as _,b3 as k,ah as T,ad as I,D as R,p as q,C as V,s as D}from"./vendor-icons-DglONwLN.js";const P=[{id:1,question:"What does the csv.reader(f) function return?",options:["A single string of the entire file","An iterable reader object yielding rows as lists of strings","A dictionary of column arrays","A tuple of binary bytes"],correctAnswer:1,explanation:"csv.reader returns an iterable reader object where each iteration provides a list of string fields.",hint:"An iterable reader object yielding lists of strings."},{id:2,question:"When iterating through csv.reader with 'for row in reader:', what is the datatype of 'row'?",options:["str","list","dict","tuple"],correctAnswer:1,explanation:"Each row returned by the reader is represented as a Python list.",hint:"list."},{id:3,question:"What is the datatype of the individual elements inside the 'row' list returned by csv.reader?",options:["int","float","str","bool"],correctAnswer:2,explanation:"All fields parsed from a CSV file are strings by default.",hint:"str."},{id:4,question:"Which built-in Python function is commonly used to advance the reader past the header row before entering a loop?",options:["reader.skip()","next(reader)","reader.pop()","reader.jump()"],correctAnswer:1,explanation:"next(reader) retrieves the first item (the header row), advancing the internal pointer to the data rows.",hint:"next(reader)."},{id:5,question:"What happens if next(reader) is called on an empty CSV file?",options:["Returns None","Raises StopIteration exception","Returns an empty string","Creates a header"],correctAnswer:1,explanation:"Calling next() on any exhausted or empty iterator raises the StopIteration exception.",hint:"Raises StopIteration."},{id:6,question:"How do you access the third column of the current record during a loop 'for row in reader:'?",options:["row(3)","row[2]","row[3]","row.col3"],correctAnswer:1,explanation:"Python uses 0-based indexing, so the third column is at index 2 (row[2]).",hint:"row[2]."},{id:7,question:"What does csv.reader yield when encountering a completely blank line?",options:["None","An empty string ''","An empty list []","Raises ValueError"],correctAnswer:2,explanation:"A blank line in the file is parsed by csv.reader as an empty list [].",hint:"An empty list []."},{id:8,question:"Why is the check 'if not row: continue' recommended inside a CSV reading loop?",options:["To prevent division by zero","To skip empty rows and avoid IndexError when accessing row[0]","To speed up disk read","To decrypt row data"],correctAnswer:1,explanation:"If a line is blank, accessing row[0] on [] causes IndexError; checking 'if not row: continue' safely bypasses it.",hint:"Prevents IndexError on empty rows."},{id:9,question:"Consider: with open('scores.csv', 'r') as f: data = list(csv.reader(f)). What does data contain?",options:["A list of individual characters","A list of strings","A 2D nested list (list of lists) representing all rows and columns","A dictionary"],correctAnswer:2,explanation:"Casting the reader to list() loads all rows into memory as a list of lists.",hint:"2D nested list of all rows."},{id:10,question:"What is the potential downside of using list(csv.reader(f)) on a 10 GB CSV file?",options:["Python deletes the file","It loads the entire file into RAM at once, potentially causing MemoryError","It reverses the rows","It alters numeric data"],correctAnswer:1,explanation:"Converting the reader directly to a list consumes memory proportional to the full file size, risking out-of-memory errors on large datasets.",hint:"Consumes excessive RAM."},{id:11,question:"Which of the following iterates through a CSV file and prints only the student names (assume name is column 1)?",options:["for row in reader: print(row[0])","for row in reader: print(row[1])","for row in reader: print(row.name)","for row in reader: print(row[2])"],correctAnswer:1,explanation:"Column 1 is at index 1: row[1].",hint:"row[1]."},{id:12,question:"What exception is raised if you try to open a non-existent CSV file in 'r' mode?",options:["FileExistsError","FileNotFoundError","EOFError","csv.Error"],correctAnswer:1,explanation:"Attempting to open a missing file in read mode raises FileNotFoundError.",hint:"FileNotFoundError."},{id:13,question:"Consider: row = ['101', 'Aarav', '95.5']. How do you convert the marks to a numeric float?",options:["int(row[2])","float(row[2])","str(row[2])","double(row[2])"],correctAnswer:1,explanation:"float(row[2]) converts the decimal mark string into a floating-point number.",hint:"float(row[2])."},{id:14,question:"What is the value of reader.line_num after iterating over 5 rows?",options:["0","4","5","1"],correctAnswer:2,explanation:"The reader.line_num attribute tracks the number of lines read from the source file so far (5 in this case).",hint:"5."},{id:15,question:"Can csv.reader read a CSV file opened in 'rb' (binary read) mode in Python 3?",options:["Yes, without issues","No, in Python 3 csv.reader requires a text file iterator that yields str, not bytes","Only on Windows","Only if decoded manually"],correctAnswer:1,explanation:"In Python 3, csv.reader expects an iterable yielding strings (text mode), raising an error on byte streams.",hint:"Requires text mode yielding strings."},{id:16,question:"What happens if a field in the CSV file contains embedded newlines inside double quotes?",options:["csv.reader crashes","csv.reader correctly parses it as a single field spanning multiple physical lines","It splits into 2 separate rows","It deletes the newline"],correctAnswer:1,explanation:"If opened with newline='', csv.reader correctly handles multi-line quoted fields without breaking them into separate rows.",hint:"Parses correctly as a single multi-line field."},{id:17,question:"How can you count the total number of records in a CSV file excluding the header?",options:["len(csv.reader(f))","next(reader); count = sum(1 for row in reader)","reader.count()","f.record_count()"],correctAnswer:1,explanation:"Iterators do not have a len(); skipping the header and counting remaining items via a generator sum(1 for row in reader) gives the exact count efficiently.",hint:"next(reader); sum(1 for row in reader)."},{id:18,question:"If a CSV file has 4 columns, what is the valid index range to access row elements?",options:["0 to 4","0 to 3","1 to 4","-4 to 4"],correctAnswer:1,explanation:"For 4 columns, valid non-negative indices are 0, 1, 2, and 3.",hint:"0 to 3."},{id:19,question:"What happens if you loop through a csv.reader object a second time in the same block without re-opening or seeking?",options:["It reads from the start again","The loop terminates immediately because the file iterator is already exhausted at EOF","It raises EOFError","It loops backwards"],correctAnswer:1,explanation:"An iterator is consumed once; a second loop on an exhausted iterator yields no items unless the file is rewound with f.seek(0).",hint:"Iterator is already exhausted."},{id:20,question:"How do you rewind a file handle 'f' back to the beginning to re-read it with csv.reader?",options:["f.rewind()","f.seek(0)","f.reset()","reader.reset()"],correctAnswer:1,explanation:"f.seek(0) resets the file pointer to byte offset 0.",hint:"f.seek(0)."},{id:21,question:"Consider: header = next(reader). What does header contain?",options:["A list of column names from the first line of the file","A string of the first line","A dictionary of types","True or False"],correctAnswer:0,explanation:"header contains a list of column names parsed from the first line.",hint:"List of column names."},{id:22,question:"In CBSE exam coding questions, what is the standard function signature for displaying all records of a CSV file?",options:["def DisplayRecords():","def ShowCSV():","Both are standard names","def Reader():"],correctAnswer:2,explanation:"Functions like DisplayRecords() or ShowAll() are typical names used in CBSE board question papers.",hint:"Standard descriptive user function name."},{id:23,question:"What does the expression [row[1] for row in reader] evaluate to?",options:["A list of all values in column 1 (e.g. all student names)","A single student name","A list of booleans","None"],correctAnswer:0,explanation:"A list comprehension extracting index 1 from every row produces a list of all column 1 values.",hint:"List of all values in column 1."},{id:24,question:"Can csv.reader parse a file where some records have 3 fields and others have 5 fields?",options:["No, it strictly enforces equal column counts","Yes, csv.reader parses whatever fields are delimited on each line, resulting in varying list lengths","Only if padded with zeroes","Only if strict=True"],correctAnswer:1,explanation:"csv.reader does not require uniform column counts; each row list simply has the length of fields found on that line.",hint:"Yes, yields varying list lengths."},{id:25,question:"Why should you never use line.split(',') instead of csv.reader in Class 12 board examinations?",options:["Because line.split() is deprecated in Python 3","Because line.split(',') fails completely when fields contain commas inside quotes or escaped delimiters","Because line.split() is slower by 1000x","Because split only works on numbers"],correctAnswer:1,explanation:"Naive split(',') breaks quoted fields with commas into bogus extra columns, violating RFC 4180.",hint:"Fails on commas inside quotes."}],F=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: PERSISTENT DATA STORAGE - CSV FILE HANDLING\r
TOPIC 5: READING CSV FILES (csv.reader, ITERABLE TRAVERSAL)\r
\r
1. THE csv.reader() FUNCTION:\r
- Syntax: reader_obj = csv.reader(file_handle, delimiter=',', ...)\r
- The file_handle should be opened in read mode ('r') with newline=''.\r
- Returns an iterable reader object.\r
\r
2. TRAVERSING RECORDS:\r
- Using a for loop:\r
  with open('students.csv', 'r', newline='') as f:\r
      reader = csv.reader(f)\r
      for row in reader:\r
          print(row)\r
- Each 'row' is returned as a Python list of strings:\r
  e.g., ['101', 'Aarav Sharma', 'Science', '95.5']\r
\r
3. SKIPPING THE HEADER ROW:\r
- If the first line contains column names, use the built-in next() function:\r
  header = next(reader)  # Reads and discards or stores header\r
  for row in reader:     # Iterates through data rows only\r
      ...\r
\r
4. HANDLING BLANK LINES:\r
- If a CSV contains stray blank lines, reader returns an empty list [].\r
- Guard with: if not row: continue (prevents IndexError on row[0]).\r
\r
5. KEY POINTS FOR CBSE:\r
- All values in 'row' are strings (type str).\r
- Number of items in 'row' is given by len(row).`,O=`"""\r
CBSE Class 12 Computer Science - CSV File Handling\r
Topic 5: Reading CSV Files with csv.reader() and Traversing Rows\r
Author: Sukanta Hui, Coder & AccoTax\r
"""\r
\r
import csv\r
\r
def create_sample_csv(filename):\r
    with open(filename, "w", newline="", encoding="utf-8") as f:\r
        writer = csv.writer(f)\r
        writer.writerow(["EmpID", "EmpName", "Department", "Salary"])\r
        writer.writerow(["E101", "Debashis Roy", "IT", 65000])\r
        writer.writerow(["E102", "Priya Nair", "HR", 58000])\r
        writer.writerow(["E103", "Sameer Khan", "Finance", 72000])\r
        writer.writerow(["E104", "Ritu Sen", "IT", 69000])\r
\r
def read_and_traverse_csv(filename):\r
    print(f"--- READING '{filename}' WITH csv.reader() ---\\n")\r
    \r
    with open(filename, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        \r
        # 1. Skip and inspect header row\r
        header = next(reader)\r
        print(f"Header Columns: {header}")\r
        print("-" * 50)\r
        \r
        # 2. Iterate through data rows\r
        row_count = 0\r
        for row in reader:\r
            if not row:  # Safety guard against empty lines\r
                continue\r
            row_count += 1\r
            emp_id = row[0]\r
            name = row[1]\r
            dept = row[2]\r
            sal = float(row[3])  # Convert string to float\r
            print(f"Record {row_count}: ID={emp_id} | Name={name:<15} | Dept={dept:<8} | Salary=Rs.{sal:,.2f}")\r
            \r
        print("-" * 50)\r
        print(f"Total data records processed: {row_count}")\r
\r
if __name__ == "__main__":\r
    test_file = "company_employees.csv"\r
    create_sample_csv(test_file)\r
    read_and_traverse_csv(test_file)`;function M(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Core Input Mechanics"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:["Reading CSV Files: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"csv.reader()"})," Iterable & Row Traversal"]}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:["Step into the read pipeline. Master the iterable mechanics of ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"csv.reader()"}),", stream iteration, header extraction using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"next()"}),", and robust blank row guards."]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-cyan-500/10 rounded-xl text-cyan-400 w-fit",children:e.jsx(g,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Iterable Stream"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("code",{className:"text-cyan-300",children:"csv.reader(f)"})," does not load everything into RAM at once. It yields one parsed row list at a time as your loop requests it."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(b,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"next(reader) for Header"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-emerald-300",children:"header = next(reader)"})," consumes the first line, keeping it separate from the numerical and data rows."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400 w-fit",children:e.jsx(t,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"String Casting Rule"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Every value inside ",e.jsx("code",{className:"text-amber-300",children:"row[i]"})," is parsed as string (",e.jsx("code",{className:"text-amber-300",children:"str"}),"). Numeric comparisons require explicit casting!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(y,{className:"text-cyan-400",size:22}),"The Standard CBSE CSV Reading Pattern"]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"text-sky-400 font-semibold",children:"import csv"}),e.jsxs("p",{children:[e.jsx("span",{className:"text-purple-400",children:"def"})," ",e.jsx("span",{className:"text-amber-300",children:"DisplayEmployees"}),"():"]}),e.jsx("p",{className:"pl-4 text-slate-400",children:"# Open in read mode with newline=''"}),e.jsxs("p",{className:"pl-4",children:[e.jsx("span",{className:"text-purple-400",children:"with"})," open(",e.jsx("span",{className:"text-emerald-300",children:'"employees.csv"'}),", ",e.jsx("span",{className:"text-emerald-300",children:'"r"'}),", newline=",e.jsx("span",{className:"text-emerald-300",children:'""'}),") ",e.jsx("span",{className:"text-purple-400",children:"as"})," f:"]}),e.jsx("p",{className:"pl-8",children:"reader = csv.reader(f)"}),e.jsx("p",{className:"pl-8 text-slate-400",children:"# Skip header row"}),e.jsx("p",{className:"pl-8",children:"header = next(reader)"}),e.jsxs("p",{className:"pl-8",children:[e.jsx("span",{className:"text-purple-400",children:"for"})," row ",e.jsx("span",{className:"text-purple-400",children:"in"})," reader:"]}),e.jsxs("p",{className:"pl-12",children:[e.jsx("span",{className:"text-purple-400",children:"if not"})," row: ",e.jsx("span",{className:"text-purple-400",children:"continue"}),"  ",e.jsx("span",{className:"text-slate-500",children:"# Guard empty lines"})]}),e.jsxs("p",{className:"pl-12",children:["print(",e.jsx("span",{className:"text-emerald-300",children:'f"ID: '}),"{row[0]}",e.jsx("span",{className:"text-emerald-300",children:" | Name: "}),"{row[1]}",e.jsx("span",{className:"text-emerald-300",children:" | Salary: "}),"{row[2]}",e.jsx("span",{className:"text-emerald-300",children:'"'}),")"]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(l,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"csv_reader_traversal_lab.py"})]}),e.jsx(o,{code:O,fileName:"csv_reader_traversal_lab.py",title:"Complete CSV Traversal & Header Handling"})]}),e.jsxs("div",{className:"bg-amber-950/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx(t,{size:22}),"Common Pitfall: Printing the Reader Object Directly"]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20 text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-bold text-red-400",children:"Don't Do This in Board Exams:"}),e.jsx("p",{className:"text-slate-300 font-mono",children:"print(csv.reader(f))"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["This outputs: ",e.jsx("code",{className:"text-red-400",children:"<_csv.reader object at 0x00000...>"}),"! Beginners often think csv.reader() returns the file contents. You must iterate through it using a ",e.jsx("code",{className:"text-emerald-300",children:"for row in reader:"})," loop!"]})]})]}),e.jsx(n,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Whenever you write a reading function in CBSE examinations, always check whether the question states 'assuming the first line contains the header'. If so, calling next(reader) is mandatory before your loop. If you forget next(reader), your program will try to cast column headers like 'Marks' into float('Marks'), throwing an immediate ValueError!"}),e.jsx(s,{content:F,filename:"cbse_class12_csv_reading_methods.txt",title:"Download Topic 5 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-cyan-500/10 rounded-xl text-cyan-400",children:e.jsx(i,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(a,{questions:P})]})]})})}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),W=[{id:1,question:"In CBSE board exam questions asking to display students scoring > 90, what conversion must be applied to row[3] containing marks?",options:["str(row[3])","float(row[3]) or int(row[3])","bool(row[3])","No conversion needed"],correctAnswer:1,explanation:"Because all CSV elements are read as strings, you must convert row[3] to float or int before numeric comparison (> 90).",hint:"float(row[3]) or int(row[3])."},{id:2,question:"What error occurs if you compare row[3] > 90 directly without casting?",options:["ValueError","TypeError: '>' not supported between instances of 'str' and 'int'","IndexError","SyntaxError"],correctAnswer:1,explanation:"In Python 3, comparing a string and an integer directly with '>' raises TypeError.",hint:"TypeError (str and int comparison)."},{id:3,question:"How do you perform a case-insensitive search for stream 'Science' in row[2]?",options:["if row[2] == 'Science':","if row[2].lower() == 'science':","if row[2].casefold() == 'science':","Both B and C are correct"],correctAnswer:3,explanation:"Both lower() and casefold() convert strings to lowercase for case-insensitive comparison.",hint:"Both lower() and casefold()."},{id:4,question:"Consider: target = '105'. How should it be compared with row[0] storing roll numbers?",options:["if row[0] == target: (both strings)","if int(row[0]) == int(target):","Both A and B work","Neither works"],correctAnswer:2,explanation:"Both comparing as strings ('105' == '105') or comparing as integers (105 == 105) work reliably.",hint:"Both string and integer comparisons work."},{id:5,question:"What is the purpose of a boolean flag variable 'found = False' in a CSV search function?",options:["To encrypt records","To remember if a matching record was found so an appropriate message can be printed if not found","To count total records","To terminate Python"],correctAnswer:1,explanation:"The flag tracks whether any matching record was located; if found remains False after loop completion, a 'Not Found' message is displayed.",hint:"Tracks if matching record was found."},{id:6,question:"Consider: for row in reader: if row[1].startswith('A'): print(row[1]). What does this filter for?",options:["Students whose names start with the letter 'A'","Students with grade A","The first row only","Students with age > 18"],correctAnswer:0,explanation:"row[1].startswith('A') checks if the name string begins with capital letter 'A'.",hint:"Names starting with 'A'."},{id:7,question:"What does the relational database term 'Projection' correspond to in CSV processing?",options:["Extracting only specific columns (e.g. only Name and Marks) from records","Filtering rows by condition","Sorting records","Deleting files"],correctAnswer:0,explanation:"Projection in relational algebra means selecting specific columns / attributes from a dataset.",hint:"Selecting specific columns."},{id:8,question:"How do you project only columns 0 (RollNo) and 1 (Name) into a new list for each row?",options:["[row[0], row[1]]","row[0:2]","Both A and B","row[0, 1]"],correctAnswer:2,explanation:"Both explicit indexing [row[0], row[1]] and slice row[0:2] return the first two columns.",hint:"Both [row[0], row[1]] and row[0:2]."},{id:9,question:"If a CSV file has 10 columns, but the question asks to display only EmpName (col 1) and NetSalary (col 8), what should be written?",options:["print(row)","print(row[1], row[8])","print(row[2], row[9])","print(row['EmpName'])"],correctAnswer:1,explanation:"print(row[1], row[8]) prints only the required two columns using 0-based indexing.",hint:"print(row[1], row[8])."},{id:10,question:"Consider: with open('item.csv', 'r') as f: reader = csv.reader(f); for row in reader: if float(row[2]) > 500: count += 1. What does count represent?",options:["Total items in file","Count of items with price greater than 500","Maximum price","Average price"],correctAnswer:1,explanation:"count is incremented only when price in column 2 exceeds 500.",hint:"Count of items with price > 500."},{id:11,question:"Why should you call 'break' after finding a unique record (such as Admission No)?",options:["It prevents Python from crashing","It avoids unnecessary iterations over remaining rows once the unique record has been found","It closes the file","It is required by CSV syntax"],correctAnswer:1,explanation:"Since Admission No / Primary Key is unique, stopping traversal after finding it saves execution time.",hint:"Avoids unnecessary iterations."},{id:12,question:"What happens if you search for a non-existent roll number without a 'found' flag?",options:["Python raises an error","The loop finishes silently and the user sees no output or error message indicating whether the record was found","The file is deleted","The search loops infinitely"],correctAnswer:1,explanation:"Without a flag, nothing is printed when no match occurs, leaving the user with confusing blank output.",hint:"User sees no output indicating missing record."},{id:13,question:"How can you filter records where City is either 'Kolkata' or 'Delhi'?",options:["if row[4] == 'Kolkata' or row[4] == 'Delhi':","if row[4] in ['Kolkata', 'Delhi']:","Both A and B are correct","if row[4] == 'Kolkata' and 'Delhi':"],correctAnswer:2,explanation:"Both the boolean 'or' expression and the membership test 'in [...]' correctly filter for either city.",hint:"Both A and B."},{id:14,question:"Consider: if len(row[1]) > 10:. What does this filter for?",options:["Students with marks > 10","Students whose name has more than 10 characters","Students in row index 10","Students with 10 subjects"],correctAnswer:1,explanation:"len(row[1]) calculates the character length of the student's name string.",hint:"Name with more than 10 characters."},{id:15,question:"What does row[3].strip() do?",options:["Deletes column 3","Removes leading and trailing whitespaces from the string value in column 3","Converts to float","Capitalizes text"],correctAnswer:1,explanation:"strip() removes unwanted spaces or newline characters from the ends of the string.",hint:"Removes leading and trailing spaces."},{id:16,question:"How do you count how many students scored between 75 and 90 (inclusive)?",options:["if 75 <= float(row[3]) <= 90: count += 1","if float(row[3]) >= 75 and float(row[3]) <= 90: count += 1","Both A and B are valid in Python","Neither is valid"],correctAnswer:2,explanation:"Python supports chained comparisons (75 <= x <= 90) as well as compound 'and' expressions.",hint:"Both chained and compound 'and' are valid."},{id:17,question:"Consider: for row in reader: if 'DELHI' in row[4].upper(): print(row). What does this do?",options:["Matches only if city is exactly 'DELHI'","Matches if 'DELHI' appears anywhere in the city field (substring match)","Raises an error","Changes city to Delhi"],correctAnswer:1,explanation:"The 'in' operator checks for substring existence within row[4].upper().",hint:"Substring match."},{id:18,question:"Can multiple filter conditions be combined with 'and'?",options:["No, only one condition per line","Yes, e.g. if row[2] == 'Science' and float(row[3]) > 90:","Only with nested loops","Only in SQL"],correctAnswer:1,explanation:"Standard logical operators 'and', 'or', 'not' combine multiple criteria seamlessly.",hint:"Yes, using logical operators."},{id:19,question:"What is written if we copy only filtered rows into a new CSV file 'high_scorers.csv'?",options:["with open('high_scorers.csv', 'w', newline='') as fout: w = csv.writer(fout); w.writerow(header); for row in reader: if float(row[3]) >= 90: w.writerow(row)","fout.copy(reader)","shutil.copy()","None of these"],correctAnswer:0,explanation:"Iterating through the input file and conditionally writing matching rows to the output file filters and persists the dataset.",hint:"Open output file and write matching rows."},{id:20,question:"What exception should be handled if a CSV column contains non-numeric strings where numbers are expected?",options:["IndexError","ValueError","TypeError","ZeroDivisionError"],correctAnswer:1,explanation:"Calling float() on a non-numeric string (e.g. float('N/A')) raises ValueError.",hint:"ValueError."},{id:21,question:"How do you safely convert a column to float with error handling?",options:["try: val = float(row[3]) except ValueError: val = 0.0","val = safe_float(row[3])","val = float?(row[3])","val = row[3].to_float()"],correctAnswer:0,explanation:"Wrapping the cast in a try-except ValueError block gracefully handles invalid strings.",hint:"try-except ValueError."},{id:22,question:'What is the output of print(f"{row[1]:<20} {row[3]:>6}")?',options:["Left aligns name in 20 spaces and right aligns marks in 6 spaces","Prints in binary","Raises formatting error","Prints reversed"],correctAnswer:0,explanation:"Format specifiers :<20 and :>6 format tabular columnar output neatly.",hint:"Neatly formatted tabular alignment."},{id:23,question:"If searching for a student and multiple students have the same name, should 'break' be used?",options:["Yes, always","No, because 'break' would stop after the first match and miss other students with the same name","Yes, to avoid duplicate printing","It does not matter"],correctAnswer:1,explanation:"For non-unique fields (like Name), omit break to display all matching records.",hint:"Omit break to display all matches."},{id:24,question:"In a CBSE question: 'Write a function CountCategory(cat) to count items belonging to category cat', what should the function do?",options:["Delete the category","Open CSV, loop through records, increment counter when row[col] matches cat, and print or return counter","Create a new category","Sort by category"],correctAnswer:1,explanation:"Traverse records, check category matching, increment count, and display/return total.",hint:"Traverse and count matches."},{id:25,question:"How many marks are typically allotted in CBSE Class 12 board examinations for a CSV search/filter function?",options:["1 mark","2 to 3 marks","10 marks","15 marks"],correctAnswer:1,explanation:"CSV file handling questions with record searching or conditional extraction typically carry 2 or 3 marks.",hint:"2 to 3 marks."}],L=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: PERSISTENT DATA STORAGE - CSV FILE HANDLING\r
TOPIC 6: FILTERING & EXTRACTING SPECIFIC COLUMNS\r
\r
1. CONDITIONAL RECORD FILTERING:\r
- Iterating through records and checking a boolean condition on specific column indices:\r
  with open('students.csv', 'r', newline='') as f:\r
      reader = csv.reader(f)\r
      next(reader) # skip header\r
      for row in reader:\r
          if not row: continue\r
          if float(row[3]) >= 90.0:  # Check score\r
              print(row[0], row[1], row[3])\r
\r
2. SEARCHING BY PRIMARY KEY / IDENTIFIER:\r
- Searching for a specific student by Roll Number or Admission Number:\r
  target_roll = input("Enter Roll No to search: ")\r
  found = False\r
  for row in reader:\r
      if row[0] == target_roll:\r
          print("Record Found:", row)\r
          found = True\r
          break\r
  if not found:\r
      print("Record not found!")\r
\r
3. SUBSTRING AND CASE-INSENSITIVE SEARCH:\r
- Searching by name or stream:\r
  if "SCIENCE" in row[2].upper():\r
      ...\r
\r
4. EXTRACTING SPECIFIC COLUMNS (PROJECTION):\r
- Printing or saving only a subset of columns (e.g., Name and Marks only):\r
  selected_data = [[row[1], float(row[3])] for row in reader if row]`,B=`"""\r
CBSE Class 12 Computer Science - CSV File Handling\r
Topic 6: Filtering and Column Extraction from CSV Records\r
Author: Sukanta Hui, Coder & AccoTax\r
"""\r
\r
import csv\r
\r
def setup_sample_student_data():\r
    filename = "board_students.csv"\r
    data = [\r
        ["RollNo", "Name", "Stream", "Marks", "City"],\r
        ["101", "Aarav Sharma", "Science", "96.5", "Kolkata"],\r
        ["102", "Pooja Roy", "Commerce", "88.0", "Barrackpore"],\r
        ["103", "Tanmay Sen", "Science", "91.5", "Kolkata"],\r
        ["104", "Rohan Verma", "Humanities", "84.0", "Delhi"],\r
        ["105", "Diya Mukherjee", "Science", "97.0", "Kolkata"],\r
        ["106", "Aniket Das", "Commerce", "93.0", "Mumbai"]\r
    ]\r
    with open(filename, "w", newline="", encoding="utf-8") as f:\r
        csv.writer(f).writerows(data)\r
    return filename\r
\r
def filter_by_stream_and_marks(filename, target_stream, min_marks):\r
    print(f"--- FILTERING: Stream='{target_stream}' & Marks >= {min_marks} ---")\r
    with open(filename, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        header = next(reader)\r
        \r
        matches = 0\r
        for row in reader:\r
            if not row: continue\r
            stream = row[2]\r
            marks = float(row[3])\r
            \r
            if stream.lower() == target_stream.lower() and marks >= min_marks:\r
                matches += 1\r
                # Projecting only Name, Stream, and Marks\r
                print(f"[{matches}] Name: {row[1]:<16} | Stream: {stream:<10} | Marks: {marks}")\r
                \r
        if matches == 0:\r
            print("No matching records found.")\r
        else:\r
            print(f"Total matching records: {matches}")\r
\r
def search_by_rollno(filename, target_roll):\r
    print(f"\\n--- SEARCHING FOR ROLL NO: {target_roll} ---")\r
    with open(filename, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        header = next(reader)\r
        \r
        found = False\r
        for row in reader:\r
            if not row: continue\r
            if row[0] == str(target_roll):\r
                print(f"SUCCESS: Found Record -> Name: {row[1]}, Stream: {row[2]}, Marks: {row[3]}, City: {row[4]}")\r
                found = True\r
                break\r
                \r
        if not found:\r
            print(f"Search Failure: Roll No '{target_roll}' does not exist.")\r
\r
if __name__ == "__main__":\r
    db_file = setup_sample_student_data()\r
    filter_by_stream_and_marks(db_file, "Science", 95.0)\r
    search_by_rollno(db_file, "105")\r
    search_by_rollno(db_file, "999")`;function H(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Search & Projection"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Filtering & Extracting Specific Columns from CSV Records"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master the heart of board examination CSV questions: searching records by primary key, filtering rows by numeric thresholds, performing case-insensitive string lookups, and projecting specific columns."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-blue-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-blue-500/10 rounded-xl text-blue-400 w-fit",children:e.jsx(h,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Primary Key Search"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Matching unique roll numbers or admission codes. Utilize a boolean ",e.jsx("code",{className:"text-blue-300",children:"found = False"})," flag and ",e.jsx("code",{className:"text-blue-300",children:"break"})," once matched."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(v,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Threshold Filtering"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Checking ",e.jsx("code",{className:"text-emerald-300",children:"float(row[3]) >= 90.0"}),". Type casting is mandatory because CSV parses all values as strings."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-purple-500/10 rounded-xl text-purple-400 w-fit",children:e.jsx(N,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Column Projection"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Selecting only required fields like ",e.jsx("code",{className:"text-purple-300",children:"print(row[1], row[3])"})," instead of cluttering output with all columns."]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(l,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"csv_filtering_extraction_lab.py"})]}),e.jsx(o,{code:B,fileName:"csv_filtering_extraction_lab.py",title:"Filtering, Searching & Column Projection Mechanics"})]}),e.jsxs("div",{className:"bg-amber-950/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx(t,{size:22}),"Board Examination Traps in Filtering"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20",children:[e.jsx("p",{className:"font-bold text-amber-400 mb-1",children:"Trap 1: String comparison of numbers"}),e.jsxs("p",{className:"text-slate-400",children:["In string comparison: ",e.jsx("code",{className:"text-red-400",children:"'9' > '80'"})," evaluates to ",e.jsx("strong",{className:"text-red-400",children:"True"})," because characters are compared lexicographically! Always convert: ",e.jsx("code",{className:"text-emerald-300",children:"float(row[3]) > 80"}),"!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20",children:[e.jsx("p",{className:"font-bold text-amber-400 mb-1",children:"Trap 2: Forgetting the 'Not Found' flag"}),e.jsxs("p",{className:"text-slate-400",children:["If the search key does not exist and you haven't implemented a ",e.jsx("code",{className:"text-amber-300",children:"found = False"})," tracker, nothing prints. CBSE examiners deduct 1 mark for missing failure feedback."]})]})]})]}),e.jsx(n,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"In 3-mark board questions like 'Write a function SearchRecord(stream) to display details of students enrolled in that stream', make sure you handle case variations by using stream.upper() == row[2].upper(). Also, maintain a match counter: if matches == 0, print 'No records found'. These small details guarantee 100% marks!"}),e.jsx(s,{content:L,filename:"cbse_class12_csv_filtering_rules.txt",title:"Download Topic 6 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-blue-500/10 rounded-xl text-blue-400",children:e.jsx(i,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(a,{questions:W})]})]})})}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})),U=[{id:1,question:"What initial value is best used for calculating maximum marks across records?",options:["float('inf')","-1 or 0 (or float('-inf'))","1000","None"],correctAnswer:1,explanation:"Initializing max to a very small number like -1, 0, or float('-inf') ensures any valid positive score will replace it on first comparison.",hint:"-1 or 0 (or float('-inf'))."},{id:2,question:"What initial value is best used for calculating minimum price across records?",options:["0","float('inf') or a sufficiently large number","-1","None"],correctAnswer:1,explanation:"Initializing min to float('inf') or a high upper bound ensures the first real record replaces it immediately.",hint:"float('inf') or large number."},{id:3,question:"How do you calculate the class average marks from a CSV file?",options:["sum(row[3]) / len(f)","total_marks / count_of_records","max_marks - min_marks","reader.average()"],correctAnswer:1,explanation:"Average is the sum of marks divided by the total count of valid records.",hint:"total_marks / count_of_records."},{id:4,question:"What runtime error must be guarded against when calculating average marks from an empty file?",options:["IndexError","ZeroDivisionError","ValueError","TypeError"],correctAnswer:1,explanation:"If count is 0, dividing total / count raises ZeroDivisionError. Always guard with 'if count > 0:'.",hint:"ZeroDivisionError."},{id:5,question:"Consider: total = 0; for row in reader: total += row[3]. What happens?",options:["Calculates numeric sum","Raises TypeError: unsupported operand type(s) for +=: 'int' and 'str'","Concatenates strings into total","Creates CSV"],correctAnswer:1,explanation:"row[3] is a string. Adding a string to an integer total raises TypeError. You must use total += float(row[3]).",hint:"TypeError (cannot add str to int)."},{id:6,question:"How can you track the student who scored the highest marks while calculating maximum?",options:["if marks > max_marks: max_marks = marks; topper_name = row[1]","topper_name = max(row[1])","topper_name = reader.topper()","topper_name = row[1][0]"],correctAnswer:0,explanation:"Whenever a new maximum score is found, update both max_marks and the associated topper_name variable.",hint:"Update name whenever max_marks is updated."},{id:7,question:"How do you calculate the total salary of employees working specifically in the 'IT' department?",options:["if row[2] == 'IT': total_sal += float(row[3])","total_sal = sum(row[3])","total_sal += float(row['IT'])","if 'IT' in f: total_sal += 1"],correctAnswer:0,explanation:"Check the department condition before accumulating the salary value into total_sal.",hint:"Conditional accumulation."},{id:8,question:"Consider: scores = [float(row[3]) for row in reader if row]. What built-in Python function gives the highest score directly from this list?",options:["highest(scores)","max(scores)","scores.maximum()","top(scores)"],correctAnswer:1,explanation:"The built-in max(list) function returns the largest number in a list.",hint:"max(scores)."},{id:9,question:"What does sum(scores) / len(scores) compute for a non-empty list of scores?",options:["Median","Arithmetic Mean (Average)","Standard deviation","Total count"],correctAnswer:1,explanation:"Sum of elements divided by length computes the arithmetic mean.",hint:"Arithmetic Mean (Average)."},{id:10,question:"What does round(avg_marks, 2) do?",options:["Truncates to 2 decimal places","Rounds the floating-point number to 2 decimal places","Multiplies by 2","Converts to integer"],correctAnswer:1,explanation:"round(number, digits) rounds to the specified decimal precision.",hint:"Rounds to 2 decimal places."},{id:11,question:"Consider: count = 0; for row in reader: if row and float(row[3]) < 33: count += 1. What does count measure?",options:["Number of passing students","Number of students scoring below passing marks (< 33)","Total students","Highest scorer"],correctAnswer:1,explanation:"It counts students with marks strictly below 33 (failing threshold).",hint:"Number of students scoring below 33."},{id:12,question:"Can multiple aggregations (sum, count, min, max) be computed in a single pass through the CSV file?",options:["No, separate passes are required for each","Yes, all accumulators can be updated within the same loop iteration","Only if sorted","Only with pandas"],correctAnswer:1,explanation:"Computing all statistics in a single loop traversal (O(n) time complexity) is the most efficient approach.",hint:"Single O(n) pass computes all."},{id:13,question:"What happens if next(reader) is omitted when summing marks in a file with a header?",options:["Python skips the header automatically","float('Marks') is attempted on the header, raising ValueError: could not convert string to float: 'Marks'","Header is treated as 0","Header is deleted"],correctAnswer:1,explanation:"Omitting next(reader) causes the header row's text 'Marks' to be passed to float(), causing ValueError.",hint:"ValueError: could not convert string to float."},{id:14,question:"How do you compute the percentage of students in 'Science' stream relative to the whole school?",options:["(science_count / total_students) * 100","science_count / 100","total_students / science_count","science_count * 100"],correctAnswer:0,explanation:"Standard percentage formula: (subset_count / total_count) * 100.",hint:"(science_count / total_students) * 100."},{id:15,question:"Consider: min_val = float('inf'). What does float('inf') represent in Python?",options:["Zero","Positive infinity","Negative infinity","Not a number"],correctAnswer:1,explanation:"float('inf') represents positive infinity, larger than any finite number.",hint:"Positive infinity."},{id:16,question:'In Python formatting, what does f"{total:,.2f}" produce for 1250000.5?',options:["'1250000.50'","'1,250,000.50'","'1.250.000,50'","'12,50,000.50'"],correctAnswer:1,explanation:"The :,.2f format adds comma thousand separators and rounds to 2 decimal places: '1,250,000.50'.",hint:"'1,250,000.50'."},{id:17,question:"What is an accumulator variable in computer programming?",options:["A variable used to store the running total of values during iteration","A hardware CPU register only","A function argument","An encryption key"],correctAnswer:0,explanation:"An accumulator maintains and updates a cumulative sum during loop execution.",hint:"Stores running total."},{id:18,question:"What is the result of sum([]) on an empty list in Python?",options:["None","0","ValueError","IndexError"],correctAnswer:1,explanation:"sum([]) on an empty sequence returns 0 by default.",hint:"0."},{id:19,question:"What does max([]) on an empty list raise?",options:["Returns 0","Returns None","ValueError: max() arg is an empty sequence","ZeroDivisionError"],correctAnswer:2,explanation:"Calling max() on an empty sequence raises ValueError unless default value is provided.",hint:"ValueError: max() arg is an empty sequence."},{id:20,question:"How can you safely call max() on a list that might be empty?",options:["max(scores, default=0)","max(scores, safe=True)","scores.max_safe()","max_or_zero(scores)"],correctAnswer:0,explanation:"The default parameter, e.g. max(scores, default=0), prevents ValueError on empty sequences.",hint:"max(scores, default=0)."},{id:21,question:"In CBSE board questions: 'Write a function CalcTotalFees()', what is the expected return or display?",options:["Display or return the total sum of fees column for all students","Delete unpaid fees","Print all student names","Sort fees"],correctAnswer:0,explanation:"Compute the sum of the fees column across all records and print or return the total.",hint:"Sum of fees column."},{id:22,question:"Consider: totals = {}; for row in reader: totals[row[2]] = totals.get(row[2], 0) + float(row[3]). What does this compute?",options:["Total marks grouped by stream (category)","Total students in school","Maximum marks","Overall average"],correctAnswer:0,explanation:"Using a dictionary accumulator groups and sums marks by category/stream.",hint:"Total marks grouped by stream."},{id:23,question:"Why is initializing total = 0 inside the loop an error when calculating overall sum?",options:["It resets the sum to 0 on every iteration, leaving only the last row's value","It causes syntax error","It converts integers to floats","It skips the first row"],correctAnswer:0,explanation:"Placing total = 0 inside the loop re-initializes it on every iteration, losing prior additions.",hint:"Resets to 0 on every iteration."},{id:24,question:"Which data structure is ideal for finding the top 3 highest scores from a CSV file?",options:["Sorted list or heapq","Boolean flag","Stack with LIFO","File pointer"],correctAnswer:0,explanation:"Collecting scores in a list and sorting or using heapq.nlargest retrieves top N elements easily.",hint:"Sorted list or heapq."},{id:25,question:"What is the time complexity of calculating sum, average, min, and max across N CSV rows?",options:["O(1)","O(N)","O(N^2)","O(log N)"],correctAnswer:1,explanation:"Traversing N rows once performs each comparison and addition in constant time, achieving optimal O(N) linear time complexity.",hint:"O(N) linear time."}],z=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: PERSISTENT DATA STORAGE - CSV FILE HANDLING\r
TOPIC 7: MATHEMATICAL AGGREGATIONS ON CSV DATA\r
\r
1. WHAT ARE AGGREGATIONS?\r
- Mathematical summarization across multiple rows of a column:\r
  * Sum / Total (total_marks += float(row[3]))\r
  * Count of records (count += 1)\r
  * Average / Mean (average = total / count)\r
  * Maximum / Highest (if val > max_val: max_val = val)\r
  * Minimum / Lowest (if val < min_val: min_val = val)\r
\r
2. CORE IMPLEMENTATION PATTERN:\r
  total = 0.0\r
  count = 0\r
  max_marks = -1.0\r
  topper_name = ""\r
\r
  with open('students.csv', 'r', newline='') as f:\r
      reader = csv.reader(f)\r
      header = next(reader) # skip header\r
      for row in reader:\r
          if not row: continue\r
          marks = float(row[3])\r
          total += marks\r
          count += 1\r
          if marks > max_marks:\r
              max_marks = marks\r
              topper_name = row[1]\r
\r
  avg_marks = total / count if count > 0 else 0\r
\r
3. DIVISION BY ZERO PROTECTION:\r
- Always check 'if count > 0:' before dividing by count to compute average, protecting against empty datasets.`,G=`"""\r
CBSE Class 12 Computer Science - CSV File Handling\r
Topic 7: Mathematical Aggregations (Sum, Avg, Max, Min) on CSV Data\r
Author: Sukanta Hui, Coder & AccoTax\r
"""\r
\r
import csv\r
\r
def generate_sales_data(filename):\r
    data = [\r
        ["InvoiceNo", "Salesperson", "Region", "SaleAmount"],\r
        ["INV1001", "Aarav Sharma", "East", 45000.0],\r
        ["INV1002", "Diya Sen", "East", 62000.0],\r
        ["INV1003", "Rohan Roy", "North", 38000.0],\r
        ["INV1004", "Pooja Verma", "South", 71000.0],\r
        ["INV1005", "Tanmay Sen", "East", 89000.0],\r
        ["INV1006", "Kavita Nair", "West", 54000.0]\r
    ]\r
    with open(filename, "w", newline="", encoding="utf-8") as f:\r
        csv.writer(f).writerows(data)\r
\r
def perform_aggregations(filename):\r
    print(f"--- PERFORMING AGGREGATIONS ON '{filename}' ---\\n")\r
    \r
    total_sales = 0.0\r
    count = 0\r
    highest_sale = -float("inf")\r
    lowest_sale = float("inf")\r
    top_salesperson = ""\r
    min_salesperson = ""\r
    \r
    with open(filename, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        header = next(reader)\r
        \r
        for row in reader:\r
            if not row: continue\r
            amount = float(row[3])\r
            person = row[1]\r
            \r
            total_sales += amount\r
            count += 1\r
            \r
            if amount > highest_sale:\r
                highest_sale = amount\r
                top_salesperson = person\r
                \r
            if amount < lowest_sale:\r
                lowest_sale = amount\r
                min_salesperson = person\r
                \r
    if count > 0:\r
        avg_sale = total_sales / count\r
        print(f"Total Transactions  : {count}")\r
        print(f"Total Sales Revenue : Rs. {total_sales:,.2f}")\r
        print(f"Average Sale Value  : Rs. {avg_sale:,.2f}")\r
        print(f"Highest Sale        : Rs. {highest_sale:,.2f} (by {top_salesperson})")\r
        print(f"Lowest Sale         : Rs. {lowest_sale:,.2f} (by {min_salesperson})")\r
    else:\r
        print("No transactions found.")\r
\r
if __name__ == "__main__":\r
    sales_file = "company_sales.csv"\r
    generate_sales_data(sales_file)\r
    perform_aggregations(sales_file)`;function Q(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full",children:"Mathematical Analysis"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Mathematical Aggregations on CSV Data (Sum, Average, Min, Max Calculations)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Transform raw tabular rows into actionable statistical insights. Learn to calculate column totals, class averages, identify top and lowest performers, and protect against zero-division errors in Python."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(S,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Sum / Total"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Accumulates numeric values: ",e.jsx("code",{className:"text-emerald-300",children:"total += float(row[3])"}),". Initialize outside loop."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-sky-500/10 rounded-xl text-sky-400 w-fit",children:e.jsx(C,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Mean / Average"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("code",{className:"text-sky-300",children:"total / count"}),". Always guard with ",e.jsx("code",{className:"text-sky-300",children:"if count > 0:"})," to prevent crash on empty file."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400 w-fit",children:e.jsx(j,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Maximum / Top Scorer"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Track both score and name: ",e.jsx("code",{className:"text-amber-300",children:"if val > max_val: max_val = val; topper = row[1]"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-purple-500/30 rounded-2xl p-5 space-y-2",children:[e.jsx("div",{className:"p-2 bg-purple-500/10 rounded-xl text-purple-400 w-fit",children:e.jsx(A,{size:20})}),e.jsx("h3",{className:"text-sm font-bold text-white",children:"Minimum / Lowest"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Initialize with ",e.jsx("code",{className:"text-purple-300",children:"float('inf')"})," so any real value replaces it on first encounter."]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(l,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"csv_math_aggregations_lab.py"})]}),e.jsx(o,{code:G,fileName:"csv_math_aggregations_lab.py",title:"Single-Pass Statistical Aggregations on CSV Dataset"})]}),e.jsxs("div",{className:"bg-amber-950/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx(t,{size:22}),"Critical Trap: ZeroDivisionError & Header Omission"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20",children:[e.jsx("p",{className:"font-bold text-amber-400 mb-1",children:"Trap 1: Omission of next(reader)"}),e.jsxs("p",{className:"text-slate-400",children:["Attempting to cast ",e.jsx("code",{className:"text-red-400",children:'float("Salary")'})," or ",e.jsx("code",{className:"text-red-400",children:'float("Marks")'})," in the header row will crash your program with ",e.jsx("code",{className:"text-red-400 font-bold",children:"ValueError"})," immediately! Always skip the header with ",e.jsx("code",{className:"text-emerald-300",children:"next(reader)"})," before starting arithmetic."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20",children:[e.jsx("p",{className:"font-bold text-amber-400 mb-1",children:"Trap 2: Division by Zero"}),e.jsxs("p",{className:"text-slate-400",children:["If the file has only a header and no data rows, ",e.jsx("code",{className:"text-amber-300",children:"count"})," will be 0. Direct calculation ",e.jsx("code",{className:"text-red-400",children:"avg = total / count"})," crashes with ",e.jsx("code",{className:"text-red-400 font-bold",children:"ZeroDivisionError"}),". Guard with ",e.jsx("code",{className:"text-emerald-300",children:"if count > 0:"}),"!"]})]})]})]}),e.jsx(n,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"In practical examination questions where you are asked to compute average marks or total sales, perform all aggregations in one single loop traversal. It demonstrates algorithmic maturity to the external examiner and ensures optimal O(N) performance!"}),e.jsx(s,{content:z,filename:"cbse_class12_csv_aggregations.txt",title:"Download Topic 7 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400",children:e.jsx(i,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(a,{questions:U})]})]})})}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),Y=[{id:1,question:"Why cannot a record in the middle of a CSV file be directly updated in-place like a fixed-length record?",options:["CSV files are locked by the OS","CSV records have variable string lengths; replacing a line with longer or shorter text would corrupt subsequent line offsets","CSV does not allow write mode","Python forbids in-place modifications on files"],correctAnswer:1,explanation:"Because CSV rows have varying character lengths, writing in-place overwrites or misaligns subsequent records.",hint:"Variable record lengths make in-place updates impractical."},{id:2,question:"What is the standard memory-based approach to updating a CSV record in Python?",options:["Use SQL UPDATE query","Read all rows into a list, modify the target row in memory, and rewrite the whole file using 'w' mode with writerows()","Use f.seek() to update bytes","Use pickle.load()"],correctAnswer:1,explanation:"Loading records into a list, updating the matched row, and rewriting with 'w' mode is clean, reliable, and standard in CBSE projects.",hint:"Load to list, modify, rewrite with writerows()."},{id:3,question:"What module from Python standard library is used along with os.remove() and os.rename() when doing file-based updates?",options:["sys","os","csv","shutil"],correctAnswer:1,explanation:"The 'os' module provides os.remove() to delete files and os.rename() to rename files.",hint:"os."},{id:4,question:"When deleting a record using a temporary file 'temp.csv', which records are written to 'temp.csv'?",options:["Only the record being deleted","All records EXCEPT the target record being deleted","All records unchanged","An empty header"],correctAnswer:1,explanation:"Writing all records except the target to temp.csv effectively deletes the target record.",hint:"All records EXCEPT the target."},{id:5,question:"What function call checks whether 'data.csv' exists on disk before attempting to open it?",options:["os.path.exists('data.csv')","csv.exists('data.csv')","sys.file_exists('data.csv')","f.is_open()"],correctAnswer:0,explanation:"os.path.exists(path) returns True if the specified file or directory exists.",hint:"os.path.exists()."},{id:6,question:"In the function add_record(), which file mode should be used to avoid erasing existing data?",options:["'w'","'r'","'a'","'r+'"],correctAnswer:2,explanation:"'a' (append) mode adds new rows to the end of the file preserving existing records.",hint:"'a' (append mode)."},{id:7,question:"What happens if os.rename('temp.csv', 'records.csv') is called on Windows when 'records.csv' is still open in another handle?",options:["Windows silently replaces it","PermissionError: [WinError 32] The process cannot access the file because it is being used by another process","File is erased","Python hangs"],correctAnswer:1,explanation:"Windows locks open files, preventing renames or deletes until handles are closed.",hint:"PermissionError."},{id:8,question:"Why is with open(...) preferred over manually calling f.close() in menu-driven systems?",options:["It runs faster","It guarantees the file handle is properly closed even if exceptions or user cancellations occur","It encrypts the CSV","It prints a menu"],correctAnswer:1,explanation:"Context managers guarantee automatic file cleanup upon exiting the block.",hint:"Guarantees file handle cleanup."},{id:9,question:"In a menu-driven program, what construct provides continuous interactive execution until the user selects 'Exit'?",options:["for i in range(100):","while True:","if choice == 6:","try ... except:"],correctAnswer:1,explanation:"An infinite 'while True:' loop keeps the menu active until explicitly broken by a break statement.",hint:"while True: loop."},{id:10,question:"Consider: if row[0] == target_roll: row[3] = str(new_marks). Why convert new_marks to str?",options:["It is not strictly required by writerow, but maintains consistent string representation in list","Because integers crash Python","Because CSV cannot store floats","To prevent rounding errors"],correctAnswer:0,explanation:"csv.writer converts numbers automatically, but converting to str keeps row items consistently typed.",hint:"Maintains consistent string representation."},{id:11,question:"How do you preserve the header row when rewriting a modified CSV file?",options:["writer.writerow(header) before writing records, or include header as records[0]","The header is automatically restored by Python","Headers cannot be rewritten","Open in append mode"],correctAnswer:0,explanation:"You must include the header as the first item in writerows() or call writerow(header) explicitly.",hint:"Include header as first record written."},{id:12,question:"What is the role of strip() in target = input('Enter Roll: ').strip()?",options:["Removes accidental leading and trailing spaces from user input","Converts string to uppercase","Encrypts input","Deletes target"],correctAnswer:0,explanation:"strip() cleans accidental whitespaces that would prevent exact string matches.",hint:"Removes leading/trailing whitespace."},{id:13,question:"Consider: while True: ... if choice == '6': break. What does 'break' do?",options:["Restarts computer","Terminates the while loop and exits the menu","Deletes the CSV","Raises exception"],correctAnswer:1,explanation:"'break' exits the enclosing while loop immediately.",hint:"Exits the while loop."},{id:14,question:"What happens if a user inputs a non-numeric string when int(input()) is called in the menu?",options:["Menu defaults to 0","ValueError is raised","Menu exits cleanly","Input is repeated"],correctAnswer:1,explanation:"int() on a non-numeric string throws ValueError.",hint:"ValueError."},{id:15,question:"How can input choice validation be made bulletproof without crashing on letters?",options:["choice = input('Enter choice (1-6): ').strip() and compare strings ('1', '2', ...)","Wrap int(input()) in try-except ValueError","Both A and B are robust techniques","Neither technique works"],correctAnswer:2,explanation:"Comparing input as strings or using try-except ValueError prevents invalid input crashes.",hint:"Both string checking and try-except."},{id:16,question:"In CBSE Class 12 board practicals, how many marks is a full menu-driven file handling program typically worth?",options:["2 marks","4 to 8 marks (in lab project / practical exam)","20 marks","30 marks"],correctAnswer:1,explanation:"A full menu-driven CRUD script forms a core component of the practical exam and student project (4 to 8 marks).",hint:"4 to 8 marks."},{id:17,question:"When writing records to a CSV file from user input, what datatype does input() return?",options:["str","int","float","list"],correctAnswer:0,explanation:"The built-in input() function always returns a string (str).",hint:"str."},{id:18,question:"What exception occurs if next(reader) is called on an empty file?",options:["StopIteration","IndexError","EOFError","FileNotFoundError"],correctAnswer:0,explanation:"Iterators raise StopIteration when exhausted.",hint:"StopIteration."},{id:19,question:"How can StopIteration on empty files be safely caught?",options:["try: header = next(reader) except StopIteration: return","if reader.has_next():","if len(reader) > 0:","header = next?(reader)"],correctAnswer:0,explanation:"Wrapping next(reader) in try-except StopIteration safely handles empty files.",hint:"try-except StopIteration."},{id:20,question:"Why should you never write a header row when opening in 'a' (append) mode?",options:["It raises a syntax error","It creates duplicate header rows in the middle of your dataset every time a record is added","The file becomes read-only","Excel deletes the file"],correctAnswer:1,explanation:"Writing headers in append mode inserts column titles repeatedly between data rows, corrupting tabular consistency.",hint:"Creates duplicate headers between data rows."},{id:21,question:"What does the function os.remove(filename) do?",options:["Clears the file contents but keeps file on disk","Permanently deletes the file from disk","Renames the file","Moves file to trash"],correctAnswer:1,explanation:"os.remove() removes/deletes the file path from the file system.",hint:"Permanently deletes file from disk."},{id:22,question:"Consider: os.rename('temp.csv', 'students.csv'). What happens to the old 'students.csv'?",options:["It must be deleted or os.replace() used, otherwise Windows raises FileExistsError","It is automatically backed up","It merges with temp","It is zipped"],correctAnswer:0,explanation:"On Windows, os.rename() will fail if the destination already exists (use os.remove() first or os.replace()).",hint:"Must be removed first or use os.replace()."},{id:23,question:"Which function in Python standard library replaces destination file atomically across platforms?",options:["os.replace(src, dst)","os.overwrite(src, dst)","csv.replace(src, dst)","shutil.swap()"],correctAnswer:0,explanation:"os.replace(src, dst) atomically renames src to dst, silently replacing dst if it exists.",hint:"os.replace()."},{id:24,question:"In a product inventory system, how do you reduce the quantity in stock when an order is placed?",options:["row[3] = str(int(row[3]) - order_qty)","row[3] -= order_qty directly","update(row[3])","delete(row[3])"],correctAnswer:0,explanation:"Convert the string stock count to int, subtract order quantity, and convert back to string.",hint:"Convert to int, subtract, convert to str."},{id:25,question:"What is the primary design benefit of structuring a CSV system into modular functions (Add, Display, Search, Update)?",options:["Increases execution speed by 10x","Improves readability, testability, maintenance, and directly matches CBSE marking rubrics","Decreases file size on disk","Allows Python to run without an interpreter"],correctAnswer:1,explanation:"Modular functional programming is clean, easy to debug, and directly aligns with CBSE question requirements.",hint:"Readability, maintenance & CBSE rubrics."}],K=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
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
      elif ch == 6: break`,Z=`"""\r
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
    menu()`;function $(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Capstone Project Architecture"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Menu-Driven Student Marks / Product Inventory CSV Management System"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Synthesize all CSV concepts into a robust, industry-grade menu-driven application. Implement modular Create, Read, Search, Update, and Delete (CRUD) operations adhering strictly to CBSE Class 12 examination rubrics."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400 w-fit",children:e.jsx(E,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"1. Add Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Open in 'a' mode, take input, call writer.writerow()."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-sky-500/10 rounded-xl text-sky-400 w-fit",children:e.jsx(_,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"2. Display All"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Open in 'r' mode, skip header, tabular columnar alignment."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-blue-500/10 rounded-xl text-blue-400 w-fit",children:e.jsx(h,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"3. Search Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Match primary key, found boolean flag, early loop break."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-amber-500/10 rounded-xl text-amber-400 w-fit",children:e.jsx(k,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"4. Update Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Read into memory list, modify row, rewrite with writerows()."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2",children:[e.jsx("div",{className:"p-2 bg-rose-500/10 rounded-xl text-rose-400 w-fit",children:e.jsx(T,{size:18})}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"5. Delete Record"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter out matching row, rewrite file with remaining records."})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(l,{className:"text-amber-400",size:20}),"Practical Lab Demonstration"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"csv_crud_system_lab.py"})]}),e.jsx(o,{code:Z,fileName:"csv_crud_system_lab.py",title:"Complete Menu-Driven CRUD CSV Management System"})]}),e.jsxs("div",{className:"bg-amber-950/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-amber-300 flex items-center gap-2",children:[e.jsx(t,{size:22}),"Critical Update / Delete Pitfall"]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 rounded-xl border border-amber-500/20 text-xs sm:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-bold text-red-400",children:"Why in-place updates fail on CSV:"}),e.jsxs("p",{className:"text-slate-400 leading-relaxed",children:["Unlike fixed-length binary records, CSV records are variable-length text strings. If you try to update ",e.jsx("code",{className:"text-slate-200",children:'"101,Roy,90"'})," with ",e.jsx("code",{className:"text-slate-200",children:'"101,Bhattacharya,98.5"'}),", the new string is longer and overwrites the start of the next row!"]}),e.jsxs("p",{className:"text-emerald-400 font-semibold pt-1",children:["Golden Pattern: Always load records into a list, update the matched item, and rewrite the file completely using ",e.jsx("code",{className:"text-emerald-300",children:"writerows()"}),"!"]})]})]}),e.jsx(n,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"For your Class 12 board practical project, organizing your script into clear functions (Add, ShowAll, Search, Modify, Remove) with a while True menu guarantees maximum presentation marks. External examiners love seeing defensive programming—handling empty files and displaying friendly error messages!"}),e.jsx(s,{content:K,filename:"cbse_class12_csv_menu_driven_system.txt",title:"Download Topic 8 Concise Revision Notes"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-rose-500/10 rounded-xl text-rose-400",children:e.jsx(i,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(a,{questions:Y})]})]})})}const le=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),X=[{id:1,question:"Which Python module is imported for working with CSV files?",options:["pandas","csv","sys","os"],correctAnswer:1,explanation:"The built-in 'csv' module provides all standard CSV functionality.",hint:"csv."},{id:2,question:"What parameter must always be specified when opening a file for writing with csv.writer on Windows?",options:["newline=''","mode='binary'","encoding='ascii'","flush=True"],correctAnswer:0,explanation:"newline='' prevents Windows from translating \\n to \\r\\n which causes unwanted blank lines.",hint:"newline=''."},{id:3,question:"What method of csv.writer writes a single row from a 1D list?",options:["writer.writerow()","writer.writerows()","writer.writeline()","writer.write()"],correctAnswer:0,explanation:"writer.writerow() takes a sequence and writes one delimited row.",hint:"writer.writerow()."},{id:4,question:"What method of csv.writer writes a list of lists (multiple rows) at once?",options:["writer.write_all()","writer.writerows()","writer.writelines()","writer.dump()"],correctAnswer:1,explanation:"writer.writerows() writes a 2D matrix/sequence of sequences.",hint:"writer.writerows()."},{id:5,question:"What is the return type of csv.reader(f)?",options:["A list of lines","An iterable _csv.reader object","A dictionary","A single string"],correctAnswer:1,explanation:"csv.reader returns an iterable reader stream object.",hint:"An iterable reader object."},{id:6,question:"When looping 'for row in reader:', what is the datatype of each 'row'?",options:["str","list","dict","tuple"],correctAnswer:1,explanation:"Each row is returned as a list of strings.",hint:"list."},{id:7,question:"What is the default delimiter in Python's csv module?",options:["Tab ('\\t')","Semicolon (';')","Comma (',')","Pipe ('|')"],correctAnswer:2,explanation:"The default delimiter is a comma (',').",hint:"Comma (',')."},{id:8,question:"How do you specify a tab delimiter for reading a TSV file?",options:["csv.reader(f, delimiter='\\t')","csv.reader(f, sep='tab')","csv.reader(f, tab=True)","csv.reader(f, split='\\t')"],correctAnswer:0,explanation:"csv.reader(f, delimiter='\\t') sets the tab character as the delimiter.",hint:"delimiter='\\t'."},{id:9,question:"Which function skips the header row of a CSV file before iterating through records?",options:["next(reader)","reader.skip()","reader.pop()","reader.next_line()"],correctAnswer:0,explanation:"next(reader) consumes and returns the first row, advancing the reader.",hint:"next(reader)."},{id:10,question:"Why must numeric CSV fields be explicitly cast with float() or int()?",options:["Because CSV parser yields all fields as string (str) datatypes","To compress data","Because numbers are encrypted","To avoid EOFError"],correctAnswer:0,explanation:"Text files contain only characters; everything parsed is of type str.",hint:"All fields are parsed as strings."},{id:11,question:"What error occurs if you call float('Salary') on the header row?",options:["IndexError","ValueError: could not convert string to float","TypeError","ZeroDivisionError"],correctAnswer:1,explanation:"Attempting to cast non-numeric header text raises ValueError.",hint:"ValueError."},{id:12,question:"What line terminator does the default 'excel' dialect produce?",options:["'\\n'","'\\r\\n'","'\\r'","None"],correctAnswer:1,explanation:"'\\r\\n' is the default line terminator in Python's excel dialect.",hint:"'\\r\\n'."},{id:13,question:"What does the quoting constant csv.QUOTE_ALL do?",options:["Quotes all fields regardless of their content or datatype","Quotes only commas","Quotes only numbers","Never quotes"],correctAnswer:0,explanation:"csv.QUOTE_ALL encloses every field in quotes.",hint:"Quotes all fields."},{id:14,question:"What does the quoting constant csv.QUOTE_MINIMAL do?",options:["Quotes only fields containing special characters like delimiter or quotechar (Default)","Quotes nothing","Quotes first column only","Quotes numbers only"],correctAnswer:0,explanation:"QUOTE_MINIMAL quotes only when strictly necessary to preserve structure.",hint:"Quotes only fields containing special characters."},{id:15,question:"Which mode should be used to append records to an existing CSV file?",options:["'r'","'w'","'a'","'r+'"],correctAnswer:2,explanation:"'a' (append) mode adds records to the end of the file.",hint:"'a' (append mode)."},{id:16,question:"What happens if an existing CSV file is opened in 'w' mode?",options:["All previous content is truncated/erased","New content is appended","Opened read-only","Raises FileExistsError"],correctAnswer:0,explanation:"'w' mode creates a new file or erases existing content.",hint:"Erases existing content."},{id:17,question:"How do you guard against ZeroDivisionError when calculating average?",options:["Check if count > 0 before dividing total by count","Use round()","Use abs()","Cast count to float"],correctAnswer:0,explanation:"Validating that count > 0 prevents division by zero.",hint:"Check if count > 0."},{id:18,question:"What does row[0] represent in row = ['101', 'Aarav', '95']?",options:["First field ('101')","Second field ('Aarav')","Whole row","Line number"],correctAnswer:0,explanation:"Zero-based indexing accesses the first column at index 0.",hint:"First field at index 0."},{id:19,question:"How do you remove a record from a CSV file?",options:["Read rows, filter out target record, rewrite file using writerows()","Call file.delete_row()","Use del reader[0]","Use SQL DROP"],correctAnswer:0,explanation:"Filter out target row from the list of records and rewrite the file.",hint:"Filter out and rewrite."},{id:20,question:"What is the standard RFC standard defining the CSV format?",options:["RFC 822","RFC 4180","RFC 2616","RFC 1918"],correctAnswer:1,explanation:"RFC 4180 defines the standard CSV format specification.",hint:"RFC 4180."},{id:21,question:"Which of the following creates a reader that ignores spaces following delimiters?",options:["csv.reader(f, skipinitialspace=True)","csv.reader(f, nospace=True)","csv.reader(f, trim=True)","csv.reader(f, strip=True)"],correctAnswer:0,explanation:"skipinitialspace=True trims whitespace immediately after delimiters.",hint:"skipinitialspace=True."},{id:22,question:"What happens if a field contains a comma in default CSV writing?",options:["It is automatically wrapped in double quotes","The comma is deleted","An error is raised","The field is truncated"],correctAnswer:0,explanation:"csv.writer automatically encloses fields containing delimiters in quotes.",hint:"Wrapped in double quotes."},{id:23,question:"What is the result of casting a blank row [] to boolean 'bool([])' in Python?",options:["True","False","None","Error"],correctAnswer:1,explanation:"Empty lists evaluate to False in boolean context ('if not row: continue').",hint:"False."},{id:24,question:"In Python, which class allows reading CSV rows as dictionaries indexed by column headers?",options:["csv.DictReader","csv.MapReader","csv.JsonReader","csv.TableReader"],correctAnswer:0,explanation:"csv.DictReader maps row values to dictionary keys derived from the header row.",hint:"csv.DictReader."},{id:25,question:"How many marks does Unit I (Computational Thinking & Programming - 2) carry in CBSE Class 12 CS Board Exam?",options:["20 Marks","30 Marks","40 Marks","50 Marks"],correctAnswer:2,explanation:"Unit I carries 40 marks out of the 70-mark theory paper.",hint:"40 Marks."}],J=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: PERSISTENT DATA STORAGE - CSV FILE HANDLING\r
TOPIC 9: DOWNLOADABLE DOCUMENTS & MASTER REVISION COMPENDIUM\r
\r
1. COMPLETE TOPIC REVISION SUMMARY:\r
- CSV Definition: Comma Separated Values, plain text, tabular data format, RFC 4180 standard.\r
- Python Module: import csv (Standard library, zero pip installs).\r
- Opening Files: Always use newline='' when writing or appending (prevents Windows \\r\\r\\n blank lines).\r
- Writing Records:\r
  * csv.writer(file_handle, delimiter=',')\r
  * writerow(1D_sequence) -> single row\r
  * writerows(2D_sequences) -> multiple rows\r
- Custom Delimiters: delimiter='\\t' (TSV), delimiter='|' (PSV), delimiter=';' (European).\r
- Reading Records:\r
  * csv.reader(file_handle, delimiter=',')\r
  * Returns iterable yielding rows as list of strings.\r
  * next(reader) advances past header row.\r
- Search & Filtering:\r
  * Cast numeric strings with float() or int() before comparisons.\r
  * Use found boolean flag for search feedback.\r
- Mathematical Aggregations:\r
  * Sum, Average, Min, Max in a single O(N) traversal.\r
  * Guard against ZeroDivisionError on empty files.\r
- Full CRUD Architecture:\r
  * Menu-driven interactive program with while True loop.\r
\r
2. MASTER LAB SCRIPT:\r
- Complete standalone Python lab: csv_file_handling_complete_master_lab.py`,m=`"""\r
CBSE Class 12 Computer Science (Code 083) - Unit I: File Handling\r
Module: CSV File Handling - Complete Master Lab Script\r
Author: Sukanta Hui, Senior CS Educator, Coder & AccoTax, Barrackpore\r
"""\r
\r
import csv\r
import os\r
\r
DB_FILE = "master_students.csv"\r
\r
def init_db():\r
    if not os.path.exists(DB_FILE):\r
        with open(DB_FILE, "w", newline="", encoding="utf-8") as f:\r
            writer = csv.writer(f)\r
            writer.writerow(["RollNo", "Name", "Stream", "Marks"])\r
            writer.writerows([\r
                ["101", "Aarav Sharma", "Science", "96.5"],\r
                ["102", "Pooja Roy", "Commerce", "88.0"],\r
                ["103", "Tanmay Sen", "Science", "92.0"],\r
                ["104", "Rohan Verma", "Humanities", "84.5"],\r
                ["105", "Diya Mukherjee", "Science", "97.0"]\r
            ])\r
        print(f"Initialized '{DB_FILE}' with sample records.")\r
\r
def display_all():\r
    print("\\n--- ALL STUDENTS IN CSV ---")\r
    with open(DB_FILE, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        header = next(reader)\r
        print(f"{header[0]:<10} {header[1]:<20} {header[2]:<15} {header[3]:<8}")\r
        print("-" * 55)\r
        for row in reader:\r
            if not row: continue\r
            print(f"{row[0]:<10} {row[1]:<20} {row[2]:<15} {row[3]:<8}")\r
\r
def perform_aggregations():\r
    print("\\n--- CALCULATING STATISTICAL AGGREGATIONS ---")\r
    total = 0.0\r
    count = 0\r
    highest = -1.0\r
    lowest = float("inf")\r
    topper = ""\r
    \r
    with open(DB_FILE, "r", newline="", encoding="utf-8") as f:\r
        reader = csv.reader(f)\r
        next(reader)\r
        for row in reader:\r
            if not row: continue\r
            score = float(row[3])\r
            total += score\r
            count += 1\r
            if score > highest:\r
                highest = score\r
                topper = row[1]\r
            if score < lowest:\r
                lowest = score\r
                \r
    if count > 0:\r
        print(f"Total Students: {count}")\r
        print(f"Average Marks : {total/count:.2f}")\r
        print(f"Top Scorer    : {topper} ({highest} marks)")\r
        print(f"Lowest Score  : {lowest} marks")\r
\r
if __name__ == "__main__":\r
    init_db()\r
    display_all()\r
    perform_aggregations()`;function ee(){const[d,c]=w.useState(!1),u=()=>{navigator.clipboard.writeText(m),c(!0),setTimeout(()=>c(!1),2e3)},x=()=>{const f=new Blob([m],{type:"text/x-python;charset=utf-8"}),p=URL.createObjectURL(f),r=document.createElement("a");r.href=p,r.download="csv_file_handling_complete_master_lab.py",document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(p)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents & Master Laboratory Compendium"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Access the complete collection of production-ready laboratory scripts, cheat sheets, and board revision notes for CSV File Handling in Python."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-emerald-500/10 rounded-xl text-emerald-400",children:e.jsx(I,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Laboratory Script"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standalone runnable .py file with full CRUD and aggregations"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Includes comprehensive implementations of writerow, writerows, csv.reader, custom delimiters, statistical aggregations, and error handling."}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:x,className:"flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:[e.jsx(R,{size:14})," Download .py Script"]}),e.jsxs("button",{onClick:u,className:"flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[d?e.jsx(q,{size:14,className:"text-emerald-400"}):e.jsx(V,{size:14}),d?"Copied to Clipboard!":"Copy Source Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-sky-500/10 rounded-xl text-sky-400",children:e.jsx(D,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Concise Revision Compendium"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Formatted study notes ready for printing and revision"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Summarizes all critical CBSE Class 12 board examination rules, RFC 4180 standards, newline parameter mechanics, and marking scheme rubrics."}),e.jsx("div",{className:"pt-2",children:e.jsx(s,{content:J,filename:"cbse_class12_csv_complete_master_notes.txt",title:"Download / Print Master Revision Notes"})})]})]}),e.jsx(n,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Download and run the master laboratory script on your local machine. Try modifying the delimiter to pipe or semicolon, experiment with newline='', and inspect the resulting files in both Notepad and Excel. Hands-on verification builds true algorithmic confidence!"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400",children:e.jsx(i,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(a,{questions:X})]})]})})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));export{ae as T,ie as a,oe as b,le as c,de as d};
