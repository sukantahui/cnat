import{b as p,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as _}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T as v,P as j,F as w}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const W=`"""\r
==============================================================================\r
Topic 20: Worked Example 1 - Loading & Exploring a Student Dataset\r
Script 01: Dataset Ingestion, Structural Inspection & Type Verification\r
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
# Comprehensive Student Dataset from Coder & AccoTax, Barrackpore\r
student_records = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Aniket", "Priyanka"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore", "Palta", "Shyamnagar"],\r
    "Department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "Commerce", "CSE", "Science"],\r
    "Attendance_%": [92.5, 96.0, 78.5, 88.0, 82.0, 94.5, 89.0, 85.0, 91.0, 97.5],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80, 86, 95],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82, 89, 98]\r
}\r
\r
df = pd.DataFrame(student_records)\r
section("1. FIRST 5 ROWS (df.head())")\r
print(df.head())\r
\r
# --------------------------------------------------------------------------\r
# 1. Structural Metadata & Memory Inspection\r
# --------------------------------------------------------------------------\r
section("2. STRUCTURAL SUMMARY (df.info())")\r
df.info()\r
\r
section("3. SHAPE, DIMENSIONS & COLUMN TYPES")\r
print(f"Shape: {df.shape[0]} rows x {df.shape[1]} columns")\r
print(f"Total Elements (size): {df.size}")\r
print("\\nData Types:")\r
print(df.dtypes)\r
\r
# --------------------------------------------------------------------------\r
# 2. Missing Value & Cardinality Audit\r
# --------------------------------------------------------------------------\r
section("4. DATA QUALITY AUDIT (NULLS & CARDINALITY)")\r
quality_audit = pd.DataFrame({\r
    "Data_Type": df.dtypes,\r
    "Null_Count": df.isna().sum(),\r
    "Null_Pct (%)": (df.isna().mean() * 100).round(2),\r
    "Unique_Values": df.nunique()\r
})\r
print(quality_audit)\r
`,H=`"""\r
==============================================================================\r
Topic 20: Worked Example 1 - Loading & Exploring a Student Dataset\r
Script 02: Statistical Profiling, Five-Number Summary & Outlier Check\r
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
student_records = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Aniket", "Priyanka"],\r
    "Department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "Commerce", "CSE", "Science"],\r
    "Attendance_%": [92.5, 96.0, 78.5, 88.0, 82.0, 94.5, 89.0, 85.0, 91.0, 97.5],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80, 86, 95],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82, 89, 98]\r
}\r
\r
df = pd.DataFrame(student_records)\r
\r
# --------------------------------------------------------------------------\r
# 1. Five-Number Summary on Numerical Variables\r
# --------------------------------------------------------------------------\r
section("1. FIVE-NUMBER SUMMARY (df.describe())")\r
print(df[["Attendance_%", "Math", "Science"]].describe().round(2))\r
\r
# --------------------------------------------------------------------------\r
# 2. Spread, IQR & Skewness Profiling\r
# --------------------------------------------------------------------------\r
section("2. DISPERSION & SKEWNESS")\r
for col in ["Math", "Science", "Attendance_%"]:\r
    q25 = df[col].quantile(0.25)\r
    q75 = df[col].quantile(0.75)\r
    iqr = q75 - q25\r
    skew = df[col].skew()\r
    print(f"[{col:<12}] Median: {df[col].median():<5.1f} | IQR: {iqr:<5.1f} | Skewness: {skew:+.2f}")\r
\r
# --------------------------------------------------------------------------\r
# 3. Categorical Profiling with describe(include='object')\r
# --------------------------------------------------------------------------\r
section("3. CATEGORICAL FEATURE PROFILE (df.describe(include=['object']))")\r
print(df.describe(include=["object"]))\r
`,U=`"""\r
==============================================================================\r
Topic 20: Worked Example 1 - Loading & Exploring a Student Dataset\r
Script 03: Demographics, Cross-Tabulations & Key Analytical Takeaways\r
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
student_records = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Aniket", "Priyanka"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore", "Palta", "Shyamnagar"],\r
    "Department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "Commerce", "CSE", "Science"],\r
    "Attendance_%": [92.5, 96.0, 78.5, 88.0, 82.0, 94.5, 89.0, 85.0, 91.0, 97.5],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80, 86, 95],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82, 89, 98]\r
}\r
\r
df = pd.DataFrame(student_records)\r
df["TotalMarks"] = df["Math"] + df["Science"]\r
\r
# --------------------------------------------------------------------------\r
# 1. Cross-Tabulation: Locality vs Department\r
# --------------------------------------------------------------------------\r
section("1. CROSS-TABULATION (pd.crosstab(Locality, Department))")\r
ct = pd.crosstab(df["Locality"], df["Department"], margins=True)\r
print(ct)\r
\r
# --------------------------------------------------------------------------\r
# 2. Top-Performing Students by Department\r
# --------------------------------------------------------------------------\r
section("2. TOP PERFORMERS BY DEPARTMENT")\r
top_per_dept = df.sort_values(by=["Department", "TotalMarks"], ascending=[True, False]).groupby("Department").head(1)\r
print(top_per_dept[["Department", "Name", "Locality", "Math", "Science", "TotalMarks"]])\r
\r
# --------------------------------------------------------------------------\r
# 3. Correlation Matrix Between Attendance and Exam Scores\r
# --------------------------------------------------------------------------\r
section("3. PEARSON CORRELATION MATRIX (df.corr())")\r
corr = df[["Attendance_%", "Math", "Science", "TotalMarks"]].corr().round(3)\r
print(corr)\r
`,z=`==============================================================================\r
TOPIC 20 NOTE: WORKED EXAMPLE 1 - LOADING & EXPLORING A DATASET\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. SYSTEMATIC 6-STEP EXPLORATORY DATA ANALYSIS (EDA) CHECKLIST:\r
   --------------------------------------------------------------------------\r
   Step 1: First Impressions & Structure:\r
           - Call \`df.head(5)\` and \`df.tail(5)\`.\r
           - Inspect \`df.shape\` (N rows, M columns).\r
   \r
   Step 2: Schema & Memory Footprint:\r
           - Call \`df.info()\` to verify column dtypes and memory usage.\r
           - Confirm integer IDs are not mistakenly cast as floats or objects.\r
   \r
   Step 3: Missing Value Audit:\r
           - Calculate \`df.isna().sum()\` and \`df.isna().mean() * 100\`.\r
   \r
   Step 4: Cardinality & Uniqueness:\r
           - Call \`df.nunique()\` to identify constant features (nunique=1) or high-cardinality IDs.\r
   \r
   Step 5: Statistical Distribution:\r
           - Numerical: \`df.describe()\` (mean, std, min, 25%, 50%, 75%, max).\r
           - Categorical: \`df.describe(include=['object', 'category'])\` (count, unique, top, freq).\r
           - Calculate skewness (\`df.skew()\`) to spot asymmetric tails.\r
   \r
   Step 6: Relationship & Correlation Mapping:\r
           - \`df.corr(numeric_only=True)\` to assess linear collinearity.\r
           - \`pd.crosstab(df['CategoryA'], df['CategoryB'])\` to inspect multi-factor distributions.\r
\r
2. CRITICAL TAKEAWAYS FOR MACHINE LEARNING READINESS:\r
   --------------------------------------------------------------------------\r
   - Never feed raw uninspected datasets into ML estimators!\r
   - EDA reveals corrupted columns, unencoded text, missing entries, and outlier anomalies before model training begins.\r
`,P=[{id:1,question:"What is the recommended first command to execute immediately after loading an unfamiliar dataset in Pandas?",options:["df.info() and df.head() to inspect schema, row shapes, null values, and data types","model.fit(df) to train an algorithm immediately","df.dropna(how='all') to delete empty columns","df.plot() to create 50 charts"],correctAnswer:"df.info() and df.head() to inspect schema, row shapes, null values, and data types",explanation:"Calling df.info() and df.head() provides an immediate structural blueprint of row counts, column data types, missing null values, and sample values."},{id:2,question:"In df.describe(), which statistic represents the 50th percentile (the value separating the top 50% from the bottom 50%)?",options:["50% (The Median)","The Mean","The Standard Deviation (std)","The Maximum (max)"],correctAnswer:"50% (The Median)",explanation:"The 50% row in describe() corresponds to the sample median (the second quartile Q2), representing the central tendency resistant to extreme outliers."},{id:3,question:"How do you generate descriptive statistical summaries specifically for text / string columns in a DataFrame?",options:["df.describe(include=['object'])","df.describe_strings()","df.text_summary()","df.object_stats()"],correctAnswer:"df.describe(include=['object'])",explanation:"Passing include=['object'] (or include='all') instructs describe() to report categorical metrics: count, unique, top (most frequent category), and freq (frequency of top category)."},{id:4,question:"What does pd.crosstab(df['Locality'], df['Department']) compute?",options:["A frequency contingency table showing how many students belong to each (Locality, Department) combination","A SQL cross join between two tables","The Pearson correlation coefficient between two numeric columns","A scatter plot matrix"],correctAnswer:"A frequency contingency table showing how many students belong to each (Locality, Department) combination",explanation:"pd.crosstab() constructs a bivariate frequency matrix (cross-tabulation table) showing counts of occurrences across two or more categorical factors."},{id:5,question:"If a numerical column 'Score' has a Mean of 60 and a Median of 80, what does this indicate about the distribution?",options:["The distribution is left-skewed (negatively skewed) with extreme low-score outliers pulling the mean down","The distribution is perfectly normal (Gaussian)","The distribution is right-skewed with high outliers","There are zero valid numbers in the column"],correctAnswer:"The distribution is left-skewed (negatively skewed) with extreme low-score outliers pulling the mean down",explanation:"When Mean < Median, low-value outliers on the left tail pull the arithmetic average downward, indicating a left-skewed (negatively skewed) distribution."}],T=[{id:"part1",fileName:"01_load_inspect_student_data.py",title:"1. Data Ingestion & Quality Audit",badge:"head(), info(), nunique()",code:W,summary:"Load student records, examine schema metadata, verify dtypes with info(), and audit missing values & column cardinalities."},{id:"part2",fileName:"02_statistical_profiling_and_outliers.py",title:"2. Five-Number Summary & Skewness",badge:"describe(), IQR, Skew",code:H,summary:"Calculate five-number statistical summaries, measure interquartile dispersion (IQR), and profile skewness across numeric features."},{id:"part3",fileName:"03_exploratory_demographics_and_insights.py",title:"3. Demographics, Crosstabs & Correlation",badge:"crosstab() & corr()",code:U,summary:"Generate bivariate contingency tables with pd.crosstab(), find top cohort performers, and compute Pearson correlation matrices."}],A=[{id:101,name:"Debangshu",locality:"Barrackpore",dept:"CSE",att:92.5,math:85,sci:90},{id:102,name:"Susmita",locality:"Shyamnagar",dept:"CSE",att:96,math:92,sci:95},{id:103,name:"Swadeep",locality:"Ichapur",dept:"Commerce",att:78.5,math:65,sci:70},{id:104,name:"Tuhina",locality:"Naihati",dept:"Science",att:88,math:88,sci:85},{id:105,name:"Sachin",locality:"Kolkata",dept:"Commerce",att:82,math:78,sci:80},{id:106,name:"Mahima",locality:"Barrackpore",dept:"CSE",att:94.5,math:90,sci:92},{id:107,name:"Abhronila",locality:"Titagarh",dept:"Science",att:89,math:84,sci:88},{id:108,name:"Debangshu",locality:"Barrackpore",dept:"Commerce",att:85,math:80,sci:82},{id:109,name:"Aniket",locality:"Palta",dept:"CSE",att:91,math:86,sci:89},{id:110,name:"Priyanka",locality:"Shyamnagar",dept:"Science",att:97.5,math:95,sci:98}],$=()=>{const[r,o]=p.useState("eda_studio"),[x,u]=p.useState("part1"),[i,g]=p.useState("table"),[d,b]=p.useState("ALL"),m=T.find(s=>s.id===x)||T[0],a=d==="ALL"?A:A.filter(s=>s.dept===d),c=A.map(s=>s.math),t=(c.reduce((s,h)=>s+h,0)/c.length).toFixed(1),n=Math.max(...c),l=Math.min(...c);return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-teal-900/40 via-cyan-900/30 to-slate-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full",children:"Worked Case Study 1"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 20"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Worked Example 1: Loading & Exploring a Student Dataset"}),e.jsx("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:"Walk through a complete end-to-end Exploratory Data Analysis (EDA) on an academic cohort dataset from Coder & AccoTax (Barrackpore). Execute quality audits, 5-number distributions, cross-tabulations, and correlation analysis."})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-teal-500/20",children:"EDA #1"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>o("eda_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="eda_studio"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🔬 Interactive EDA Studio"}),e.jsxs("button",{onClick:()=>o("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",T.length," Scripts)"]}),e.jsx("button",{onClick:()=>o("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>o("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",P.length,")"]})]}),r==="eda_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Total Enrolled"}),e.jsxs("div",{className:"text-2xl font-bold text-white font-mono mt-1",children:[A.length," Students"]}),e.jsx("div",{className:"text-xs text-teal-400 mt-1",children:"100% Complete Records"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Avg Math Score"}),e.jsxs("div",{className:"text-2xl font-bold text-cyan-400 font-mono mt-1",children:[t," ",e.jsx("span",{className:"text-xs text-slate-500",children:"/ 100"})]}),e.jsxs("div",{className:"text-xs text-slate-500 mt-1",children:["Spread: ",l," - ",n]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Avg Attendance"}),e.jsx("div",{className:"text-2xl font-bold text-emerald-400 font-mono mt-1",children:"89.4%"}),e.jsx("div",{className:"text-xs text-emerald-500 mt-1",children:"High Engagement"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Top Performing Region"}),e.jsx("div",{className:"text-2xl font-bold text-purple-400 font-mono mt-1",children:"Shyamnagar"}),e.jsx("div",{className:"text-xs text-purple-300 mt-1",children:"Avg Score: 95.0%"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Select EDA Inspection Lens"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Filter Department:"}),e.jsxs("select",{value:d,onChange:s=>b(s.target.value),className:"bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1 text-xs text-teal-300 font-mono",children:[e.jsx("option",{value:"ALL",children:"All Departments (10)"}),e.jsx("option",{value:"CSE",children:"CSE Only (5)"}),e.jsx("option",{value:"Science",children:"Science Only (3)"}),e.jsx("option",{value:"Commerce",children:"Commerce Only (2)"})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[{id:"table",label:"1. Dataset View",icon:"📋"},{id:"stats",label:"2. 5-Number Stats",icon:"📊"},{id:"crosstab",label:"3. Locality Crosstab",icon:"🗺️"},{id:"corr",label:"4. Correlation Matrix",icon:"🔗"}].map(s=>e.jsxs("button",{onClick:()=>g(s.id),className:`p-3 rounded-xl text-left border transition-all ${i===s.id?"bg-teal-950/60 border-teal-500 text-white shadow-md shadow-teal-500/20":"bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("span",{className:"text-sm mr-1.5",children:s.icon}),e.jsx("span",{className:"text-xs font-bold",children:s.label})]},s.id))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[i==="table"&&e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-bold text-white mb-3",children:["Filtered Records (",a.length," Students)"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Name"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Locality"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Department"}),e.jsx("th",{className:"p-3 text-emerald-300",children:"Attendance"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Math"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Science"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold",children:"Total (Math+Sci)"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:a.map(s=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-400",children:s.id}),e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:s.name}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:s.locality}),e.jsx("td",{className:"p-3 text-cyan-300 font-sans",children:s.dept}),e.jsxs("td",{className:"p-3 text-emerald-400",children:[s.att,"%"]}),e.jsx("td",{className:"p-3 text-cyan-300",children:s.math}),e.jsx("td",{className:"p-3 text-cyan-300",children:s.sci}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:s.math+s.sci})]},s.id+s.name))})]})]}),i==="stats"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:"Five-Number Summary (df[['Attendance_%', 'Math', 'Science']].describe())"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"Metric"}),e.jsx("th",{className:"p-3 text-emerald-400",children:"Attendance_%"}),e.jsx("th",{className:"p-3 text-cyan-400",children:"Math Score"}),e.jsx("th",{className:"p-3 text-cyan-400",children:"Science Score"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"count"}),e.jsx("td",{className:"p-3",children:"10.00"}),e.jsx("td",{className:"p-3",children:"10.00"}),e.jsx("td",{className:"p-3",children:"10.00"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"mean"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"89.40"}),e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"84.30"}),e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"86.90"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"std"}),e.jsx("td",{className:"p-3",children:"6.12"}),e.jsx("td",{className:"p-3",children:"8.25"}),e.jsx("td",{className:"p-3",children:"8.05"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"min"}),e.jsx("td",{className:"p-3 text-rose-400",children:"78.50"}),e.jsx("td",{className:"p-3 text-rose-400",children:"65.00"}),e.jsx("td",{className:"p-3 text-rose-400",children:"70.00"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"25% (Q1)"}),e.jsx("td",{className:"p-3",children:"85.75"}),e.jsx("td",{className:"p-3",children:"81.00"}),e.jsx("td",{className:"p-3",children:"82.75"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"50% (Median)"}),e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"90.00"}),e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"85.50"}),e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"88.50"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"75% (Q3)"}),e.jsx("td",{className:"p-3",children:"94.00"}),e.jsx("td",{className:"p-3",children:"89.50"}),e.jsx("td",{className:"p-3",children:"91.50"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-slate-400",children:"max"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"97.50"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"95.00"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"98.00"})]})]})]})]}),i==="crosstab"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:"Locality × Department Distribution (pd.crosstab)"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-teal-300",children:"Locality"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"CSE"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Commerce"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Science"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold",children:"Total (All)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Barrackpore"}),e.jsx("td",{className:"p-3",children:"2"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"3"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Shyamnagar"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"2"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Ichapur"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Naihati"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Kolkata"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Titagarh"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:"Palta"}),e.jsx("td",{className:"p-3",children:"1"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3",children:"0"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"1"})]}),e.jsxs("tr",{className:"bg-slate-950 font-bold",children:[e.jsx("td",{className:"p-3 text-teal-400",children:"Total Enrolled"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"4"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"3"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"3"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"10"})]})]})]})]}),i==="corr"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:"Pearson Correlation Matrix (df.corr())"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"Feature"}),e.jsx("th",{className:"p-3 text-emerald-300",children:"Attendance_%"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Math"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Science"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Attendance_%"}),e.jsx("td",{className:"p-3 text-teal-400 font-bold",children:"1.000"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"+0.892 (Strong)"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"+0.874 (Strong)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"Math"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"+0.892"}),e.jsx("td",{className:"p-3 text-teal-400 font-bold",children:"1.000"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"+0.941 (Very Strong)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"Science"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"+0.874"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"+0.941"}),e.jsx("td",{className:"p-3 text-teal-400 font-bold",children:"1.000"})]})]})]})]})]}),e.jsx(v,{topic:"Exploratory Data Analysis: The Foundation of Machine Learning",text:"Notice how correlation analysis reveals a strong +0.892 correlation between Attendance_% and Math scores. In real machine learning projects, EDA is where you discover whether features hold predictive power, identify missing fields, and spot potential data entry bugs before feeding numbers into complex neural networks or gradient boosted trees!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:T.map(s=>e.jsxs("button",{onClick:()=>u(s.id),className:`p-4 rounded-xl text-left border transition-all ${x===s.id?"bg-teal-950/60 border-teal-500 text-white shadow-lg shadow-teal-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-teal-400 uppercase tracking-wider mb-1",children:s.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:s.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:s.summary})]},s.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:m.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:m.summary})]})}),e.jsx(_,{fileModule:m.code,title:m.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(j,{text:z,title:"Topic 20 Revision Notes: Worked Example 1"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(w,{questions:P,title:"Topic 20 Knowledge Check: Worked Example 1"})})]})})},Se=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),V=`"""\r
==============================================================================\r
Topic 21: Worked Example 2 - Handling Missing Salary Values\r
Script 01: Profiling Missing Payroll Data & Cohort Null Rates\r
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
# Employee Payroll Dataset from Coder & AccoTax clients in Barrackpore industrial belt\r
payroll_data = {\r
    "EmpID": [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Aniket", "Priyanka", "Sourav"],\r
    "Department": ["Engineering", "Engineering", "Sales", "HR", "Sales", "Engineering", "HR", "Engineering", "Sales", "HR"],\r
    "Experience_Yrs": [2, 5, 1, 4, 3, 6, 2, 8, 4, 1],\r
    "Base_Salary": [55000.0, 85000.0, np.nan, 52000.0, 48000.0, 92000.0, np.nan, 120000.0, np.nan, 42000.0],\r
    "Bonus_Pct": [10.0, 15.0, 8.0, 5.0, 12.0, 15.0, 5.0, 20.0, 10.0, 5.0]\r
}\r
\r
df = pd.DataFrame(payroll_data)\r
section("1. RAW PAYROLL RECORDS (NOTICE NaN IN BASE_SALARY)")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Null Count & Percentage Audit\r
# --------------------------------------------------------------------------\r
section("2. OVERALL NULL AUDIT")\r
null_counts = df.isna().sum()\r
null_pct = (df.isna().mean() * 100).round(1)\r
print(pd.DataFrame({"Missing_Count": null_counts, "Missing_Pct(%)": null_pct}))\r
\r
# --------------------------------------------------------------------------\r
# 2. Missing Salary Rates by Department\r
# --------------------------------------------------------------------------\r
section("3. MISSING SALARY RATES PER DEPARTMENT")\r
dept_null_rates = df.groupby("Department")["Base_Salary"].apply(lambda s: s.isna().mean() * 100).round(1)\r
print("Department-wise Missing Salary Percentage (%):")\r
print(dept_null_rates)\r
\r
# --------------------------------------------------------------------------\r
# 3. Isolating Affected Records\r
# --------------------------------------------------------------------------\r
section("4. AFFECTED EMPLOYEES WITH MISSING SALARIES")\r
missing_records = df[df["Base_Salary"].isna()]\r
print(missing_records[["EmpID", "Name", "Department", "Experience_Yrs", "Bonus_Pct"]])\r
`,K=`"""\r
==============================================================================\r
Topic 21: Worked Example 2 - Handling Missing Salary Values\r
Script 02: Evaluating Imputation: Global Mean vs Median vs Group Median\r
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
payroll_data = {\r
    "EmpID": [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Aniket", "Priyanka", "Sourav"],\r
    "Department": ["Engineering", "Engineering", "Sales", "HR", "Sales", "Engineering", "HR", "Engineering", "Sales", "HR"],\r
    "Experience_Yrs": [2, 5, 1, 4, 3, 6, 2, 8, 4, 1],\r
    "Base_Salary": [55000.0, 85000.0, np.nan, 52000.0, 48000.0, 92000.0, np.nan, 120000.0, np.nan, 42000.0]\r
}\r
\r
df = pd.DataFrame(payroll_data)\r
\r
# --------------------------------------------------------------------------\r
# Strategy 1: Global Mean (Distorted by High Engineering Salaries)\r
# --------------------------------------------------------------------------\r
global_mean = df["Base_Salary"].mean()\r
df_mean = df.copy()\r
df_mean["Salary_GlobalMean"] = df_mean["Base_Salary"].fillna(global_mean)\r
\r
# --------------------------------------------------------------------------\r
# Strategy 2: Global Median (Resistant to Extreme Outliers)\r
# --------------------------------------------------------------------------\r
global_median = df["Base_Salary"].median()\r
df_median = df.copy()\r
df_median["Salary_GlobalMedian"] = df_median["Base_Salary"].fillna(global_median)\r
\r
# --------------------------------------------------------------------------\r
# Strategy 3: Department-Specific Group Median (Best Practice)\r
# --------------------------------------------------------------------------\r
df_dept = df.copy()\r
dept_medians = df_dept.groupby("Department")["Base_Salary"].transform("median")\r
df_dept["Salary_DeptMedian"] = df_dept["Base_Salary"].fillna(dept_medians)\r
\r
# Compare the three strategies on the missing records (Swadeep, Abhronila, Priyanka)\r
section("STRATEGY COMPARISON ON MISSING EMPLOYEES")\r
comparison = pd.DataFrame({\r
    "Name": df["Name"],\r
    "Dept": df["Department"],\r
    "Raw_Salary": df["Base_Salary"],\r
    "Global_Mean (₹70.5k)": df_mean["Salary_GlobalMean"].round(0),\r
    "Global_Median (₹55k)": df_median["Salary_GlobalMedian"],\r
    "Dept_Median (Targeted)": df_dept["Salary_DeptMedian"]\r
})\r
\r
print(comparison[comparison["Raw_Salary"].isna()])\r
print("\\n=> Notice how Dept_Median accurately assigns ~₹48,000 to Sales (Swadeep/Priyanka) and ₹47,000 to HR (Abhronila), avoiding unfair inflation by Engineering salaries!")\r
`,Y=`"""\r
==============================================================================\r
Topic 21: Worked Example 2 - Handling Missing Salary Values\r
Script 03: Complete ML Preprocessing Pipeline with Missing Indicator Flag\r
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
payroll_data = {\r
    "EmpID": [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Aniket", "Priyanka", "Sourav"],\r
    "Department": ["Engineering", "Engineering", "Sales", "HR", "Sales", "Engineering", "HR", "Engineering", "Sales", "HR"],\r
    "Experience_Yrs": [2, 5, 1, 4, 3, 6, 2, 8, 4, 1],\r
    "Base_Salary": [55000.0, 85000.0, np.nan, 52000.0, 48000.0, 92000.0, np.nan, 120000.0, np.nan, 42000.0],\r
    "Bonus_Pct": [10.0, 15.0, 8.0, 5.0, 12.0, 15.0, 5.0, 20.0, 10.0, 5.0]\r
}\r
\r
df = pd.DataFrame(payroll_data)\r
\r
# --------------------------------------------------------------------------\r
# 1. Adding Missing Indicator Feature (Crucial for Machine Learning!)\r
# --------------------------------------------------------------------------\r
section("1. ADDING 'Salary_Was_Missing' BOOLEAN INDICATOR")\r
# Preserves the statistical signal that data was missing prior to imputation\r
df["Salary_Was_Missing"] = df["Base_Salary"].isna().astype(int)\r
\r
# --------------------------------------------------------------------------\r
# 2. Executing Department-Specific Group Median Imputation\r
# --------------------------------------------------------------------------\r
section("2. PERFORMING GROUP-MEDIAN IMPUTATION")\r
dept_salary_medians = df.groupby("Department")["Base_Salary"].transform("median")\r
df["Cleaned_Salary"] = df["Base_Salary"].fillna(dept_salary_medians)\r
\r
# --------------------------------------------------------------------------\r
# 3. Deriving Annual Total Compensation Feature\r
# --------------------------------------------------------------------------\r
section("3. DERIVING TOTAL ANNUAL COMPENSATION")\r
df["Total_Compensation"] = df["Cleaned_Salary"] * (1 + df["Bonus_Pct"] / 100.0)\r
\r
print(df[["EmpID", "Name", "Department", "Cleaned_Salary", "Salary_Was_Missing", "Total_Compensation"]])\r
\r
# --------------------------------------------------------------------------\r
# 4. Final Quality Verification\r
# --------------------------------------------------------------------------\r
section("4. FINAL VERIFICATION (ZERO REMAINING NULLS)")\r
print(f"Remaining nulls in Cleaned_Salary: {df['Cleaned_Salary'].isna().sum()}")\r
`,X=`==============================================================================\r
TOPIC 21 NOTE: WORKED EXAMPLE 2 - HANDLING MISSING SALARY VALUES\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. WHY SALARY IMPUTATION IS DECEPTIVELY TRICKY:\r
   --------------------------------------------------------------------------\r
   - Salaries are heavily right-skewed and cluster strongly around role / department cohorts.\r
   - Global Mean Imputation is dangerous: High executive or engineering salaries pull the overall mean upwards, distorting junior or non-technical role estimates.\r
   - Global Median is better, but still ignores distinct pay scales between departments (e.g., Engineering vs Sales vs HR).\r
   - Group-Specific Median (\`df.groupby('Department')['Salary'].transform('median')\`) is the industrial gold standard.\r
\r
2. THE MISSING INDICATOR BEST PRACTICE (MissingIndicator):\r
   --------------------------------------------------------------------------\r
   - In machine learning, the FACT that a salary value was missing often contains strong predictive signal (e.g. consultants might withhold salary data, or junior interns might have unrecorded compensation).\r
   - Always create a binary flag:\r
     \`df['Salary_Was_Missing'] = df['Salary'].isna().astype(int)\`\r
   - This allows ML models to learn separate weight vectors for imputed records vs organic records.\r
\r
3. PREVENTING DATA LEAKAGE IN TRAIN/TEST SPLITS:\r
   --------------------------------------------------------------------------\r
   - Golden Rule: Never compute medians across the combined whole dataset before splitting!\r
   - Step 1: Split into \`X_train\` and \`X_test\`.\r
   - Step 2: Compute group medians SOLELY on \`X_train\`.\r
   - Step 3: Impute both \`X_train\` and \`X_test\` using the learned \`X_train\` lookup dictionary.\r
`,O=[{id:1,question:"Why is imputing missing salaries with the global mean generally bad practice in tabular machine learning?",options:["Salaries are right-skewed with high earners inflating the mean, causing underpaid roles to be severely over-imputed","The mean cannot be computed on floating-point numbers","Global mean deletion removes 90% of rows automatically","Scikit-learn crashes when encountering mean values"],correctAnswer:"Salaries are right-skewed with high earners inflating the mean, causing underpaid roles to be severely over-imputed",explanation:"Salary distributions are almost always positively skewed. High executive and senior developer salaries artificially inflate the global mean, leading to inaccurate imputations for junior and administrative roles."},{id:2,question:"How do you impute missing 'Salary' values with the median salary of each student's specific 'Department'?",options:["df['Salary'] = df['Salary'].fillna(df.groupby('Department')['Salary'].transform('median'))","df['Salary'].fillna(df['Salary'].mean(), by='Department')","df.groupby('Department').impute_median('Salary')","df['Salary'] = df.median(group='Department')"],correctAnswer:"df['Salary'] = df['Salary'].fillna(df.groupby('Department')['Salary'].transform('median'))",explanation:"groupby().transform('median') broadcasts the cohort median back across every original row, which fillna() uses to cleanly impute missing entries per department."},{id:3,question:"What is the primary benefit of creating a binary indicator column like df['Salary_Was_Missing'] = df['Salary'].isna().astype(int)?",options:["It allows ML algorithms to learn whether the absence of data itself contains predictive signal","It prevents Pandas from using memory","It replaces NaN with string characters","It deletes duplicate columns"],correctAnswer:"It allows ML algorithms to learn whether the absence of data itself contains predictive signal",explanation:"Adding a missing indicator flag preserves the statistical signal of missingness, enabling machine learning models to differentiate between true observed values and imputed approximations."},{id:4,question:"To prevent Data Leakage during train-test splitting, where should group salary medians be calculated?",options:["Solely on the Training set (X_train), and then applied to both X_train and X_test","Solely on the Test set (X_test)","Across the combined whole dataset before splitting","On randomly generated numbers"],correctAnswer:"Solely on the Training set (X_train), and then applied to both X_train and X_test",explanation:"To avoid data leakage, all imputation parameters (mean, median, mode) must be estimated exclusively from the training partition and then applied blindly to the test partition."},{id:5,question:"What is the difference between df.dropna(subset=['Salary']) and df.fillna({'Salary': 50000})?",options:["dropna() permanently deletes rows with missing salary, while fillna() replaces NaNs with 50,000 without deleting any rows","dropna() is 100x slower than fillna()","fillna() converts the DataFrame to a NumPy array","dropna() only works on CSV files"],correctAnswer:"dropna() permanently deletes rows with missing salary, while fillna() replaces NaNs with 50,000 without deleting any rows",explanation:"dropna(subset=['Salary']) discards all rows containing null salaries, whereas fillna() substitutes a replacement value without losing sample size."}],R=[{id:"part1",fileName:"01_detect_profile_salary_nulls.py",title:"1. Missing Salary Profiling & Cohort Rates",badge:"Null Audit & Subsets",code:V,summary:"Audit missing base salary rates across departments and isolate affected employee records in the corporate payroll dataset."},{id:"part2",fileName:"02_evaluate_imputation_strategies.py",title:"2. Global Mean vs Median vs Group Median",badge:"Imputation Comparison",code:K,summary:"Evaluate the skewness risk of global mean imputation and test department-specific median imputation using groupby().transform()."},{id:"part3",fileName:"03_imputation_pipeline_and_audit.py",title:"3. ML Imputation Pipeline & Missing Indicator",badge:"MissingIndicator & Pipeline",code:Y,summary:"Construct a robust production pipeline with binary missing indicator features (Salary_Was_Missing) and derived compensation metrics."}],Q=[{id:1001,name:"Debangshu",dept:"Engineering",exp:2,salary:55e3,bonus:10},{id:1002,name:"Susmita",dept:"Engineering",exp:5,salary:85e3,bonus:15},{id:1003,name:"Swadeep",dept:"Sales",exp:1,salary:null,bonus:8},{id:1004,name:"Tuhina",dept:"HR",exp:4,salary:52e3,bonus:5},{id:1005,name:"Sachin",dept:"Sales",exp:3,salary:48e3,bonus:12},{id:1006,name:"Mahima",dept:"Engineering",exp:6,salary:92e3,bonus:15},{id:1007,name:"Abhronila",dept:"HR",exp:2,salary:null,bonus:5},{id:1008,name:"Aniket",dept:"Engineering",exp:8,salary:12e4,bonus:20},{id:1009,name:"Priyanka",dept:"Sales",exp:4,salary:null,bonus:10},{id:1010,name:"Sourav",dept:"HR",exp:1,salary:42e3,bonus:5}],J={Engineering:88500,Sales:48e3,HR:47e3},Z=70571,ee=55e3,te=()=>{const[r,o]=p.useState("salary_studio"),[x,u]=p.useState("part1"),[i,g]=p.useState("group_median"),[d,b]=p.useState(!0),m=R.find(t=>t.id===x)||R[0],c=Q.map(t=>{const n=t.salary===null;let l=t.salary;n&&(i==="global_mean"?l=Z:i==="global_median"?l=ee:i==="group_median"&&(l=J[t.dept]));const s=l!==null?Math.round(l*(1+t.bonus/100)):null;return{...t,isMissing:n,imputedSalary:l,totalComp:s}});return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900/60 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full",children:"Worked Case Study 2"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 21"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Worked Example 2: Handling Missing Salary Values"}),e.jsx("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:"Solve real-world corporate payroll missing data challenges. Compare global mean versus cohort-specific median imputation, avoid wage distortion, and build missing indicator features for ML estimators."})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-emerald-500/20",children:"₹ NaN"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>o("salary_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="salary_studio"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"💼 Salary Imputation Studio"}),e.jsxs("button",{onClick:()=>o("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",R.length," Scripts)"]}),e.jsx("button",{onClick:()=>o("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>o("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",O.length,")"]})]}),r==="salary_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Choose Imputation Strategy for Base_Salary"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:[{id:"raw",title:"1. Raw Records",desc:"Show original missing NaNs as is",val:"3 NaNs present"},{id:"global_mean",title:"2. Global Mean",desc:"df['Salary'].fillna(df['Salary'].mean())",val:"₹70,571 (Distorted by Eng)"},{id:"global_median",title:"3. Global Median",desc:"df['Salary'].fillna(df['Salary'].median())",val:"₹55,000 (General)"},{id:"group_median",title:"4. Group Median (Best)",desc:"df.groupby('Dept')['Salary'].transform('median')",val:"Eng: ₹88.5k | Sales: ₹48k | HR: ₹47k"}].map(t=>e.jsxs("button",{onClick:()=>g(t.id),className:`p-3.5 rounded-xl text-left border transition-all ${i===t.id?"bg-emerald-950/60 border-emerald-500 text-white shadow-lg shadow-emerald-500/10":"bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-emerald-300",children:t.title}),e.jsx("div",{className:"text-[11px] text-slate-300 mt-1 font-mono truncate",children:t.desc}),e.jsx("div",{className:"text-[11px] font-mono text-teal-400 mt-2",children:t.val})]},t.id))}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-800 flex items-center justify-between",children:[e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer text-xs text-slate-300",children:[e.jsx("input",{type:"checkbox",checked:d,onChange:t=>b(t.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsxs("span",{children:["Include ",e.jsx("code",{className:"text-teal-300 font-mono",children:"Salary_Was_Missing"})," Boolean Feature (ML Best Practice)"]})]}),e.jsxs("span",{className:"text-xs font-mono text-slate-500",children:["Active Strategy: ",e.jsx("span",{className:"text-emerald-400 font-bold",children:i})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsx("div",{className:"flex items-center justify-between mb-4",children:e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Cleaned Payroll Table (10 Employees)"]})}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"EmpID"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Name"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Department"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Experience"}),e.jsx("th",{className:"p-3 text-emerald-300 font-bold bg-emerald-950/20",children:"Base Salary (₹)"}),d&&e.jsx("th",{className:"p-3 text-amber-300 font-mono font-bold bg-amber-950/20",children:"Salary_Was_Missing"}),e.jsx("th",{className:"p-3 text-purple-300 font-bold",children:"Total Compensation"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:c.map(t=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-400",children:t.id}),e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:t.name}),e.jsx("td",{className:"p-3 text-cyan-300 font-sans",children:t.dept}),e.jsxs("td",{className:"p-3 text-slate-300",children:[t.exp," yrs"]}),e.jsx("td",{className:"p-3",children:t.isMissing?i==="raw"?e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN (Missing)"}):e.jsxs("span",{className:"px-2 py-0.5 rounded text-xs bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 font-bold",children:["₹",t.imputedSalary.toLocaleString()," (Imputed)"]}):e.jsxs("span",{className:"text-slate-200",children:["₹",t.salary.toLocaleString()]})}),d&&e.jsx("td",{className:"p-3 bg-amber-950/10",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${t.isMissing?"bg-amber-600/30 text-amber-300 border border-amber-500/40":"bg-slate-800 text-slate-400"}`,children:t.isMissing?"1 (True)":"0"})}),e.jsx("td",{className:"p-3 text-purple-300 font-bold",children:t.totalComp!==null?`₹${t.totalComp.toLocaleString()}`:"—"})]},t.id))})]})]}),e.jsx(v,{topic:"Why Cohort Median Trumps Global Mean in Salary Imputation",text:"Look at Swadeep (Sales) and Abhronila (HR). Imputing them with the global mean of ₹70,571 would give a Sales junior an unrealistic wage boosted by Engineering team salaries! By applying df.groupby('Department')['Salary'].transform('median'), Swadeep receives ₹48,000 and Abhronila receives ₹47,000—perfectly matching their peer cohorts. Adding the Salary_Was_Missing flag ensures machine learning algorithms preserve data provenance!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:R.map(t=>e.jsxs("button",{onClick:()=>u(t.id),className:`p-4 rounded-xl text-left border transition-all ${x===t.id?"bg-emerald-950/60 border-emerald-500 text-white shadow-lg shadow-emerald-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1",children:t.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:t.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:m.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:m.summary})]})}),e.jsx(_,{fileModule:m.code,title:m.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(j,{text:X,title:"Topic 21 Revision Notes: Worked Example 2"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(w,{questions:O,title:"Topic 21 Knowledge Check: Worked Example 2"})})]})})},Ne=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})),ae=`"""\r
==============================================================================\r
Topic 22: Worked Example 3 - Grouping Sales by Region\r
Script 01: Transaction Ingestion & Regional Aggregation Metrics\r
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
# Sales transaction logs from commercial retail branches in North 24 Parganas\r
sales_records = {\r
    "OrderID": [501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512],\r
    "SalesRep": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Susmita", "Tuhina", "Sachin", "Mahima"],\r
    "Region": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Barrackpore", "Shyamnagar", "Titagarh", "Barrackpore", "Naihati", "Ichapur", "Titagarh", "Barrackpore"],\r
    "Category": ["Laptops", "Smartphones", "Accessories", "Laptops", "Smartphones", "Laptops", "Accessories", "Smartphones", "Smartphones", "Laptops", "Accessories", "Laptops"],\r
    "Units_Sold": [5, 12, 45, 8, 15, 6, 38, 10, 14, 4, 50, 7],\r
    "Revenue_INR": [250000.0, 180000.0, 45000.0, 400000.0, 225000.0, 310000.0, 38000.0, 150000.0, 210000.0, 200000.0, 52000.0, 360000.0]\r
}\r
\r
df = pd.DataFrame(sales_records)\r
section("1. FIRST 6 TRANSACTION RECORDS")\r
print(df.head(6))\r
\r
# --------------------------------------------------------------------------\r
# 1. Grouping by Region: Total Revenue, Total Units, Order Count\r
# --------------------------------------------------------------------------\r
section("2. REGIONAL SALES PERFORMANCE SUMMARY")\r
regional_summary = df.groupby("Region", as_index=False).agg(\r
    Total_Orders=("OrderID", "count"),\r
    Total_Units=("Units_Sold", "sum"),\r
    Total_Revenue_INR=("Revenue_INR", "sum"),\r
    Average_Order_Value=("Revenue_INR", "mean")\r
).sort_values(by="Total_Revenue_INR", ascending=False).reset_index(drop=True)\r
\r
regional_summary["Total_Revenue_INR"] = regional_summary["Total_Revenue_INR"].apply(lambda v: f"₹{v:,.0f}")\r
regional_summary["Average_Order_Value"] = regional_summary["Average_Order_Value"].apply(lambda v: f"₹{v:,.0f}")\r
\r
print(regional_summary)\r
`,ne=`"""\r
==============================================================================\r
Topic 22: Worked Example 3 - Grouping Sales by Region\r
Script 02: Multi-Dimensional Pivot Tables (Region vs Product Category)\r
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
sales_records = {\r
    "OrderID": [501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512],\r
    "Region": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Barrackpore", "Shyamnagar", "Titagarh", "Barrackpore", "Naihati", "Ichapur", "Titagarh", "Barrackpore"],\r
    "Category": ["Laptops", "Smartphones", "Accessories", "Laptops", "Smartphones", "Laptops", "Accessories", "Smartphones", "Smartphones", "Laptops", "Accessories", "Laptops"],\r
    "Units_Sold": [5, 12, 45, 8, 15, 6, 38, 10, 14, 4, 50, 7],\r
    "Revenue_INR": [250000.0, 180000.0, 45000.0, 400000.0, 225000.0, 310000.0, 38000.0, 150000.0, 210000.0, 200000.0, 52000.0, 360000.0]\r
}\r
\r
df = pd.DataFrame(sales_records)\r
\r
# --------------------------------------------------------------------------\r
# 1. Multi-Column GroupBy (Region & Category)\r
# --------------------------------------------------------------------------\r
section("1. MULTI-COLUMN GROUPBY (Region + Category)")\r
grouped_breakdown = df.groupby(["Region", "Category"])[["Revenue_INR", "Units_Sold"]].sum()\r
print(grouped_breakdown)\r
\r
# --------------------------------------------------------------------------\r
# 2. Pivot Table: Region (Rows) vs Category (Columns) with Margins (Totals)\r
# --------------------------------------------------------------------------\r
section("2. PIVOT TABLE (pd.pivot_table WITH margins=True)")\r
pivot_revenue = pd.pivot_table(\r
    df,\r
    values="Revenue_INR",\r
    index="Region",\r
    columns="Category",\r
    aggfunc="sum",\r
    fill_value=0.0,\r
    margins=True,\r
    margins_name="Total_Region_Revenue"\r
)\r
\r
print("Revenue Breakdown Matrix (INR):")\r
print(pivot_revenue.map(lambda v: f"₹{v:,.0f}"))\r
`,se=`"""\r
==============================================================================\r
Topic 22: Worked Example 3 - Grouping Sales by Region\r
Script 03: Market Share Percentages & Top Sales Representatives\r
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
sales_records = {\r
    "OrderID": [501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512],\r
    "SalesRep": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Susmita", "Tuhina", "Sachin", "Mahima"],\r
    "Region": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Barrackpore", "Shyamnagar", "Titagarh", "Barrackpore", "Naihati", "Ichapur", "Titagarh", "Barrackpore"],\r
    "Category": ["Laptops", "Smartphones", "Accessories", "Laptops", "Smartphones", "Laptops", "Accessories", "Smartphones", "Smartphones", "Laptops", "Accessories", "Laptops"],\r
    "Units_Sold": [5, 12, 45, 8, 15, 6, 38, 10, 14, 4, 50, 7],\r
    "Revenue_INR": [250000.0, 180000.0, 45000.0, 400000.0, 225000.0, 310000.0, 38000.0, 150000.0, 210000.0, 200000.0, 52000.0, 360000.0]\r
}\r
\r
df = pd.DataFrame(sales_records)\r
\r
# --------------------------------------------------------------------------\r
# 1. Calculating Regional Share of Grand Total Revenue\r
# --------------------------------------------------------------------------\r
section("1. REGIONAL REVENUE SHARE (%)")\r
total_corp_revenue = df["Revenue_INR"].sum()\r
regional_shares = (\r
    df.groupby("Region")["Revenue_INR"]\r
    .sum()\r
    .transform(lambda r: (r / total_corp_revenue) * 100)\r
    .round(2)\r
    .sort_values(ascending=False)\r
)\r
\r
print(f"Total Corporate Revenue: ₹{total_corp_revenue:,.0f}")\r
print("\\nMarket Share by Region:")\r
for reg, share in regional_shares.items():\r
    print(f"  - {reg:<15}: {share:>6.2f}%")\r
\r
# --------------------------------------------------------------------------\r
# 2. Ranking Top Performing Sales Representatives\r
# --------------------------------------------------------------------------\r
section("2. TOP SALES REPS LEADERBOARD")\r
rep_leaderboard = df.groupby("SalesRep", as_index=False).agg(\r
    Orders_Closed=("OrderID", "count"),\r
    Units_Moved=("Units_Sold", "sum"),\r
    Total_Bookings=("Revenue_INR", "sum")\r
).sort_values(by="Total_Bookings", ascending=False).reset_index(drop=True)\r
\r
rep_leaderboard["Total_Bookings"] = rep_leaderboard["Total_Bookings"].apply(lambda v: f"₹{v:,.0f}")\r
print(rep_leaderboard)\r
`,re="==============================================================================\r\nTOPIC 22 NOTE: WORKED EXAMPLE 3 - GROUPING SALES BY REGION\r\nInstructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r\nStudents: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r\n==============================================================================\r\n\r\n1. REGIONAL SALES AGGREGATION PATTERNS:\r\n   --------------------------------------------------------------------------\r\n   - Multi-Metric Regional Summary:\r\n     `df.groupby('Region', as_index=False).agg(`\r\n     `    Total_Orders=('OrderID', 'count'),`\r\n     `    Total_Units=('Units_Sold', 'sum'),`\r\n     `    Total_Revenue=('Revenue_INR', 'sum'),`\r\n     `    Avg_Order_Value=('Revenue_INR', 'mean')`\r\n     `).sort_values(by='Total_Revenue', ascending=False)`\r\n\r\n2. PIVOT TABLES (pd.pivot_table) VS GROUPBY:\r\n   --------------------------------------------------------------------------\r\n   - While `df.groupby(['Region', 'Category'])` creates long stacked rows, `pd.pivot_table()` reshapes data into a clean 2D business matrix:\r\n     `pd.pivot_table(`\r\n     `    df,`\r\n     `    values='Revenue_INR',`\r\n     `    index='Region',`\r\n     `    columns='Category',`\r\n     `    aggfunc='sum',`\r\n     `    fill_value=0,`\r\n     `    margins=True,`\r\n     `    margins_name='Grand_Total'`\r\n     `)`\r\n   - `margins=True` automatically computes subtotals and grand totals across both rows and columns.\r\n\r\n3. CALCULATING REGIONAL MARKET SHARE (%):\r\n   --------------------------------------------------------------------------\r\n   - Step 1: Compute grand total revenue `tot = df['Revenue_INR'].sum()`.\r\n   - Step 2: Group by Region and divide:\r\n     `df.groupby('Region')['Revenue_INR'].sum().apply(lambda v: (v / tot) * 100).round(2)`\r\n   - Allows business stakeholders to pinpoint top revenue-generating territories immediately.\r\n",F=[{id:1,question:"What is the primary visual difference between df.groupby(['Region', 'Category']).sum() and pd.pivot_table(df, values='Revenue', index='Region', columns='Category', aggfunc='sum')?",options:["groupby outputs long stacked rows with a MultiIndex, while pivot_table reshapes 'Category' into horizontal columns to form a 2D matrix","groupby runs on the GPU, while pivot_table runs on the CPU","pivot_table only works on text data","groupby automatically deletes all numerical values"],correctAnswer:"groupby outputs long stacked rows with a MultiIndex, while pivot_table reshapes 'Category' into horizontal columns to form a 2D matrix",explanation:"pd.pivot_table transforms distinct values in the 'columns' parameter into horizontal column headers, creating an intuitive 2D grid ideal for executive reporting."},{id:2,question:"What does the 'margins=True' parameter do in pd.pivot_table()?",options:["Automatically adds subtotal and grand total rows and columns to the pivot table","Sets the CSS border margin to 10 pixels","Filters out rows with less than 5% profit margin","Deletes zero-revenue categories"],correctAnswer:"Automatically adds subtotal and grand total rows and columns to the pivot table",explanation:"Setting margins=True in pd.pivot_table adds an 'All' row and column summing the marginal totals across all dimensions."},{id:3,question:"How do you handle cells in a pivot table where a region had zero sales for a particular product category?",options:["Set fill_value=0 in pd.pivot_table()","Set replace_nan=True","Set default_zero=True","Pandas raises a ZeroDivisionError"],correctAnswer:"Set fill_value=0 in pd.pivot_table()",explanation:"The fill_value=0 argument replaces any NaN cells (combinations with zero sales observations) with 0 directly during pivot table construction."},{id:4,question:"How can you calculate the percentage share that each Region contributes to the company's grand total revenue?",options:["(df.groupby('Region')['Revenue'].sum() / df['Revenue'].sum()) * 100","df.groupby('Region')['Revenue'].percentage_share()","df['Revenue'].pct_change(by='Region')","df.groupby('Region').share('Revenue')"],correctAnswer:"(df.groupby('Region')['Revenue'].sum() / df['Revenue'].sum()) * 100",explanation:"Dividing the grouped sum per region by the scalar grand total of all revenue and multiplying by 100 calculates the exact percentage market share."},{id:5,question:"How do you rank the top 3 sales representatives by total booking revenue in descending order?",options:["df.groupby('SalesRep')['Revenue'].sum().sort_values(ascending=False).head(3)","df.sort_values(by='Revenue').top(3)","df.groupby('SalesRep').head(3)","df.nlargest(3, columns='SalesRep')"],correctAnswer:"df.groupby('SalesRep')['Revenue'].sum().sort_values(ascending=False).head(3)",explanation:"Summing revenue per sales rep via groupby, sorting in descending order with sort_values(ascending=False), and taking the top 3 with head(3) yields the top 3 performers."}],E=[{id:"part1",fileName:"01_ingest_and_regional_groupby.py",title:"1. Ingestion & Regional Summary",badge:"groupby(Region)",code:ae,summary:"Aggregate sales transactions by geographic territory, computing total bookings, unit volume, and average order value (AOV)."},{id:"part2",fileName:"02_named_aggregations_and_pivot_tables.py",title:"2. Pivot Tables (Region x Category)",badge:"pd.pivot_table()",code:ne,summary:"Transform transaction logs into 2D executive pivot tables with cross-product categories, zero-fill defaults, and marginal grand totals."},{id:"part3",fileName:"03_regional_growth_and_share_metrics.py",title:"3. Market Share & Rep Leaderboard",badge:"Share % & Leaderboard",code:se,summary:"Compute territory market share percentages using grand-total broadcasting and rank top sales executives across regional territories."}],N=[{id:501,rep:"Debangshu",region:"Barrackpore",cat:"Laptops",units:5,rev:25e4},{id:502,rep:"Susmita",region:"Shyamnagar",cat:"Smartphones",units:12,rev:18e4},{id:503,rep:"Swadeep",region:"Ichapur",cat:"Accessories",units:45,rev:45e3},{id:504,rep:"Tuhina",region:"Naihati",cat:"Laptops",units:8,rev:4e5},{id:505,rep:"Sachin",region:"Barrackpore",cat:"Smartphones",units:15,rev:225e3},{id:506,rep:"Mahima",region:"Shyamnagar",cat:"Laptops",units:6,rev:31e4},{id:507,rep:"Abhronila",region:"Titagarh",cat:"Accessories",units:38,rev:38e3},{id:508,rep:"Debangshu",region:"Barrackpore",cat:"Smartphones",units:10,rev:15e4},{id:509,rep:"Susmita",region:"Naihati",cat:"Smartphones",units:14,rev:21e4},{id:510,rep:"Tuhina",region:"Ichapur",cat:"Laptops",units:4,rev:2e5},{id:511,rep:"Sachin",region:"Titagarh",cat:"Accessories",units:50,rev:52e3},{id:512,rep:"Mahima",region:"Barrackpore",cat:"Laptops",units:7,rev:36e4}],L=N.reduce((r,o)=>r+o.rev,0),ie=()=>{const[r,o]=p.useState("sales_studio"),[x,u]=p.useState("part1"),[i,g]=p.useState("summary"),d=E.find(t=>t.id===x)||E[0],b=["Barrackpore","Naihati","Shyamnagar","Ichapur","Titagarh"],m=b.map(t=>{const n=N.filter(y=>y.region===t),l=n.length,s=n.reduce((y,k)=>y+k.units,0),h=n.reduce((y,k)=>y+k.rev,0),f=Math.round(h/l),M=(h/L*100).toFixed(1);return{region:t,count:l,units:s,rev:h,aov:f,share:M}}).sort((t,n)=>n.rev-t.rev),a=["Laptops","Smartphones","Accessories"],c=b.map(t=>{const n={region:t,total:0};return a.forEach(l=>{const h=N.filter(f=>f.region===t&&f.cat===l).reduce((f,M)=>f+M.rev,0);n[l]=h,n.total+=h}),n});return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-cyan-900/40 via-blue-900/30 to-slate-900/60 border border-cyan-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full",children:"Worked Case Study 3"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 22"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Worked Example 3: Grouping Sales by Region"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Analyze multi-branch commercial retail operations across North 24 Parganas. Construct regional revenue summaries, reshape categories with"," ",e.jsx("code",{className:"text-cyan-300 bg-slate-800 px-1 py-0.5 rounded",children:"pd.pivot_table()"}),", and compute market share metrics."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-cyan-500/20",children:"₹ Hub"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>o("sales_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="sales_studio"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🏢 Regional Sales Studio"}),e.jsxs("button",{onClick:()=>o("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",E.length," Scripts)"]}),e.jsx("button",{onClick:()=>o("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>o("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",F.length,")"]})]}),r==="sales_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Total Bookings"}),e.jsxs("div",{className:"text-2xl font-bold text-emerald-400 font-mono mt-1",children:["₹",L.toLocaleString()]}),e.jsx("div",{className:"text-xs text-slate-500 mt-1",children:"12 Orders Closed"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Top Territory"}),e.jsx("div",{className:"text-2xl font-bold text-cyan-400 font-mono mt-1",children:"Barrackpore"}),e.jsx("div",{className:"text-xs text-cyan-300 mt-1",children:"₹985,000 (40.7% Share)"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Total Units Moved"}),e.jsx("div",{className:"text-2xl font-bold text-purple-400 font-mono mt-1",children:"214 Units"}),e.jsx("div",{className:"text-xs text-slate-500 mt-1",children:"Laptops & Accessories"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Corporate AOV"}),e.jsxs("div",{className:"text-2xl font-bold text-amber-400 font-mono mt-1",children:["₹",Math.round(L/N.length).toLocaleString()]}),e.jsx("div",{className:"text-xs text-amber-300 mt-1",children:"Avg per Order"})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Select Sales Analysis Perspective"]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[{id:"summary",label:"1. Regional Summary",icon:"📊"},{id:"pivot",label:"2. Pivot Table Matrix",icon:"🔲"},{id:"ledger",label:"3. Order Ledger",icon:"📋"},{id:"leaderboard",label:"4. Rep Leaderboard",icon:"🏆"}].map(t=>e.jsxs("button",{onClick:()=>g(t.id),className:`p-3.5 rounded-xl text-left border transition-all ${i===t.id?"bg-cyan-950/60 border-cyan-500 text-white shadow-md shadow-cyan-500/20":"bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("span",{className:"text-base mr-2",children:t.icon}),e.jsx("span",{className:"text-xs font-bold",children:t.label})]},t.id))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[i==="summary"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Territory Performance Leaderboard (df.groupby('Region'))"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-cyan-300",children:"Territory Region"}),e.jsx("th",{className:"p-3 text-slate-400",children:"Orders"}),e.jsx("th",{className:"p-3 text-slate-400",children:"Units Sold"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold",children:"Total Revenue (INR)"}),e.jsx("th",{className:"p-3 text-amber-300",children:"Average Order Value (AOV)"}),e.jsx("th",{className:"p-3 text-purple-300 font-bold",children:"Market Share (%)"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:m.map(t=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-white font-sans font-bold",children:t.region}),e.jsxs("td",{className:"p-3 text-slate-400",children:[t.count," orders"]}),e.jsxs("td",{className:"p-3 text-slate-300",children:[t.units," units"]}),e.jsxs("td",{className:"p-3 text-emerald-400 font-bold",children:["₹",t.rev.toLocaleString()]}),e.jsxs("td",{className:"p-3 text-amber-300",children:["₹",t.aov.toLocaleString()]}),e.jsxs("td",{className:"p-3 font-bold text-purple-400",children:[t.share,"%"]})]},t.region))})]})]}),i==="pivot"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🔲"})," Multi-Dimensional Pivot Matrix (pd.pivot_table(margins=True))"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-cyan-300",children:"Region (Index)"}),e.jsx("th",{className:"p-3 text-cyan-400",children:"Laptops"}),e.jsx("th",{className:"p-3 text-teal-400",children:"Smartphones"}),e.jsx("th",{className:"p-3 text-amber-400",children:"Accessories"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"Total Region Revenue"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:c.map(t=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-white font-sans font-bold",children:t.region}),e.jsxs("td",{className:"p-3 text-slate-200",children:["₹",t.Laptops.toLocaleString()]}),e.jsxs("td",{className:"p-3 text-slate-200",children:["₹",t.Smartphones.toLocaleString()]}),e.jsxs("td",{className:"p-3 text-slate-200",children:["₹",t.Accessories.toLocaleString()]}),e.jsxs("td",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/10",children:["₹",t.total.toLocaleString()]})]},t.region))})]})]}),i==="ledger"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:"Raw Sales Transactions (12 Orders)"}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"OrderID"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Sales Rep"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Region"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Category"}),e.jsx("th",{className:"p-3 text-slate-400",children:"Units"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold",children:"Revenue"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:N.map(t=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-500",children:t.id}),e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:t.rep}),e.jsx("td",{className:"p-3 text-cyan-300 font-sans",children:t.region}),e.jsx("td",{className:"p-3 text-slate-300",children:t.cat}),e.jsx("td",{className:"p-3 text-slate-400",children:t.units}),e.jsxs("td",{className:"p-3 text-emerald-400 font-bold",children:["₹",t.rev.toLocaleString()]})]},t.id))})]})]}),i==="leaderboard"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏆"})," Top Sales Reps (df.groupby('SalesRep').sum())"]}),e.jsx("div",{className:"space-y-3",children:[{rep:"Mahima",total:67e4,orders:2,share:"27.7%"},{rep:"Tuhina",total:6e5,orders:2,share:"24.8%"},{rep:"Debangshu",total:4e5,orders:2,share:"16.5%"},{rep:"Susmita",total:39e4,orders:2,share:"16.1%"},{rep:"Sachin",total:277e3,orders:2,share:"11.4%"},{rep:"Abhronila",total:38e3,orders:1,share:"1.6%"},{rep:"Swadeep",total:45e3,orders:1,share:"1.9%"}].sort((t,n)=>n.total-t.total).map((t,n)=>e.jsxs("div",{className:"flex items-center justify-between p-3.5 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold ${n===0?"bg-amber-400 text-slate-950":n===1?"bg-slate-300 text-slate-950":"bg-slate-800 text-slate-400"}`,children:n+1}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm font-bold text-white",children:t.rep}),e.jsxs("div",{className:"text-xs text-slate-500 font-mono",children:[t.orders," deals closed"]})]})]}),e.jsxs("div",{className:"text-right",children:[e.jsxs("div",{className:"text-sm font-bold text-emerald-400 font-mono",children:["₹",t.total.toLocaleString()]}),e.jsxs("div",{className:"text-xs text-purple-400 font-mono",children:[t.share," share"]})]})]},t.rep))})]})]}),e.jsx(v,{topic:"Commercial Aggregation Patterns in Business Analytics",text:"Notice how pd.pivot_table(margins=True) instantly provides executive visibility by creating horizontal category columns and automated column/row totals. In corporate accounting and ML forecasting, this pivot formulation provides the precise structured inputs required for revenue projection models!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:E.map(t=>e.jsxs("button",{onClick:()=>u(t.id),className:`p-4 rounded-xl text-left border transition-all ${x===t.id?"bg-cyan-950/60 border-cyan-500 text-white shadow-lg shadow-cyan-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1",children:t.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:t.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:d.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:d.summary})]})}),e.jsx(_,{fileModule:d.code,title:d.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(j,{text:re,title:"Topic 22 Revision Notes: Worked Example 3"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(w,{questions:F,title:"Topic 22 Knowledge Check: Worked Example 3"})})]})})},_e=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})),le=`"""\r
==============================================================================\r
Topic 23: Worked Example 4 - Merging Two DataFrames on a Key Column\r
Script 01: Admissions Profiles & Assessment Logs: Inner vs Left Merge\r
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
# Primary Student Admissions Table (Table 1)\r
admissions = pd.DataFrame({\r
    "RegNo": ["REG-101", "REG-102", "REG-103", "REG-104", "REG-105", "REG-106"],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
    "Course": ["Python ML", "Python ML", "Data Science", "Python ML", "Data Science", "Python ML"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata", "Barrackpore"]\r
})\r
\r
# Online Assessment Test Submissions (Table 2)\r
# Note: Sachin (REG-105) was absent. Abhronila (REG-107) is a walk-in candidate not yet in Admissions.\r
test_results = pd.DataFrame({\r
    "Student_Reg_Code": ["REG-101", "REG-102", "REG-103", "REG-104", "REG-106", "REG-107"],\r
    "Score_Pct": [88.5, 94.0, 72.0, 89.5, 91.0, 85.0],\r
    "Submission_Time_Min": [45, 38, 55, 42, 40, 48]\r
})\r
\r
section("1. SOURCE DATASETS")\r
print("Admissions Table (6 Registered Candidates):")\r
print(admissions)\r
print("\\nOnline Test Log (6 Submissions):")\r
print(test_results)\r
\r
# --------------------------------------------------------------------------\r
# 1. INNER JOIN on Key (Intersection of Enrolled & Tested)\r
# --------------------------------------------------------------------------\r
section("2. INNER MERGE (Enrolled Candidates Who Completed Test)")\r
inner_enrolled_tested = pd.merge(\r
    admissions,\r
    test_results,\r
    left_on="RegNo",\r
    right_on="Student_Reg_Code",\r
    how="inner"\r
).drop(columns=["Student_Reg_Code"])\r
\r
print(inner_enrolled_tested)\r
\r
# --------------------------------------------------------------------------\r
# 2. LEFT JOIN (Preserve All Registered Students, Flagging Absentees)\r
# --------------------------------------------------------------------------\r
section("3. LEFT MERGE (Audit All Registered Students)")\r
left_all_admissions = pd.merge(\r
    admissions,\r
    test_results,\r
    left_on="RegNo",\r
    right_on="Student_Reg_Code",\r
    how="left"\r
).drop(columns=["Student_Reg_Code"])\r
\r
print(left_all_admissions)\r
`,oe=`"""\r
==============================================================================\r
Topic 23: Worked Example 4 - Merging Two DataFrames on a Key Column\r
Script 02: Diagnosing Data Discrepancies with Outer Merge & indicator=True\r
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
admissions = pd.DataFrame({\r
    "RegNo": ["REG-101", "REG-102", "REG-103", "REG-104", "REG-105", "REG-106"],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
    "Course": ["Python ML", "Python ML", "Data Science", "Python ML", "Data Science", "Python ML"]\r
})\r
\r
test_results = pd.DataFrame({\r
    "RegNo": ["REG-101", "REG-102", "REG-103", "REG-104", "REG-106", "REG-107"],\r
    "Score_Pct": [88.5, 94.0, 72.0, 89.5, 91.0, 85.0]\r
})\r
\r
# --------------------------------------------------------------------------\r
# 1. Full Outer Merge with indicator=True\r
# --------------------------------------------------------------------------\r
section("1. FULL OUTER MERGE WITH MERGE INDICATOR")\r
outer_audit = pd.merge(\r
    admissions,\r
    test_results,\r
    on="RegNo",\r
    how="outer",\r
    indicator=True\r
)\r
\r
print(outer_audit)\r
\r
# --------------------------------------------------------------------------\r
# 2. Diagnosing Unmatched Records\r
# --------------------------------------------------------------------------\r
section("2. DIAGNOSTIC DISCREPANCY AUDIT")\r
\r
# Case A: Enrolled students who MISSED the test (left_only)\r
absentees = outer_audit[outer_audit["_merge"] == "left_only"]\r
print("Registered Students Who Missed Online Assessment:")\r
print(absentees[["RegNo", "Name", "Course"]])\r
\r
# Case B: Unregistered Walk-in Test Takers (right_only)\r
walkins = outer_audit[outer_audit["_merge"] == "right_only"]\r
print("\\nUnregistered Candidates Who Took Online Assessment:")\r
print(walkins[["RegNo", "Score_Pct"]])\r
`,de=`"""\r
==============================================================================\r
Topic 23: Worked Example 4 - Merging Two DataFrames on a Key Column\r
Script 03: Cardinality Validation (validate='1:1') & Enriched Pipeline\r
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
admissions = pd.DataFrame({\r
    "RegNo": ["REG-101", "REG-102", "REG-103", "REG-104", "REG-105", "REG-106"],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"],\r
    "Course": ["Python ML", "Python ML", "Data Science", "Python ML", "Data Science", "Python ML"],\r
    "Batch_Code": ["BATCH-A", "BATCH-A", "BATCH-B", "BATCH-A", "BATCH-B", "BATCH-A"]\r
})\r
\r
test_results = pd.DataFrame({\r
    "RegNo": ["REG-101", "REG-102", "REG-103", "REG-104", "REG-106"],\r
    "Score_Pct": [88.5, 94.0, 72.0, 89.5, 91.0],\r
    "Batch_Code": ["TEST-2026", "TEST-2026", "TEST-2026", "TEST-2026", "TEST-2026"]\r
})\r
\r
# --------------------------------------------------------------------------\r
# 1. Merging with Cardinality Validation & Disambiguating Suffixes\r
# --------------------------------------------------------------------------\r
section("1. MERGING WITH validate='1:1' AND CUSTOM SUFFIXES")\r
merged_final = pd.merge(\r
    admissions,\r
    test_results,\r
    on="RegNo",\r
    how="left",\r
    validate="1:1",\r
    suffixes=("_admissions", "_exam")\r
)\r
\r
# --------------------------------------------------------------------------\r
# 2. Deriving Final Qualification Status\r
# --------------------------------------------------------------------------\r
section("2. DERIVING FINAL ADMISSION STATUS")\r
merged_final["Final_Status"] = np.where(\r
    merged_final["Score_Pct"].isna(), "Assessment Pending (Absent)",\r
    np.where(merged_final["Score_Pct"] >= 80.0, "Direct Admission (Merit)", "Standard Admission")\r
)\r
\r
print(merged_final[["RegNo", "Name", "Course", "Score_Pct", "Final_Status"]])\r
`,ce="==============================================================================\r\nTOPIC 23 NOTE: WORKED EXAMPLE 4 - MERGING ON A KEY COLUMN\r\nInstructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r\nStudents: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r\n==============================================================================\r\n\r\n1. RELATIONAL MERGE WORKFLOW IN PRODUCTION ETL:\r\n   --------------------------------------------------------------------------\r\n   Step 1: Inspect Key Formats on Both Tables:\r\n           - Check `df1['Key'].dtype` vs `df2['Key'].dtype` (string vs int mismatch is #1 merge bug!).\r\n           - Strip whitespace: `df1['Key'] = df1['Key'].str.strip()`.\r\n\r\n   Step 2: Choose Join Strategy Based on Business Logic:\r\n           - `how='inner'`: Strict intersection (only candidates with both registration & exam score).\r\n           - `how='left'`: Primary cohort audit (all registered candidates, showing NaNs for absentees).\r\n           - `how='outer'`: Complete reconciliation audit to find orphan records in either system.\r\n\r\n   Step 3: Disambiguate Overlapping Feature Names:\r\n           - Pass `suffixes=('_admissions', '_exam')` so duplicate headers (like `Date`, `Batch`) don't collide.\r\n\r\n   Step 4: Enforce Cardinality Validation:\r\n           - Pass `validate='1:1'`, `'1:m'`, or `'m:1'` inside `pd.merge()`.\r\n           - Prevents accidental Cartesian multiplication caused by duplicated customer keys.\r\n\r\n   Step 5: Audit Data Lineage with indicator=True:\r\n           - `outer_df['_merge'].value_counts()` reveals exact counts for `both`, `left_only`, and `right_only`.\r\n",G=[{id:1,question:"If 'RegNo' in Table 1 is stored as an integer (101) and in Table 2 as a string ('101'), what will pd.merge() return?",options:["A MergeError or an empty DataFrame because data types do not match","An automated type conversion to floating point","A full outer join with duplicate rows","A boolean array of True/False"],correctAnswer:"A MergeError or an empty DataFrame because data types do not match",explanation:"Pandas merge keys must share the exact same data type. Merging an integer column with a string column results in zero matching rows or raises a MergeError."},{id:2,question:"In an admissions vs online test merge, which join type identifies registered candidates who missed the test?",options:["how='left' (or full outer join where _merge == 'left_only')","how='inner'","how='right'","how='cross'"],correctAnswer:"how='left' (or full outer join where _merge == 'left_only')",explanation:"A left join preserves all registered candidates and assigns NaN to test scores for absentees; with indicator=True on an outer join, they are marked as 'left_only'."},{id:3,question:"Why should you pass validate='1:1' in pd.merge(admissions, test_scores, on='RegNo', validate='1:1')?",options:["To ensure neither DataFrame contains duplicate RegNo values, preventing unexpected row explosion","To verify that both DataFrames have exactly 100 rows","To restrict the merge to 1 core CPU","To convert all scores to a 1 to 10 scale"],correctAnswer:"To ensure neither DataFrame contains duplicate RegNo values, preventing unexpected row explosion",explanation:"validate='1:1' confirms that the merge keys are unique in both the left and right datasets, preventing silent duplication of records."},{id:4,question:"What does suffixes=('_adm', '_test') do during a merge when both tables contain a column named 'Date'?",options:["Renames them to 'Date_adm' and 'Date_test' in the merged DataFrame to avoid column collision","Deletes both 'Date' columns","Combines both dates into a date range string","Calculates the difference between the two dates in days"],correctAnswer:"Renames them to 'Date_adm' and 'Date_test' in the merged DataFrame to avoid column collision",explanation:"The suffixes parameter appends specified suffixes to overlapping column headers from the left and right DataFrames to keep them distinct."},{id:5,question:"How do you drop the redundant right key column after merging on left_on='RegNo' and right_on='Student_Reg_Code'?",options:["df.drop(columns=['Student_Reg_Code'])","df.remove_key('Student_Reg_Code')","df.pop_right()","del 'Student_Reg_Code'"],correctAnswer:"df.drop(columns=['Student_Reg_Code'])",explanation:"When left_on and right_on have different names, Pandas retains both columns in the result; df.drop(columns=[...]) is standard to remove the duplicate."}],C=[{id:"part1",fileName:"01_admissions_test_inner_left_merge.py",title:"1. Key Matching: Inner & Left Joins",badge:"left_on / right_on",code:le,summary:"Merge student registration databases with online assessment test logs using inner and left relational joins."},{id:"part2",fileName:"02_diagnosing_unmatched_outer_merge.py",title:"2. Discrepancy Audits with indicator=True",badge:"Outer Join & _merge",code:oe,summary:"Reconcile discrepancies using full outer joins with merge indicator tags to isolate absentees (left_only) and walk-in candidates (right_only)."},{id:"part3",fileName:"03_merging_with_cardinality_and_clean_export.py",title:"3. Cardinality Validation (validate='1:1')",badge:"validate='1:1' & Suffixes",code:de,summary:"Enforce strict one-to-one merge validation, disambiguate conflicting batch codes with suffixes, and derive qualification status."}],S=[{regno:"REG-101",name:"Debangshu",course:"Python ML",locality:"Barrackpore"},{regno:"REG-102",name:"Susmita",course:"Python ML",locality:"Shyamnagar"},{regno:"REG-103",name:"Swadeep",course:"Data Science",locality:"Ichapur"},{regno:"REG-104",name:"Tuhina",course:"Python ML",locality:"Naihati"},{regno:"REG-105",name:"Sachin",course:"Data Science",locality:"Kolkata"},{regno:"REG-106",name:"Mahima",course:"Python ML",locality:"Barrackpore"}],I=[{student_code:"REG-101",score:88.5,time:45},{student_code:"REG-102",score:94,time:38},{student_code:"REG-103",score:72,time:55},{student_code:"REG-104",score:89.5,time:42},{student_code:"REG-106",score:91,time:40},{student_code:"REG-107",score:85,time:48}],me=()=>{const[r,o]=p.useState("merge_studio"),[x,u]=p.useState("part1"),[i,g]=p.useState("left"),d=C.find(a=>a.id===x)||C[0],m=(()=>{const a=new Map(S.map(n=>[n.regno,n])),c=new Map(I.map(n=>[n.student_code,n]));return i==="inner"?S.filter(n=>c.has(n.regno)).map(n=>{const l=c.get(n.regno);return{regno:n.regno,name:n.name,course:n.course,score:l.score,status:l.score>=80?"Merit Admission":"Standard Admission",tag:"both"}}):i==="left"?S.map(n=>{const l=c.get(n.regno);return{regno:n.regno,name:n.name,course:n.course,score:l?l.score:null,status:l?l.score>=80?"Merit Admission":"Standard Admission":"Assessment Absent",tag:l?"both":"left_only"}}):i==="right"?I.map(n=>{const l=a.get(n.student_code);return{regno:n.student_code,name:l?l.name:"Unregistered Walk-in",course:l?l.course:"Pending Selection",score:n.score,status:l?n.score>=80?"Merit Admission":"Standard Admission":"Registration Required",tag:l?"both":"right_only"}}):Array.from(new Set([...S.map(n=>n.regno),...I.map(n=>n.student_code)])).sort().map(n=>{const l=a.get(n),s=c.get(n);let h="both";return l&&!s&&(h="left_only"),!l&&s&&(h="right_only"),{regno:n,name:l?l.name:"Unregistered Walk-in",course:l?l.course:"Pending Selection",score:s?s.score:null,status:h==="left_only"?"Assessment Absent":h==="right_only"?"Registration Required":s.score>=80?"Merit Admission":"Standard Admission",tag:h}})})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/60 border border-blue-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full",children:"Worked Case Study 4"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 23"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Worked Example 4: Merging Two DataFrames on a Key Column"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Reconcile disparate institutional records: join Admissions registration data with Online Assessment test logs, audit data discrepancies with"," ",e.jsx("code",{className:"text-blue-300 bg-slate-800 px-1 py-0.5 rounded",children:"indicator=True"}),", and validate one-to-one cardinality."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-blue-500/20",children:"Key ⋈"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>o("merge_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="merge_studio"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🔀 Key Reconciliation Studio"}),e.jsxs("button",{onClick:()=>o("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",C.length," Scripts)"]}),e.jsx("button",{onClick:()=>o("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>o("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",G.length,")"]})]}),r==="merge_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-slate-800 mb-2",children:[e.jsxs("h4",{className:"text-xs font-bold text-blue-300 uppercase",children:["📋 Left: Admissions DB (",e.jsx("code",{className:"text-white font-mono",children:"RegNo"}),")"]}),e.jsx("span",{className:"text-xs text-slate-500",children:"6 Registered"})]}),e.jsx("div",{className:"text-xs font-mono space-y-1 text-slate-300",children:S.map(a=>e.jsxs("div",{className:"flex justify-between py-0.5 border-b border-slate-800/40",children:[e.jsx("span",{className:"text-blue-400 font-bold",children:a.regno}),e.jsx("span",{children:a.name}),e.jsx("span",{className:"text-slate-500",children:a.course})]},a.regno))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-slate-800 mb-2",children:[e.jsxs("h4",{className:"text-xs font-bold text-teal-300 uppercase",children:["📋 Right: Test Portal (",e.jsx("code",{className:"text-white font-mono",children:"Student_Reg_Code"}),")"]}),e.jsx("span",{className:"text-xs text-slate-500",children:"6 Submissions"})]}),e.jsx("div",{className:"text-xs font-mono space-y-1 text-slate-300",children:I.map(a=>e.jsxs("div",{className:"flex justify-between py-0.5 border-b border-slate-800/40",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:a.student_code}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[a.score,"% Score"]}),e.jsxs("span",{className:"text-slate-500",children:[a.time," mins"]})]},a.student_code))})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Select Relational Merge Strategy"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:[{id:"left",title:"1. LEFT JOIN (Recommended)",sub:"All enrolled students kept (Sachin marked absent)",code:"how='left'"},{id:"inner",title:"2. INNER JOIN",sub:"Only candidates who are enrolled AND tested",code:"how='inner'"},{id:"right",title:"3. RIGHT JOIN",sub:"All test takers kept (Walk-in REG-107 included)",code:"how='right'"},{id:"outer",title:"4. FULL OUTER JOIN",sub:"Complete discrepancy audit with indicator=True",code:"how='outer'"}].map(a=>e.jsxs("button",{onClick:()=>g(a.id),className:`p-3.5 rounded-xl text-left border transition-all ${i===a.id?"bg-blue-950/60 border-blue-500 text-white shadow-lg shadow-blue-500/10":"bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-blue-300",children:a.title}),e.jsx("div",{className:"text-[11px] text-slate-300 mt-1",children:a.sub}),e.jsx("code",{className:"text-[11px] font-mono text-teal-400 mt-2 block",children:a.code})]},a.id))}),e.jsxs("div",{className:"mt-4 p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-blue-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Python merge command:"}),e.jsx("div",{className:"mt-1 font-bold",children:`pd.merge(admissions, test_results, left_on='RegNo', right_on='Student_Reg_Code', how='${i}', validate='1:1')`})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsx("div",{className:"flex items-center justify-between mb-4",children:e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Reconciled Output Table (",m.length," Records)"]})}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-blue-300 font-bold",children:"RegNo (Key)"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Student Name"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Target Course"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Assessment Score"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold",children:"Admission Qualification Status"}),e.jsx("th",{className:"p-3 text-purple-300 font-bold bg-purple-950/20",children:"_merge Tag"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:m.map(a=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-blue-400 font-bold",children:a.regno}),e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:a.name}),e.jsx("td",{className:"p-3 text-slate-300 font-sans",children:a.course}),e.jsx("td",{className:"p-3",children:a.score!==null?e.jsxs("span",{className:"text-cyan-300 font-bold",children:[a.score,"%"]}):e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"Absent (NaN)"})}),e.jsx("td",{className:"p-3 font-sans",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${a.status.includes("Merit")?"bg-emerald-600/30 text-emerald-300 border border-emerald-500/40":a.status.includes("Absent")?"bg-rose-600/30 text-rose-300 border border-rose-500/40":"bg-amber-600/30 text-amber-300 border border-amber-500/40"}`,children:a.status})}),e.jsx("td",{className:"p-3 bg-purple-950/10",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-semibold ${a.tag==="both"?"bg-emerald-600/30 text-emerald-300":a.tag==="left_only"?"bg-blue-600/30 text-blue-300":"bg-amber-600/30 text-amber-300"}`,children:a.tag})})]},a.regno))})]})]}),e.jsx(v,{topic:"ETL Data Lineage & Reconciliation Audits",text:"In enterprise databases, merging two files is rarely clean because real-world systems have orphan records! Sachin registered but missed the exam (left_only), while Abhronila walked in and took the exam without pre-registering (right_only). Using pd.merge(how='outer', indicator=True) immediately uncovers both discrepancies for administrative resolution!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:C.map(a=>e.jsxs("button",{onClick:()=>u(a.id),className:`p-4 rounded-xl text-left border transition-all ${x===a.id?"bg-blue-950/60 border-blue-500 text-white shadow-lg shadow-blue-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-blue-400 uppercase tracking-wider mb-1",children:a.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:a.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:d.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:d.summary})]})}),e.jsx(_,{fileModule:d.code,title:d.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(j,{text:ce,title:"Topic 23 Revision Notes: Worked Example 4"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(w,{questions:G,title:"Topic 23 Knowledge Check: Worked Example 4"})})]})})},ve=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),pe=`"""\r
==============================================================================\r
Topic 24: Worked Example 5 - Filtering & Exporting Cleaned Data\r
Script 01: Raw Ingestion, Header Standardization & Data Cleaning\r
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
# Raw Messy Input Data (Inconsistent headers, whitespace, missing values)\r
raw_input = {\r
    "  STUDENT ID  ": [101, 102, 103, 104, 105, 106, 107, 108],\r
    "Candidate Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu"],\r
    "Locality / Town": ["Barrackpore", "Shyamnagar", np.nan, "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore"],\r
    "Department ": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "Commerce"],\r
    "Math (Score/100)": [85.0, 92.0, np.nan, 88.0, 78.0, 90.0, 84.0, 80.0],\r
    "Science (Score/100)": [90.0, 95.0, 70.0, 85.0, 80.0, 92.0, 88.0, 82.0],\r
    "Attendance Rate (%)": [92.5, 96.0, 78.5, 88.0, 82.0, 94.5, 89.0, 85.0]\r
}\r
\r
df = pd.DataFrame(raw_input)\r
section("1. RAW DIRTY DATAFRAME")\r
print(df)\r
print("\\nRaw Columns:", df.columns.tolist())\r
\r
# --------------------------------------------------------------------------\r
# 1. Standardizing Column Headers to snake_case\r
# --------------------------------------------------------------------------\r
section("2. STANDARDIZING HEADERS TO snake_case")\r
df.columns = (\r
    df.columns\r
    .str.strip()\r
    .str.lower()\r
    .str.replace(" ", "_")\r
    .str.replace("/", "_")\r
    .str.replace("(", "", regex=False)\r
    .str.replace(")", "", regex=False)\r
    .str.replace("%", "pct", regex=False)\r
)\r
\r
print("Clean Standardized Columns:")\r
print(df.columns.tolist())\r
\r
# --------------------------------------------------------------------------\r
# 2. Imputing Missing Values Cleanly\r
# --------------------------------------------------------------------------\r
section("3. MISSING VALUE IMPUTATION")\r
df["locality_town"] = df["locality_town"].fillna("Not Specified")\r
df["math_score_100"] = df["math_score_100"].fillna(df["math_score_100"].median())\r
\r
print(df.head())\r
`,he=`"""\r
==============================================================================\r
Topic 24: Worked Example 5 - Filtering & Exporting Cleaned Data\r
Script 02: Vectorized Feature Engineering & Multi-Criteria Filtering\r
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
clean_data = {\r
    "student_id": [101, 102, 103, 104, 105, 106, 107, 108],\r
    "candidate_name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu"],\r
    "locality_town": ["Barrackpore", "Shyamnagar", "Not Specified", "Naihati", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore"],\r
    "department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "Commerce"],\r
    "math_score": [85.0, 92.0, 85.0, 88.0, 78.0, 90.0, 84.0, 80.0],\r
    "science_score": [90.0, 95.0, 70.0, 85.0, 80.0, 92.0, 88.0, 82.0],\r
    "attendance_pct": [92.5, 96.0, 78.5, 88.0, 82.0, 94.5, 89.0, 85.0]\r
}\r
\r
df = pd.DataFrame(clean_data)\r
\r
# --------------------------------------------------------------------------\r
# 1. Feature Engineering: Total Score, Percentage & Distinction Flag\r
# --------------------------------------------------------------------------\r
section("1. VECTORIZED FEATURE ENGINEERING")\r
df["total_score"] = df["math_score"] + df["science_score"]\r
df["percentage"] = (df["total_score"] / 2.0).round(1)\r
df["is_merit_scholar"] = np.where((df["percentage"] >= 88.0) & (df["attendance_pct"] >= 90.0), 1, 0)\r
\r
print(df[["student_id", "candidate_name", "total_score", "percentage", "is_merit_scholar"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. Multi-Criteria Boolean Filtering for ML Eligibility\r
# --------------------------------------------------------------------------\r
section("2. FILTERING ELIGIBLE CANDIDATES (Percentage >= 80% & Attendance >= 80%)")\r
# Condition: Student must have Percentage >= 80 AND Attendance >= 80\r
filter_mask = (df["percentage"] >= 80.0) & (df["attendance_pct"] >= 80.0)\r
df_eligible = df[filter_mask].sort_values(by="percentage", ascending=False).reset_index(drop=True)\r
\r
print(f"Total Eligible Candidates: {len(df_eligible)} of {len(df)}")\r
print(df_eligible[["student_id", "candidate_name", "department", "percentage", "is_merit_scholar"]])\r
`,xe=`"""\r
==============================================================================\r
Topic 24: Worked Example 5 - Filtering & Exporting Cleaned Data\r
Script 03: Complete Production Pipeline & Multi-Format Data Export\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
import io\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Raw Dirty Input Data\r
raw_input = {\r
    "STUDENT ID": [101, 102, 103, 104, 105, 106, 107, 108],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu"],\r
    "Department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "Commerce"],\r
    "Math": [85.0, 92.0, np.nan, 88.0, 78.0, 90.0, 84.0, 80.0],\r
    "Science": [90.0, 95.0, 70.0, 85.0, 80.0, 92.0, 88.0, 82.0],\r
    "Attendance": [92.5, 96.0, 78.5, 88.0, 82.0, 94.5, 89.0, 85.0]\r
}\r
\r
# --------------------------------------------------------------------------\r
# 1. Complete Fluent Data Pipeline Function\r
# --------------------------------------------------------------------------\r
section("1. EXECUTING FULL DATA PREPARATION PIPELINE")\r
\r
def clean_and_prepare_dataset(data_dict):\r
    df = pd.DataFrame(data_dict)\r
    \r
    # 1. Standardize columns\r
    df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")\r
    \r
    # 2. Impute missing math scores with median\r
    df["math"] = df["math"].fillna(df["math"].median())\r
    \r
    # 3. Engineer features with .assign()\r
    df = df.assign(\r
        total_score=lambda x: x["math"] + x["science"],\r
        percentage=lambda x: (x["total_score"] / 2.0).round(1),\r
        is_merit=lambda x: np.where((x["percentage"] >= 88.0) & (x["attendance"] >= 90.0), 1, 0)\r
    )\r
    \r
    # 4. Filter high-performing cohort (percentage >= 80 and attendance >= 80)\r
    df_clean = (\r
        df.query("percentage >= 80.0 and attendance >= 80.0")\r
        .sort_values(by="percentage", ascending=False)\r
        .reset_index(drop=True)\r
    )\r
    \r
    return df_clean\r
\r
cleaned_df = clean_and_prepare_dataset(raw_input)\r
print("Clean Pipeline Output DataFrame:")\r
print(cleaned_df)\r
\r
# --------------------------------------------------------------------------\r
# 2. Exporting to Standard CSV & Compressed GZIP Formats\r
# --------------------------------------------------------------------------\r
section("2. MULTI-FORMAT EXPORT COMMANDS")\r
print("Standard CSV (ML Training Ready):")\r
print("cleaned_df.to_csv('cleaned_student_features.csv', index=False, encoding='utf-8')")\r
\r
print("\\nGZIP Compressed CSV (Archival & Cloud Storage):")\r
print("cleaned_df.to_csv('cleaned_student_features.csv.gz', index=False, compression='gzip')")\r
\r
# Previewing live in-memory CSV string\r
csv_preview = io.StringIO()\r
cleaned_df.to_csv(csv_preview, index=False)\r
print("\\nGenerated CSV File Contents Preview:")\r
print(csv_preview.getvalue().strip())\r
`,ue=`==============================================================================\r
TOPIC 24 NOTE: WORKED EXAMPLE 5 - FILTERING & EXPORTING CLEANED DATA\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. END-TO-END DATA ENGINEERING WORKFLOW:\r
   --------------------------------------------------------------------------\r
   Stage 1: Ingestion & Schema Normalization:\r
            - Strip column whitespace: \`df.columns.str.strip().str.lower().str.replace(' ', '_')\`.\r
   \r
   Stage 2: Imputation & Integrity:\r
            - Impute missing numerical fields with cohort statistics (\`fillna()\`).\r
   \r
   Stage 3: Vectorized Feature Engineering:\r
            - Create derived columns using SIMD arithmetic:\r
              \`df['total_score'] = df['math'] + df['science']\`\r
              \`df['is_merit'] = np.where((df['percentage'] >= 88) & (df['attendance'] >= 90), 1, 0)\`\r
   \r
   Stage 4: Multi-Criteria Quality Filtering:\r
            - Extract high-quality training instances:\r
              \`df_clean = df.query('percentage >= 80 and attendance >= 80').reset_index(drop=True)\`\r
   \r
   Stage 5: Production Export:\r
            - Clean CSV export: \`df_clean.to_csv('cleaned_data.csv', index=False, encoding='utf-8')\`\r
            - Compressed cloud export: \`df_clean.to_csv('cleaned_data.csv.gz', index=False, compression='gzip')\`\r
\r
2. PRODUCTION ML BEST PRACTICES:\r
   --------------------------------------------------------------------------\r
   - Package data preparation logic inside pure functions (\`def clean_and_prepare_dataset(df): ...\`) so the exact same preprocessing pipeline can be applied to both historical training datasets and future real-time inference batches without code duplication!\r
`,B=[{id:1,question:"Why is it best practice to encapsulate the entire data cleaning and feature engineering workflow inside a reusable Python function?",options:["To ensure identical, reproducible preprocessing is applied to both the training data and incoming future inference batches","To bypass Python memory management","To avoid importing Pandas","To delete rows automatically"],correctAnswer:"To ensure identical, reproducible preprocessing is applied to both the training data and incoming future inference batches",explanation:"Encapsulating ETL logic in a reusable function ensures that the exact same feature engineering transformations, column scalings, and imputation steps are applied consistently across training, testing, and production scoring."},{id:2,question:"Which of the following creates a boolean indicator 'is_eligible' where 'percentage' >= 85 AND 'attendance' >= 90 using NumPy?",options:["np.where((df['percentage'] >= 85) & (df['attendance'] >= 90), 1, 0)","if df['percentage'] >= 85 and df['attendance'] >= 90: return 1","df.where(percentage >= 85 and attendance >= 90)","np.select_if(df['percentage'] >= 85, df['attendance'] >= 90)"],correctAnswer:"np.where((df['percentage'] >= 85) & (df['attendance'] >= 90), 1, 0)",explanation:"np.where(condition, value_if_true, value_if_false) with bitwise '&' and parenthesized terms evaluates the condition vectorized across all rows in C performance."},{id:3,question:"How do you filter a DataFrame using df.query() to keep rows with 'percentage' >= 80 and 'department' == 'CSE'?",options:[`df.query("percentage >= 80 and department == 'CSE'")`,"df.query(percentage >= 80 && department == 'CSE')",'df.where("percentage >= 80 & department == CSE")',"df.filter(percentage >= 80, department == 'CSE')"],correctAnswer:`df.query("percentage >= 80 and department == 'CSE'")`,explanation:"df.query() parses expressive boolean query strings directly, matching column names and filtering matching records."},{id:4,question:"How do you export a cleaned DataFrame directly as a compressed GZIP CSV file?",options:["df.to_csv('cleaned.csv.gz', index=False, compression='gzip')","df.to_gzip('cleaned.csv')","df.export(compress=True)","df.zip('cleaned.csv')"],correctAnswer:"df.to_csv('cleaned.csv.gz', index=False, compression='gzip')",explanation:"Specifying compression='gzip' (or naming the target file with a .gz extension) instructs df.to_csv() to stream-compress the CSV output on-the-fly."},{id:5,question:"What is the consequence of omitting .reset_index(drop=True) after filtering rows from a DataFrame?",options:["The filtered DataFrame retains non-contiguous index numbers (e.g. 0, 1, 4, 7), which can cause index-lookup bugs downstream","The DataFrame loses all column headers","All numeric values become NaN","The DataFrame becomes read-only"],correctAnswer:"The filtered DataFrame retains non-contiguous index numbers (e.g. 0, 1, 4, 7), which can cause index-lookup bugs downstream",explanation:"Filtering subsets rows while preserving their original row index positions; calling reset_index(drop=True) establishes a clean 0..N continuous index."}],D=[{id:"part1",fileName:"01_raw_data_ingestion_and_cleaning.py",title:"1. Raw Ingestion & Header Normalization",badge:"snake_case & fillna",code:pe,summary:"Strip header whitespace, convert column names to standardized snake_case, and impute missing numerical and text values."},{id:"part2",fileName:"02_feature_engineering_and_filtering.py",title:"2. Feature Engineering & Multi-Criteria Filter",badge:"Features & df.query()",code:he,summary:"Derive total score, percentage, and merit scholar indicator flags, then filter high-performing cohorts using boolean masks."},{id:"part3",fileName:"03_clean_pipeline_and_multi_format_export.py",title:"3. Complete Pipeline & Multi-Format Export",badge:"to_csv(index=False) & gzip",code:xe,summary:"Encapsulate the entire ETL workflow in a reusable production function and export to standard CSV and compressed GZIP formats."}],q=[{id:101,name:"Debangshu",dept:"CSE",math:85,sci:90,att:92.5},{id:102,name:"Susmita",dept:"CSE",math:92,sci:95,att:96},{id:103,name:"Swadeep",dept:"Commerce",math:null,sci:70,att:78.5},{id:104,name:"Tuhina",dept:"Science",math:88,sci:85,att:88},{id:105,name:"Sachin",dept:"Commerce",math:78,sci:80,att:82},{id:106,name:"Mahima",dept:"CSE",math:90,sci:92,att:94.5},{id:107,name:"Abhronila",dept:"Science",math:84,sci:88,att:89},{id:108,name:"Debangshu",dept:"Commerce",math:80,sci:82,att:85}],ge=()=>{const[r,o]=p.useState("pipeline_studio"),[x,u]=p.useState("part1"),[i,g]=p.useState(4),d=D.find(a=>a.id===x)||D[0],m=(()=>{if(i===1)return q;const a=q.map(n=>({...n,math:n.math??85}));if(i===2)return a;const c=a.map(n=>{const l=n.math+n.sci,s=Number((l/2).toFixed(1)),h=s>=88&&n.att>=90?1:0;return{...n,total:l,pct:s,isMerit:h}});return i===3?c:c.filter(n=>n.pct>=80&&n.att>=80).sort((n,l)=>l.pct-n.pct)})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-teal-900/40 via-emerald-900/30 to-slate-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full",children:"Worked Case Study 5"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 24"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Worked Example 5: Filtering and Exporting Cleaned Data"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Build a production-grade machine learning data preprocessing pipeline. Standardize messy schema headers, impute nulls, engineer feature vectors, apply multi-criteria filtering, and export clean datasets with"," ",e.jsx("code",{className:"text-teal-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.to_csv(index=False)"}),"."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-teal-500/20",children:"ETL ⚙️"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>o("pipeline_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="pipeline_studio"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🏭 5-Stage Pipeline Studio"}),e.jsxs("button",{onClick:()=>o("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",D.length," Scripts)"]}),e.jsx("button",{onClick:()=>o("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>o("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",B.length,")"]})]}),r==="pipeline_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," Interactive Pipeline Transformation Stages"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-5 gap-2",children:[{num:1,title:"1. Raw Dirty Input",sub:"Dirty headers & NaN"},{num:2,title:"2. Standardized & Imputed",sub:"snake_case & median"},{num:3,title:"3. Feature Engineering",sub:"total, pct, is_merit"},{num:4,title:"4. Multi-Filter Cohort",sub:"pct>=80 & att>=80"},{num:5,title:"5. Production Export",sub:"CSV & GZIP preview"}].map(a=>e.jsxs("button",{onClick:()=>g(a.num),className:`p-3 rounded-xl text-left border transition-all ${i===a.num?"bg-teal-950/60 border-teal-500 text-white shadow-md shadow-teal-500/20":"bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-bold text-teal-300",children:a.title}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:a.sub})]},a.num))}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-teal-300",children:[e.jsxs("span",{className:"text-slate-500",children:["# Pipeline Transformation Step ",i,":"]}),e.jsxs("div",{className:"mt-1 font-bold",children:[i===1&&"df = pd.DataFrame(raw_input)",i===2&&"df.columns = df.columns.str.strip().str.lower().str.replace(' ', '_'); df['math'] = df['math'].fillna(df['math'].median())",i===3&&"df['total_score'] = df['math'] + df['science']; df['percentage'] = df['total_score']/2; df['is_merit'] = np.where((df['percentage']>=88)&(df['attendance']>=90), 1, 0)",i===4&&"df_clean = df.query('percentage >= 80.0 and attendance >= 80.0').sort_values('percentage', ascending=False).reset_index(drop=True)",i===5&&"df_clean.to_csv('cleaned_student_features.csv', index=False, encoding='utf-8')"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Stage ",i," DataFrame Output (",m.length," Rows)"]}),e.jsxs("span",{className:"text-xs font-mono text-teal-400 bg-teal-950/60 px-2.5 py-1 rounded border border-teal-800",children:["Stage ",i," Active"]})]}),i===5?e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Generated Clean CSV Content Ready for Machine Learning Training:"}),e.jsx("pre",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto",children:`student_id,name,department,math,science,attendance,total_score,percentage,is_merit
102,Susmita,CSE,92.0,95.0,96.0,187.0,93.5,1
106,Mahima,CSE,90.0,92.0,94.5,182.0,91.0,1
104,Tuhina,Science,88.0,85.0,88.0,173.0,86.5,0
107,Abhronila,Science,84.0,88.0,89.0,172.0,86.0,0
101,Debangshu,CSE,85.0,90.0,92.5,175.0,87.5,0
108,Debangshu,Commerce,80.0,82.0,85.0,162.0,81.0,0`})]}):e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"Index"}),e.jsx("th",{className:"p-3 text-teal-300",children:i===1?"  STUDENT ID  ":"student_id"}),e.jsx("th",{className:"p-3 text-slate-300",children:i===1?"Candidate Name":"name"}),e.jsx("th",{className:"p-3 text-cyan-300",children:i===1?"Department ":"department"}),e.jsx("th",{className:"p-3 text-slate-300",children:i===1?"Math (Score/100)":"math"}),e.jsx("th",{className:"p-3 text-slate-300",children:i===1?"Science (Score/100)":"science"}),e.jsx("th",{className:"p-3 text-emerald-300",children:i===1?"Attendance Rate (%)":"attendance"}),i>=3&&e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"total_score"}),e.jsx("th",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/20",children:"percentage"}),e.jsx("th",{className:"p-3 text-purple-300 font-bold bg-purple-950/20",children:"is_merit"})]})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:m.map((a,c)=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-500",children:c}),e.jsx("td",{className:"p-3 text-white font-bold",children:a.id}),e.jsx("td",{className:"p-3 text-slate-200 font-sans",children:a.name}),e.jsx("td",{className:"p-3 text-cyan-300 font-sans",children:a.dept}),e.jsx("td",{className:"p-3",children:a.math===null?e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"}):e.jsx("span",{className:"text-slate-200",children:a.math})}),e.jsx("td",{className:"p-3 text-slate-200",children:a.sci}),e.jsxs("td",{className:"p-3 text-emerald-400",children:[a.att,"%"]}),i>=3&&e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/10",children:a.total}),e.jsxs("td",{className:"p-3 text-emerald-400 font-bold bg-emerald-950/10",children:[a.pct,"%"]}),e.jsx("td",{className:"p-3 bg-purple-950/10",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${a.isMerit===1?"bg-purple-600/30 text-purple-300 border border-purple-500/40":"bg-slate-800 text-slate-400"}`,children:a.isMerit===1?"1 (Scholar)":"0"})})]})]},a.id+a.name))})]})]}),e.jsx(v,{topic:"From Raw Logs to ML Feature Matrices",text:"This 5-stage workflow represents the standard industry data engineering lifecycle! By wrapping header normalization, statistical imputation, vectorized feature generation, and cohort filtering into a clean, reproducible Python pipeline, we transform noisy, unstructured CSVs into a pristine training matrix ready for Scikit-Learn or PyTorch!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:D.map(a=>e.jsxs("button",{onClick:()=>u(a.id),className:`p-4 rounded-xl text-left border transition-all ${x===a.id?"bg-teal-950/60 border-teal-500 text-white shadow-lg shadow-teal-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-teal-400 uppercase tracking-wider mb-1",children:a.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:a.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:d.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:d.summary})]})}),e.jsx(_,{fileModule:d.code,title:d.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(j,{text:ue,title:"Topic 24 Revision Notes: Worked Example 5"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(w,{questions:B,title:"Topic 24 Knowledge Check: Worked Example 5"})})]})})},je=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"}));export{Se as T,Ne as a,_e as b,ve as c,je as d};
