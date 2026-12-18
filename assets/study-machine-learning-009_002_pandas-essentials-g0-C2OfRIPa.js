import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as _}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T as N,P as S,F as w}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const L=`"""\r
01_intro_pandas_series_dataframe.py\r
===================================\r
Topic: Introduction to Pandas: Core Data Structures (Series & DataFrame)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("INTRODUCTION TO PANDAS: 1D SERIES & 2D DATAFRAMES")\r
    print("=" * 70)\r
\r
    # 1. Why Pandas?\r
    # While NumPy provides raw N-dimensional homogeneous numeric arrays,\r
    # Pandas brings labeled, heterogeneous tabular data structures essential\r
    # for real-world Machine Learning feature engineering and ETL pipelines.\r
\r
    # 2. 1D Labeled Array: Pandas Series\r
    # Student scores in Barrackpore Machine Learning batch\r
    scores_series = pd.Series(\r
        data=[88, 94, 72, 91, 85],\r
        index=["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin"],\r
        name="Exam_Score"\r
    )\r
    print("1. Pandas Series (1D Labeled Array):")\r
    print(scores_series)\r
    print(f"   Data Type: {scores_series.dtype}, Index: {list(scores_series.index)}")\r
    print(f"   Debangshu's Score: {scores_series['Debangshu']}")\r
\r
    # 3. 2D Labeled Tabular Matrix: Pandas DataFrame\r
    data_dict = {\r
        "Student": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin"],\r
        "Locality": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati", "Kolkata"],\r
        "Study_Hours": [12.5, 15.0, 8.0, 14.5, 10.0],\r
        "Attendance_%": [92, 98, 75, 95, 84],\r
        "Passed": [True, True, True, True, True]\r
    }\r
    df_students = pd.DataFrame(data_dict)\r
\r
    print("\\n2. Pandas DataFrame (2D Heterogeneous Table):")\r
    print(df_students)\r
    print(f"\\n   Shape: {df_students.shape} (5 rows, 5 columns)")\r
    print(f"   Columns: {list(df_students.columns)}")\r
    print(f"   Data Types:\\n{df_students.dtypes}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
02_pandas_vs_numpy_vs_sql.py\r
============================\r
Topic: Comparative Analysis: Python Lists vs NumPy ndarray vs Pandas vs SQL\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("COMPARISON: NUMPY NDARRAY VS PANDAS DATAFRAME")\r
    print("=" * 70)\r
\r
    # 1. NumPy: Fast Homogeneous Pure Numeric Matrices\r
    # Best for: Linear Algebra, SIMD vector math, Neural Network weights, Tensors\r
    np_matrix = np.array([\r
        [1.0, 2.5, 3.0],\r
        [4.0, 5.5, 6.0]\r
    ])\r
    print("1. NumPy ndarray (Homogeneous, Unlabeled):")\r
    print(np_matrix)\r
    print("   Type:", type(np_matrix), "Dtype:", np_matrix.dtype)\r
\r
    # 2. Pandas: Heterogeneous Labeled Tabular Data\r
    # Best for: Real-world CSV/Excel ingestion, text/categorical columns, SQL-like groupbys\r
    df = pd.DataFrame({\r
        "ID": [101, 102],\r
        "Name": ["Debangshu", "Susmita"],\r
        "Salary_INR": [45000.50, 62000.75],\r
        "Is_Active": [True, True]\r
    })\r
    print("\\n2. Pandas DataFrame (Heterogeneous, Column-Indexed):")\r
    print(df)\r
\r
    # 3. Interoperability: Seamless conversions between NumPy and Pandas\r
    # Extract underlying NumPy buffer from Pandas\r
    extracted_numpy = df[["Salary_INR"]].to_numpy()\r
    print("\\n3. Converting DataFrame Column to NumPy ndarray (df.to_numpy()):")\r
    print(extracted_numpy)\r
    print("   Extracted NumPy shape:", extracted_numpy.shape)\r
\r
if __name__ == "__main__":\r
    main()\r
`,q=`"""\r
03_ml_preprocessing_pipeline_preview.py\r
=======================================\r
Topic: Pandas in the Machine Learning Lifecycle (ETL to Scikit-Learn Model)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS IN THE ML WORKFLOW: ETL & FEATURE MATRIX EXTRACTION")\r
    print("=" * 70)\r
\r
    # 1. Raw Tabular Dataset (e.g. Loan Application or Course Enrollment)\r
    raw_data = {\r
        "Applicant": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin"],\r
        "Age": [24, 28, 22, 31, 26],\r
        "Monthly_Income_INR": [35000, 65000, 18000, 72000, 42000],\r
        "Credit_Score": [720, 790, 610, 810, 680],\r
        "Approved": [1, 1, 0, 1, 0]\r
    }\r
    df = pd.DataFrame(raw_data)\r
    print("1. Raw Labeled Tabular DataFrame:\\n", df)\r
\r
    # 2. Exploratory Overview\r
    print("\\n2. Summary Statistics (df.describe()):\\n", df.describe())\r
\r
    # 3. Separating Feature Matrix X and Target Vector y\r
    # X holds independent features (Age, Income, Credit)\r
    # y holds dependent binary target (Approved)\r
    X = df[["Age", "Monthly_Income_INR", "Credit_Score"]].to_numpy()\r
    y = df["Approved"].to_numpy()\r
\r
    print("\\n3. Extracted NumPy Feature Matrix X for ML Model:")\r
    print("   Shape:", X.shape)\r
    print(X)\r
\r
    print("\\n4. Extracted NumPy Target Vector y:")\r
    print("   Shape:", y.shape)\r
    print(y)\r
\r
if __name__ == "__main__":\r
    main()\r
`,H=`========================================================================\r
TOPIC 0 NOTE: INTRODUCTION TO PANDAS (Data Science & ML Foundations)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. WHAT IS PANDAS?\r
------------------\r
- Pandas (Python Data Analysis Library) is the premier open-source data manipulation and analysis library for Python.\r
- Built on top of NumPy, Pandas introduces intuitive, labeled 1D (Series) and 2D (DataFrame) data structures designed specifically for real-world heterogeneous tabular datasets.\r
\r
2. CORE DATA STRUCTURES\r
------------------------\r
- 1. Series (1D Labeled Homogeneous Array):\r
  A 1-dimensional array capable of holding any data type (integers, strings, floating point numbers, Python objects) with an explicit labeled index.\r
- 2. DataFrame (2D Heterogeneous Labeled Tabular Matrix):\r
  A 2-dimensional size-mutable, potentially heterogeneous tabular data structure with labeled axes (rows and columns). It is essentially a dictionary of Series sharing a common index.\r
\r
3. PANDAS VS NUMPY: KEY DIFFERENCES\r
------------------------------------\r
| Feature | NumPy ndarray | Pandas DataFrame |\r
| :--- | :--- | :--- |\r
| Primary Use | Raw numeric matrix math, linear algebra, tensors | Tabular data manipulation, cleaning, ETL, EDA |\r
| Data Types | Strictly Homogeneous (single dtype per array) | Heterogeneous (different dtype per column) |\r
| Indexing | Integer coordinate offsets (0, 1, 2) | Explicit custom row labels & column names |\r
| Missing Data | Limited NaN handling | Built-in methods (isna, fillna, dropna) |\r
| SQL Capabilities | None | groupby, merge, join, concat, pivot |\r
\r
4. PANDAS IN THE MACHINE LEARNING PIPELINE\r
------------------------------------------\r
1. Ingestion: Loading raw datasets from CSV, Excel, SQL databases, JSON, Parquet.\r
2. Exploration: Inspecting shapes, column data types, missing rates, and descriptive statistics (head, info, describe).\r
3. Data Cleaning: Handling nulls, removing duplicates, typecasting, string processing.\r
4. Feature Engineering: Creating new derived columns, one-hot encoding, date-time parsing, aggregation.\r
5. Export to Model: Extracting pure NumPy matrices X (features) and y (target) for Scikit-Learn, PyTorch, and XGBoost.\r
`,V=[{id:1,question:"What is the primary difference in data storage capability between a NumPy ndarray and a Pandas DataFrame?",options:["NumPy requires all elements to be of the exact same homogeneous data type, whereas a Pandas DataFrame can hold different data types across different columns (heterogeneous).","NumPy only stores text, while Pandas only stores numbers.","Pandas cannot store integers.","NumPy arrays are 2D only, while Pandas DataFrames are 1D only."],correctAnswer:0,explanation:"NumPy arrays are homogeneous (all elements share the same dtype like float64 or int32) for fast SIMD memory layout. Pandas DataFrames are heterogeneous tabular structures where each column can have its own data type (e.g., strings in column A, floats in column B, booleans in column C)."},{id:2,question:"What are the two primary foundational data structures in Pandas?",options:["Series (1D labeled) and DataFrame (2D labeled).","List and Tuple.","Array and Matrix.","Tensor and Scalar."],correctAnswer:0,explanation:"The two core building blocks of Pandas are Series (a 1D labeled homogeneous array) and DataFrame (a 2D tabular structure containing multiple Series sharing a common row index)."},{id:3,question:"How does Pandas integrate into a typical Machine Learning model training pipeline?",options:["Pandas replaces Python's CPU with GPU acceleration.","Pandas is used for data ingestion, cleaning, feature transformation, and exploratory analysis, after which clean features X and targets y are extracted into NumPy arrays for model training.","Pandas is only used to render 3D graphics.","Pandas directly computes neural network backpropagation gradients."],correctAnswer:1,explanation:"In machine learning workflows, Pandas handles the ETL (Extract, Transform, Load) and EDA (Exploratory Data Analysis) stages. Once features are cleaned and encoded, `.to_numpy()` or `.values` extracts raw numeric matrices for Scikit-Learn or PyTorch."},{id:4,question:"Which of the following is true regarding row indices in a Pandas Series or DataFrame?",options:["Indices must always be integers starting from 0.","Indices can be custom string labels, dates/timestamps, or custom identifiers, enabling descriptive lookups like `series['Debangshu']`.","Pandas does not support indexing.","Indices are re-randomized every time a script runs."],correctAnswer:1,explanation:"Unlike basic Python lists or raw NumPy arrays, Pandas allows explicit labels for row indices (e.g., student names, dates, customer IDs), allowing intuitive label-based access."},{id:5,question:"What underlying library powers the mathematical performance and memory management of Pandas Series and DataFrames?",options:["Django","NumPy","Flask","PyQt"],correctAnswer:1,explanation:"Pandas is built directly on top of NumPy. Each column in a Pandas DataFrame is stored internally as a contiguous 1D NumPy ndarray (or extension array in modern Pandas)."}],j=[{id:"part1",fileName:"01_intro_pandas_series_dataframe.py",title:"1. Series & DataFrame Core Structures",badge:"Core Structures",code:L,summary:"Introduces 1D labeled Series and 2D heterogeneous DataFrames using Barrackpore student batch records."},{id:"part2",fileName:"02_pandas_vs_numpy_vs_sql.py",title:"2. Pandas vs NumPy vs SQL Architecture",badge:"Comparative Analysis",code:B,summary:"Contrasts raw homogeneous NumPy ndarrays with labeled heterogeneous Pandas DataFrames and demonstrates df.to_numpy()."},{id:"part3",fileName:"03_ml_preprocessing_pipeline_preview.py",title:"3. Pandas in Machine Learning Pipelines",badge:"ML Feature Prep",code:q,summary:"Demonstrates exploratory data summaries with df.describe() and extracting clean feature matrix X and target label y."}],F=[{id:101,name:"Debangshu",locality:"Barrackpore",hours:12.5,attendance:92,passed:!0},{id:102,name:"Susmita",locality:"Shyamnagar",hours:15,attendance:98,passed:!0},{id:103,name:"Swadeep",locality:"Ichapur",hours:8,attendance:75,passed:!0},{id:104,name:"Tuhina",locality:"Naihati",hours:14.5,attendance:95,passed:!0},{id:105,name:"Sachin",locality:"Kolkata",hours:10,attendance:84,passed:!0}],G=()=>{const[i,f]=l.useState("architecture_explorer"),[p,b]=l.useState("part1"),[d,u]=l.useState("dataframe"),[o,c]=l.useState("hours"),n=j.find(t=>t.id===p)||j[0];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 0 • Introduction to Pandas"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Introduction to Pandas & Tabular Data"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Understand the core architecture of Python’s foundational data science library: 1D labeled ",e.jsx("code",{className:"text-teal-300 font-mono",children:"Series"}),", 2D heterogeneous ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"DataFrame"}),", and how Pandas bridges raw data files with machine learning models."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"architecture_explorer",label:"Pandas Data Structure Explorer",icon:"📊"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(t=>e.jsxs("button",{onClick:()=>f(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${i===t.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:t.icon}),t.label]},t.id))})]}),i==="architecture_explorer"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider mb-3",children:"Select Data Structure Representation:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"dataframe",title:"1. 2D Pandas DataFrame",desc:"Heterogeneous labeled table (Rows × Columns)"},{id:"series",title:"2. 1D Pandas Series",desc:"Single labeled column with row index"},{id:"numpy_matrix",title:"3. Underlying NumPy ndarray",desc:"Pure homogeneous matrix extracted via .to_numpy()"}].map(t=>e.jsxs("button",{onClick:()=>u(t.id),className:`p-3.5 rounded-xl border text-left transition ${d===t.id?"bg-teal-500/20 border-teal-400 text-teal-200 shadow-md shadow-teal-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-slate-200",children:t.title}),e.jsx("div",{className:"text-[11px] text-slate-400 font-mono mt-1",children:t.desc})]},t.id))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[d==="dataframe"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h4",{className:"text-base font-bold text-slate-200",children:["Pandas DataFrame: ",e.jsx("code",{className:"text-teal-300 font-mono",children:"df_students"})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-teal-300 font-mono rounded",children:"Shape: (5, 6) • 5 Rows × 6 Columns"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-slate-600 text-left",children:"Index"}),e.jsx("th",{className:"p-2 text-teal-400 font-bold",children:"ID (int64)"}),e.jsx("th",{className:"p-2 text-cyan-400 font-bold",children:"Name (object)"}),e.jsx("th",{className:"p-2 text-indigo-400 font-bold",children:"Locality (object)"}),e.jsx("th",{className:"p-2 text-amber-400 font-bold",children:"Study_Hours (float64)"}),e.jsx("th",{className:"p-2 text-emerald-400 font-bold",children:"Attendance_% (int64)"}),e.jsx("th",{className:"p-2 text-purple-400 font-bold",children:"Passed (bool)"})]})}),e.jsx("tbody",{children:F.map((t,a)=>e.jsxs("tr",{className:"border-b border-slate-900 hover:bg-slate-900/60 transition",children:[e.jsx("td",{className:"p-2.5 text-slate-600 font-mono text-left",children:a}),e.jsx("td",{className:"p-2.5 text-slate-300",children:t.id}),e.jsx("td",{className:"p-2.5 text-cyan-300 font-sans font-semibold",children:t.name}),e.jsx("td",{className:"p-2.5 text-indigo-300",children:t.locality}),e.jsx("td",{className:"p-2.5 text-amber-300 font-bold",children:t.hours}),e.jsxs("td",{className:"p-2.5 text-emerald-300",children:[t.attendance,"%"]}),e.jsx("td",{className:"p-2.5 text-purple-300",children:t.passed?"True":"False"})]},t.id))})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block",children:"Row Index Range:"}),e.jsx("span",{className:"text-teal-300 font-bold",children:"RangeIndex(start=0, stop=5)"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block",children:"Column Names:"}),e.jsx("span",{className:"text-cyan-300 font-bold",children:"['ID', 'Name', 'Locality', ...]"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block",children:"Heterogeneous Types:"}),e.jsx("span",{className:"text-purple-300 font-bold",children:"int64, object, float64, bool"})]})]})]}),d==="series"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h4",{className:"text-base font-bold text-slate-200",children:["Pandas 1D Series: ",e.jsxs("code",{className:"text-teal-300 font-mono",children:["df_students['",o,"']"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Select Column:"}),["hours","attendance","locality"].map(t=>e.jsx("button",{onClick:()=>c(t),className:`text-xs px-2.5 py-1 rounded-lg border font-mono transition ${o===t?"bg-teal-500 border-teal-400 text-slate-950 font-bold":"bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:t},t))]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 max-w-md font-mono text-xs",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-2 mb-2 text-slate-500 flex justify-between",children:[e.jsx("span",{children:"Index (Student)"}),e.jsxs("span",{children:["Value (",o,")"]})]}),F.map(t=>e.jsxs("div",{className:"flex justify-between py-1.5 border-b border-slate-900 text-slate-300",children:[e.jsx("span",{className:"text-cyan-300",children:t.name}),e.jsx("span",{className:"text-amber-300 font-bold",children:t[o]})]},t.id)),e.jsxs("div",{className:"mt-3 pt-2 border-t border-slate-800 text-[11px] text-slate-500 flex justify-between",children:[e.jsxs("span",{children:["Name: ",o]}),e.jsxs("span",{children:["dtype: ",o==="hours"?"float64":o==="attendance"?"int64":"object"]})]})]})]}),d==="numpy_matrix"&&e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("h4",{className:"text-base font-bold text-slate-200",children:["Extracted Pure NumPy Feature Matrix X: ",e.jsx("code",{className:"text-teal-300 font-mono",children:"df[['Study_Hours', 'Attendance_%']].to_numpy()"})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-amber-300 font-mono rounded",children:"Shape: (5, 2) • float64"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# Output of df[['Study_Hours', 'Attendance_%']].to_numpy():"}),e.jsxs("p",{className:"text-emerald-400 font-bold",children:["array([",e.jsx("br",{}),"  [12.5, 92. ],",e.jsx("br",{}),"  [15. , 98. ],",e.jsx("br",{}),"  [ 8. , 75. ],",e.jsx("br",{}),"  [14.5, 95. ],",e.jsx("br",{}),"  [10. , 84. ]",e.jsx("br",{}),"])"]}),e.jsxs("p",{className:"text-slate-400 text-[11px] pt-2",children:["-> Feeds directly into Scikit-Learn ",e.jsx("code",{className:"text-teal-300",children:"model.fit(X, y)"})," or PyTorch tensors!"]})]})]})]})]}),i==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:j.map(t=>e.jsxs("button",{onClick:()=>b(t.id),className:`p-4 rounded-xl border text-left transition-all ${p===t.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:t.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:t.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:n.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:n.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Pandas Essentials Suite"})]}),e.jsx(_,{fileModule:n.code,title:n.fileName})]})]}),i==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(N,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Welcome to Pandas Essentials! While NumPy gave you the computational engine for matrix operations, Pandas gives you the human-readable tabular framework for real-world datasets. In industry, over 80% of your time as a data scientist or ML engineer is spent inside Pandas: cleaning nulls, grouping records, engineering features, and preparing datasets for modeling."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(S,{content:H})]})]}),i==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(w,{questions:V})})]})},ge=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})),U=`"""\r
01_installing_and_verifying_pandas.py\r
=====================================\r
Topic: Installing, Importing, and Verifying Pandas & its Dependencies\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import sys\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS INSTALLATION & RUNTIME ENVIRONMENT VERIFICATION")\r
    print("=" * 70)\r
\r
    # 1. Installation Commands Reference:\r
    # Terminal (pip)  : pip install pandas\r
    # Terminal (conda): conda install pandas\r
    # High Performance: pip install "pandas[performance,excel,parquet]"\r
\r
    # 2. Checking Pandas & Python runtime versions\r
    print(f"Python Runtime Version : {sys.version.split()[0]}")\r
    print(f"Pandas Library Version : {pd.__version__}")\r
    print(f"NumPy Dependency Version: {np.__version__}")\r
\r
    # 3. Simple DataFrame sanity check\r
    df_test = pd.DataFrame({\r
        "Student": ["Debangshu", "Susmita"],\r
        "Course": ["Machine Learning", "Data Science"],\r
        "Center": ["Barrackpore", "Barrackpore"]\r
    })\r
    print("\\nSanity Check DataFrame Creation:")\r
    print(df_test)\r
    print(f"\\nPandas is fully operational in this Python environment!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`"""\r
02_import_conventions_and_namespaces.py\r
========================================\r
Topic: Standard Import Conventions, Namespaces, and Backend Accelerators\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS IMPORT CONVENTIONS & OPTIONAL ACCELERATORS")\r
    print("=" * 70)\r
\r
    # 1. Standard Community Import Convention (PEP 8)\r
    # ALWAYS use: import pandas as pd\r
    # NEVER use: from pandas import * (Pollutes global namespace and shadows built-ins)\r
    print("Standard import alias: 'import pandas as pd'")\r
\r
    # 2. Key Sub-modules & Utilities\r
    print("\\nKey Pandas Core Namespaces:")\r
    print("  pd.Series       :", pd.Series)\r
    print("  pd.DataFrame    :", pd.DataFrame)\r
    print("  pd.read_csv     :", pd.read_csv)\r
    print("  pd.date_range   :", pd.date_range)\r
    print("  pd.concat       :", pd.concat)\r
    print("  pd.to_datetime  :", pd.to_datetime)\r
\r
    # 3. Checking Optional Accelerators (PyArrow, FastParquet)\r
    # Pandas 2.0+ supports PyArrow memory backend for 10x faster string processing\r
    has_pyarrow = False\r
    try:\r
        import pyarrow\r
        has_pyarrow = True\r
        print(f"\\n[OPTIONAL ENGINE] PyArrow is installed (v{pyarrow.__version__}). PyArrow backend available!")\r
    except ImportError:\r
        print("\\n[OPTIONAL ENGINE] PyArrow is not installed (Standard NumPy backend in use).")\r
\r
    # Creating a sample DateRange Series\r
    dates = pd.date_range(start="2026-09-01", periods=5, freq="D")\r
    df_schedule = pd.DataFrame({\r
        "Session_Date": dates,\r
        "Topic": ["Pandas Intro", "Series/DF", "CSV Reading", "Indexing", "Filtering"]\r
    })\r
    print("\\nSample Pandas DateRange DataFrame:")\r
    print(df_schedule)\r
\r
if __name__ == "__main__":\r
    main()\r
`,z=`"""\r
03_pandas_environment_diagnostics.py\r
====================================\r
Topic: Configuring Pandas Global Display Options (pd.set_option) for ML EDA\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("CONFIGURING PANDAS DISPLAY OPTIONS FOR MACHINE LEARNING")\r
    print("=" * 70)\r
\r
    # 1. Inspecting Default Options\r
    print("Default Display Options:")\r
    print(f"  display.max_rows    : {pd.get_option('display.max_rows')}")\r
    print(f"  display.max_columns : {pd.get_option('display.max_columns')}")\r
    print(f"  display.precision   : {pd.get_option('display.precision')}")\r
\r
    # 2. Customizing for ML Feature Engineering:\r
    # Set to show all columns and round floats to 2 decimal places\r
    pd.set_option("display.max_columns", 20)\r
    pd.set_option("display.max_rows", 10)\r
    pd.set_option("display.precision", 2)\r
    pd.set_option("display.width", 1000)\r
\r
    print("\\nCustomized Display Options for EDA:")\r
    print(f"  display.max_columns : {pd.get_option('display.max_columns')}")\r
    print(f"  display.precision   : {pd.get_option('display.precision')}")\r
\r
    # 3. Create a wide mock DataFrame (15 features) to test wide display\r
    feature_names = [f"Feature_{i}" for i in range(1, 11)]\r
    data = np.random.randn(5, 10)\r
    df_wide = pd.DataFrame(data, columns=feature_names)\r
\r
    print("\\nWide Feature Matrix Display:")\r
    print(df_wide)\r
\r
    # 4. Resetting options to default\r
    pd.reset_option("all")\r
    print("\\nReset all display options back to defaults.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,W=`========================================================================\r
TOPIC 1 NOTE: INSTALLING AND IMPORTING PANDAS\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. INSTALLATION METHODS\r
-----------------------\r
- Standard pip installer:\r
  \`pip install pandas\`\r
- Conda package manager (Anaconda / Miniconda):\r
  \`conda install -c conda-forge pandas\`\r
- Bundle with recommended acceleration and I/O engines:\r
  \`pip install "pandas[performance,excel,parquet]"\`\r
  (Includes openpyxl for Excel, pyarrow/fastparquet for Parquet, numba for JIT compiling custom apply functions).\r
\r
2. IMPORT CONVENTION & BEST PRACTICES\r
-------------------------------------\r
- Standard PEP 8 Alias:\r
  \`import pandas as pd\`\r
- Why alias as \`pd\`?\r
  It is the globally recognized convention across GitHub, Kaggle, and production machine learning teams.\r
- Anti-Pattern:\r
  \`from pandas import *\` -> Pollutes the global namespace and causes name collisions with Python built-ins like \`Series\`, \`concat\`, etc.\r
\r
3. PANDAS RUNTIME CONFIGURATION (pd.set_option)\r
-----------------------------------------------\r
- Useful display options during Exploratory Data Analysis (EDA):\r
  * \`pd.set_option('display.max_columns', None)\`: Never truncate columns with '...'.\r
  * \`pd.set_option('display.max_rows', 50)\`: Sets max rows before truncation.\r
  * \`pd.set_option('display.precision', 2)\`: Controls floating-point print decimals.\r
  * \`pd.set_option('display.float_format', '{:.2f}'.format)\`: Formats all floats without scientific notation.\r
  * \`pd.reset_option('all')\`: Restores default terminal settings.\r
\r
4. PANDAS 2.0+ PYARROW BACKEND\r
------------------------------\r
- Starting from Pandas 2.0, you can use PyArrow as an underlying data type backend (\`dtype_backend='pyarrow'\`).\r
- Benefits: Up to 10x faster string operations, true nullable data types (e.g. integer columns with nulls without casting to float64), and zero-copy interoperability with Apache Arrow ecosystems.\r
`,X=[{id:1,question:"What is the universal, PEP 8 recommended import statement for Pandas in Python?",options:["import pandas as pd","from pandas import *","import pandas as p","require('pandas')"],correctAnswer:0,explanation:"`import pandas as pd` is the standard community convention across all data science repositories, tutorials, and production ML pipelines."},{id:2,question:"How can you verify the installed version of Pandas in a running Python script or Jupyter Notebook?",options:["pd.__version__ or pd.show_versions()","pd.version()","pd.get_info()","pandas.check()"],correctAnswer:0,explanation:"`pd.__version__` prints the version string (e.g. '2.2.1'), and `pd.show_versions()` prints an exhaustive diagnostic report of all underlying C-extensions and I/O engines."},{id:3,question:"When working with datasets containing over 50 columns, Pandas by default truncates the display with ellipses (...). How can you configure Pandas to display all columns in your console?",options:["pd.set_option('display.max_columns', None)","pd.expand_all_columns()","pd.options.show_everything = True","df.columns.display = 'all'"],correctAnswer:0,explanation:"`pd.set_option('display.max_columns', None)` or setting it to a large integer tells Pandas not to truncate columns horizontally during print operations."},{id:4,question:"What additional dependency is required to enable reading and writing modern `.xlsx` Excel files via `pd.read_excel()` and `df.to_excel()`?",options:["openpyxl (or xlsxwriter / calamine)","pygame","flask","sqlite3"],correctAnswer:0,explanation:"Pandas relies on dedicated Excel parsing engines like `openpyxl` (or `calamine` / `xlsxwriter`) to decode and write `.xlsx` spreadsheet files."},{id:5,question:"Why should `from pandas import *` be avoided in production Python applications?",options:["It causes syntax errors in Python 3.","It pollutes the module's global namespace, shadows built-in identifiers, and makes it difficult to trace where functions and classes originate.","It runs 10 times slower than `import pandas as pd`.","It is only allowed inside function definitions."],correctAnswer:1,explanation:"Wildcard imports (`from module import *`) pollute namespaces, create subtle naming collision bugs, and violate PEP 8 guidelines."}],D=[{id:"part1",fileName:"01_installing_and_verifying_pandas.py",title:"1. Installation & Environment Verification",badge:"Install & Verify",code:U,summary:"Demonstrates pip/conda installation commands, checking pd.__version__, and running a sanity check DataFrame."},{id:"part2",fileName:"02_import_conventions_and_namespaces.py",title:"2. Import Conventions & PyArrow Backend",badge:"PEP 8 & PyArrow",code:$,summary:"Explains standard alias 'import pandas as pd', key core namespaces, and optional PyArrow engine capabilities."},{id:"part3",fileName:"03_pandas_environment_diagnostics.py",title:"3. Display Configuration (pd.set_option)",badge:"Display Options",code:z,summary:"Configures max columns, max rows, and precision settings for optimal exploratory data analysis in ML."}],A=[{id:"pip_standard",manager:"pip (Standard)",cmd:"pip install pandas",desc:"Installs core Pandas along with required NumPy, python-dateutil, and pytz dependencies."},{id:"conda_forge",manager:"Conda (Anaconda / Miniconda)",cmd:"conda install -c conda-forge pandas",desc:"Installs pre-compiled binaries optimized with Intel MKL or OpenBLAS matrix libraries."},{id:"pip_full",manager:"pip (Full High-Performance Bundle)",cmd:'pip install "pandas[performance,excel,parquet]"',desc:"Includes openpyxl (Excel I/O), pyarrow (Arrow memory backend), and numba (JIT apply acceleration)."}],Y=()=>{const[i,f]=l.useState("install_explorer"),[p,b]=l.useState("part1"),[d,u]=l.useState("pip_standard"),[o,c]=l.useState(10),[n,t]=l.useState(2),[a,m]=l.useState(!1),x=D.find(r=>r.id===p)||D[0],g=A.find(r=>r.id===d)||A[0],h=()=>{navigator.clipboard.writeText(g.cmd),m(!0),setTimeout(()=>m(!1),2e3)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 1 • Installation & Setup"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Installing & Importing Pandas"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Set up a high-performance Pandas environment, master standard ",e.jsx("code",{className:"text-teal-300 font-mono",children:"import pandas as pd"})," conventions, configure global EDA display options, and unlock PyArrow acceleration."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"install_explorer",label:"Installation & Setup Hub",icon:"📦"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(r=>e.jsxs("button",{onClick:()=>f(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${i===r.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:r.icon}),r.label]},r.id))})]}),i==="install_explorer"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center justify-between",children:[e.jsx("span",{children:"1. Choose Package Manager / Installation Flavor"}),e.jsx("span",{className:"text-xs px-2.5 py-0.5 bg-slate-800 text-slate-400 font-mono rounded",children:"Terminal Commands"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:A.map(r=>e.jsxs("button",{onClick:()=>u(r.id),className:`p-4 rounded-xl border text-left transition ${d===r.id?"bg-teal-500/20 border-teal-400 text-teal-200 shadow-md shadow-teal-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-slate-200",children:r.manager}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1 line-clamp-2",children:r.desc})]},r.id))}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"font-mono text-xs text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-slate-600 select-none",children:"$"}),e.jsx("span",{children:g.cmd})]}),e.jsx("button",{onClick:h,className:"px-3 py-1.5 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 rounded-lg text-xs font-semibold transition",children:a?"✓ Copied!":"📋 Copy Command"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h4",{className:"text-base font-bold text-slate-200",children:["2. Live Display Config: ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pd.set_option()"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-1.5 text-xs",children:[e.jsx("span",{className:"text-slate-300 font-semibold font-mono",children:"display.max_columns:"}),e.jsx("span",{className:"text-teal-400 font-mono font-bold",children:o===20?"None (Show All)":o})]}),e.jsx("input",{type:"range",min:"2",max:"20",step:"2",value:o,onChange:r=>c(Number(r.target.value)),className:"w-full accent-teal-500 h-2 bg-slate-800 rounded-lg cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-1.5 text-xs",children:[e.jsx("span",{className:"text-slate-300 font-semibold font-mono",children:"display.precision:"}),e.jsxs("span",{className:"text-cyan-400 font-mono font-bold",children:[n," decimal places"]})]}),e.jsx("input",{type:"range",min:"1",max:"6",value:n,onChange:r=>t(Number(r.target.value)),className:"w-full accent-cyan-500 h-2 bg-slate-800 rounded-lg cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"# Generated Python Configuration:"}),e.jsxs("p",{className:"text-teal-300",children:["pd.set_option('display.max_columns', ",o===20?"None":o,")"]}),e.jsxs("p",{className:"text-cyan-300",children:["pd.set_option('display.precision', ",n,")"]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-base font-bold text-slate-200 mb-3",children:"Terminal Output Preview (Simulated `df.head()`)"}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# DataFrame print preview:"}),e.jsxs("div",{className:"text-emerald-400",children:["    Student     Score    Percentile",e.jsx("br",{}),"0  Debangshu  ",88.12345.toFixed(n),"     ",92.4567.toFixed(n),e.jsx("br",{}),"1  Susmita    ",94.98765.toFixed(n),"     ",98.1234.toFixed(n),e.jsx("br",{}),"2  Swadeep    ",72.44444.toFixed(n),"     ",75.8912.toFixed(n)]})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-teal-950/30 border border-teal-900/60 rounded-xl text-xs text-teal-200",children:["💡 Tip: Use ",e.jsx("code",{className:"text-white font-mono",children:"pd.reset_option('all')"})," to restore standard defaults anytime!"]})]})]})]}),i==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:D.map(r=>e.jsxs("button",{onClick:()=>b(r.id),className:`p-4 rounded-xl border text-left transition-all ${p===r.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:r.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:r.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:r.summary})]},r.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:x.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:x.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Setup & Environment Suite"})]}),e.jsx(_,{fileModule:x.code,title:x.fileName})]})]}),i==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(N,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Setting up a clean Python virtual environment with Pandas and its optional accelerators (like PyArrow and openpyxl) is step one for every data science project. Always stick to the standard 'import pandas as pd' alias to keep your codebase consistent and Kaggle/industry standard."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(S,{content:W})]})]}),i==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(w,{questions:X})})]})},ye=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),J=`"""\r
01_series_deep_dive_index_alignment.py\r
======================================\r
Topic: Pandas Series Deep Dive: Labeled Indexing & Automatic Alignment\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("PANDAS SERIES: LABELED 1D ARRAYS & AUTOMATIC INDEX ALIGNMENT")\r
    print("=" * 70)\r
\r
    # 1. Creating Series with explicit custom string indices\r
    # Exam 1 scores for students in Barrackpore\r
    exam1 = pd.Series(\r
        data=[85, 92, 65, 88],\r
        index=["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
        name="Exam1_Score"\r
    )\r
\r
    # Exam 2 scores (notice: different order and includes 'Sachin', excludes 'Swadeep')\r
    exam2 = pd.Series(\r
        data=[90, 88, 78, 85],\r
        index=["Susmita", "Debangshu", "Sachin", "Tuhina"],\r
        name="Exam2_Score"\r
    )\r
\r
    print("Exam 1 Series:\\n", exam1)\r
    print("\\nExam 2 Series:\\n", exam2)\r
\r
    # 2. Automatic Index Alignment during Arithmetic:\r
    # When adding two Series, Pandas automatically aligns elements by their INDEX LABELS\r
    # (not by coordinate position). Mismatched labels receive NaN (Outer Join behavior)!\r
    total_scores = exam1 + exam2\r
    print("\\n1. exam1 + exam2 (Automatic Label Alignment):\\n", total_scores)\r
\r
    # 3. Handling Missing Labels with .add(fill_value=0)\r
    safe_total = exam1.add(exam2, fill_value=0)\r
    print("\\n2. exam1.add(exam2, fill_value=0):\\n", safe_total)\r
\r
    # 4. Statistical Methods on Series\r
    print(f"\\n3. Statistical Reductions on Exam 1:")\r
    print(f"   Mean Score : {exam1.mean():.2f}")\r
    print(f"   Std Dev    : {exam1.std():.2f}")\r
    print(f"   Top Scorer : {exam1.idxmax()} ({exam1.max()} marks)")\r
\r
if __name__ == "__main__":\r
    main()\r
`,K=`"""\r
02_dataframe_anatomy_axes_and_dtypes.py\r
=======================================\r
Topic: DataFrame Anatomy: Axes (Index & Columns), Dtypes, and Memory Profiling\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("DATAFRAME ANATOMY: AXES, DTYPES & MEMORY PROFILING")\r
    print("=" * 70)\r
\r
    # 1. Constructing a multi-type DataFrame\r
    df = pd.DataFrame({\r
        "Student_ID": [101, 102, 103, 104],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
        "Course": ["Machine Learning", "Data Science", "Machine Learning", "Deep Learning"],\r
        "Marks": [88.5, 95.0, 72.0, 91.5],\r
        "Passed": [True, True, True, True]\r
    }, index=["S1", "S2", "S3", "S4"])\r
\r
    print("1. DataFrame Structure:\\n", df)\r
\r
    # 2. Inspecting Axes\r
    print(f"\\n2. DataFrame Axes & Geometry:")\r
    print(f"   Shape (Rows, Cols) : {df.shape}")\r
    print(f"   Row Index (Axis 0) : {df.index.tolist()}")\r
    print(f"   Columns   (Axis 1) : {df.columns.tolist()}")\r
    print(f"   Dimensions (ndim)  : {df.ndim}")\r
    print(f"   Total Elements     : {df.size}")\r
\r
    # 3. Column Data Types (Dtypes)\r
    print("\\n3. Column Data Types (df.dtypes):")\r
    print(df.dtypes)\r
\r
    # 4. Deep Memory Usage Profiling\r
    # Measures exact byte allocation in RAM including object string pointers\r
    mem_usage = df.memory_usage(deep=True)\r
    print("\\n4. Memory Footprint per Column (Bytes):\\n", mem_usage)\r
    print(f"   Total Memory: {mem_usage.sum()} bytes")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Q=`"""\r
03_series_to_dataframe_conversions.py\r
=====================================\r
Topic: Series to DataFrame Conversions & Horizontal Concatenation\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("SERIES TO DATAFRAME CONVERSIONS & JOINING")\r
    print("=" * 70)\r
\r
    # 1. Single Series to 1-column DataFrame via .to_frame()\r
    marks_s = pd.Series([85, 92, 70], index=["Debangshu", "Susmita", "Swadeep"], name="Math_Score")\r
    df_single = marks_s.to_frame()\r
    print("1. Single Series converted via .to_frame():\\n", df_single)\r
    print("   Type:", type(df_single), "Shape:", df_single.shape)\r
\r
    # 2. Combining Multiple Series into a 2D DataFrame via pd.concat\r
    age_s = pd.Series([22, 23, 21], index=["Debangshu", "Susmita", "Swadeep"], name="Age")\r
    city_s = pd.Series(["Barrackpore", "Kolkata", "Ichapur"], index=["Debangshu", "Susmita", "Swadeep"], name="City")\r
\r
    df_combined = pd.concat([marks_s, age_s, city_s], axis=1)\r
    print("\\n2. Combined Multiple Series (pd.concat(axis=1)):\\n", df_combined)\r
\r
    # 3. Series extraction from DataFrame\r
    # Single bracket extracts 1D Series: df['Math_Score']\r
    # Double bracket extracts 2D DataFrame: df[['Math_Score']]\r
    extracted_series = df_combined["Math_Score"]\r
    extracted_df = df_combined[["Math_Score"]]\r
\r
    print("\\n3. Single vs Double Bracket Extraction:")\r
    print(f"   df['Math_Score']   -> Type: {type(extracted_series).__name__}, Shape: {extracted_series.shape}")\r
    print(f"   df[['Math_Score']] -> Type: {type(extracted_df).__name__}, Shape: {extracted_df.shape}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Z="========================================================================\r\nTOPIC 2 NOTE: SERIES AND DATAFRAME CONCEPTS\r\nInstructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r\n========================================================================\r\n\r\n1. PANDAS SERIES DEEP DIVE\r\n--------------------------\r\n- Definition:\r\n  A 1-dimensional labeled homogeneous array capable of holding any data type.\r\n- Key Components:\r\n  * `s.values`: Returns the underlying 1D NumPy array buffer.\r\n  * `s.index`: An `Index` object containing row labels (can be RangeIndex, Int64Index, DatetimeIndex, Index of strings).\r\n  * `s.name`: An optional string label for the series (which becomes column name when converted to DataFrame).\r\n\r\n2. AUTOMATIC LABEL-BASED INDEX ALIGNMENT\r\n-----------------------------------------\r\n- The defining superpower of Pandas:\r\n  When performing arithmetic operations (e.g. `s1 + s2` or `s1 * s2`), elements are matched by their INDEX LABELS, NOT their coordinate positions.\r\n- Missing labels:\r\n  If a label exists in `s1` but not in `s2`, the union (Outer Join) result for that key becomes `NaN` (Not a Number).\r\n- Safe addition:\r\n  Use `s1.add(s2, fill_value=0)` to treat missing keys as 0 instead of propagating NaNs.\r\n\r\n3. PANDAS DATAFRAME ARCHITECTURE\r\n---------------------------------\r\n- A 2D labeled tabular data structure where:\r\n  * Rows represent observations/samples (Axis 0).\r\n  * Columns represent variables/features (Axis 1).\r\n- Single Bracket vs Double Bracket Indexing:\r\n  * `df['col']`: Returns a 1D `pd.Series`.\r\n  * `df[['col']]`: Returns a 2D `pd.DataFrame` containing a single column.\r\n  * `df[['col1', 'col2']]`: Returns a 2D `pd.DataFrame` subset.\r\n\r\n4. MEMORY MANAGEMENT\r\n---------------------\r\n- To inspect true RAM consumption in bytes:\r\n  `df.memory_usage(deep=True)`\r\n- High cardinality string `object` columns store pointers; converting to `category` dtype can reduce memory consumption by 80-90% on large datasets.\r\n",ee=[{id:1,question:"Given `s1 = pd.Series([10, 20], index=['A', 'B'])` and `s2 = pd.Series([30, 40], index=['B', 'C'])`, what is the result of `s1 + s2`?",options:["A Series with index ['A', 'B', 'C'] and values [NaN, 50.0, NaN]","A Series with values [40, 60]","A Series with only index ['B'] and value 50.0","A ValueError due to mismatched index lengths"],correctAnswer:0,explanation:"Pandas automatically performs an outer join on the indices. Since 'A' is only in s1 and 'C' is only in s2, their sums evaluate to NaN. 'B' exists in both, producing 20 + 30 = 50.0."},{id:2,question:"What is the return type difference between `df['Score']` and `df[['Score']]` for a DataFrame `df`?",options:["`df['Score']` returns a 1D Pandas Series, while `df[['Score']]` returns a 2D Pandas DataFrame.","Both return identical 1D Pandas Series.","`df['Score']` returns a NumPy array, while `df[['Score']]` returns a list.","`df[['Score']]` modifies the column in place."],correctAnswer:0,explanation:"Passing a single string extracts the column as a 1D Series. Passing a list of strings (even with a single element `['Score']`) preserves the 2D DataFrame structure."},{id:3,question:"How can you convert a 1D Pandas Series `s` named 'Revenue' into a single-column 2D DataFrame?",options:["s.to_frame()","pd.convert(s)","s.to_matrix()","s.flatten()"],correctAnswer:0,explanation:"`s.to_frame()` constructs a 2D DataFrame containing the series data with its name as the column header."},{id:4,question:"What does `df.shape` return for a DataFrame with 100 rows and 5 columns?",options:["(100, 5) — a tuple of (n_rows, n_columns)","500","[100, 5]","{'rows': 100, 'cols': 5}"],correctAnswer:0,explanation:"`df.shape` returns a Python tuple containing the dimensionality `(number_of_rows, number_of_columns)`."},{id:5,question:"Why does `df.memory_usage(deep=True)` report higher memory consumption than `df.memory_usage(deep=False)` for datasets with text columns?",options:["`deep=True` inspects the actual length and contents of Python string objects in memory rather than just counting the memory of 8-byte object memory pointers.","`deep=True` creates duplicate copies of the DataFrame.","`deep=True` compresses the data on disk.","`deep=True` calculates GPU RAM."],correctAnswer:0,explanation:"By default (`deep=False`), memory_usage only reports the fixed memory of references/pointers. Setting `deep=True` performs deep introspection of heap-allocated Python string objects."}],T=[{id:"part1",fileName:"01_series_deep_dive_index_alignment.py",title:"1. Series & Automatic Index Alignment",badge:"Index Alignment",code:J,summary:"Demonstrates label-based arithmetic alignment, automatic NaN generation on union mismatches, and safe addition with fill_value=0."},{id:"part2",fileName:"02_dataframe_anatomy_axes_and_dtypes.py",title:"2. DataFrame Anatomy & Memory Usage",badge:"Axes & Dtypes",code:K,summary:"Explores df.index (Axis 0), df.columns (Axis 1), heterogeneous column dtypes, and deep memory profiling in RAM."},{id:"part3",fileName:"03_series_to_dataframe_conversions.py",title:"3. Series to DataFrame Conversions",badge:"Conversions & Concat",code:Q,summary:"Converts Series via .to_frame(), concatenates multiple Series along columns (axis=1), and explores single vs double bracket indexing."}],I=[{label:"Debangshu",val:85},{label:"Susmita",val:92},{label:"Swadeep",val:65},{label:"Tuhina",val:88}],P=[{label:"Susmita",val:90},{label:"Debangshu",val:88},{label:"Sachin",val:78},{label:"Tuhina",val:85}],ae=()=>{const[i,f]=l.useState("alignment_simulator"),[p,b]=l.useState("part1"),[d,u]=l.useState("standard"),o=T.find(a=>a.id===p)||T[0],c=Array.from(new Set([...I.map(a=>a.label),...P.map(a=>a.label)])),n=Object.fromEntries(I.map(a=>[a.label,a.val])),t=Object.fromEntries(P.map(a=>[a.label,a.val]));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 2 • Series & DataFrame Concepts"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Series & DataFrame Anatomy"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master the internal mechanics of 1D ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pd.Series"})," and 2D ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"pd.DataFrame"}),": index-label alignment, handling NaN propagation with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"fill_value"}),", single vs double bracket slicing, and deep memory diagnostics."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"alignment_simulator",label:"Automatic Index Alignment Simulator",icon:"🧬"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(a=>e.jsxs("button",{onClick:()=>f(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${i===a.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:a.icon}),a.label]},a.id))})]}),i==="alignment_simulator"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-sm font-bold text-slate-200",children:"Operation Mode:"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Toggle standard arithmetic vs fill_value handling"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>u("standard"),className:`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition ${d==="standard"?"bg-teal-500 border-teal-400 text-slate-950":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"Series A + Series B (Default)"}),e.jsx("button",{onClick:()=>u("fill_zero"),className:`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition ${d==="fill_zero"?"bg-teal-500 border-teal-400 text-slate-950":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"Series A.add(Series B, fill_value=0)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex justify-between items-center mb-3",children:[e.jsx("h4",{className:"text-sm font-bold text-teal-300",children:"Series A (Exam 1)"}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"len=4"})]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 font-mono text-xs",children:I.map(a=>e.jsxs("div",{className:"flex justify-between p-2 bg-slate-900/60 rounded border border-slate-800",children:[e.jsx("span",{className:"text-cyan-300",children:a.label}),e.jsx("span",{className:"text-teal-300 font-bold",children:a.val})]},a.label))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex justify-between items-center mb-3",children:[e.jsx("h4",{className:"text-sm font-bold text-indigo-300",children:"Series B (Exam 2)"}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"len=4"})]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 font-mono text-xs",children:P.map(a=>e.jsxs("div",{className:"flex justify-between p-2 bg-slate-900/60 rounded border border-slate-800",children:[e.jsx("span",{className:"text-cyan-300",children:a.label}),e.jsx("span",{className:"text-indigo-300 font-bold",children:a.val})]},a.label))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/40 rounded-2xl p-5 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-3",children:[e.jsx("h4",{className:"text-sm font-bold text-amber-300",children:d==="standard"?"Result (A + B)":"Result (A.add(B, fill=0))"}),e.jsxs("span",{className:"text-xs font-mono text-amber-400",children:["Union len=",c.length]})]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 font-mono text-xs",children:c.map(a=>{const m=n[a],x=t[a];let g="NaN",h=!1;return d==="standard"?m!==void 0&&x!==void 0?g=(m+x).toFixed(1):h=!0:g=((m??0)+(x??0)).toFixed(1),e.jsxs("div",{className:`flex justify-between p-2 rounded border transition ${h?"bg-rose-950/40 border-rose-800 text-rose-300 font-bold":"bg-emerald-950/30 border-emerald-800 text-emerald-200 font-bold"}`,children:[e.jsx("span",{className:"text-slate-200",children:a}),e.jsx("span",{children:g})]},a)})})]}),e.jsxs("div",{className:"mt-4 text-[11px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-800",children:["🔍 Notice: ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Sachin"})," only exist in one series. Without ",e.jsx("code",{className:"text-teal-300 font-mono",children:"fill_value=0"}),", the outer join returns ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NaN"}),"!"]})]})]})]}),i==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:T.map(a=>e.jsxs("button",{onClick:()=>b(a.id),className:`p-4 rounded-xl border text-left transition-all ${p===a.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:a.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:a.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:o.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:o.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Series & DataFrame Suite"})]}),e.jsx(_,{fileModule:o.code,title:o.fileName})]})]}),i==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(N,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"The fundamental superpower that makes Pandas so reliable for data science is automatic label alignment. When joining, subtracting, or aggregating datasets, Pandas matches rows by their explicit index keys, preventing silent mismatch bugs that often plague raw Python lists and coordinate-based arrays."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(S,{content:Z})]})]}),i==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(w,{questions:ee})})]})},_e=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})),te=`"""\r
01_dict_of_lists_creation.py\r
============================\r
Topic: Creating Pandas DataFrames from Dictionaries of Lists / Arrays\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("CREATING DATAFRAMES FROM DICTIONARY OF LISTS")\r
    print("=" * 70)\r
\r
    # 1. Standard Dictionary of Equal-Length Lists\r
    # Keys become Column Headers; Lists become Column Data Series\r
    student_dict = {\r
        "Roll_No": [101, 102, 103, 104],\r
        "Name": ["Debangshu", "Susmita", "Swadeep", "Tuhina"],\r
        "City": ["Barrackpore", "Shyamnagar", "Ichapur", "Naihati"],\r
        "ML_Score": [88, 95, 72, 91]\r
    }\r
\r
    # Default 0-indexed RangeIndex\r
    df_default = pd.DataFrame(student_dict)\r
    print("1. DataFrame with Default RangeIndex (0, 1, 2, 3):\\n", df_default)\r
\r
    # 2. Specifying Custom Row Index\r
    df_custom = pd.DataFrame(\r
        data=student_dict,\r
        index=["Student_A", "Student_B", "Student_C", "Student_D"]\r
    )\r
    print("\\n2. DataFrame with Custom String Index:\\n", df_custom)\r
\r
    # 3. Handling Unequal Length List Error:\r
    print("\\n3. Testing Unequal List Lengths (Common Pitfall):")\r
    invalid_dict = {\r
        "A": [1, 2, 3],\r
        "B": [10, 20]  # Length 2 vs Length 3!\r
    }\r
    try:\r
        df_invalid = pd.DataFrame(invalid_dict)\r
    except ValueError as e:\r
        print("  [ERROR CAUGHT]:", e)\r
        print("  -> Rule: All arrays/lists in a dict of lists MUST have identical length!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ne=`"""\r
02_list_of_dicts_record_format.py\r
=================================\r
Topic: Creating DataFrames from List of Dictionaries (JSON / MongoDB Record Format)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("CREATING DATAFRAMES FROM LIST OF DICTIONARIES (RECORDS)")\r
    print("=" * 70)\r
\r
    # In modern REST APIs and NoSQL databases (MongoDB), data arrives as a list of JSON records.\r
    # Notice: Sachin is missing 'Grade', and Swadeep has an extra key 'Scholarship'.\r
    records = [\r
        {"Name": "Debangshu", "Score": 88, "Grade": "A"},\r
        {"Name": "Susmita",   "Score": 95, "Grade": "A+"},\r
        {"Name": "Swadeep",   "Score": 72, "Grade": "B", "Scholarship": "Half"},\r
        {"Name": "Sachin",    "Score": 65}  # Missing 'Grade'\r
    ]\r
\r
    print("Raw Input Records (List of Dicts):")\r
    for r in records:\r
        print(" ", r)\r
\r
    # 1. Ingesting directly into DataFrame\r
    # Pandas automatically unions all keys across all dicts and fills missing keys with NaN!\r
    df_records = pd.DataFrame(records)\r
    print("\\n1. Resulting DataFrame from JSON Records:\\n", df_records)\r
    print(f"\\n   Shape: {df_records.shape} (4 rows, 4 columns)")\r
    print("   Data Types:\\n", df_records.dtypes)\r
\r
if __name__ == "__main__":\r
    main()\r
`,re=`"""\r
03_dict_of_series_and_orient_options.py\r
=======================================\r
Topic: from_dict Orientations ('columns' vs 'index') & Dict of Series\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("DATAFRAME FROM_DICT ORIENTATIONS & DICT OF SERIES")\r
    print("=" * 70)\r
