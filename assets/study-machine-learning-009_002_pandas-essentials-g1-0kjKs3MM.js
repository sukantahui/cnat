import{b as d,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as b}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T as g,P as N,F as y}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const M=`"""\r
01_basic_excel_reading_and_sheets.py\r
====================================\r
Topic: Reading Excel Workbooks (.xlsx) with pd.read_excel and sheet_name\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("READING EXCEL WORKBOOKS: pd.read_excel & SHEET MANAGEMENT")\r
    print("=" * 70)\r
\r
    # 1. Excel Dependencies:\r
    # Requires 'openpyxl' (for .xlsx) or 'xlrd' (for legacy .xls)\r
    # Install: pip install openpyxl\r
\r
    # 2. Simulated Excel Sheet Dictionaries (Barrackpore Branch Records)\r
    # Sheet 1: 'Machine_Learning_Batch'\r
    # Sheet 2: 'Data_Science_Batch'\r
    \r
    # Reading Single Sheet by Name:\r
    # df_ml = pd.read_excel('barrackpore_courses.xlsx', sheet_name='Machine_Learning_Batch')\r
    \r
    # Reading Single Sheet by Integer Index (0-based):\r
    # df_first = pd.read_excel('barrackpore_courses.xlsx', sheet_name=0)\r
\r
    # 3. Reading ALL Sheets at Once: sheet_name=None\r
    # Returns a Python dictionary: { "Sheet_Name": DataFrame, ... }\r
    print("Code Pattern: Ingesting Multi-Sheet Workbook as a Dict:")\r
    print("  all_sheets_dict = pd.read_excel('barrackpore_courses.xlsx', sheet_name=None)")\r
    print("  for sheet_name, df_sheet in all_sheets_dict.items():")\r
    print("      print(f'Sheet: {sheet_name}, Rows: {len(df_sheet)}')")\r
\r
    # Mocking the resulting dictionary structure\r
    all_sheets = {\r
        "Machine_Learning": pd.DataFrame({\r
            "Student": ["Debangshu", "Susmita"],\r
            "Course": ["ML", "ML"],\r
            "Score": [88, 95]\r
        }),\r
        "Data_Science": pd.DataFrame({\r
            "Student": ["Swadeep", "Tuhina"],\r
            "Course": ["DS", "DS"],\r
            "Score": [72, 91]\r
        })\r
    }\r
\r
    for name, df in all_sheets.items():\r
        print(f"\\n[Sheet: {name}] Shape: {df.shape}")\r
        print(df)\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
02_excel_engines_and_range_parsing.py\r
=====================================\r
Topic: Excel Engines (openpyxl, calamine), skiprows, and Letter Column Ranges\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("EXCEL ENGINES, SKIPROWS & EXCEL-STYLE COLUMN RANGES")\r
    print("=" * 70)\r
\r
    # 1. Real-world corporate Excel files often have title banners and disclaimers\r
    # in rows 1-3 before the actual tabular header starts at row 4.\r
    # We skip these metadata rows using: skiprows=3 or header=3\r
    print("Pattern for Skipping Title Banners in Corporate Spreadsheets:")\r
    print("  df = pd.read_excel('financial_report.xlsx', skiprows=3, nrows=50)")\r
\r
    # 2. Excel-Style Column Letter Ranges: usecols='A:D' or 'A,C:E'\r
    print("\\nPattern for Selecting Excel Column Letter Ranges:")\r
    print("  df_range = pd.read_excel('tax_audit.xlsx', usecols='A:D')")\r
    print("  df_custom = pd.read_excel('tax_audit.xlsx', usecols='A,C:F')")\r
\r
    # 3. High-Performance Engines: 'calamine' vs 'openpyxl'\r
    # 'calamine' (Rust-based Excel parser) can be up to 10x faster for large workbooks!\r
    print("\\nSelecting Parser Engine:")\r
    print("  df_openpyxl = pd.read_excel('data.xlsx', engine='openpyxl')")\r
    print("  df_fast     = pd.read_excel('huge_data.xlsx', engine='calamine')")\r
\r
if __name__ == "__main__":\r
    main()\r
`,L=`"""\r
03_multi_sheet_consolidation_pipeline.py\r
========================================\r
Topic: Consolidating Multi-Sheet Workbooks into a Single Master DataFrame\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("ETL PIPELINE: CONSOLIDATING MULTI-SHEET WORKBOOKS INTO ONE MASTER DF")\r
    print("=" * 70)\r
\r
    # Simulated Workbook with 3 branch sheets: 'Barrackpore', 'Shyamnagar', 'Ichapur'\r
    branch_sheets = {\r
        "Barrackpore": pd.DataFrame({\r
            "StudentID": [101, 102],\r
            "Name": ["Debangshu", "Susmita"],\r
            "Course": ["ML", "ML"],\r
            "Fees_Paid_INR": [15000, 15000]\r
        }),\r
        "Shyamnagar": pd.DataFrame({\r
            "StudentID": [201, 202],\r
            "Name": ["Tuhina", "Sachin"],\r
            "Course": ["DS", "DS"],\r
            "Fees_Paid_INR": [12000, 12000]\r
        }),\r
        "Ichapur": pd.DataFrame({\r
            "StudentID": [301],\r
            "Name": ["Swadeep"],\r
            "Course": ["ML"],\r
            "Fees_Paid_INR": [15000]\r
        })\r
    }\r
\r
    # Consolidated Pipeline:\r
    # 1. Iterate through dictionary items\r
    # 2. Add 'Branch' identifier column to track sheet provenance\r
    # 3. Concatenate vertically via pd.concat\r
    consolidated_list = []\r
    for branch_name, df_b in branch_sheets.items():\r
        df_copy = df_b.copy()\r
        df_copy["Branch"] = branch_name  # Track source sheet\r
        consolidated_list.append(df_copy)\r
\r
    master_df = pd.concat(consolidated_list, ignore_index=True)\r
\r
    print("Consolidated Master DataFrame across all Branch Sheets:\\n", master_df)\r
    print(f"\\nTotal Records: {len(master_df)}, Total Revenue: ₹{master_df['Fees_Paid_INR'].sum():,}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,P=`========================================================================\r
