import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as A}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T as C,P as I,F as D}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const K=`"""\r
==============================================================================\r
Topic 15: Aggregation Functions in Pandas\r
Script 01: Standard Reductions & Multi-Metric Aggregation with .agg()\r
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
    "Department": ["Computer Science", "Computer Science", "Commerce", "Science", "Commerce", "Computer Science", "Science", "Commerce"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82],\r
    "Attendance": [95, 98, 80, 92, 85, 94, 90, 88]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATASET")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Global DataFrame-Level Reductions\r
# --------------------------------------------------------------------------\r
section("2. GLOBAL AGGREGATIONS (numeric_only=True)")\r
# In modern Pandas 2.0+, numeric_only=True is required to ignore string columns cleanly\r
print("Global Column Means:")\r
print(df[["Math", "Science", "Attendance"]].mean())\r
\r
print("\\nGlobal Column Sums:")\r
print(df[["Math", "Science", "Attendance"]].sum())\r
\r
# --------------------------------------------------------------------------\r
# 2. Group-Level Multi-Metric Aggregation with List of Strings\r
# --------------------------------------------------------------------------\r
section("3. GROUP MULTI-METRIC AGGREGATION (.agg(['mean', 'median', 'std', 'count']))")\r
# Passing a list computes all 4 metrics for the specified column\r
math_stats = df.groupby("Department")["Math"].agg(["count", "mean", "median", "std", "min", "max"]).round(2)\r
print("Math Score Statistics per Department:")\r
print(math_stats)\r
\r
# Multi-metric on multiple columns\r
multi_col_stats = df.groupby("Department")[["Math", "Science"]].agg(["mean", "max"]).round(1)\r
print("\\nMulti-Column Multi-Metric Matrix:")\r
print(multi_col_stats)\r
`,Y=`"""\r
==============================================================================\r
Topic 15: Aggregation Functions in Pandas\r
Script 02: Dictionary Mapping & Named Aggregations (Pandas Best Practice)\r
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
    "Department": ["Computer Science", "Computer Science", "Commerce", "Science", "Commerce", "Computer Science", "Science", "Commerce"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82],\r
    "Attendance": [95, 98, 80, 92, 85, 94, 90, 88]\r
}\r
\r
df = pd.DataFrame(data)\r
\r
# --------------------------------------------------------------------------\r
# 1. Column-Specific Dictionary Aggregations\r
# --------------------------------------------------------------------------\r
section("1. COLUMN-SPECIFIC DICTIONARY MAPPING (df.groupby().agg({...}))")\r
dict_agg = df.groupby("Department").agg({\r
    "StudentID": "count",\r
    "Math": ["mean", "max"],\r
    "Science": "median",\r
    "Attendance": "mean"\r
}).round(1)\r
\r
print("Resulting DataFrame with MultiIndex columns:")\r
print(dict_agg)\r
\r
# --------------------------------------------------------------------------\r
# 2. Named Aggregation (The Modern, Clean Way to Avoid MultiIndex Headers)\r
# --------------------------------------------------------------------------\r
section("2. NAMED AGGREGATIONS (syntax: new_col_name=('existing_col', 'agg_func'))")\r
# Named aggregation gives intuitive flat column names right away!\r
named_summary = df.groupby("Department", as_index=False).agg(\r
    Total_Enrolled=("StudentID", "count"),\r
    Average_Math=("Math", "mean"),\r
    Top_Math_Score=("Math", "max"),\r
    Average_Science=("Science", "mean"),\r
    Avg_Attendance_Rate=("Attendance", "mean")\r
).round(2)\r
\r
print("Clean Flattened Summary DataFrame:")\r
print(named_summary)\r
`,Q=`"""\r
==============================================================================\r
Topic 15: Aggregation Functions in Pandas\r
Script 03: Custom Functions & Quantile Aggregations\r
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
    "Department": ["Computer Science", "Computer Science", "Commerce", "Science", "Commerce", "Computer Science", "Science", "Commerce"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84, 80],\r
    "Science": [90, 95, 70, 85, 80, 92, 88, 82]\r
}\r
\r
df = pd.DataFrame(data)\r
\r
# --------------------------------------------------------------------------\r
# 1. Custom User-Defined Aggregation Function (Score Range = Max - Min)\r
# --------------------------------------------------------------------------\r
section("1. CUSTOM AGGREGATION FUNCTIONS")\r
\r
def score_range(series):\r
    return series.max() - series.min()\r
\r
def iqr_range(series):\r
    # Interquartile Range (75th percentile - 25th percentile)\r
    return series.quantile(0.75) - series.quantile(0.25)\r
\r
custom_agg = df.groupby("Department").agg(\r
    Mean_Math=("Math", "mean"),\r
    Math_Spread=("Math", score_range),\r
    Math_IQR=("Math", iqr_range),\r
    Science_P90=("Science", lambda s: s.quantile(0.90))\r
).round(2)\r
\r
print("Custom Aggregation Metrics by Department:")\r
print(custom_agg)\r
`,X="==============================================================================\r\nTOPIC 15 NOTE: AGGREGATION FUNCTIONS IN PANDAS (sum, mean, count, agg)\r\nInstructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r\nStudents: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r\n==============================================================================\r\n\r\n1. BUILT-IN STATISTICAL REDUCTIONS:\r\n   --------------------------------------------------------------------------\r\n   - `sum()`: Computes total arithmetic sum.\r\n   - `mean()`: Computes arithmetic average.\r\n   - `median()`: 50th percentile (resistant to extreme outliers).\r\n   - `std()` / `var()`: Sample standard deviation and variance (N-1 degrees of freedom).\r\n   - `min()` / `max()`: Minimum and maximum values.\r\n   - `count()`: Number of non-null observations.\r\n   - `sem()`: Standard error of the mean.\r\n   - `quantile(q)`: Arbitrary percentiles (e.g. q=0.25, 0.75, 0.99).\r\n\r\n2. MULTI-METRIC AGGREGATION WITH .agg():\r\n   --------------------------------------------------------------------------\r\n   a) List of functions on a single column:\r\n      `df.groupby('Dept')['Math'].agg(['count', 'mean', 'std', 'max'])`\r\n\r\n   b) Dictionary mapping per column:\r\n      `df.groupby('Dept').agg({'Math': ['mean', 'min'], 'Science': 'max'})`\r\n      * Produces a MultiIndex column structure.\r\n\r\n   c) Modern Named Aggregation (Pandas 0.25+ Best Practice):\r\n      `df.groupby('Dept', as_index=False).agg(`\r\n      `    Avg_Math=('Math', 'mean'),`\r\n      `    Top_Score=('Math', 'max'),`\r\n      `    Student_Count=('StudentID', 'count')`\r\n      `)`\r\n      * Eliminates clumsy MultiIndex headers immediately!\r\n      * Yields clean, single-level column names ready for dashboards & SQL exports.\r\n\r\n3. PERFORMANCE & PANDAS 2.0+ CONSIDERATIONS:\r\n   --------------------------------------------------------------------------\r\n   - `numeric_only=True`: When applying `.mean()` or `.sum()` globally on a DataFrame with text columns, pass `numeric_only=True` to avoid TypeError.\r\n   - Built-in string function names ('mean', 'sum', 'std') utilize optimized Cython implementations, executing orders of magnitude faster than Python lambda expressions.\r\n",q=[{id:1,question:"Which of the following computes both the mean and maximum of 'Salary' for each department in a single call?",options:["df.groupby('Department')['Salary'].agg(['mean', 'max'])","df.groupby('Department')['Salary'].calculate(['mean', 'max'])","df.groupby('Department').reduce('Salary', ['mean', 'max'])","df.groupby('Department').both('Salary', 'mean', 'max')"],correctAnswer:"df.groupby('Department')['Salary'].agg(['mean', 'max'])",explanation:"Passing a list of function names to .agg(['mean', 'max']) calculates all specified metrics simultaneously for that Series."},{id:2,question:"What is the key advantage of using Named Aggregation (e.g. Total_Sales=('Sales', 'sum')) over passing a dictionary to .agg()?",options:["It generates a clean single-level column index directly, avoiding hierarchical MultiIndex headers","It forces the CPU to use 100% GPU acceleration","It automatically sorts the output in reverse alphabetical order","It deletes missing values from the dataset before calculation"],correctAnswer:"It generates a clean single-level column index directly, avoiding hierarchical MultiIndex headers",explanation:"Named Aggregation allows developers to assign custom output column names directly during aggregation, completely avoiding messy MultiIndex column headers."},{id:3,question:"Why should you prefer using built-in string names like .agg('mean') instead of .agg(lambda x: np.mean(x))?",options:["String names trigger highly optimized Cython/C implementations inside Pandas for massive speedups","Lambda functions are not supported in Python 3.10+","String names automatically plot graphs in the terminal","Lambda functions convert all numbers to strings"],correctAnswer:"String names trigger highly optimized Cython/C implementations inside Pandas for massive speedups",explanation:"Pandas recognizes string keywords like 'mean', 'sum', 'std', and routes them to specialized C/Cython algorithms, bypassing slow Python interpreter loops."},{id:4,question:"How do you calculate the 90th percentile of 'Revenue' per region in Pandas?",options:["df.groupby('Region')['Revenue'].quantile(0.90)","df.groupby('Region')['Revenue'].percentile(90)","df.groupby('Region')['Revenue'].p90()","df.groupby('Region')['Revenue'].top(0.90)"],correctAnswer:"df.groupby('Region')['Revenue'].quantile(0.90)",explanation:"The .quantile(q) method computes the specified quantile where q is between 0.0 and 1.0 (e.g., 0.90 for the 90th percentile)."},{id:5,question:"In Pandas 2.0+, what happens if you call df.mean() on a DataFrame with numeric and string columns without setting numeric_only=True?",options:["It may raise a TypeError because arithmetic mean cannot be calculated on string/object columns","It converts string columns into integer ASCII values","It returns 0 for string columns","It crashes your operating system"],correctAnswer:"It may raise a TypeError because arithmetic mean cannot be calculated on string/object columns",explanation:"Pandas 2.0+ deprecated automatic silent dropping of non-numeric columns during reductions. You must explicitly specify numeric_only=True or select numeric columns beforehand."}],E=[{id:"part1",fileName:"01_basic_aggregations_and_multi_agg.py",title:"1. Global & Multi-Metric .agg() Lists",badge:".agg(['mean', 'std'])",code:K,summary:"Compute global numeric summaries and multi-metric statistical reductions on single and multiple columns using list expressions."},{id:"part2",fileName:"02_dictionary_and_named_aggregations.py",title:"2. Dictionary Mapping & Named Aggregations",badge:"Named Aggregations",code:Y,summary:"Master column-specific dictionary mapping and modernize pipelines with Named Aggregation to eliminate clumsy MultiIndex headers."},{id:"part3",fileName:"03_custom_udf_and_quantile_aggregations.py",title:"3. Custom Functions & Quantile Aggregations",badge:"UDFs & Quantiles",code:Q,summary:"Build domain-specific summary functions (IQR, Score Spread) and evaluate precise percentiles (.quantile(0.90)) across cohorts."}],Z=[{id:101,name:"Debangshu",dept:"Computer Science",math:85,sci:90},{id:102,name:"Susmita",dept:"Computer Science",math:92,sci:95},{id:103,name:"Swadeep",dept:"Commerce",math:65,sci:70},{id:104,name:"Tuhina",dept:"Science",math:88,sci:85},{id:105,name:"Sachin",dept:"Commerce",math:78,sci:80},{id:106,name:"Mahima",dept:"Computer Science",math:90,sci:92},{id:107,name:"Abhronila",dept:"Science",math:84,sci:88},{id:108,name:"Debangshu",dept:"Commerce",math:80,sci:82}],ee=()=>{const[r,d]=l.useState("agg_studio"),[x,S]=l.useState("part1"),[i,y]=l.useState(!0),[c,_]=l.useState(!0),[u,t]=l.useState(!1),[o,g]=l.useState(!0),[s,a]=l.useState(!0),m=E.find(n=>n.id===x)||E[0],w=["Computer Science","Commerce","Science"],h=n=>{const p=Z.filter(v=>v.dept===n).map(v=>v.math),N=p.length,M=(p.reduce((v,j)=>v+j,0)/N).toFixed(1),f=[...p].sort((v,j)=>v-j),H=N%2===1?f[Math.floor(N/2)]:((f[N/2-1]+f[N/2])/2).toFixed(1),V=p.reduce((v,j)=>v+Math.pow(j-M,2),0)/(N-1||1),$=Math.sqrt(V).toFixed(2),W=Math.min(...p),J=Math.max(...p);return{count:N,mean:M,median:H,std:$,min:W,max:J}};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900/60 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full",children:"Statistical Aggregations"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 15"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Aggregation Functions: sum, mean, count, and .agg()"}),e.jsx("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:"Distill massive datasets into actionable summary metrics. Discover how to compute multi-metric statistical reductions, apply column-specific dictionaries, and construct clean flat tables with Named Aggregations."})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-emerald-500/20",children:"∑ μ"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>d("agg_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="agg_studio"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📊 Multi-Metric Aggregation Studio"}),e.jsxs("button",{onClick:()=>d("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",E.length," Scripts)"]}),e.jsx("button",{onClick:()=>d("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>d("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",q.length,")"]})]}),r==="agg_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Select Summary Metrics for .agg([...])"]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-3",children:[e.jsxs("label",{className:"flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:i,onChange:n=>y(n.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsx("span",{className:"text-xs font-mono text-emerald-300 font-bold",children:"'mean'"})]}),e.jsxs("label",{className:"flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:c,onChange:n=>_(n.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsx("span",{className:"text-xs font-mono text-emerald-300 font-bold",children:"'median'"})]}),e.jsxs("label",{className:"flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:u,onChange:n=>t(n.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsx("span",{className:"text-xs font-mono text-emerald-300 font-bold",children:"'std' (Dispersion)"})]}),e.jsxs("label",{className:"flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:o,onChange:n=>g(n.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsx("span",{className:"text-xs font-mono text-emerald-300 font-bold",children:"'min', 'max'"})]}),e.jsxs("label",{className:"flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:s,onChange:n=>a(n.target.checked),className:"w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"}),e.jsx("span",{className:"text-xs font-mono text-emerald-300 font-bold",children:"'count'"})]})]}),e.jsxs("div",{className:"mt-4 p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Generated Named Aggregation Pipeline:"}),e.jsx("pre",{className:"mt-1 text-emerald-400",children:`df.groupby('Department', as_index=False).agg(
${[s?"    Total_Students=('StudentID', 'count')":null,i?"    Average_Math=('Math', 'mean')":null,c?"    Median_Math=('Math', 'median')":null,u?"    StdDev_Math=('Math', 'std')":null,o?`    Min_Math=('Math', 'min'),
    Max_Math=('Math', 'max')`:null].filter(Boolean).join(`,
`)}
).round(2)`})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{children:"📊"})," Resulting Summary DataFrame (Math Scores by Department)"]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-emerald-300 font-bold",children:"Department"}),s&&e.jsx("th",{className:"p-3 text-slate-400",children:"Total_Students"}),i&&e.jsx("th",{className:"p-3 text-cyan-300 font-bold",children:"Average_Math"}),c&&e.jsx("th",{className:"p-3 text-teal-300 font-bold",children:"Median_Math"}),u&&e.jsx("th",{className:"p-3 text-amber-300",children:"StdDev_Math"}),o&&e.jsx("th",{className:"p-3 text-rose-300",children:"Min_Math"}),o&&e.jsx("th",{className:"p-3 text-emerald-300 font-bold",children:"Max_Math"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:w.map(n=>{const p=h(n);return e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-white font-sans font-bold",children:n}),s&&e.jsx("td",{className:"p-3 text-slate-400",children:p.count}),i&&e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:p.mean}),c&&e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:p.median}),u&&e.jsx("td",{className:"p-3 text-amber-300",children:p.std}),o&&e.jsx("td",{className:"p-3 text-rose-300",children:p.min}),o&&e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:p.max})]},n)})})]})]}),e.jsx(C,{topic:"Named Aggregations vs MultiIndex Clutter",text:"In legacy Pandas, calling df.groupby().agg({'Math': ['mean', 'max']}) created clumsy MultiIndex columns like ('Math', 'mean') that broke downstream visualization tools. Always adopt modern Named Aggregation: df.groupby().agg(Avg_Math=('Math', 'mean'), Max_Math=('Math', 'max')). This produces clean single-level column headers ready for presentation or model ingestion!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:E.map(n=>e.jsxs("button",{onClick:()=>S(n.id),className:`p-4 rounded-xl text-left border transition-all ${x===n.id?"bg-emerald-950/60 border-emerald-500 text-white shadow-lg shadow-emerald-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1",children:n.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:n.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:m.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:m.summary})]})}),e.jsx(A,{fileModule:m.code,title:m.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{text:X,title:"Topic 15 Revision Notes: Aggregation Functions"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(D,{questions:q,title:"Topic 15 Knowledge Check: Aggregation Functions"})})]})})},Ae=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})),te=`"""\r
==============================================================================\r
Topic 16: Merging and Joining DataFrames in Pandas\r
Script 01: Relational Joins with pd.merge (inner, left, right, outer)\r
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
# Primary Student Info Table\r
students = pd.DataFrame({\r
    "StudentID": [101, 102, 103, 104, 105],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata"]\r
})\r
\r
# Exam Scores Table (Sachin is missing, Mahima 106 & Abhronila 107 are present)\r
scores = pd.DataFrame({\r
    "StudentID": [101, 102, 103, 104, 106, 107],\r
    "Math": [85, 92, 65, 88, 90, 84],\r
    "Science": [90, 95, 70, 85, 92, 88]\r
})\r
\r
section("1. PRIMARY TABLES")\r
print("Table 1: Students (5 rows)")\r
print(students)\r
print("\\nTable 2: Scores (6 rows)")\r
print(scores)\r
\r
# --------------------------------------------------------------------------\r
# 1. INNER JOIN (Intersection: only students present in BOTH tables)\r
# --------------------------------------------------------------------------\r
section("2. INNER JOIN (how='inner') - ONLY COMMON KEYS (101, 102, 103, 104)")\r
inner_df = pd.merge(students, scores, on="StudentID", how="inner")\r
print(inner_df)\r
\r
# --------------------------------------------------------------------------\r
# 2. LEFT JOIN (Preserves ALL students from left table, fills missing with NaN)\r
# --------------------------------------------------------------------------\r
section("3. LEFT JOIN (how='left') - ALL STUDENTS RETAINED (Sachin gets NaN)")\r
left_df = pd.merge(students, scores, on="StudentID", how="left")\r
print(left_df)\r
\r
# --------------------------------------------------------------------------\r
# 3. RIGHT JOIN (Preserves ALL scores, students without profile get NaN)\r
# --------------------------------------------------------------------------\r
section("4. RIGHT JOIN (how='right') - ALL EXAM PARTICIPANTS RETAINED")\r
right_df = pd.merge(students, scores, on="StudentID", how="right")\r
print(right_df)\r
\r
# --------------------------------------------------------------------------\r
# 4. FULL OUTER JOIN (Union: all records from both tables preserved)\r
# --------------------------------------------------------------------------\r
section("5. FULL OUTER JOIN (how='outer', indicator=True)")\r
outer_df = pd.merge(students, scores, on="StudentID", how="outer", indicator=True)\r
print(outer_df)\r
`,ne=`"""\r
==============================================================================\r
Topic 16: Merging and Joining DataFrames in Pandas\r
Script 02: Mismatched Key Names (left_on/right_on) & Suffix Handling\r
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
# Left table with key named 'user_code'\r
user_profiles = pd.DataFrame({\r
    "user_code": [101, 102, 103, 104],\r
    "name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
    "batch": ["ML-2026", "ML-2026", "ML-2026", "ML-2026"]\r
})\r
\r
# Right table with key named 'roll_number' and overlapping column 'batch'\r
midterm_results = pd.DataFrame({\r
    "roll_number": [101, 102, 103, 104],\r
    "math_score": [85, 92, 65, 88],\r
    "batch": ["Batch-A", "Batch-A", "Batch-B", "Batch-B"]\r
})\r
\r
section("1. SOURCE TABLES WITH MISMATCHED KEYS & OVERLAPPING COLUMNS")\r
print("User Profiles:")\r
print(user_profiles)\r
print("\\nMidterm Results:")\r
print(midterm_results)\r
\r
# --------------------------------------------------------------------------\r
# 1. Merging on Differently-Named Key Columns (left_on, right_on)\r
# --------------------------------------------------------------------------\r
section("2. MERGING WITH left_on='user_code' AND right_on='roll_number'")\r
merged_mismatched = pd.merge(\r
    user_profiles,\r
    midterm_results,\r
    left_on="user_code",\r
    right_on="roll_number",\r
    how="inner",\r
    suffixes=("_profile", "_exam")\r
)\r
\r
print(merged_mismatched)\r
\r
# Dropping duplicate key column post-merge\r
clean_merged = merged_mismatched.drop(columns=["roll_number"])\r
print("\\nCleaned post-merge table:")\r
print(clean_merged)\r
\r
# --------------------------------------------------------------------------\r
# 2. Merging on Index (left_index / right_index)\r
# --------------------------------------------------------------------------\r
section("3. MERGING ON INDEX (left_on='user_code', right_index=True)")\r
midterm_indexed = midterm_results.set_index("roll_number")\r
merged_by_index = pd.merge(\r
    user_profiles,\r
    midterm_indexed,\r
    left_on="user_code",\r
    right_index=True,\r
    suffixes=("_profile", "_exam")\r
)\r
print("Merged via right_index=True:")\r
print(merged_by_index)\r
`,ae=`"""\r
==============================================================================\r
Topic 16: Merging and Joining DataFrames in Pandas\r
Script 03: Vertical/Horizontal Stacking with pd.concat & Index-based df.join\r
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
# Monthly sales logs\r
batch_jan = pd.DataFrame({\r
    "StudentID": [101, 102],\r
    "Name": ["Debangshu", "Susmita"],\r
    "Score": [85, 92]\r
})\r
\r
batch_feb = pd.DataFrame({\r
    "StudentID": [103, 104],\r
    "Name": ["Swadeep", "Tuhina"],\r
    "Score": [65, 88]\r
})\r
\r
# --------------------------------------------------------------------------\r
# 1. Vertical Concatenation (axis=0, ignore_index=True)\r
# --------------------------------------------------------------------------\r
section("1. VERTICAL CONCATENATION (axis=0, STACKING ROWS)")\r
all_students = pd.concat([batch_jan, batch_feb], axis=0, ignore_index=True)\r
print("Combined Cohort (Rows Appended):")\r
print(all_students)\r
\r
# Hierarchical MultiIndex Concatenation (keys parameter)\r
cohort_keyed = pd.concat([batch_jan, batch_feb], keys=["January", "February"])\r
print("\\nVertical Concat with Month Keys:")\r
print(cohort_keyed)\r
\r
# --------------------------------------------------------------------------\r
# 2. Horizontal Concatenation (axis=1, STACKING COLUMNS)\r
# --------------------------------------------------------------------------\r
section("2. HORIZONTAL CONCATENATION (axis=1)")\r
extra_info = pd.DataFrame({\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati"],\r
    "Attendance": [95, 98, 80, 92]\r
})\r
\r
full_table = pd.concat([all_students, extra_info], axis=1)\r
print("Side-by-side Merged DataFrame (axis=1):")\r
print(full_table)\r
\r
# --------------------------------------------------------------------------\r
# 3. Index-Based Joining with df.join()\r
# --------------------------------------------------------------------------\r
section("3. df.join() (OPTIMIZED FOR INDEX-TO-INDEX JOINS)")\r
df_left = pd.DataFrame({"Math": [85, 92]}, index=[101, 102])\r
df_right = pd.DataFrame({"Science": [90, 95]}, index=[101, 102])\r
\r
joined = df_left.join(df_right)\r
print("df.join() result on matching index:")\r
print(joined)\r
`,re="==============================================================================\r\nTOPIC 16 NOTE: MERGING AND JOINING DATAFRAMES IN PANDAS\r\nInstructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r\nStudents: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r\n==============================================================================\r\n\r\n1. THE FOUR RELATIONAL JOIN TYPES (pd.merge):\r\n   --------------------------------------------------------------------------\r\n   - `how='inner'` (Default):\r\n     * Intersection: Keeps only rows where the merge key exists in BOTH DataFrames.\r\n   - `how='left'`:\r\n     * Retains ALL rows from left DataFrame; fills missing right table fields with NaN.\r\n   - `how='right'`:\r\n     * Retains ALL rows from right DataFrame; fills missing left table fields with NaN.\r\n   - `how='outer'`:\r\n     * Full outer union: Retains all records from both tables.\r\n   - `how='cross'`:\r\n     * Cartesian product (all combinations of rows).\r\n\r\n2. KEY SPECIFICATION & COLUMN CONFLICTS:\r\n   --------------------------------------------------------------------------\r\n   - Same column name on both: `on='StudentID'`\r\n   - Different column names: `left_on='user_id', right_on='student_code'`\r\n   - Joining on Index: `left_index=True`, `right_index=True`\r\n   - Overlapping non-key columns:\r\n     `suffixes=('_left', '_right')` disambiguates columns sharing the same name.\r\n   - Merge lineage tracing:\r\n     `indicator=True` creates a `_merge` categorical column ('both', 'left_only', 'right_only').\r\n\r\n3. CONCATENATION (pd.concat):\r\n   --------------------------------------------------------------------------\r\n   - Vertical Stacking (Appending rows):\r\n     `pd.concat([df_jan, df_feb], axis=0, ignore_index=True)`\r\n   - Horizontal Stacking (Binding columns):\r\n     `pd.concat([df_features, df_labels], axis=1)`\r\n   - `df.join()`: Convenience method designed specifically for index-based joins.\r\n\r\n4. MACHINE LEARNING DATA ENGINEERING BEST PRACTICES:\r\n   --------------------------------------------------------------------------\r\n   - Validating merge cardinality: Use `validate='1:1'`, `validate='1:m'`, or `validate='m:1'` inside `pd.merge()` to ensure unexpected duplicates do not quietly multiply rows!\r\n   - Always check `len(merged_df)` vs `len(original_df)` to catch row explosion or unintended dropped rows immediately.\r\n",L=[{id:1,question:"Which join type retains all rows from the primary (left) DataFrame and fills unmatched columns from the right DataFrame with NaN?",options:["how='left'","how='inner'","how='right'","how='outer'"],correctAnswer:"how='left'",explanation:"A LEFT JOIN (how='left') preserves every single record from the left DataFrame regardless of whether a matching key exists in the right DataFrame, filling unmatched right fields with NaN."},{id:2,question:"When merge key columns have different names in two DataFrames ('cust_id' in df1 and 'client_code' in df2), how do you specify the merge?",options:["pd.merge(df1, df2, left_on='cust_id', right_on='client_code')","pd.merge(df1, df2, keys=['cust_id', 'client_code'])","pd.merge(df1, df2, match={'cust_id': 'client_code'})","pd.merge(df1, df2, on=('cust_id', 'client_code'))"],correctAnswer:"pd.merge(df1, df2, left_on='cust_id', right_on='client_code')",explanation:"The left_on and right_on arguments allow merging DataFrames whose joining keys have distinct column names."},{id:3,question:"What does setting 'indicator=True' in pd.merge() produce?",options:["A '_merge' column indicating whether each row came from 'left_only', 'right_only', or 'both'","A progress bar showing merge execution percentage","A boolean warning flag if merge runtime exceeds 1 second","An automated data validation chart"],correctAnswer:"A '_merge' column indicating whether each row came from 'left_only', 'right_only', or 'both'",explanation:"Setting indicator=True generates an additional column named '_merge' containing categorical values ('left_only', 'right_only', 'both'), which is invaluable for auditing join integrity."},{id:4,question:"How do you vertically stack (concatenate rows) from three monthly DataFrames df1, df2, and df3 into one continuous table?",options:["pd.concat([df1, df2, df3], axis=0, ignore_index=True)","pd.stack([df1, df2, df3])","df1.append_all([df2, df3])","pd.merge([df1, df2, df3], how='vertical')"],correctAnswer:"pd.concat([df1, df2, df3], axis=0, ignore_index=True)",explanation:"pd.concat(..., axis=0, ignore_index=True) stacks DataFrames vertically one below the other and resets row indices to create a continuous 0..N index."},{id:5,question:"What parameter in pd.merge() prevents silent duplicate multiplication by enforcing relationship constraints like 1:1 or 1:m?",options:["validate='1:1' or validate='1:m'","enforce_cardinality=True","strict_keys=True","check_duplicates=True"],correctAnswer:"validate='1:1' or validate='1:m'",explanation:"The validate parameter (e.g. validate='1:1', 'one_to_one', 'one_to_many') checks merge keys for uniqueness, raising a MergeError if cardinality assumptions are violated."}],F=[{id:"part1",fileName:"01_pd_merge_join_types.py",title:"1. Relational Joins with pd.merge()",badge:"inner, left, right, outer",code:te,summary:"Execute SQL-style relational database joins (inner, left, right, full outer) and audit key matching with indicator=True."},{id:"part2",fileName:"02_left_right_keys_and_suffixes.py",title:"2. Mismatched Keys & Suffix Disambiguation",badge:"left_on, right_on, suffixes",code:ne,summary:"Merge tables with differing key column headers, join directly on Index objects, and disambiguate overlapping column names."},{id:"part3",fileName:"03_pd_concat_and_df_join.py",title:"3. Concatenation (pd.concat) & df.join",badge:"pd.concat & df.join",code:ae,summary:"Stack DataFrames vertically or horizontally using pd.concat(), create hierarchical keys, and leverage index-based df.join()."}],T=[{id:101,name:"Debangshu",locality:"Barrackpore"},{id:102,name:"Susmita",locality:"Shyamnagar"},{id:103,name:"Swadeep",locality:"Ichapur"},{id:104,name:"Tuhina",locality:"Naihati"},{id:105,name:"Sachin",locality:"Kolkata"}],k=[{id:101,math:85,sci:90},{id:102,math:92,sci:95},{id:103,math:65,sci:70},{id:104,math:88,sci:85},{id:106,math:90,sci:92},{id:107,math:84,sci:88}],se=()=>{const[r,d]=l.useState("join_studio"),[x,S]=l.useState("part1"),[i,y]=l.useState("inner"),c=F.find(t=>t.id===x)||F[0],u=(()=>{const t=new Map(T.map(s=>[s.id,s])),o=new Map(k.map(s=>[s.id,s]));return i==="inner"?T.filter(s=>o.has(s.id)).map(s=>({id:s.id,name:s.name,locality:s.locality,math:o.get(s.id).math,sci:o.get(s.id).sci,mergeTag:"both"})):i==="left"?T.map(s=>{const a=o.get(s.id);return{id:s.id,name:s.name,locality:s.locality,math:a?a.math:null,sci:a?a.sci:null,mergeTag:a?"both":"left_only"}}):i==="right"?k.map(s=>{const a=t.get(s.id);return{id:s.id,name:a?a.name:null,locality:a?a.locality:null,math:s.math,sci:s.sci,mergeTag:a?"both":"right_only"}}):Array.from(new Set([...T.map(s=>s.id),...k.map(s=>s.id)])).sort((s,a)=>s-a).map(s=>{const a=t.get(s),m=o.get(s);let w="both";return a&&!m&&(w="left_only"),!a&&m&&(w="right_only"),{id:s,name:a?a.name:null,locality:a?a.locality:null,math:m?m.math:null,sci:m?m.sci:null,mergeTag:w}})})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/60 border border-blue-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full",children:"Relational Data Integration"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 16"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Merging and Joining DataFrames in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Unite disparate data sources: master SQL relational joins with"," ",e.jsx("code",{className:"text-blue-300 bg-slate-800 px-1 py-0.5 rounded",children:"pd.merge()"}),", handle mismatched keys and suffixes, stack datasets with"," ",e.jsx("code",{className:"text-blue-300 bg-slate-800 px-1 py-0.5 rounded",children:"pd.concat()"}),", and audit data lineage with"," ",e.jsx("code",{className:"text-blue-300 bg-slate-800 px-1 py-0.5 rounded",children:"indicator=True"}),"."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-blue-500/20",children:"⋈"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>d("join_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="join_studio"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"🔀 Relational Join Studio"}),e.jsxs("button",{onClick:()=>d("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",F.length," Scripts)"]}),e.jsx("button",{onClick:()=>d("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>d("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",L.length,")"]})]}),r==="join_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-slate-800 mb-2",children:[e.jsxs("h4",{className:"text-xs font-bold text-blue-300 uppercase tracking-wider",children:["📋 Left DataFrame: ",e.jsx("span",{className:"font-mono text-white",children:"students"})]}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:"5 rows (IDs: 101 - 105)"})]}),e.jsx("div",{className:"text-xs font-mono space-y-1 text-slate-300",children:T.map(t=>e.jsxs("div",{className:"flex justify-between py-0.5 border-b border-slate-800/40",children:[e.jsx("span",{className:"text-blue-400 font-bold",children:t.id}),e.jsx("span",{children:t.name}),e.jsx("span",{className:"text-slate-500",children:t.locality})]},t.id))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-slate-800 mb-2",children:[e.jsxs("h4",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider",children:["📋 Right DataFrame: ",e.jsx("span",{className:"font-mono text-white",children:"scores"})]}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:"6 rows (IDs: 101-104, 106, 107)"})]}),e.jsx("div",{className:"text-xs font-mono space-y-1 text-slate-300",children:k.map(t=>e.jsxs("div",{className:"flex justify-between py-0.5 border-b border-slate-800/40",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:t.id}),e.jsxs("span",{children:["Math: ",t.math]}),e.jsxs("span",{children:["Sci: ",t.sci]})]},t.id))})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Select Relational Join Strategy (how='...')"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:[{id:"inner",title:"1. INNER JOIN",sub:"Intersection (Keys present in BOTH)",rowsText:"4 rows matching"},{id:"left",title:"2. LEFT JOIN",sub:"All students kept (Sachin gets NaN)",rowsText:"5 rows total"},{id:"right",title:"3. RIGHT JOIN",sub:"All scores kept (106/107 get NaN)",rowsText:"6 rows total"},{id:"outer",title:"4. FULL OUTER JOIN",sub:"Union of all records from both",rowsText:"7 rows total"}].map(t=>e.jsxs("button",{onClick:()=>y(t.id),className:`p-3.5 rounded-xl text-left border transition-all ${i===t.id?"bg-blue-950/60 border-blue-500 text-white shadow-lg shadow-blue-500/10":"bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-blue-300",children:t.title}),e.jsx("div",{className:"text-[11px] text-slate-300 mt-1",children:t.sub}),e.jsx("div",{className:"text-[11px] font-mono text-teal-400 mt-2",children:t.rowsText})]},t.id))}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-blue-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Python code:"}),e.jsx("div",{className:"mt-1 font-bold",children:`pd.merge(students, scores, on='StudentID', how='${i}', indicator=True)`})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Merged Output DataFrame (",u.length," Rows)"]}),e.jsxs("span",{className:"text-xs font-mono text-blue-400 bg-blue-950/60 px-2.5 py-1 rounded border border-blue-800",children:["how='",i,"'"]})]}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"Index"}),e.jsx("th",{className:"p-3 text-blue-300 font-bold",children:"StudentID (Key)"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Name (Left)"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Locality (Left)"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Math (Right)"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Science (Right)"}),e.jsx("th",{className:"p-3 text-purple-300 font-bold bg-purple-950/20",children:"_merge Tag"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:u.map((t,o)=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-500",children:o}),e.jsx("td",{className:"p-3 text-white font-bold",children:t.id}),e.jsx("td",{className:"p-3 font-sans",children:t.name?e.jsx("span",{className:"text-slate-100",children:t.name}):e.jsx("span",{className:"px-1.5 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"})}),e.jsx("td",{className:"p-3 font-sans",children:t.locality?e.jsx("span",{className:"text-slate-300",children:t.locality}):e.jsx("span",{className:"px-1.5 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"})}),e.jsx("td",{className:"p-3",children:t.math!==null?e.jsx("span",{className:"text-teal-300",children:t.math}):e.jsx("span",{className:"px-1.5 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"})}),e.jsx("td",{className:"p-3",children:t.sci!==null?e.jsx("span",{className:"text-teal-300",children:t.sci}):e.jsx("span",{className:"px-1.5 py-0.5 rounded text-xs bg-rose-950/80 text-rose-400 border border-rose-800",children:"NaN"})}),e.jsx("td",{className:"p-3 bg-purple-950/10",children:e.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-semibold ${t.mergeTag==="both"?"bg-emerald-600/30 text-emerald-300 border border-emerald-500/40":t.mergeTag==="left_only"?"bg-blue-600/30 text-blue-300 border border-blue-500/40":"bg-amber-600/30 text-amber-300 border border-amber-500/40"}`,children:t.mergeTag})})]},t.id))})]})]}),e.jsx(C,{topic:"Silent Row Multiplication & Join Validation",text:"In production machine learning pipelines, joining on duplicate keys causes 'Cartesian row explosion' where 10,000 rows silently explode into 2,000,000 duplicate rows! Always pass validate='1:1' or validate='1:m' inside pd.merge() to guarantee key uniqueness, and use indicator=True during ETL debugging to audit unmatched foreign keys."})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:F.map(t=>e.jsxs("button",{onClick:()=>S(t.id),className:`p-4 rounded-xl text-left border transition-all ${x===t.id?"bg-blue-950/60 border-blue-500 text-white shadow-lg shadow-blue-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-blue-400 uppercase tracking-wider mb-1",children:t.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:t.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:c.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:c.summary})]})}),e.jsx(A,{fileModule:c.code,title:c.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{text:re,title:"Topic 16 Revision Notes: Merging & Joining DataFrames"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(D,{questions:L,title:"Topic 16 Knowledge Check: Merging & Joining DataFrames"})})]})})},Ce=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),ie=`"""\r
==============================================================================\r
Topic 17: Applying Functions with apply() in Pandas\r
Script 01: Series.apply() and Series.map()\r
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
    "Department": ["CSE", "CSE", "IT", "ECE", "IT", "CSE", "ECE"],\r
    "Math": [85, 92, 65, 88, 78, 90, 84]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. INITIAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Series.map(): Element-Wise Dictionary Substitution or Transformation\r
# --------------------------------------------------------------------------\r
section("2. Series.map(dict) - FAST CATEGORICAL MAPPING")\r
dept_lookup = {\r
    "CSE": "Computer Science & Engineering",\r
    "IT": "Information Technology",\r
    "ECE": "Electronics & Communication"\r
}\r
\r
df["Dept_Full"] = df["Department"].map(dept_lookup)\r
print(df[["Name", "Department", "Dept_Full"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. Series.apply(): Custom Python Callables on Single Column\r
# --------------------------------------------------------------------------\r
section("3. Series.apply(function) - ARBITRARY BUSINESS LOGIC")\r
\r
def grade_classifier(score):\r
    if score >= 90:\r
        return "Distinction (O)"\r
    elif score >= 80:\r
        return "First Class (E)"\r
    elif score >= 70:\r
        return "Second Class (A)"\r
    else:\r
        return "Pass (B)"\r
\r
df["Grade_Category"] = df["Math"].apply(grade_classifier)\r
print(df[["Name", "Math", "Grade_Category"]])\r
\r
# Passing extra keyword arguments to .apply()\r
def adjust_curved_score(score, bonus=5, max_cap=100):\r
    return min(score + bonus, max_cap)\r
\r
df["Curved_Math"] = df["Math"].apply(adjust_curved_score, bonus=4, max_cap=100)\r
print("\\nScores after applying curved bonus with args:")\r
print(df[["Name", "Math", "Curved_Math"]])\r
`,oe=`"""\r
==============================================================================\r
Topic 17: Applying Functions with apply() in Pandas\r
Script 02: DataFrame.apply() Across Rows (axis=1) and Columns (axis=0)\r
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
    "Science": [90, 95, 70, 85, 80, 92, 88],\r
    "English": [82, 89, 74, 91, 76, 88, 85]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Row-Wise Computation with DataFrame.apply(axis=1)\r
# --------------------------------------------------------------------------\r
section("2. ROW-WISE COMPUTATION (axis=1 / axis='columns')")\r
\r
# Complex logic involving multiple columns per row\r
def evaluate_student_profile(row):\r
    total = row["Math"] + row["Science"] + row["English"]\r
    pct = total / 3.0\r
    status = "Honors" if (pct >= 85 and row["Math"] >= 80) else "Standard"\r
    return f"{status} ({pct:.1f}%)"\r
\r
df["Profile_Summary"] = df.apply(evaluate_student_profile, axis=1)\r
print(df[["Name", "Math", "Science", "English", "Profile_Summary"]])\r
\r
# --------------------------------------------------------------------------\r
# 2. Column-Wise Computation with DataFrame.apply(axis=0)\r
# --------------------------------------------------------------------------\r
section("3. COLUMN-WISE COMPUTATION (axis=0 / axis='index')")\r
# Calculate Range (Max - Min) across each subject column\r
subject_cols = df[["Math", "Science", "English"]]\r
column_ranges = subject_cols.apply(lambda col: col.max() - col.min(), axis=0)\r
print("Score Spread (Max - Min) per subject column:")\r
print(column_ranges)\r
\r
# --------------------------------------------------------------------------\r
# 3. Element-Wise DataFrame Transformation (DataFrame.map() in Pandas 2.1+)\r
# --------------------------------------------------------------------------\r
section("4. ELEMENT-WISE FORMATTING WITH DataFrame.map() (OR legacy applymap)")\r
formatted_scores = subject_cols.map(lambda val: f"{val}/100")\r
print("Scores with element-wise string suffix:")\r
print(formatted_scores.head(4))\r
`,le=`"""\r
==============================================================================\r
Topic 17: Applying Functions with apply() in Pandas\r
Script 03: The Golden Rule: Vectorization vs np.where vs apply(axis=1)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
import time\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
# Benchmark synthetic dataset of 200,000 student test scores\r
N = 200_000\r
np.random.seed(42)\r
benchmark_df = pd.DataFrame({\r
    "Math": np.random.randint(40, 100, size=N),\r
    "Science": np.random.randint(40, 100, size=N)\r
})\r
\r
section(f"1. BENCHMARKING PERFORMANCE ON {N:,} ROWS")\r
\r
# --------------------------------------------------------------------------\r
# Approach 1: Slow Python row loop via DataFrame.apply(axis=1)\r
# --------------------------------------------------------------------------\r
t0 = time.time()\r
res_apply = benchmark_df.apply(lambda r: "Pass" if (r["Math"] >= 75 and r["Science"] >= 75) else "Fail", axis=1)\r
t_apply = time.time() - t0\r
print(f"[Approach 1] df.apply(axis=1)          : {t_apply:.4f} seconds (SLOW - Python Row Loop)")\r
\r
# --------------------------------------------------------------------------\r
# Approach 2: np.vectorize() (Slightly faster, but still Python level)\r
# --------------------------------------------------------------------------\r
def pass_fail(m, s):\r
    return "Pass" if (m >= 75 and s >= 75) else "Fail"\r
\r
vec_func = np.vectorize(pass_fail)\r
t0 = time.time()\r
res_vec = vec_func(benchmark_df["Math"], benchmark_df["Science"])\r
t_vec = time.time() - t0\r
print(f"[Approach 2] np.vectorize(...)         : {t_vec:.4f} seconds (MODERATE)")\r
\r
# --------------------------------------------------------------------------\r
# Approach 3: Pure Vectorized NumPy (np.where) - THE ML GOLD STANDARD\r
# --------------------------------------------------------------------------\r
t0 = time.time()\r
res_pure = np.where((benchmark_df["Math"] >= 75) & (benchmark_df["Science"] >= 75), "Pass", "Fail")\r
t_pure = time.time() - t0\r
print(f"[Approach 3] Pure Vectorized np.where  : {t_pure:.4f} seconds (LIGHTNING FAST - C Level)")\r
\r
speedup = t_apply / max(t_pure, 0.0001)\r
print(f"\\n=> Pure vectorization is ~{speedup:.1f}x FASTER than df.apply(axis=1)!")\r
`,de=`==============================================================================\r
TOPIC 17 NOTE: APPLYING FUNCTIONS WITH apply() IN PANDAS\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. THE THREE APPLICATION SCOPES:\r
   --------------------------------------------------------------------------\r
   a) Series.apply(callable, args=(), **kwargs):\r
      - Operates on each scalar value within a single Series.\r
      - Ideal for text parsing, regular expressions, complex scalar math.\r
      - Example: \`df['Email'].apply(lambda x: x.split('@')[1])\`\r
\r
   b) Series.map(dict_or_callable):\r
      - Replaces values via dictionary lookup or applies a 1-to-1 function.\r
      - Fast and concise for categorical encoding.\r
      - Example: \`df['Status'].map({'Y': 1, 'N': 0})\`\r
\r
   c) DataFrame.apply(callable, axis=0 or 1):\r
      - \`axis=0\` (Default, Column-wise): Passes each entire column as a Series.\r
      - \`axis=1\` (Row-wise): Passes each row as a Series (access \`row['ColA']\`, \`row['ColB']\`).\r
\r
   d) DataFrame.map() (formerly applymap in legacy Pandas):\r
      - Element-wise transformation on every cell across the entire DataFrame.\r
      - Example: \`df.map(lambda x: f"{x:.2f}")\`\r
\r
2. THE PERFORMANCE HIERARCHY (CRITICAL FOR MACHINE LEARNING):\r
   --------------------------------------------------------------------------\r
   Why is \`df.apply(axis=1)\` considered a last resort?\r
   - Level 1 (Fastest, C/SIMD Vectorization):\r
     \`df['Total'] = df['A'] + df['B']\` or \`np.where(df['A'] > 50, 'Yes', 'No')\`\r
     -> 100x to 500x faster than loops!\r
   - Level 2 (Moderate, Cythonized / Numba):\r
     \`np.vectorize(custom_py_func)\`\r
   - Level 3 (Slowest, Pure Python Loop):\r
     \`df.apply(lambda r: ..., axis=1)\`\r
     -> Constructs a Python Series object for EVERY single row, creating immense memory and GC overhead.\r
\r
3. GOLDEN RULES:\r
   --------------------------------------------------------------------------\r
   - Rule 1: Always check if built-in vectorized arithmetic, \`df.str\`, or \`np.where\` can solve your problem before using \`apply()\`.\r
   - Rule 2: Use \`apply(axis=1)\` ONLY when business logic requires complex Python conditionals, try/except blocks, or third-party non-vectorized library calls (e.g. Geocoding API, NLTK, spaCy).\r
`,z=[{id:1,question:"When using df.apply(my_function, axis=1), what object does my_function receive as its input argument for each iteration?",options:["A Pandas Series representing the current row","A single integer representing the row index","A Python list of strings","The entire DataFrame"],correctAnswer:"A Pandas Series representing the current row",explanation:"With axis=1 (or axis='columns'), Pandas passes each row as a pd.Series to the callable, allowing fields to be accessed like row['Math'] and row['Science']."},{id:2,question:"Why should you avoid df.apply(..., axis=1) when computing simple arithmetic like df['Total'] = df['A'] + df['B']?",options:["df.apply(axis=1) constructs a Python Series object per row in a slow Python loop, making it 50x-500x slower than vectorized C addition","df.apply(axis=1) is deprecated and will be removed in Python 3.12","df.apply(axis=1) permanently rounds all decimal numbers to zero","df.apply(axis=1) cannot handle more than 10 rows"],correctAnswer:"df.apply(axis=1) constructs a Python Series object per row in a slow Python loop, making it 50x-500x slower than vectorized C addition",explanation:"Vectorized arithmetic executes contiguous C/SIMD CPU operations, whereas df.apply(axis=1) incurs the heavy overhead of creating Python Series objects and executing interpreted bytecode for every row."},{id:3,question:"Which method is best suited for 1-to-1 dictionary lookups to encode categorical columns (e.g. mapping {'M': 'Male', 'F': 'Female'})?",options:["Series.map()","DataFrame.pivot()","Series.groupby()","DataFrame.merge_dict()"],correctAnswer:"Series.map()",explanation:"Series.map(dict) is specifically optimized for element-wise dictionary substitutions and categorical value re-mapping."},{id:4,question:"In Pandas 2.1+, which method replaces the legacy DataFrame.applymap() for element-wise cell transformations?",options:["DataFrame.map()","DataFrame.cell_apply()","DataFrame.each()","DataFrame.broadcast()"],correctAnswer:"DataFrame.map()",explanation:"Starting in Pandas 2.1.0, DataFrame.map() was introduced to provide a uniform API consistent with Series.map(), deprecating the legacy applymap() name."},{id:5,question:"How can you pass extra constant arguments (e.g. bonus=5) to a custom function inside Series.apply()?",options:["df['Score'].apply(my_func, bonus=5)","df['Score'].apply(my_func(bonus=5))","df['Score'].apply(my_func, with_args={'bonus': 5})","df['Score'].apply_with_params(my_func, 5)"],correctAnswer:"df['Score'].apply(my_func, bonus=5)",explanation:"Series.apply accepts arbitrary positional (*args) and keyword (**kwargs) parameters and forwards them directly to the user-supplied callable."}],P=[{id:"part1",fileName:"01_series_apply_and_map.py",title:"1. Series.apply() & Series.map()",badge:"apply() & map()",code:ie,summary:"Apply custom scalar business logic, pass keyword arguments to functions, and perform rapid dictionary category mapping."},{id:"part2",fileName:"02_dataframe_apply_row_vs_col_axis.py",title:"2. DataFrame.apply() Across Rows & Columns",badge:"axis=0 vs axis=1",code:oe,summary:"Execute multi-column row-wise logic with axis=1, compute column summaries with axis=0, and explore modern DataFrame.map()."},{id:"part3",fileName:"03_apply_vs_vectorization_benchmarks.py",title:"3. Vectorization vs np.where vs apply(axis=1)",badge:"Performance Benchmarks",code:le,summary:"Measure why pure NumPy vectorization and np.where run up to 300x faster than interpreted Python row-loops in ML pipelines."}],ce=[{id:101,name:"Debangshu",dept:"CSE",math:85,sci:90,eng:82},{id:102,name:"Susmita",dept:"CSE",math:92,sci:95,eng:89},{id:103,name:"Swadeep",dept:"IT",math:65,sci:70,eng:74},{id:104,name:"Tuhina",dept:"ECE",math:88,sci:85,eng:91},{id:105,name:"Sachin",dept:"IT",math:78,sci:80,eng:76},{id:106,name:"Mahima",dept:"CSE",math:90,sci:92,eng:88},{id:107,name:"Abhronila",dept:"ECE",math:84,sci:88,eng:85}],me={CSE:"Computer Science & Engineering",IT:"Information Technology",ECE:"Electronics & Communication"},ue=()=>{const[r,d]=l.useState("apply_studio"),[x,S]=l.useState("part1"),[i,y]=l.useState("grade_classifier"),c=P.find(t=>t.id===x)||P[0],u=ce.map(t=>{const o=((t.math+t.sci+t.eng)/3).toFixed(1);let g="";return i==="grade_classifier"?t.math>=90?g="Distinction (O)":t.math>=80?g="First Class (E)":t.math>=70?g="Second Class (A)":g="Pass (B)":i==="dept_mapping"?g=me[t.dept]||t.dept:i==="honors_eligibility"?g=Number(o)>=85&&t.math>=80?"Honors (Eligible)":"Standard":i==="curved_bonus"&&(g=`${Math.min(t.math+5,100)} / 100`),{...t,avg:o,customResult:g}});return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-rose-900/40 via-pink-900/30 to-slate-900/60 border border-rose-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-full",children:"Functional Transformations"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 17"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Applying Functions with apply() in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Bridge Python functions and Pandas structures. Discover how to apply custom logic across Series, calculate row-wise properties with"," ",e.jsx("code",{className:"text-rose-300 bg-slate-800 px-1 py-0.5 rounded",children:"df.apply(axis=1)"}),", and master the performance hierarchy between loops and pure vectorization."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-rose-500/20",children:"λ(x)"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>d("apply_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="apply_studio"?"bg-rose-600 text-white shadow-lg shadow-rose-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"⚡ Functional Transformation Studio"}),e.jsxs("button",{onClick:()=>d("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-rose-600 text-white shadow-lg shadow-rose-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",P.length," Scripts)"]}),e.jsx("button",{onClick:()=>d("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-rose-600 text-white shadow-lg shadow-rose-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>d("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-rose-600 text-white shadow-lg shadow-rose-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",z.length,")"]})]}),r==="apply_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Select Applied Function / Transformation Paradigm"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:[{id:"grade_classifier",title:"1. Series.apply(classify_grade)",desc:"Custom Python if-elif function on Math score",code:"df['Math'].apply(grade_classifier)"},{id:"dept_mapping",title:"2. Series.map(dict_lookup)",desc:"Fast dictionary substitution for abbreviations",code:"df['Department'].map(dept_lookup)"},{id:"honors_eligibility",title:"3. df.apply(axis=1)",desc:"Multi-column cross-row boolean evaluation",code:"df.apply(lambda r: check_honors(r), axis=1)"},{id:"curved_bonus",title:"4. apply(func, bonus=5)",desc:"Passing positional and keyword arguments",code:"df['Math'].apply(add_curved_bonus, bonus=5)"}].map(t=>e.jsxs("button",{onClick:()=>y(t.id),className:`p-3.5 rounded-xl text-left border transition-all ${i===t.id?"bg-rose-950/60 border-rose-500 text-white shadow-lg shadow-rose-500/10":"bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-rose-300",children:t.title}),e.jsx("div",{className:"text-[11px] text-slate-300 mt-1",children:t.desc}),e.jsx("code",{className:"text-[11px] font-mono text-teal-400 mt-2 block truncate",children:t.code})]},t.id))}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-rose-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Python Expression:"}),e.jsxs("div",{className:"mt-1 font-bold",children:[i==="grade_classifier"&&"df['Grade_Category'] = df['Math'].apply(lambda score: 'Distinction' if score >= 90 else ('First Class' if score >= 80 else 'Pass'))",i==="dept_mapping"&&"df['Dept_Full'] = df['Department'].map({'CSE': 'Computer Science & Engineering', 'IT': 'Information Technology', 'ECE': 'Electronics & Communication'})",i==="honors_eligibility"&&"df['Honors_Status'] = df.apply(lambda r: 'Honors (Eligible)' if ((r['Math']+r['Science']+r['English'])/3 >= 85 and r['Math'] >= 80) else 'Standard', axis=1)",i==="curved_bonus"&&"df['Curved_Math'] = df['Math'].apply(lambda s, bonus=5: min(s + bonus, 100))"]})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-amber-950/40 to-slate-900 border border-amber-500/30 rounded-xl p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xl",children:"🚀"}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-amber-300",children:"Performance Speed Hierarchy in Pandas"}),e.jsxs("p",{className:"text-xs text-slate-300 mt-0.5",children:["1. ",e.jsx("strong",{className:"text-emerald-400",children:"Pure Vectorization / np.where (Fastest: ~0.002s)"})," > 2."," ",e.jsx("strong",{className:"text-cyan-400",children:"Series.apply / map (~0.05s)"})," > 3."," ",e.jsx("strong",{className:"text-rose-400",children:"DataFrame.apply(axis=1) (Slowest: ~0.85s, 400x slower)"})]})]})]})}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto",children:[e.jsx("div",{className:"flex items-center justify-between mb-4",children:e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Transformed Output DataFrame"]})}),e.jsxs("table",{className:"w-full text-left border-collapse text-xs sm:text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/80 font-mono",children:[e.jsx("th",{className:"p-3 text-slate-400",children:"StudentID"}),e.jsx("th",{className:"p-3 text-teal-300",children:"Name"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Dept"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Math"}),e.jsx("th",{className:"p-3 text-slate-300",children:"Science"}),e.jsx("th",{className:"p-3 text-slate-300",children:"English"}),e.jsx("th",{className:"p-3 text-slate-400",children:"Average"}),e.jsx("th",{className:"p-3 text-rose-300 font-bold bg-rose-950/20",children:"Applied Result (New Feature)"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 font-mono",children:u.map(t=>e.jsxs("tr",{className:"hover:bg-slate-800/50 transition-colors",children:[e.jsx("td",{className:"p-3 text-slate-400",children:t.id}),e.jsx("td",{className:"p-3 text-white font-sans font-semibold",children:t.name}),e.jsx("td",{className:"p-3 text-cyan-300 font-sans",children:t.dept}),e.jsx("td",{className:"p-3 text-slate-300",children:t.math}),e.jsx("td",{className:"p-3 text-slate-300",children:t.sci}),e.jsx("td",{className:"p-3 text-slate-300",children:t.eng}),e.jsxs("td",{className:"p-3 text-slate-400",children:[t.avg,"%"]}),e.jsx("td",{className:"p-3 font-bold bg-rose-950/10",children:e.jsx("span",{className:"px-2 py-0.5 rounded text-xs bg-rose-600/20 text-rose-300 border border-rose-500/30",children:t.customResult})})]},t.id))})]})]}),e.jsx(C,{topic:"The apply(axis=1) Trap in Machine Learning",text:"When building preprocessing pipelines for big datasets, df.apply(..., axis=1) is notorious for destroying throughput because it iterates through each row sequentially in Python. Always test if your logic can be written with vectorized NumPy methods like np.where() or np.select(). Reserve apply() strictly for complex string parsing, regex, or calls to external NLP/vision APIs!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:P.map(t=>e.jsxs("button",{onClick:()=>S(t.id),className:`p-4 rounded-xl text-left border transition-all ${x===t.id?"bg-rose-950/60 border-rose-500 text-white shadow-lg shadow-rose-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-rose-400 uppercase tracking-wider mb-1",children:t.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:t.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:c.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:c.summary})]})}),e.jsx(A,{fileModule:c.code,title:c.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{text:de,title:"Topic 17 Revision Notes: Applying Functions with apply()"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(D,{questions:z,title:"Topic 17 Knowledge Check: Applying Functions with apply()"})})]})})},Ie=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})),pe=`"""\r
==============================================================================\r
Topic 18: Value Counts and Unique Values in Pandas\r
Script 01: Value Counts, Relative Frequencies & Imbalance Auditing\r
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
# Student demographic and evaluation records\r
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Aniket", "Priyanka"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Barrackpore", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore", np.nan, "Shyamnagar"],\r
    "Department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "CSE", "CSE", "Science"],\r
    "Grade": ["A", "A+", "B", "A", "B", "A+", "A", "A", "A", "A+"]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. INITIAL DATASET")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Raw Frequency Counts with Series.value_counts()\r
# --------------------------------------------------------------------------\r
section("2. RAW FREQUENCY TALLIES (Series.value_counts())")\r
dept_counts = df["Department"].value_counts()\r
print("Students per Department:")\r
print(dept_counts)\r
\r
# --------------------------------------------------------------------------\r
# 2. Normalized Proportions & Percentages (normalize=True)\r
# --------------------------------------------------------------------------\r
section("3. RELATIVE FREQUENCIES & PERCENTAGES (normalize=True)")\r
grade_proportions = df["Grade"].value_counts(normalize=True) * 100\r
print("Grade Distribution Percentage (%):")\r
print(grade_proportions.round(1))\r
\r
# --------------------------------------------------------------------------\r
# 3. Auditing Missing Values in Distribution (dropna=False)\r
# --------------------------------------------------------------------------\r
section("4. AUDITING MISSING DATA (dropna=False)")\r
# By default, value_counts ignores NaNs. Setting dropna=False reveals missing counts!\r
loc_counts_with_na = df["Locality"].value_counts(dropna=False)\r
print("Locality Counts (Including NaN entries):")\r
print(loc_counts_with_na)\r
`,he=`"""\r
==============================================================================\r
Topic 18: Value Counts and Unique Values in Pandas\r
Script 02: unique() Arrays, nunique() Cardinality & Feature Profiling\r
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
    "StudentID": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila", "Debangshu", "Aniket", "Priyanka"],\r
    "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Barrackpore", "Kolkata", "Barrackpore", "Titagarh", "Barrackpore", np.nan, "Shyamnagar"],\r
    "Department": ["CSE", "CSE", "Commerce", "Science", "Commerce", "CSE", "Science", "CSE", "CSE", "Science"],\r
    "Status": ["Enrolled", "Enrolled", "Enrolled", "Enrolled", "Enrolled", "Enrolled", "Enrolled", "Enrolled", "Enrolled", "Enrolled"]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. ORIGINAL DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Series.unique(): Extracting Distinct Value Array\r
# --------------------------------------------------------------------------\r
section("2. Series.unique() - DISTINCT VALUES ARRAY")\r
unique_localities = df["Locality"].unique()\r
print("Unique Localities Array (including np.nan):")\r
print(unique_localities)\r
print("Type of returned object:", type(unique_localities))\r
\r
# --------------------------------------------------------------------------\r
# 2. Series.nunique(): Counting Distinct Elements\r
# --------------------------------------------------------------------------\r
section("3. Series.nunique() - DISTINCT COUNT (EXCLUDES NaN BY DEFAULT)")\r
n_loc_valid = df["Locality"].nunique(dropna=True)\r
n_loc_all = df["Locality"].nunique(dropna=False)\r
print(f"Unique Localities (dropna=True)  : {n_loc_valid}")\r
print(f"Unique Localities (dropna=False) : {n_loc_all}")\r
\r
# --------------------------------------------------------------------------\r
# 3. DataFrame.nunique(): High-Cardinality & Zero-Variance Feature Audit\r
# --------------------------------------------------------------------------\r
section("4. DataFrame.nunique() - PROFILING ML CARDINALITY ACROSS ALL COLUMNS")\r
cardinality = df.nunique()\r
print("Cardinality per Column:")\r
print(cardinality)\r
\r
# Machine Learning check: Detecting zero-variance (constant) columns to drop\r
constant_cols = [col for col in df.columns if df[col].nunique() <= 1]\r
print(f"\\n=> Zero-variance / Constant columns to drop: {constant_cols}")\r
`,xe=`"""\r
==============================================================================\r
Topic 18: Value Counts and Unique Values in Pandas\r
Script 03: Binning Continuous Variables with value_counts(bins=k) & pd.cut()\r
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
# Student scores on an ML entrance test (0 - 100)\r
scores_data = {\r
    "StudentID": list(range(101, 113)),\r
    "Score": [45, 52, 58, 62, 68, 71, 74, 82, 85, 89, 94, 98]\r
}\r
\r
df = pd.DataFrame(scores_data)\r
section("1. CONTINUOUS NUMERICAL DATA")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Automatic Equal-Width Binning with Series.value_counts(bins=k)\r
# --------------------------------------------------------------------------\r
section("2. AUTOMATIC HISTOGRAM BINNING WITH value_counts(bins=4)")\r
binned_counts = df["Score"].value_counts(bins=4, sort=False)\r
print("Score Distribution Across 4 Equal-Width Interval Bins:")\r
print(binned_counts)\r
\r
# --------------------------------------------------------------------------\r
# 2. Custom Binning with pd.cut() for Domain-Specific Categorization\r
# --------------------------------------------------------------------------\r
section("3. CUSTOM INTERVAL BINNING WITH pd.cut()")\r
bin_edges = [0, 50, 70, 85, 100]\r
bin_labels = ["Needs Improvement", "Average", "Proficient", "Mastery"]\r
\r
df["Performance_Tier"] = pd.cut(df["Score"], bins=bin_edges, labels=bin_labels, right=True)\r
\r
print("Categorized Student Dataset:")\r
print(df[["StudentID", "Score", "Performance_Tier"]])\r
\r
print("\\nFrequency Distribution of Performance Tiers:")\r
print(df["Performance_Tier"].value_counts())\r
`,ge=`==============================================================================\r
TOPIC 18 NOTE: VALUE COUNTS AND UNIQUE VALUES IN PANDAS\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
\r
1. Series.value_counts() ESSENTIAL PARAMETERS:\r
   --------------------------------------------------------------------------\r
   - \`normalize=True\`: Computes relative proportions / percentages (sums to 1.0).\r
   - \`dropna=False\`: Includes NaN counts in frequency tally (critical for missing data audits).\r
   - \`sort=True, ascending=False\`: Sorts from most frequent to least frequent.\r
   - \`bins=N\`: Discretizes continuous numeric data into N equal-width interval bins.\r
\r
2. unique() VS nunique():\r
   --------------------------------------------------------------------------\r
   - \`Series.unique()\`: Returns a NumPy array of unique values in order of appearance (includes NaN).\r
   - \`Series.nunique()\`: Returns the scalar integer count of distinct values (excludes NaN by default, set \`dropna=False\` to count NaN).\r
   - \`DataFrame.nunique()\`: Returns a Series showing distinct count per column across the whole table.\r
\r
3. MACHINE LEARNING DATA AUDITING BEST PRACTICES:\r
   --------------------------------------------------------------------------\r
   a) Target Class Imbalance Detection:\r
      - Calling \`y.value_counts(normalize=True)\` tells you if your classification problem is balanced (50/50) or severely imbalanced (98/2), dictating whether SMOTE, class weights, or PR-AUC metrics are necessary.\r
\r
   b) Zero-Variance / Constant Feature Removal:\r
      - Features with \`df[col].nunique() == 1\` provide zero predictive signal and should be dropped immediately.\r
\r
   c) High-Cardinality Feature Identification:\r
      - If a categorical column has thousands of unique strings (e.g. \`df['UserZipCode'].nunique() > 5000\`), one-hot encoding will explode feature dimensions; target encoding or embeddings should be used instead.\r
`,B=[{id:1,question:"How do you calculate the percentage distribution (relative frequencies) of categories in a Series named 'Grade'?",options:["df['Grade'].value_counts(normalize=True) * 100","df['Grade'].percentages()","df['Grade'].frequency_ratio()","df['Grade'].count_percent()"],correctAnswer:"df['Grade'].value_counts(normalize=True) * 100",explanation:"Setting normalize=True in value_counts() scales raw frequencies into proportions between 0.0 and 1.0; multiplying by 100 converts them to percentages."},{id:2,question:"What is the key difference between Series.unique() and Series.nunique()?",options:["unique() returns an array of distinct values, while nunique() returns the integer count of distinct values","unique() only works on numbers, while nunique() works on strings","nunique() modifies the DataFrame in place","unique() deletes duplicates from the DataFrame permanently"],correctAnswer:"unique() returns an array of distinct values, while nunique() returns the integer count of distinct values",explanation:"Series.unique() outputs an array containing all unique elements, whereas Series.nunique() computes the scalar integer count of those unique elements."},{id:3,question:"Why should you pass dropna=False to df['Locality'].value_counts(dropna=False) during exploratory data analysis?",options:["To see the count of missing (NaN) values alongside valid categories","To prevent Pandas from crashing on empty strings","To force NaN values to be replaced with zero","To sort the output in alphabetical order"],correctAnswer:"To see the count of missing (NaN) values alongside valid categories",explanation:"By default, value_counts() excludes missing NaN values. Setting dropna=False explicitly includes the NaN count in the frequency table."},{id:4,question:"In machine learning preprocessing, why is df.nunique() used to find columns with nunique() == 1?",options:["To detect and drop zero-variance / constant features that provide no predictive power to models","To find primary key columns","To calculate accuracy scores","To convert continuous variables to floats"],correctAnswer:"To detect and drop zero-variance / constant features that provide no predictive power to models",explanation:"A column with nunique() == 1 has the exact same value for all rows, offering zero variance and zero statistical signal, so it can safely be pruned."},{id:5,question:"What does df['Age'].value_counts(bins=4) do on a numeric column?",options:["Divides the range of Age into 4 equal-width intervals and counts the observations in each interval","Randomly samples 4 rows from the DataFrame","Deletes all values that are not multiples of 4","Groups ages into 4 separate DataFrames"],correctAnswer:"Divides the range of Age into 4 equal-width intervals and counts the observations in each interval",explanation:"Passing bins=N to value_counts() creates N continuous equal-width interval bins and tallies the count of data points falling into each bin."}],R=[{id:"part1",fileName:"01_value_counts_frequencies_and_normalized.py",title:"1. value_counts(), Normalization & NaNs",badge:"value_counts()",code:pe,summary:"Audit categorical frequency distributions, calculate percentage shares with normalize=True, and inspect missing data with dropna=False."},{id:"part2",fileName:"02_unique_nunique_cardinality.py",title:"2. unique(), nunique() & Zero-Variance Pruning",badge:"unique() & nunique()",code:he,summary:"Extract distinct value arrays, profile feature cardinalities across DataFrames, and detect uninformative zero-variance constant features."},{id:"part3",fileName:"03_binning_continuous_variables.py",title:"3. Discretization with value_counts(bins) & pd.cut",badge:"Numeric Binning",code:xe,summary:"Discretize continuous numerical features into equal-width interval histograms or custom domain-specific performance tiers."}],G=[{id:101,name:"Debangshu",locality:"Barrackpore",dept:"CSE",grade:"A",score:85},{id:102,name:"Susmita",locality:"Shyamnagar",dept:"CSE",grade:"A+",score:92},{id:103,name:"Swadeep",locality:"Ichapur",dept:"Commerce",grade:"B",score:65},{id:104,name:"Tuhina",locality:"Barrackpore",dept:"Science",grade:"A",score:88},{id:105,name:"Sachin",locality:"Kolkata",dept:"Commerce",grade:"B",score:78},{id:106,name:"Mahima",locality:"Barrackpore",dept:"CSE",grade:"A+",score:90},{id:107,name:"Abhronila",locality:"Titagarh",dept:"Science",grade:"A",score:84},{id:108,name:"Debangshu",locality:"Barrackpore",dept:"CSE",grade:"A",score:80},{id:109,name:"Aniket",locality:null,dept:"CSE",grade:"A",score:82},{id:110,name:"Priyanka",locality:"Shyamnagar",dept:"Science",grade:"A+",score:95}],be=()=>{const[r,d]=l.useState("counts_studio"),[x,S]=l.useState("part1"),[i,y]=l.useState("dept"),[c,_]=l.useState(!1),[u,t]=l.useState(!1),o=R.find(a=>a.id===x)||R[0],s=(()=>{let a={},m=0;if(i==="score_bins"){const h=[{label:"60 - 75 (Passing)",count:0},{label:"76 - 85 (Proficient)",count:0},{label:"86 - 100 (Mastery)",count:0}];return G.forEach(n=>{n.score<=75?h[0].count++:n.score<=85?h[1].count++:h[2].count++,m++}),h.map(n=>({key:n.label,count:n.count,percent:(n.count/m*100).toFixed(1)}))}return G.forEach(h=>{let n=h[i];n===null?u&&(a["NaN (Missing)"]=(a["NaN (Missing)"]||0)+1,m++):(a[n]=(a[n]||0)+1,m++)}),Object.entries(a).map(([h,n])=>({key:h,count:n,percent:(n/m*100).toFixed(1)})).sort((h,n)=>n.count-h.count)})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-amber-900/40 via-yellow-900/30 to-slate-900/60 border border-amber-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full",children:"Distribution & Cardinality"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 18"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Value Counts and Unique Values in Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Audit categorical distributions and class balance: examine frequencies with"," ",e.jsx("code",{className:"text-amber-300 bg-slate-800 px-1 py-0.5 rounded",children:"value_counts()"}),", profile cardinalities with"," ",e.jsx("code",{className:"text-amber-300 bg-slate-800 px-1 py-0.5 rounded",children:"nunique()"}),", and discretize continuous variables into bins."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-amber-500/20",children:"📊 #"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>d("counts_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="counts_studio"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📊 Distribution Profiler Studio"}),e.jsxs("button",{onClick:()=>d("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",R.length," Scripts)"]}),e.jsx("button",{onClick:()=>d("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>d("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",B.length,")"]})]}),r==="counts_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🎛️"})," Configure Frequency Analysis Target"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Target Column (df[col])"}),e.jsxs("select",{value:i,onChange:a=>y(a.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-amber-300 focus:outline-none focus:border-amber-500 font-mono",children:[e.jsx("option",{value:"dept",children:"Department (Categorical)"}),e.jsx("option",{value:"locality",children:"Locality (Contains NaN)"}),e.jsx("option",{value:"grade",children:"Grade (Classification Target)"}),e.jsx("option",{value:"score_bins",children:"Score (Continuous Binned)"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Frequency Representation (normalize=...)"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>_(!1),className:`px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${c?"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800":"bg-amber-600 text-white shadow-md shadow-amber-600/30"}`,children:"Raw Counts"}),e.jsx("button",{onClick:()=>_(!0),className:`px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${c?"bg-amber-600 text-white shadow-md shadow-amber-600/30":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"Percentages (%)"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1.5",children:"Missing Value Audit (dropna=...)"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{disabled:i==="score_bins",onClick:()=>t(!1),className:`px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${u?"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800":"bg-amber-600 text-white shadow-md shadow-amber-600/30"} disabled:opacity-50`,children:"dropna=True"}),e.jsx("button",{disabled:i==="score_bins",onClick:()=>t(!0),className:`px-3 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${u?"bg-amber-600 text-white shadow-md shadow-amber-600/30":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"} disabled:opacity-50`,children:"dropna=False"})]})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Python command:"}),e.jsx("div",{className:"mt-1 font-bold",children:i==="score_bins"?"df['Score'].value_counts(bins=3)":`df['${i==="dept"?"Department":i==="locality"?"Locality":"Grade"}'].value_counts(normalize=${c?"True":"False"}, dropna=${!u})`})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{children:"📊"})," Value Frequency Distribution Bars"]}),e.jsx("div",{className:"space-y-4",children:s.map(a=>e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-200 font-semibold",children:a.key}),e.jsx("span",{className:"text-amber-300 font-bold",children:c?`${a.percent}%`:`${a.count} students (${a.percent}%)`})]}),e.jsx("div",{className:"w-full bg-slate-950 rounded-full h-3.5 border border-slate-800 overflow-hidden",children:e.jsx("div",{className:"bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full transition-all duration-500",style:{width:`${a.percent}%`}})})]},a.key))})]}),e.jsx(C,{topic:"Class Imbalance & Cardinality in ML Preprocessing",text:"In machine learning classification, checking df['Target'].value_counts(normalize=True) is the first mandatory sanity check! If one class represents 95% of data, standard accuracy will give a false sense of success. Also, always check df.nunique() across all features: columns with nunique() == 1 offer zero signal, while high-cardinality columns (>1000 unique values) should not be one-hot encoded blindly!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:R.map(a=>e.jsxs("button",{onClick:()=>S(a.id),className:`p-4 rounded-xl text-left border transition-all ${x===a.id?"bg-amber-950/60 border-amber-500 text-white shadow-lg shadow-amber-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-amber-400 uppercase tracking-wider mb-1",children:a.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:a.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:o.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:o.summary})]})}),e.jsx(A,{fileModule:o.code,title:o.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{text:ge,title:"Topic 18 Revision Notes: Value Counts & Unique Values"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(D,{questions:B,title:"Topic 18 Knowledge Check: Value Counts & Unique Values"})})]})})},De=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})),fe=`"""\r
==============================================================================\r
Topic 19: Exporting Data to CSV in Pandas\r
Script 01: Exporting with to_csv(index=False) & Column Selection\r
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
data = {\r
    "StudentID": [101, 102, 103, 104, 105, 106, 107],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
    "Locality": ["Barrackpore", "Shyamnagar", np.nan, "Naihati", "Kolkata", "Barrackpore", "Titagarh"],\r
    "Math": [85.556, 92.125, 65.000, 88.750, 78.200, 90.450, 84.800],\r
    "Science": [90.0, 95.5, 70.25, 85.0, 80.5, 92.0, 88.5]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. SOURCE DATAFRAME TO EXPORT")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. The Critical Rule: index=False (Prevents Unnamed: 0 Bug)\r
# --------------------------------------------------------------------------\r
section("2. df.to_csv(index=False) - THE GOLD STANDARD")\r
# In-memory buffer simulation of CSV output\r
buffer_with_index = io.StringIO()\r
df.to_csv(buffer_with_index, index=True)\r
print("[BAD: index=True] Notice unwanted leading comma and row index 0,1,2...:")\r
print("\\n".join(buffer_with_index.getvalue().splitlines()[:4]))\r
\r
buffer_clean = io.StringIO()\r
df.to_csv(buffer_clean, index=False)\r
print("\\n[GOOD: index=False] Clean standard CSV output:")\r
print("\\n".join(buffer_clean.getvalue().splitlines()[:4]))\r
\r
# --------------------------------------------------------------------------\r
# 2. Selecting Specific Columns to Export (columns=[...])\r
# --------------------------------------------------------------------------\r
section("3. SELECTIVE EXPORT (columns=['StudentID', 'Name', 'Math'])")\r
buffer_subset = io.StringIO()\r
df.to_csv(buffer_subset, columns=["StudentID", "Name", "Math"], index=False)\r
print(buffer_subset.getvalue().strip())\r
\r
# --------------------------------------------------------------------------\r
# 3. Formatting Floating-Point Precision (float_format='%.2f')\r
# --------------------------------------------------------------------------\r
section("4. PRECISION FORMATTING (float_format='%.2f')")\r
buffer_formatted = io.StringIO()\r
df.to_csv(buffer_formatted, index=False, float_format="%.2f")\r
print(buffer_formatted.getvalue().strip())\r
`,ye=`"""\r
==============================================================================\r
Topic 19: Exporting Data to CSV in Pandas\r
Script 02: Delimiters (sep), Character Encodings, and Missing Value Handling\r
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
data = {\r
    "StudentID": [101, 102, 103, 104],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
    "Comments": ["Good, consistent!", "Excellent: 95%+", np.nan, "Active participant"],\r
    "Scholarship_INR": [1200.0, 1500.0, np.nan, 800.0]\r
}\r
\r
df = pd.DataFrame(data)\r
section("1. SOURCE DATAFRAME")\r
print(df)\r
\r
# --------------------------------------------------------------------------\r
# 1. Custom Delimiters (TSV / Pipe Separated)\r
# --------------------------------------------------------------------------\r
section("2. CUSTOM DELIMITERS (sep='\\\\t' and sep='|')")\r
tsv_buf = io.StringIO()\r
df.to_csv(tsv_buf, sep="\\t", index=False)\r
print("Tab-Separated (TSV) Output:")\r
print(tsv_buf.getvalue().strip())\r
\r
pipe_buf = io.StringIO()\r
df.to_csv(pipe_buf, sep="|", index=False)\r
print("\\nPipe-Separated (|) Output:")\r
print(pipe_buf.getvalue().strip())\r
\r
# --------------------------------------------------------------------------\r
# 2. Explicit Missing Value Representation (na_rep='N/A')\r
# --------------------------------------------------------------------------\r
section("3. MISSING VALUE REPRESENTATION (na_rep='NULL' / na_rep='N/A')")\r
# By default, Pandas exports empty strings for NaNs (e.g. 103,Swadeep,,)\r
# na_rep replaces NaNs with explicit symbols:\r
na_buf = io.StringIO()\r
df.to_csv(na_buf, index=False, na_rep="NOT_AVAILABLE")\r
print(na_buf.getvalue().strip())\r
\r
# --------------------------------------------------------------------------\r
# 3. Specifying Encoding (UTF-8 vs UTF-8-SIG for Excel)\r
# --------------------------------------------------------------------------\r
section("4. CHARACTER ENCODING (encoding='utf-8' VS 'utf-8-sig')")\r
# 'utf-8-sig' adds a Byte Order Mark (BOM) so Microsoft Excel opens UTF-8 files with non-ASCII characters properly\r
print("To export with UTF-8 BOM for Microsoft Excel compatibility:")\r
print("df.to_csv('students_excel.csv', index=False, encoding='utf-8-sig')")\r
`,Ne=`"""\r
==============================================================================\r
Topic 19: Exporting Data to CSV in Pandas\r
Script 03: On-the-Fly Compression (gzip, zip) & Header Configurations\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
==============================================================================\r
"""\r
\r
import pandas as pd\r
import io\r
\r
def section(title):\r
    print("\\n" + "=" * 75)\r
    print(f"  {title}")\r
    print("=" * 75)\r
\r
data = {\r
    "StudentID": [101, 102, 103, 104],\r
    "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
    "Score": [85, 92, 65, 88]\r
}\r
\r
df = pd.DataFrame(data)\r
\r
# --------------------------------------------------------------------------\r
# 1. On-The-Fly GZIP Compression (compression='gzip')\r
# --------------------------------------------------------------------------\r
section("1. AUTOMATIC COMPRESSION (.csv.gz / compression='gzip')")\r
# Pandas detects .gz extension or explicit compression argument\r
print("Exporting compressed archive:")\r
print("df.to_csv('cleaned_student_dataset.csv.gz', index=False, compression='gzip')")\r
print("df.to_csv('cleaned_student_dataset.zip', index=False, compression='zip')")\r
\r
# --------------------------------------------------------------------------\r
# 2. Suppressing or Customizing Header (header=False / header=[...])\r
# --------------------------------------------------------------------------\r
section("2. SUPPRESSING HEADERS (header=False)")\r
no_header_buf = io.StringIO()\r
df.to_csv(no_header_buf, index=False, header=False)\r
print("Raw records without header line (useful for appending to existing files):")\r
print(no_header_buf.getvalue().strip())\r
\r
# --------------------------------------------------------------------------\r
# 3. Appending to Existing CSV (mode='a', header=False)\r
# --------------------------------------------------------------------------\r
section("3. APPENDING ROWS TO AN EXISTING CSV (mode='a')")\r
print("To append new incoming batch records without rewriting the whole file:")\r
print("new_batch_df.to_csv('master_logs.csv', mode='a', index=False, header=False)")\r
`,Se="==============================================================================\r\nTOPIC 19 NOTE: EXPORTING DATA TO CSV IN PANDAS (df.to_csv)\r\nInstructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r\nStudents: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r\n==============================================================================\r\n\r\n1. THE GOLDEN RULE OF to_csv():\r\n   --------------------------------------------------------------------------\r\n   - Always specify `index=False` unless your row index has specific business meaning.\r\n   - Forgetting `index=False` causes Pandas to write the 0, 1, 2... index into the first column, which later gets read back as the notorious `Unnamed: 0` junk column!\r\n\r\n2. ESSENTIAL PARAMETERS FOR df.to_csv():\r\n   --------------------------------------------------------------------------\r\n   - `path_or_buf`: Target filepath string or buffer object.\r\n   - `index=False`: Prevents writing row index labels.\r\n   - `columns=['ColA', 'ColB']`: Exports only specified subset of columns.\r\n   - `sep=','`: Delimiter character (e.g. `\\t` for TSV, `|` for pipe-delimited).\r\n   - `na_rep='NA'`: String representation for missing values (default is empty string `\"\"`).\r\n   - `float_format='%.2f'`: Controls floating-point decimal precision.\r\n   - `encoding='utf-8'`: Character encoding (use `'utf-8-sig'` for Microsoft Excel on Windows).\r\n   - `compression='gzip'`: Saves compressed archive directly (.csv.gz), cutting file sizes by 70-90%.\r\n   - `mode='a'`: Append mode; when combined with `header=False`, allows streaming new batch rows into existing files.\r\n\r\n3. CSV VS MODERN BINARY FORMATS (PARQUET / FEATHER) IN ML:\r\n   --------------------------------------------------------------------------\r\n   - CSV is human-readable and universal, but slow to parse and stores no data type metadata.\r\n   - In production machine learning pipelines, store large tabular datasets as Apache Parquet (`df.to_parquet()`) or Feather (`df.to_feather()`) for 10x faster I/O and lossless schema preservation.\r\n",U=[{id:1,question:"Why is 'index=False' strongly recommended when exporting a DataFrame with df.to_csv('output.csv', index=False)?",options:["It prevents Pandas from writing row numbers to the first column, avoiding the 'Unnamed: 0' column bug upon re-reading","It encrypts the CSV file with a password","It compresses the file automatically into a zip archive","It converts all numbers into integers"],correctAnswer:"It prevents Pandas from writing row numbers to the first column, avoiding the 'Unnamed: 0' column bug upon re-reading",explanation:"If index=False is omitted, the numerical row index (0, 1, 2...) is written as the first column without a header name. When reading the CSV back with pd.read_csv(), Pandas names it 'Unnamed: 0'."},{id:2,question:"How do you export a DataFrame with tab ('\\t') delimiters instead of standard commas?",options:["df.to_csv('output.tsv', sep='\\t', index=False)","df.to_tsv('output.tsv')","df.to_csv('output.tsv', delimiter_type='tab')","df.export(format='tab')"],correctAnswer:"df.to_csv('output.tsv', sep='\\t', index=False)",explanation:"The sep parameter in df.to_csv() controls the delimiter character; setting sep='\\t' creates a standard Tab-Separated Values (TSV) file."},{id:3,question:"Which encoding should you specify in df.to_csv(encoding=...) to guarantee Microsoft Excel on Windows renders UTF-8 accented/special characters correctly?",options:["encoding='utf-8-sig'","encoding='ascii'","encoding='utf-16-be'","encoding='windows-1252-raw'"],correctAnswer:"encoding='utf-8-sig'",explanation:"encoding='utf-8-sig' prepends the UTF-8 Byte Order Mark (BOM) to the output file, signaling to Microsoft Excel that the file contains UTF-8 text."},{id:4,question:"How do you format all floating-point numbers in the exported CSV to exactly 2 decimal places?",options:["df.to_csv('output.csv', float_format='%.2f', index=False)","df.to_csv('output.csv', decimals=2)","df.round_csv(2).to_csv('output.csv')","df.to_csv('output.csv', precision=2)"],correctAnswer:"df.to_csv('output.csv', float_format='%.2f', index=False)",explanation:"The float_format parameter accepts a standard C-style format string like '%.2f' to format all floating-point values uniformly."},{id:5,question:"How can you append new records to an existing CSV file without rewriting the header line?",options:["df.to_csv('data.csv', mode='a', header=False, index=False)","df.append_csv('data.csv')","df.to_csv('data.csv', append=True)","df.insert_into('data.csv')"],correctAnswer:"df.to_csv('data.csv', mode='a', header=False, index=False)",explanation:"Combining mode='a' (append mode) and header=False appends new rows to the end of the existing file without duplicating the header line."}],O=[{id:"part1",fileName:"01_to_csv_index_and_formatting.py",title:"1. to_csv(index=False) & Column Subsets",badge:"index=False & float_format",code:fe,summary:"Prevent the 'Unnamed: 0' index bug using index=False, filter exported columns with columns=[...], and format float precision."},{id:"part2",fileName:"02_delimiters_encoding_and_na_rep.py",title:"2. Delimiters, Encodings & Missing Values",badge:"sep, encoding, na_rep",code:ye,summary:"Configure custom separators (TSV, pipe), specify utf-8-sig for Excel compatibility, and define custom missing value representations."},{id:"part3",fileName:"03_compression_and_chunked_export.py",title:"3. On-the-Fly Compression & Append Mode",badge:"gzip & mode='a'",code:Ne,summary:"Export directly into gzip-compressed archives (.csv.gz) and stream batch records into existing files using append mode (mode='a')."}],ve=[{id:101,name:"Debangshu",locality:"Barrackpore",math:85.556,sci:90},{id:102,name:"Susmita",locality:"Shyamnagar",math:92.125,sci:95.5},{id:103,name:"Swadeep",locality:null,math:65,sci:70.25},{id:104,name:"Tuhina",locality:"Naihati",math:88.75,sci:85},{id:105,name:"Sachin",locality:"Kolkata",math:78.2,sci:80.5}],_e=()=>{const[r,d]=l.useState("export_studio"),[x,S]=l.useState("part1"),[i,y]=l.useState(!1),[c,_]=l.useState(","),[u,t]=l.useState("N/A"),[o,g]=l.useState("%.2f"),[s,a]=l.useState(!0),m=O.find(n=>n.id===x)||O[0],h=(()=>{const n=c==="\\t"?"	":c,p=[];i&&p.push(""),p.push("StudentID","Name"),s&&p.push("Locality"),p.push("Math","Science");const N=[p.join(n)];return ve.forEach((b,M)=>{const f=[];i&&f.push(M),f.push(b.id),f.push(b.name),s&&f.push(b.locality===null?u:b.locality),f.push(o==="%.2f"?b.math.toFixed(2):o==="%.1f"?b.math.toFixed(1):b.math),f.push(o==="%.2f"?b.sci.toFixed(2):o==="%.1f"?b.sci.toFixed(1):b.sci),N.push(f.join(n))}),N.join(`
`)})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 lg:p-8 font-sans",children:e.jsxs("div",{className:"max-w-7xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-gradient-to-r from-emerald-900/40 via-green-900/30 to-slate-900/60 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full",children:"Data Persistence & I/O"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Module 009_002 • Topic 19"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white mt-2",children:"Exporting Data to CSV in Pandas (df.to_csv)"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base mt-1 max-w-3xl",children:["Persist clean DataFrames reliably: eliminate the 'Unnamed: 0' bug with"," ",e.jsx("code",{className:"text-emerald-300 bg-slate-800 px-1 py-0.5 rounded",children:"index=False"}),", customize delimiters and missing value representations, format float precision, and save compressed archives."]})]}),e.jsx("div",{className:"hidden sm:block",children:e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg shadow-emerald-500/20",children:"💾 CSV"})})]})}),e.jsxs("div",{className:"flex flex-wrap gap-2 border-b border-slate-800 pb-2",children:[e.jsx("button",{onClick:()=>d("export_studio"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="export_studio"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"💾 CSV Export Studio"}),e.jsxs("button",{onClick:()=>d("python_code"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="python_code"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🐍 Python Code Lab (",O.length," Scripts)"]}),e.jsx("button",{onClick:()=>d("theory_notes"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="theory_notes"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:"📖 Comprehensive Notes"}),e.jsxs("button",{onClick:()=>d("quiz"),className:`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${r==="quiz"?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,children:["🧠 Quiz & Assessment (",U.length,")"]})]}),r==="export_studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("h2",{className:"text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Configure df.to_csv() Arguments"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("label",{className:"block text-xs font-bold text-slate-300 mb-2",children:"1. Row Index (index=...)"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>y(!1),className:`px-3 py-2 rounded-xl text-xs font-mono font-bold transition-all ${i?"bg-slate-900 text-slate-400 hover:bg-slate-800":"bg-emerald-600 text-white shadow-md shadow-emerald-600/30"}`,children:"index=False (Best)"}),e.jsx("button",{onClick:()=>y(!0),className:`px-3 py-2 rounded-xl text-xs font-mono font-bold transition-all ${i?"bg-rose-600 text-white shadow-md shadow-rose-600/30":"bg-slate-900 text-slate-400 hover:bg-slate-800"}`,children:"index=True"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("label",{className:"block text-xs font-bold text-slate-300 mb-2",children:"2. Delimiter (sep=...)"}),e.jsxs("select",{value:c,onChange:n=>_(n.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono focus:outline-none",children:[e.jsx("option",{value:",",children:"Comma (',') [Standard CSV]"}),e.jsx("option",{value:"\\t",children:"Tab ('\\t') [TSV]"}),e.jsx("option",{value:"|",children:"Pipe ('|')"}),e.jsx("option",{value:";",children:"Semicolon (';') [European]"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("label",{className:"block text-xs font-bold text-slate-300 mb-2",children:"3. Missing Values (na_rep=...)"}),e.jsxs("select",{value:u,onChange:n=>t(n.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono focus:outline-none",children:[e.jsx("option",{value:"",children:'Empty String ("") [Default]'}),e.jsx("option",{value:"N/A",children:'"N/A"'}),e.jsx("option",{value:"NULL",children:'"NULL"'}),e.jsx("option",{value:"MISSING",children:'"MISSING"'})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("label",{className:"block text-xs font-bold text-slate-300 mb-2",children:"4. Precision (float_format=...)"}),e.jsxs("select",{value:o,onChange:n=>g(n.target.value),className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono focus:outline-none",children:[e.jsx("option",{value:"%.2f",children:"2 Decimals ('%.2f')"}),e.jsx("option",{value:"%.1f",children:"1 Decimal ('%.1f')"}),e.jsx("option",{value:"raw",children:"Raw Floats"})]})]})]}),e.jsxs("div",{className:"mt-4 p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300",children:[e.jsx("span",{className:"text-slate-500",children:"# Executed Python command:"}),e.jsx("div",{className:"mt-1 font-bold",children:`df.to_csv('students_export.csv', index=${i?"True":"False"}, sep='${c}'${u?`, na_rep='${u}'`:""}${o!=="raw"?`, float_format='${o}'`:""}, encoding='utf-8')`})]})]}),i&&e.jsxs("div",{className:"bg-rose-950/40 border border-rose-500/40 rounded-xl p-4 flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl",children:"⚠️"}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-rose-300",children:"Warning: Unnamed: 0 Column Risk"}),e.jsxs("p",{className:"text-xs text-slate-300 mt-0.5",children:["Setting ",e.jsx("code",{className:"text-rose-400 font-mono",children:"index=True"})," writes a blank header with row numbers 0, 1, 2... When this file is later read back using ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pd.read_csv()"}),", Pandas will create a redundant ",e.jsx("code",{className:"text-rose-400 font-mono",children:"'Unnamed: 0'"})," column!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-3",children:[e.jsxs("h3",{className:"text-md font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📄"})," Live File Preview (",e.jsx("code",{className:"text-xs text-emerald-400 font-mono",children:"students_export.csv"}),")"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:[h.length," bytes"]})]}),e.jsx("pre",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre",children:h})]}),e.jsx(C,{topic:"Production Data Pipelines & Export Best Practices",text:"In industrial data engineering, exporting datasets properly prevents countless downstream headaches! Always use df.to_csv(..., index=False, encoding='utf-8-sig') so business stakeholders using Microsoft Excel can open the file without scrambled Unicode characters or phantom 'Unnamed: 0' columns. For datasets exceeding 1 GB, switch from CSV to df.to_parquet() for 5x compression and 10x faster I/O!"})]}),r==="python_code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:O.map(n=>e.jsxs("button",{onClick:()=>S(n.id),className:`p-4 rounded-xl text-left border transition-all ${x===n.id?"bg-emerald-950/60 border-emerald-500 text-white shadow-lg shadow-emerald-500/10":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1",children:n.badge}),e.jsx("div",{className:"font-bold text-sm text-slate-100",children:n.title}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 line-clamp-2",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl",children:[e.jsx("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800 mb-4",children:e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-white font-mono",children:m.fileName}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:m.summary})]})}),e.jsx(A,{fileModule:m.code,title:m.fileName})]})]}),r==="theory_notes"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{text:Se,title:"Topic 19 Revision Notes: Exporting Data to CSV"})}),r==="quiz"&&e.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(D,{questions:U,title:"Topic 19 Knowledge Check: Exporting Data to CSV"})})]})})},Me=Object.freeze(Object.defineProperty({__proto__:null,default:_e},Symbol.toStringTag,{value:"Module"}));export{Ae as T,Ce as a,Ie as b,De as c,Me as d};
