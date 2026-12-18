import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{cr as ge,g as K,i as Q,l as E,u as P,y as ee,b4 as fe,p as L,C as B,ba as ye,x as ve,bE as je,q as we,bo as Se,Z as Ne,j as ke,bb as ae,bz as _e,cs as Ce,c1 as J,ct as Te,bG as Ae,br as Me}from"./vendor-icons-DglONwLN.js";const Ie=`"""\r
01_intro_seaborn_basics.py\r
Title: Introduction to Seaborn for Statistical Data Visualization\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import pandas as pd\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: Core Philosophy & Architecture")\r
    print("   Instructor: Sukanta Hui | Location: Barrackpore")\r
    print("=" * 65)\r
\r
    # Seaborn is built on top of Matplotlib and tightly integrated with Pandas DataFrames.\r
    # It automatically handles statistical aggregations (mean, confidence intervals) and legends.\r
\r
    # 1. Create a simulated Barrackpore student dataset\r
    data = {\r
        "Student": ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima", "Abhronila"],\r
        "Study_Hours": [12, 15, 8, 14, 10, 16, 11],\r
        "ML_Score": [88, 95, 72, 91, 79, 98, 84],\r
        "Track": ["Deep Learning", "Data Science", "Web ML", "Data Science", "Web ML", "Deep Learning", "Data Science"]\r
    }\r
    df = pd.DataFrame(data)\r
    print("\\n📊 Student Performance Dataset:")\r
    print(df.to_string(index=False))\r
\r
    # 2. Set high-level Seaborn aesthetic theme\r
    sns.set_theme(style="darkgrid", palette="muted")\r
\r
    # 3. Create a clean scatterplot with hue & size mapping\r
    plt.figure(figsize=(8, 5))\r
    scatter = sns.scatterplot(\r
        data=df,\r
        x="Study_Hours",\r
        y="ML_Score",\r
        hue="Track",\r
        style="Track",\r
        s=150,\r
        alpha=0.9\r
    )\r
\r
    plt.title("Barrackpore Batch: Study Hours vs ML Score (Grouped by Track)", fontsize=13, pad=12)\r
    plt.xlabel("Weekly Study Hours (hrs)", fontsize=11)\r
    plt.ylabel("Machine Learning Score (/100)", fontsize=11)\r
    \r
    print("\\n✨ Seaborn plotted scatter with automatic category legend mapping!")\r
    plt.tight_layout()\r
    # plt.show() # Uncomment in local GUI environment\r
\r
if __name__ == "__main__":\r
    main()\r
`,De=`"""\r
02_dataset_loading_tips.py\r
Title: Exploring Built-in Seaborn Datasets\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import pandas as pd\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Built-in Datasets & DataFrame Feeding")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep, Tuhina")\r
    print("=" * 65)\r
\r
    # Seaborn comes with popular toy datasets via sns.load_dataset()\r
    dataset_names = sns.get_dataset_names()\r
    print(f"\\n📦 Seaborn provides {len(dataset_names)} built-in datasets for quick prototyping.")\r
    print(f"Sample datasets: {dataset_names[:10]} ...")\r
\r
    # Let's inspect the famous 'tips' dataset\r
    print("\\nLoading 'tips' dataset:")\r
    tips = sns.load_dataset("tips")\r
    print(tips.head(6))\r
    print(f"\\nShape of tips dataset: {tips.shape}")\r
    print("\\nSummary Statistics:")\r
    print(tips.describe())\r
\r
    # Notice how seamlessly Seaborn consumes pandas Column Names directly as strings!\r
    print("\\n💡 Key Insight: Unlike Matplotlib which requires x=df['total_bill'],")\r
    print("   Seaborn takes data=df, x='total_bill', y='tip', hue='smoker'.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ee=`"""\r
03_seaborn_figure_styles.py\r
Title: Comparison of Seaborn Themes and Aesthetic Defaults\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Exploring Pre-packaged Styles & Contexts")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # 5 built-in themes: darkgrid (default), whitegrid, dark, white, ticks\r
    styles = ["darkgrid", "whitegrid", "dark", "white", "ticks"]\r
    \r
    # Generate synthetic regression wave data\r
    np.random.seed(42)\r
    x = np.linspace(0, 10, 50)\r
    y = np.sin(x) + np.random.normal(0, 0.2, 50)\r
\r
    print("Iterating through standard Seaborn themes:")\r
    for style in styles:\r
        sns.set_theme(style=style)\r
        fig, ax = plt.subplots(figsize=(6, 3))\r
        sns.lineplot(x=x, y=y, ax=ax, color="#4f46e5", lw=2)\r
        ax.set_title(f"Theme: sns.set_theme(style='{style}')", fontsize=11)\r
        plt.tight_layout()\r
        print(f" -> Rendered preview with style='{style}' successfully.")\r
        plt.close(fig)\r
\r
    print("\\n💡 Sukanta Hui's Advice: 'darkgrid' and 'whitegrid' are best for ML feature charts!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ie=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 0 - INTRODUCTION TO SEABORN\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SEABORN?\r
--------------------------------------------------------------------------------\r
- Seaborn is a Python data visualization library based on Matplotlib.\r
- It provides a high-level, declarative interface for drawing attractive and \r
  informative statistical graphics.\r
- While Matplotlib gives low-level imperative control over every pixel and tick,\r
  Seaborn is designed specifically for exploring and understanding complex \r
  statistical datasets.\r
\r
2. CORE ADVANTAGES OVER RAW MATPLOTLIB:\r
--------------------------------------------------------------------------------\r
a) DataFrame-Centric Syntax:\r
   - Pass DataFrames directly (data=df) and specify column names as strings \r
     (x="age", y="salary", hue="gender").\r
b) Built-in Statistical Aggregation:\r
   - Automatically computes means, medians, confidence intervals (95% bootstrap CI),\r
     and kernel density estimations (KDE).\r
c) Multi-dimensional Visual Encoding:\r
   - Enables instant grouping using color ('hue'), marker symbols ('style'), \r
     and point sizes ('size') without complex loops.\r
d) Publication-Quality Defaults:\r
   - Includes modern palettes, subtle grids, and aesthetic typography out-of-the-box.\r
\r
3. ARCHITECTURAL HIERARCHY:\r
--------------------------------------------------------------------------------\r
- Top Level: Figure-level functions (sns.relplot, sns.catplot, sns.displot, sns.pairplot)\r
  -> Manage their own Multi-Facet Figure (FacetGrid / PairGrid).\r
- Lower Level: Axes-level functions (sns.scatterplot, sns.boxplot, sns.histplot, sns.heatmap)\r
  -> Draw directly onto a specific Matplotlib \`ax\` (compatible with plt.subplots).\r
\r
4. BARRACKPORE BATCH MEMORY TIP:\r
--------------------------------------------------------------------------------\r
"Matplotlib builds the engine and chassis; Seaborn adds the luxury interior, \r
GPS navigation, and automatic transmission for statistical data scientists!"\r
`,G=[{id:1,question:"Which foundational library is Seaborn directly built on top of?",options:["PyTorch","Matplotlib","TensorFlow","Scipy Engine only"],correctAnswer:1,explanation:"Seaborn is built directly on top of Matplotlib and integrates closely with Pandas data structures."},{id:2,question:"What is a primary advantage of Seaborn when working with Pandas DataFrames?",options:["It requires converting DataFrames to C++ structs first","It allows passing the DataFrame via data=df and column names as strings","It only accepts 1D Python tuples","It replaces Pandas completely as a database engine"],correctAnswer:1,explanation:"Seaborn is DataFrame-aware, allowing you to pass `data=df` and specify column names as strings for x, y, hue, etc."},{id:3,question:"In Seaborn, what parameter is used to split and color data points by a categorical group column?",options:["color_group","hue","split_by","category_color"],correctAnswer:1,explanation:"The `hue` parameter in Seaborn automatically groups and colors data points based on a categorical or continuous column, complete with auto-generated legends."},{id:4,question:"What is the difference between Figure-level functions (like relplot) and Axes-level functions (like scatterplot)?",options:["Figure-level functions can manage multiple subplots/facets automatically, while Axes-level functions draw onto a single Matplotlib Axes","Axes-level functions only work with 3D graphics","Figure-level functions cannot show legends","There is no difference between them"],correctAnswer:0,explanation:"Figure-level functions (relplot, catplot, displot) wrap FacetGrid and manage the entire figure, while Axes-level functions (scatterplot, barplot) draw onto a provided `ax`."}],Pe=[{name:"Debangshu",hours:12,score:88,track:"Deep Learning",gender:"Male"},{name:"Susmita",hours:15,score:95,track:"Data Science",gender:"Female"},{name:"Swadeep",hours:8,score:72,track:"Web ML",gender:"Male"},{name:"Tuhina",hours:14,score:91,track:"Data Science",gender:"Female"},{name:"Sachin",hours:10,score:79,track:"Web ML",gender:"Male"},{name:"Mahima",hours:16,score:98,track:"Deep Learning",gender:"Female"},{name:"Abhronila",hours:11,score:84,track:"Data Science",gender:"Female"}],oe={"Deep Learning":"#ec4899","Data Science":"#3b82f6","Web ML":"#10b981"},le={Male:"#06b6d4",Female:"#f43f5e"};function Le(){const[p,z]=o.useState("interactive"),[w,H]=o.useState(0),[m,k]=o.useState(!1),[d,W]=o.useState("darkgrid"),[x,D]=o.useState("track"),[g,O]=o.useState(10),[f,T]=o.useState(null),[h,_]=o.useState({}),[S,I]=o.useState(!1),r=[{name:"01_intro_seaborn_basics.py",code:Ie},{name:"02_dataset_loading_tips.py",code:De},{name:"03_seaborn_figure_styles.py",code:Ee}],b=s=>{navigator.clipboard.writeText(s),k(!0),setTimeout(()=>k(!1),2e3)},n=(s,l)=>{S||_(c=>({...c,[s]:l}))},i=()=>{let s=0;return G.forEach(l=>{h[l.id]===l.correctAnswer&&s++}),s},t=(()=>{switch(d){case"darkgrid":return{bg:"#0f172a",grid:"#334155",text:"#e2e8f0"};case"whitegrid":return{bg:"#ffffff",grid:"#e2e8f0",text:"#1e293b"};case"dark":return{bg:"#090d16",grid:"transparent",text:"#e2e8f0"};case"white":case"ticks":return{bg:"#f8fafc",grid:"transparent",text:"#1e293b"};default:return{bg:"#0f172a",grid:"#334155",text:"#e2e8f0"}}})();return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-indigo-950 via-slate-900 to-cyan-950 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ge,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 0"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Introduction to Seaborn"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Master statistical data visualization in Python. Explore high-level DataFrame integration, declarative aesthetic styling, and multidimensional visual encodings."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono self-start md:self-auto",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Visual Studio",icon:K},{id:"code",label:"Python Code Lab",icon:Q},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:P}].map(s=>{const l=s.icon,c=p===s.id;return e.jsxs("button",{onClick:()=>z(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${c?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(l,{className:"w-4 h-4"}),s.label]},s.id)})})]}),p==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(ee,{className:"w-4 h-4"}),e.jsx("span",{children:"Seaborn Parameters & Theme"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("label",{className:"text-xs font-medium text-slate-300 flex items-center justify-between",children:[e.jsx("span",{children:"sns.set_theme(style)"}),e.jsx("span",{className:"font-mono text-indigo-400",children:d})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["darkgrid","whitegrid","dark","white"].map(s=>e.jsx("button",{onClick:()=>W(s),className:`px-3 py-2 rounded-lg text-xs font-mono transition-all ${d===s?"bg-indigo-600 text-white border border-indigo-400":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:s},s))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("label",{className:"text-xs font-medium text-slate-300 flex items-center justify-between",children:[e.jsx("span",{children:"Hue Category (hue=...)"}),e.jsx("span",{className:"font-mono text-cyan-400",children:x})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>D("track"),className:`px-3 py-2 rounded-lg text-xs font-mono transition-all ${x==="track"?"bg-cyan-600 text-white border border-cyan-400":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"Track (3 classes)"}),e.jsx("button",{onClick:()=>D("gender"),className:`px-3 py-2 rounded-lg text-xs font-mono transition-all ${x==="gender"?"bg-cyan-600 text-white border border-cyan-400":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"Gender (2 classes)"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("label",{className:"text-xs font-medium text-slate-300 flex items-center justify-between",children:[e.jsx("span",{children:"Marker Size (s=...)"}),e.jsxs("span",{className:"font-mono text-amber-400",children:[g,"px"]})]}),e.jsx("input",{type:"range",min:"6",max:"16",step:"1",value:g,onChange:s=>O(Number(s.target.value)),className:"w-full accent-indigo-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-indigo-400 font-semibold mb-1",children:"# Live Seaborn Code:"}),e.jsxs("div",{className:"text-emerald-400",children:['sns.set_theme(style="',d,'")']}),e.jsx("div",{className:"text-indigo-300",children:"sns.scatterplot("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"data=df,"}),e.jsx("div",{className:"pl-3 text-slate-400",children:'x="Study_Hours",'}),e.jsx("div",{className:"pl-3 text-slate-400",children:'y="ML_Score",'}),e.jsxs("div",{className:"pl-3 text-cyan-300",children:['hue="',x,'",']}),e.jsxs("div",{className:"pl-3 text-amber-300",children:["s=",g*15]}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(fe,{className:"w-4 h-4 text-indigo-400"}),"Live SVG Rendering: sns.scatterplot()"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Dataset: Barrackpore Batch 2026"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 flex justify-center items-center overflow-x-auto",style:{backgroundColor:t.bg},children:e.jsxs("svg",{width:"520",height:"320",viewBox:"0 0 520 320",className:"max-w-full",children:[t.grid!=="transparent"&&e.jsxs(e.Fragment,{children:[[60,140,220,300,380,460].map(s=>e.jsx("line",{x1:s,y1:"30",x2:s,y2:"260",stroke:t.grid,strokeWidth:"1",strokeDasharray:"3 3"},`vg-${s}`)),[60,110,160,210,260].map(s=>e.jsx("line",{x1:"50",y1:s,x2:"470",y2:s,stroke:t.grid,strokeWidth:"1",strokeDasharray:"3 3"},`hg-${s}`))]}),e.jsx("line",{x1:"50",y1:"260",x2:"470",y2:"260",stroke:t.text,strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"260",stroke:t.text,strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"264",fill:t.text,fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"60"}),e.jsx("text",{x:"40",y:"214",fill:t.text,fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"70"}),e.jsx("text",{x:"40",y:"164",fill:t.text,fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"80"}),e.jsx("text",{x:"40",y:"114",fill:t.text,fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"90"}),e.jsx("text",{x:"40",y:"64",fill:t.text,fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"100"}),e.jsx("text",{x:"60",y:"278",fill:t.text,fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"6h"}),e.jsx("text",{x:"140",y:"278",fill:t.text,fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"8h"}),e.jsx("text",{x:"220",y:"278",fill:t.text,fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"10h"}),e.jsx("text",{x:"300",y:"278",fill:t.text,fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"12h"}),e.jsx("text",{x:"380",y:"278",fill:t.text,fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"14h"}),e.jsx("text",{x:"460",y:"278",fill:t.text,fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"16h"}),e.jsx("text",{x:"260",y:"305",fill:t.text,fontSize:"11",fontWeight:"600",textAnchor:"middle",children:"Study Hours / Week"}),e.jsx("text",{x:"-145",y:"20",fill:t.text,fontSize:"11",fontWeight:"600",textAnchor:"middle",transform:"rotate(-90)",children:"ML Score (/100)"}),Pe.map((s,l)=>{const c=60+(s.hours-6)/11*410,v=260-(s.score-60)/40*200,N=x==="track"?oe[s.track]:le[s.gender];return e.jsxs("g",{className:"cursor-pointer transition-transform duration-150",onMouseEnter:()=>T(s),onMouseLeave:()=>T(null),children:[e.jsx("circle",{cx:c,cy:v,r:g,fill:N,stroke:"#ffffff",strokeWidth:"1.5",opacity:"0.9"}),e.jsx("text",{x:c,y:v-g-4,fill:t.text,fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:s.name})]},l)})]})}),e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Legend:"}),x==="track"?Object.entries(oe).map(([s,l])=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full",style:{backgroundColor:l}}),e.jsx("span",{className:"text-slate-300",children:s})]},s)):Object.entries(le).map(([s,l])=>e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full",style:{backgroundColor:l}}),e.jsx("span",{className:"text-slate-300",children:s})]},s))]}),f?e.jsxs("div",{className:"text-cyan-400 font-mono",children:["🎓 ",f.name,": ",f.hours," hrs -> Score ",f.score," (",f[x],")"]}):e.jsx("div",{className:"text-slate-500 italic",children:"Hover any student dot to inspect properties"})]})]})]}),p==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((s,l)=>e.jsx("button",{onClick:()=>H(l),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===l?"bg-indigo-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:s.name},s.name))}),e.jsxs("button",{onClick:()=>b(r[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed max-h-[480px]",children:r[w].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 0 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>b(ie),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ie})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 0 Knowledge Assessment (4 Questions)"})]}),S&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold",children:["Score: ",i()," / ",G.length]})]}),e.jsx("div",{className:"space-y-6",children:G.map((s,l)=>{const c=h[s.id],v=c===s.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[l+1,". ",s.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:s.options.map((N,C)=>{const A=c===C;let $="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return S?C===s.correctAnswer?$="bg-emerald-950/70 border-emerald-500 text-emerald-300":A&&($="bg-rose-950/70 border-rose-500 text-rose-300"):A&&($="bg-indigo-600/30 border-indigo-500 text-indigo-200"),e.jsx("button",{onClick:()=>n(s.id,C),className:`p-3 rounded-lg border text-left text-xs transition-all ${$}`,children:N},C)})}),S&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${v?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:v?"✓ Correct: ":"✗ Incorrect: "}),s.explanation]})]},s.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),I(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>I(!0),disabled:Object.keys(h).length<G.length,className:"px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const st=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"})),Be=`"""\r
01_pip_install_seaborn.py\r
Title: Installing Seaborn and Managing Dependencies\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import sys\r
import subprocess\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: Installation & Environment Setup")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    print("\\n📦 Recommended Terminal Commands for Python/Jupyter environments:")\r
    print("   $ pip install seaborn")\r
    print("   or in Conda:")\r
    print("   $ conda install seaborn -c conda-forge")\r