\r
    # 1. Dictionary of Series with Unequal and Mismatched Indices\r
    # Unlike dict of lists, Series in a dict DO NOT need to be equal length!\r
    # Pandas aligns them automatically by their internal Series index.\r
    s1 = pd.Series([85, 92, 65], index=["Debangshu", "Susmita", "Swadeep"])\r
    s2 = pd.Series([90, 88, 78, 85], index=["Susmita", "Debangshu", "Sachin", "Tuhina"])\r
\r
    df_series = pd.DataFrame({"Math": s1, "Science": s2})\r
    print("1. DataFrame from Dict of Series (Automatic Index Union):\\n", df_series)\r
\r
    # 2. pd.DataFrame.from_dict with Orientations\r
    nested_dict = {\r
        "Debangshu": {"Age": 22, "Score": 88, "Passed": True},\r
        "Susmita":   {"Age": 23, "Score": 95, "Passed": True},\r
        "Swadeep":   {"Age": 21, "Score": 72, "Passed": True}\r
    }\r
\r
    # Default orient='columns': Outer keys become Column Names\r
    df_orient_cols = pd.DataFrame.from_dict(nested_dict, orient='columns')\r
    print("\\n2. pd.DataFrame.from_dict(orient='columns'):\\n", df_orient_cols)\r
