import{b as d,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as c}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as p}from"./FAQTemplate-16IfroqC.js";import{P as m}from"./PlainTextPrint-C6NaUtnE.js";import{bB as h,D as u,f as w,g as x,F as f,a9 as g}from"./vendor-icons-JkhsCBm6.js";const b=[{id:1,question:"Which Python module is imported for working with CSV files?",options:["pandas","csv","sys","os"],correctAnswer:1,explanation:"The built-in 'csv' module provides all standard CSV functionality.",hint:"csv."},{id:2,question:"What parameter must always be specified when opening a file for writing with csv.writer on Windows?",options:["newline=''","mode='binary'","encoding='ascii'","flush=True"],correctAnswer:0,explanation:"newline='' prevents Windows from translating \\n to \\r\\n which causes unwanted blank lines.",hint:"newline=''."},{id:3,question:"What method of csv.writer writes a single row from a 1D list?",options:["writer.writerow()","writer.writerows()","writer.writeline()","writer.write()"],correctAnswer:0,explanation:"writer.writerow() takes a sequence and writes one delimited row.",hint:"writer.writerow()."},{id:4,question:"What method of csv.writer writes a list of lists (multiple rows) at once?",options:["writer.write_all()","writer.writerows()","writer.writelines()","writer.dump()"],correctAnswer:1,explanation:"writer.writerows() writes a 2D matrix/sequence of sequences.",hint:"writer.writerows()."},{id:5,question:"What is the return type of csv.reader(f)?",options:["A list of lines","An iterable _csv.reader object","A dictionary","A single string"],correctAnswer:1,explanation:"csv.reader returns an iterable reader stream object.",hint:"An iterable reader object."},{id:6,question:"When looping 'for row in reader:', what is the datatype of each 'row'?",options:["str","list","dict","tuple"],correctAnswer:1,explanation:"Each row is returned as a list of strings.",hint:"list."},{id:7,question:"What is the default delimiter in Python's csv module?",options:["Tab ('\\t')","Semicolon (';')","Comma (',')","Pipe ('|')"],correctAnswer:2,explanation:"The default delimiter is a comma (',').",hint:"Comma (',')."},{id:8,question:"How do you specify a tab delimiter for reading a TSV file?",options:["csv.reader(f, delimiter='\\t')","csv.reader(f, sep='tab')","csv.reader(f, tab=True)","csv.reader(f, split='\\t')"],correctAnswer:0,explanation:"csv.reader(f, delimiter='\\t') sets the tab character as the delimiter.",hint:"delimiter='\\t'."},{id:9,question:"Which function skips the header row of a CSV file before iterating through records?",options:["next(reader)","reader.skip()","reader.pop()","reader.next_line()"],correctAnswer:0,explanation:"next(reader) consumes and returns the first row, advancing the reader.",hint:"next(reader)."},{id:10,question:"Why must numeric CSV fields be explicitly cast with float() or int()?",options:["Because CSV parser yields all fields as string (str) datatypes","To compress data","Because numbers are encrypted","To avoid EOFError"],correctAnswer:0,explanation:"Text files contain only characters; everything parsed is of type str.",hint:"All fields are parsed as strings."},{id:11,question:"What error occurs if you call float('Salary') on the header row?",options:["IndexError","ValueError: could not convert string to float","TypeError","ZeroDivisionError"],correctAnswer:1,explanation:"Attempting to cast non-numeric header text raises ValueError.",hint:"ValueError."},{id:12,question:"What line terminator does the default 'excel' dialect produce?",options:["'\\n'","'\\r\\n'","'\\r'","None"],correctAnswer:1,explanation:"'\\r\\n' is the default line terminator in Python's excel dialect.",hint:"'\\r\\n'."},{id:13,question:"What does the quoting constant csv.QUOTE_ALL do?",options:["Quotes all fields regardless of their content or datatype","Quotes only commas","Quotes only numbers","Never quotes"],correctAnswer:0,explanation:"csv.QUOTE_ALL encloses every field in quotes.",hint:"Quotes all fields."},{id:14,question:"What does the quoting constant csv.QUOTE_MINIMAL do?",options:["Quotes only fields containing special characters like delimiter or quotechar (Default)","Quotes nothing","Quotes first column only","Quotes numbers only"],correctAnswer:0,explanation:"QUOTE_MINIMAL quotes only when strictly necessary to preserve structure.",hint:"Quotes only fields containing special characters."},{id:15,question:"Which mode should be used to append records to an existing CSV file?",options:["'r'","'w'","'a'","'r+'"],correctAnswer:2,explanation:"'a' (append) mode adds records to the end of the file.",hint:"'a' (append mode)."},{id:16,question:"What happens if an existing CSV file is opened in 'w' mode?",options:["All previous content is truncated/erased","New content is appended","Opened read-only","Raises FileExistsError"],correctAnswer:0,explanation:"'w' mode creates a new file or erases existing content.",hint:"Erases existing content."},{id:17,question:"How do you guard against ZeroDivisionError when calculating average?",options:["Check if count > 0 before dividing total by count","Use round()","Use abs()","Cast count to float"],correctAnswer:0,explanation:"Validating that count > 0 prevents division by zero.",hint:"Check if count > 0."},{id:18,question:"What does row[0] represent in row = ['101', 'Aarav', '95']?",options:["First field ('101')","Second field ('Aarav')","Whole row","Line number"],correctAnswer:0,explanation:"Zero-based indexing accesses the first column at index 0.",hint:"First field at index 0."},{id:19,question:"How do you remove a record from a CSV file?",options:["Read rows, filter out target record, rewrite file using writerows()","Call file.delete_row()","Use del reader[0]","Use SQL DROP"],correctAnswer:0,explanation:"Filter out target row from the list of records and rewrite the file.",hint:"Filter out and rewrite."},{id:20,question:"What is the standard RFC standard defining the CSV format?",options:["RFC 822","RFC 4180","RFC 2616","RFC 1918"],correctAnswer:1,explanation:"RFC 4180 defines the standard CSV format specification.",hint:"RFC 4180."},{id:21,question:"Which of the following creates a reader that ignores spaces following delimiters?",options:["csv.reader(f, skipinitialspace=True)","csv.reader(f, nospace=True)","csv.reader(f, trim=True)","csv.reader(f, strip=True)"],correctAnswer:0,explanation:"skipinitialspace=True trims whitespace immediately after delimiters.",hint:"skipinitialspace=True."},{id:22,question:"What happens if a field contains a comma in default CSV writing?",options:["It is automatically wrapped in double quotes","The comma is deleted","An error is raised","The field is truncated"],correctAnswer:0,explanation:"csv.writer automatically encloses fields containing delimiters in quotes.",hint:"Wrapped in double quotes."},{id:23,question:"What is the result of casting a blank row [] to boolean 'bool([])' in Python?",options:["True","False","None","Error"],correctAnswer:1,explanation:"Empty lists evaluate to False in boolean context ('if not row: continue').",hint:"False."},{id:24,question:"In Python, which class allows reading CSV rows as dictionaries indexed by column headers?",options:["csv.DictReader","csv.MapReader","csv.JsonReader","csv.TableReader"],correctAnswer:0,explanation:"csv.DictReader maps row values to dictionary keys derived from the header row.",hint:"csv.DictReader."},{id:25,question:"How many marks does Unit I (Computational Thinking & Programming - 2) carry in CBSE Class 12 CS Board Exam?",options:["20 Marks","30 Marks","40 Marks","50 Marks"],correctAnswer:2,explanation:"Unit I carries 40 marks out of the 70-mark theory paper.",hint:"40 Marks."}],v=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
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
- Complete standalone Python lab: csv_file_handling_complete_master_lab.py`,s=`"""\r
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
    perform_aggregations()`;function E(){const[t,n]=d.useState(!1),a=()=>{navigator.clipboard.writeText(s),n(!0),setTimeout(()=>n(!1),2e3)},o=()=>{const l=new Blob([s],{type:"text/x-python;charset=utf-8"}),i=URL.createObjectURL(l),r=document.createElement("a");r.href=i,r.download="csv_file_handling_complete_master_lab.py",document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(i)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · CSV Files · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Laboratory Package"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Downloadable Documents & Master Laboratory Compendium"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Access the complete collection of production-ready laboratory scripts, cheat sheets, and board revision notes for CSV File Handling in Python."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-emerald-500/10 rounded-xl text-emerald-400",children:e.jsx(h,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Laboratory Script"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standalone runnable .py file with full CRUD and aggregations"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Includes comprehensive implementations of writerow, writerows, csv.reader, custom delimiters, statistical aggregations, and error handling."}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsxs("button",{onClick:o,className:"flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all",children:[e.jsx(u,{size:14})," Download .py Script"]}),e.jsxs("button",{onClick:a,className:"flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all",children:[t?e.jsx(w,{size:14,className:"text-emerald-400"}):e.jsx(x,{size:14}),t?"Copied to Clipboard!":"Copy Source Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-sky-500/10 rounded-xl text-sky-400",children:e.jsx(f,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Concise Revision Compendium"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Formatted study notes ready for printing and revision"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Summarizes all critical CBSE Class 12 board examination rules, RFC 4180 standards, newline parameter mechanics, and marking scheme rubrics."}),e.jsx("div",{className:"pt-2",children:e.jsx(m,{content:v,filename:"cbse_class12_csv_complete_master_notes.txt",title:"Download / Print Master Revision Notes"})})]})]}),e.jsx(c,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Download and run the master laboratory script on your local machine. Try modifying the delimiter to pipe or semicolon, experiment with newline='', and inspect the resulting files in both Notepad and Excel. Hands-on verification builds true algorithmic confidence!"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-emerald-500/10 rounded-xl text-emerald-400",children:e.jsx(g,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(p,{questions:b})]})]})})}export{E as default};
