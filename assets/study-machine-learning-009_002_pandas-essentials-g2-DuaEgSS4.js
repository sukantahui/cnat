import{b as p,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as D}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T as C,P as M,F as k}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const W=`"""\r
==============================================================================\r
Topic 10: Adding and Dropping Columns in Pandas\r
Script 01: Adding New & Derived Columns\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Initial student dataset\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84],\r
    "Science": [90, 95, 70, 85, 80, 92, 88]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Adding a constant / scalar column\r
# --------------------------------------------------------------------------\r
section("2. ADDING A CONSTANT / SCALAR COLUMN")\r
df["Institute"] = "Coder & AccoTax"\r
df["Batch"] = "2026-ML"\r
print(df[["Name", "Locality", "Institute", "Batch"]].head())\r
\r
# --------------------------------------------------------------------------\r
# 2. Creating Derived Calculated Columns (Vectorized Arithmetic)\r
# --------------------------------------------------------------------------\r
section("3. VECTORIZED ARITHMETIC COLUMN CREATION")\r
# Adding Total Score & Average Percentage\r
df["TotalMarks"] = df["Math"] + df["Science"]\r
df["Average"] = df["TotalMarks"] / 2.0\r
df["IsDistinction"] = df["Average"] >= 90.0\r
\r
print(df[["Name", "Math", "Science", "TotalMarks", "Average", "IsDistinction"]])\r
\r
# --------------------------------------------------------------------------\r
# 3. Conditional Column Creation with numpy.where()\r
# --------------------------------------------------------------------------\r
section("4. CONDITIONAL COLUMN CREATION (np.where)")\r
# Condition: If Average >= 85 -> 'Grade A', elif >= 75 -> 'Grade B', else 'Grade C'\r
df["Grade"] = np.where(\r
    df["Average"] >= 90, "A+",\r
    np.where(df["Average"] >= 80, "A",\r
    np.where(df["Average"] >= 70, "B", "C"))\r
)\r
\r
print(df[["Name", "TotalMarks", "Average", "Grade"]])\r
`,K=`"""\r
==============================================================================\r
Topic 10: Adding and Dropping Columns in Pandas\r
Script 02: Dropping Columns, Rows, and Understanding inplace Parameter\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "TempNotes": ["Fee Paid", "Pending", "Fee Paid", "Fee Paid", "Pending", "Fee Paid", "Fee Paid"],\r
    "InternalCode": ["BKP-01", "BKP-02", "BKP-03", "BKP-04", "BKP-05", "BKP-06", "BKP-07"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. STARTING DATAFRAME WITH UNWANTED COLUMNS")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Dropping a single column via columns parameter (Returns New DataFrame)\r
# --------------------------------------------------------------------------\r
section("2. DROPPING COLUMNS VIA columns=[...] (DEFAULT: NON-DESTRUCTIVE)")\r
df_clean = df.drop(columns=["TempNotes"])\r
print("Original df columns:", list(df.columns))\r
print("df_clean columns:   ", list(df_clean.columns))\r
\r
# --------------------------------------------------------------------------\r
# 2. Dropping multiple columns via axis=1 / axis='columns'\r
# --------------------------------------------------------------------------\r
section("3. DROPPING MULTIPLE COLUMNS (axis=1)")\r
df_trimmed = df.drop(["TempNotes", "InternalCode"], axis=1)\r
print(df_trimmed)\r
\r
# --------------------------------------------------------------------------\r
# 3. Dropping Rows by Index (axis=0 / axis='index')\r
# --------------------------------------------------------------------------\r
section("4. DROPPING ROWS BY INDEX LABELS (axis=0)")\r
# Dropping row index 2 (Swadeep) and index 4 (Sachin)\r
df_without_2_4 = df.drop(index=[2, 4])\r
print("Rows remaining:", len(df_without_2_4))\r
print(df_without_2_4[["StudentID", "Name", "Locality"]])\r
\r
# --------------------------------------------------------------------------\r
# 4. Inplace Modification vs Modern Best Practice\r
# --------------------------------------------------------------------------\r
section("5. UNDERSTANDING inplace=True VS METHOD REASSIGNMENT")\r
df_copy = df.copy()\r
\r
# Inplace mutation\r
df_copy.drop(columns=["InternalCode"], inplace=True)\r
print("df_copy after inplace=True:", list(df_copy.columns))\r
\r
# Modern Pandas Best Practice: Prefer explicit reassignment over inplace=True\r
# Reasons: inplace=True often doesn't save memory under Copy-on-Write (CoW),\r
# prevents method chaining, and will be deprecated in future Pandas versions.\r
df_reassigned = df.drop(columns=["TempNotes", "InternalCode"])\r
print("Modern pattern (df = df.drop(...)):")\r
print(df_reassigned.head(3))\r
`,V=`"""\r
==============================================================================\r
Topic 10: Adding and Dropping Columns in Pandas\r
Script 03: Positional Insertion, Popping, and Method Chaining with .assign()\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84],\r
    "Science": [90, 95, 70, 85, 80, 92, 88]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. INITIAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. df.insert(): Inserting a column at a specific integer position\r
# --------------------------------------------------------------------------\r
section("2. df.insert(loc, column, value)")\r
# Standard assignment df['Col'] = ... always appends to the END.\r
# df.insert() allows placing a column anywhere (e.g. index position 1).\r
roll_series = [f"ROLL-2026-{i:03d}" for i in range(1, 8)]\r
df.insert(loc=1, column="RollNumber", value=roll_series)\r
print("DataFrame after df.insert at position index 1:")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 2. df.pop(): Destructive extraction of a column as a Series\r
# --------------------------------------------------------------------------\r
section("3. df.pop(column_name)")\r
# pop() deletes the column from the DataFrame AND returns it as a Series\r
extracted_rolls = df.pop("RollNumber")\r
print("Extracted Series via pop():")\r
print(extracted_rolls)\r
print("\\nDataFrame after pop (RollNumber removed):")\r
print(df.columns.tolist())\r
\r
# --------------------------------------------------------------------------\r
# 3. df.assign(): Functional Method Chaining (Non-destructive)\r
# --------------------------------------------------------------------------\r
section("4. df.assign() FOR ELEGANT METHOD CHAINING")\r
# assign() allows creating multiple derived columns in one expression,\r
# utilizing lambdas to reference newly created columns in the same call!\r
\r
df_enriched = (\r
    df.assign(\r
        Total=lambda x: x["Math"] + x["Science"],\r
        Percentage=lambda x: x["Total"] / 2.0,\r
        Passed=lambda x: x["Percentage"] >= 75.0\r
    )\r
    .sort_values(by="Percentage", ascending=False)\r
    .reset_index(drop=True)\r
)\r
\r
print("Result of method chaining pipeline with .assign():")\r
print(df_enriched)\r
`,Y=`==============================================================================\r
TOPIC 10 NOTE: ADDING AND DROPPING COLUMNS IN PANDAS\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. THE FOUR MODES OF ADDING COLUMNS:\r
   --------------------------------------------------------------------------\r
   a) Direct Bracket Assignment (df['NewCol'] = ...):\r
      - Scalar broadcasting: df['City'] = 'Barrackpore' assigns value to every row.\r
      - Vectorized computation: df['Total'] = df['Math'] + df['Science'].\r
      - Conditionals: df['Grade'] = np.where(df['Total'] >= 180, 'A+', 'B').\r
      - Always places the new column as the LAST column.\r
\r
   b) Positional Insertion (df.insert(loc, column, value)):\r
      - Inserts column at exact integer index \`loc\` (0-indexed).\r
      - Modifies DataFrame in place.\r
      - Example: df.insert(1, 'RollNumber', roll_list)\r
\r
   c) Functional Method Chaining (df.assign(**kwargs)):\r
      - Returns a brand new DataFrame copy.\r
      - Allows chained pipeline workflows.\r
      - Can reference previously defined columns in the same assign call using lambdas:\r
        df.assign(Total=lambda x: x['A'] + x['B'], Pct=lambda x: x['Total']/200)\r
\r
   d) Column Extraction and Removal (df.pop(col)):\r
      - Removes column in-place and returns it as a pd.Series.\r
\r
2. DROPPING COLUMNS AND ROWS:\r
   --------------------------------------------------------------------------\r
   a) Dropping Columns via columns parameter:\r
      df_clean = df.drop(columns=['TempNotes', 'InternalCode'])\r
      (Clear, readable, unambiguous).\r
\r
   b) Dropping via axis parameter:\r
      df.drop(['Col1', 'Col2'], axis=1)  # axis=1 or axis='columns'\r
      df.drop([0, 1, 4], axis=0)         # axis=0 or axis='index' (drops rows)\r
\r
   c) The inplace=True Debate:\r
      - Historical use: df.drop(columns=['Col'], inplace=True)\r
      - Modern Pandas 2.x/3.x direction: Deprecating inplace=True in favor of Copy-on-Write (CoW).\r
      - Best Practice: Explicit reassignment (df = df.drop(...)) maintains clean data lineage and chaining.\r
\r
3. COMMON PITFALLS & PERFORMANCE TIPS:\r
   --------------------------------------------------------------------------\r
   - SettingWithCopyWarning: Occurs when adding a column to a DataFrame slice without .copy().\r
   - Avoid iterating rows with for loops to compute new columns—always use vectorized column operations or np.where.\r
   - Dropping non-existent columns raises KeyError unless errors='ignore' is supplied:\r
     df.drop(columns=['UnknownCol'], errors='ignore')\r
`,G=[{id:1,question:"Which of the following creates a new column 'Total' by summing 'Math' and 'Science' in a vectorized manner?",options:["df['Total'] = df['Math'] + df['Science']","df.append_column('Total', df['Math'] + df['Science'])","for row in df: row['Total'] = row['Math'] + row['Science']","df.add_field('Total', sum(df['Math'], df['Science']))"],correctAnswer:"df['Total'] = df['Math'] + df['Science']",explanation:"Pandas supports vectorized arithmetic between Series. Directly assigning df['Total'] = df['Math'] + df['Science'] performs element-wise addition across all rows in C-level performance."},{id:2,question:"What is the recommended modern way to drop a column named 'TemporaryID' without modifying the original DataFrame?",options:["df_clean = df.drop(columns=['TemporaryID'])","df.delete('TemporaryID', inplace=False)","del df['TemporaryID']","df_clean = df.remove('TemporaryID')"],correctAnswer:"df_clean = df.drop(columns=['TemporaryID'])",explanation:"df.drop(columns=['...']) is the cleanest and most readable syntax for dropping columns. It returns a new DataFrame copy by default without mutating the original df."},{id:3,question:"If you want to place a new column 'RollNo' at the first position (index 0) of the DataFrame, which method should you use?",options:["df.insert(0, 'RollNo', roll_data)","df.push_front('RollNo', roll_data)","df['RollNo', 0] = roll_data","df.prepend('RollNo', roll_data)"],correctAnswer:"df.insert(0, 'RollNo', roll_data)",explanation:"df.insert(loc, column, value) allows placing a new column at any specific integer location (loc=0 for the very first column), whereas standard bracket assignment df['...'] always appends to the end."},{id:4,question:"What does df.pop('InternalNotes') do?",options:["Removes 'InternalNotes' from the DataFrame and returns it as a pd.Series","Hides 'InternalNotes' temporarily during printing","Replaces all values in 'InternalNotes' with NaN","Deletes the entire DataFrame if 'InternalNotes' has missing values"],correctAnswer:"Removes 'InternalNotes' from the DataFrame and returns it as a pd.Series",explanation:"df.pop(col) modifies the DataFrame in-place by deleting the specified column and returning that extracted column as a Series object."},{id:5,question:"Why is the use of 'inplace=True' increasingly discouraged in modern Pandas best practices?",options:["It hinders method chaining, complicates memory management with Copy-on-Write (CoW), and is planned for deprecation","It makes code run 100x slower in all circumstances","It forces the DataFrame to convert all numbers into strings","It deletes all row index labels permanently"],correctAnswer:"It hinders method chaining, complicates memory management with Copy-on-Write (CoW), and is planned for deprecation",explanation:"inplace=True prevents elegant method chaining pipelines, offers no real performance or memory gains under Pandas 2.0+ Copy-on-Write (CoW), and is slated for removal in future Pandas major versions."}],P=[{id:"part1",fileName:"01_adding_derived_columns.py",title:"1. Adding Scalar & Vectorized Derived Columns",badge:"Bracket Assignment & np.where",code:W,summary:"Create new columns via direct assignment, constant broadcasting, vectorized multi-column arithmetic, and conditional logic with np.where()."},{id:"part2",fileName:"02_dropping_columns_and_rows_inplace.py",title:"2. Dropping Columns & Rows (inplace vs Pure)",badge:"df.drop(columns=[...])",code:K,summary:"Remove columns and rows safely with .drop(columns=[...]) or axis=1, and explore why modern Pandas favors reassignment over inplace=True."},{id:"part3",fileName:"03_insert_pop_and_assign_methods.py",title:"3. Positional Insertion, Popping & .assign()",badge:"insert, pop, assign",code:V,summary:"Insert columns at exact integer indices with df.insert(), extract them destructively with df.pop(), and build clean pipelines with df.assign()."}],Q=[{id:101,name:"Debangshu",locality:"Barrackpore",math:85,sci:90,tempNotes:"Fee Paid",internalCode:"BKP-01"},{id:102,name:"Susmita",locality:"Shyamnagar",math:92,sci:95,tempNotes:"Pending",internalCode:"BKP-02"},{id:103,name:"Swadeep",locality:"Ichapur",math:65,sci:70,tempNotes:"Fee Paid",internalCode:"BKP-03"},{id:104,name:"Tuhina",locality:"Naihati",math:88,sci:85,tempNotes:"Fee Paid",internalCode:"BKP-04"},{id:105,name:"Sachin",locality:"Kolkata",math:78,sci:80,tempNotes:"Pending",internalCode:"BKP-05"},{id:106,name:"Mahima",locality:"Barrackpore",math:90,sci:92,tempNotes:"Fee Paid",internalCode:"BKP-06"},{id:107,name:"Abhronila",locality:"Titagarh",math:84,sci:88,tempNotes:"Fee Paid",internalCode:"BKP-07"}],X=()=>{const[s,m]=p.useState("column_studio"),[f,S]=p.useState("part1"),[i,w]=p.useState(!0),[o,x]=p.useState(!0),[a,g]=p.useState(!0),[u,j]=p.useState(!0),[b,l]=p.useState(!1),[t,h]=p.useState(!1),c=P.find(r=>r.id===f)||P[0],d=Q.map(r=>{const N=r.math+r.sci,v=(N/2).toFixed(1);let A="C";return v>=90?A="A+":v>=80?A="A":v>=70&&(A="B"),{...r,totalScore:N,percentage:`${v}%`,grade:A,institute:"Coder & AccoTax"}});return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-teal-900/40 via-cyan-900/30 to-slate-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full",children:"Pandas Transformation Engine"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 10"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Adding and Dropping Columns in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Master data shaping: create vector-derived columns, insert positionally with"," ",e.jsx("code",{className:"text-teal-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.insert()"}),", eliminate junk fields with"," ",e.jsx("code",{className:"text-teal-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.drop()"}),", and understand why modern Pandas embraces immutable method pipelines."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center text-white font-mono text-2xl font-bold shadow-lg shadow-teal-500/20",children:"±Col"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>m("column_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="column_studio"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🎛️ Interactive Column Studio"}),e.jsxs("button",{onClick:()=>m("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="python_code"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",P.length," Scripts)"]}),e.jsx("button",{onClick:()=>m("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="theory_notes"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>m("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="quiz"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",G.length,")"]})]}),s==="column_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{children:"⚡"})," Interactive Column Management Studio"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-rose-900/30",children:[e.jsxs("h3",{className:"text-sm font-bold text-rose-300 uppercase tracking-wider mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"🗑️"})," Drop Columns (df.drop)"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("label",{className:"flex items-center gap-3 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:!i,onChange:r=>w(!r.target.checked),className:"w-4 h-4 rounded text-rose-600 focus:ring-rose-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{className:"text-sm text-slate-300",children:["Drop ",e.jsx("code",{className:"text-rose-400 font-mono",children:"TempNotes"})," (Fee status temporary notes)"]})]}),e.jsxs("label",{className:"flex items-center gap-3 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:!o,onChange:r=>x(!r.target.checked),className:"w-4 h-4 rounded text-rose-600 focus:ring-rose-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{className:"text-sm text-slate-300",children:["Drop ",e.jsx("code",{className:"text-rose-400 font-mono",children:"InternalCode"})," (Internal tracking IDs)"]})]})]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-emerald-900/30",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-300 uppercase tracking-wider mb-3 flex items-center gap-2",children:[e.jsx("span",{children:"➕"})," Add Derived Columns (df['col'] = ...)"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:a,onChange:r=>g(r.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{className:"text-sm text-slate-300",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"TotalMarks"})," (Math + Sci)"]})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:u,onChange:r=>j(r.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{className:"text-sm text-slate-300",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Percentage"})," (Total / 2)"]})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:b,onChange:r=>l(r.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{className:"text-sm text-slate-300",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Grade"})," (np.where)"]})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:t,onChange:r=>h(r.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{className:"text-sm text-slate-300",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Institute"})," (Scalar)"]})]})]})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-teal-300 overflow-x-auto",children:[e.jsx("div",{className:"text-slate-500 mb-1 font-sans text-xs",children:"# Executed Python Operations:"}),e.jsx("div",{children:"df = raw_df.copy()"}),(!i||!o)&&e.jsx("div",{className:"text-rose-400",children:`df = df.drop(columns=[${[i?null:"'TempNotes'",o?null:"'InternalCode'"].filter(Boolean).join(", ")}])`}),a&&e.jsx("div",{className:"text-emerald-400",children:"df['TotalMarks'] = df['Math'] + df['Science']"}),u&&e.jsx("div",{className:"text-emerald-400",children:"df['Percentage'] = df['TotalMarks'] / 2.0"}),b&&e.jsx("div",{className:"text-emerald-400",children:"df['Grade'] = np.where(df['Percentage'] >= 90, 'A+', np.where(df['Percentage'] >= 80, 'A', 'B'))"}),t&&e.jsx("div",{className:"text-cyan-400",children:"df['Institute'] = 'Coder & AccoTax'"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsx("div",{className:"flex items-center justify-between mb-4",children:e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Resulting DataFrame (df.shape = (",d.length,","," ",3+(i?1:0)+(o?1:0)+2+(a?1:0)+(u?1:0)+(b?1:0)+(t?1:0),"))"]})}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400 font-mono",children:"Index"}),e.jsx("th",{className:"p-3 text-teal-300 font-semibold",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300 font-semibold",children:"Name"}),e.jsx("th",{className:"p-3 text-teal-300 font-semibold",children:"Locality"}),i&&e.jsx("th",{className:"p-3 text-amber-300 font-semibold",children:"TempNotes"}),o&&e.jsx("th",{className:"p-3 text-amber-300 font-semibold",children:"InternalCode"}),e.jsx("th",{className:"p-3 text-cyan-300 font-semibold",children:"Math"}),e.jsx("th",{className:"p-3 text-cyan-300 font-semibold",children:"Science"}),a&&e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"TotalMarks"}),u&&e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"Percentage"}),b&&e.jsx("th",{className:"p-3 text-purple-400 font-bold bg-purple-950/20",children:"Grade"}),t&&e.jsx("th",{className:"p-3 text-cyan-400 font-semibold bg-cyan-950/20",children:"Institute"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:d.map((r,N)=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-500",children:N}),e.jsx("td",{className:"p-3 text-white font-bold",children:r.id}),e.jsx("td",{className:"p-3 text-slate-200 font-sans",children:r.name}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:r.locality}),i&&e.jsx("td",{className:"p-3 text-amber-300",children:r.tempNotes}),o&&e.jsx("td",{className:"p-3 text-amber-300",children:r.internalCode}),e.jsx("td",{className:"p-3 text-cyan-300",children:r.math}),e.jsx("td",{className:"p-3 text-cyan-300",children:r.sci}),a&&e.jsx("td",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/10",children:r.totalScore}),u&&e.jsx("td",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/10",children:r.percentage}),b&&e.jsx("td",{className:"p-3 bg-purple-950/10",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${r.grade==="A+"?"bg-purple-600/30 text-purple-300 border border-purple-500/40":r.grade==="A"?"bg-blue-600/30 text-blue-300 border border-blue-500/40":"bg-amber-600/30 text-amber-300 border border-amber-500/40"}`,children:r.grade})}),t&&e.jsx("td",{className:"p-3 text-cyan-300 text-xs font-sans bg-cyan-950/10",children:r.institute})]},r.id))})]})]}),e.jsx(C,{topic:"Pandas Column Engineering & Immutability Patterns",text:"In machine learning feature engineering, adding interaction terms like Total = Math + Sci and dropping extraneous identifiers like TempNotes is your bread and butter. Remember: always prefer non-destructive df.drop(columns=[...]) assignments rather than inplace=True. This keeps data pipelines pure, debuggable, and fully aligned with modern Pandas 2.x Copy-on-Write architecture!"})]}),s==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:P.map(r=>e.jsxs("button",{onClick:()=>S(r.id),className:`p-4 rounded-xl text-left border transition-all ${f===r.id?"bg-teal-950/60 border-teal-500 text-white shadow-lg shadow-teal-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-teal-400 uppercase tracking-wider mb-1",children:r.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:r.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:r.summary})]},r.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:c.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:c.summary})]})}),e.jsx(D,{fileModule:c.code,title:c.fileName})]})]}),s==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(M,{text:Y,title:"Topic 10 Revision Notes: Adding & Dropping Columns"})}),s==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(k,{questions:G,title:"Topic 10 Knowledge Check: Adding & Dropping Columns"})})]})})},we=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})),Z=`"""\r
==============================================================================\r
Topic 11: Handling Missing Values in Pandas\r
Script 01: Detecting & Profiling Missing Values (isna, isnull, notna)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Student dataset with realistic missing values (NaN / None)\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", np.nan, "Naihati", "Kolkata", "Barrackpore", np.nan],\r
    "Math": [85.0, 92.0, np.nan, 88.0, 78.0, np.nan, 84.0],\r
    "Science": [90.0, np.nan, 70.0, 85.0, 80.0, 92.0, 88.0],\r
    "Scholarship": [1200.0, 1500.0, np.nan, np.nan, 800.0, 1500.0, np.nan]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. RAW DATAFRAME WITH MISSING VALUES (NaN)")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. isna() vs isnull() - What is the difference?\r
# --------------------------------------------------------------------------\r
section("2. isna() VS isnull() (THEY ARE IDENTICAL ALIASES)")\r
# In Pandas, isna() and isnull() are exact aliases of each other.\r
print("df.isna().equals(df.isnull()) ->", df.isna().equals(df.isnull()))\r
print("\\nBoolean Mask (df.isna()):")\r
print(df.isna())\r
\r
# --------------------------------------------------------------------------\r
# 2. Counting Missing Values Per Column\r
# --------------------------------------------------------------------------\r
section("3. MISSING VALUE COUNT & PERCENTAGE BREAKDOWN")\r
null_counts = df.isna().sum()\r
null_percentages = (df.isna().mean() * 100).round(2)\r
\r
missing_summary = pd.DataFrame({\r
    "MissingCount": null_counts,\r
    "MissingPercentage (%)": null_percentages\r
})\r
print(missing_summary)\r
\r
# --------------------------------------------------------------------------\r
# 3. Filtering Rows with Missing Values\r
# --------------------------------------------------------------------------\r
section("4. FILTERING ROWS CONTAINING MISSING VALUES")\r
# Rows where Math score is missing\r
missing_math = df[df["Math"].isna()]\r
print("Students with missing Math score:")\r
print(missing_math[["StudentID", "Name", "Math"]])\r
\r
# Rows where ANY column contains a missing value (any(axis=1))\r
rows_with_any_null = df[df.isna().any(axis=1)]\r
print(f"\\nTotal rows with at least one missing field: {len(rows_with_any_null)} of {len(df)}")\r
print(rows_with_any_null[["StudentID", "Name", "Locality", "Math", "Science"]])\r
`,J=`"""\r
==============================================================================\r
Topic 11: Handling Missing Values in Pandas\r
Script 02: Dropping Missing Values with dropna() (axis, how, subset, thresh)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", np.nan, "Naihati", "Kolkata", "Barrackpore", np.nan],\r
    "Math": [85.0, 92.0, np.nan, 88.0, 78.0, np.nan, 84.0],\r
    "Science": [90.0, np.nan, 70.0, 85.0, 80.0, 92.0, 88.0],\r
    "Scholarship": [1200.0, 1500.0, np.nan, np.nan, 800.0, 1500.0, np.nan]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATA (7 rows)")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Default dropna(): Drops any row with AT LEAST ONE NaN (how='any')\r
# --------------------------------------------------------------------------\r
section("2. df.dropna() (DEFAULT: axis=0, how='any')")\r
df_dropped_any = df.dropna()\r
print(f"Rows remaining after default dropna: {len(df_dropped_any)}")\r
print(df_dropped_any)\r
\r
# --------------------------------------------------------------------------\r
# 2. Dropping based on specific columns: subset=['Math', 'Science']\r
# --------------------------------------------------------------------------\r
section("3. df.dropna(subset=['Math', 'Science'])")\r
# Only drop row if Math OR Science is missing (keep if only Scholarship is missing)\r
df_valid_marks = df.dropna(subset=["Math", "Science"])\r
print(f"Rows with both Math and Science available: {len(df_valid_marks)}")\r
print(df_valid_marks[["StudentID", "Name", "Math", "Science"]])\r
\r
# --------------------------------------------------------------------------\r
# 3. Minimum Non-Null Threshold (thresh parameter)\r
# --------------------------------------------------------------------------\r
section("4. df.dropna(thresh=5)")\r
# Keep rows that have AT LEAST 5 valid non-null values across columns\r
df_thresh = df.dropna(thresh=5)\r
print(f"Rows with at least 5 non-null values: {len(df_thresh)}")\r
print(df_thresh)\r
\r
# --------------------------------------------------------------------------\r
# 4. Dropping Columns with Missing Values (axis=1 / axis='columns')\r
# --------------------------------------------------------------------------\r
section("5. df.dropna(axis=1) - DROPPING COLUMNS WITH ANY NULLS")\r
df_clean_cols = df.dropna(axis=1)\r
print("Columns remaining with zero nulls:", df_clean_cols.columns.tolist())\r
print(df_clean_cols.head())\r
`,ee=`"""\r
==============================================================================\r
Topic 11: Handling Missing Values in Pandas\r
Script 03: Imputing Missing Values with fillna(), mean/median, and ffill/bfill\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", np.nan, "Naihati", "Kolkata", "Barrackpore", np.nan],\r
    "Math": [85.0, 92.0, np.nan, 88.0, 78.0, np.nan, 84.0],\r
    "Science": [90.0, np.nan, 70.0, 85.0, 80.0, 92.0, 88.0],\r
    "Scholarship": [1200.0, 1500.0, np.nan, np.nan, 800.0, 1500.0, np.nan]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATAFRAME BEFORE IMPUTATION")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Imputing Categorical / Text Columns with a Constant\r
# --------------------------------------------------------------------------\r
section("2. CONSTANT IMPUTATION (df['Locality'].fillna('Unknown'))")\r
df["Locality"] = df["Locality"].fillna("Not Specified")\r
df["Scholarship"] = df["Scholarship"].fillna(0.0)\r
print(df[["StudentID", "Name", "Locality", "Scholarship"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. Statistical Imputation: Mean and Median\r
# --------------------------------------------------------------------------\r
section("3. STATISTICAL IMPUTATION (MEAN & MEDIAN)")\r
# Compute mean for Math and Science\r
math_mean = df["Math"].mean().round(1)\r
sci_median = df["Science"].median()\r
\r
print(f"Calculated Math Mean: {math_mean}")\r
print(f"Calculated Science Median: {sci_median}")\r
\r
df["Math"] = df["Math"].fillna(math_mean)\r
df["Science"] = df["Science"].fillna(sci_median)\r
\r
print("\\nDataFrame after mean/median imputation:")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 3. Time-Series & Sequential Imputation: ffill() and bfill()\r
# --------------------------------------------------------------------------\r
section("4. FORWARD FILL (ffill) AND BACKWARD FILL (bfill)")\r
# Often used in sequential, stock, or sensor logs\r
sensor_data = pd.DataFrame({\r
    "Timestamp": ["09:00", "09:05", "09:10", "09:15", "09:20", "09:25"],\r
    "Temperature": [28.4, np.nan, np.nan, 29.1, np.nan, 30.2]\r
})\r
print("Original Sensor Readings:")\r
print(sensor_data)\r
\r
# Forward fill: propagates last known value forward\r
ffilled = sensor_data.copy()\r
ffilled["Temperature"] = ffilled["Temperature"].ffill()\r
print("\\nAfter .ffill() (Forward Fill):")\r
print(ffilled)\r
\r
# --------------------------------------------------------------------------\r
# 4. Multi-Column Dictionary Imputation in One Call\r
# --------------------------------------------------------------------------\r
section("5. MULTI-COLUMN DICTIONARY fillna()")\r
raw_df = pd.DataFrame(data)\r
cleaned_all = raw_df.fillna({\r
    "Locality": "Barrackpore (Default)",\r
    "Math": raw_df["Math"].mean(),\r
    "Science": raw_df["Science"].median(),\r
    "Scholarship": 0.0\r
})\r
print("Cleaned DataFrame via dictionary fillna():")\r
print(cleaned_all)\r
`,te="==============================================================================\r\nTOPIC 11 NOTE: HANDLING MISSING VALUES IN PANDAS (isna, dropna, fillna)\r\nInstructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r\nStudents: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r\n==============================================================================\r\n\r\n1. UNDERSTANDING MISSING DATA IN PANDAS:\r\n   --------------------------------------------------------------------------\r\n   - Representations: `np.nan` (floating-point IEEE NaN), `None` (Python object), `pd.NA` (nullable types in Pandas 1.0+).\r\n   - Detection methods:\r\n     * `df.isna()` or `df.isnull()`: Exact aliases, return boolean masks.\r\n     * `df.notna()` or `df.notnull()`: Inverse masks (True for valid data).\r\n     * `df.isna().sum()`: Count of missing entries per column.\r\n     * `(df.isna().mean() * 100)`: Percentage of missing values per column.\r\n\r\n2. REMOVING MISSING VALUES WITH dropna():\r\n   --------------------------------------------------------------------------\r\n   - `df.dropna()`: Default drops any row with >= 1 missing value (axis=0, how='any').\r\n   - `how='all'`: Only drops row/column if ALL values are NaN.\r\n   - `subset=['ColA', 'ColB']`: Constrains dropping to specific critical columns.\r\n   - `thresh=N`: Keeps rows/columns with at least N non-null observations.\r\n   - `axis=1` or `axis='columns'`: Drops columns containing NaNs.\r\n\r\n3. IMPUTING MISSING VALUES WITH fillna():\r\n   --------------------------------------------------------------------------\r\n   - Constant imputation: `df['City'].fillna('Unknown')`\r\n   - Zero imputation: `df['Discount'].fillna(0)`\r\n   - Central tendency imputation:\r\n     * Mean (for normally distributed numeric data): `df['Age'].fillna(df['Age'].mean())`\r\n     * Median (for skewed numeric data or data with outliers): `df['Salary'].fillna(df['Salary'].median())`\r\n     * Mode (for categorical data): `df['Department'].fillna(df['Department'].mode()[0])`\r\n   - Sequential imputation:\r\n     * `df.ffill()`: Forward fill (carries last known valid value forward).\r\n     * `df.bfill()`: Backward fill (carries next known valid value backward).\r\n   - Dictionary imputation for multiple columns at once:\r\n     `df.fillna({'Age': 25, 'Salary': 50000, 'City': 'Barrackpore'})`\r\n\r\n4. MACHINE LEARNING BEST PRACTICES:\r\n   --------------------------------------------------------------------------\r\n   - Never impute test data using test set statistics! Always compute mean/median on the TRAINING set and apply that value to both train and test sets to prevent Data Leakage.\r\n   - If a feature has > 60-70% missing values, evaluate whether dropping the entire feature or creating a boolean indicator (is_missing) is superior to imputation.\r\n",H=[{id:1,question:"What is the key functional difference between df.isna() and df.isnull() in Pandas?",options:["There is no difference; isnull() is an exact alias of isna()","isna() only checks for strings, while isnull() checks for numbers","isnull() removes the missing values, while isna() returns a boolean mask","isna() only works in Pandas 2.0 and later"],correctAnswer:"There is no difference; isnull() is an exact alias of isna()",explanation:"In Pandas, df.isnull() and df.isna() are identical function aliases pointing to the exact same underlying C/Cython implementation."},{id:2,question:"How do you count the number of missing (NaN) values in each column of a DataFrame?",options:["df.isna().sum()","df.count_nulls()","df.len(nan)","df.where(nan).size()"],correctAnswer:"df.isna().sum()",explanation:"df.isna() generates a DataFrame of boolean values (True for NaN, False otherwise). Calling .sum() on this boolean DataFrame adds up True (1) per column along axis 0."},{id:3,question:"Which dropna() call will only drop rows where BOTH 'Math' AND 'Science' values are missing?",options:["df.dropna(subset=['Math', 'Science'], how='all')","df.dropna(subset=['Math', 'Science'], how='any')","df.dropna(columns=['Math', 'Science'])","df.dropna(thresh=2)"],correctAnswer:"df.dropna(subset=['Math', 'Science'], how='all')",explanation:"Specifying subset=['Math', 'Science'] restricts the drop check to those two columns, and how='all' ensures that rows are only dropped if ALL values in that subset are NaN."},{id:4,question:"When should you prefer imputing with MEDIAN instead of MEAN for missing numeric features?",options:["When the distribution is skewed or contains extreme outliers (e.g., salaries or house prices)","When the data is strictly text / categorical","When there are zero missing values","When the column has only binary (0 or 1) values"],correctAnswer:"When the distribution is skewed or contains extreme outliers (e.g., salaries or house prices)",explanation:"The median is robust against extreme outliers and skewness, whereas the arithmetic mean can be heavily distorted by high or low outliers in salary and price distributions."},{id:5,question:"What does df.ffill() do when encountering missing values?",options:["Propagates the last valid (non-null) observation forward to fill subsequent NaNs","Fills all NaNs with the string 'FORWARD'","Fills NaNs with the global minimum value of the DataFrame","Deletes all rows following the first NaN"],correctAnswer:"Propagates the last valid (non-null) observation forward to fill subsequent NaNs",explanation:"Forward fill (.ffill() or .fillna(method='ffill')) propagates the most recent valid observation forward down the column, which is essential in time series and sequential logging datasets."}],R=[{id:"part1",fileName:"01_detecting_nulls_isnull_isna.py",title:"1. Detecting & Profiling Missing Values",badge:"isna(), isnull(), sum()",code:Z,summary:"Identify missing data patterns using isna()/isnull() aliases, compute column-wise null counts and missing percentages."},{id:"part2",fileName:"02_dropping_nulls_dropna_axis_thresh.py",title:"2. Removing Missing Data with dropna()",badge:"dropna(how, subset, thresh)",code:J,summary:"Fine-tune deletion strategies with subset parameters, non-null thresholds (thresh=k), and axis dimension controls."},{id:"part3",fileName:"03_imputing_nulls_fillna_mean_ffill.py",title:"3. Imputing Values (Mean, Median, ffill)",badge:"fillna(), mean/median, ffill",code:ee,summary:"Fill missing categorical/numeric values using constants, statistical measures (mean/median), forward/backward fill, and dictionary maps."}],y=[{id:101,name:"Debangshu",locality:"Barrackpore",math:85,sci:90,scholarship:1200},{id:102,name:"Susmita",locality:"Shyamnagar",math:92,sci:null,scholarship:1500},{id:103,name:"Swadeep",locality:null,math:null,sci:70,scholarship:null},{id:104,name:"Tuhina",locality:"Naihati",math:88,sci:85,scholarship:null},{id:105,name:"Sachin",locality:"Kolkata",math:78,sci:80,scholarship:800},{id:106,name:"Mahima",locality:"Barrackpore",math:null,sci:92,scholarship:1500},{id:107,name:"Abhronila",locality:null,math:84,sci:88,scholarship:null}],ne=()=>{const[s,m]=p.useState("missing_studio"),[f,S]=p.useState("part1"),[i,w]=p.useState("raw"),o=R.find(t=>t.id===f)||R[0],x=y.map(t=>t.math).filter(t=>t!==null),a=(x.reduce((t,h)=>t+h,0)/x.length).toFixed(1),g=y.map(t=>t.sci).filter(t=>t!==null).sort((t,h)=>t-h),u=g[Math.floor(g.length/2)],b=(()=>{switch(i){case"dropna_any":return y.filter(t=>t.locality!==null&&t.math!==null&&t.sci!==null&&t.scholarship!==null);case"dropna_marks":return y.filter(t=>t.math!==null&&t.sci!==null);case"fillna_stats":return y.map(t=>({...t,locality:t.locality||"Not Specified",math:t.math??Number(a),sci:t.sci??u,scholarship:t.scholarship??0}));case"ffill":{let t="Unknown",h=80,c=80,n=0;return y.map(d=>(d.locality!==null&&(t=d.locality),d.math!==null&&(h=d.math),d.sci!==null&&(c=d.sci),d.scholarship!==null&&(n=d.scholarship),{...d,locality:d.locality??t,math:d.math??h,sci:d.sci??c,scholarship:d.scholarship??n}))}default:return y}})(),l=t=>y.filter(h=>h[t]===null).length;return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-amber-900/40 via-orange-900/30 to-slate-900/60 border border-amber-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full",children:"Pandas Data Cleaning"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 11"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Handling Missing Values: isnull(), fillna(), dropna()"}),e.jsx("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:"Tackle incomplete datasets with surgical precision. Profile missing rates, evaluate deletion versus imputation trade-offs, and master central tendency and forward filling in ML pipelines."})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-amber-500/20",children:"NaN?"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>m("missing_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="missing_studio"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🧹 Missing Values Studio"}),e.jsxs("button",{onClick:()=>m("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="python_code"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",R.length," Scripts)"]}),e.jsx("button",{onClick:()=>m("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="theory_notes"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>m("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="quiz"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",H.length,")"]})]}),s==="missing_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Locality Nulls"}),e.jsxs("div",{className:"text-xl font-bold text-amber-400 font-mono mt-1",children:[l("locality")," / 7"," ",e.jsxs("span",{className:"text-xs text-slate-500 font-sans",children:["(",(l("locality")/7*100).toFixed(0),"%)"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Math Nulls"}),e.jsxs("div",{className:"text-xl font-bold text-rose-400 font-mono mt-1",children:[l("math")," / 7"," ",e.jsxs("span",{className:"text-xs text-slate-500 font-sans",children:["(",(l("math")/7*100).toFixed(0),"%)"]})]}),e.jsxs("div",{className:"text-xs text-slate-500 mt-0.5 font-mono",children:["Mean = ",a]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Science Nulls"}),e.jsxs("div",{className:"text-xl font-bold text-rose-400 font-mono mt-1",children:[l("sci")," / 7"," ",e.jsxs("span",{className:"text-xs text-slate-500 font-sans",children:["(",(l("sci")/7*100).toFixed(0),"%)"]})]}),e.jsxs("div",{className:"text-xs text-slate-500 mt-0.5 font-mono",children:["Median = ",u]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Scholarship Nulls"}),e.jsxs("div",{className:"text-xl font-bold text-purple-400 font-mono mt-1",children:[l("scholarship")," / 7"," ",e.jsxs("span",{className:"text-xs text-slate-500 font-sans",children:["(",(l("scholarship")/7*100).toFixed(0),"%)"]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h3",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Choose Cleaning / Imputation Strategy"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3",children:[{id:"raw",label:"1. Raw Data",desc:"Show original NaN values as is",code:"df"},{id:"dropna_any",label:"2. dropna()",desc:"Drop rows with ANY NaN (how='any')",code:"df.dropna()"},{id:"dropna_marks",label:"3. dropna(subset)",desc:"Drop only if Math/Sci missing",code:"df.dropna(subset=['Math','Sci'])"},{id:"fillna_stats",label:"4. fillna(Stats)",desc:"Impute Mean, Median & 0",code:"df.fillna({'Math': mean, ...})"},{id:"ffill",label:"5. ffill()",desc:"Forward fill previous valid value",code:"df.ffill()"}].map(t=>e.jsxs("button",{onClick:()=>w(t.id),className:`p-3 rounded-xl text-left border transition-all ${i===t.id?"bg-amber-950/60 border-amber-500 text-white shadow-lg shadow-amber-500/10":"bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-amber-300",children:t.label}),e.jsx("div",{className:"text-xs text-slate-300 mt-1",children:t.desc}),e.jsx("code",{className:"text-[11px] text-teal-400 font-mono block mt-2",children:t.code})]},t.id))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Cleaned DataFrame Output (",b.length," rows remaining)"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Strategy: ",e.jsx("span",{className:"text-amber-300",children:i})]})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400 font-mono",children:"Index"}),e.jsx("th",{className:"p-3 text-teal-300 font-semibold",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300 font-semibold",children:"Name"}),e.jsx("th",{className:"p-3 text-amber-300 font-semibold",children:"Locality"}),e.jsx("th",{className:"p-3 text-cyan-300 font-semibold",children:"Math Score"}),e.jsx("th",{className:"p-3 text-cyan-300 font-semibold",children:"Science Score"}),e.jsx("th",{className:"p-3 text-purple-300 font-semibold",children:"Scholarship (₹)"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:b.map((t,h)=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-500",children:h}),e.jsx("td",{className:"p-3 text-white font-bold",children:t.id}),e.jsx("td",{className:"p-3 text-slate-200 font-sans",children:t.name}),e.jsx("td",{className:"p-3 font-sans",children:t.locality===null?e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800 font-mono",children:"NaN"}):t.locality==="Not Specified"?e.jsx("span",{className:"text-amber-400 italic font-sans",children:t.locality}):e.jsx("span",{className:"text-slate-300 font-sans",children:t.locality})}),e.jsx("td",{className:"p-3",children:t.math===null?e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"}):e.jsx("span",{className:i==="fillna_stats"&&y.find(c=>c.id===t.id)?.math===null?"text-emerald-400 font-bold":"text-cyan-300",children:t.math})}),e.jsx("td",{className:"p-3",children:t.sci===null?e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"}):e.jsx("span",{className:i==="fillna_stats"&&y.find(c=>c.id===t.id)?.sci===null?"text-emerald-400 font-bold":"text-cyan-300",children:t.sci})}),e.jsx("td",{className:"p-3",children:t.scholarship===null?e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"}):e.jsxs("span",{className:i==="fillna_stats"&&y.find(c=>c.id===t.id)?.scholarship===null?"text-purple-400 italic":"text-purple-300",children:["₹",t.scholarship]})})]},t.id))})]})]}),e.jsx(C,{topic:"Machine Learning Missing Data & Leakage Safeguards",text:"In machine learning preprocessing, missing data handling is the most frequent source of silent failure! Always check df.isna().sum() first. If you drop rows blindly with dropna(), you might discard 40% of your training examples. If you impute with mean/median, make sure you compute that statistic SOLELY from the training partition to avoid data leakage into validation/test splits!"})]}),s==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:R.map(t=>e.jsxs("button",{onClick:()=>S(t.id),className:`p-4 rounded-xl text-left border transition-all ${f===t.id?"bg-amber-950/60 border-amber-500 text-white shadow-lg shadow-amber-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-amber-400 uppercase tracking-wider mb-1",children:t.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:t.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:o.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:o.summary})]})}),e.jsx(D,{fileModule:o.code,title:o.fileName})]})]}),s==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(M,{text:te,title:"Topic 11 Revision Notes: Missing Values in Pandas"})}),s==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(k,{questions:H,title:"Topic 11 Knowledge Check: Handling Missing Values"})})]})})},_e=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})),ae=`"""\r
==============================================================================\r
Topic 12: Renaming Columns in Pandas\r
Script 01: Dictionary Mapping with df.rename(columns={...})\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Raw dataset with inconsistent / verbose column headers\r
raw_data = {\r
    "stud_id": [101, 102, 103, 104, 105, 106, 107],\r
    "full_name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "loc_residence": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "m_score_2026": [85, 92, 65, 88, 78, 90, 84],\r
    "sci_eval_pct": [90, 95, 70, 85, 80, 92, 88]\r
}\r
\r
df = pd.DataFrame(raw_data)\r
section("1. ORIGINAL DATAFRAME WITH UNFRIENDLY COLUMN HEADERS")\r
print(df)\r
print("\\nOriginal Column Names:", df.columns.tolist())\r
\r
# --------------------------------------------------------------------------\r
# 1. Renaming specific columns via columns parameter dictionary\r
# --------------------------------------------------------------------------\r
section("2. RENAMING TARGETED COLUMNS VIA df.rename(columns={...})")\r
# df.rename is selective: unmentioned columns remain untouched!\r
df_renamed = df.rename(columns={\r
    "stud_id": "StudentID",\r
    "full_name": "StudentName",\r
    "m_score_2026": "MathScore",\r
    "sci_eval_pct": "ScienceScore"\r
})\r
\r
print(df_renamed)\r
print("\\nRenamed Column Names:", df_renamed.columns.tolist())\r
\r
# --------------------------------------------------------------------------\r
# 2. Renaming Index Labels (Row Index)\r
# --------------------------------------------------------------------------\r
section("3. RENAMING ROW INDEX LABELS (index={...})")\r
df_indexed = df_renamed.set_index("StudentID")\r
# Rename specific index entries\r
df_indexed_custom = df_indexed.rename(index={101: "101-BATCH-A", 102: "102-BATCH-A"})\r
print(df_indexed_custom.head(4))\r
\r
# --------------------------------------------------------------------------\r
# 3. Handling Non-Existent Column Names (errors parameter)\r
# --------------------------------------------------------------------------\r
section("4. SAFETY WITH errors='ignore' VS errors='raise'")\r
# By default, df.rename ignores keys that don't exist in the DataFrame\r
df_safe = df.rename(columns={"non_existent_col": "SomethingElse"}, errors="ignore")\r
print("Successfully ignored missing dictionary key without raising an error.")\r
`,re=`"""\r
==============================================================================\r
Topic 12: Renaming Columns in Pandas\r
Script 02: Bulk Renaming with String Methods (.str.lower, .str.replace, .str.strip)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Dirty real-world column names with leading whitespace, special characters, spaces, mixed casing\r
messy_data = {\r
    "  STUDENT ID  ": [101, 102, 103, 104, 105, 106, 107],\r
    "First & Last Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality / Town": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "Math (Score / 100)": [85, 92, 65, 88, 78, 90, 84],\r
    "Science (Pct %)": [90, 95, 70, 85, 80, 92, 88]\r
}\r
\r
df = pd.DataFrame(messy_data)\r
section("1. MESSY REAL-WORLD HEADERS (Spaces, Special Characters, Mixed Cases)")\r
print("Columns:", df.columns.tolist())\r
\r
# --------------------------------------------------------------------------\r
# 1. Cleaning with .columns.str methods\r
# --------------------------------------------------------------------------\r
section("2. VECTORIZED STRING CLEANING ON df.columns.str")\r
# Step 1: Strip leading and trailing whitespace\r
df.columns = df.columns.str.strip()\r
\r
# Step 2: Convert to lowercase\r
df.columns = df.columns.str.lower()\r
\r
# Step 3: Replace spaces, slashes, and ampersands with clean snake_case underscores\r
df.columns = (\r
    df.columns\r
    .str.replace(" & ", "_and_")\r
    .str.replace(" / ", "_")\r
    .str.replace(" ", "_")\r
    .str.replace("(", "", regex=False)\r
    .str.replace(")", "", regex=False)\r
    .str.replace("%", "pct", regex=False)\r
)\r
\r
print("Standardized snake_case column names:")\r
print(df.columns.tolist())\r
print("\\nCleaned DataFrame:")\r
print(df.head())\r
\r
# --------------------------------------------------------------------------\r
# 2. Applying Python string functions via df.rename(mapper=str.upper)\r
# --------------------------------------------------------------------------\r
section("3. PASSING STRING CALLABLES TO df.rename(columns=...)")\r
# Convert all column names to UPPERCASE using standard callable\r
df_upper = df.rename(columns=str.upper)\r
print("Upper-cased columns:", df_upper.columns.tolist())\r
\r
# Convert to Title Case\r
df_title = df.rename(columns=lambda col: col.replace("_", " ").title())\r
print("Title Cased columns:", df_title.columns.tolist())\r
`,se=`"""\r
==============================================================================\r
Topic 12: Renaming Columns in Pandas\r
Script 03: add_prefix(), add_suffix(), and set_axis()\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "Score": [85, 92, 65, 88, 78, 90, 84],\r
    "Rank": [3, 1, 7, 2, 6, 4, 5],\r
    "Attendance": [95, 98, 80, 92, 85, 94, 90]\r
}\r
\r
df = pd.DataFrame(data, index=["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"])\r
section("1. ORIGINAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. add_prefix(): Ideal for table joins and namespacing features\r
# --------------------------------------------------------------------------\r
section("2. df.add_prefix('Term1_')")\r
df_term1 = df.add_prefix("Term1_")\r
print(df_term1)\r
\r
# --------------------------------------------------------------------------\r
# 2. add_suffix(): Adding dimension / unit annotations\r
# --------------------------------------------------------------------------\r
section("3. df.add_suffix('_pct')")\r
df_annotated = df.add_suffix("_pct")\r
print(df_annotated)\r
\r
# --------------------------------------------------------------------------\r
# 3. set_axis(): Method chaining replacement of full column or index names\r
# --------------------------------------------------------------------------\r
section("4. df.set_axis([...], axis=1) (METHOD-CHAINING COMPLIANT)")\r
# Overriding all column names inside a pipeline\r
df_standardized = (\r
    df\r
    .set_axis(["Marks_Final", "Position", "Attendance_Rate"], axis=1)\r
    .sort_values(by="Marks_Final", ascending=False)\r
)\r
\r
print(df_standardized)\r
`,ie=`==============================================================================\r
TOPIC 12 NOTE: RENAMING COLUMNS IN PANDAS\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. THE THREE CORE STRATEGIES FOR RENAMING COLUMNS:\r
   --------------------------------------------------------------------------\r
   a) Selective Mapping with df.rename(columns={...}):\r
      - Syntax: \`df.rename(columns={'old_col': 'new_col', ...})\`\r
      - Selective: Only modifies keys explicitly present in the dictionary.\r
      - Safe: Ignores missing dictionary keys without crashing (errors='ignore' by default).\r
      - Pure: Returns a new DataFrame copy.\r
\r
   b) Full Overwrite via df.columns = [...]:\r
      - Syntax: \`df.columns = ['ColA', 'ColB', 'ColC']\`\r
      - Strict requirement: Length of the new list must EXACTLY equal \`len(df.columns)\`.\r
      - Useful for fast, complete re-labeling of simple DataFrames.\r
\r
   c) Vectorized String Cleaning (df.columns.str):\r
      - \`df.columns = df.columns.str.strip()\` -> eliminates leading/trailing whitespace.\r
      - \`df.columns = df.columns.str.lower()\` -> uniform lowercase.\r
      - \`df.columns = df.columns.str.replace(' ', '_')\` -> snake_case conversion.\r
      - Essential for standardizing untrusted incoming CSV headers.\r
\r
2. CONVENIENCE & PIPELINE METHODS:\r
   --------------------------------------------------------------------------\r
   - \`df.add_prefix('Sales_')\`: Prefixes all columns, crucial before multi-table joins to avoid column collisions.\r
   - \`df.add_suffix('_2026')\`: Appends suffixes to all columns.\r
   - \`df.set_axis(new_names, axis=1)\`: Method-chaining friendly alternative to \`df.columns = ...\`.\r
   - Passing functions to rename: \`df.rename(columns=str.upper)\` or \`df.rename(columns=lambda c: c.strip().lower())\`.\r
\r
3. BEST PRACTICES FOR MACHINE LEARNING & DATA ENGINEERING:\r
   --------------------------------------------------------------------------\r
   - Always standardize columns to \`snake_case\` (all lowercase, words separated by underscores, no special characters like $, %, slashes, or whitespace).\r
   - Enables dot notation column access (\`df.total_marks\` instead of \`df['Total Marks (%)']\`).\r
   - Prevents SQL and PySpark query errors when exporting DataFrames downstream.\r
`,U=[{id:1,question:"How do you rename only the column 'dob' to 'DateOfBirth' while leaving all other columns unchanged?",options:["df.rename(columns={'dob': 'DateOfBirth'})","df.columns['dob'] = 'DateOfBirth'","df.replace_column('dob', 'DateOfBirth')","df.set_name('dob', 'DateOfBirth')"],correctAnswer:"df.rename(columns={'dob': 'DateOfBirth'})",explanation:"df.rename(columns={'old': 'new'}) uses dictionary mapping to selectively rename only the specified columns while leaving all other headers untouched."},{id:2,question:"What happens if you assign a list to df.columns that has fewer elements than the total number of columns in the DataFrame?",options:["Pandas raises a ValueError: Length mismatch","Pandas fills the remaining column names with None","Pandas deletes the columns that were not provided in the list","Pandas creates blank columns"],correctAnswer:"Pandas raises a ValueError: Length mismatch",explanation:"Assigning directly to df.columns requires an iterable whose length exactly matches the number of columns in the DataFrame, otherwise a ValueError is raised."},{id:3,question:"Which of the following lines standardizes all column names to lowercase and replaces spaces with underscores?",options:["df.columns = df.columns.str.lower().str.replace(' ', '_')","df.rename_all(case='lower', space='_')","df.columns.snake_case()","df.format_headers(lower=True, underscore=True)"],correctAnswer:"df.columns = df.columns.str.lower().str.replace(' ', '_')",explanation:"df.columns is a Pandas Index object that exposes the .str accessor, allowing vectorized string transformations such as .lower() and .replace(' ', '_')."},{id:4,question:"What is the primary advantage of using df.set_axis(['A', 'B', 'C'], axis=1) over direct assignment df.columns = ['A', 'B', 'C']?",options:["set_axis() returns a DataFrame copy, making it suitable for method chaining pipelines","set_axis() runs 10x faster because it compiles to C","set_axis() automatically converts data types to integers","set_axis() only changes row labels, never columns"],correctAnswer:"set_axis() returns a DataFrame copy, making it suitable for method chaining pipelines",explanation:"df.set_axis() is a functional method that returns a new DataFrame, making it compatible with fluent method chaining (e.g. df.set_axis(...).sort_values(...).head())."},{id:5,question:"Which method easily prefixes all column names with 'Dept_' prior to performing a merge?",options:["df.add_prefix('Dept_')","df.prepend_all('Dept_')","df.columns += 'Dept_'","df.attach_prefix('Dept_')"],correctAnswer:"df.add_prefix('Dept_')",explanation:"df.add_prefix('prefix_string') prepends the specified prefix to all column labels in the DataFrame, helping prevent column name collisions during joins."}],E=[{id:"part1",fileName:"01_rename_dictionary_mapping.py",title:"1. Selective Dictionary Mapping (df.rename)",badge:"df.rename(columns={...})",code:ae,summary:"Selectively rename targeted columns and row index labels using dictionaries without mutating untouched fields."},{id:"part2",fileName:"02_string_methods_and_bulk_renaming.py",title:"2. Vectorized String Cleaning (.str.lower, .replace)",badge:"df.columns.str",code:re,summary:"Strip messy whitespace, sanitize special characters, and convert messy column names into standardized snake_case."},{id:"part3",fileName:"03_prefix_suffix_and_set_axis.py",title:"3. add_prefix, add_suffix & set_axis",badge:"add_prefix & set_axis",code:se,summary:"Namespace features prior to multi-table joins using add_prefix/add_suffix and execute fluent pipeline chaining with set_axis."}],oe=[{id:101,name:"Debangshu",loc:"Barrackpore",math:85,sci:90},{id:102,name:"Susmita",loc:"Shyamnagar",math:92,sci:95},{id:103,name:"Swadeep",loc:"Ichapur",math:65,sci:70},{id:104,name:"Tuhina",loc:"Naihati",math:88,sci:85},{id:105,name:"Sachin",loc:"Kolkata",math:78,sci:80},{id:106,name:"Mahima",loc:"Barrackpore",math:90,sci:92},{id:107,name:"Abhronila",loc:"Titagarh",math:84,sci:88}],O=[{id:"raw",label:"1. Raw Messy Headers",cols:["  STUD_ID  ","Student & Full Name","Locality / Town","Math (Score/100)","Science (Pct %)"],code:`# Original dirty columns with whitespace and special symbols
df.columns`},{id:"snake_case",label:"2. Standard snake_case (ML Best Practice)",cols:["student_id","full_name","locality_town","math_score","science_pct"],code:`df.columns = (df.columns.str.strip().str.lower()
    .str.replace(' & ', '_and_')
    .str.replace(' / ', '_')
    .str.replace(' ', '_'))`},{id:"pascal_case",label:"3. PascalCase / Dictionary Map",cols:["StudentID","StudentName","Locality","MathScore","ScienceScore"],code:`df = df.rename(columns={
    'stud_id': 'StudentID',
    'full_name': 'StudentName',
    'math': 'MathScore',
    'sci': 'ScienceScore'
})`},{id:"uppercase",label:"4. UPPERCASE",cols:["STUDENT_ID","FULL_NAME","LOCALITY","MATH_SCORE","SCIENCE_SCORE"],code:"df = df.rename(columns=str.upper)"},{id:"prefix_term1",label:"5. Prefix Namespaced (add_prefix)",cols:["Term1_ID","Term1_Name","Term1_Locality","Term1_Math","Term1_Science"],code:"df = df.add_prefix('Term1_')"}],le=()=>{const[s,m]=p.useState("rename_studio"),[f,S]=p.useState("part1"),[i,w]=p.useState("snake_case"),o=E.find(a=>a.id===f)||E[0],x=O.find(a=>a.id===i)||O[1];return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-cyan-900/40 via-blue-900/30 to-slate-900/60 border border-cyan-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full",children:"Schema Normalization"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 12"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Renaming Columns in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Transform clumsy raw column headers into clean, Pythonic identifiers. Master"," ",e.jsx("code",{className:"text-cyan-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.rename()"}),", vectorized string transformations on"," ",e.jsx("code",{className:"text-cyan-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.columns.str"}),", and table namespacing with"," ",e.jsx("code",{className:"text-cyan-300 bg-slate-800 px-1 py-0.5 rounded",children:"add_prefix()"}),"."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-cyan-500/20",children:"A→B"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>m("rename_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="rename_studio"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🏷️ Header Renaming Studio"}),e.jsxs("button",{onClick:()=>m("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="python_code"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",E.length," Scripts)"]}),e.jsx("button",{onClick:()=>m("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="theory_notes"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>m("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="quiz"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",U.length,")"]})]}),s==="rename_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Select Naming Standard / Transformation Mode"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3",children:O.map(a=>e.jsxs("button",{onClick:()=>w(a.id),className:`p-3.5 rounded-xl text-left border transition-all ${i===a.id?"bg-cyan-950/60 border-cyan-500 text-white shadow-lg shadow-cyan-500/10":"bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-cyan-300",children:a.label}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-1 font-mono truncate",children:[a.cols[0],", ",a.cols[1],"..."]})]},a.id))}),e.jsxs("div",{className:"mt-4 p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 mb-1 font-sans",children:"# Corresponding Pandas Transformation Code:"}),e.jsx("pre",{className:"font-mono text-xs text-cyan-300 whitespace-pre-wrap",children:x.code})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Transformed DataFrame Preview"]}),e.jsxs("span",{className:"text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800",children:["Active Style: ",x.label]})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400 font-mono",children:"Index"}),e.jsx("th",{className:"p-3 text-cyan-300 font-mono font-bold bg-cyan-950/20",children:x.cols[0]}),e.jsx("th",{className:"p-3 text-cyan-300 font-mono font-bold bg-cyan-950/20",children:x.cols[1]}),e.jsx("th",{className:"p-3 text-cyan-300 font-mono font-bold bg-cyan-950/20",children:x.cols[2]}),e.jsx("th",{className:"p-3 text-cyan-300 font-mono font-bold bg-cyan-950/20",children:x.cols[3]}),e.jsx("th",{className:"p-3 text-cyan-300 font-mono font-bold bg-cyan-950/20",children:x.cols[4]})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:oe.map((a,g)=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-500",children:g}),e.jsx("td",{className:"p-3 text-white font-bold",children:a.id}),e.jsx("td",{className:"p-3 text-slate-200 font-sans",children:a.name}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:a.loc}),e.jsx("td",{className:"p-3 text-cyan-300",children:a.math}),e.jsx("td",{className:"p-3 text-cyan-300",children:a.sci})]},a.id))})]})]}),e.jsx(C,{topic:"Schema Cleaning & Downstream ML Compatibility",text:"Never build machine learning pipelines with columns containing spaces, parentheses, or uppercase letters like 'Math (Score / 100)'. Such headers break dot-notation (df.math_score), fail inside pd.query(), and trigger errors when exporting to Parquet, SQL databases, or PySpark. Always clean headers first with df.columns = df.columns.str.lower().str.replace(' ', '_')!"})]}),s==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:E.map(a=>e.jsxs("button",{onClick:()=>S(a.id),className:`p-4 rounded-xl text-left border transition-all ${f===a.id?"bg-cyan-950/60 border-cyan-500 text-white shadow-lg shadow-cyan-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1",children:a.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:a.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:o.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:o.summary})]})}),e.jsx(D,{fileModule:o.code,title:o.fileName})]})]}),s==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(M,{text:ie,title:"Topic 12 Revision Notes: Renaming Columns"})}),s==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(k,{questions:U,title:"Topic 12 Knowledge Check: Renaming Columns"})})]})})},ve=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),de=`"""\r
==============================================================================\r
Topic 13: Sorting Values and Index in Pandas\r
Script 01: Single and Multi-Column Sorting with sort_values()\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84],\r
    "Science": [90, 95, 70, 85, 80, 92, 88],\r
    "Attendance": [95, 98, 80, 92, 85, 94, 90]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. INITIAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Single Column Sorting (Ascending vs Descending)\r
# --------------------------------------------------------------------------\r
section("2. SINGLE COLUMN SORTING (df.sort_values(by='Math', ascending=False))")\r
df_math_desc = df.sort_values(by="Math", ascending=False)\r
print("Ranked by Math Score (Highest to Lowest):")\r
print(df_math_desc[["StudentID", "Name", "Locality", "Math"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. Multi-Column Sorting with Mixed Direction Vectors\r
# --------------------------------------------------------------------------\r
section("3. MULTI-COLUMN SORTING (Locality ASC, Science DESC)")\r
# Sort primarily by Locality (A-Z), and secondarily by Science (Highest first)\r
df_multi = df.sort_values(\r
    by=["Locality", "Science"],\r
    ascending=[True, False]\r
)\r
print(df_multi[["Locality", "Name", "Science", "Math"]])\r
\r
# --------------------------------------------------------------------------\r
# 3. Index Resetting after Sorting (.reset_index(drop=True))\r
# --------------------------------------------------------------------------\r
section("4. CLEANING INDEX WITH .reset_index(drop=True)")\r
# Notice how original row indices were scrambled above. Resetting creates clean 0..N ranks:\r
df_leaderboard = (\r
    df\r
    .sort_values(by="Math", ascending=False)\r
    .reset_index(drop=True)\r
)\r
df_leaderboard.index = df_leaderboard.index + 1  # 1-indexed Rank\r
df_leaderboard.index.name = "Rank"\r
print("Clean Leaderboard with 1-based Rank index:")\r
print(df_leaderboard[["Name", "Math", "Science", "Locality"]])\r
`,ce=`"""\r
==============================================================================\r
Topic 13: Sorting Values and Index in Pandas\r
Script 02: Handling Missing Values (na_position) and Sorting by Index\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [105, 101, 107, 102, 104, 103, 106],\r
    "Name": ["Sachin", "Debangshu", "Abhronila", "Susmita", "Tuhina", "Swadeep", "Mahima"],\r
    "BonusMarks": [10.0, np.nan, 15.0, np.nan, 20.0, 5.0, 18.0]\r
}\r
\r
df = pd.DataFrame(data).set_index("StudentID")\r
section("1. UNSORTED INDEX WITH MISSING VALUES (NaN)")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Missing Value Placement: na_position='last' vs na_position='first'\r
# --------------------------------------------------------------------------\r
section("2. na_position='last' (DEFAULT) VS na_position='first'")\r
# By default, Pandas places NaNs at the very end regardless of ASC/DESC\r
df_na_last = df.sort_values(by="BonusMarks", ascending=False, na_position="last")\r
print("BonusMarks DESC with na_position='last' (default):")\r
print(df_na_last)\r
\r
df_na_first = df.sort_values(by="BonusMarks", ascending=False, na_position="first")\r
print("\\nBonusMarks DESC with na_position='first':")\r
print(df_na_first)\r
\r
# --------------------------------------------------------------------------\r
# 2. Sorting by Row Index (df.sort_index())\r
# --------------------------------------------------------------------------\r
section("3. SORTING BY INDEX (df.sort_index(ascending=True))")\r
df_sorted_by_id = df.sort_index(ascending=True)\r
print("DataFrame ordered by StudentID index (101 to 107):")\r
print(df_sorted_by_id)\r
\r
# --------------------------------------------------------------------------\r
# 3. Sorting by Column Headers Alphabetically (axis=1)\r
# --------------------------------------------------------------------------\r
section("4. SORTING COLUMN AXIS ALPHABETICALLY (df.sort_index(axis=1))")\r
df_cols_sorted = df.sort_index(axis=1, ascending=True)\r
print("Columns ordered alphabetically (BonusMarks -> Name):")\r
print(df_cols_sorted)\r
`,me=`"""\r
==============================================================================\r
Topic 13: Sorting Values and Index in Pandas\r
Script 03: Optimized Top-K / Bottom-K with nlargest() and nsmallest()\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84],\r
    "Science": [90, 95, 70, 85, 80, 92, 88]\r
}\r
\r
df = pd.DataFrame(data)\r
df["TotalMarks"] = df["Math"] + df["Science"]\r
\r
section("1. COMPLETE STUDENT DATASET WITH TOTAL MARKS")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. df.nlargest(): High-Performance Top-N (Heap-based O(N log K))\r
# --------------------------------------------------------------------------\r
section("2. df.nlargest(n=3, columns='TotalMarks') - TOP 3 PERFORMERS")\r
# Much faster than df.sort_values().head(3) on large datasets (10M+ rows)\r
top_3_total = df.nlargest(n=3, columns="TotalMarks")\r
print("Top 3 Students Overall:")\r
print(top_3_total[["StudentID", "Name", "TotalMarks", "Math", "Science"]])\r
\r
# Multi-column tie-breaker with nlargest\r
top_3_tied = df.nlargest(n=3, columns=["Science", "Math"])\r
print("\\nTop 3 by Science (with Math tie-breaker):")\r
print(top_3_tied[["Name", "Science", "Math"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. df.nsmallest(): High-Performance Bottom-N\r
# --------------------------------------------------------------------------\r
section("3. df.nsmallest(n=2, columns='Math') - STUDENTS NEEDING REMEDIAL SUPPORT")\r
remedial_math = df.nsmallest(n=2, columns="Math")\r
print("Bottom 2 Students in Math:")\r
print(remedial_math[["StudentID", "Name", "Locality", "Math"]])\r
\r
# --------------------------------------------------------------------------\r
# 3. Series.nlargest() vs DataFrame.nlargest()\r
# --------------------------------------------------------------------------\r
section("4. SERIES-LEVEL nlargest()")\r
top_scores_series = df["TotalMarks"].nlargest(3)\r
print("Top 3 Scores Series (Values with original indices):")\r
print(top_scores_series)\r
`,pe=`==============================================================================\r
TOPIC 13 NOTE: SORTING VALUES AND INDEX IN PANDAS\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. VALUES SORTING WITH sort_values():\r
   --------------------------------------------------------------------------\r
   - Single Column:\r
     \`df.sort_values(by='Score', ascending=False)\`\r
   - Multi-Column with mixed direction vectors:\r
     \`df.sort_values(by=['Locality', 'Score'], ascending=[True, False])\`\r
     (Sorts Locality A->Z, and within each locality sorts Score high->low).\r
   - Missing Values Placement (na_position):\r
     * \`na_position='last'\` (Default): All NaNs placed at the end.\r
     * \`na_position='first'\`: All NaNs placed at the very top.\r
   - Preserving index vs resetting:\r
     Sorting keeps original index row labels. Call \`.reset_index(drop=True)\` to produce clean 0..N ranks.\r
\r
2. INDEX SORTING WITH sort_index():\r
   --------------------------------------------------------------------------\r
   - Sort Row Index: \`df.sort_index(ascending=True)\`\r
   - Sort Column Headers Alphabetically: \`df.sort_index(axis=1, ascending=True)\`\r
   - MultiIndex levels: \`df.sort_index(level='City')\`\r
\r
3. HIGH-PERFORMANCE TOP-K & BOTTOM-K (nlargest / nsmallest):\r
   --------------------------------------------------------------------------\r
   - \`df.nlargest(n=5, columns='TotalMarks')\`\r
   - \`df.nsmallest(n=3, columns='Price')\`\r
   - Algorithmic Advantage:\r
     * Full sort (\`sort_values().head(k)\`) takes O(N log N) time and requires allocating memory for entire sorted array.\r
     * \`nlargest(k)\` uses an internal Min-Heap data structure with O(N log K) time complexity, which is vastly faster when extracting top 10 from 10,000,000 rows.\r
   - Note: Only works on numeric columns.\r
\r
4. MACHINE LEARNING & TIME-SERIES IMPORTANCE:\r
   --------------------------------------------------------------------------\r
   - Time-series datasets MUST be sorted chronologically before rolling windows, lag features, or cumulative sums:\r
     \`df = df.sort_values(by='timestamp').reset_index(drop=True)\`\r
   - Cross-validation split (TimeSeriesSplit) assumes strictly chronological ordering.\r
`,z=[{id:1,question:"How do you sort a DataFrame first by 'Locality' ascending and then by 'Math' descending?",options:["df.sort_values(by=['Locality', 'Math'], ascending=[True, False])","df.sort(['Locality', 'Math'], order=['asc', 'desc'])","df.sort_values(by='Locality', ascending=True).sort_values(by='Math', ascending=False)","df.order_by(['Locality', '-Math'])"],correctAnswer:"df.sort_values(by=['Locality', 'Math'], ascending=[True, False])",explanation:"df.sort_values() accepts a list of column names for 'by' and a corresponding list of boolean flags for 'ascending' to define precise multi-column hierarchical sorting."},{id:2,question:"By default, where does Pandas place missing (NaN) values when sorting in ascending or descending order?",options:["At the end of the DataFrame (na_position='last')","At the beginning of the DataFrame (na_position='first')","It deletes all rows containing NaNs","It raises a MissingValueSortError"],correctAnswer:"At the end of the DataFrame (na_position='last')",explanation:"Pandas defaults to na_position='last', placing all missing NaN values at the very bottom of the result regardless of whether ascending is True or False."},{id:3,question:"Why is df.nlargest(5, 'Revenue') significantly faster than df.sort_values('Revenue', ascending=False).head(5) on a 10-million row dataset?",options:["nlargest uses an O(N log K) heap algorithm without sorting the entire 10M-row array","nlargest ignores floats and only works on binary integers","nlargest automatically parallelizes across 100 GPU cores","nlargest samples only the top 100 rows randomly"],correctAnswer:"nlargest uses an O(N log K) heap algorithm without sorting the entire 10M-row array",explanation:"df.nlargest() utilizes a specialized heap selection algorithm running in O(N log K) time, avoiding the expensive O(N log N) full array sort and excessive memory reallocations."},{id:4,question:"Which method sorts the DataFrame by its row index labels instead of column values?",options:["df.sort_index()","df.sort_values(by='index')","df.order_index()","df.reindex_sorted()"],correctAnswer:"df.sort_index()",explanation:"df.sort_index() sorts the DataFrame along the specified axis based on the index labels (by default axis=0 for row index, or axis=1 for column headers)."},{id:5,question:"What does the 'drop=True' parameter in df.reset_index(drop=True) achieve after sorting?",options:["It discards the old scrambled index instead of inserting it as a new column","It drops all rows containing duplicate values","It drops all NaN values from the DataFrame","It resets column names back to 0, 1, 2"],correctAnswer:"It discards the old scrambled index instead of inserting it as a new column",explanation:"Without drop=True, reset_index() moves the existing index into a new regular column named 'index'. Setting drop=True discards the old index completely and resets the index to default range 0..N-1."}],F=[{id:"part1",fileName:"01_single_and_multi_column_sorting.py",title:"1. Single & Multi-Column Sorting (sort_values)",badge:"df.sort_values()",code:de,summary:"Sort DataFrames across single or multiple hierarchical columns with mixed ascending/descending direction vectors."},{id:"part2",fileName:"02_na_position_and_sort_index.py",title:"2. na_position & sort_index (Row/Col Axis)",badge:"na_position & sort_index",code:ce,summary:"Control NaN positioning ('first' vs 'last') and sort the DataFrame along row index labels or column header axes."},{id:"part3",fileName:"03_nlargest_nsmallest_top_k.py",title:"3. High-Performance Top-K (nlargest/nsmallest)",badge:"nlargest & nsmallest",code:me,summary:"Extract top or bottom performers with O(N log K) heap-based efficiency without allocating full-array sort buffers."}],B=[{id:101,name:"Debangshu",locality:"Barrackpore",math:85,sci:90,total:175},{id:102,name:"Susmita",locality:"Shyamnagar",math:92,sci:95,total:187},{id:103,name:"Swadeep",locality:"Ichapur",math:65,sci:70,total:135},{id:104,name:"Tuhina",locality:"Naihati",math:88,sci:85,total:173},{id:105,name:"Sachin",locality:"Kolkata",math:78,sci:80,total:158},{id:106,name:"Mahima",locality:"Barrackpore",math:90,sci:92,total:182},{id:107,name:"Abhronila",locality:"Titagarh",math:84,sci:88,total:172}],he=()=>{const[s,m]=p.useState("sort_studio"),[f,S]=p.useState("part1"),[i,w]=p.useState("total"),[o,x]=p.useState(!1),[a,g]=p.useState("all"),u=F.find(l=>l.id===f)||F[0],b=(()=>{let l=[...B];return l.sort((t,h)=>{let c=t[i],n=h[i];return typeof c=="string"?o?c.localeCompare(n):n.localeCompare(c):o?c-n:n-c}),a==="top3"?[...B].sort((h,c)=>c.total-h.total).slice(0,3):a==="bottom2"?[...B].sort((h,c)=>h.math-c.math).slice(0,2):l})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-violet-900/40 via-purple-900/30 to-slate-900/60 border border-violet-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full",children:"Ordering & Ranking"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 13"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Sorting Values and Index in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Structure your data hierarchically: sort by multiple columns with"," ",e.jsx("code",{className:"text-violet-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.sort_values()"}),", position NaNs, reorder row indices, and perform lightning-fast Top-K extraction using"," ",e.jsx("code",{className:"text-violet-300 bg-slate-800 px-1 py-0.5 rounded",children:"nlargest()"})," and"," ",e.jsx("code",{className:"text-violet-300 bg-slate-800 px-1 py-0.5 rounded",children:"nsmallest()"}),"."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-mono text-2xl font-bold shadow-lg shadow-violet-500/20",children:"⇅"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>m("sort_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="sort_studio"?"bg-violet-600 text-white shadow-lg shadow-violet-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🏆 Leaderboard & Sorting Studio"}),e.jsxs("button",{onClick:()=>m("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="python_code"?"bg-violet-600 text-white shadow-lg shadow-violet-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",F.length," Scripts)"]}),e.jsx("button",{onClick:()=>m("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="theory_notes"?"bg-violet-600 text-white shadow-lg shadow-violet-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>m("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="quiz"?"bg-violet-600 text-white shadow-lg shadow-violet-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",z.length,")"]})]}),s==="sort_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Dynamic Sorting Configuration"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Sort By Column (by='...')"}),e.jsxs("select",{value:i,disabled:a!=="all",onChange:l=>w(l.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-violet-300 focus:outline-none focus:border-violet-500 font-mono disabled:opacity-50",children:[e.jsx("option",{value:"total",children:"TotalMarks (Math + Sci)"}),e.jsx("option",{value:"math",children:"Math"}),e.jsx("option",{value:"sci",children:"Science"}),e.jsx("option",{value:"name",children:"Name (Alphabetical)"}),e.jsx("option",{value:"locality",children:"Locality"}),e.jsx("option",{value:"id",children:"StudentID"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Direction (ascending=...)"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{disabled:a!=="all",onClick:()=>x(!1),className:`px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${!o&&a==="all"?"bg-violet-600 text-white shadow-md shadow-violet-600/30":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"} disabled:opacity-50`,children:"Descending (High→Low)"}),e.jsx("button",{disabled:a!=="all",onClick:()=>x(!0),className:`px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${o&&a==="all"?"bg-violet-600 text-white shadow-md shadow-violet-600/30":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"} disabled:opacity-50`,children:"Ascending (Low→High)"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Optimized Mode (nlargest / nsmallest)"}),e.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[e.jsx("button",{onClick:()=>g("all"),className:`px-2 py-2 rounded-xl text-xs font-semibold transition-all ${a==="all"?"bg-violet-600 text-white":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"Full Sort"}),e.jsx("button",{onClick:()=>g("top3"),className:`px-2 py-2 rounded-xl text-xs font-semibold transition-all ${a==="top3"?"bg-emerald-600 text-white":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"nlargest(3)"}),e.jsx("button",{onClick:()=>g("bottom2"),className:`px-2 py-2 rounded-xl text-xs font-semibold transition-all ${a==="bottom2"?"bg-rose-600 text-white":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"nsmallest(2)"})]})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-violet-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Python code:"}),e.jsxs("div",{className:"mt-1",children:[a==="top3"&&e.jsx("span",{className:"text-emerald-400",children:"df.nlargest(n=3, columns='TotalMarks')"}),a==="bottom2"&&e.jsx("span",{className:"text-rose-400",children:"df.nsmallest(n=2, columns='Math')"}),a==="all"&&e.jsx("span",{children:`df.sort_values(by='${i==="total"?"TotalMarks":i}', ascending=${o?"True":"False"}).reset_index(drop=True)`})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsx("div",{className:"flex items-center justify-between mb-4",children:e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Sorted DataFrame Leaderboard (",b.length," Rows)"]})}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-violet-400 font-bold",children:"Rank"}),e.jsx("th",{className:"p-3 text-slate-400 font-mono",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300 font-semibold",children:"Student Name"}),e.jsx("th",{className:"p-3 text-slate-300 font-semibold",children:"Locality"}),e.jsx("th",{className:"p-3 text-cyan-300 font-semibold",children:"Math"}),e.jsx("th",{className:"p-3 text-cyan-300 font-semibold",children:"Science"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"Total Marks"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:b.map((l,t)=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3",children:e.jsx("span",{className:`w-6 h-6 inline-flex items-center justify-center rounded-full text-xs font-bold ${t===0?"bg-amber-400 text-slate-950 shadow-md shadow-amber-400/40":t===1?"bg-slate-300 text-slate-950":t===2?"bg-amber-700 text-white":"bg-slate-800 text-slate-400"}`,children:t+1})}),e.jsx("td",{className:"p-3 text-slate-400",children:l.id}),e.jsx("td",{className:"p-3 text-slate-100 font-sans font-semibold",children:l.name}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:l.locality}),e.jsx("td",{className:"p-3 text-cyan-300",children:l.math}),e.jsx("td",{className:"p-3 text-cyan-300",children:l.sci}),e.jsxs("td",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/10 text-sm",children:[l.total," / 200"]})]},l.id))})]})]}),e.jsx(C,{topic:"Sorting Mechanics & Algorithmic Scalability in ML",text:"Sorting seems straightforward, but at production scale with 50 million records, choosing df.nlargest(10, 'Probability') over df.sort_values().head(10) saves seconds of runtime and gigabytes of memory! Also, remember that time-series ML models strictly require prior chronological sorting before computing rolling moving averages or lag features."})]}),s==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:F.map(l=>e.jsxs("button",{onClick:()=>S(l.id),className:`p-4 rounded-xl text-left border transition-all ${f===l.id?"bg-violet-950/60 border-violet-500 text-white shadow-lg shadow-violet-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-violet-400 uppercase tracking-wider mb-1",children:l.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:l.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:l.summary})]},l.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:u.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:u.summary})]})}),e.jsx(D,{fileModule:u.code,title:u.fileName})]})]}),s==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(M,{text:pe,title:"Topic 13 Revision Notes: Sorting Values & Index"})}),s==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(k,{questions:z,title:"Topic 13 Knowledge Check: Sorting Values & Index"})})]})})},je=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})),ue=`"""\r
==============================================================================\r
Topic 14: Grouping Data with groupby() in Pandas\r
Script 01: The Split-Apply-Combine Paradigm & Group Operations\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Student dataset with diverse localities and subjects\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore"],\r
    "Department": ["Computer Science", "Computer Science", "Commerce", "Science", "Commerce", "Computer Science", "Science", "Commerce"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATASET")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Understanding the DataFrameGroupBy Object\r
# --------------------------------------------------------------------------\r
section("2. THE DataFrameGroupBy OBJECT (LAZY EVALUATION)")\r
grouped = df.groupby("Locality")\r
print("Grouped object representation:", grouped)\r
print(f"Total Unique Groups Identified: {grouped.ngroups}")\r
print("Group Keys & Row Indices Dictionary:")\r
for k, v in grouped.groups.items():\r
    print(f"  - {k:<15} -> Row indices: {v.tolist()}")\r
\r
# --------------------------------------------------------------------------\r
# 2. Extracting a Specific Group with .get_group()\r
# --------------------------------------------------------------------------\r
section("3. EXTRACTING A SPECIFIC SUBSET WITH .get_group()")\r
barrackpore_group = grouped.get_group("Barrackpore")\r
print("All student records residing in 'Barrackpore':")\r
print(barrackpore_group[["StudentID", "Name", "Department", "Math", "Science"]])\r
\r
# --------------------------------------------------------------------------\r
# 3. Iterating Over Groups in Python\r
# --------------------------------------------------------------------------\r
section("4. ITERATING OVER GROUPS (for locality, group_df in grouped)")\r
for loc_name, group_df in grouped:\r
    avg_math = group_df["Math"].mean()\r
    print(f"Locality: {loc_name:<15} | Students: {len(group_df)} | Mean Math: {avg_math:.1f}")\r
\r
# --------------------------------------------------------------------------\r
# 4. Group Size vs Count\r
# --------------------------------------------------------------------------\r
section("5. GROUP SIZES (.size() VS .count())")\r
# .size() counts total rows per group (including NaNs)\r
# .count() counts valid non-null entries per column\r
print("Total records per Locality (.size()):")\r
print(grouped.size())\r
`,xe=`"""\r
==============================================================================\r
Topic 14: Grouping Data with groupby() in Pandas\r
Script 02: Multi-Column Grouping & as_index=False Configuration\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore"],\r
    "Department": ["Computer Science", "Computer Science", "Commerce", "Science", "Commerce", "Computer Science", "Science", "Commerce"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82]\r
}\r
\r
df = pd.DataFrame(data)\r
\r
# --------------------------------------------------------------------------\r
# 1. Multi-Column Grouping (Locality & Department)\r
# --------------------------------------------------------------------------\r
section("1. MULTI-COLUMN GROUPING (Locality + Department)")\r
multi_group = df.groupby(["Locality", "Department"])[["Math", "Science"]].mean()\r
print("Multi-level Grouped Means (Creates MultiIndex on Rows):")\r
print(multi_group)\r
print("\\nMultiIndex Row Levels:", multi_group.index.names)\r
\r
# --------------------------------------------------------------------------\r
# 2. as_index=False (SQL-like Flattened Tabular Output)\r
# --------------------------------------------------------------------------\r
section("2. as_index=False (FLATTENED / SQL GROUP BY EQUIVALENT)")\r
# By default, grouping columns become row index labels.\r
# Setting as_index=False keeps grouping columns as standard DataFrame columns!\r
df_flat = df.groupby("Department", as_index=False)[["Math", "Science"]].mean().round(2)\r
print("Flat Tabular DataFrame (as_index=False):")\r
print(df_flat)\r
\r
# --------------------------------------------------------------------------\r
# 3. reset_index() on GroupBy Results\r
# --------------------------------------------------------------------------\r
section("3. ALTERNATIVE: .groupby(...).mean().reset_index()")\r
df_reset = df.groupby(["Locality", "Department"])[["Math", "Science"]].mean().reset_index()\r
print(df_reset)\r
`,fe=`"""\r
==============================================================================\r
Topic 14: Grouping Data with groupby() in Pandas\r
Script 03: Advanced Group Transformations (.transform) and Group Filtering (.filter)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore"],\r
    "Department": ["Computer Science", "Computer Science", "Commerce", "Science", "Commerce", "Computer Science", "Science", "Commerce"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. df.groupby().transform(): Adding Group-Level Statistics Back to Original Rows\r
# --------------------------------------------------------------------------\r
section("2. .transform() FOR FEATURE ENGINEERING (SAME OUTPUT LENGTH AS INPUT)")\r
# Unlike .mean() which collapses rows, .transform('mean') broadcasts the group mean\r
# back to EVERY original row corresponding to that group!\r
df["Dept_Avg_Math"] = df.groupby("Department")["Math"].transform("mean").round(1)\r
\r
# Deviation from department average (Key ML feature!)\r
df["Math_Diff_From_Dept_Avg"] = df["Math"] - df["Dept_Avg_Math"]\r
\r
print("DataFrame with Group-Broadcasted Feature:")\r
print(df[["Name", "Department", "Math", "Dept_Avg_Math", "Math_Diff_From_Dept_Avg"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. df.groupby().filter(): Dropping Entire Groups Based on a Boolean Property\r
# --------------------------------------------------------------------------\r
section("3. .filter() FOR PRUNING ENTIRE GROUPS")\r
# Keep only departments that have MORE THAN 2 students enrolled\r
df_popular_depts = df.groupby("Department").filter(lambda g: len(g) >= 3)\r
print("Students in departments with >= 3 enrolled students (Computer Science & Commerce):")\r
print(df_popular_depts[["StudentID", "Name", "Department", "Math"]])\r
`,ge=`==============================================================================\r
TOPIC 14 NOTE: GROUPING DATA WITH groupby() IN PANDAS\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. THE SPLIT-APPLY-COMBINE PARADIGM:\r
   --------------------------------------------------------------------------\r
   - Coined by Hadley Wickham; foundational to Pandas group analytics:\r
     1. SPLIT: Break DataFrame into discrete subsets based on one or more keys.\r
     2. APPLY: Compute summary aggregation, broadcast transform, or filter condition.\r
     3. COMBINE: Merge results back into a unified DataFrame or Series.\r
\r
2. THE THREE MODES OF GROUP OPERATIONS:\r
   --------------------------------------------------------------------------\r
   a) Aggregation (Reduces dimension to 1 value per group):\r
      \`df.groupby('Department')['Salary'].mean()\`\r
      - Reduces N rows down to G rows (where G is number of unique groups).\r
\r
   b) Transformation (Preserves original DataFrame shape N -> N):\r
      \`df['Dept_Avg'] = df.groupby('Department')['Salary'].transform('mean')\`\r
      - Crucial for ML feature engineering: compute group standard deviations, z-scores per cohort, percentage share within department without manual joins!\r
\r
   c) Filtration (Retains or discards entire groups based on boolean test):\r
      \`df.groupby('Store').filter(lambda x: x['Sales'].sum() > 100000)\`\r
      - Keeps only records belonging to groups satisfying the predicate.\r
\r
3. KEY CONFIGURATION PARAMETERS:\r
   --------------------------------------------------------------------------\r
   - \`as_index=False\`:\r
     * By default, grouping columns become row index labels (creating a MultiIndex if multiple keys).\r
     * \`as_index=False\` produces standard flat tabular DataFrames (identical to SQL GROUP BY).\r
   - \`.get_group(key)\`:\r
     * Fast retrieval of all rows matching a specific group key.\r
   - \`.size()\` vs \`.count()\`:\r
     * \`.size()\`: Returns total row count per group (including NaNs).\r
     * \`.count()\`: Returns count of non-null values per column within each group.\r
`,$=[{id:1,question:"What are the three steps in the Split-Apply-Combine paradigm of Pandas groupby()?",options:["Split data into groups -> Apply a function to each group -> Combine results into a new data structure","Sort data -> Filter outliers -> Plot histogram","Select columns -> Impute missing values -> Export to CSV","Sample rows -> Scale numeric features -> Train model"],correctAnswer:"Split data into groups -> Apply a function to each group -> Combine results into a new data structure",explanation:"Pandas groupby follows the Split-Apply-Combine architecture: splitting the DataFrame into groups based on key columns, applying a computation (aggregation, transform, or filter), and combining the outputs back together."},{id:2,question:"How can you prevent the grouping column from becoming the row index in the resulting DataFrame?",options:["df.groupby('Department', as_index=False).mean()","df.groupby('Department', no_index=True).mean()","df.groupby('Department', flat=True).mean()","df.groupby('Department').mean(drop_index=True)"],correctAnswer:"df.groupby('Department', as_index=False).mean()",explanation:"Setting as_index=False retains the grouping columns as regular standard columns in the returned DataFrame, behaving like a traditional SQL GROUP BY."},{id:3,question:"What is the primary difference between df.groupby('City')['Score'].mean() and df.groupby('City')['Score'].transform('mean')?",options:["mean() collapses rows to 1 per group, while transform('mean') returns a Series with the exact same length as the original DataFrame","mean() only works on integers, while transform() works on text","transform() permanently deletes duplicate values","mean() creates an Excel file automatically"],correctAnswer:"mean() collapses rows to 1 per group, while transform('mean') returns a Series with the exact same length as the original DataFrame",explanation:"transform('mean') computes the group mean but broadcasts the resulting values back across every original row in that group, making it identical in length to the parent DataFrame—ideal for feature engineering."},{id:4,question:"Which method retrieves all original rows corresponding strictly to the 'Barrackpore' group from a DataFrameGroupBy object?",options:["grouped.get_group('Barrackpore')","grouped.fetch('Barrackpore')","grouped['Barrackpore']","grouped.select_group('Barrackpore')"],correctAnswer:"grouped.get_group('Barrackpore')",explanation:"The .get_group('key') method on a DataFrameGroupBy object extracts the subset DataFrame containing all records belonging to the specified key."},{id:5,question:"What is the difference between grouped.size() and grouped.count()?",options:["size() counts all rows including NaNs, while count() counts only non-null values per column","size() returns byte size in RAM, while count() counts rows","count() is 100x faster than size()","There is no difference"],correctAnswer:"size() counts all rows including NaNs, while count() counts only non-null values per column",explanation:"grouped.size() returns a Series of total row counts per group regardless of NaN presence, whereas grouped.count() computes non-null tallies for each individual column."}],L=[{id:"part1",fileName:"01_split_apply_combine_groupby.py",title:"1. Split-Apply-Combine & Group Operations",badge:"groupby(), get_group(), size()",code:ue,summary:"Understand the DataFrameGroupBy lazy object, extract group subsets with .get_group(), iterate over cohorts, and compare size() vs count()."},{id:"part2",fileName:"02_as_index_and_multi_column_grouping.py",title:"2. Multi-Column Grouping & as_index=False",badge:"MultiIndex & as_index=False",code:xe,summary:"Perform multi-level hierarchical grouping across multiple categorical keys and use as_index=False for SQL-like flat tabular results."},{id:"part3",fileName:"03_transform_and_filter_groups.py",title:"3. Advanced Group .transform() & .filter()",badge:".transform() & .filter()",code:fe,summary:"Broadcast cohort statistics back to full-length DataFrames for ML feature engineering using .transform(), and prune cohorts using .filter()."}],I=[{id:101,name:"Debangshu",locality:"Barrackpore",dept:"Computer Science",math:85,sci:90},{id:102,name:"Susmita",locality:"Shyamnagar",dept:"Computer Science",math:92,sci:95},{id:103,name:"Swadeep",locality:"Ichapur",dept:"Commerce",math:65,sci:70},{id:104,name:"Tuhina",locality:"Naihati",dept:"Science",math:88,sci:85},{id:105,name:"Sachin",locality:"Kolkata",dept:"Commerce",math:78,sci:80},{id:106,name:"Mahima",locality:"Barrackpore",dept:"Computer Science",math:90,sci:92},{id:107,name:"Abhronila",locality:"Titagarh",dept:"Science",math:84,sci:88},{id:108,name:"Debangshu",locality:"Barrackpore",dept:"Commerce",math:80,sci:82}],be=()=>{const[s,m]=p.useState("groupby_studio"),[f,S]=p.useState("part1"),[i,w]=p.useState("dept"),[o,x]=p.useState("agg_mean"),[a,g]=p.useState("Computer Science"),u=L.find(n=>n.id===f)||L[0],j=Array.from(new Set(I.map(n=>n[i]))),b=()=>j.map(n=>{const d=I.filter(_=>_[i]===n),r=d.length,N=(d.reduce((_,T)=>_+T.math,0)/r).toFixed(1),v=(d.reduce((_,T)=>_+T.sci,0)/r).toFixed(1),A=d.reduce((_,T)=>_+T.math,0),q=d.reduce((_,T)=>_+T.sci,0);return{groupKey:n,count:r,mathAvg:Number(N),sciAvg:Number(v),mathSum:A,sciSum:q}}),l=()=>{const n={};return j.forEach(d=>{const r=I.filter(N=>N[i]===d);n[d]=(r.reduce((N,v)=>N+v.math,0)/r.length).toFixed(1)}),I.map(d=>{const r=Number(n[d[i]]),N=(d.math-r).toFixed(1);return{...d,groupAvg:r,diff:N}})},t=b(),h=l(),c=I.filter(n=>n[i]===a);return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900/60 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full",children:"Cohort & Aggregation Engine"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 14"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Grouping Data with groupby() in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Harness the power of the Split-Apply-Combine architecture. Aggregate cohort metrics, isolate specific groups with"," ",e.jsx("code",{className:"text-indigo-300 bg-slate-800 px-1 py-0.5 rounded",children:".get_group()"}),", and engineer group-broadcasted features with"," ",e.jsx("code",{className:"text-indigo-300 bg-slate-800 px-1 py-0.5 rounded",children:".transform()"}),"."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-indigo-500/20",children:"☷ G"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>m("groupby_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="groupby_studio"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🧩 Split-Apply-Combine Studio"}),e.jsxs("button",{onClick:()=>m("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="python_code"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",L.length," Scripts)"]}),e.jsx("button",{onClick:()=>m("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="theory_notes"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>m("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${s==="quiz"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",$.length,")"]})]}),s==="groupby_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Configure Split-Apply-Combine Parameters"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"1. Grouping Column (df.groupby)"}),e.jsxs("select",{value:i,onChange:n=>{w(n.target.value),g(n.target.value==="dept"?"Computer Science":"Barrackpore")},className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-indigo-300 focus:outline-none focus:border-indigo-500 font-mono",children:[e.jsx("option",{value:"dept",children:"Department (3 Cohorts)"}),e.jsx("option",{value:"locality",children:"Locality (6 Towns)"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"2. Applied Operation"}),e.jsxs("select",{value:o,onChange:n=>x(n.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-indigo-300 focus:outline-none focus:border-indigo-500 font-mono",children:[e.jsx("option",{value:"agg_mean",children:"Aggregation: .mean() (Collapsed Rows)"}),e.jsx("option",{value:"agg_sum",children:"Aggregation: .sum() (Total Points)"}),e.jsx("option",{value:"transform",children:"Transformation: .transform('mean') (Broadcasted)"}),e.jsx("option",{value:"get_group",children:"Subset Extraction: .get_group()"})]})]}),o==="get_group"&&e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Target Group Key (.get_group)"}),e.jsx("select",{value:a,onChange:n=>g(n.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-indigo-300 focus:outline-none focus:border-indigo-500 font-mono",children:j.map(n=>e.jsx("option",{value:n,children:n},n))})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Pandas Operation:"}),e.jsxs("div",{className:"mt-1",children:[o==="agg_mean"&&e.jsx("span",{children:`df.groupby('${i==="dept"?"Department":"Locality"}', as_index=False)[['Math', 'Science']].mean()`}),o==="agg_sum"&&e.jsx("span",{children:`df.groupby('${i==="dept"?"Department":"Locality"}', as_index=False)[['Math', 'Science']].sum()`}),o==="transform"&&e.jsx("span",{className:"text-purple-300",children:`df['Group_Mean_Math'] = df.groupby('${i==="dept"?"Department":"Locality"}')['Math'].transform('mean')`}),o==="get_group"&&e.jsx("span",{className:"text-teal-300",children:`df.groupby('${i==="dept"?"Department":"Locality"}').get_group('${a}')`})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{children:"📊"})," Output DataFrame Preview"]}),(o==="agg_mean"||o==="agg_sum")&&e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-indigo-300 font-bold",children:i==="dept"?"Department":"Locality"}),e.jsx("th",{className:"p-3 text-slate-400",children:"Student Count (.size())"}),e.jsx("th",{className:"p-3 text-cyan-300 font-bold",children:o==="agg_mean"?"Math Mean Score":"Math Total Score"}),e.jsx("th",{className:"p-3 text-cyan-300 font-bold",children:o==="agg_mean"?"Science Mean Score":"Science Total Score"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:t.map(n=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-white font-sans font-bold",children:n.groupKey}),e.jsxs("td",{className:"p-3 text-slate-400",children:[n.count," students"]}),e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:o==="agg_mean"?n.mathAvg:n.mathSum}),e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:o==="agg_mean"?n.sciAvg:n.sciSum})]},n.groupKey))})]}),o==="transform"&&e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Name"}),e.jsx("th",{className:"p-3 text-indigo-300 font-bold",children:i==="dept"?"Department":"Locality"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Math Score"}),e.jsx("th",{className:"p-3 text-purple-300 font-bold bg-purple-950/20",children:"Cohort Group Mean (.transform)"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"Math - Group Mean (Feature)"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:h.map(n=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-400",children:n.id}),e.jsx("td",{className:"p-3 text-slate-100 font-sans font-semibold",children:n.name}),e.jsx("td",{className:"p-3 text-indigo-300 font-sans",children:n[i]}),e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:n.math}),e.jsx("td",{className:"p-3 text-purple-300 font-bold bg-purple-950/10",children:n.groupAvg}),e.jsx("td",{className:`p-3 font-bold bg-emerald-950/10 ${Number(n.diff)>=0?"text-emerald-400":"text-rose-400"}`,children:Number(n.diff)>=0?`+${n.diff}`:n.diff})]},n.id+n.name))})]}),o==="get_group"&&e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Name"}),e.jsx("th",{className:"p-3 text-indigo-300 font-bold",children:i==="dept"?"Department":"Locality"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Math Score"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Science Score"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:c.map(n=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-400",children:n.id}),e.jsx("td",{className:"p-3 text-slate-100 font-sans font-semibold",children:n.name}),e.jsx("td",{className:"p-3 text-indigo-300 font-sans",children:n[i]}),e.jsx("td",{className:"p-3 text-cyan-300",children:n.math}),e.jsx("td",{className:"p-3 text-cyan-300",children:n.sci})]},n.id+n.name))})]})]}),e.jsx(C,{topic:"Why .transform() is a Game-Changer in Machine Learning",text:"Most beginners only know df.groupby().mean(), which collapses all rows. But in predictive ML, you need feature engineering on individual rows! With .transform('mean'), Pandas computes cohort statistics and broadcasts them directly across each student row. This lets you calculate deviation features like (Math - Dept_Mean_Math) instantly without cumbersome table joins!"})]}),s==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:L.map(n=>e.jsxs("button",{onClick:()=>S(n.id),className:`p-4 rounded-xl text-left border transition-all ${f===n.id?"bg-indigo-950/60 border-indigo-500 text-white shadow-lg shadow-indigo-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-indigo-400 uppercase tracking-wider mb-1",children:n.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:n.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:u.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:u.summary})]})}),e.jsx(D,{fileModule:u.code,title:u.fileName})]})]}),s==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(M,{text:ge,title:"Topic 14 Revision Notes: Grouping Data with groupby()"})}),s==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(k,{questions:$,title:"Topic 14 Knowledge Check: Grouping Data with groupby()"})})]})})},Te=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"}));export{we as T,_e as a,ve as b,je as c,Te as d};