\r
    # orient='index': Outer keys become Row Indices (Often preferred for entity records!)\r
    df_orient_idx = pd.DataFrame.from_dict(nested_dict, orient='index')\r
    print("\\n3. pd.DataFrame.from_dict(orient='index'):\\n", df_orient_idx)\r
\r
if __name__ == "__main__":\r
    main()\r
`,se=`========================================================================\r
TOPIC 3 NOTE: CREATING A DATAFRAME FROM A DICTIONARY\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. PATTERN 1: DICTIONARY OF LISTS / ARRAYS (Columnar Format)\r
------------------------------------------------------------\r
- Structure:\r
  \`data = {'Column1': [val1, val2], 'Column2': [val3, val4]}\`\r
- Core Rule:\r
  All lists MUST have the EXACT SAME LENGTH, otherwise Pandas raises \`ValueError: All arrays must be of the same length\`.\r
- Row Index:\r
  Defaults to \`RangeIndex(0, 1, 2...)\`. Can be overridden via \`pd.DataFrame(data, index=['row1', 'row2'])\`.\r
\r
2. PATTERN 2: LIST OF DICTIONARIES (Record / JSON Format)\r
---------------------------------------------------------\r
- Structure:\r
  \`records = [{'col1': 10, 'col2': 20}, {'col1': 30, 'col3': 40}]\`\r
- Advantages:\r
  Matches standard REST API JSON responses and MongoDB document queries.\r
  Automatically unions all unique keys across records. Missing keys in any dictionary are seamlessly populated with \`NaN\`.\r
\r
3. PATTERN 3: DICTIONARY OF PANDAS SERIES\r
-----------------------------------------\r
- Structure:\r
  \`data = {'ColA': pd.Series(...), 'ColB': pd.Series(...)}\`\r
- Advantage:\r
  Series DO NOT need to be equal in length or have the same index order. Pandas performs an automatic outer join on their respective index labels.\r
\r
4. PATTERN 4: NESTED DICTIONARIES & \`orient\` PARAMETER\r
-------------------------------------------------------\r
- \`pd.DataFrame.from_dict(nested_dict, orient='columns')\`:\r
  Outer keys -> Column Headers, Inner keys -> Row Index.\r
- \`pd.DataFrame.from_dict(nested_dict, orient='index')\`:\r
  Outer keys -> Row Index, Inner keys -> Column Headers.\r
`,ie=[{id:1,question:"What happens if you attempt to create a DataFrame from a dictionary of lists where one list has 4 elements and another has 3 elements (`pd.DataFrame({'A': [1,2,3,4], 'B': [10,20,30]})`)?",options:["Pandas raises a `ValueError: All arrays must be of the same length`.","Pandas automatically fills the missing element with 0.","Pandas automatically drops the 4th element of list A.","Pandas creates a 1D Series instead."],correctAnswer:0,explanation:"When constructing a DataFrame from a dictionary of lists or 1D NumPy arrays, all lists must be of identical length; otherwise a ValueError is raised."},{id:2,question:"Why is a list of dictionaries (`records = [{'A': 1, 'B': 2}, {'A': 3, 'C': 4}]`) more flexible than a dictionary of lists when ingesting irregular JSON API data?",options:["Because Pandas unions all unique keys across all records and automatically fills missing keys with NaN without raising length mismatch errors.","Because a list of dictionaries runs on GPU.","Because it does not require memory in RAM.","Because it encrypts the dataset."],correctAnswer:0,explanation:"List of dictionaries format (record orientation) gracefully handles missing fields across JSON objects by taking the union of all keys and inserting NaNs for missing keys."},{id:3,question:"Given a nested dictionary `data = {'Debangshu': {'Age': 22, 'Score': 85}, 'Susmita': {'Age': 23, 'Score': 92}}`, what does `pd.DataFrame.from_dict(data, orient='index')` produce?",options:["A DataFrame where outer keys ('Debangshu', 'Susmita') become the Row Index, and inner keys ('Age', 'Score') become the Column Headers.","A DataFrame where outer keys become Column Headers.","A 1D Series.","A 3D Tensor."],correctAnswer:0,explanation:"`orient='index'` instructs Pandas to treat the outer dictionary keys as the row index of the DataFrame."},{id:4,question:"When creating a DataFrame from a dictionary of Pandas Series (`pd.DataFrame({'ColA': s1, 'ColB': s2})`), do the Series need to be of equal length?",options:["No, Pandas will align elements by their index labels and insert NaN for any non-overlapping indices.","Yes, they must have the exact same length and same order.","No, but they must only contain positive integers.","Yes, otherwise Pandas crashes."],correctAnswer:0,explanation:"Because Pandas Series have explicit index labels, Pandas performs an automatic union (outer join) on their indices when constructing a DataFrame, safely populating missing values with NaN."},{id:5,question:"How can you specify custom column order when creating a DataFrame from a dictionary?",options:["`pd.DataFrame(dict_data, columns=['Col3', 'Col1', 'Col2'])`","`pd.DataFrame(dict_data).sort_columns()`","`pd.set_column_order(dict_data)`","`dict_data.reorder_keys()`"],correctAnswer:0,explanation:"The `columns` parameter in `pd.DataFrame(data, columns=[...])` allows you to explicitly specify the column sequence and subset from the source dictionary."}],C=[{id:"part1",fileName:"01_dict_of_lists_creation.py",title:"1. Dictionary of Lists (Columnar)",badge:"Dict of Lists",code:te,summary:"Creates DataFrames from key-list mappings, defines custom row indices, and diagnoses unequal-length ValueError traps."},{id:"part2",fileName:"02_list_of_dicts_record_format.py",title:"2. List of Dictionaries (JSON Records)",badge:"JSON Records",code:ne,summary:"Ingests irregular JSON-style dictionary records, automatically unioning keys and inserting NaNs for missing attributes."},{id:"part3",fileName:"03_dict_of_series_and_orient_options.py",title:"3. from_dict Orientations & Dict of Series",badge:"from_dict & Orient",code:re,summary:"Demonstrates orient='index' vs orient='columns' and explores automatic index label alignment with dict of Series."}],oe={dict_of_lists:{title:"1. Dictionary of Lists (Columnar Format)",desc:"Keys become column headers; values are equal-length lists.",codePreview:`student_dict = {
  "Name": ["Debangshu", "Susmita", "Swadeep"],
  "City": ["Barrackpore", "Shyamnagar", "Ichapur"],
  "Score": [88, 95, 72]
}
df = pd.DataFrame(student_dict)`,headers:["Index","Name","City","Score"],rows:[[0,"Debangshu","Barrackpore",88],[1,"Susmita","Shyamnagar",95],[2,"Swadeep","Ichapur",72]]},list_of_dicts:{title:"2. List of Dictionaries (JSON / Record Format)",desc:"Each dictionary represents a row observation; missing keys populate with NaN automatically.",codePreview:`records = [
  {"Name": "Debangshu", "Score": 88, "Grade": "A"},
  {"Name": "Susmita", "Score": 95, "Grade": "A+"},
  {"Name": "Swadeep", "Score": 72, "Scholarship": "Half"},
  {"Name": "Sachin", "Score": 65}
]
df = pd.DataFrame(records)`,headers:["Index","Name","Score","Grade","Scholarship"],rows:[[0,"Debangshu",88,"A","NaN"],[1,"Susmita",95,"A+","NaN"],[2,"Swadeep",72,"B","Half"],[3,"Sachin",65,"NaN","NaN"]]},orient_index:{title:"3. Nested Dict with orient='index'",desc:"Outer keys become the row index; inner keys become columns.",codePreview:`data = {
  "Debangshu": {"Age": 22, "Score": 88},
  "Susmita": {"Age": 23, "Score": 95},
  "Swadeep": {"Age": 21, "Score": 72}
}
df = pd.DataFrame.from_dict(data, orient='index')`,headers:["Index (Outer Key)","Age","Score"],rows:[["Debangshu",22,88],["Susmita",23,95],["Swadeep",21,72]]}},le=()=>{const[i,f]=l.useState("interactive_constructor"),[p,b]=l.useState("part1"),[d,u]=l.useState("dict_of_lists"),o=C.find(n=>n.id===p)||C[0],c=oe[d];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 3 • DataFrame Construction"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Creating a DataFrame from a Dictionary"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master Python dictionary data ingestion: Columnar Dictionaries of Lists, JSON Record Lists with automatic ",e.jsx("code",{className:"text-amber-300 font-mono",children:"NaN"})," handling, Dict of Series with index alignment, and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"orient='index'"})," transformations."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"interactive_constructor",label:"Interactive DataFrame Constructor",icon:"🏗️"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(n=>e.jsxs("button",{onClick:()=>f(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${i===n.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:n.icon}),n.label]},n.id))})]}),i==="interactive_constructor"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider mb-3",children:"Select Dictionary Input Pattern:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"dict_of_lists",title:"1. Dict of Lists",badge:"Columnar Format"},{id:"list_of_dicts",title:"2. List of Dicts",badge:"JSON / Records Format"},{id:"orient_index",title:"3. from_dict (orient='index')",badge:"Nested Dict"}].map(n=>e.jsxs("button",{onClick:()=>u(n.id),className:`p-3.5 rounded-xl border text-left transition ${d===n.id?"bg-teal-500/20 border-teal-400 text-teal-200 shadow-md shadow-teal-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-slate-200",children:n.title}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-1",children:n.badge})]},n.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3",children:[e.jsx("h4",{className:"text-base font-bold text-slate-200",children:c.title}),e.jsx("p",{className:"text-xs text-slate-400",children:c.desc}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre overflow-x-auto",children:c.codePreview})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h4",{className:"text-base font-bold text-teal-300",children:"Constructed DataFrame Output"}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-300 font-mono rounded",children:["Shape: (",c.rows.length,", ",c.headers.length-1,")"]})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsx("tr",{className:"text-slate-400 border-b border-slate-800",children:c.headers.map((n,t)=>e.jsx("th",{className:`p-2 ${t===0?"text-slate-600 text-left":"text-teal-400 font-bold"}`,children:n},t))})}),e.jsx("tbody",{children:c.rows.map((n,t)=>e.jsx("tr",{className:"border-b border-slate-900",children:n.map((a,m)=>e.jsx("td",{className:`p-2.5 ${m===0?"text-slate-500 font-mono text-left":a==="NaN"?"text-rose-400 font-bold bg-rose-950/20":"text-slate-200 bg-slate-900/40"}`,children:a},m))},t))})]})})]}),e.jsx("div",{className:"mt-4 p-3 bg-teal-950/30 border border-teal-900/60 rounded-xl text-xs text-teal-200",children:"💡 Notice how Pandas automatically maps dictionary keys to columns and preserves structure seamlessly!"})]})]})]}),i==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:C.map(n=>e.jsxs("button",{onClick:()=>b(n.id),className:`p-4 rounded-xl border text-left transition-all ${p===n.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:n.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:n.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:o.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:o.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"DataFrame Constructor Suite"})]}),e.jsx(_,{fileModule:o.code,title:o.fileName})]})]}),i==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(N,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"In real-world data engineering pipelines, data rarely arrives in perfect CSV tables on day one. It often comes as raw JSON payloads from REST APIs or database document queries. Knowing how to convert both Columnar (Dict of Lists) and Record (List of Dicts) formats directly into clean Pandas DataFrames is a fundamental daily skill."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(S,{content:se})]})]}),i==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(w,{questions:ie})})]})},Ne=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),de=`"""\r
01_basic_csv_reading_and_params.py\r
==================================\r
Topic: Reading CSV Files with pd.read_csv: Core Parameters (header, index_col, usecols)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import io\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("READING CSV FILES: CORE PARAMETERS & WORKFLOWS")\r
    print("=" * 70)\r
\r
    # Simulated CSV file stored as a string buffer (Barrackpore batch test records)\r
    csv_raw = """StudentID,Name,Locality,Math,Science,Passed\r
101,Debangshu,Barrackpore,85,90,True\r
102,Susmita,Shyamnagar,92,95,True\r
103,Swadeep,Ichapur,65,70,True\r
104,Tuhina,Naihati,88,85,True\r
105,Sachin,Kolkata,78,80,True\r
"""\r
\r
    # 1. Default CSV Read (Header auto-detected, 0-indexed rows)\r
    df_default = pd.read_csv(io.StringIO(csv_raw))\r
    print("1. Default pd.read_csv:\\n", df_default)\r
    print(f"   Shape: {df_default.shape}, Columns: {list(df_default.columns)}")\r
\r
    # 2. Setting Custom Index Column: index_col='StudentID'\r
    df_indexed = pd.read_csv(io.StringIO(csv_raw), index_col="StudentID")\r
    print("\\n2. With index_col='StudentID':\\n", df_indexed)\r
\r
    # 3. Loading Specific Feature Columns: usecols=['Name', 'Math', 'Science']\r
    # Saves substantial memory by skipping unused columns during file ingestion!\r
    df_subset = pd.read_csv(\r
        io.StringIO(csv_raw),\r
        usecols=["Name", "Math", "Science"]\r
    )\r
    print("\\n3. Memory-Optimized with usecols=['Name', 'Math', 'Science']:\\n", df_subset)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ce=`"""\r
02_delimiters_encodings_and_parsers.py\r
======================================\r
Topic: Custom Delimiters (sep), Encodings, and High-Performance Engines\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import io\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("CSV DELIMITERS, ENCODINGS & PARSING ENGINES")\r
    print("=" * 70)\r
\r
    # 1. Semicolon-Separated Values (European / Tax Software standard)\r
    tsv_data = "Name;Department;Salary_INR;Joining_Date\\nDebangshu;AI Lab;55000;2024-01-15\\nSusmita;Data Science;65000;2023-11-01\\nSwadeep;Cloud;42000;2024-06-20\\n"\r
\r
    df_semicolon = pd.read_csv(io.StringIO(tsv_data), sep=";")\r
    print("1. Parsed with sep=';':\\n", df_semicolon)\r
\r
    # 2. Tab-Separated Values (TSV / Logs): sep='\\t'\r
    tab_data = "Student\\tScore\\tCity\\nDebangshu\\t88\\tBarrackpore\\nSusmita\\t95\\tShyamnagar\\n"\r
    df_tab = pd.read_csv(io.StringIO(tab_data), sep="\\t")\r
    print("\\n2. Parsed with sep='\\\\t':\\n", df_tab)\r
\r
    # 3. Handling Files Without Header: header=None, names=[...]\r
    raw_no_header = "101,Debangshu,88\\n102,Susmita,95\\n103,Swadeep,72\\n"\r
    df_no_head = pd.read_csv(\r
        io.StringIO(raw_no_header),\r
        header=None,\r
        names=["ID", "Candidate", "Score"]\r
    )\r
    print("\\n3. Parsed with header=None and custom names=[...]:\\n", df_no_head)\r
\r
if __name__ == "__main__":\r
    main()\r
`,me=`"""\r
03_handling_dates_na_and_chunking.py\r
====================================\r
Topic: Date Parsing, Custom Missing Values (na_values), and Chunked Iteration\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Data Science Foundations\r
"""\r
\r
import io\r
import pandas as pd\r
\r
def main():\r
    print("=" * 70)\r
    print("ADVANCED CSV: DATES, NA_VALUES & CHUNKING FOR BIG DATA")\r
    print("=" * 70)\r
\r
    # Simulated messy CSV data with custom missing sentinels ('MISSING', 'N/A', -999)\r
    messy_csv = """TransactionID,Date,Amount_INR,Customer,Status\r