\r
    # In modern virtual environments (pip / conda), seaborn brings:\r
    # - numpy\r
    # - pandas\r
    # - matplotlib\r
    # - scipy\r
    print("\\n🔗 Core Dependencies automatically resolved by Seaborn:")\r
    deps = ["matplotlib", "pandas", "numpy", "scipy"]\r
    for d in deps:\r
        print(f"   [+] {d}")\r
\r
    print("\\n💡 Verification Check:")\r
    try:\r
        import seaborn as sns\r
        print(f"   ✓ Seaborn is successfully installed! Version: {sns.__version__}")\r
    except ImportError:\r
        print("   ✗ Seaborn is not installed in the current environment.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ze=`"""\r
02_standard_imports.py\r
Title: Standard Data Science Import Conventions\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import matplotlib.pyplot as plt\r
import seaborn as sns\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: The Standard 4-Horsemen Imports")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # In every Machine Learning project or Kaggle notebook,\r
    # the following 4 lines are virtually ubiquitous:\r
    print("""\r
    # --- Standard ML Data Science Visualization Suite ---\r
    import numpy as np\r
    import pandas as pd\r
    import matplotlib.pyplot as plt\r
    import seaborn as sns\r
    """)\r
\r
    # Alias convention:\r
    # seaborn -> sns (named after fictional TV character Samuel Norman Seaborn from The West Wing)\r
    print("🔍 Why is seaborn aliased as 'sns'?")\r
    print("   Trivia: Named playfully after 'Sam Norman Seaborn' from the TV series 'The West Wing'.")\r
\r
    # Applying standard theme immediately after import\r
    sns.set_theme(style="whitegrid", palette="tab10")\r
    print("   ✓ Set global seaborn theme with sns.set_theme(style='whitegrid').")\r
\r
if __name__ == "__main__":\r
    main()\r
`,He=`"""\r
03_version_and_deps_check.py\r
Title: Inspecting Seaborn Version, Configuration & Backend\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Environment & Dependency Diagnostics")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    print(f"📦 Python Environment Library Versions:")\r
    print(f"   • Seaborn    : {sns.__version__}")\r
    print(f"   • Matplotlib  : {matplotlib.__version__}")\r
    print(f"   • Pandas      : {pd.__version__}")\r
    print(f"   • NumPy       : {np.__version__}")\r
\r
    # Note on Seaborn >= 0.12 new objects interface\r
    print("\\n💡 Version Note: Seaborn >= 0.12 introduced the new \`seaborn.objects\` declarative API (so.Plot).")\r
    print("   Both the classic functional API (sns.scatterplot) and objects API coexist peacefully!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,de=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 1 - INSTALLING AND IMPORTING SEABORN\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. INSTALLATION METHODS:\r
--------------------------------------------------------------------------------\r
- Standard Pip Installation:\r
    $ pip install seaborn\r
- Anaconda / Miniconda Installation:\r
    $ conda install seaborn -c conda-forge\r
- Installing in Jupyter Notebook cell directly:\r
    !pip install seaborn\r
\r
2. DEPENDENCY ECOSYSTEM:\r
--------------------------------------------------------------------------------\r
Seaborn depends on four foundational numerical/scientific packages:\r
1. NumPy (>= 1.17) - Multi-dimensional array calculations\r
2. SciPy (>= 1.3) - Kernel density estimations & statistical fits\r
3. Pandas (>= 0.25) - DataFrame manipulation and index handling\r
4. Matplotlib (>= 3.1) - The low-level rendering canvas and graphics backend\r
\r
3. IMPORT CONVENTIONS:\r
--------------------------------------------------------------------------------\r
In standard data science pipelines:\r
    import numpy as np\r
    import pandas as pd\r
    import matplotlib.pyplot as plt\r
    import seaborn as sns\r
\r
Why 'sns'?\r
Named as an easter egg after Samuel Norman Seaborn (a character in 'The West Wing').\r
\r
4. MODERN CONFIGURATION (Seaborn >= 0.11):\r
--------------------------------------------------------------------------------\r
Use \`sns.set_theme()\` instead of the older deprecated \`sns.set()\`:\r
    sns.set_theme(\r
        context="notebook",  # 'paper', 'notebook', 'talk', 'poster'\r
        style="darkgrid",    # 'darkgrid', 'whitegrid', 'dark', 'white', 'ticks'\r
        palette="deep",      # 'deep', 'muted', 'pastel', 'bright', 'dark', 'colorblind'\r
        font="sans-serif"\r
    )\r
`,q=[{id:1,question:"What is the standard terminal command to install Seaborn using pip?",options:["pip install py-seaborn","pip install seaborn","pip install statistical-seaborn","pip download sns"],correctAnswer:1,explanation:"`pip install seaborn` is the standard command to install Seaborn from PyPI."},{id:2,question:"What is the universal alias convention for importing Seaborn in Python?",options:["import seaborn as sb","import seaborn as sea","import seaborn as sns","import seaborn as sn"],correctAnswer:2,explanation:"`import seaborn as sns` is the universally accepted community standard convention."},{id:3,question:"Which modern function replaced the older deprecated `sns.set()` to configure global aesthetics?",options:["sns.apply_config()","sns.set_theme()","sns.configure_all()","sns.init_styles()"],correctAnswer:1,explanation:"`sns.set_theme()` is the modern API function introduced to configure global themes, styles, and color palettes."},{id:4,question:"Which of the following is NOT an automatic core dependency of Seaborn?",options:["pandas","matplotlib","scipy","django"],correctAnswer:3,explanation:"Django is a web framework; Seaborn depends on NumPy, SciPy, Pandas, and Matplotlib."}],ce=[{name:"numpy",version:">= 1.17",role:"High-performance N-dimensional array processing and linear algebra",color:"#38bdf8"},{name:"scipy",version:">= 1.3",role:"Kernel density estimations, statistical fits, and matrix math",color:"#818cf8"},{name:"pandas",version:">= 0.25",role:"Tabular DataFrame ingestion, indexing, and groupby operations",color:"#34d399"},{name:"matplotlib",version:">= 3.1",role:"Underlying graphical canvas, rendering backend, and Figure/Axes primitives",color:"#f472b6"}];function We(){const[p,z]=o.useState("interactive"),[w,H]=o.useState(0),[m,k]=o.useState(!1),[d,W]=o.useState("pip"),[x,D]=o.useState("notebook"),[g,O]=o.useState("darkgrid"),[f,T]=o.useState(ce[0]),[h,_]=o.useState({}),[S,I]=o.useState(!1),r=[{name:"01_pip_install_seaborn.py",code:Be},{name:"02_standard_imports.py",code:ze},{name:"03_version_and_deps_check.py",code:He}],b=t=>{navigator.clipboard.writeText(t),k(!0),setTimeout(()=>k(!1),2e3)},n=(t,s)=>{S||_(l=>({...l,[t]:s}))},i=()=>{let t=0;return q.forEach(s=>{h[s.id]===s.correctAnswer&&t++}),t},y={pip:"$ pip install seaborn",conda:"$ conda install seaborn -c conda-forge",poetry:"$ poetry add seaborn",pipenv:"$ pipenv install seaborn"};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ye,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 1"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Installing & Importing Seaborn"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Set up your Python data science environment. Understand pip/conda packages, dependency tree resolution, and modern import configurations."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Setup Simulator & Stack",icon:K},{id:"code",label:"Python Code Lab",icon:Q},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:P}].map(t=>{const s=t.icon,l=p===t.id;return e.jsxs("button",{onClick:()=>z(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${l?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(s,{className:"w-4 h-4"}),t.label]},t.id)})})]}),p==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(ve,{className:"w-4 h-4"}),e.jsx("span",{children:"Package Manager Selection"})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["pip","conda","poetry","pipenv"].map(t=>e.jsx("button",{onClick:()=>W(t),className:`px-3 py-2 rounded-lg text-xs font-mono uppercase transition-all ${d===t?"bg-blue-600 text-white border border-blue-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:t},t))}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-1.5 pb-2 border-b border-slate-800 text-slate-500 text-[10px] font-mono",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"}),e.jsx("span",{className:"ml-2 text-slate-400",children:"bash terminal"})]}),e.jsx("div",{className:"font-mono text-xs text-emerald-400",children:y[d]}),e.jsx("div",{className:"text-[11px] text-slate-500 font-mono",children:"Successfully installed seaborn-0.13.2 pandas-2.2.0 matplotlib-3.8.3"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 font-mono text-xs text-slate-300",children:[e.jsx("div",{className:"text-blue-400 font-semibold text-[11px]",children:"# Python Import Template:"}),e.jsx("div",{className:"text-slate-400",children:"import numpy as np"}),e.jsx("div",{className:"text-slate-400",children:"import pandas as pd"}),e.jsx("div",{className:"text-slate-400",children:"import matplotlib.pyplot as plt"}),e.jsx("div",{className:"text-cyan-300 font-bold",children:"import seaborn as sns"}),e.jsxs("div",{className:"pt-2 text-indigo-300",children:['sns.set_theme(style="',g,'")']})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(je,{className:"w-4 h-4 text-blue-400"}),"Seaborn Dependency Architecture Tree"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Layer 1 Ecosystem"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:ce.map(t=>{const s=f.name===t.name;return e.jsxs("div",{onClick:()=>T(t),className:`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${s?"bg-slate-950 border-blue-500 shadow-md shadow-blue-500/10":"bg-slate-950/60 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-3 h-3 rounded-full",style:{backgroundColor:t.color}}),e.jsx("span",{className:"font-mono text-sm font-bold text-white",children:t.name})]}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700",children:t.version})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-2 leading-relaxed",children:t.role})]},t.name)})}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(we,{className:"w-5 h-5 text-blue-400"}),e.jsxs("div",{children:[e.jsxs("div",{className:"text-xs font-semibold text-white",children:["Integration Focus: ",e.jsx("span",{className:"font-mono text-blue-400",children:f.name})]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Seaborn delegates data management to Pandas and visual layout rendering to Matplotlib."})]})]}),e.jsx("div",{className:"hidden sm:block text-xs font-mono text-emerald-400",children:"Status: Ready ✓"})]})]})]}),p==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((t,s)=>e.jsx("button",{onClick:()=>H(s),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===s?"bg-blue-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},t.name))}),e.jsxs("button",{onClick:()=>b(r[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-[480px]",children:r[w].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 1 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>b(de),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:de})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 1 Knowledge Assessment (4 Questions)"})]}),S&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-semibold",children:["Score: ",i()," / ",q.length]})]}),e.jsx("div",{className:"space-y-6",children:q.map((t,s)=>{const l=h[t.id],c=l===t.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[s+1,". ",t.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:t.options.map((v,N)=>{const C=l===N;let A="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return S?N===t.correctAnswer?A="bg-emerald-950/70 border-emerald-500 text-emerald-300":C&&(A="bg-rose-950/70 border-rose-500 text-rose-300"):C&&(A="bg-blue-600/30 border-blue-500 text-blue-200"),e.jsx("button",{onClick:()=>n(t.id,N),className:`p-3 rounded-lg border text-left text-xs transition-all ${A}`,children:v},N)})}),S&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${c?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:c?"✓ Correct: ":"✗ Incorrect: "}),t.explanation]})]},t.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),I(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>I(!0),disabled:Object.keys(h).length<q.length,className:"px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const rt=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"})),Oe=`"""\r
01_matplotlib_vs_seaborn_syntax.py\r
Title: Code Complexity Comparison: Matplotlib vs Seaborn\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import matplotlib.pyplot as plt\r
import seaborn as sns\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: Side-by-Side Syntax Comparison")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Sachin")\r
    print("=" * 65)\r