TOPIC 5 NOTE: READING EXCEL FILES WITH pd.read_excel()\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. ESSENTIAL REQUIREMENTS & ENGINES\r
-----------------------------------\r
- Installation:\r
  \`pip install openpyxl\` (Required for modern \`.xlsx\` XML spreadsheets)\r
  \`pip install xlrd\` (Required for legacy \`.xls\` binary 97-2003 spreadsheets)\r
  \`pip install calamine\` (High-performance Rust-based Excel parser)\r
\r
2. CONTROLLING SHEETS (sheet_name)\r
----------------------------------\r
- \`sheet_name=0\`: Reads the first sheet (default).\r
- \`sheet_name='SheetName'\`: Reads specific sheet by exact string name.\r
- \`sheet_name=['Sheet1', 'Sheet2']\`: Reads specified sheets as a dictionary of DataFrames.\r
- \`sheet_name=None\`: Ingests ALL sheets in the workbook into a single dictionary \`{ 'Sheet1': df1, 'Sheet2': df2 }\`.\r
\r
3. ADVANCED SPREADSHEET PARSING PARAMETERS\r
------------------------------------------\r
- \`skiprows=N\`: Skips metadata header banners, company logos, and title text.\r
- \`header=N\`: Explicitly sets which row contains column names (0-indexed).\r
- \`usecols='A:E'\`: Reads Excel column letter ranges directly without loading entire sheet into RAM.\r
- \`dtype\`: Prevents leading zeros from being dropped from tax IDs or student phone numbers.\r
\r
4. MULTI-SHEET CONSOLIDATION PATTERN\r
------------------------------------\r
\`\`\`python\r
all_sheets = pd.read_excel('sales_2026.xlsx', sheet_name=None)\r
df_master = pd.concat([\r
    df.assign(Region=sheet) for sheet, df in all_sheets.items()\r
], ignore_index=True)\r
\`\`\`\r
This merges multi-tab monthly or regional workbooks into a clean tabular master DataFrame for downstream Machine Learning models.\r
`,R=[{id:1,question:"What does `pd.read_excel('data.xlsx', sheet_name=None)` return?",options:["A Python dictionary where each key is a sheet name string and each value is the corresponding parsed Pandas DataFrame.","A single concatenated DataFrame containing all sheets stacked vertically.","An empty DataFrame.","A ValueError because sheet_name cannot be None."],correctAnswer:0,explanation:"Setting `sheet_name=None` instructs Pandas to read all sheets in the workbook and return them as a dictionary of `{sheet_name: DataFrame}`."},{id:2,question:"Which third-party library is required by Pandas as the default engine to read and write modern `.xlsx` Excel spreadsheets?",options:["openpyxl","numpy","scipy","matplotlib"],correctAnswer:0,explanation:"`openpyxl` is the Python library used by Pandas to read and write modern `.xlsx` XML-based Excel files."},{id:3,question:"How can you instruct `pd.read_excel` to only read Excel columns A through D while skipping company title rows in the first 3 rows?",options:["`pd.read_excel('file.xlsx', skiprows=3, usecols='A:D')`","`pd.read_excel('file.xlsx', skip=3, columns='A:D')`","`pd.read_excel('file.xlsx', trim_rows=3, cols=[1,4])`","`pd.read_excel('file.xlsx', start_row=4, end_col='D')`"],correctAnswer:0,explanation:"`skiprows=3` skips the first 3 lines, and `usecols='A:D'` specifies the Excel column letter range to parse."},{id:4,question:"How does `pd.read_excel` compare in speed and performance with `pd.read_csv` for identical tabular data?",options:["`pd.read_csv` is significantly faster because CSV is a plain text stream, while Excel (.xlsx) files are zipped XML archives with formatting and formula overhead.","`pd.read_excel` is 10 times faster than CSV.","Both have identical parsing speeds.","`pd.read_excel` uses less memory than CSV."],correctAnswer:0,explanation:"CSV parsing is vastly faster because it is a simple plain text format parsed in C. `.xlsx` files require unzipping an XML package, resolving styles, formulas, and cell metadata."},{id:5,question:"When consolidating multiple regional sheets from an Excel workbook into a single master DataFrame, what method is commonly chained to track the origin sheet name?",options:["`df.assign(Region=sheet_name)` or `df['Region'] = sheet_name` before `pd.concat`","`df.add_origin()`","`df.track_sheet()`","`pd.merge_all()`"],correctAnswer:0,explanation:"Assigning a new column `Region=sheet_name` onto each individual sheet's DataFrame before calling `pd.concat` preserves provenance and enables categorical grouping."}],j=[{id:"part1",fileName:"01_basic_excel_reading_and_sheets.py",title:"1. Excel Sheet Ingestion (sheet_name)",badge:"Sheets & Dictionaries",code:M,summary:"Demonstrates reading individual tabs by name or 0-index, and reading all sheets into a dictionary with sheet_name=None."},{id:"part2",fileName:"02_excel_engines_and_range_parsing.py",title:"2. Engines & Letter Column Ranges",badge:"Ranges & Engines",code:B,summary:"Skips corporate metadata headers with skiprows, selects Excel column letter spans (usecols='A:D'), and selects openpyxl/calamine engines."},{id:"part3",fileName:"03_multi_sheet_consolidation_pipeline.py",title:"3. Multi-Sheet ETL Consolidation",badge:"Multi-Sheet ETL",code:L,summary:"Consolidates multiple regional branch Excel sheets into a unified master DataFrame with branch provenance tracking."}],S={Barrackpore_ML:{name:"Barrackpore_ML",badge:"ML Batch",rows:[{id:101,student:"Debangshu",course:"Machine Learning",fee:"₹15,000",attendance:"92%"},{id:102,student:"Susmita",course:"Machine Learning",fee:"₹15,000",attendance:"98%"}]},Shyamnagar_DS:{name:"Shyamnagar_DS",badge:"Data Science Batch",rows:[{id:201,student:"Tuhina",course:"Data Science",fee:"₹12,000",attendance:"95%"},{id:202,student:"Sachin",course:"Data Science",fee:"₹12,000",attendance:"84%"}]},Ichapur_AI:{name:"Ichapur_AI",badge:"AI Batch",rows:[{id:301,student:"Swadeep",course:"Deep Learning",fee:"₹18,000",attendance:"75%"}]}},F=()=>{const[l,x]=d.useState("excel_studio"),[c,p]=d.useState("part1"),[n,m]=d.useState("Barrackpore_ML"),[s,r]=d.useState(!1),o=j.find(t=>t.id===c)||j[0],h=Object.entries(S).flatMap(([t,a])=>a.rows.map(i=>({...i,branch:t.split("_")[0]})));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-emerald-900/60 via-slate-900 to-teal-900/60 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Topic 5 • Excel Ingestion"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-emerald-200 via-teal-100 to-cyan-300 bg-clip-text text-transparent",children:"Reading Excel Files with pd.read_excel()"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Ingest multi-tab corporate workbooks: sheet targeting via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"sheet_name"}),", full workbook loading with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"sheet_name=None"}),", metadata header trimming, and multi-sheet master DataFrame consolidation."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"excel_studio",label:"Interactive Excel Workbook Studio",icon:"📊"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(t=>e.jsxs("button",{onClick:()=>x(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${l===t.id?"bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:t.icon}),t.label]},t.id))})]}),l==="excel_studio"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-bold text-slate-200",children:["Spreadsheet Workbook: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"barrackpore_centers_2026.xlsx"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select individual sheet tabs or view consolidated master table"})]}),e.jsx("button",{onClick:()=>r(!s),className:`px-4 py-2 rounded-xl text-xs font-bold font-mono transition ${s?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"}`,children:s?"✓ Consolidated Mode Active":"⚡ Consolidate All Sheets (pd.concat)"})]}),!s&&e.jsx("div",{className:"flex flex-wrap gap-2 pt-2 border-t border-slate-800",children:Object.entries(S).map(([t,a])=>e.jsxs("button",{onClick:()=>m(t),className:`px-4 py-2.5 rounded-xl border text-xs font-mono font-semibold transition ${n===t?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["📄 ",a.name]},t))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h4",{className:"text-base font-bold text-emerald-300",children:s?"Consolidated Master DataFrame across all Sheets":`Parsed Sheet: pd.read_excel(sheet_name='${n}')`}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-300 font-mono rounded",children:["Rows: ",s?h.length:S[n].rows.length]})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Index"}),s&&e.jsx("th",{className:"p-2 text-amber-400 font-bold",children:"Branch (Source)"}),e.jsx("th",{className:"p-2 text-emerald-400 font-bold",children:"StudentID"}),e.jsx("th",{className:"p-2 text-teal-400 font-bold",children:"Student Name"}),e.jsx("th",{className:"p-2 text-cyan-400 font-bold",children:"Course"}),e.jsx("th",{className:"p-2 text-indigo-400 font-bold",children:"Fee Paid"}),e.jsx("th",{className:"p-2 text-purple-400 font-bold",children:"Attendance"})]})}),e.jsx("tbody",{children:(s?h:S[n].rows).map((t,a)=>e.jsxs("tr",{className:"border-b border-slate-900 hover:bg-slate-900/60 transition",children:[e.jsx("td",{className:"p-2.5 text-slate-600 font-mono text-left",children:a}),s&&e.jsx("td",{className:"p-2.5 text-amber-300 font-bold",children:t.branch}),e.jsx("td",{className:"p-2.5 text-slate-300",children:t.id}),e.jsx("td",{className:"p-2.5 text-teal-300 font-sans font-semibold",children:t.student}),e.jsx("td",{className:"p-2.5 text-cyan-300",children:t.course}),e.jsx("td",{className:"p-2.5 text-indigo-300 font-bold",children:t.fee}),e.jsx("td",{className:"p-2.5 text-purple-300",children:t.attendance})]},a))})]})}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 font-mono",children:["Python Code:"," ",e.jsx("span",{className:"text-emerald-300 font-bold",children:s?"pd.concat([df.assign(Branch=name) for name, df in pd.read_excel('file.xlsx', sheet_name=None).items()], ignore_index=True)":`pd.read_excel('barrackpore_centers_2026.xlsx', sheet_name='${n}')`})]})]})]}),l==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:j.map(t=>e.jsxs("button",{onClick:()=>p(t.id),className:`p-4 rounded-xl border text-left transition-all ${c===t.id?"bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:t.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:t.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300",children:o.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:o.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Excel Ingestion Suite"})]}),e.jsx(b,{fileModule:o.code,title:o.fileName})]})]}),l==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(g,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Corporate business units love Excel workbooks with multiple tabs (e.g., quarterly finances, departmental budgets, regional branches). Using sheet_name=None along with a dictionary comprehension and pd.concat() lets you automate what used to take hours of manual copy-pasting in 3 lines of Python!"}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(N,{content:P})]})]}),l==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(y,{questions:R})})]})},xe=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),O=`"""\r
01_head_tail_sample_inspection.py\r
=================================\r
Topic: Inspecting DataFrame Boundaries: head(), tail(), and sample()\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("EXPLORATORY DATA INSPECTION: head(), tail() & sample()")\r
    print("=" * 70)\r
\r
    # 10 student records from Barrackpore machine learning center\r
    data = {\r
        "StudentID": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Sourav", "Pooja", "Rohan"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Khardah", "Sodepur", "Barrackpore"],\r
        "Study_Hours": [12.5, 15.0, 8.0, 14.5, 10.0, 13.0, 11.5, 9.0, 16.0, 7.5],\r
        "Score": [88, 95, 72, 91, 80, 89, 84, 76, 96, 68]\r
    }\r
    df = pd.DataFrame(data)\r
\r
    # 1. df.head(n=5) -> First n rows (default is 5)\r
    print("1. df.head(3) [First 3 rows]:\\n", df.head(3))\r
\r
    # 2. df.tail(n=5) -> Last n rows\r
    print("\\n2. df.tail(3) [Last 3 rows]:\\n", df.tail(3))\r
\r
    # 3. df.sample(n=3) -> Unbiased Random Sample\r
    # Crucial in ML to check if data is ordered/sorted or biased by collection sequence\r
    print("\\n3. df.sample(n=3, random_state=42) [Random 3 rows]:\\n", df.sample(n=3, random_state=42))\r
\r
if __name__ == "__main__":\r
    main()\r
`,q=`"""\r
02_info_dtypes_nonnull_memory.py\r
================================\r
Topic: DataFrame Metadata Diagnostics: df.info() & Memory Usage\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("METADATA INSPECTION: df.info() & DATA INTEGRITY")\r
    print("=" * 70)\r
\r
    # Dataset with intentional missing values (NaN)\r
    data = {\r
        "StudentID": [101, 102, 103, 104, 105],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin"],\r
        "Attendance_%": [92.0, 98.0, np.nan, 95.0, np.nan],  # 2 missing\r
        "Passed": [True, True, True, True, False],\r
        "Grade": ["A", "A+", "B", "A", None]                 # 1 missing\r
    }\r
    df = pd.DataFrame(data)\r
\r
    print("1. DataFrame Display:\\n", df)\r
\r
    # 2. Comprehensive df.info()\r
    # Prints: Class type, RangeIndex, Column count, Column names, Non-Null Count, Dtype, Memory\r
    print("\\n2. Output of df.info(memory_usage='deep'):")\r
    df.info(memory_usage="deep")\r
\r
    # 3. Direct Programmatic Diagnostics\r
    print(f"\\n3. Programmatic Quick Check:")\r
    print(f"   Shape             : {df.shape}")\r
    print(f"   Total Missing Nulls: {df.isna().sum().sum()}")\r
    print(f"   Missing per Column:\\n{df.isna().sum()}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`"""\r
03_describe_numerical_vs_categorical.py\r
=======================================\r
Topic: Statistical Summaries with df.describe(): Numerical vs Categorical\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("STATISTICAL SUMMARY: df.describe() FOR NUMERICAL & CATEGORICAL")\r
    print("=" * 70)\r
\r
    data = {\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Barrackpore", "Naihati", "Kolkata", "Barrackpore"],\r
        "Age": [22, 23, 21, 24, 25, 22],\r
        "Study_Hours": [12.5, 15.0, 8.0, 14.5, 10.0, 13.0],\r
        "Score": [88, 95, 72, 91, 80, 89]\r
    }\r
    df = pd.DataFrame(data)\r
\r
    # 1. Default describe() -> Numerical Columns Only (5-number summary + mean/std/count)\r
    print("1. df.describe() [Numerical Features]:\\n", df.describe())\r
\r
    # 2. Categorical describe() -> include=['object']\r
    # Shows: count, unique, top (mode), freq (frequency of mode)\r
    print("\\n2. df.describe(include=['object']) [Categorical Features]:\\n", df.describe(include=["object"]))\r
\r
    # 3. Comprehensive Summary: include='all'\r
    print("\\n3. df.describe(include='all') [All Features Combined]:\\n", df.describe(include="all"))\r
\r
if __name__ == "__main__":\r
    main()\r
`,H="========================================================================\r\nTOPIC 6 NOTE: VIEWING DATA: head(), tail(), info(), describe()\r\nInstructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r\n========================================================================\r\n\r\n1. FIRST-LOOK BOUNDARY INSPECTION: head(), tail(), sample()\r\n------------------------------------------------------------\r\n- `df.head(n=5)`: Displays top n rows (default 5). Quick check of column names and values.\r\n- `df.tail(n=5)`: Displays bottom n rows. Essential for verifying whether footer metadata or summary totals were accidentally ingested.\r\n- `df.sample(n=5, random_state=42)`: Extracts unbiased random rows. Essential for detecting hidden patterns in sorted datasets.\r\n\r\n2. METADATA & DATA INTEGRITY: df.info()\r\n----------------------------------------\r\n- Provides concise summary of the DataFrame:\r\n  * Total entries and Index range.\r\n  * Total number of columns.\r\n  * Column name, Non-Null Count, and Data Type (`dtype`).\r\n  * Total memory footprint (`memory_usage='deep'`).\r\n- Critical for spotting missing values: If total entries = 100 and column X has 80 non-null, exactly 20 values are missing!\r\n\r\n3. STATISTICAL DISTRIBUTION SUMMARIES: df.describe()\r\n-----------------------------------------------------\r\n- Numerical Columns (Default):\r\n  * `count`: Number of non-null values.\r\n  * `mean` & `std`: Central tendency and spread.\r\n  * 5-Number Summary: `min`, `25%` (Q1), `50%` (Median), `75%` (Q3), `max`.\r\n  * Helps detect extreme outliers (e.g. if `max` is 1000x greater than `75%`).\r\n- Categorical Columns (`include=['object', 'category']`):\r\n  * `count`: Non-null entries.\r\n  * `unique`: Number of distinct classes/categories.\r\n  * `top`: Most frequently occurring category (Mode).\r\n  * `freq`: Frequency count of the top category.\r\n- All Columns: `df.describe(include='all')`.\r\n",W=[{id:1,question:"What is the primary difference in purpose between `df.info()` and `df.describe()`?",options:["`df.info()` provides structural metadata (data types, non-null counts, memory usage), while `df.describe()` provides statistical distribution summaries (mean, std, quartiles, min, max).","`df.info()` only works on text, while `df.describe()` only works on numbers.","`df.info()` creates a plot, while `df.describe()` prints text.","Both methods return identical information."],correctAnswer:0,explanation:"`df.info()` inspects the technical schema and completeness of columns, while `df.describe()` calculates descriptive statistics across numeric or categorical data."},{id:2,question:"Why is `df.sample(n)` often preferred over `df.head(n)` when first exploring a new dataset?",options:["Because datasets may be sorted chronologically or grouped by category, and `head()` only reveals the first group, whereas `sample()` reveals diverse, unbiased observations.","Because `df.sample()` runs on GPU.","Because `df.head()` modifies the DataFrame.","Because `df.sample()` automatically imputes missing values."],correctAnswer:0,explanation:"If a dataset is sorted by date or class label, `head()` only shows the initial class. `sample()` draws random rows across the entire dataset to reveal general patterns."},{id:3,question:"How can you instruct `df.describe()` to include categorical (text / object) columns instead of skipping them?",options:["`df.describe(include=['object'])` or `df.describe(include='all')`","`df.describe(categorical=True)`","`df.describe().include_text()`","`df.describe_all()`"],correctAnswer:0,explanation:"Passing `include=['object']` or `include='all'` forces `describe()` to output categorical metrics: `count`, `unique`, `top`, and `freq`."},{id:4,question:"In `df.describe()`, what does the `50%` metric represent for a numeric column?",options:["The Median (the value separating the upper half from the lower half of the sorted data).","50% of the maximum value.","The standard deviation divided by 2.","The mean plus one standard deviation."],correctAnswer:0,explanation:"The 50th percentile (50%) is the Median of the distribution, which is less sensitive to extreme outliers than the arithmetic mean."},{id:5,question:"If a DataFrame has 500 rows and `df.info()` shows that column 'Age' has 420 non-null values, how many missing (NaN) values exist in 'Age'?",options:["80 missing values (500 - 420 = 80)","420 missing values","0 missing values","Cannot be determined without calling isna()"],correctAnswer:0,explanation:"Non-null count indicates valid observations. Subtracting non-null count from total row count directly gives the number of missing/null values: 500 - 420 = 80."}],w=[{id:"part1",fileName:"01_head_tail_sample_inspection.py",title:"1. Boundary Inspection (head, tail, sample)",badge:"head, tail, sample",code:O,summary:"Demonstrates inspecting top/bottom boundary rows and extracting unbiased random sample rows for EDA."},{id:"part2",fileName:"02_info_dtypes_nonnull_memory.py",title:"2. Metadata Diagnostics (df.info())",badge:"info & Non-Null",code:q,summary:"Profiles column data types, detects missing values via non-null counts, and calculates deep RAM footprint."},{id:"part3",fileName:"03_describe_numerical_vs_categorical.py",title:"3. Statistical Summaries (df.describe())",badge:"describe() & Quartiles",code:$,summary:"Explores 5-number summaries for numeric features and unique/top/freq metrics for categorical columns."}],k=[{id:101,name:"Debangshu",locality:"Barrackpore",age:22,hours:12.5,score:88,passed:"True"},{id:102,name:"Susmita",locality:"Shyamnagar",age:23,hours:15,score:95,passed:"True"},{id:103,name:"Swadeep",locality:"Ichapur",age:21,hours:8,score:72,passed:"True"},{id:104,name:"Tuhina",locality:"Naihati",age:24,hours:14.5,score:91,passed:"True"},{id:105,name:"Sachin",locality:"Kolkata",age:25,hours:10,score:80,passed:"True"},{id:106,name:"Mahima",locality:"Barrackpore",age:22,hours:13,score:89,passed:"True"},{id:107,name:"Abhronila",locality:"Titagarh",age:23,hours:11.5,score:84,passed:"True"},{id:108,name:"Sourav",locality:"Khardah",age:20,hours:9,score:76,passed:"True"}],U=()=>{const[l,x]=d.useState("eda_inspector"),[c,p]=d.useState("part1"),[n,m]=d.useState("head"),s=w.find(r=>r.id===c)||w[0];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 6 • Exploratory Data Inspection"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Viewing Data: head(), tail(), info() & describe()"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master the 4 fundamental inspection methods for Exploratory Data Analysis (EDA): boundary inspection (",e.jsx("code",{className:"text-teal-300 font-mono",children:"head/tail"}),"), metadata & null checking (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"info"}),"), and numerical 5-number summaries (",e.jsx("code",{className:"text-amber-300 font-mono",children:"describe"}),")."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"eda_inspector",label:"Interactive EDA Inspector",icon:"🔍"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(r=>e.jsxs("button",{onClick:()=>x(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${l===r.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:r.icon}),r.label]},r.id))})]}),l==="eda_inspector"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider mb-3",children:"Select Inspection Method:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:[{id:"head",title:"df.head(4)",sub:"Top 4 Rows"},{id:"tail",title:"df.tail(4)",sub:"Bottom 4 Rows"},{id:"info",title:"df.info()",sub:"Schema & Memory"},{id:"describe_num",title:"df.describe()",sub:"Numerical Stats"},{id:"describe_cat",title:"describe(include='obj')",sub:"Categorical Stats"}].map(r=>e.jsxs("button",{onClick:()=>m(r.id),className:`p-3 rounded-xl border text-left transition ${n===r.id?"bg-teal-500/20 border-teal-400 text-teal-200 shadow-md shadow-teal-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-mono font-bold text-xs",children:r.title}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:r.sub})]},r.id))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl",children:[(n==="head"||n==="tail")&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-sm font-bold text-teal-300",children:["Output of: ",e.jsxs("code",{className:"font-mono text-cyan-300",children:["df.",n,"(4)"]})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-400 font-mono rounded",children:"Showing 4 of 8 rows"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Index"}),e.jsx("th",{className:"p-2 text-teal-400 font-bold",children:"StudentID"}),e.jsx("th",{className:"p-2 text-cyan-400 font-bold",children:"Name"}),e.jsx("th",{className:"p-2 text-indigo-400 font-bold",children:"Locality"}),e.jsx("th",{className:"p-2 text-amber-400 font-bold",children:"Age"}),e.jsx("th",{className:"p-2 text-emerald-400 font-bold",children:"Study_Hours"}),e.jsx("th",{className:"p-2 text-rose-400 font-bold",children:"Score"})]})}),e.jsx("tbody",{children:(n==="head"?k.slice(0,4):k.slice(4)).map((r,o)=>e.jsxs("tr",{className:"border-b border-slate-900 hover:bg-slate-900/60 transition",children:[e.jsx("td",{className:"p-2.5 text-slate-600 font-mono text-left",children:n==="head"?o:o+4}),e.jsx("td",{className:"p-2.5 text-slate-300",children:r.id}),e.jsx("td",{className:"p-2.5 text-teal-300 font-sans font-semibold",children:r.name}),e.jsx("td",{className:"p-2.5 text-indigo-300",children:r.locality}),e.jsx("td",{className:"p-2.5 text-amber-300",children:r.age}),e.jsx("td",{className:"p-2.5 text-emerald-300 font-bold",children:r.hours}),e.jsx("td",{className:"p-2.5 text-rose-300 font-bold",children:r.score})]},r.id))})]})})]}),n==="info"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h4",{className:"text-sm font-bold text-cyan-300",children:["Terminal Output of: ",e.jsx("code",{className:"font-mono text-teal-300",children:"df.info(memory_usage='deep')"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1 overflow-x-auto",children:[e.jsx("p",{className:"text-slate-400",children:"<class 'pandas.core.frame.DataFrame'>"}),e.jsx("p",{className:"text-slate-400",children:"RangeIndex: 8 entries, 0 to 7"}),e.jsx("p",{className:"text-slate-400",children:"Data columns (total 7 columns):"}),e.jsx("p",{className:"text-slate-500",children:" #   Column       Non-Null Count  Dtype"}),e.jsx("p",{className:"text-slate-500",children:"---  ------       --------------  -----"}),e.jsx("p",{className:"text-emerald-400",children:" 0   StudentID    8 non-null     int64"}),e.jsx("p",{className:"text-emerald-400",children:" 1   Name         8 non-null     object"}),e.jsx("p",{className:"text-emerald-400",children:" 2   Locality     8 non-null     object"}),e.jsx("p",{className:"text-emerald-400",children:" 3   Age          8 non-null     int64"}),e.jsx("p",{className:"text-emerald-400",children:" 4   Study_Hours  8 non-null     float64"}),e.jsx("p",{className:"text-emerald-400",children:" 5   Score        8 non-null     int64"}),e.jsx("p",{className:"text-emerald-400",children:" 6   Passed       8 non-null     bool"}),e.jsx("p",{className:"text-slate-400 pt-2",children:"dtypes: bool(1), float64(1), int64(3), object(2)"}),e.jsx("p",{className:"text-teal-300",children:"memory usage: 1.4 KB"})]})]}),n==="describe_num"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-sm font-bold text-amber-300",children:["Numerical 5-Number Summary: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"df.describe()"})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-400 font-mono rounded",children:"Quantiles & Spread"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Stat"}),e.jsx("th",{className:"p-2 text-amber-400 font-bold",children:"Age"}),e.jsx("th",{className:"p-2 text-emerald-400 font-bold",children:"Study_Hours"}),e.jsx("th",{className:"p-2 text-rose-400 font-bold",children:"Score"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-900",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"count"}),e.jsx("td",{className:"p-2 text-slate-200",children:"8.00"}),e.jsx("td",{className:"p-2 text-slate-200",children:"8.00"}),e.jsx("td",{className:"p-2 text-slate-200",children:"8.00"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"mean"}),e.jsx("td",{className:"p-2 text-amber-300",children:"22.50"}),e.jsx("td",{className:"p-2 text-emerald-300",children:"11.81"}),e.jsx("td",{className:"p-2 text-rose-300",children:"84.38"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"std"}),e.jsx("td",{className:"p-2 text-slate-300",children:"1.60"}),e.jsx("td",{className:"p-2 text-slate-300",children:"2.62"}),e.jsx("td",{className:"p-2 text-slate-300",children:"7.84"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"min"}),e.jsx("td",{className:"p-2 text-slate-200",children:"20.00"}),e.jsx("td",{className:"p-2 text-slate-200",children:"8.00"}),e.jsx("td",{className:"p-2 text-slate-200",children:"72.00"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"25% (Q1)"}),e.jsx("td",{className:"p-2 text-slate-300",children:"21.75"}),e.jsx("td",{className:"p-2 text-slate-300",children:"9.75"}),e.jsx("td",{className:"p-2 text-slate-300",children:"79.00"})]}),e.jsxs("tr",{className:"bg-slate-900/40",children:[e.jsx("td",{className:"p-2 text-cyan-400 text-left font-bold",children:"50% (Median)"}),e.jsx("td",{className:"p-2 text-cyan-300 font-bold",children:"22.50"}),e.jsx("td",{className:"p-2 text-cyan-300 font-bold",children:"12.00"}),e.jsx("td",{className:"p-2 text-cyan-300 font-bold",children:"86.00"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"75% (Q3)"}),e.jsx("td",{className:"p-2 text-slate-300",children:"23.25"}),e.jsx("td",{className:"p-2 text-slate-300",children:"13.38"}),e.jsx("td",{className:"p-2 text-slate-300",children:"89.50"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"max"}),e.jsx("td",{className:"p-2 text-slate-200",children:"25.00"}),e.jsx("td",{className:"p-2 text-slate-200",children:"15.00"}),e.jsx("td",{className:"p-2 text-slate-200",children:"95.00"})]})]})]})})]}),n==="describe_cat"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-sm font-bold text-indigo-300",children:["Categorical Summary: ",e.jsx("code",{className:"font-mono text-cyan-300",children:"df.describe(include=['object'])"})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-400 font-mono rounded",children:"Mode & Unique Counts"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Stat"}),e.jsx("th",{className:"p-2 text-teal-400 font-bold",children:"Name"}),e.jsx("th",{className:"p-2 text-indigo-400 font-bold",children:"Locality"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-900",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"count"}),e.jsx("td",{className:"p-2 text-slate-200",children:"8"}),e.jsx("td",{className:"p-2 text-slate-200",children:"8"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"unique"}),e.jsx("td",{className:"p-2 text-teal-300",children:"8"}),e.jsx("td",{className:"p-2 text-indigo-300",children:"6"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"top (Mode)"}),e.jsx("td",{className:"p-2 text-slate-300",children:"Debangshu"}),e.jsx("td",{className:"p-2 text-indigo-200 font-bold",children:"Barrackpore"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-slate-500 text-left font-bold",children:"freq"}),e.jsx("td",{className:"p-2 text-slate-300",children:"1"}),e.jsx("td",{className:"p-2 text-indigo-200 font-bold",children:"3"})]})]})]})})]})]})]}),l==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:w.map(r=>e.jsxs("button",{onClick:()=>p(r.id),className:`p-4 rounded-xl border text-left transition-all ${c===r.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:r.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:r.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:r.summary})]},r.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:s.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:s.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Data Inspection Suite"})]}),e.jsx(b,{fileModule:s.code,title:s.fileName})]})]}),l==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(g,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Before writing a single line of feature engineering or machine learning code, you must intimately understand your dataset's shape, missingness, and distribution. Always run df.info() to spot nulls, df.describe() to detect outlier anomalies, and df.sample() to inspect unbiased random records."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(N,{content:H})]})]}),l==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(y,{questions:W})})]})},pe=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),G=`"""\r
01_single_and_multi_column_selection.py\r
=======================================\r
Topic: Column Selection in Pandas: Single Series vs Multi-Column DataFrames\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS COLUMN SELECTION: SINGLE VS MULTI-COLUMN")\r
    print("=" * 70)\r
\r
    # 5 students from Barrackpore machine learning batch\r
    df = pd.DataFrame({\r
        "RollNo": [101, 102, 103, 104, 105],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata"],\r
        "Math": [85, 92, 65, 88, 78],\r
        "Science": [90, 95, 70, 85, 80],\r
        "Passed": [True, True, True, True, True]\r
    })\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. Single Bracket -> Returns 1D Series\r
    s_math = df["Math"]\r
    print("\\n1. Single Bracket df['Math']:")\r
    print(f"   Type: {type(s_math).__name__}, Shape: {s_math.shape}")\r
    print(s_math)\r
\r
    # 2. Double Bracket -> Returns 2D DataFrame (Single Column)\r
    df_math = df[["Math"]]\r
    print("\\n2. Double Bracket df[['Math']]:")\r
    print(f"   Type: {type(df_math).__name__}, Shape: {df_math.shape}")\r
    print(df_math)\r
\r
    # 3. Multi-Column Feature Matrix Extraction: df[['Name', 'Math', 'Science']]\r
    feature_subset = df[["Name", "Math", "Science"]]\r
    print("\\n3. Multi-Column Feature Subset df[['Name', 'Math', 'Science']]:")\r
    print(f"   Shape: {feature_subset.shape}")\r
    print(feature_subset)\r
\r
if __name__ == "__main__":\r
    main()\r
`,V=`"""\r
02_dot_notation_vs_bracket_notation.py\r
======================================\r
Topic: Dot Notation (df.col) vs Bracket Notation (df['col']) & Name Collisions\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("DOT NOTATION VS BRACKET NOTATION & METHOD NAME COLLISIONS")\r
    print("=" * 70)\r
\r
    # DataFrame with tricky column names (spaces, method collisions)\r
    df = pd.DataFrame({\r
        "Student Name": ["Debangshu", "Susmita", "Swadeep"],\r
        "count": [10, 20, 30],         # Collides with df.count() method!\r
        "shape": ["2D", "2D", "2D"],   # Collides with df.shape attribute!\r
        "Score_INR": [8500, 9200, 6500]\r
    })\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. Accessing Column with Spaces: Bracket Notation ONLY\r
    # df.Student Name -> SyntaxError!\r
    print("\\n1. Column with Spaces (df['Student Name']):")\r
    print(df["Student Name"])\r
\r
    # 2. Method Collision Trap (e.g. column named 'count'):\r
    # df.count -> Returns the bound method <bound method DataFrame.count ...>, NOT the column!\r
    print("\\n2. Method Name Collision Trap ('count'):")\r
    print("   df.count (WRONG - returns method pointer):", type(df.count))\r
    print("   df['count'] (CORRECT - returns Series):\\n", df["count"])\r
\r
    # 3. Dynamic Column Selection via Variables\r
    target_var = "Score_INR"\r
    # df.target_var -> Looks for literal column named 'target_var' and fails!\r
    print(f"\\n3. Dynamic Variable Access (df[target_var]):\\n", df[target_var])\r
\r
    print("\\n-> Best Practice Rule: ALWAYS use Bracket Notation (df['col']) in production code!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Q=`"""\r
03_select_dtypes_and_filter_regex.py\r
====================================\r
Topic: Programmatic Column Filtering: select_dtypes() and filter(like/regex)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("PROGRAMMATIC COLUMN SELECTION: select_dtypes() & filter()")\r
    print("=" * 70)\r
\r
    # Complex ML Tabular DataFrame with mixed data types\r
    df = pd.DataFrame({\r
        "StudentID": [101, 102, 103],\r
        "Student_Name": ["Debangshu", "Susmita", "Swadeep"],\r
        "City_Name": ["Barrackpore", "Shyamnagar", "Ichapur"],\r
        "Exam_Math_Score": [85.5, 92.0, 65.0],\r
        "Exam_Sci_Score": [90.0, 95.5, 70.0],\r
        "Is_Merit": [True, True, False]\r
    })\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. df.select_dtypes(include='number') -> Selects all int/float columns for ML model\r
    num_df = df.select_dtypes(include="number")\r
    print("\\n1. All Numeric Columns (df.select_dtypes(include='number')):\\n", num_df)\r
\r
    # 2. df.select_dtypes(include='object') -> Selects all string columns for Label/OneHot Encoding\r
    cat_df = df.select_dtypes(include="object")\r
    print("\\n2. All Categorical / Text Columns (df.select_dtypes(include='object')):\\n", cat_df)\r
\r
    # 3. df.filter(like='Score') -> Matches substring 'Score'\r
    score_df = df.filter(like="Score")\r
    print("\\n3. Columns containing 'Score' (df.filter(like='Score')):\\n", score_df)\r
\r
    # 4. df.filter(regex=r'_Name$') -> Matches column names ending with '_Name'\r
    name_df = df.filter(regex=r"_Name$")\r
    print("\\n4. Columns ending with '_Name' (df.filter(regex=r'_Name$')):\\n", name_df)\r
\r
if __name__ == "__main__":\r
    main()\r
`,X="========================================================================\r\nTOPIC 7 NOTE: SELECTING COLUMNS IN PANDAS\r\nInstructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r\n========================================================================\r\n\r\n1. SINGLE VS MULTI-COLUMN EXTRACTION\r\n------------------------------------\r\n- Single Bracket `df['Column']`:\r\n  Returns a 1D `pd.Series`. Use when extracting a single target vector $y$ for machine learning.\r\n- Double Bracket `df[['Column']]`:\r\n  Returns a 2D `pd.DataFrame` containing a single column.\r\n- Multiple Columns `df[['Col1', 'Col2', 'Col3']]`:\r\n  Returns a 2D `pd.DataFrame` containing the specified subset of columns in the exact order requested. Use when preparing feature matrix $X$.\r\n\r\n2. DOT NOTATION VS BRACKET NOTATION\r\n------------------------------------\r\n- Dot Notation (`df.column_name`):\r\n  * Allowed only when column names are valid Python identifiers (no spaces, no symbols).\r\n  * Dangerous Traps:\r\n    1. Method Name Collisions: If a column is named `count`, `shape`, `min`, `max`, or `index`, `df.count` accesses the DataFrame method, NOT the column data!\r\n    2. Dynamic Access: Cannot access columns stored in Python variables (`df.var_name` searches for a literal column named 'var_name').\r\n    3. Creating New Columns: `df.new_col = ...` fails to create a new column on the DataFrame.\r\n- Golden Rule: Always use Bracket Notation (`df['column_name']`) in production code.\r\n\r\n3. PROGRAMMATIC COLUMN FILTERING\r\n---------------------------------\r\n- By Data Type (`df.select_dtypes`):\r\n  * `df.select_dtypes(include='number')`: Selects `int64`, `float64`, etc.\r\n  * `df.select_dtypes(include=['object', 'category'])`: Selects text and categorical features for encoding.\r\n- By Name Patterns (`df.filter`):\r\n  * Substring match: `df.filter(like='Price')`.\r\n  * Regular Expression: `df.filter(regex=r'^Sales_2026')`.\r\n",K=[{id:1,question:"If a DataFrame has a column named 'shape', why does accessing it as `df.shape` fail to return the column data Series?",options:["Because `df.shape` is a built-in DataFrame attribute that returns a tuple of (n_rows, n_cols), which shadows the column name.","Because 'shape' is a forbidden column name in Pandas.","Because dot notation only works on numeric data.","Because Pandas requires uppercase column names."],correctAnswer:0,explanation:"Built-in DataFrame methods and attributes (like `shape`, `count`, `values`, `index`) take precedence over column names when using dot notation. You must use `df['shape']`."},{id:2,question:"How can you select all numerical columns (int64, float64) from a DataFrame `df` containing 50 mixed columns to pass into a Scikit-Learn scaler?",options:["`df.select_dtypes(include='number')` or `df.select_dtypes(include=['int64', 'float64'])`","`df.get_numbers()`","`df.filter(dtype='numeric')`","`df.numeric_columns()`"],correctAnswer:0,explanation:"`df.select_dtypes(include='number')` automatically subsets all integer and floating-point columns without manual column name listing."},{id:3,question:"What is the return type of `df[['Age', 'Salary']]` versus `df['Salary']`?",options:["`df[['Age', 'Salary']]` returns a 2D DataFrame, while `df['Salary']` returns a 1D Series.","Both return 2D DataFrames.","Both return 1D Series.","`df[['Age', 'Salary']]` returns a Python list."],correctAnswer:0,explanation:"Passing a list of column names returns a 2D DataFrame subset. Passing a single string key returns a 1D Series."},{id:4,question:"Which Pandas method allows selecting columns matching a specific regular expression pattern (e.g. all columns ending in `_Score`)?",options:["`df.filter(regex=r'_Score$', axis=1)`","`df.match('_Score')`","`df.find_columns('_Score')`","`df.search('_Score')`"],correctAnswer:0,explanation:"`df.filter(regex=...)` filters column labels along `axis=1` according to regular expression pattern rules."},{id:5,question:"Why does `target_col = 'Price'; df.target_col` raise an AttributeError in Python?",options:["Because dot notation searches for a literal column named `'target_col'`, rather than evaluating the variable's value `'Price'`. Use `df[target_col]` instead.","Because variable names cannot start with lowercase 't'.","Because 'Price' is a reserved keyword in Pandas.","Because Pandas does not support variables."],correctAnswer:0,explanation:"Python dot notation cannot resolve variable names dynamically. To access a column using a variable containing the column name string, you must use bracket notation: `df[target_col]`."}],v=[{id:"part1",fileName:"01_single_and_multi_column_selection.py",title:"1. Single vs Multi-Column Selection",badge:"Bracket Notation",code:G,summary:"Contrasts 1D Series extraction (df['col']) with 2D DataFrame multi-column feature subsets (df[['col1', 'col2']])."},{id:"part2",fileName:"02_dot_notation_vs_bracket_notation.py",title:"2. Dot vs Bracket Notation Traps",badge:"Method Collisions",code:V,summary:"Explains syntax pitfalls with spaces, method collisions (df.count vs df['count']), and dynamic variable lookups."},{id:"part3",fileName:"03_select_dtypes_and_filter_regex.py",title:"3. select_dtypes & Regex filter()",badge:"select_dtypes & regex",code:Q,summary:"Selects numeric/object features automatically for ML pipelines and matches column name patterns via regex filter."}],T=[{key:"StudentID",label:"StudentID",type:"int64",isNum:!0},{key:"Name",label:"Name",type:"object",isNum:!1},{key:"Locality",label:"Locality",type:"object",isNum:!1},{key:"Math_Score",label:"Math_Score",type:"int64",isNum:!0},{key:"Science_Score",label:"Science_Score",type:"int64",isNum:!0},{key:"Passed",label:"Passed",type:"bool",isNum:!1}],D=[{StudentID:101,Name:"Debangshu",Locality:"Barrackpore",Math_Score:85,Science_Score:90,Passed:"True"},{StudentID:102,Name:"Susmita",Locality:"Shyamnagar",Math_Score:92,Science_Score:95,Passed:"True"},{StudentID:103,Name:"Swadeep",Locality:"Ichapur",Math_Score:65,Science_Score:70,Passed:"True"},{StudentID:104,Name:"Tuhina",Locality:"Naihati",Math_Score:88,Science_Score:85,Passed:"True"}],z=()=>{const[l,x]=d.useState("column_studio"),[c,p]=d.useState("part1"),[n,m]=d.useState(["Name","Math_Score","Science_Score"]),s=v.find(t=>t.id===c)||v[0],r=t=>{n.includes(t)?n.length>1&&m(n.filter(a=>a!==t)):m([...n,t])},o=()=>{m(T.filter(t=>t.isNum).map(t=>t.key))},h=()=>{m(T.map(t=>t.key))};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 7 • Column Selection"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Selecting Columns in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master column extraction workflows: single bracket Series ",e.jsx("code",{className:"text-teal-300 font-mono",children:"df['col']"}),", multi-column feature subsets ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"df[['c1', 'c2']]"}),", dot notation pitfalls, and automated type selection via ",e.jsx("code",{className:"text-amber-300 font-mono",children:"select_dtypes()"}),"."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"column_studio",label:"Interactive Column Studio",icon:"📐"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(t=>e.jsxs("button",{onClick:()=>x(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${l===t.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:t.icon}),t.label]},t.id))})]}),l==="column_studio"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider",children:"1. Select Columns to Include in Feature Subset:"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:o,className:"px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-mono font-bold transition",children:"⚡ df.select_dtypes('number')"}),e.jsx("button",{onClick:h,className:"px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-mono transition",children:"Select All"})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-slate-800",children:T.map(t=>{const a=n.includes(t.key);return e.jsxs("button",{onClick:()=>r(t.key),className:`p-3 rounded-xl border text-left transition ${a?"bg-teal-500/20 border-teal-400 text-teal-200 shadow-md shadow-teal-500/10":"bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300"}`,children:[e.jsx("div",{className:"font-mono font-bold text-xs truncate",children:t.label}),e.jsx("div",{className:"text-[10px] text-slate-400 font-mono mt-0.5",children:t.type})]},t.key)})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-sm font-bold text-teal-300",children:["Generated DataFrame Feature Matrix: ",e.jsxs("span",{className:"font-mono text-cyan-300",children:["df[",JSON.stringify(n),"]"]})]}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-300 font-mono rounded",children:["Shape: (",D.length,", ",n.length,")"]})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Index"}),n.map(t=>e.jsx("th",{className:"p-2 text-teal-400 font-bold",children:t},t))]})}),e.jsx("tbody",{children:D.map((t,a)=>e.jsxs("tr",{className:"border-b border-slate-900 hover:bg-slate-900/60 transition",children:[e.jsx("td",{className:"p-2.5 text-slate-600 font-mono text-left",children:a}),n.map(i=>e.jsx("td",{className:"p-2.5 text-slate-200 bg-slate-900/40",children:t[i]},i))]},a))})]})}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 font-mono",children:["Python Extraction:"," ",e.jsxs("span",{className:"text-teal-300 font-bold",children:["X = df[",JSON.stringify(n),"].to_numpy()"]})]})]})]}),l==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:v.map(t=>e.jsxs("button",{onClick:()=>p(t.id),className:`p-4 rounded-xl border text-left transition-all ${c===t.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:t.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:t.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:s.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:s.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Column Selection Suite"})]}),e.jsx(b,{fileModule:s.code,title:s.fileName})]})]}),l==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(g,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"When preparing feature matrix X and target vector y for machine learning models, always remember: single brackets df['target'] return a 1D Series (ideal for target y), while double brackets df[['f1', 'f2']] return a 2D DataFrame (required for feature matrix X). And never use dot notation for columns named count or shape!"}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(N,{content:X})]})]}),l==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(y,{questions:K})})]})},he=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"})),Y=`"""\r
01_loc_label_based_indexing.py\r
==============================\r
Topic: Label-Based Indexing with df.loc[] (Explicit Labels & Slicing)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS df.loc[]: LABEL-BASED INDEXING")\r
    print("=" * 70)\r
\r
    # 4 students indexed by their Student Enrollment Code\r
    df = pd.DataFrame({\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
        "City": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati"],\r
        "Math": [85, 92, 65, 88],\r
        "Science": [90, 95, 70, 85]\r
    }, index=["BP_101", "BP_102", "BP_103", "BP_104"])\r
\r
    print("Master DataFrame (String Index):\\n", df)\r
\r
    # 1. Single Row Access by Label -> Returns 1D Series\r
    row_susmita = df.loc["BP_102"]\r
    print("\\n1. Single Row df.loc['BP_102']:\\n", row_susmita)\r
\r
    # 2. Specific Cell Access: df.loc[row_label, col_label]\r
    math_debangshu = df.loc["BP_101", "Math"]\r
    print(f"\\n2. Specific Cell df.loc['BP_101', 'Math']: {math_debangshu}")\r
\r
    # 3. Label-Based Slicing: df.loc['BP_101':'BP_103', :]\r
    # CRITICAL RULE: In df.loc[], the slice stop endpoint IS INCLUSIVE!\r
    # ('BP_103' IS INCLUDED in the result)\r
    slice_inclusive = df.loc["BP_101":"BP_103", ["Name", "Math"]]\r
    print("\\n3. Label Slicing df.loc['BP_101':'BP_103'] (Endpoint INCLUSIVE!):\\n", slice_inclusive)\r
\r
    # 4. Conditional Filtering via loc: df.loc[condition, columns]\r
    # In ML, this is standard for modifying subsets in place without SettingWithCopyWarning\r
    merit_students = df.loc[df["Math"] >= 85, ["Name", "Math", "Science"]]\r
    print("\\n4. Conditional Filtering df.loc[df['Math'] >= 85, ...]:\\n", merit_students)\r
\r
if __name__ == "__main__":\r
    main()\r
`,J=`"""\r
02_iloc_integer_positional_indexing.py\r
======================================\r
Topic: Integer Positional Indexing with df.iloc[] (0-Indexed & Python Slicing)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS df.iloc[]: INTEGER POSITIONAL INDEXING")\r
    print("=" * 70)\r
\r
    df = pd.DataFrame({\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
        "City": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati"],\r
        "Math": [85, 92, 65, 88],\r
        "Science": [90, 95, 70, 85]\r
    }, index=["BP_101", "BP_102", "BP_103", "BP_104"])\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. Single Row by Integer Offset: df.iloc[0] (First row)\r
    first_row = df.iloc[0]\r
    print("\\n1. First Row df.iloc[0]:\\n", first_row)\r
\r
    # 2. Specific Cell by Coordinates: df.iloc[row_idx, col_idx]\r
    # Row 1 (Susmita), Col 2 (Math)\r
    susmita_math = df.iloc[1, 2]\r
    print(f"\\n2. Specific Cell df.iloc[1, 2] (Row 1, Col 2): {susmita_math}")\r
\r
    # 3. Positional Slicing: df.iloc[0:2, 0:3]\r
    # CRITICAL RULE: In df.iloc[], the slice stop endpoint is EXCLUSIVE (like standard Python slices)!\r
    # 0:2 selects row 0 and row 1 ONLY (row 2 is excluded)\r
    slice_exclusive = df.iloc[0:2, 0:3]\r
    print("\\n3. Positional Slicing df.iloc[0:2, 0:3] (Endpoint EXCLUSIVE!):\\n", slice_exclusive)\r
\r
    # 4. Negative Indexing (Last Row / Last Column)\r
    last_row_last_col = df.iloc[-1, -1]\r
    print(f"\\n4. Negative Indexing df.iloc[-1, -1] (Bottom-Right cell): {last_row_last_col}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Z=`"""\r
03_loc_vs_iloc_slicing_comparison.py\r
====================================\r
Topic: Side-by-Side Comparison: loc vs iloc on Integer-Indexed DataFrames\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("CRITICAL COMPARISON: loc VS iloc ON INTEGER INDEXED DATAFRAMES")\r
    print("=" * 70)\r
\r
    # Shuffled integer index (simulating sampled or filtered ML data)\r
    df_shuffled = pd.DataFrame({\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
        "Score": [88, 95, 72, 91]\r
    }, index=[10, 20, 30, 40])\r
\r
    print("Shuffled Integer-Indexed DataFrame:\\n", df_shuffled)\r
\r
    # 1. Single Key Access:\r
    # df.loc[10] looks for label 10 -> Returns Debangshu\r
    # df.iloc[0] looks for 0th row in memory -> Returns Debangshu\r
    # df.iloc[10] -> IndexError! (There are only 4 rows)\r
    print("\\n1. Single Index Lookup:")\r
    print("   df.loc[10]  (Looks for LABEL 10)  :", df_shuffled.loc[10]["Name"])\r
    print("   df.iloc[0]  (Looks for POSITION 0):", df_shuffled.iloc[0]["Name"])\r
\r
    # 2. Slicing Differences:\r
    # df.loc[10:30] includes labels 10, 20, 30 (3 rows, endpoint INCLUSIVE)\r
    # df.iloc[0:2]  includes positions 0 and 1 (2 rows, endpoint EXCLUSIVE)\r
    print("\\n2. Slicing Comparison:")\r
    print("   df.loc[10:30] (INCLUSIVE):\\n", df_shuffled.loc[10:30])\r
    print("\\n   df.iloc[0:2] (EXCLUSIVE):\\n", df_shuffled.iloc[0:2])\r
\r
    # 3. Avoiding SettingWithCopyWarning in ML:\r
    # Always use df.loc[mask, 'col'] = new_val instead of chained indexing df[mask]['col'] = new_val!\r
    df_shuffled.loc[df_shuffled["Score"] < 80, "Score"] = 75  # Grace boost\r
    print("\\n3. In-Place Update via loc[mask, 'col']:\\n", df_shuffled)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=`========================================================================\r
TOPIC 8 NOTE: SELECTING ROWS WITH loc[] AND iloc[]\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. THE FUNDAMENTAL DIFFERENCE: loc VS iloc\r
------------------------------------------\r
- \`df.loc[row_indexer, column_indexer]\`:\r
  * LABEL-BASED access.\r
  * Searches by explicit index label strings or integers (e.g. \`'BP_101'\`, \`10\`, \`'Name'\`).\r
  * Endpoint Inclusivity: Slices \`loc['A':'C']\` INCLUDE the stop label \`'C'\`!\r
  * Accepts Boolean condition series: \`df.loc[df['Age'] > 18, ['Name', 'Score']]\`.\r
\r
- \`df.iloc[row_indexer, column_indexer]\`:\r
  * INTEGER POSITIONAL access (0-based array coordinates).\r
  * Searches strictly by numeric position in memory (0, 1, 2, ..., N-1).\r
  * Endpoint Inclusivity: Slices \`iloc[0:3]\` are EXCLUSIVE of stop index 3 (only returns rows 0, 1, 2).\r
  * Supports Python negative indexing: \`df.iloc[-1, -1]\`.\r
\r
2. SUMMARY CHEAT SHEET\r
-----------------------\r
| Feature | \`df.loc[]\` | \`df.iloc[]\` |\r
| :--- | :--- | :--- |\r
| Access Mechanism | Index Labels & Column Names | Integer Positional Coordinates (0..N-1) |\r
| Slice Stop Endpoint | **INCLUSIVE** of endpoint | **EXCLUSIVE** of endpoint (standard Python) |\r
| Boolean Masking | Supported (\`df.loc[mask, :]\`) | Requires boolean array/list matching shape |\r
| Negative Integers | Treated as literal index label \`-1\` | Refers to last row/column |\r
\r
3. PREVENTING SettingWithCopyWarning\r
-------------------------------------\r
- Anti-Pattern (Chained Indexing):\r
  \`df[df['Score'] > 80]['Passed'] = True\`  # Raises SettingWithCopyWarning, may fail silently!\r
- Best Practice Pattern:\r
  \`df.loc[df['Score'] > 80, 'Passed'] = True\`  # Safe, explicit, in-place modification.\r
`,te=[{id:1,question:"What is the crucial difference in endpoint inclusivity between `df.loc[0:3]` and `df.iloc[0:3]` for a DataFrame with default 0-indexed integers?",options:["`df.loc[0:3]` includes label 3 (returning 4 rows: 0, 1, 2, 3), whereas `df.iloc[0:3]` excludes position 3 (returning 3 rows: 0, 1, 2).","`df.iloc[0:3]` includes 4 rows, while `df.loc[0:3]` includes 3 rows.","Both return identical 3 rows.","Both return identical 4 rows."],correctAnswer:0,explanation:"`loc` is label-based and always includes the stop label in slices. `iloc` is integer position-based and follows standard Python slice rules where the stop position is excluded."},{id:2,question:"Given a DataFrame with custom row index `['A', 'B', 'C', 'D']`, how do you access the value in the 2nd row (index 'B') and 3rd column (named 'Score') using `loc` and `iloc`?",options:["`df.loc['B', 'Score']` and `df.iloc[1, 2]`","`df.loc[1, 2]` and `df.iloc['B', 'Score']`","`df.loc[2, 3]` and `df.iloc['B', 'Score']`","`df.get('B', 2)`"],correctAnswer:0,explanation:"`loc` takes the row label `'B'` and column label `'Score'`. `iloc` takes 0-based integer coordinates: 2nd row is index `1`, and 3rd column is index `2`."},{id:3,question:"Why should you use `df.loc[condition, 'Column'] = value` instead of chained indexing `df[condition]['Column'] = value` to update values in a DataFrame?",options:["Chained indexing triggers a `SettingWithCopyWarning` because it might operate on a temporary memory copy, potentially failing to mutate the original DataFrame.","Because `df.loc` is 100 times slower.","Because chained indexing only works on integers.","Because `df.loc` automatically saves to disk."],correctAnswer:0,explanation:"Chained indexing creates ambiguity about whether a view or copy was returned. `df.loc` guarantees direct in-place modification of the underlying memory buffer."},{id:4,question:"How can you extract the very last row and the very last column of a DataFrame of unknown size using `iloc`?",options:["`df.iloc[-1, -1]`","`df.loc[-1, -1]`","`df.iloc[end, end]`","`df.last()`"],correctAnswer:0,explanation:"`iloc` supports Python negative indexing where `-1` represents the last item along that axis."},{id:5,question:"If a DataFrame has index `[100, 200, 300]`, what will `df.iloc[100]` raise?",options:["`IndexError: single positional indexer is out-of-bounds` (because there are only 3 rows, positions 0, 1, 2).","It returns the row with index 100.","It returns NaN.","It creates 97 empty rows."],correctAnswer:0,explanation:"`iloc` searches by 0-based array position (0, 1, 2), not by label. Since position 100 does not exist in a 3-row array, an `IndexError` is raised. To search for label 100, use `df.loc[100]`."}],C=[{id:"part1",fileName:"01_loc_label_based_indexing.py",title:"1. Label-Based Access (df.loc[])",badge:"loc[] Labels",code:Y,summary:"Accesses rows/cells via explicit string/integer labels, demonstrates endpoint-inclusive slicing, and conditional filtering."},{id:"part2",fileName:"02_iloc_integer_positional_indexing.py",title:"2. Positional Access (df.iloc[])",badge:"iloc[] Offsets",code:J,summary:"Selects rows/columns by 0-based memory coordinates, endpoint-exclusive slices (0:2), and negative indexing (iloc[-1, -1])."},{id:"part3",fileName:"03_loc_vs_iloc_slicing_comparison.py",title:"3. loc vs iloc on Integer Indices",badge:"loc vs iloc Traps",code:Z,summary:"Resolves label vs position confusion on non-sequential integer indices and avoids SettingWithCopyWarning in ML pipelines."}],f=[{label:"BP_101",pos:0,name:"Debangshu",city:"Barrackpore",math:85,sci:90},{label:"BP_102",pos:1,name:"Susmita",city:"Shyamnagar",math:92,sci:95},{label:"BP_103",pos:2,name:"Swadeep",city:"Ichapur",math:65,sci:70},{label:"BP_104",pos:3,name:"Tuhina",city:"Naihati",math:88,sci:85}],ae=()=>{const[l,x]=d.useState("indexer_studio"),[c,p]=d.useState("part1"),[n,m]=d.useState("loc"),[s,r]=d.useState(1),[o,h]=d.useState("math"),t=C.find(i=>i.id===c)||C[0],a={name:0,city:1,math:2,sci:3};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 8 • Row Indexing"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Selecting Rows with loc[] and iloc[]"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master the exact differences between Label-Based ",e.jsx("code",{className:"text-teal-300 font-mono",children:"df.loc[]"})," (endpoint inclusive) and Integer-Positional ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"df.iloc[]"})," (endpoint exclusive), avoiding SettingWithCopyWarning during ML feature updates."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"indexer_studio",label:"Interactive loc vs iloc Studio",icon:"🎯"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(i=>e.jsxs("button",{onClick:()=>x(i.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${l===i.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:i.icon}),i.label]},i.id))})]}),l==="indexer_studio"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider",children:"1. Select Indexer Method:"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>m("loc"),className:`px-4 py-2 rounded-xl border text-xs font-mono font-bold transition ${n==="loc"?"bg-teal-500 border-teal-400 text-slate-950 shadow-md shadow-teal-500/20":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"df.loc[] (Label-Based)"}),e.jsx("button",{onClick:()=>m("iloc"),className:`px-4 py-2 rounded-xl border text-xs font-mono font-bold transition ${n==="iloc"?"bg-cyan-500 border-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"df.iloc[] (Integer Positional)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs text-slate-400 block mb-1 font-mono",children:["Select Row: ",n==="loc"?`Label '${f[s].label}'`:`Position ${s}`]}),e.jsx("div",{className:"grid grid-cols-4 gap-2",children:f.map((i,u)=>e.jsx("button",{onClick:()=>r(u),className:`p-2 rounded-lg border text-xs font-mono transition ${s===u?"bg-teal-500/20 border-teal-400 text-teal-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400"}`,children:n==="loc"?i.label:`Row ${u}`},i.label))})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs text-slate-400 block mb-1 font-mono",children:["Select Column: ",n==="loc"?`'${o}'`:`Position ${a[o]}`]}),e.jsx("div",{className:"grid grid-cols-4 gap-2",children:["name","city","math","sci"].map(i=>e.jsx("button",{onClick:()=>h(i),className:`p-2 rounded-lg border text-xs font-mono transition ${o===i?"bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400"}`,children:n==="loc"?i:`Col ${a[i]}`},i))})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsx("h4",{className:"text-sm font-bold text-slate-200",children:"Interactive DataFrame Grid (Click any cell to target)"}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Label Index"}),e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Pos"}),e.jsx("th",{className:"p-2 text-teal-400",children:"Name (0)"}),e.jsx("th",{className:"p-2 text-indigo-400",children:"City (1)"}),e.jsx("th",{className:"p-2 text-amber-400",children:"Math (2)"}),e.jsx("th",{className:"p-2 text-rose-400",children:"Sci (3)"})]})}),e.jsx("tbody",{children:f.map((i,u)=>e.jsxs("tr",{className:"border-b border-slate-900",children:[e.jsx("td",{className:"p-2.5 text-cyan-400 font-bold text-left",children:i.label}),e.jsx("td",{className:"p-2.5 text-slate-600 font-mono text-left",children:u}),["name","city","math","sci"].map(_=>{const E=s===u&&o===_;return e.jsx("td",{onClick:()=>{r(u),h(_)},className:`p-2.5 border cursor-pointer transition ${E?"bg-amber-500 border-amber-300 text-slate-950 font-black scale-105 shadow-lg shadow-amber-500/30":s===u?"bg-teal-950/40 border-teal-800/60 text-teal-200":"bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:i[_]},_)})]},i.label))})]})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-teal-300 mb-3",children:"Syntax & Evaluation"}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-500 block text-[11px]",children:"Selected Target Cell:"}),e.jsx("span",{className:"text-emerald-400 text-sm font-bold",children:f[s][o]})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block text-[11px]",children:"Equivalent Python Code:"}),e.jsx("span",{className:"text-amber-300 font-bold block mt-1",children:n==="loc"?`df.loc['${f[s].label}', '${o}']`:`df.iloc[${s}, ${a[o]}]`})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800 text-[11px] text-slate-400",children:n==="loc"?"✓ loc uses explicit row and column labels.":"✓ iloc uses 0-indexed integer array coordinates."})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-teal-950/30 border border-teal-900/60 rounded-xl text-[11px] text-teal-200",children:["📌 Inclusivity Rule: Slices with ",e.jsx("code",{className:"text-white font-mono",children:"loc['A':'C']"})," include 'C'. Slices with ",e.jsx("code",{className:"text-white font-mono",children:"iloc[0:2]"})," stop before index 2!"]})]})]})]}),l==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:C.map(i=>e.jsxs("button",{onClick:()=>p(i.id),className:`p-4 rounded-xl border text-left transition-all ${c===i.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:i.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:i.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:i.summary})]},i.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:t.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:t.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Row Indexing Suite"})]}),e.jsx(b,{fileModule:t.code,title:t.fileName})]})]}),l==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(g,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"The #1 trap that catches beginner data scientists is confusing df.loc[] with df.iloc[]. Remember: loc is for Labels (and is endpoint inclusive), while iloc is for Integer positions (and is endpoint exclusive, just like standard Python range/slices). When updating values conditionally, always use df.loc[condition, 'col'] = value to prevent nasty SettingWithCopyWarnings!"}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(N,{content:ee})]})]}),l==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(y,{questions:te})})]})},ue=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})),ne=`"""\r
01_single_and_compound_boolean_conditions.py\r
============================================\r
Topic: Boolean Filtering: Single Conditions & Compound Bitwise Operators (&, |, ~)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("BOOLEAN FILTERING: SINGLE & COMPOUND CONDITIONS (&, |, ~)")\r
    print("=" * 70)\r
\r
    df = pd.DataFrame({\r
        "StudentID": [101, 102, 103, 104, 105, 106],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore"],\r
        "Math": [85, 92, 65, 88, 78, 90],\r
        "Science": [90, 95, 70, 85, 80, 92]\r
    })\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. Single Boolean Condition\r
    # High achievers in Math (Math >= 85)\r
    math_mask = df["Math"] >= 85\r
    print("\\n1. Boolean Mask (df['Math'] >= 85):\\n", math_mask)\r
    print("\\n   Filtered DataFrame (df[math_mask]):\\n", df[math_mask])\r
\r
    # 2. Compound AND Condition (&) with PARENTHESES:\r
    # Rule: Must wrap each condition in () due to Python bitwise operator precedence!\r
    # Students with Math >= 85 AND Science >= 90\r
    merit_students = df[(df["Math"] >= 85) & (df["Science"] >= 90)]\r
    print("\\n2. Compound AND: df[(df['Math'] >= 85) & (df['Science'] >= 90)]:\\n", merit_students)\r
\r
    # 3. Compound OR Condition (|):\r
    # Students either from Barrackpore OR with Math > 90\r
    or_filter = df[(df["Locality"] == "Barrackpore") | (df["Math"] > 90)]\r
    print("\\n3. Compound OR: (Locality == 'Barrackpore') | (Math > 90):\\n", or_filter)\r
\r
    # 4. NOT / Negation Condition (~):\r
    # Students NOT from Barrackpore\r
    not_barrackpore = df[~(df["Locality"] == "Barrackpore")]\r
    print("\\n4. Negation NOT (~): df[~(df['Locality'] == 'Barrackpore')]:\\n", not_barrackpore)\r
\r
if __name__ == "__main__":\r
    main()\r
`,se=`"""\r
02_isin_between_and_string_filters.py\r
=====================================\r
Topic: Advanced Boolean Convenience Methods: .isin(), .between(), and .str\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("BOOLEAN CONVENIENCE METHODS: .isin(), .between() & .str MATCHING")\r
    print("=" * 70)\r
\r
    df = pd.DataFrame({\r
        "StudentID": [101, 102, 103, 104, 105, 106],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore"],\r
        "Score": [88, 95, 72, 91, 80, 89]\r
    })\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. Membership Filtering: .isin([list])\r
    # Much cleaner than writing (Locality == 'A') | (Locality == 'B')\r
    target_cities = ["Barrackpore", "Shyamnagar"]\r
    isin_df = df[df["Locality"].isin(target_cities)]\r
    print("\\n1. Membership Filter: df[df['Locality'].isin(['Barrackpore', 'Shyamnagar'])]:\\n", isin_df)\r
\r
    # 2. Numerical Interval Filtering: .between(low, high) [Inclusive by default]\r
    # Filter students with scores between 80 and 90\r
    between_df = df[df["Score"].between(80, 90)]\r
    print("\\n2. Interval Filter: df[df['Score'].between(80, 90)]:\\n", between_df)\r
\r
    # 3. String Pattern Matching: .str.startswith(), .str.contains()\r
    # Students whose name starts with 'S'\r
    s_names = df[df["Name"].str.startswith("S")]\r
    print("\\n3. String Filter: df[df['Name'].str.startswith('S')]:\\n", s_names)\r
\r
if __name__ == "__main__":\r
    main()\r
`,re=`"""\r
03_query_method_dynamic_filtering.py\r
====================================\r
Topic: Expressive SQL-like Filtering with df.query() & Variable Substitution (@var)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("EXPRESSIVE FILTERING: df.query() & NUMEXPR ACCELERATION")\r
    print("=" * 70)\r
\r
    df = pd.DataFrame({\r
        "StudentID": [101, 102, 103, 104, 105, 106],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore"],\r
        "Math": [85, 92, 65, 88, 78, 90],\r
        "Science": [90, 95, 70, 85, 80, 92]\r
    })\r
\r
    print("Master DataFrame:\\n", df)\r
\r
    # 1. Basic df.query() syntax (clean, no repeated df['col'] mentions)\r
    query_basic = df.query("Math >= 85 and Science >= 90")\r
    print("\\n1. df.query('Math >= 85 and Science >= 90'):\\n", query_basic)\r
\r
    # 2. Dynamic Variable Injection via @ symbol\r
    min_score = 80\r
    allowed_cities = ["Barrackpore", "Shyamnagar", "Ichapur"]\r
\r
    query_dynamic = df.query("Math >= @min_score and Locality in @allowed_cities")\r
    print(f"\\n2. Dynamic df.query('Math >= @min_score and Locality in @allowed_cities') [min={min_score}]:\\n", query_dynamic)\r
\r
    # 3. String Expressions in query\r
    query_str = df.query("Locality == 'Barrackpore'")\r
    print("\\n3. df.query(\\"Locality == 'Barrackpore'\\"):\\n", query_str)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ie="========================================================================\r\nTOPIC 9 NOTE: BOOLEAN FILTERING IN PANDAS\r\nInstructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r\n========================================================================\r\n\r\n1. BITWISE OPERATORS VS PYTHON KEYWORDS\r\n---------------------------------------\r\n- In Pandas, you MUST use bitwise operators instead of Python logical keywords:\r\n  * Bitwise AND: `&` (NOT `and`)\r\n  * Bitwise OR : `|` (NOT `or`)\r\n  * Bitwise NOT: `~` (NOT `not`)\r\n- Why?\r\n  Python's `and`/`or` evaluate truthiness of the whole object (raising `ValueError: The truth value of a Series is ambiguous`), whereas `&`/`|` perform element-by-element boolean vector operations across the Series.\r\n\r\n2. THE PARENTHESES RULE (Operator Precedence)\r\n----------------------------------------------\r\n- Bitwise `&` and `|` have higher operator precedence than comparison operators like `>=`, `<=`, `==`.\r\n- WRONG: `df[df['A'] > 5 & df['B'] < 10]` evaluates as `5 & df['B']` first!\r\n- CORRECT: `df[(df['A'] > 5) & (df['B'] < 10)]`. Always wrap each condition in parentheses!\r\n\r\n3. CONVENIENCE FILTERING METHODS\r\n---------------------------------\r\n- Membership: `df[df['Category'].isin(['A', 'B', 'C'])]`\r\n- Range/Interval: `df[df['Age'].between(18, 65)]` (inclusive bounds by default).\r\n- String Matching: `df[df['Name'].str.contains('Roy', case=False, na=False)]`.\r\n- Null Filtering: `df[df['Income'].isna()]` or `df[df['Income'].notna()]`.\r\n\r\n4. SQL-STYLE FILTERING WITH df.query()\r\n--------------------------------------\r\n- Syntax: `df.query('Age >= 18 and City in @approved_cities')`\r\n- Advantages:\r\n  1. Cleaner, highly readable code (avoids typing `df[...]` repeatedly).\r\n  2. Uses `NumExpr` engine under the hood for faster evaluation on large datasets without intermediate memory allocations.\r\n  3. Uses `@variable_name` to refer to Python variables inside query strings.\r\n",le=[{id:1,question:"Why does writing `df[df['A'] > 10 and df['B'] < 20]` raise a ValueError: 'The truth value of a Series is ambiguous'?",options:["Because Python's `and` keyword attempts to evaluate the boolean truth of the entire Series object as a single boolean, rather than performing element-wise comparison; you must use `&` with parentheses.","Because 'and' is only allowed in SQL queries.","Because 10 is less than 20.","Because Pandas requires uppercase 'AND'."],correctAnswer:0,explanation:"Python logical keywords (`and`, `or`, `not`) evaluate whole objects in boolean contexts. In Pandas, element-wise vectorized logical operations require bitwise operators (`&`, `|`, `~`) enclosed in parentheses: `(df['A'] > 10) & (df['B'] < 20)`."},{id:2,question:"Why are parentheses mandatory when combining multiple conditions with `&` or `|` (e.g. `df[(df['Age'] >= 18) & (df['Score'] > 80)]`)?",options:["Because in Python's operator precedence table, bitwise `&` has higher precedence than `>=` and `>`, which would cause `18 & df['Score']` to be evaluated first without parentheses.","Because parentheses convert the data into a tuple.","Because Pandas syntax is based on Lisp.","They are not mandatory, just stylistic."],correctAnswer:0,explanation:"In Python, bitwise `&` binds tighter than comparison operators (`>=`, `<`, `==`). Without parentheses, Python evaluates `18 & df['Score']` first, causing a TypeError."},{id:3,question:"Which method is the most concise and idiomatic way to filter rows where the 'Locality' column matches any city in a list `['Barrackpore', 'Shyamnagar', 'Ichapur']`?",options:["`df[df['Locality'].isin(['Barrackpore', 'Shyamnagar', 'Ichapur'])]`","`df[df['Locality'] == ['Barrackpore', 'Shyamnagar', 'Ichapur']]`","`df[df['Locality'].in_list(['Barrackpore', 'Shyamnagar', 'Ichapur'])]`","`df[df['Locality'].matches(['Barrackpore', 'Shyamnagar', 'Ichapur'])]`"],correctAnswer:0,explanation:"The `.isin()` method tests membership of each element in a collection, producing a boolean mask cleanly without chaining multiple `|` conditions."},{id:4,question:"How do you reference an external Python variable `threshold = 85` inside a `df.query()` string?",options:["`df.query('Score >= @threshold')`","`df.query('Score >= $threshold')`","`df.query('Score >= threshold')`","`df.query('Score >= {threshold}')`"],correctAnswer:0,explanation:"The `@` prefix in `df.query()` references environment variables in the local Python scope."},{id:5,question:"What does `df[~df['Passed']]` do?",options:["Inverts the boolean mask of 'Passed', selecting all rows where 'Passed' is False.","Sorts the 'Passed' column.","Deletes the 'Passed' column.","Calculates the bitwise square root of 'Passed'."],correctAnswer:0,explanation:"The tilde `~` operator is the element-wise bitwise NOT operator, inverting True to False and False to True."}],I=[{id:"part1",fileName:"01_single_and_compound_boolean_conditions.py",title:"1. Compound Bitwise Filtering (&, |, ~)",badge:"&, |, ~ Operators",code:ne,summary:"Demonstrates single/compound boolean masks, parentheses precedence rules, and bitwise NOT (~) inversion."},{id:"part2",fileName:"02_isin_between_and_string_filters.py",title:"2. Convenience Methods (.isin, .between)",badge:"isin & between",code:se,summary:"Applies membership filtering via .isin([list]), numeric range slicing with .between(), and text pattern matching."},{id:"part3",fileName:"03_query_method_dynamic_filtering.py",title:"3. SQL-Style df.query() & @ Variables",badge:"df.query & @var",code:re,summary:"Evaluates expressive SQL-like query strings with NumExpr acceleration and dynamic Python variable injection (@var)."}],A=[{id:101,name:"Debangshu",locality:"Barrackpore",math:85,sci:90},{id:102,name:"Susmita",locality:"Shyamnagar",math:92,sci:95},{id:103,name:"Swadeep",locality:"Ichapur",math:65,sci:70},{id:104,name:"Tuhina",locality:"Naihati",math:88,sci:85},{id:105,name:"Sachin",locality:"Kolkata",math:78,sci:80},{id:106,name:"Mahima",locality:"Barrackpore",math:90,sci:92},{id:107,name:"Abhronila",locality:"Titagarh",math:84,sci:88}],oe=()=>{const[l,x]=d.useState("filter_studio"),[c,p]=d.useState("part1"),[n,m]=d.useState(80),[s,r]=d.useState(["Barrackpore","Shyamnagar","Naihati"]),o=I.find(a=>a.id===c)||I[0],h=a=>{s.includes(a)?s.length>1&&r(s.filter(i=>i!==a)):r([...s,a])},t=A.filter(a=>a.math>=n&&s.includes(a.locality));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 9 • Boolean Filtering"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Boolean Filtering & Querying"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Filter tabular datasets with precision: bitwise compound logic (",e.jsx("code",{className:"text-teal-300 font-mono",children:"&, |, ~"}),"), parentheses rules, convenience filters (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"isin"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"between"}),"), and SQL-style ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"df.query()"}),"."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"filter_studio",label:"Interactive Boolean Filter Studio",icon:"⚡"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(a=>e.jsxs("button",{onClick:()=>x(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${l===a.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:a.icon}),a.label]},a.id))})]}),l==="filter_studio"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider",children:"1. Dynamic Filter Conditions Builder:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-2 text-xs",children:[e.jsxs("span",{className:"text-slate-300 font-mono font-bold",children:["Condition 1: Math Score >= ",n]}),e.jsxs("span",{className:"text-teal-400 font-mono font-bold",children:["Threshold: ",n]})]}),e.jsx("input",{type:"range",min:"60",max:"95",step:"5",value:n,onChange:a=>m(Number(a.target.value)),className:"w-full accent-teal-500 h-2 bg-slate-800 rounded-lg cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs text-slate-300 font-mono font-bold block mb-2",children:["Condition 2: Locality .isin(",JSON.stringify(s),")"]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:["Barrackpore","Shyamnagar","Ichapur","Naihati","Kolkata","Titagarh"].map(a=>{const i=s.includes(a);return e.jsx("button",{onClick:()=>h(a),className:`px-3 py-1 rounded-lg border text-xs font-mono transition ${i?"bg-teal-500/20 border-teal-400 text-teal-200 font-bold":"bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300"}`,children:a},a)})})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"text-slate-500 block",children:"Generated Pandas Expressions:"}),e.jsxs("p",{className:"text-teal-300",children:["# Standard Mask: df[(df['Math'] >= ",n,") & (df['Locality'].isin(",JSON.stringify(s),"))]"]}),e.jsxs("p",{className:"text-cyan-300",children:['# df.query: df.query("Math >= ',n," and Locality in ",JSON.stringify(s),'")']})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h4",{className:"text-sm font-bold text-teal-300",children:"Filtered DataFrame Results"}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-300 font-mono font-bold rounded-lg border border-emerald-500/30",children:[t.length," of ",A.length," Matches Found"]})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"StudentID"}),e.jsx("th",{className:"p-2 text-teal-400 font-bold",children:"Name"}),e.jsx("th",{className:"p-2 text-indigo-400 font-bold",children:"Locality"}),e.jsx("th",{className:"p-2 text-amber-400 font-bold",children:"Math"}),e.jsx("th",{className:"p-2 text-rose-400 font-bold",children:"Science"})]})}),e.jsx("tbody",{children:t.length>0?t.map(a=>e.jsxs("tr",{className:"border-b border-slate-900 hover:bg-slate-900/60 transition",children:[e.jsx("td",{className:"p-2.5 text-slate-400 text-left",children:a.id}),e.jsx("td",{className:"p-2.5 text-teal-300 font-sans font-semibold",children:a.name}),e.jsx("td",{className:"p-2.5 text-indigo-300",children:a.locality}),e.jsx("td",{className:"p-2.5 text-amber-300 font-bold",children:a.math}),e.jsx("td",{className:"p-2.5 text-rose-300 font-bold",children:a.sci})]},a.id)):e.jsx("tr",{children:e.jsx("td",{colSpan:"5",className:"p-4 text-rose-400",children:"No student records match the current filter criteria."})})})]})}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400",children:["📌 Always remember to wrap compound conditions in parentheses ",e.jsx("code",{className:"text-teal-300 font-mono",children:"(cond1) & (cond2)"}),"!"]})]})]}),l==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:I.map(a=>e.jsxs("button",{onClick:()=>p(a.id),className:`p-4 rounded-xl border text-left transition-all ${c===a.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:a.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:a.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:o.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:o.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Boolean Filtering Suite"})]}),e.jsx(b,{fileModule:o.code,title:o.fileName})]})]}),l==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(g,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Boolean filtering is the primary mechanism by which you clean datasets, remove outliers, and extract subsets for validation. Never use Python's 'and'/'or' keywords across Pandas Series—always use bitwise '&' and '|' wrapped in parentheses, or switch to df.query() for clean, readable filtering expressions."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(N,{content:ie})]})]}),l==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(y,{questions:le})})]})},fe=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));export{xe as T,pe as a,he as b,ue as c,fe as d};