TX101,2026-09-01,1500.0,Debangshu,SUCCESS\r
TX102,2026-09-02,MISSING,Susmita,SUCCESS\r
TX103,2026-09-03,2400.5,Swadeep,PENDING\r
TX104,2026-09-04,-999.0,Tuhina,FAILED\r
TX105,2026-09-05,3200.0,Sachin,SUCCESS\r
"""\r
\r
    # 1. Parsing Dates and Custom NA Sentinels\r
    df_cleaned = pd.read_csv(\r
        io.StringIO(messy_csv),\r
        parse_dates=["Date"],\r
        na_values=["MISSING", "-999.0", -999]\r
    )\r
\r
    print("1. DataFrame with parse_dates & na_values:\\n", df_cleaned)\r
    print(f"\\n   Date Column Dtype: {df_cleaned['Date'].dtype} (True datetime64!)")\r
    print("   Missing Value Counts (df.isna().sum()):\\n", df_cleaned.isna().sum())\r
\r
    # 2. Chunking Large Datasets (chunksize=2)\r
    # When processing 10GB CSV files on a laptop with 8GB RAM:\r
    print("\\n2. Chunked Processing Demo (chunksize=2):")\r
    chunk_reader = pd.read_csv(io.StringIO(messy_csv), chunksize=2)\r
\r
    total_rows = 0\r
    for chunk_idx, chunk in enumerate(chunk_reader, 1):\r
        total_rows += len(chunk)\r
        print(f"   --- Chunk {chunk_idx} (Shape: {chunk.shape}) ---")\r
        print(chunk[["TransactionID", "Customer"]])\r
\r
    print(f"\\nTotal Processed Rows via Stream Chunking: {total_rows}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,pe="========================================================================\r\nTOPIC 4 NOTE: READING CSV FILES WITH pd.read_csv()\r\nInstructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r\n========================================================================\r\n\r\n1. CORE PARAMETERS OF pd.read_csv()\r\n-----------------------------------\r\n- `filepath_or_buffer`: Local file path string, URL (e.g. GitHub raw URL), or `io.StringIO` buffer.\r\n- `sep` / `delimiter`: Character separating fields (default is `,`). Use `\\t` for TSV, `;` for European data, `\\s+` for whitespace.\r\n- `header`: Row number to use as column names (default `0`). If file has no header, set `header=None` and supply `names=[...]`.\r\n- `index_col`: Column name or integer index to use as the row labels of the DataFrame.\r\n- `usecols`: List of column names or integer indices to load. Crucial for memory optimization when working with wide datasets.\r\n\r\n2. ADVANCED DATA CLEANING AT INGESTION TIME\r\n-------------------------------------------\r\n- `parse_dates`: Converts date string columns into native `datetime64[ns]` timestamps during reading: `parse_dates=['Date']`.\r\n- `na_values`: Additional custom strings to recognize as NaN (e.g. `na_values=['?', 'MISSING', 'N/A', -999]`).\r\n- `dtype`: Explicitly specify column data types: `dtype={'PostalCode': str, 'Amount': float}` to avoid leading zero loss in zip codes.\r\n- `skiprows` / `nrows`: Skip metadata comment lines (`skiprows=5`) or read a quick preview (`nrows=100`).\r\n\r\n3. MEMORY OPTIMIZATION & OUT-OF-CORE CHUNKING\r\n----------------------------------------------\r\n- Problem: Loading a 10 GB CSV into 8 GB RAM causes an `OutOfMemoryError`.\r\n- Solution: Use `chunksize`:\r\n  ```python\r\n  for chunk in pd.read_csv('huge_dataset.csv', chunksize=50000):\r\n      process_batch(chunk)\r\n  ```\r\n- Returns a `TextFileReader` iterator that streams batches without overloading RAM.\r\n",xe=[{id:1,question:"If a CSV file does not contain a header row with column names, how should you invoke `pd.read_csv` to avoid having the first row of data treated as column names?",options:["`pd.read_csv('file.csv', header=None, names=['Col1', 'Col2', ...])`","`pd.read_csv('file.csv', skip_header=True)`","`pd.read_csv('file.csv', no_header=True)`","`pd.read_csv('file.csv').set_header()`"],correctAnswer:0,explanation:"Setting `header=None` prevents Pandas from using row 0 as header labels, and `names=[...]` allows you to assign custom column names."},{id:2,question:"How can you optimize memory usage when loading a wide dataset of 200 columns when your machine learning model only requires 5 specific features?",options:["Use `usecols=['Feature1', 'Feature2', ...]` in `pd.read_csv` to only parse and load the required columns into RAM.","Load the entire file and delete unused columns later.","Convert the CSV into an Excel file first.","Set `low_memory=False`."],correctAnswer:0,explanation:"The `usecols` parameter instructs Pandas to only read and allocate memory for the specified subset of columns, dramatically reducing memory usage and I/O time."},{id:3,question:"What parameter in `pd.read_csv` allows converting date string columns (e.g. '2026-09-01') directly into native Python/Pandas datetime objects during ingestion?",options:["`parse_dates=['Date_Column']`","`to_datetime=True`","`date_format='ISO'`","`convert_dates=True`"],correctAnswer:0,explanation:"`parse_dates` takes a list of column names and automatically parses them into native `datetime64[ns]` timestamp objects."},{id:4,question:"If a dataset encodes missing survey responses with special placeholder strings like `'?'` or `'-999'`, how can you tell `pd.read_csv` to treat them as `NaN`?",options:["`na_values=['?', '-999', -999]`","`replace_nulls=['?']`","`null_chars=['?']`","`drop_values=['?']`"],correctAnswer:0,explanation:"The `na_values` parameter takes a list of custom sentinel values and translates them directly to `NaN` upon reading."},{id:5,question:"How does the `chunksize` parameter in `pd.read_csv` help process massive datasets larger than available system RAM?",options:["It returns an iterator that yields smaller DataFrame chunks of specified row count, enabling out-of-core streaming without loading the entire file at once.","It splits the CSV into multiple files on disk.","It compresses the CSV file into a zip archive.","It runs the parsing on multiple GPUs."],correctAnswer:0,explanation:"`chunksize` transforms `pd.read_csv` into a generator/iterator, yielding `TextFileReader` chunks that can be processed and aggregated batch-by-batch."}],k=[{id:"part1",fileName:"01_basic_csv_reading_and_params.py",title:"1. Core CSV Reading (index_col, usecols)",badge:"Core Parameters",code:de,summary:"Reads CSV buffers, sets custom index columns, and extracts selective memory-optimized feature subsets via usecols."},{id:"part2",fileName:"02_delimiters_encodings_and_parsers.py",title:"2. Custom Delimiters & Missing Headers",badge:"Delimiters & Headers",code:ce,summary:"Handles semicolon and tab-delimited files (TSV), and assigns custom column names with header=None, names=[...]."},{id:"part3",fileName:"03_handling_dates_na_and_chunking.py",title:"3. Dates, Custom NA & Big Data Chunking",badge:"Dates & Chunking",code:me,summary:"Parses timestamps, flags custom NA sentinels ('MISSING', -999), and streams multi-gigabyte datasets via chunksize iterator."}],M=[{name:"Comma-Separated (Standard CSV)",delimiter:",",raw:`StudentID,Name,Locality,Math,Science
101,Debangshu,Barrackpore,85,90
102,Susmita,Shyamnagar,92,95
103,Swadeep,Ichapur,65,70
104,Tuhina,Naihati,88,85`},{name:"Semicolon-Separated (European / Tax Data)",delimiter:";",raw:`StudentID;Name;Locality;Math;Science
101;Debangshu;Barrackpore;85;90
102;Susmita;Shyamnagar;92;95
103;Swadeep;Ichapur;65;70
104;Tuhina;Naihati;88;85`},{name:"Tab-Separated (TSV Logs)",delimiter:"	",raw:`StudentID	Name	Locality	Math	Science
101	Debangshu	Barrackpore	85	90
102	Susmita	Shyamnagar	92	95
103	Swadeep	Ichapur	65	70
104	Tuhina	Naihati	88	85`}],ue=()=>{const[i,f]=l.useState("csv_studio"),[p,b]=l.useState("part1"),[d,u]=l.useState(0),[o,c]=l.useState(!1),[n,t]=l.useState(!1),a=k.find(s=>s.id===p)||k[0],m=M[d],x=m.raw.trim().split(`
`),g=m.delimiter,h=x[0].split(g),r=x.slice(1).map(s=>s.split(g)),v=n?["Name","Math","Science"]:h,R=n?[h.indexOf("Name"),h.indexOf("Math"),h.indexOf("Science")]:h.map((s,y)=>y);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Module 009_002 • Pandas Essentials"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"Topic 4 • CSV Ingestion"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Reading CSV Files with pd.read_csv()"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master the Swiss Army Knife of tabular ingestion: custom delimiters (",e.jsx("code",{className:"text-teal-300 font-mono",children:"sep"}),"), row indexing (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"index_col"}),"), memory pruning (",e.jsx("code",{className:"text-indigo-300 font-mono",children:"usecols"}),"), datetime parsing, and out-of-core streaming with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"chunksize"}),"."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"csv_studio",label:"Interactive CSV Ingestion Studio",icon:"📄"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(s=>e.jsxs("button",{onClick:()=>f(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${i===s.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:s.icon}),s.label]},s.id))})]}),i==="csv_studio"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsx("h3",{className:"text-xs font-bold text-teal-300 uppercase tracking-wider",children:"1. Select CSV Format / Delimiter:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:M.map((s,y)=>e.jsxs("button",{onClick:()=>u(y),className:`p-3 rounded-xl border text-left transition ${d===y?"bg-teal-500/20 border-teal-400 text-teal-200 shadow-md shadow-teal-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-slate-200",children:s.name}),e.jsxs("div",{className:"text-[10px] text-slate-400 font-mono mt-0.5",children:["Delimiter: ",e.jsx("code",{className:"text-teal-300",children:s.delimiter==="	"?"\\t":s.delimiter})]})]},s.name))}),e.jsxs("div",{className:"flex flex-wrap gap-4 pt-2 border-t border-slate-800 text-xs",children:[e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:o,onChange:s=>c(s.target.checked),className:"accent-teal-500 w-4 h-4 rounded cursor-pointer"}),e.jsx("span",{className:"text-slate-300 font-mono",children:"index_col='StudentID'"})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:s=>t(s.target.checked),className:"accent-teal-500 w-4 h-4 rounded cursor-pointer"}),e.jsx("span",{className:"text-slate-300 font-mono",children:"usecols=['Name', 'Math', 'Science']"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("h4",{className:"text-sm font-bold text-slate-200",children:"Raw CSV File Buffer"}),e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"students.csv"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre overflow-x-auto",children:m.raw}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-teal-300",children:["pd.read_csv('students.csv', sep='",m.delimiter==="	"?"\\t":m.delimiter,"'",o?", index_col='StudentID'":"",n?", usecols=['Name', 'Math', 'Science']":"",")"]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h4",{className:"text-sm font-bold text-teal-300",children:"Parsed Pandas DataFrame"}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-300 font-mono rounded",children:["Shape: (",r.length,", ",v.length-(o&&!n?1:0),")"]})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsx("tr",{className:"text-slate-400 border-b border-slate-800",children:v.map((s,y)=>e.jsx("th",{className:`p-2 ${y===0&&o?"text-cyan-400 font-bold text-left":"text-teal-400 font-bold"}`,children:s},y))})}),e.jsx("tbody",{children:r.map((s,y)=>e.jsx("tr",{className:"border-b border-slate-900 hover:bg-slate-900/60 transition",children:R.map((O,E)=>e.jsx("td",{className:`p-2.5 ${E===0&&o?"text-cyan-300 font-mono font-bold text-left":"text-slate-200 bg-slate-900/40"}`,children:s[O]},E))},y))})]})})]}),e.jsxs("div",{className:"mt-4 p-3 bg-teal-950/30 border border-teal-900/60 rounded-xl text-xs text-teal-200",children:["⚡ Memory Optimization: Loading only required columns with ",e.jsx("code",{className:"text-white font-mono",children:"usecols"})," reduces memory footprint by up to 90% on wide tables!"]})]})]})]}),i==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:k.map(s=>e.jsxs("button",{onClick:()=>b(s.id),className:`p-4 rounded-xl border text-left transition-all ${p===s.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:s.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:s.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:s.summary})]},s.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:a.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:a.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"CSV Ingestion Suite"})]}),e.jsx(_,{fileModule:a.code,title:a.fileName})]})]}),i==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(N,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"In machine learning competitions and real-world jobs, 90% of tabular datasets start life as CSV files. Knowing how to tune pd.read_csv() parameters (like usecols for memory conservation, parse_dates for time series, na_values for dirty sentinel strings, and chunksize for multi-gigabyte files) separates true data professionals from beginners."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(S,{content:pe})]})]}),i==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(w,{questions:xe})})]})},Se=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));export{ge as T,ye as a,_e as b,Ne as c,Se as d};