\r
    # Synthetic student data\r
    df = pd.DataFrame({\r
        "Hours": [5, 7, 9, 11, 13, 15, 17],\r
        "Score": [52, 64, 73, 85, 89, 94, 98],\r
        "Department": ["CS", "ECE", "CS", "IT", "ECE", "CS", "IT"]\r
    })\r
\r
    print("Task: Plot a multi-group colored scatter plot with legend.\\n")\r
\r
    print("--- [METHOD 1: RAW MATPLOTLIB] ---")\r
    print("""\r
    # Matplotlib requires manual category grouping, loops, and color management:\r
    fig, ax = plt.subplots()\r
    colors = {'CS': 'red', 'ECE': 'blue', 'IT': 'green'}\r
    for dept, group in df.groupby('Department'):\r
        ax.scatter(group['Hours'], group['Score'], label=dept, color=colors[dept], s=100)\r
    ax.set_xlabel('Hours')\r
    ax.set_ylabel('Score')\r
    ax.set_title('Matplotlib Multi-group Scatter')\r
    ax.legend()\r
    """)\r
\r
    print("--- [METHOD 2: SEABORN] ---")\r
    print("""\r
    # Seaborn does everything in a single declarative line:\r
    sns.scatterplot(data=df, x='Hours', y='Score', hue='Department', s=100)\r
    plt.title('Seaborn Multi-group Scatter')\r
    """)\r
\r
    print("💡 Summary: 10 lines of imperative Matplotlib code -> 1 line of declarative Seaborn!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Fe=`"""\r
02_default_aesthetics_diff.py\r
Title: Visual Defaults and Statistical Inferences\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import matplotlib.pyplot as plt\r
import seaborn as sns\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Statistical Inferences Built-in")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # In Matplotlib:\r
    # Creating a bar chart with 95% bootstrap confidence intervals requires writing\r
    # custom numpy bootstrap loops and errorbar formatting.\r
\r
    # In Seaborn:\r
    # sns.barplot() automatically computes the mean and bootstraps 95% CI error bars!\r
    tips = sns.load_dataset("tips")\r
\r
    print("\\nDataset: Restaurant Tips Sample")\r
    print(tips[["day", "total_bill"]].head(5))\r
\r
    print("\\nExecuting sns.barplot(data=tips, x='day', y='total_bill'):")\r
    print("Seaborn automatically performs:")\r
    print(" 1. Grouping by 'day'")\r
    print(" 2. Computing mean(total_bill) per day")\r
    print(" 3. Computing 1000-sample bootstrap confidence intervals for error bars")\r
    print(" 4. Beautifully formatting categorical x-ticks")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Re=`"""\r
03_combining_plt_and_sns.py\r
Title: Symbiotic Power: Combining Matplotlib Axes with Seaborn Plots\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import matplotlib.pyplot as plt\r
import seaborn as sns\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Matplotlib & Seaborn Hybrid Workflows")\r
    print("   Instructor: Sukanta Hui | Students: Swadeep, Tuhina, Sachin")\r
    print("=" * 65)\r
\r
    # Professional workflow:\r
    # 1. Create subplots grid using Matplotlib: plt.subplots()\r
    # 2. Draw statistical graphics using Seaborn passing ax=ax[i]\r
    # 3. Fine-tune annotations, spines, limits using Matplotlib methods!\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(10, 4))\r
\r
    # Ax 1: Seaborn KDE\r
    data_x = np.random.normal(loc=50, scale=10, size=200)\r
    sns.kdeplot(data_x, ax=axes[0], fill=True, color="#6366f1")\r
    axes[0].set_title("Axes 0: Seaborn KDE + Matplotlib Ax")\r
    axes[0].axvline(50, color="red", linestyle="--", label="Mean=50")\r
    axes[0].legend()\r
\r
    # Ax 2: Seaborn Boxplot\r
    sns.boxplot(y=data_x, ax=axes[1], color="#a855f7")\r
    axes[1].set_title("Axes 1: Seaborn Boxplot")\r
\r
    plt.tight_layout()\r
    print("✓ Successfully rendered 2-panel hybrid Matplotlib + Seaborn visualization.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,pe=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 2 - SEABORN VS MATPLOTLIB\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. FEATURE COMPARISON MATRIX:\r
--------------------------------------------------------------------------------\r
Feature               | Matplotlib                       | Seaborn\r
----------------------|----------------------------------|------------------------------\r
Paradigm              | Imperative (How to draw)         | Declarative (What to show)\r
DataFrame Integration | Manual (df['col'] slicing)       | Direct (data=df, x='col')\r
Multi-group Coloring  | Manual loops + dictionary maps   | Built-in (hue='category')\r
Statistical Computations| Manual (mean, std, error bars)  | Automatic (CIs, KDEs, Medians)\r
Default Themes        | Basic, high-contrast, stark     | Modern, muted, publication-ready\r
Multi-plot Faceting   | Manual nested subplot loops      | Automated (FacetGrid, PairGrid)\r
Customization Granularity| Infinite pixel-level control   | High-level with Matplotlib access\r
\r
2. WHEN TO USE WHICH?\r
--------------------------------------------------------------------------------\r
- Use Seaborn when:\r
  * Performing Exploratory Data Analysis (EDA).\r
  * Comparing statistical distributions across categories.\r
  * Visualizing correlation matrices (heatmaps) or pairwise relations (pairplots).\r
  * Grouping points by multiple categorical dimensions (hue, style, size).\r
\r
- Use Raw Matplotlib when:\r
  * Creating highly custom scientific layouts, custom canvas geometries, or CAD diagrams.\r
  * Drawing arbitrary geometric primitives (patches, custom arrows, bespoke polygons).\r
  * Plotting domain-specific non-statistical diagrams (e.g. circuit schematics, physics models).\r
\r
3. THE BEST OF BOTH WORLDS: THE HYBRID PATTERN\r
--------------------------------------------------------------------------------\r
Never think of them as competitors; Seaborn uses Matplotlib under the hood!\r
Pattern:\r
    fig, axes = plt.subplots(1, 2, figsize=(10, 4))\r
    sns.scatterplot(data=df, x='age', y='salary', hue='dept', ax=axes[0])\r
    sns.kdeplot(data=df, x='salary', hue='dept', fill=True, ax=axes[1])\r
    # Fine-tune with Matplotlib methods:\r
    axes[0].set_ylim(0, 100000)\r
    plt.tight_layout()\r
`,U=[{id:1,question:"How does the coding paradigm differ between Matplotlib and Seaborn?",options:["Matplotlib is purely functional, while Seaborn is purely assembly language","Matplotlib is imperative (telling step-by-step how to draw), while Seaborn is declarative (stating what statistical graphic to show)","Matplotlib only works on web servers, while Seaborn works on GPUs","There is no paradigm difference"],correctAnswer:1,explanation:"Matplotlib follows an imperative paradigm requiring low-level geometry commands, whereas Seaborn follows a declarative high-level paradigm."},{id:2,question:"When plotting categorical groups in Matplotlib vs Seaborn, what must you do in Matplotlib?",options:["Nothing, Matplotlib automatically creates legends and color groups by default","Manually split/loop over DataFrame groups and create individual scatter calls with custom color dictionaries","Recompile Python with C flags","Matplotlib cannot plot multiple groups"],correctAnswer:1,explanation:"In Matplotlib, multi-group categorization requires manual `groupby` loops, manual color mapping, and explicit legend calls. Seaborn simplifies this to `hue='group'`."},{id:3,question:"How do you render a Seaborn plot onto an existing Matplotlib Axes object `ax`?",options:["Pass ax=ax into the Seaborn plotting function","Call sns.render_to(ax)","Pass canvas=ax","It is impossible to combine Matplotlib axes with Seaborn"],correctAnswer:0,explanation:"Most Seaborn axes-level functions accept an `ax=...` argument allowing seamless embedding into Matplotlib `plt.subplots()` grids."},{id:4,question:"What statistical feature does `sns.barplot()` calculate automatically that raw `plt.bar()` does not?",options:["Mean aggregation and bootstrap confidence intervals","Eigenvalue decomposition","Linear regression coefficients","Fourier transform spectra"],correctAnswer:0,explanation:"`sns.barplot()` automatically calculates category means and computes 95% bootstrap confidence intervals for error bars."}],$e=[{dept:"CS",avgScore:88,ciLow:83,ciHigh:93,color:"#3b82f6"},{dept:"ECE",avgScore:78,ciLow:71,ciHigh:85,color:"#10b981"},{dept:"IT",avgScore:84,ciLow:79,ciHigh:89,color:"#f59e0b"}];function Ke(){const[p,z]=o.useState("interactive"),[w,H]=o.useState(0),[m,k]=o.useState(!1),[d,W]=o.useState("seaborn"),[x,D]=o.useState(!0),[g,O]=o.useState({}),[f,T]=o.useState(!1),h=[{name:"01_matplotlib_vs_seaborn_syntax.py",code:Oe},{name:"02_default_aesthetics_diff.py",code:Fe},{name:"03_combining_plt_and_sns.py",code:Re}],_=r=>{navigator.clipboard.writeText(r),k(!0),setTimeout(()=>k(!1),2e3)},S=(r,b)=>{f||O(n=>({...n,[r]:b}))},I=()=>{let r=0;return U.forEach(b=>{g[b.id]===b.correctAnswer&&r++}),r};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-violet-950 via-slate-900 to-indigo-950 border border-violet-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-violet-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(Se,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 2"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Seaborn vs Matplotlib"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Compare imperative low-level primitives against declarative statistical abstractions. Understand when to use pure Matplotlib, Seaborn, or the hybrid pattern."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Side-by-Side Comparator",icon:K},{id:"code",label:"Python Code Lab",icon:Q},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:P}].map(r=>{const b=r.icon,n=p===r.id;return e.jsxs("button",{onClick:()=>z(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${n?"bg-violet-600 text-white shadow-lg shadow-violet-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(b,{className:"w-4 h-4"}),r.label]},r.id)})})]}),p==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-violet-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(Ne,{className:"w-4 h-4"}),e.jsx("span",{children:"Select Architecture Paradigm"})]}),e.jsx("div",{className:"space-y-2",children:[{id:"matplotlib",label:"Raw Matplotlib (Imperative)",desc:"10+ lines of explicit loops & mappings"},{id:"seaborn",label:"Seaborn (Declarative)",desc:"1 line with auto CI errorbars & palettes"},{id:"hybrid",label:"Hybrid Subplots (Recommended)",desc:"Matplotlib Grid + Seaborn Statistics"}].map(r=>e.jsxs("div",{onClick:()=>W(r.id),className:`p-3.5 rounded-xl border cursor-pointer transition-all ${d===r.id?"bg-violet-950/60 border-violet-500 shadow-md shadow-violet-500/10":"bg-slate-950 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"font-semibold text-xs text-white flex items-center justify-between",children:[e.jsx("span",{children:r.label}),d===r.id&&e.jsx(ke,{className:"w-3.5 h-3.5 text-violet-400"})]}),e.jsx("p",{className:"text-[11px] text-slate-400 mt-1",children:r.desc})]},r.id))}),d!=="matplotlib"&&e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300 font-medium",children:"Auto 95% Bootstrap CI:"}),e.jsx("button",{onClick:()=>D(!x),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${x?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"Enabled":"Disabled"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-1.5",children:[e.jsx("div",{className:"text-violet-400 font-semibold mb-1",children:"Paradigm Verdict:"}),d==="matplotlib"&&e.jsx("div",{className:"text-amber-300",children:"⚠ Heavy boilerplate. Requires manual category filtering and explicit error bar calculations."}),d==="seaborn"&&e.jsx("div",{className:"text-emerald-300",children:"✓ High efficiency. Statistical calculations (CI, mean) performed automatically on DataFrame columns."}),d==="hybrid"&&e.jsx("div",{className:"text-cyan-300",children:"★ Industry Best Practice. Combine Matplotlib figure layout with Seaborn plotting power!"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider",children:"Live Visual Comparison: Student Department Marks"}),e.jsx("span",{className:"text-xs font-mono text-violet-400",children:d==="matplotlib"?"plt.bar()":d==="seaborn"?"sns.barplot()":"fig, ax + sns"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"500",height:"280",viewBox:"0 0 500 280",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"50",x2:"460",y2:"50",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"110",x2:"460",y2:"110",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"170",x2:"460",y2:"170",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"230",x2:"460",y2:"230",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"230",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"234",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"0"}),e.jsx("text",{x:"40",y:"174",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"35"}),e.jsx("text",{x:"40",y:"114",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"70"}),e.jsx("text",{x:"40",y:"54",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"100"}),$e.map((r,b)=>{const i=100+b*130,y=r.avgScore/100*180,t=230-y,s=d==="matplotlib"?"#64748b":r.color;return e.jsxs("g",{children:[e.jsx("rect",{x:i,y:t,width:70,height:y,fill:s,rx:d==="matplotlib"?"0":"4",opacity:"0.9"}),x&&d!=="matplotlib"&&e.jsxs("g",{stroke:"#ffffff",strokeWidth:"2",children:[e.jsx("line",{x1:i+70/2,y1:230-r.ciHigh/100*180,x2:i+70/2,y2:230-r.ciLow/100*180}),e.jsx("line",{x1:i+70/2-8,y1:230-r.ciHigh/100*180,x2:i+70/2+8,y2:230-r.ciHigh/100*180}),e.jsx("line",{x1:i+70/2-8,y1:230-r.ciLow/100*180,x2:i+70/2+8,y2:230-r.ciLow/100*180})]}),e.jsxs("text",{x:i+70/2,y:t-(x&&d!=="matplotlib"?18:6),fill:"#ffffff",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:[r.avgScore,"%"]}),e.jsxs("text",{x:i+70/2,y:"250",fill:"#e2e8f0",fontSize:"12",fontWeight:"600",textAnchor:"middle",children:[r.dept," Dept"]})]},r.dept)})]})}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-slate-300",children:[d==="matplotlib"&&e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-slate-500",children:"# Matplotlib requires manual mean calculation & color mapping:"}),e.jsx("div",{className:"text-amber-300",children:"plt.bar(df['dept'].unique(), means, color='gray')"}),e.jsx("div",{className:"text-slate-400",children:"plt.xlabel('Department'); plt.ylabel('Score')"})]}),d==="seaborn"&&e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-slate-500",children:"# Seaborn calculates mean & 95% bootstrap CI automatically:"}),e.jsx("div",{className:"text-emerald-400",children:"sns.barplot(data=df, x='dept', y='score', palette='muted')"})]}),d==="hybrid"&&e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-slate-500",children:"# Hybrid Matplotlib layout + Seaborn statistical plot:"}),e.jsx("div",{className:"text-cyan-300",children:"fig, ax = plt.subplots(figsize=(6, 4))"}),e.jsx("div",{className:"text-emerald-400",children:"sns.barplot(data=df, x='dept', y='score', ax=ax)"}),e.jsx("div",{className:"text-slate-400",children:'ax.set_title("Barrackpore Department Performance")'})]})]})]})]}),p==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:h.map((r,b)=>e.jsx("button",{onClick:()=>H(b),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===b?"bg-violet-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:r.name},r.name))}),e.jsxs("button",{onClick:()=>_(h[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-violet-300 overflow-x-auto leading-relaxed max-h-[480px]",children:h[w].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-violet-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 2 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>_(pe),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:pe})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-violet-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 2 Knowledge Assessment (4 Questions)"})]}),f&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs font-semibold",children:["Score: ",I()," / ",U.length]})]}),e.jsx("div",{className:"space-y-6",children:U.map((r,b)=>{const n=g[r.id],i=n===r.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[b+1,". ",r.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:r.options.map((y,t)=>{const s=n===t;let l="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return f?t===r.correctAnswer?l="bg-emerald-950/70 border-emerald-500 text-emerald-300":s&&(l="bg-rose-950/70 border-rose-500 text-rose-300"):s&&(l="bg-violet-600/30 border-violet-500 text-violet-200"),e.jsx("button",{onClick:()=>S(r.id,t),className:`p-3 rounded-lg border text-left text-xs transition-all ${l}`,children:y},t)})}),f&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${i?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:i?"✓ Correct: ":"✗ Incorrect: "}),r.explanation]})]},r.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{O({}),T(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>T(!0),disabled:Object.keys(g).length<U.length,className:"px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const nt=Object.freeze(Object.defineProperty({__proto__:null,default:Ke},Symbol.toStringTag,{value:"Module"})),Qe=`"""\r
01_histplot_kde_demo.py\r
Title: Modern Univariate Distribution Plotting with histplot() and kdeplot()\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: sns.histplot() & sns.kdeplot()")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Swadeep, Mahima")\r
    print("=" * 65)\r
\r
    # Note: Older Seaborn used sns.distplot() which is now DEPRECATED.\r
    # In modern Seaborn >= 0.11, use sns.histplot() and sns.kdeplot()!\r
\r
    np.random.seed(42)\r
    # Simulate exam marks in Barrackpore ML Bootcamp\r
    marks = np.concatenate([\r
        np.random.normal(loc=65, scale=8, size=150),\r
        np.random.normal(loc=88, scale=5, size=100)\r
    ])\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))\r
\r
    # 1. Histogram with overlaid KDE\r
    sns.histplot(\r
        marks,\r
        bins=20,\r
        kde=True,\r
        color="#4f46e5",\r
        ax=axes[0],\r
        stat="density"\r
    )\r
    axes[0].set_title("sns.histplot(kde=True, stat='density')", fontsize=12)\r
    axes[0].set_xlabel("Exam Marks")\r
\r
    # 2. Pure Kernel Density Estimation with shade/fill\r
    sns.kdeplot(\r
        marks,\r
        fill=True,\r
        color="#ec4899",\r
        alpha=0.4,\r
        linewidth=2.5,\r
        ax=axes[1]\r
    )\r
    axes[1].set_title("sns.kdeplot(fill=True)", fontsize=12)\r
    axes[1].set_xlabel("Exam Marks")\r
\r
    plt.tight_layout()\r
    print("✓ Successfully generated distribution visualizations.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ve=`"""\r
02_kde_bandwidth_tuning.py\r
Title: Bandwidth Adjustment (bw_adjust) in Kernel Density Estimation\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Controlling KDE Smoothing with bw_adjust")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    np.random.seed(101)\r
    data = np.random.normal(loc=50, scale=12, size=200)\r
\r
    # bw_adjust < 1.0 -> under-smoothed (noisy, captures micro-modes)\r
    # bw_adjust = 1.0 -> standard Scott/Silverman rule\r
    # bw_adjust > 1.0 -> over-smoothed (smooths away real multi-modal structure)\r
\r
    fig, ax = plt.subplots(figsize=(8, 4))\r
    sns.kdeplot(data, bw_adjust=0.3, label="bw_adjust=0.3 (Under-smoothed)", color="#ef4444", lw=1.5, ax=ax)\r
    sns.kdeplot(data, bw_adjust=1.0, label="bw_adjust=1.0 (Optimal Default)", color="#3b82f6", lw=2.5, ax=ax)\r
    sns.kdeplot(data, bw_adjust=2.5, label="bw_adjust=2.5 (Over-smoothed)", color="#10b981", lw=1.5, ax=ax)\r
\r
    ax.set_title("Impact of Bandwidth Parameter (bw_adjust) on KDE", fontsize=12)\r
    ax.legend()\r
    plt.tight_layout()\r
    print("✓ Rendered multi-bandwidth comparison plot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ge=`"""\r
03_bivariate_kde_hist.py\r
Title: 2D Bivariate Distribution Density Surfaces\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: 2D Bivariate Density Contours")\r
    print("   Instructor: Sukanta Hui | Students: Tuhina, Sachin, Abhronila")\r
    print("=" * 65)\r
\r
    np.random.seed(42)\r
    # Simulate Study Hours vs Exam Score joint distribution\r
    hours = np.random.normal(loc=12, scale=3, size=300)\r
    score = hours * 5.5 + np.random.normal(loc=15, scale=6, size=300)\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(11, 4.5))\r
\r
    # 1. 2D Bivariate Histogram\r
    sns.histplot(x=hours, y=score, bins=25, cbar=True, cmap="mako", ax=axes[0])\r
    axes[0].set_title("2D Bivariate Histogram")\r
    axes[0].set_xlabel("Hours Studied")\r
    axes[0].set_ylabel("ML Score")\r
\r
    # 2. 2D Bivariate KDE (Contour Elevation)\r
    sns.kdeplot(x=hours, y=score, cmap="viridis", fill=True, thresh=0.05, ax=axes[1])\r
    axes[1].set_title("2D Bivariate KDE Density Contours")\r
    axes[1].set_xlabel("Hours Studied")\r
    axes[1].set_ylabel("ML Score")\r
\r
    plt.tight_layout()\r
    print("✓ Successfully generated 2D bivariate density plots.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,xe=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 3 - DISTRIBUTION PLOTS (HISTPLOT & KDEPLOT)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. HISTOGRAMS VS KERNEL DENSITY ESTIMATIONS:\r
--------------------------------------------------------------------------------\r
a) sns.histplot():\r
   - Divides continuous data into discrete intervals (bins).\r
   - Counts observations in each bin or calculates density/probability.\r
   - Key parameters:\r
     * bins: number of bins or bin width (e.g., bins=20 or binwidth=5)\r
     * kde: True/False (overlays a smooth continuous KDE curve)\r
     * stat: "count", "frequency", "probability", "percent", "density"\r
     * multiple: "layer", "dodge", "stack", "fill" (for multi-group comparisons)\r
\r
b) sns.kdeplot():\r
   - Computes a non-parametric Kernel Density Estimation (KDE) curve.\r
   - Places a Gaussian kernel over each data point and sums their curves.\r
   - Key parameters:\r
     * fill: True (shades the area under the probability density curve)\r
     * bw_adjust: bandwidth multiplier (< 1.0 = sharp/noisy, > 1.0 = super smooth)\r
     * hue: splits curves by category\r
     * common_norm: whether multiple category densities sum to 1.0 collectively\r
\r
2. DEPRECATION WARNING:\r
--------------------------------------------------------------------------------\r
\`sns.distplot()\` was deprecated in Seaborn 0.11.0. \r
Always use \`sns.histplot()\` or \`sns.displot()\` or \`sns.kdeplot()\` in modern code.\r
\r
3. 2D BIVARIATE DISTRIBUTIONS:\r
--------------------------------------------------------------------------------\r
By passing both \`x\` and \`y\`, Seaborn creates 2D joint density maps:\r
    sns.kdeplot(x=df['age'], y=df['salary'], fill=True, cmap="mako")\r
This creates topological contour lines showing high-density clustering zones!\r
`,Y=[{id:1,question:"Which modern Seaborn function replaces the deprecated `sns.distplot()` for univariate histogram visualization?",options:["sns.barchart()","sns.histplot()","sns.barcount()","sns.freqplot()"],correctAnswer:1,explanation:"`sns.histplot()` is the primary modern axes-level function for plotting histograms with optional KDE overlays."},{id:2,question:"What happens when you increase `bw_adjust` (e.g. bw_adjust=2.5) in `sns.kdeplot()`?",options:["The curve becomes more smoothed and may hide minor multi-modal peaks","The plot turns into a scatterplot","The bins become discrete rectangles","The bandwidth shrinks to zero creating sharp spikes"],correctAnswer:0,explanation:"`bw_adjust` scales the KDE bandwidth. Increasing it creates a smoother curve, while reducing it makes the curve more sensitive to local spikes."},{id:3,question:"How do you overlay a smooth KDE curve directly onto an `sns.histplot()`?",options:["pass smooth=True","pass kde=True","pass density_curve=True","pass gaussian=True"],correctAnswer:1,explanation:"`sns.histplot(..., kde=True)` automatically calculates and overlays the continuous KDE line."},{id:4,question:"What parameter in `sns.kdeplot()` fills the area under the density curve with a gradient/color?",options:["fill=True (or shade=True in older versions)","color_area=True","paint=True","solid=True"],correctAnswer:0,explanation:"`fill=True` is the modern parameter in `sns.kdeplot()` to shade the area under the curve."}],qe={bimodal:[55,58,62,63,65,65,66,67,68,69,70,71,72,73,75,84,85,87,88,89,90,91,92,93,94,95,96,97,98,99],normal:[60,64,67,70,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,88,90,93,96],skewed:[50,52,53,54,55,56,57,58,60,62,65,68,72,78,85,92,98]};function Ue(){const[p,z]=o.useState("interactive"),[w,H]=o.useState(0),[m,k]=o.useState(!1),[d,W]=o.useState("bimodal"),[x,D]=o.useState(12),[g,O]=o.useState(1),[f,T]=o.useState(!0),[h,_]=o.useState(!0),[S,I]=o.useState(!0),[r,b]=o.useState({}),[n,i]=o.useState(!1),y=[{name:"01_histplot_kde_demo.py",code:Qe},{name:"02_kde_bandwidth_tuning.py",code:Ve},{name:"03_bivariate_kde_hist.py",code:Ge}],t=a=>{navigator.clipboard.writeText(a),k(!0),setTimeout(()=>k(!1),2e3)},s=(a,u)=>{n||b(j=>({...j,[a]:u}))},l=()=>{let a=0;return Y.forEach(u=>{r[u.id]===u.correctAnswer&&a++}),a},c=qe[d],v=45,N=105,C=(N-v)/x,A=Array.from({length:x},(a,u)=>{const j=v+u*C,M=j+C,F=c.filter(R=>R>=j&&R<M).length;return{start:j,end:M,count:F,mid:(j+M)/2}}),$=Math.max(...A.map(a=>a.count),1),X=[],te=5*g,se=80;for(let a=0;a<=se;a++){const u=v+a/se*(N-v);let j=0;c.forEach(M=>{const F=(u-M)/te;j+=Math.exp(-.5*F*F)/(Math.sqrt(2*Math.PI)*te)}),j=j/c.length,X.push({x:u,density:j})}const ue=Math.max(...X.map(a=>a.density),.001),re=X.map((a,u)=>{const j=50+(a.x-45)/60*420,M=240-a.density/ue*180;return`${u===0?"M":"L"} ${j} ${M}`}).join(" "),he=`${re} L 470 240 L 50 240 Z`;return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ae,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 3"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Distribution Plots: histplot() & kdeplot()"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Inspect continuous probability distributions, bin sizes, and continuous kernel density bandwidth adjustments for exploratory machine learning analysis."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Density Studio",icon:K},{id:"code",label:"Python Code Lab",icon:Q},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:P}].map(a=>{const u=a.icon,j=p===a.id;return e.jsxs("button",{onClick:()=>z(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${j?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(u,{className:"w-4 h-4"}),a.label]},a.id)})})]}),p==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(ee,{className:"w-4 h-4"}),e.jsx("span",{children:"Distribution & KDE Controls"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Data Shape (Barrackpore Batch):"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["bimodal","normal","skewed"].map(a=>e.jsx("button",{onClick:()=>W(a),className:`px-2 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${d===a?"bg-emerald-600 text-white border border-emerald-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:a},a))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"Histogram Bins (bins):"}),e.jsx("span",{className:"font-mono text-emerald-400",children:x})]}),e.jsx("input",{type:"range",min:"5",max:"25",value:x,onChange:a=>D(Number(a.target.value)),className:"w-full accent-emerald-500 cursor-pointer"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"KDE Bandwidth (bw_adjust):"}),e.jsx("span",{className:"font-mono text-teal-400",children:g.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.3",max:"2.5",step:"0.1",value:g,onChange:a=>O(Number(a.target.value)),className:"w-full accent-teal-500 cursor-pointer"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800",children:[e.jsxs("button",{onClick:()=>T(!f),className:`p-2 rounded-lg text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${f?"bg-emerald-600/30 border border-emerald-500 text-emerald-300":"bg-slate-950 border border-slate-800 text-slate-500"}`,children:[e.jsx(_e,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Histplot"})]}),e.jsxs("button",{onClick:()=>_(!h),className:`p-2 rounded-lg text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${h?"bg-teal-600/30 border border-teal-500 text-teal-300":"bg-slate-950 border border-slate-800 text-slate-500"}`,children:[e.jsx(Ce,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Kdeplot"})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsx("div",{className:"text-teal-300",children:"sns.histplot("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"data=marks,"}),e.jsxs("div",{className:"pl-3 text-slate-400",children:["bins=",x,","]}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:["kde=",h?"True":"False",","]}),h&&e.jsxs("div",{className:"pl-3 text-teal-300",children:["kde_kws=","{","bw_adjust: ",g.toFixed(1),"}"]}),e.jsx("div",{className:"text-teal-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(ae,{className:"w-4 h-4 text-emerald-400"}),"Live Probability Density Function (PDF)"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Total Samples: ",c.length," students"]})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"520",height:"290",viewBox:"0 0 520 290",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"60",x2:"470",y2:"60",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"120",x2:"470",y2:"120",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"180",x2:"470",y2:"180",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"240",x2:"470",y2:"240",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"40",x2:"50",y2:"240",stroke:"#64748b",strokeWidth:"1.5"}),[50,60,70,80,90,100].map(a=>{const u=50+(a-45)/60*420;return e.jsxs("g",{children:[e.jsx("line",{x1:u,y1:"240",x2:u,y2:"245",stroke:"#94a3b8"}),e.jsx("text",{x:u,y:"260",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:a})]},a)}),f&&A.map((a,u)=>{const j=50+(a.start-45)/60*420,M=C/60*420-2,F=a.count/$*180,R=240-F;return e.jsx("rect",{x:j+1,y:R,width:Math.max(M,2),height:F,fill:"#10b981",opacity:"0.45",stroke:"#34d399",strokeWidth:"1",rx:"2"},u)}),h&&S&&e.jsx("path",{d:he,fill:"#14b8a6",opacity:"0.25"}),h&&e.jsx("path",{d:re,fill:"none",stroke:"#2dd4bf",strokeWidth:"2.5",strokeLinecap:"round"}),e.jsx("text",{x:"260",y:"282",fill:"#e2e8f0",fontSize:"11",fontWeight:"600",textAnchor:"middle",children:"Exam Marks Scale (/100)"}),e.jsx("text",{x:"-140",y:"20",fill:"#e2e8f0",fontSize:"11",fontWeight:"600",textAnchor:"middle",transform:"rotate(-90)",children:"Density / Frequency"})]})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400"}),e.jsxs("span",{className:"text-slate-300 font-mono",children:["Bins: ",x]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-teal-400"}),e.jsxs("span",{className:"text-slate-300 font-mono",children:["Bandwidth Factor: ",g.toFixed(2),"x"]})]}),e.jsx("div",{className:"text-slate-400",children:d==="bimodal"?"Notice 2 distinct clusters (Modes) in the KDE curve!":"Single unified peak distribution."})]})]})]}),p==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:y.map((a,u)=>e.jsx("button",{onClick:()=>H(u),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===u?"bg-emerald-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:a.name},a.name))}),e.jsxs("button",{onClick:()=>t(y[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed max-h-[480px]",children:y[w].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 3 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>t(xe),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:xe})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 3 Knowledge Assessment (4 Questions)"})]}),n&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold",children:["Score: ",l()," / ",Y.length]})]}),e.jsx("div",{className:"space-y-6",children:Y.map((a,u)=>{const j=r[a.id],M=j===a.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[u+1,". ",a.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:a.options.map((F,R)=>{const ne=j===R;let V="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return n?R===a.correctAnswer?V="bg-emerald-950/70 border-emerald-500 text-emerald-300":ne&&(V="bg-rose-950/70 border-rose-500 text-rose-300"):ne&&(V="bg-emerald-600/30 border-emerald-500 text-emerald-200"),e.jsx("button",{onClick:()=>s(a.id,R),className:`p-3 rounded-lg border text-left text-xs transition-all ${V}`,children:F},R)})}),n&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${M?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:M?"✓ Correct: ":"✗ Incorrect: "}),a.explanation]})]},a.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{b({}),i(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>i(!0),disabled:Object.keys(r).length<Y.length,className:"px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-emerald-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const at=Object.freeze(Object.defineProperty({__proto__:null,default:Ue},Symbol.toStringTag,{value:"Module"})),Ye=`"""\r
01_barplot_ci_estimator.py\r
Title: sns.barplot() with Custom Estimators and Error Bars\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: Categorical Bar Plots with Estimators")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Abhronila")\r
    print("=" * 65)\r
\r
    # Simulated Barrackpore Tech Track Salary Data\r
    df = pd.DataFrame({\r
        "Track": ["Deep Learning", "Data Science", "Web ML", "Deep Learning", "Data Science", "Web ML", "Deep Learning", "Data Science"],\r
        "Stipend_k": [45, 40, 32, 52, 44, 35, 48, 42],\r
        "Gender": ["M", "F", "M", "F", "F", "M", "M", "F"]\r
    })\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))\r
\r
    # 1. Mean estimator with 95% bootstrap errorbar (default)\r
    sns.barplot(\r
        data=df,\r
        x="Track",\r
        y="Stipend_k",\r
        hue="Gender",\r
        palette="Set2",\r
        ax=axes[0]\r
    )\r
    axes[0].set_title("Mean Stipend (errorbar='ci')", fontsize=12)\r
    axes[0].set_ylabel("Stipend (₹ in Thousands)")\r
\r
    # 2. Median estimator with standard deviation errorbar\r
    sns.barplot(\r
        data=df,\r
        x="Track",\r
        y="Stipend_k",\r
        estimator=np.median,\r
        errorbar="sd",\r
        palette="pastel",\r
        ax=axes[1]\r
    )\r
    axes[1].set_title("Median Stipend (estimator=np.median, errorbar='sd')", fontsize=12)\r
    axes[1].set_ylabel("Stipend (₹ in Thousands)")\r
\r
    plt.tight_layout()\r
    print("✓ Successfully rendered barplot with custom estimators.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ze=`"""\r
02_boxplot_quartiles.py\r
Title: sns.boxplot() for Outlier and Quartile Analysis\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Boxplot Quartiles & Outlier Detection (IQR)")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # Box plot Anatomy:\r
    # - Lower Whisker: Q1 - 1.5 * IQR\r
    # - Box Bottom: Q1 (25th percentile)\r
    # - Box Center Line: Median (50th percentile)\r
    # - Box Top: Q3 (75th percentile)\r
    # - Upper Whisker: Q3 + 1.5 * IQR\r
    # - Flier Points: Outliers beyond whiskers!\r
\r
    tips = sns.load_dataset("tips")\r
\r
    plt.figure(figsize=(8, 5))\r
    sns.boxplot(\r
        data=tips,\r
        x="day",\r
        y="total_bill",\r
        hue="smoker",\r
        palette="coolwarm"\r
    )\r
    plt.title("Bill Distributions Across Days with Outlier Points", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully generated categorical boxplot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Xe=`"""\r
03_violinplot_distribution.py\r
Title: sns.violinplot() Combining Boxplot Quartiles with KDE Densities\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Violin Plots with Split Categories")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Swadeep")\r
    print("=" * 65)\r
\r
    tips = sns.load_dataset("tips")\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))\r
\r
    # 1. Standard Violin Plot\r
    sns.violinplot(\r
        data=tips,\r
        x="day",\r
        y="total_bill",\r
        palette="muted",\r
        inner="quartile",\r
        ax=axes[0]\r
    )\r
    axes[0].set_title("Standard Violin (inner='quartile')", fontsize=12)\r
\r
    # 2. Split Violin Plot (Comparing 2 categories on the left and right halves!)\r
    sns.violinplot(\r
        data=tips,\r
        x="day",\r
        y="total_bill",\r
        hue="sex",\r
        split=True,\r
        palette="pastel",\r
        inner="stick",\r
        ax=axes[1]\r
    )\r
    axes[1].set_title("Split Violin Plot (split=True, hue='sex')", fontsize=12)\r
\r
    plt.tight_layout()\r
    print("✓ Successfully rendered split violin plot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,me=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 4 - CATEGORICAL PLOTS (BARPLOT, BOXPLOT, VIOLINPLOT)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. CATEGORICAL PLOT SPECTRUM:\r
--------------------------------------------------------------------------------\r
Seaborn provides specialized functions to visualize numerical distributions \r
conditioned on categorical variables:\r
\r
a) sns.barplot():\r
   - Represents central tendency (mean by default) with error bars (95% bootstrap CI).\r
   - Custom estimators: estimator=np.median, estimator=np.sum.\r
   - Error bars: errorbar="ci", errorbar="sd", errorbar="se", errorbar=None.\r
\r
b) sns.boxplot():\r
   - Visualizes 5-number summary: Min (whisker), Q1 (25%), Median (50%), Q3 (75%), Max (whisker).\r
   - Points beyond Q1 - 1.5*IQR or Q3 + 1.5*IQR are plotted as individual outlier markers (fliers).\r
   - Essential in ML data preprocessing for spotting rogue anomalies.\r
\r
c) sns.violinplot():\r
   - Combines a box plot with a rotated Kernel Density Estimation (KDE) on each side.\r
   - Shows multimodal features (e.g. multiple peaks) that boxplots hide!\r
   - Special feature: \`split=True\` with binary hue allows comparing 2 groups \r
     on the exact same violin body (left vs right half).\r
\r
2. KEY PARAMETERS SUMMARY:\r
--------------------------------------------------------------------------------\r
- order: specifies the exact categorical order on the axis (e.g. order=['DL', 'DS', 'Web'])\r
- hue_order: specifies legend and coloring order\r
- palette: "Set2", "coolwarm", "viridis", "pastel", etc.\r
- inner (in violinplot): "box", "quartile", "point", "stick", None\r
`,Z=[{id:1,question:"What statistical value does `sns.barplot()` compute for the height of the bars by default?",options:["The Maximum value","The Arithmetic Mean","The Mode","The Variance"],correctAnswer:1,explanation:"By default, `sns.barplot()` computes the arithmetic mean for each categorical group."},{id:2,question:"In a Seaborn boxplot (`sns.boxplot()`), how are outlier points defined and displayed?",options:["Any point beyond Q1 - 1.5*IQR or Q3 + 1.5*IQR is drawn as an individual flier dot","Points with negative values only","The top 5% of all values regardless of distribution","They are deleted automatically before plotting"],correctAnswer:0,explanation:"Standard Tukey boxplots display points outside [Q1 - 1.5*IQR, Q3 + 1.5*IQR] as individual outlier markers."},{id:3,question:"What advantage does `sns.violinplot()` provide over a traditional `sns.boxplot()`?",options:["It renders faster in 3D WebGL","It displays the underlying probability density distribution (KDE), exposing multimodal peaks","It only works on string text data","It converts categorical data to time series"],correctAnswer:1,explanation:"`sns.violinplot()` plots a mirrored KDE density shape, showing whether data within a box is bimodal or uniformly distributed."},{id:4,question:"When using `sns.violinplot()` with a binary categorical hue (e.g. sex='M'/'F'), which parameter joins both classes into a single split violin?",options:["join=True","split=True","merge_halves=True","dual=True"],correctAnswer:1,explanation:"`split=True` divides each violin vertically, drawing one category on the left and the other on the right for compact comparison."}],be={"Deep Learning":{mean:48,median:46,q1:42,q3:54,min:36,max:60,outliers:[64],color:"#ec4899",violinPath:"M 120 70 C 145 100, 150 140, 120 180 C 90 140, 95 100, 120 70 Z"},"Data Science":{mean:42,median:41,q1:37,q3:47,min:30,max:53,outliers:[],color:"#3b82f6",violinPath:"M 250 85 C 275 115, 275 155, 250 195 C 225 155, 225 115, 250 85 Z"},"Web ML":{mean:34,median:33,q1:29,q3:39,min:24,max:45,outliers:[50],color:"#10b981",violinPath:"M 380 110 C 400 135, 405 170, 380 210 C 355 170, 360 135, 380 110 Z"}};function Je(){const[p,z]=o.useState("interactive"),[w,H]=o.useState(0),[m,k]=o.useState(!1),[d,W]=o.useState("boxplot"),[x,D]=o.useState("mean"),[g,O]=o.useState(!1),[f,T]=o.useState({}),[h,_]=o.useState(!1),S=[{name:"01_barplot_ci_estimator.py",code:Ye},{name:"02_boxplot_quartiles.py",code:Ze},{name:"03_violinplot_distribution.py",code:Xe}],I=n=>{navigator.clipboard.writeText(n),k(!0),setTimeout(()=>k(!1),2e3)},r=(n,i)=>{h||T(y=>({...y,[n]:i}))},b=()=>{let n=0;return Z.forEach(i=>{f[i.id]===i.correctAnswer&&n++}),n};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-pink-950 via-slate-900 to-purple-950 border border-pink-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-pink-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(J,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 4"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Categorical Plots: barplot, boxplot, violinplot"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Compare numerical metrics across categorical features. Master central tendency estimators, IQR quartiles, and continuous split-violin distributions."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Categorical Plot Studio",icon:K},{id:"code",label:"Python Code Lab",icon:Q},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:P}].map(n=>{const i=n.icon,y=p===n.id;return e.jsxs("button",{onClick:()=>z(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${y?"bg-pink-600 text-white shadow-lg shadow-pink-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(i,{className:"w-4 h-4"}),n.label]},n.id)})})]}),p==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-pink-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(ee,{className:"w-4 h-4"}),e.jsx("span",{children:"Plot Family Selector"})]}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"barplot",label:"Barplot",icon:Te},{id:"boxplot",label:"Boxplot",icon:J},{id:"violinplot",label:"Violin",icon:Ae}].map(n=>{const i=n.icon;return e.jsxs("button",{onClick:()=>W(n.id),className:`p-3 rounded-xl text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${d===n.id?"bg-pink-600 text-white border border-pink-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:[e.jsx(i,{className:"w-4 h-4"}),e.jsx("span",{children:n.label})]},n.id)})}),d==="barplot"&&e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Estimator Function:"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>D("mean"),className:`p-2 rounded-lg text-xs font-mono ${x==="mean"?"bg-pink-600/30 border border-pink-500 text-pink-300":"bg-slate-950 border border-slate-800 text-slate-400"}`,children:"estimator=np.mean"}),e.jsx("button",{onClick:()=>D("median"),className:`p-2 rounded-lg text-xs font-mono ${x==="median"?"bg-pink-600/30 border border-pink-500 text-pink-300":"bg-slate-950 border border-slate-800 text-slate-400"}`,children:"estimator=np.median"})]})]}),d==="violinplot"&&e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs text-slate-300",children:[e.jsx(Me,{className:"w-4 h-4 text-pink-400"}),e.jsx("span",{children:"Split Gender Halves (split=True):"})]}),e.jsx("button",{onClick:()=>O(!g),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${g?"bg-pink-600 text-white":"bg-slate-800 text-slate-400"}`,children:g?"On":"Off"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-pink-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsxs("div",{className:"text-purple-300",children:["sns.",d,"("]}),e.jsx("div",{className:"pl-3 text-slate-400",children:"data=df,"}),e.jsx("div",{className:"pl-3 text-slate-400",children:'x="Track",'}),e.jsx("div",{className:"pl-3 text-slate-400",children:'y="Stipend_k",'}),d==="barplot"&&x==="median"&&e.jsx("div",{className:"pl-3 text-emerald-300",children:"estimator=np.median,"}),d==="violinplot"&&g&&e.jsx("div",{className:"pl-3 text-emerald-300",children:'hue="Gender", split=True,'}),e.jsx("div",{className:"pl-3 text-pink-300",children:'palette="Set2"'}),e.jsx("div",{className:"text-purple-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(J,{className:"w-4 h-4 text-pink-400"}),"Live Rendering: sns.",d,"()"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Metric: Monthly Stipend (₹ in Thousands)"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"500",height:"280",viewBox:"0 0 500 280",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"50",x2:"460",y2:"50",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"110",x2:"460",y2:"110",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"170",x2:"460",y2:"170",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"230",x2:"460",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"234",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"₹20k"}),e.jsx("text",{x:"40",y:"174",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"₹35k"}),e.jsx("text",{x:"40",y:"114",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"₹50k"}),e.jsx("text",{x:"40",y:"54",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"₹65k"}),Object.entries(be).map(([n,i],y)=>{const t=120+y*130;if(d==="barplot"){const s=x==="mean"?i.mean:i.median,l=(s-20)/45*180,c=230-l;return e.jsxs("g",{children:[e.jsx("rect",{x:t-35,y:c,width:"70",height:l,fill:i.color,opacity:"0.85",rx:"4"}),e.jsx("line",{x1:t,y1:c-12,x2:t,y2:c+12,stroke:"#ffffff",strokeWidth:"2"}),e.jsx("line",{x1:t-6,y1:c-12,x2:t+6,y2:c-12,stroke:"#ffffff",strokeWidth:"2"}),e.jsx("line",{x1:t-6,y1:c+12,x2:t+6,y2:c+12,stroke:"#ffffff",strokeWidth:"2"}),e.jsxs("text",{x:t,y:c-18,fill:"#ffffff",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:["₹",s,"k"]})]},n)}if(d==="boxplot"){const s=230-(i.min-20)/45*180,l=230-(i.max-20)/45*180,c=230-(i.q1-20)/45*180,v=230-(i.q3-20)/45*180,N=230-(i.median-20)/45*180;return e.jsxs("g",{children:[e.jsx("line",{x1:t,y1:l,x2:t,y2:s,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:t-15,y1:l,x2:t+15,y2:l,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:t-15,y1:s,x2:t+15,y2:s,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("rect",{x:t-28,y:v,width:"56",height:c-v,fill:i.color,opacity:"0.8",stroke:"#ffffff",strokeWidth:"1.5",rx:"2"}),e.jsx("line",{x1:t-28,y1:N,x2:t+28,y2:N,stroke:"#ffffff",strokeWidth:"3"}),i.outliers.map((C,A)=>{const $=230-(C-20)/45*180;return e.jsx("circle",{cx:t,cy:$,r:"4",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"1"},A)}),e.jsxs("text",{x:t,y:N-6,fill:"#ffffff",fontSize:"10",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:["Med: ₹",i.median,"k"]})]},n)}return d==="violinplot"?e.jsxs("g",{children:[e.jsx("path",{d:i.violinPath,fill:i.color,opacity:"0.75",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:t,y1:"100",x2:t,y2:"160",stroke:"#ffffff",strokeWidth:"2.5"}),e.jsx("circle",{cx:t,cy:"130",r:"3.5",fill:"#ffffff"})]},n):null}),Object.keys(be).map((n,i)=>e.jsx("text",{x:120+i*130,y:"255",fill:"#e2e8f0",fontSize:"11",fontWeight:"600",textAnchor:"middle",children:n},n))]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[e.jsx("span",{children:"Barrackpore ML Cohort: 2026 Batch"}),e.jsxs("span",{className:"text-pink-400 font-semibold font-mono",children:[d==="boxplot"&&"Box shows [Q1, Median, Q3] + Whiskers + Outliers",d==="barplot"&&`Bars display ${x} + 95% bootstrap confidence interval`,d==="violinplot"&&"Mirrored KDE shapes reveal density distribution peaks"]})]})]})]}),p==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:S.map((n,i)=>e.jsx("button",{onClick:()=>H(i),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===i?"bg-pink-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:n.name},n.name))}),e.jsxs("button",{onClick:()=>I(S[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-pink-300 overflow-x-auto leading-relaxed max-h-[480px]",children:S[w].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-pink-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 4 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>I(me),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[m?e.jsx(L,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(B,{className:"w-3.5 h-3.5"}),m?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:me})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-pink-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 4 Knowledge Assessment (4 Questions)"})]}),h&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-semibold",children:["Score: ",b()," / ",Z.length]})]}),e.jsx("div",{className:"space-y-6",children:Z.map((n,i)=>{const y=f[n.id],t=y===n.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[i+1,". ",n.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:n.options.map((s,l)=>{const c=y===l;let v="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return h?l===n.correctAnswer?v="bg-emerald-950/70 border-emerald-500 text-emerald-300":c&&(v="bg-rose-950/70 border-rose-500 text-rose-300"):c&&(v="bg-pink-600/30 border-pink-500 text-pink-200"),e.jsx("button",{onClick:()=>r(n.id,l),className:`p-3 rounded-lg border text-left text-xs transition-all ${v}`,children:s},l)})}),h&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${t?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:t?"✓ Correct: ":"✗ Incorrect: "}),n.explanation]})]},n.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{T({}),_(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>_(!0),disabled:Object.keys(f).length<Z.length,className:"px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-pink-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const it=Object.freeze(Object.defineProperty({__proto__:null,default:Je},Symbol.toStringTag,{value:"Module"}));export{st as T,rt as a,nt as b,at as c,it as d};
