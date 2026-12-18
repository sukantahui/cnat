import{b as r,j as e}from"./vendor-react-core-ChRuzK86.js";import{g as V,bb as Z,h as K,x as M,s as L,u as D,y as Y,b as U,ad as Q,p as P,C as z,cp as J,cq as ee,T as te,aY as oe,a as se,w as de}from"./vendor-icons-DglONwLN.js";const ce=`"""\r
=============================================================================\r
TOPIC 5: Histogram with plt.hist()\r
Script 01: Binning Strategies, Density Normalization & Custom Edges\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Binning Strategies (Explicit vs Auto / Freedman-Diaconis)")\r
\r
# Generate synthetic customer ages from Coder & AccoTax Tax filing dataset\r
np.random.seed(42)\r
ages = np.concatenate([\r
    np.random.normal(28, 4, 300),  # Young professionals cohort\r
    np.random.normal(52, 7, 200)   # Senior taxpayers cohort\r
])\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 4.5))\r
\r
# Fixed Integer Bin count with rwidth spacing\r
counts, bin_edges, patches = ax1.hist(\r
    ages,\r
    bins=25,\r
    color='#38bdf8',\r
    edgecolor='#0f172a',\r
    linewidth=1.2,\r
    rwidth=0.85\r
)\r
ax1.set_title("1. Frequency Counts (bins=25)", fontweight='bold')\r
ax1.set_xlabel("Taxpayer Age (Years)")\r
ax1.set_ylabel("Count of Taxpayers")\r
ax1.grid(axis='y', linestyle='--', alpha=0.3)\r
\r
print(f"Total Observations : {len(ages)}")\r
print(f"Computed Bin Edges : {np.round(bin_edges[:5], 2)} ...")\r
\r
# Normalized Probability Density (density=True) with Freedman-Diaconis Rule\r
density_counts, edges, _ = ax2.hist(\r
    ages,\r
    bins='fd', # Freedman-Diaconis robust to outliers\r
    density=True,\r
    color='#10b981',\r
    edgecolor='#0f172a',\r
    linewidth=1.2,\r
    alpha=0.85\r
)\r
ax2.set_title("2. Probability Density (bins='fd', density=True)", fontweight='bold')\r
ax2.set_xlabel("Taxpayer Age (Years)")\r
ax2.set_ylabel("Probability Density")\r
ax2.grid(axis='y', linestyle='--', alpha=0.3)\r
\r
# Verify integral under density curve sums to approximately 1.0\r
bin_widths = np.diff(edges)\r
total_area = np.sum(density_counts * bin_widths)\r
print(f"Density Integral (Area) : {total_area:.4f} (Confirmed 1.0)")\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Histograms with fixed and automated binning created successfully.")\r
`,xe=`"""\r
=============================================================================\r
TOPIC 5: Histogram with plt.hist()\r
Script 02: Multi-Class Overlays & Stacked Distributions\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Overlaid vs Stacked Histograms for Binary Classification")\r
\r
np.random.seed(42)\r
# Credit score feature distribution for Approved vs Rejected loan applicants\r
approved_scores = np.random.normal(740, 45, 500)\r
rejected_scores = np.random.normal(630, 55, 400)\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# 1. Overlaid with transparency (alpha) and stepfilled histtype\r
bins = np.linspace(480, 880, 35)\r
\r
ax1.hist(approved_scores, bins=bins, alpha=0.6, color='#10b981', label='Approved (Class 1)', edgecolor='#065f46')\r
ax1.hist(rejected_scores, bins=bins, alpha=0.6, color='#ef4444', label='Rejected (Class 0)', edgecolor='#991b1b')\r
ax1.set_title("1. Overlaid Distributions (Feature Separation)", fontweight='bold')\r
ax1.set_xlabel("Credit Score")\r
ax1.set_ylabel("Frequency Count")\r
ax1.legend()\r
ax1.grid(True, linestyle=":", alpha=0.4)\r
\r
# 2. Side-by-side / Stacked multi-array input\r
ax2.hist(\r
    [approved_scores, rejected_scores],\r
    bins=25,\r
    color=['#10b981', '#ef4444'],\r
    label=['Approved', 'Rejected'],\r
    histtype='barstacked',\r
    edgecolor='#0f172a'\r
)\r
ax2.set_title("2. Stacked Class Histograms (Total Volume)", fontweight='bold')\r
ax2.set_xlabel("Credit Score")\r
ax2.set_ylabel("Cumulative Volume")\r
ax2.legend()\r
ax2.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Multi-class overlaid and stacked histograms constructed.")\r
`,pe=`"""\r
=============================================================================\r
TOPIC 5: Histogram with plt.hist()\r
Script 03: Cumulative Empirical CDF & Theoretical PDF Overlays\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Histogram with Theoretical Normal PDF & Empirical CDF")\r
\r
np.random.seed(42)\r
mu, sigma = 100, 15\r
data = np.random.normal(mu, sigma, 1000)\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# 1. Density histogram with Gaussian Bell Curve Overlay\r
count, bins, _ = ax1.hist(data, bins=30, density=True, color='#8b5cf6', alpha=0.65, edgecolor='#4c1d95', rwidth=0.9)\r
\r
# Compute theoretical Gaussian PDF\r
x_range = np.linspace(bins.min(), bins.max(), 200)\r
pdf = (1 / (sigma * np.sqrt(2 * np.pi))) * np.exp(-0.5 * ((x_range - mu) / sigma) ** 2)\r
\r
ax1.plot(x_range, pdf, color='#f43f5e', lw=2.5, label=f'Normal PDF (μ={mu}, σ={sigma})')\r
ax1.set_title("Density Histogram + Theoretical PDF", fontweight='bold')\r
ax1.set_xlabel("Value")\r
ax1.set_ylabel("Probability Density")\r
ax1.legend()\r
ax1.grid(True, linestyle="--", alpha=0.3)\r
\r
# 2. Cumulative Distribution Function (CDF)\r
ax2.hist(data, bins=40, density=True, cumulative=True, histtype='step', color='#06b6d4', lw=2.5, label='Empirical CDF')\r
ax2.set_title("Cumulative Distribution (cumulative=True)", fontweight='bold')\r
ax2.set_xlabel("Value")\r
ax2.set_ylabel("Cumulative Probability P(X ≤ x)")\r
ax2.set_ylim(0, 1.05)\r
ax2.axhline(0.5, color='#f59e0b', linestyle=':', label='Median (50th Percentile)')\r
ax2.legend()\r
ax2.grid(True, linestyle="--", alpha=0.3)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Successfully rendered PDF overlay and empirical CDF histograms.")\r
`,ae="MATPLOTLIB ESSENTIALS: TOPIC 5 NOTE\r\n=============================================================================\r\nTOPIC: Histograms (plt.hist / ax.hist) & Probability Distributions\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. CORE FUNCTION SIGNATURE:\r\n   - `n, bins, patches = ax.hist(x, bins=None, range=None, density=False, cumulative=False, histtype='bar', orientation='vertical', **kwargs)`\r\n   - Returns:\r\n     * `n`: Array of bin counts (or densities if `density=True`).\r\n     * `bins`: Array of bin edges (length = `len(n) + 1`).\r\n     * `patches`: List of Matplotlib Rectangle artists.\r\n\r\n2. BINNING STRATEGIES:\r\n   - Fixed Integer: `bins=20` divides `[min(x), max(x)]` into 20 equal width intervals.\r\n   - Array of Edges: `bins=[0, 18, 35, 50, 65, 100]` for non-uniform demographic intervals.\r\n   - Automatic Rules:\r\n     * `'auto'`: Maximum of Sturges and Freedman-Diaconis estimators.\r\n     * `'fd'` (Freedman-Diaconis): `Bin Width = 2 * IQR / (N^(1/3))`. Highly robust against outliers.\r\n     * `'scott'`: `Bin Width = 3.5 * sigma / (N^(1/3))`.\r\n\r\n3. NORMALIZATION & CDF:\r\n   - `density=True`: Normalizes the histogram so that the total area (integral) under the bins equals 1.0 (Probability Density Function).\r\n   - `cumulative=True`: Computes the running sum of counts/densities (Empirical Cumulative Distribution Function, CDF).\r\n\r\n4. MULTI-SERIES & HISTTYPES:\r\n   - `histtype='bar'` (default)\r\n   - `histtype='barstacked'`: Stacks classes vertically.\r\n   - `histtype='step'`: Generates an unfilled line polygon (efficient for comparing 5+ distributions).\r\n   - `histtype='stepfilled'`: Filled transparent polygon.\r\n",H=[{id:1,question:"When `density=True` is passed to `ax.hist()`, what does the sum of the areas of all histogram bins equal?",options:["Total number of samples N","100.0 (percentage)","1.0 (valid probability distribution)","Maximum bin height"],correctAnswer:2,explanation:"Setting `density=True` scales the bin heights such that the integral (sum of bin height * bin width) across all bins equals exactly 1.0."},{id:2,question:"Which automated binning method is least sensitive to extreme outliers when analyzing skewed machine learning features?",options:["bins='fd' (Freedman-Diaconis based on Interquartile Range)","bins='sturges'","bins=10","bins='sqrt'"],correctAnswer:0,explanation:"Freedman-Diaconis (`bins='fd'`) calculates bin width using the Interquartile Range (IQR), making it resilient to extreme outliers."},{id:3,question:"What is returned by the `plt.hist()` function call?",options:["Only the Figure object","A 3-element tuple: `(counts_or_densities, bin_edges, patches)`","A Pandas DataFrame containing summary statistics","A dictionary containing mean and standard deviation"],correctAnswer:1,explanation:"`plt.hist()` returns a tuple `(n, bins, patches)` where `n` is array of bin counts/densities, `bins` is array of bin edges, and `patches` is the list of Rectangle Artists."},{id:4,question:"How do you plot an empirical Cumulative Distribution Function (CDF) directly in Matplotlib?",options:["ax.hist(data, cumulative=True, density=True)","ax.plot_cdf(data)","ax.hist(data, running_sum=True)","ax.cdf_transform(data)"],correctAnswer:0,explanation:"Passing `cumulative=True` and `density=True` to `ax.hist()` calculates the empirical CDF where the final bin reaches 1.0 (100% of data)."}];function me(){const[p,O]=r.useState("studio"),[m,I]=r.useState(1),[u,v]=r.useState(!1),[l,k]=r.useState(15),[i,A]=r.useState(!1),[c,E]=r.useState(!0),[x,F]=r.useState(!1),[b,C]=r.useState({}),[h,T]=r.useState(!1),f={1:{name:"01_histograms_and_binning_rules.py",code:ce,desc:"Binning algorithms (bins='fd', 'auto'), density normalization, and edge arrays"},2:{name:"02_multiclass_and_stacked_histograms.py",code:xe,desc:"Overlaid transparent distributions vs barstacked class comparisons"},3:{name:"03_cumulative_and_kde_overlays.py",code:pe,desc:"Gaussian PDF theoretical curves and empirical cumulative distribution (CDF)"}},_=a=>{navigator.clipboard.writeText(a),v(!0),setTimeout(()=>v(!1),2e3)},N=(a,s)=>{C(g=>({...g,[a]:s}))},S=()=>{let a=0;return H.forEach(s=>{b[s.id]===s.correctAnswer&&a++}),a},n=(()=>{const g=420/l,y=[];for(let t=0;t<l;t++){const o=60+t*g,d=(t-(l-1)/2)/((l-1)/4);let w=Math.exp(-.5*d*d),B=Math.exp(-.5*(d-1.2)*(d-1.2))*.7;const R=i?140:160;y.push({x:o,w:g*.9,h1:w*R,h2:B*R})}return y})();return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-violet-900/40 via-purple-900/30 to-indigo-900/40 border border-violet-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-violet-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 5: Histogram with plt.hist()"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Understand feature distributions and probability densities in machine learning datasets. Master binning estimators (",e.jsx("code",{className:"text-violet-300 font-mono",children:"bins='fd'"}),", ",e.jsx("code",{className:"text-violet-300 font-mono",children:"'auto'"}),"), density normalization (",e.jsx("code",{className:"text-violet-300 font-mono",children:"density=True"}),"), Gaussian PDF overlays, and multi-class classification separation histograms."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30 flex items-center gap-1.5",children:[e.jsx(Z,{className:"w-3.5 h-3.5"})," plt.hist()"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(K,{className:"w-3.5 h-3.5"})," PDF & CDF Analysis"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-violet-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"Before applying algorithms like Linear Regression or Gaussian Naive Bayes, Debangshu and Abhronila always plot feature histograms. If a feature like ',e.jsx("code",{className:"text-slate-200",children:"Customer Income"})," is heavily right-skewed, the histogram immediately tells us that a log transformation ",e.jsx("code",{className:"text-violet-300 font-mono",children:"np.log1p(x)"}),' is needed before training!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Distribution Studio",icon:Z},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:L},{id:"quiz",label:"MCQ Assessment",icon:D}].map(a=>{const s=a.icon;return e.jsxs("button",{onClick:()=>O(a.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${p===a.id?"border-violet-500 text-violet-400 bg-violet-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(s,{className:"w-4 h-4"}),a.label]},a.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[p==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(Y,{className:"text-violet-400 w-5 h-5"}),"Histogram & Density Controls"]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Number of Bins (bins parameter)"}),e.jsxs("span",{className:"text-violet-400 font-mono",children:[l," bins"]})]}),e.jsx("input",{type:"range",min:"5",max:"35",step:"1",value:l,onChange:a=>k(parseInt(a.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-violet-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 mt-1",children:[e.jsx("span",{children:"5 (Under-smoothed)"}),e.jsx("span",{children:"35 (Over-granular)"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Y-Axis Metric Scaling"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>A(!1),className:`px-3 py-2 rounded-lg text-xs font-semibold border transition ${i?"border-slate-800 bg-slate-950 text-slate-400":"border-violet-500 bg-violet-950/60 text-violet-300 ring-1 ring-violet-500"}`,children:"Count (Frequency)"}),e.jsx("button",{onClick:()=>A(!0),className:`px-3 py-2 rounded-lg text-xs font-semibold border transition ${i?"border-violet-500 bg-violet-950/60 text-violet-300 ring-1 ring-violet-500":"border-slate-800 bg-slate-950 text-slate-400"}`,children:"density=True (PDF)"})]})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300",children:"Gaussian Normal PDF Curve Overlay"}),e.jsx("button",{onClick:()=>E(!c),className:`px-3 py-1 rounded text-xs font-bold transition ${c?"bg-violet-600 text-white":"bg-slate-800 text-slate-400"}`,children:c?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300",children:"Multi-Class Class Separation (Approved vs Rejected)"}),e.jsx("button",{onClick:()=>F(!x),className:`px-3 py-1 rounded text-xs font-bold transition ${x?"bg-violet-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(U,{className:"w-4 h-4 text-violet-400"}),"Live Histogram Distribution"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-violet-300 border border-slate-800",children:["bins=",l," | density=",i?"True":"False"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(a=>e.jsx("line",{x1:"50",y1:a,x2:"490",y2:a,stroke:"#1e293b",strokeDasharray:"3,3"},a)),e.jsx("line",{x1:"50",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),n.map((a,s)=>e.jsxs("g",{children:[e.jsx("rect",{x:a.x,y:200-a.h1,width:a.w,height:a.h1,fill:"#8b5cf6",opacity:x?"0.6":"0.85",stroke:"#4c1d95",strokeWidth:"1",rx:"2"}),x&&e.jsx("rect",{x:a.x,y:200-a.h2,width:a.w,height:a.h2,fill:"#ef4444",opacity:"0.55",stroke:"#991b1b",strokeWidth:"1",rx:"2"})]},s)),c&&!x&&e.jsx("path",{d:"M 60 198 Q 165 190 270 40 T 480 198",fill:"none",stroke:"#f43f5e",strokeWidth:"3"}),x?e.jsxs("g",{children:[e.jsx("rect",{x:"330",y:"25",width:"145",height:"50",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("rect",{x:"340",y:"36",width:"12",height:"12",fill:"#8b5cf6",rx:"2"}),e.jsx("text",{x:"360",y:"46",fill:"#cbd5e1",fontSize:"10",children:"Class 1: Approved"}),e.jsx("rect",{x:"340",y:"54",width:"12",height:"12",fill:"#ef4444",rx:"2"}),e.jsx("text",{x:"360",y:"64",fill:"#cbd5e1",fontSize:"10",children:"Class 0: Rejected"})]}):c?e.jsxs("g",{children:[e.jsx("rect",{x:"330",y:"25",width:"145",height:"30",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("line",{x1:"340",y1:"40",x2:"365",y2:"40",stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("text",{x:"375",y:"44",fill:"#f43f5e",fontSize:"10",fontWeight:"bold",children:"Normal PDF"})]}):null,e.jsx("text",{x:"270",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Applicant Credit Score (Bins)"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:i?"Probability Density":"Frequency Count"})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(Q,{className:"w-3.5 h-3.5 text-violet-400"}),"Python Matplotlib Code:"]}),e.jsx("pre",{className:"text-violet-300",children:x?`ax.hist(approved, bins=${l}, density=${i?"True":"False"}, alpha=0.6, color='#8b5cf6', label='Approved')
ax.hist(rejected, bins=${l}, density=${i?"True":"False"}, alpha=0.5, color='#ef4444', label='Rejected')
ax.legend()`:`counts, edges, patches = ax.hist(data, bins=${l}, density=${i?"True":"False"}, color='#8b5cf6', rwidth=0.9)
${c?`ax.plot(x_range, normal_pdf, color='#f43f5e', lw=2.5, label='Normal PDF')
ax.legend()`:""}`})]})]})]})}),p==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-violet-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore binning strategies, multi-class overlays, and theoretical PDF curves."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(a=>e.jsxs("button",{onClick:()=>I(a),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${m===a?"bg-violet-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",a]},a))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-violet-400",children:f[m].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:f[m].desc})]}),e.jsxs("button",{onClick:()=>_(f[m].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:f[m].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-violet-400 w-5 h-5"}),"Histogram & Density Estimation Reference"]}),e.jsxs("button",{onClick:()=>_(ae),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ae})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(D,{className:"text-violet-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of histogram parameters, density scaling, and binning rules."})]}),h&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-violet-950 border border-violet-500/40 text-violet-300 text-sm font-bold",children:["Score: ",S()," / ",H.length," (",Math.round(S()/H.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:H.map((a,s)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[s+1,". ",a.question]}),e.jsx("div",{className:"space-y-2",children:a.options.map((g,y)=>{const t=b[a.id]===y,o=a.correctAnswer===y;let d="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return h?o?d="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":t&&!o&&(d="border-rose-500 bg-rose-950/40 text-rose-200"):t&&(d="border-violet-500 bg-violet-950/50 text-violet-200 ring-1 ring-violet-500"),e.jsx("button",{onClick:()=>!h&&N(a.id,y),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${d}`,children:g},y)})}),h&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-violet-300",children:"Explanation:"})," ",a.explanation]})]},a.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{C({}),T(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>T(!0),disabled:Object.keys(b).length<H.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-violet-600/30",children:"Submit Quiz"})]})]})]})]})}const De=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),he=`"""\r
=============================================================================\r
TOPIC 6: Scatter Plot with plt.scatter()\r
Script 01: Multi-Dimensional Mapping (X, Y, Size, Color & Colorbar)\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. 4-Dimensional Feature Visualization in a 2D Canvas")\r
\r
np.random.seed(42)\r
n_samples = 150\r
\r
# Simulating House Price Features:\r
# X: Square Footage, Y: House Price, Size (s): Number of Bedrooms, Color (c): Distance to City\r
sqft = np.random.uniform(800, 3500, n_samples)\r
price = 15 + 0.03 * sqft + np.random.normal(0, 10, n_samples) # Lakh INR\r
bedrooms = np.random.randint(1, 6, n_samples)\r
dist_to_city = np.random.uniform(2, 35, n_samples) # Kilometers\r
\r
fig, ax = plt.subplots(figsize=(9, 5))\r
\r
# 4D scatter plot: x, y, s (marker area in pt^2), c (numerical colormap)\r
scatter = ax.scatter(\r
    sqft,\r
    price,\r
    s=bedrooms * 25,             # 3rd dimension: Marker area\r
    c=dist_to_city,             # 4th dimension: Continuous color\r
    cmap='viridis_r',           # Reversed viridis (closer to city = brighter)\r
    alpha=0.8,\r
    edgecolors='#0f172a',\r
    linewidth=0.8\r
)\r
\r
ax.set_title("Housing Market Feature Exploration (4 Dimensions)", fontsize=12, fontweight='bold')\r
ax.set_xlabel("Square Footage (sq ft)")\r
ax.set_ylabel("Property Price (Lakh INR)")\r
ax.grid(True, linestyle="--", alpha=0.3)\r
\r
# Add Colorbar for 4th feature\r
cbar = fig.colorbar(scatter, ax=ax)\r
cbar.set_label("Distance to Metro Station (km)", rotation=270, labelpad=15)\r
\r
# Add Marker Size Legend for 3rd feature\r
for beds in [1, 3, 5]:\r
    ax.scatter([], [], s=beds*25, c='gray', alpha=0.7, edgecolors='black', label=f'{beds} BHK')\r
ax.legend(title="Bedrooms", loc="upper left", frameon=True)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ 4-Dimensional scatter plot rendered with continuous colorbar and size legend.")\r
`,be=`"""\r
=============================================================================\r
TOPIC 6: Scatter Plot with plt.scatter()\r
Script 02: Classification Clusters & Regression Trendline Fit\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Linear Regression Trendline Overlay on Scatter Plot")\r
\r
np.random.seed(42)\r
experience = np.random.uniform(1, 15, 60)\r
salary = 3.5 + 1.8 * experience + np.random.normal(0, 2.5, 60) # Lakhs / annum\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# 1. Scatter with Ordinary Least Squares (OLS) Trendline\r
ax1.scatter(experience, salary, color='#0284c7', edgecolor='#0f172a', s=55, alpha=0.85, label='Actual Candidates')\r
\r
# Compute Best Fit Line using np.polyfit (degree 1)\r
slope, intercept = np.polyfit(experience, salary, 1)\r
x_line = np.linspace(experience.min(), experience.max(), 100)\r
y_line = slope * x_line + intercept\r
\r
ax1.plot(x_line, y_line, color='#ef4444', lw=2.5, linestyle='--', label=f'OLS Fit: y = {slope:.2f}x + {intercept:.2f}')\r
ax1.set_title("Experience vs Salary Regression Fit", fontweight='bold')\r
ax1.set_xlabel("Years of Experience")\r
ax1.set_ylabel("Salary (LPA)")\r
ax1.legend()\r
ax1.grid(True, linestyle=":", alpha=0.4)\r
\r
# 2. Multi-Class Clustering (3 Synthetic Customer Segments)\r
cluster_0 = np.random.randn(50, 2) + np.array([2, 2])\r
cluster_1 = np.random.randn(50, 2) + np.array([7, 8])\r
cluster_2 = np.random.randn(50, 2) + np.array([3, 10])\r
\r
ax2.scatter(cluster_0[:, 0], cluster_0[:, 1], color='#10b981', marker='o', s=50, label='Cohort 0 (Budget)', edgecolor='black')\r
ax2.scatter(cluster_1[:, 0], cluster_1[:, 1], color='#6366f1', marker='^', s=55, label='Cohort 1 (Premium)', edgecolor='black')\r
ax2.scatter(cluster_2[:, 0], cluster_2[:, 1], color='#f59e0b', marker='s', s=50, label='Cohort 2 (Tech-Savvy)', edgecolor='black')\r
\r
ax2.set_title("K-Means 3-Cluster Segmentation Scatter", fontweight='bold')\r
ax2.set_xlabel("Feature 1 (Spending Score)")\r
ax2.set_ylabel("Feature 2 (Engagement Frequency)")\r
ax2.legend()\r
ax2.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Trendline regression and 3-class cluster scatter plots constructed.")\r
`,ue=`"""\r
=============================================================================\r
TOPIC 6: Scatter Plot with plt.scatter()\r
Script 03: Big Data Overplotting Solutions: Alpha vs Hexbin\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Tackling Overplotting with 10,000 Data Points")\r
\r
np.random.seed(42)\r
n_large = 10000\r
x = np.random.randn(n_large)\r
y = 0.6 * x + np.random.randn(n_large) * 0.8\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# 1. High-Density Scatter with Low Alpha Transparency\r
ax1.scatter(x, y, color='#38bdf8', s=8, alpha=0.15, edgecolors='none')\r
ax1.set_title("1. Scatter with Low Alpha (alpha=0.15)", fontweight='bold')\r
ax1.set_xlabel("Feature X")\r
ax1.set_ylabel("Feature Y")\r
ax1.grid(True, linestyle=":", alpha=0.3)\r
\r
# 2. Hexagonal 2D Binning (ax.hexbin) - High performance for large datasets\r
hb = ax2.hexbin(x, y, gridsize=30, cmap='inferno', mincnt=1)\r
ax2.set_title("2. 2D Hexagonal Binning (ax.hexbin)", fontweight='bold')\r
ax2.set_xlabel("Feature X")\r
ax2.set_ylabel("Feature Y")\r
\r
cb = fig.colorbar(hb, ax=ax2)\r
cb.set_label("Sample Density Count in Hexagon", rotation=270, labelpad=15)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Overplotting tackled via alpha transparency and 2D hexagonal binning.")\r
`,re="MATPLOTLIB ESSENTIALS: TOPIC 6 NOTE\r\n=============================================================================\r\nTOPIC: Scatter Plots (plt.scatter / ax.scatter) & High-Dimensional Mapping\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. CORE FUNCTION SIGNATURE:\r\n   - `ax.scatter(x, y, s=None, c=None, marker=None, cmap=None, norm=None, vmin=None, vmax=None, alpha=None, linewidths=None, edgecolors=None, **kwargs)`\r\n   - Parameters:\r\n     * `s`: Marker area in points squared (`pt^2`). Can be scalar or array for 3rd continuous feature.\r\n     * `c`: Marker color. Can be a single color or array of values for 4th feature mapped through `cmap`.\r\n     * `cmap`: Colormap name (`'viridis'`, `'plasma'`, `'inferno'`, `'coolwarm'`).\r\n     * `edgecolors`: Border color around markers (e.g., `'black'`, `'none'`).\r\n\r\n2. ADDING COLORBARS:\r\n   - `scatter = ax.scatter(x, y, c=z, cmap='viridis')`\r\n   - `cbar = fig.colorbar(scatter, ax=ax)`\r\n   - `cbar.set_label(\"Feature Z Label\", rotation=270, labelpad=15)`\r\n\r\n3. FITTING REGRESSION TRENDLINES:\r\n   - Calculate polynomial slope & intercept: `slope, intercept = np.polyfit(x, y, deg=1)`\r\n   - Generate points: `x_line = np.linspace(x.min(), x.max(), 100)`\r\n   - Plot overlay: `ax.plot(x_line, slope * x_line + intercept, 'r--')`\r\n\r\n4. OVERPLOTTING MITIGATION STRATEGIES:\r\n   - Alpha transparency: Reduce `alpha` to `0.1` - `0.3` to reveal cluster density.\r\n   - Jittering: Add small Gaussian noise `np.random.normal(0, 0.05, len(x))` to discrete categorical points.\r\n   - Hexagonal 2D Binning: `ax.hexbin(x, y, gridsize=30, cmap='inferno')` aggregates dense data points into 2D hexagonal frequency bins.\r\n",q=[{id:1,question:"In `ax.scatter(x, y, s=size_array, c=color_array)`, what physical quantity does the parameter `s` specify?",options:["Marker radius in inches","Marker area in points squared (pt²)","Marker circumference in pixels","Marker opacity percentage"],correctAnswer:1,explanation:"In Matplotlib's `scatter()`, the `s` parameter defines the marker's area in points squared (`pt^2`), meaning doubling `s` doubles the visual area."},{id:2,question:"How do you attach an interactive/visual color scale legend (Colorbar) to a scatter plot colored by a continuous variable?",options:["ax.legend(colorbar=True)","fig.colorbar(scatter_artist, ax=ax)","plt.color_scale(scatter_artist)","ax.show_palette()"],correctAnswer:1,explanation:"`fig.colorbar(scatter_artist, ax=ax)` attaches a colorbar matching the colormap and normalization of the scatter plot artist."},{id:3,question:"When plotting 50,000 overlapping continuous points where dots blend into an uninterpretable solid block (overplotting), what is a superior Matplotlib 2D alternative?",options:["ax.hexbin(x, y, gridsize=30, cmap='inferno')","ax.plot(x, y, 'o')","ax.pie(x)","ax.bar(x, y)"],correctAnswer:0,explanation:"`ax.hexbin()` computes 2D hexagonal spatial histogram bins, mapping point density to color intensity and avoiding overplotting bottlenecks."},{id:4,question:"Which NumPy function is used alongside `ax.scatter()` to compute the slope and intercept for a linear trendline overlay?",options:["np.linear_model()","np.polyfit(x, y, 1)","np.trendline(x, y)","np.gradient(x, y)"],correctAnswer:1,explanation:"`np.polyfit(x, y, deg=1)` calculates the least-squares polynomial coefficients (slope and intercept) for a straight line."}];function ge(){const[p,O]=r.useState("studio"),[m,I]=r.useState(1),[u,v]=r.useState(!1),[l,k]=r.useState("regression"),[i,A]=r.useState(.8),[c,E]=r.useState(6),[x,F]=r.useState(!0),[b,C]=r.useState(!0),[h,T]=r.useState(!0),[f,_]=r.useState({}),[N,S]=r.useState(!1),j={1:{name:"01_scatter_plots_and_marker_properties.py",code:he,desc:"4D visualization mapping features to X, Y, Size (s), Color (c), and Colorbars"},2:{name:"02_multiclass_decision_boundaries_scatter.py",code:be,desc:"Classification clusters and OLS regression trendline fitting with np.polyfit"},3:{name:"03_handling_overplotting_alpha_and_hexbin.py",code:ue,desc:"Overplotting solutions: transparency alpha tuning and 2D hexbinning"}},n=t=>{navigator.clipboard.writeText(t),v(!0),setTimeout(()=>v(!1),2e3)},a=(t,o)=>{_(d=>({...d,[t]:o}))},s=()=>{let t=0;return q.forEach(o=>{f[o.id]===o.correctAnswer&&t++}),t},g=[{x:80,y:175,beds:1,dist:30,color:"#3b82f6"},{x:120,y:160,beds:2,dist:25,color:"#06b6d4"},{x:150,y:140,beds:2,dist:20,color:"#10b981"},{x:190,y:130,beds:3,dist:18,color:"#10b981"},{x:230,y:110,beds:3,dist:15,color:"#84cc16"},{x:270,y:105,beds:4,dist:12,color:"#eab308"},{x:310,y:85,beds:4,dist:10,color:"#f97316"},{x:360,y:70,beds:5,dist:6,color:"#ef4444"},{x:410,y:55,beds:5,dist:4,color:"#ec4899"},{x:450,y:45,beds:6,dist:2,color:"#a855f7"},{x:160,y:155,beds:1,dist:28,color:"#3b82f6"},{x:210,y:125,beds:2,dist:22,color:"#06b6d4"},{x:290,y:95,beds:3,dist:14,color:"#84cc16"},{x:390,y:65,beds:4,dist:8,color:"#f97316"}],y=[{x:90,y:160,cluster:0,color:"#10b981",shape:"circle"},{x:110,y:175,cluster:0,color:"#10b981",shape:"circle"},{x:130,y:150,cluster:0,color:"#10b981",shape:"circle"},{x:100,y:140,cluster:0,color:"#10b981",shape:"circle"},{x:380,y:60,cluster:1,color:"#6366f1",shape:"triangle"},{x:410,y:80,cluster:1,color:"#6366f1",shape:"triangle"},{x:440,y:50,cluster:1,color:"#6366f1",shape:"triangle"},{x:390,y:95,cluster:1,color:"#6366f1",shape:"triangle"},{x:230,y:70,cluster:2,color:"#f59e0b",shape:"square"},{x:250,y:90,cluster:2,color:"#f59e0b",shape:"square"},{x:270,y:60,cluster:2,color:"#f59e0b",shape:"square"},{x:240,y:110,cluster:2,color:"#f59e0b",shape:"square"}];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-amber-900/40 via-orange-900/30 to-rose-900/40 border border-amber-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 6: Scatter Plot with plt.scatter()"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Discover correlations, feature interactions, and cluster boundaries in continuous spaces. Master 4-dimensional visual mapping (X, Y, Size ",e.jsx("code",{className:"text-amber-300 font-mono",children:"s"}),", Color ",e.jsx("code",{className:"text-amber-300 font-mono",children:"c"}),"), colorbars, regression trendlines, and overplotting solutions like 2D ",e.jsx("code",{className:"text-amber-300 font-mono",children:"hexbin"}),"."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5",children:[e.jsx(J,{className:"w-3.5 h-3.5"})," 4D Scatter Mapping"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1.5",children:[e.jsx(K,{className:"w-3.5 h-3.5"})," Trendline & Clustering"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-amber-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"When Sachin and Swadeep examined the Barrackpore real estate dataset, a simple 2D plot of SqFt vs Price missed the whole story. By encoding ',e.jsx("code",{className:"text-amber-300",children:"Bedrooms"})," into marker size ",e.jsx("code",{className:"text-amber-300 font-mono",children:"s=df['beds']*25"})," and ",e.jsx("code",{className:"text-amber-300",children:"Distance_to_Metro"})," into color ",e.jsx("code",{className:"text-amber-300 font-mono",children:"c=df['metro_dist']"}),' with a colormap, they spotted non-linear luxury clusters immediately!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Scatter Studio",icon:J},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:L},{id:"quiz",label:"MCQ Assessment",icon:D}].map(t=>{const o=t.icon;return e.jsxs("button",{onClick:()=>O(t.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${p===t.id?"border-amber-500 text-amber-400 bg-amber-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(o,{className:"w-4 h-4"}),t.label]},t.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[p==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(Y,{className:"text-amber-400 w-5 h-5"}),"Scatter Dimension Mapping"]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Dataset Scenario"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>k("regression"),className:`px-3 py-2.5 rounded-lg text-xs font-semibold border transition ${l==="regression"?"border-amber-500 bg-amber-950/60 text-amber-300 ring-1 ring-amber-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:"Housing Regression (4D)"}),e.jsx("button",{onClick:()=>k("clusters"),className:`px-3 py-2.5 rounded-lg text-xs font-semibold border transition ${l==="clusters"?"border-amber-500 bg-amber-950/60 text-amber-300 ring-1 ring-amber-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:"K-Means 3 Clusters"})]})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Opacity (alpha)"}),e.jsx("span",{className:"text-amber-400 font-mono",children:i})]}),e.jsx("input",{type:"range",min:"0.2",max:"1.0",step:"0.1",value:i,onChange:t=>A(parseFloat(t.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Base Marker Size"}),e.jsxs("span",{className:"text-amber-400 font-mono",children:[c," pt"]})]}),e.jsx("input",{type:"range",min:"3",max:"10",step:"1",value:c,onChange:t=>E(parseInt(t.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"})]})]}),l==="regression"?e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-800",children:[e.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"3rd Dim: Size by Bedrooms (s=...)"}),e.jsx("button",{onClick:()=>F(!x),className:`px-3 py-1 rounded text-xs font-bold transition ${x?"bg-amber-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"4th Dim: Color by Metro Dist (c=...)"}),e.jsx("button",{onClick:()=>C(!b),className:`px-3 py-1 rounded text-xs font-bold transition ${b?"bg-amber-600 text-white":"bg-slate-800 text-slate-400"}`,children:b?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"OLS Regression Trendline"}),e.jsx("button",{onClick:()=>T(!h),className:`px-3 py-1 rounded text-xs font-bold transition ${h?"bg-amber-600 text-white":"bg-slate-800 text-slate-400"}`,children:h?"ON":"OFF"})]})]}):e.jsx("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400",children:"Cluster scenario renders 3 distinct cohorts with differentiated geometric marker shapes (circles, squares, triangles) and cluster centroid colors."})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(U,{className:"w-4 h-4 text-amber-400"}),"Live Scatter Canvas"]}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-amber-300 border border-slate-800 capitalize",children:l==="regression"?"4D Feature Exploration":"3-Class Clustered Space"})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"50",y1:t,x2:"480",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"50",y1:"200",x2:"480",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),l==="regression"?e.jsxs(e.Fragment,{children:[h&&e.jsx("line",{x1:"70",y1:"180",x2:"460",y2:"40",stroke:"#ef4444",strokeWidth:"2.5",strokeDasharray:"5,5"}),g.map((t,o)=>{const d=x?c+t.beds*2:c+2,w=b?t.color:"#38bdf8";return e.jsx("circle",{cx:t.x,cy:t.y,r:d,fill:w,opacity:i,stroke:"#0f172a",strokeWidth:"1.2"},o)}),b&&e.jsxs("g",{children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"cbarGrad",x1:"0",y1:"1",x2:"0",y2:"0",children:[e.jsx("stop",{offset:"0%",stopColor:"#3b82f6"}),e.jsx("stop",{offset:"50%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#ec4899"})]})}),e.jsx("rect",{x:"475",y:"40",width:"10",height:"150",fill:"url(#cbarGrad)",rx:"2",stroke:"#334155"}),e.jsx("text",{x:"495",y:"45",fill:"#cbd5e1",fontSize:"8",children:"Near (2km)"}),e.jsx("text",{x:"495",y:"190",fill:"#cbd5e1",fontSize:"8",children:"Far (30km)"})]}),e.jsx("text",{x:"265",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Square Footage (sq ft)"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Price (Lakh INR)"})]}):e.jsxs(e.Fragment,{children:[y.map((t,o)=>{const d=c+4;return t.shape==="square"?e.jsx("rect",{x:t.x-d/2,y:t.y-d/2,width:d,height:d,fill:t.color,opacity:i,stroke:"#0f172a",strokeWidth:"1.2"},o):t.shape==="triangle"?e.jsx("polygon",{points:`${t.x},${t.y-d} ${t.x-d},${t.y+d/2} ${t.x+d},${t.y+d/2}`,fill:t.color,opacity:i,stroke:"#0f172a",strokeWidth:"1.2"},o):e.jsx("circle",{cx:t.x,cy:t.y,r:d/2,fill:t.color,opacity:i,stroke:"#0f172a",strokeWidth:"1.2"},o)}),e.jsxs("g",{children:[e.jsx("rect",{x:"330",y:"25",width:"145",height:"60",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("circle",{cx:"345",cy:"38",r:"4",fill:"#10b981"}),e.jsx("text",{x:"358",y:"41",fill:"#cbd5e1",fontSize:"9",children:"Cohort 0 (Budget)"}),e.jsx("polygon",{points:"345,48 341,56 349,56",fill:"#6366f1"}),e.jsx("text",{x:"358",y:"55",fill:"#cbd5e1",fontSize:"9",children:"Cohort 1 (Premium)"}),e.jsx("rect",{x:"341",y:"62",width:"8",height:"8",fill:"#f59e0b"}),e.jsx("text",{x:"358",y:"69",fill:"#cbd5e1",fontSize:"9",children:"Cohort 2 (Tech)"})]}),e.jsx("text",{x:"265",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Feature 1: Spending Score"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Feature 2: Engagement Frequency"})]})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(Q,{className:"w-3.5 h-3.5 text-amber-400"}),"Python Matplotlib Code:"]}),e.jsx("pre",{className:"text-amber-300",children:l==="regression"?`scatter = ax.scatter(sqft, price, s=${x?"bedrooms * 25":"50"}, c=${b?"dist_to_metro":"'#38bdf8'"}, cmap='viridis', alpha=${i})
${b?`cbar = fig.colorbar(scatter, ax=ax); cbar.set_label('Distance to Metro (km)')
`:""}${h?`slope, intercept = np.polyfit(sqft, price, 1)
ax.plot(sqft, slope*sqft + intercept, 'r--', label='OLS Fit')
`:""}ax.legend()`:`ax.scatter(c0[:,0], c0[:,1], color='#10b981', marker='o', label='Cohort 0', alpha=${i})
ax.scatter(c1[:,0], c1[:,1], color='#6366f1', marker='^', label='Cohort 1', alpha=${i})
ax.scatter(c2[:,0], c2[:,1], color='#f59e0b', marker='s', label='Cohort 2', alpha=${i})
ax.legend()`})]})]})]})}),p==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-amber-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore 4D multi-feature mapping, regression overlays, and hexbin overplotting solutions."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(t=>e.jsxs("button",{onClick:()=>I(t),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${m===t?"bg-amber-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",t]},t))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-amber-400",children:j[m].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:j[m].desc})]}),e.jsxs("button",{onClick:()=>n(j[m].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:j[m].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-amber-400 w-5 h-5"}),"Scatter Plot Technical Reference Notes"]}),e.jsxs("button",{onClick:()=>n(re),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:re})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(D,{className:"text-amber-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of multi-dimensional scatter mapping, colorbars, and hexbinning."})]}),N&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-amber-950 border border-amber-500/40 text-amber-300 text-sm font-bold",children:["Score: ",s()," / ",q.length," (",Math.round(s()/q.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:q.map((t,o)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[o+1,". ",t.question]}),e.jsx("div",{className:"space-y-2",children:t.options.map((d,w)=>{const B=f[t.id]===w,R=t.correctAnswer===w;let $="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return N?R?$="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":B&&!R&&($="border-rose-500 bg-rose-950/40 text-rose-200"):B&&($="border-amber-500 bg-amber-950/50 text-amber-200 ring-1 ring-amber-500"),e.jsx("button",{onClick:()=>!N&&a(t.id,w),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${$}`,children:d},w)})}),N&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-amber-300",children:"Explanation:"})," ",t.explanation]})]},t.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),S(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>S(!0),disabled:Object.keys(f).length<q.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-amber-600 text-white hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-amber-600/30",children:"Submit Quiz"})]})]})]})]})}const Pe=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),fe=`"""\r
=============================================================================\r
TOPIC 7: Pie Chart with plt.pie()\r
Script 01: Slices, Explode Offsets, Autopct & Shadows\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Classic Exploded Pie Chart for Class Balance Analysis")\r
\r
# Machine Learning Target Class Distribution in Fraud Detection Dataset\r
labels = ['Legitimate (Normal)', 'Card Fraud', 'Wire Fraud', 'Account Takeover']\r
counts = [8400, 450, 280, 170]\r
colors = ['#10b981', '#ef4444', '#f59e0b', '#8b5cf6']\r
\r
# Explode the fraud slices away from the main legitimate transactions\r
explode = (0, 0.12, 0.15, 0.20)\r
\r
fig, ax = plt.subplots(figsize=(7, 5))\r
\r
wedges, texts, autotexts = ax.pie(\r
    counts,\r
    explode=explode,\r
    labels=labels,\r
    colors=colors,\r
    autopct='%1.1f%%',\r
    pctdistance=0.75,\r
    startangle=140,\r
    shadow=True,\r
    wedgeprops={'edgecolor': '#0f172a', 'linewidth': 1.2}\r
)\r
\r
# Customizing percentage label font properties\r
for autotext in autotexts:\r
    autotext.set_color('white')\r
    autotext.set_fontsize(9)\r
    autotext.set_weight('bold')\r
\r
for text in texts:\r
    text.set_fontsize(9.5)\r
\r
ax.set_title("Target Class Imbalance in Fraud Detection", fontsize=12, fontweight='bold', pad=15)\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Exploded Pie chart generated with custom percentage formatting.")\r
`,ye=`"""\r
=============================================================================\r
TOPIC 7: Pie Chart with plt.pie()\r
Script 02: Modern Donut Charts & Central KPI Overlays\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Donut Chart with Center Circle Patch & KPI Label")\r
\r
platforms = ['Mobile App', 'Web Portal', 'API Integration', 'POS Terminals']\r
shares = [48, 26, 16, 10]\r
colors = ['#38bdf8', '#818cf8', '#c084fc', '#f472b6']\r
\r
fig, ax = plt.subplots(figsize=(7, 5))\r
\r
# Plot standard pie chart\r
wedges, texts, autotexts = ax.pie(\r
    shares,\r
    labels=platforms,\r
    colors=colors,\r
    autopct='%1.0f%%',\r
    pctdistance=0.82,\r
    startangle=90,\r
    wedgeprops=dict(width=0.35, edgecolor='#0f172a', linewidth=2)\r
)\r
\r
for at in autotexts:\r
    at.set_color('#ffffff')\r
    at.set_fontweight('bold')\r
\r
# Central Metric / KPI Annotation inside Donut hole\r
ax.text(\r
    0, 0,\r
    "TOTAL\\n1.2M\\nEvents",\r
    ha='center',\r
    va='center',\r
    fontsize=11,\r
    fontweight='bold',\r
    color='#38bdf8'\r
)\r
\r
ax.set_title("Coder & AccoTax Multi-Channel Traffic Mix", fontsize=12, fontweight='bold', pad=15)\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Modern Donut chart created using wedgeprops(width=0.35).")\r
`,je=`"""\r
=============================================================================\r
TOPIC 7: Pie Chart with plt.pie()\r
Script 03: Nested / Double Ring Donut Charts for Hierarchies\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Nested Concentric Donut Rings")\r
\r
# Outer Ring: Specific Sub-models (e.g., ResNet, VGG, BERT, GPT, XGB, RF)\r
outer_counts = [20, 15, 25, 20, 12, 8]\r
outer_colors = ['#38bdf8', '#0284c7', '#a855f7', '#7e22ce', '#10b981', '#059669']\r
\r
# Inner Ring: Broad ML Paradigms (Vision, NLP, Tabular)\r
inner_counts = [35, 45, 20]\r
inner_colors = ['#0ea5e9', '#9333ea', '#10b981']\r
\r
fig, ax = plt.subplots(figsize=(7, 7))\r
\r
# Outer Ring (radius=1.0, width=0.3)\r
ax.pie(\r
    outer_counts,\r
    radius=1.0,\r
    colors=outer_colors,\r
    wedgeprops=dict(width=0.3, edgecolor='#0f172a', linewidth=1.5),\r
    startangle=90\r
)\r
\r
# Inner Ring (radius=0.7, width=0.3)\r
ax.pie(\r
    inner_counts,\r
    radius=0.7,\r
    colors=inner_colors,\r
    labels=['Computer Vision', 'NLP LLMs', 'Tabular ML'],\r
    labeldistance=0.45,\r
    rotatelabels=True,\r
    textprops=dict(color='white', fontsize=8, fontweight='bold', ha='center'),\r
    wedgeprops=dict(width=0.3, edgecolor='#0f172a', linewidth=1.5),\r
    startangle=90\r
)\r
\r
ax.set_title("Hierarchical ML Model Deployment Share", fontsize=12, fontweight='bold')\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Nested double-ring donut chart successfully constructed!")\r
`,ne="MATPLOTLIB ESSENTIALS: TOPIC 7 NOTE\r\n=============================================================================\r\nTOPIC: Pie & Donut Charts (plt.pie, explode, autopct, nested rings)\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. CORE FUNCTION SIGNATURE:\r\n   - `patches, texts, autotexts = ax.pie(x, explode=None, labels=None, colors=None, autopct=None, pctdistance=0.6, shadow=False, labeldistance=1.1, startangle=0, wedgeprops=None, **kwargs)`\r\n   - Parameters:\r\n     * `autopct`: String formatting template (e.g. `'%1.1f%%'`) or a callable function to render percentages.\r\n     * `explode`: Tuple of fractions specifying radial distance offsets for highlighting target slices (e.g. `(0, 0.1, 0)`).\r\n     * `startangle`: Angle (in degrees counter-clockwise from the +X axis) at which the first slice starts (commonly 90 or 140).\r\n     * `pctdistance`: Radial distance (0.0 to 1.0) where `autopct` percentage text is placed.\r\n\r\n2. CREATING DONUT CHARTS:\r\n   - Modern Technique: Set `wedgeprops=dict(width=0.35, edgecolor='w')` to carve out the center directly.\r\n   - Classic Patch Technique: Draw a circular patch at the origin:\r\n     ```python\r\n     centre_circle = plt.Circle((0,0), 0.70, fc='white')\r\n     ax.add_artist(centre_circle)\r\n     ```\r\n   - Center KPI Text: `ax.text(0, 0, \"KPI\", ha='center', va='center')`\r\n\r\n3. NESTED / CONCENTRIC DONUT CHARTS:\r\n   - Combine two `ax.pie()` calls with different `radius` parameters (e.g., Outer `radius=1.0`, Inner `radius=0.7`).\r\n\r\n4. BEST PRACTICE GUIDELINES IN MACHINE LEARNING:\r\n   - Use pie/donut charts strictly for 2 to 5 distinct categories summing to 100% (e.g. Class Balance, Platform Market Share).\r\n   - If there are > 6 categories or subtle fractional differences, always prefer a horizontal bar chart (`plt.barh()`) for precise human angle comparison.\r\n",W=[{id:1,question:"Which parameter in `plt.pie()` causes a specific slice to be pulled outward from the center for visual emphasis?",options:["detach","explode","offset_slice","pull"],correctAnswer:1,explanation:"`explode` takes a tuple/list of float offsets (e.g., `explode=(0, 0.1, 0)`) specifying how far each slice is offset radially from the center."},{id:2,question:"What is the cleanest modern way to transform a standard Matplotlib Pie chart into a hollow Donut chart?",options:["Passing `wedgeprops=dict(width=0.35)` to carve an inner hollow radius","Setting `pie_type='donut'`","Setting `hollow=True`","Using `plt.donut()`"],correctAnswer:0,explanation:"Setting `wedgeprops=dict(width=0.35)` specifies the radial width of each wedge, leaving the center hollow to create a clean Donut chart."},{id:3,question:"In `plt.pie()`, what does `autopct='%1.1f%%'` accomplish?",options:["Automatically scales data so it totals 100","Formats and prints the calculated percentage on each slice with 1 decimal place followed by a percent sign","Automatically chooses colors for the wedges","Enables interactive 3D rotation"],correctAnswer:1,explanation:"`autopct` uses standard Python string formatting (or a callable) to display percentages, where `%1.1f%%` outputs values like `45.2%`."},{id:4,question:"Why do data visualization best practices discourage using pie charts for datasets with more than 6-7 categories?",options:["Matplotlib crashes with more than 7 wedges","Human perception struggles to accurately compare angles and wedge areas of many thin slices, making bar charts far more readable","Pie charts do not support labels","Pie charts only work with integer numbers"],correctAnswer:1,explanation:"Human vision is significantly better at comparing linear lengths (bars) than subtle angle or area differences among multiple thin pie slices."}];function we(){const[p,O]=r.useState("studio"),[m,I]=r.useState(1),[u,v]=r.useState(!1),[l,k]=r.useState(!0),[i,A]=r.useState(55),[c,E]=r.useState(12),[x,F]=r.useState(90),[b,C]=r.useState({}),[h,T]=r.useState(!1),f={1:{name:"01_pie_charts_and_proportions.py",code:fe,desc:"Slices, explode offsets, percentage formatting (autopct), and drop shadows"},2:{name:"02_donut_charts_and_center_circles.py",code:ye,desc:"Modern donut charts with wedgeprops width carving and central KPI metric overlays"},3:{name:"03_nested_pie_charts_hierarchical.py",code:je,desc:"Nested concentric double-ring donut charts for hierarchical data structures"}},_=n=>{navigator.clipboard.writeText(n),v(!0),setTimeout(()=>v(!1),2e3)},N=(n,a)=>{C(s=>({...s,[n]:a}))},S=()=>{let n=0;return W.forEach(a=>{b[a.id]===a.correctAnswer&&n++}),n},j=[{label:"Normal (Legitimate)",pct:68,color:"#10b981",explode:0},{label:"Card Fraud",pct:18,color:"#ef4444",explode:c},{label:"Wire Fraud",pct:9,color:"#f59e0b",explode:c*.7},{label:"Account Takeover",pct:5,color:"#8b5cf6",explode:c*.5}];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-rose-900/40 via-pink-900/30 to-purple-900/40 border border-rose-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 7: Pie & Donut Charts with plt.pie()"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Master categorical proportion and class balance visualization in machine learning. Learn slice explosion (",e.jsx("code",{className:"text-rose-300 font-mono",children:"explode"}),"), precision percentage formatting (",e.jsx("code",{className:"text-rose-300 font-mono",children:"autopct"}),"), modern Donut charts with central KPI annotations, and nested double-ring hierarchies."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1.5",children:[e.jsx(ee,{className:"w-3.5 h-3.5"})," plt.pie()"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5",children:[e.jsx(K,{className:"w-3.5 h-3.5"})," Donut & Nested"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-rose-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-rose-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"When Susmita and Swadeep built an anomaly detection pipeline for banking fraud, legitimate records were 98% and fraud was 2%. A plain pie chart made the fraud slice almost invisible. By exploding the target slice with ',e.jsx("code",{className:"text-rose-300 font-mono",children:"explode=(0, 0.15)"}),' and turning it into a Donut chart with the total count in the center, the class imbalance was instantly clear!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Pie & Donut Studio",icon:ee},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:L},{id:"quiz",label:"MCQ Assessment",icon:D}].map(n=>{const a=n.icon;return e.jsxs("button",{onClick:()=>O(n.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${p===n.id?"border-rose-500 text-rose-400 bg-rose-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(a,{className:"w-4 h-4"}),n.label]},n.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[p==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(Y,{className:"text-rose-400 w-5 h-5"}),"Wedge & Geometry Configurator"]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Chart Style Geometry"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>k(!1),className:`px-3 py-2.5 rounded-lg text-xs font-semibold border transition ${l?"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700":"border-rose-500 bg-rose-950/60 text-rose-300 ring-1 ring-rose-500"}`,children:"Solid Pie Chart"}),e.jsx("button",{onClick:()=>k(!0),className:`px-3 py-2.5 rounded-lg text-xs font-semibold border transition ${l?"border-rose-500 bg-rose-950/60 text-rose-300 ring-1 ring-rose-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:"Modern Donut (wedgeprops)"})]})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[l&&e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Hole Radius (Center Cutout)"}),e.jsxs("span",{className:"text-rose-400 font-mono",children:[i,"%"]})]}),e.jsx("input",{type:"range",min:"30",max:"75",step:"5",value:i,onChange:n=>A(parseInt(n.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-rose-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Target Slice Explode Offset"}),e.jsx("span",{className:"text-rose-400 font-mono",children:(c/100).toFixed(2)})]}),e.jsx("input",{type:"range",min:"0",max:"30",step:"2",value:c,onChange:n=>E(parseInt(n.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-rose-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"startangle (Degrees)"}),e.jsxs("span",{className:"text-rose-400 font-mono",children:[x,"°"]})]}),e.jsx("input",{type:"range",min:"0",max:"360",step:"15",value:x,onChange:n=>F(parseInt(n.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-rose-500"})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(U,{className:"w-4 h-4 text-rose-400"}),"Live Pie/Donut Visual Canvas"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-rose-300 border border-slate-800",children:["startangle=",x,"° | ",l?`width=${(100-i)/100}`:"solid"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[e.jsxs("g",{transform:`rotate(${x-90} 180 125)`,children:[e.jsx("path",{d:"M 180 125 L 180 35 A 90 90 0 1 1 97 160 Z",fill:"#10b981",stroke:"#0f172a",strokeWidth:"2"}),e.jsx("g",{transform:`translate(${c*.8}, ${c*.8})`,children:e.jsx("path",{d:"M 180 125 L 97 160 A 90 90 0 0 1 95 85 Z",fill:"#ef4444",stroke:"#0f172a",strokeWidth:"2"})}),e.jsx("path",{d:"M 180 125 L 95 85 A 90 90 0 0 1 135 45 Z",fill:"#f59e0b",stroke:"#0f172a",strokeWidth:"2"}),e.jsx("path",{d:"M 180 125 L 135 45 A 90 90 0 0 1 180 35 Z",fill:"#8b5cf6",stroke:"#0f172a",strokeWidth:"2"}),l&&e.jsx("circle",{cx:"180",cy:"125",r:i*.9,fill:"#0b0f19",stroke:"#1e293b",strokeWidth:"2"})]}),l&&e.jsxs("g",{children:[e.jsx("text",{x:"180",y:"118",fill:"#f8fafc",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"9,300"}),e.jsx("text",{x:"180",y:"134",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Total Trans"})]}),e.jsxs("g",{transform:"translate(320, 45)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"150",fill:"#0f172a",rx:"6",stroke:"#334155"}),e.jsx("text",{x:"15",y:"22",fill:"#f8fafc",fontSize:"11",fontWeight:"bold",children:"Class Breakdown"}),j.map((n,a)=>e.jsxs("g",{transform:`translate(15, ${38+a*28})`,children:[e.jsx("rect",{x:"0",y:"0",width:"12",height:"12",fill:n.color,rx:"2"}),e.jsxs("text",{x:"20",y:"10",fill:"#cbd5e1",fontSize:"9.5",children:[n.label," (",n.pct,"%)"]})]},a))]})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(Q,{className:"w-3.5 h-3.5 text-rose-400"}),"Generated Matplotlib Python Code:"]}),e.jsx("pre",{className:"text-rose-300",children:`explode = (0, ${(c/100).toFixed(2)}, 0, 0)
wedges, texts, autotexts = ax.pie(
    counts,
    explode=explode,
    labels=labels,
    colors=colors,
    autopct='%1.1f%%',
    startangle=${x}${l?`,
    wedgeprops=dict(width=${((100-i)/100).toFixed(2)}, edgecolor='#0f172a', linewidth=2)`:""}
)
${l?`ax.text(0, 0, 'TOTAL\\n9.3k', ha='center', va='center', fontweight='bold')
`:""}ax.set_title("Fraud Class Distribution")
plt.show()`})]})]})]})}),p==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-rose-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore pie chart explosion, modern donut wedgeprops, and nested hierarchical rings."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(n=>e.jsxs("button",{onClick:()=>I(n),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${m===n?"bg-rose-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",n]},n))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-rose-400",children:f[m].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:f[m].desc})]}),e.jsxs("button",{onClick:()=>_(f[m].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:f[m].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-rose-400 w-5 h-5"}),"Pie & Donut Chart Technical Notes"]}),e.jsxs("button",{onClick:()=>_(ne),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ne})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(D,{className:"text-rose-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of pie chart parameters, slice explosion, and donut charts."})]}),h&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-rose-950 border border-rose-500/40 text-rose-300 text-sm font-bold",children:["Score: ",S()," / ",W.length," (",Math.round(S()/W.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:W.map((n,a)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[a+1,". ",n.question]}),e.jsx("div",{className:"space-y-2",children:n.options.map((s,g)=>{const y=b[n.id]===g,t=n.correctAnswer===g;let o="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return h?t?o="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":y&&!t&&(o="border-rose-500 bg-rose-950/40 text-rose-200"):y&&(o="border-rose-500 bg-rose-950/50 text-rose-200 ring-1 ring-rose-500"),e.jsx("button",{onClick:()=>!h&&N(n.id,g),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${o}`,children:s},g)})}),h&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-rose-300",children:"Explanation:"})," ",n.explanation]})]},n.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{C({}),T(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>T(!0),disabled:Object.keys(b).length<W.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-rose-600/30",children:"Submit Quiz"})]})]})]})]})}const ze=Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})),ve=`"""\r
=============================================================================\r
TOPIC 8: Adding Titles, Labels and Legends\r
Script 01: Typography, LaTeX Mathematical Notation & Padding\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. LaTeX Mathematical Notation & Advanced Label Styling")\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
x = np.linspace(-3, 3, 200)\r
# Normal Gaussian Density formula\r
gaussian = (1 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * x**2)\r
# Logistic Sigmoid formula\r
sigmoid = 1 / (1 + np.exp(-x))\r
\r
ax.plot(x, gaussian, color='#38bdf8', lw=2.5, label=r'$\\mathcal{N}(x; 0, 1) = \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{x^2}{2}}$')\r
ax.plot(x, sigmoid, color='#f43f5e', lw=2.5, linestyle='--', label=r'$\\sigma(x) = \\frac{1}{1 + e^{-x}}$')\r
\r
# High-impact typography with padding\r
ax.set_title(\r
    "Mathematical Comparison of Gaussian vs Logistic Sigmoid",\r
    fontsize=12,\r
    fontweight='bold',\r
    color='#0f172a',\r
    pad=15\r
)\r
ax.set_xlabel("Input Space $x \\in \\mathbb{R}$", fontsize=10, labelpad=10)\r
ax.set_ylabel("Probability / Output Magnitude", fontsize=10, labelpad=10)\r
\r
# Multi-column LaTeX Legend\r
ax.legend(\r
    loc="upper left",\r
    fontsize=9.5,\r
    framealpha=0.9,\r
    edgecolor='#cbd5e1',\r
    shadow=True\r
)\r
ax.grid(True, linestyle=":", alpha=0.5)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Rendered LaTeX mathematical notations and formatted labels successfully.")\r
`,Ne=`"""\r
=============================================================================\r
TOPIC 8: Adding Titles, Labels and Legends\r
Script 02: Legend Placement & bbox_to_anchor Outside Canvas\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Placing Legends Outside Plot Canvas with bbox_to_anchor")\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
x = np.linspace(0, 10, 100)\r
colors = ['#0284c7', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#ef4444']\r
\r
for i, c in enumerate(colors, 1):\r
    ax.plot(x, np.sin(x + i*0.5) * (1 / i**0.5), color=c, lw=2, label=f'Sensor {i:02d} (Freq {i*2}Hz)')\r
\r
ax.set_title("Multi-Sensor Real-Time Stream", fontweight='bold')\r
ax.set_xlabel("Time (seconds)")\r
ax.set_ylabel("Amplitude (mV)")\r
\r
# Place legend completely OUTSIDE the axes to the right\r
# bbox_to_anchor=(x_pos, y_pos) where (1.02, 1) puts it just beyond right border\r
ax.legend(\r
    bbox_to_anchor=(1.02, 1),\r
    loc='upper left',\r
    borderaxespad=0.,\r
    frameon=True,\r
    title="Sensor Nodes",\r
    title_fontsize=9.5,\r
    fontsize=8.5\r
)\r
ax.grid(True, linestyle="--", alpha=0.3)\r
\r
# Notice: bbox_inches='tight' is essential when saving figures with external legends!\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ External legend positioned with bbox_to_anchor=(1.02, 1).")\r
`,Se=`"""\r
=============================================================================\r
TOPIC 8: Adding Titles, Labels and Legends\r
Script 03: Attaching Multiple Legends to a Single Axes Object\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Adding Multiple Independent Legends with ax.add_artist()")\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
x = np.arange(1, 11)\r
# Model 1\r
line1, = ax.plot(x, x**1.2, 'b-', label='ResNet-50 (Architecture)')\r
line2, = ax.plot(x, x**1.4, 'b--', label='ViT-Base (Architecture)')\r
\r
# Optimizers\r
line3, = ax.plot(x, x**1.1, 'r-', label='AdamW (Optimizer)')\r
line4, = ax.plot(x, x**1.3, 'r:', label='SGD+Momentum (Optimizer)')\r
\r
# Legend 1: Architectures (Top Left)\r
first_legend = ax.legend(handles=[line1, line2], loc='upper left', title='Architectures')\r
\r
# CRITICAL STEP: Add the first legend manually as an Artist to the Axes\r
# Calling ax.legend() again without this step will overwrite the first legend!\r
ax.add_artist(first_legend)\r
\r
# Legend 2: Optimizers (Bottom Right)\r
ax.legend(handles=[line3, line4], loc='lower right', title='Optimizers')\r
\r
ax.set_title("Neural Network Convergence with Dual Independent Legends", fontweight='bold')\r
ax.set_xlabel("Epochs")\r
ax.set_ylabel("Metric Scaling")\r
ax.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Two distinct legends attached to a single Axes using ax.add_artist().")\r
`,le="MATPLOTLIB ESSENTIALS: TOPIC 8 NOTE\r\n=============================================================================\r\nTOPIC: Titles, Axis Labels, LaTeX Math & Advanced Legend Placement\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. TITLES & AXIS LABELS:\r\n   - Super Title (Figure-wide): `fig.suptitle(\"Overall System Dashboard\", fontsize=14, y=0.98)`\r\n   - Subplot Title: `ax.set_title(\"Subplot Specific\", fontsize=11, pad=12, loc='left'|'center'|'right')`\r\n   - Axis Labels: `ax.set_xlabel(\"Epochs\", labelpad=8, fontsize=10)`\r\n   - LaTeX Expressions: Wrap LaTeX syntax in raw strings with dollar signs (e.g. `r'$\\mathcal{L}_{BCE} = -y \\log(\\hat{y})$'`).\r\n\r\n2. LEGEND CONFIGURATION (ax.legend):\r\n   - Location String Codes: `'best'`, `'upper right'`, `'upper left'`, `'lower left'`, `'lower right'`, `'right'`, `'center left'`, `'center right'`, `'lower center'`, `'upper center'`, `'center'`.\r\n   - Multi-Column Layout: `ncol=2` or `ncols=3` formats legend entries side-by-side horizontally.\r\n   - Framing & Shadow: `frameon=True`, `framealpha=0.85`, `facecolor='#1e293b'`, `edgecolor='#475569'`, `shadow=True`.\r\n\r\n3. PLACING LEGENDS OUTSIDE THE PLOT (bbox_to_anchor):\r\n   - `ax.legend(bbox_to_anchor=(1.02, 1), loc='upper left', borderaxespad=0)`\r\n   - When saving with external legends: Always use `plt.savefig(..., bbox_inches='tight')` so the external box is not cropped out.\r\n\r\n4. MULTIPLE LEGENDS ON A SINGLE AXES:\r\n   - By default, calling `ax.legend()` a second time replaces/removes the first legend.\r\n   - To keep both:\r\n     ```python\r\n     leg1 = ax.legend(handles=[l1, l2], loc='upper left')\r\n     ax.add_artist(leg1)  # Pins the first legend artist to canvas\r\n     ax.legend(handles=[l3, l4], loc='lower right')\r\n     ```\r\n",G=[{id:1,question:"Why should raw strings (`r'...'`) with dollar signs be used when rendering mathematical formulas in Matplotlib titles and labels?",options:["To prevent Python from interpreting backslashes as escape characters before Matplotlib's built-in TeX engine parses them","To force GPU acceleration","To convert numbers to currency automatically","To compress memory footprint"],correctAnswer:0,explanation:"Prefixing with `r` creates a Python raw string so backslashes (like `\\alpha` or `\\frac`) are passed literally to Matplotlib's mathtext LaTeX renderer without syntax errors."},{id:2,question:"Which argument in `ax.legend()` allows positioning the legend outside the subplot boundaries?",options:["outside=True","bbox_to_anchor=(x, y)","detach_canvas=True","external_coords=(x, y)"],correctAnswer:1,explanation:"`bbox_to_anchor=(x, y)` anchors the legend box relative to the Axes or Figure coordinate space (e.g. `(1.02, 1)` places it immediately to the right of the plot area)."},{id:3,question:"What happens if you call `ax.legend()` twice in sequence on the same Axes without using `ax.add_artist()`?",options:["Both legends appear side-by-side automatically","The second legend call completely replaces/destroys the first legend","An Exception is raised","A nested sub-legend is constructed"],correctAnswer:1,explanation:"Calling `ax.legend()` overwrites the current Axes legend attribute. You must manually register the first legend with `ax.add_artist(leg1)` before creating the second."},{id:4,question:"How can you arrange 6 legend labels into 3 columns side-by-side?",options:["ax.legend(ncols=3) or ax.legend(ncol=3)","ax.legend(columns=3)","ax.legend(grid=(2, 3))","ax.legend(split=3)"],correctAnswer:0,explanation:"`ncol=3` (or `ncols=3` in Matplotlib 3.6+) organizes legend entries across 3 horizontal columns."}];function _e(){const[p,O]=r.useState("studio"),[m,I]=r.useState(1),[u,v]=r.useState(!1),[l,k]=r.useState("upper_left"),[i,A]=r.useState(1),[c,E]=r.useState("sigmoid"),[x,F]=r.useState(14),[b,C]=r.useState({}),[h,T]=r.useState(!1),f={1:{name:"01_titles_labels_and_latex.py",code:ve,desc:"LaTeX mathematical notation, raw string formatting, and label padding"},2:{name:"02_legend_positioning_and_bbox.py",code:Ne,desc:"Legend placement strategies, multi-column layouts, and bbox_to_anchor"},3:{name:"03_multiple_legends_and_handlers.py",code:Se,desc:"Pinning dual independent legends to a single Axes using ax.add_artist"}},_=s=>{navigator.clipboard.writeText(s),v(!0),setTimeout(()=>v(!1),2e3)},N=(s,g)=>{C(y=>({...y,[s]:g}))},S=()=>{let s=0;return G.forEach(g=>{b[g.id]===g.correctAnswer&&s++}),s},j={sigmoid:{name:"Logistic Sigmoid Activation",latexStr:"$\\sigma(z) = \\frac{1}{1 + e^{-z}}$",displayTitle:"Sigmoid Activation: σ(z) = 1 / (1 + e⁻ᶻ)"},bce:{name:"Binary Cross-Entropy Loss",latexStr:"$\\mathcal{L} = -[y \\log(\\hat{y}) + (1-y)\\log(1-\\hat{y})]$",displayTitle:"Binary Cross-Entropy: ℒ = -[y log(ŷ) + (1-y)log(1-ŷ)]"},gaussian:{name:"Gaussian Normal Distribution",latexStr:"$\\mathcal{N}(\\mu, \\sigma^2) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$",displayTitle:"Gaussian Normal PDF: N(μ, σ²)"}},a=(()=>{switch(l){case"upper_right":return{x:330,y:35};case"lower_right":return{x:330,y:145};case"outside":return{x:445,y:35};default:return{x:55,y:35}}})();return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-teal-900/40 via-cyan-900/30 to-sky-900/40 border border-teal-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-teal-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 8: Adding Titles, Labels & Legends"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Elevate your ML figures from raw plots to publication-grade figures. Master LaTeX mathematical formulas (",e.jsx("code",{className:"text-teal-300 font-mono",children:"r'$\\sigma(z)$'"}),"), figure super-titles, label padding, multi-column legends (",e.jsx("code",{className:"text-teal-300 font-mono",children:"ncol=2"}),"), external placement (",e.jsx("code",{className:"text-teal-300 font-mono",children:"bbox_to_anchor"}),"), and dual-legend pinning."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1.5",children:[e.jsx(te,{className:"w-3.5 h-3.5"})," LaTeX Math"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5",children:[e.jsx(oe,{className:"w-3.5 h-3.5"})," bbox_to_anchor"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-teal-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"In data science research papers, figures without clear LaTeX math notation or with overlapping legends get rejected immediately. When Debangshu placed a legend with 8 model names directly over his test loss curves, it obscured the minimum error point! Moving it outside with ',e.jsx("code",{className:"text-teal-300 font-mono",children:"bbox_to_anchor=(1.02, 1)"}),' resolved the clutter instantly."']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Legend & Typography Studio",icon:te},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:L},{id:"quiz",label:"MCQ Assessment",icon:D}].map(s=>{const g=s.icon;return e.jsxs("button",{onClick:()=>O(s.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${p===s.id?"border-teal-500 text-teal-400 bg-teal-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(g,{className:"w-4 h-4"}),s.label]},s.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[p==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(Y,{className:"text-teal-400 w-5 h-5"}),"Typography & Legend Layout"]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"LaTeX Math Title Formula"}),e.jsx("div",{className:"space-y-2",children:Object.keys(j).map(s=>e.jsxs("button",{onClick:()=>E(s),className:`w-full text-left p-2.5 rounded-lg text-xs font-medium border transition ${c===s?"border-teal-500 bg-teal-950/60 text-teal-300 ring-1 ring-teal-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-slate-200",children:j[s].name}),e.jsx("div",{className:"text-[11px] font-mono text-teal-400/80 mt-0.5",children:j[s].latexStr})]},s))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Legend Placement (loc & bbox_to_anchor)"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"upper_left",label:"Upper Left"},{id:"upper_right",label:"Upper Right"},{id:"lower_right",label:"Lower Right"},{id:"outside",label:"Outside (bbox_to_anchor)"}].map(s=>e.jsx("button",{onClick:()=>k(s.id),className:`px-3 py-2 rounded-lg text-xs font-medium border text-left transition ${l===s.id?"border-teal-500 bg-teal-950/60 text-teal-300 ring-1 ring-teal-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:s.label},s.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Legend Columns (ncol)"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[1,2,3].map(s=>e.jsxs("button",{onClick:()=>A(s),className:`py-1.5 rounded-lg text-xs font-semibold border text-center transition ${i===s?"border-teal-500 bg-teal-950 text-teal-300 ring-1 ring-teal-500":"border-slate-800 bg-slate-950 text-slate-400"}`,children:[s," ",s===1?"Column":"Cols"]},s))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Title & Label Padding (pad)"}),e.jsxs("span",{className:"text-teal-400 font-mono",children:[x," px"]})]}),e.jsx("input",{type:"range",min:"6",max:"24",step:"2",value:x,onChange:s=>F(parseInt(s.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-teal-500"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(U,{className:"w-4 h-4 text-teal-400"}),"Live Typography & Legend Canvas"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-teal-300 border border-slate-800",children:["loc='",l,"' | ncol=",i]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 560 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(s=>e.jsx("line",{x1:"45",y1:s,x2:l==="outside"?"435":"510",y2:s,stroke:"#1e293b",strokeDasharray:"3,3"},s)),e.jsx("line",{x1:"45",y1:"200",x2:l==="outside"?"435":"510",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"25",x2:"45",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("path",{d:"M 45 190 Q 140 185 240 110 T 435 30",fill:"none",stroke:"#0ea5e9",strokeWidth:"3"}),e.jsx("path",{d:"M 45 40 Q 200 45 280 140 T 435 195",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"4,4"}),e.jsx("text",{x:l==="outside"?"240":"280",y:25-x/3,fill:"#f8fafc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:j[c].displayTitle}),e.jsxs("g",{transform:`translate(${a.x}, ${a.y})`,children:[e.jsx("rect",{x:"0",y:"0",width:i===1?l==="outside"?110:130:i===2?190:240,height:i===1?50:35,fill:"#0f172a",rx:"4",stroke:"#334155",opacity:"0.95"}),i===1?e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"10",y1:"18",x2:"25",y2:"18",stroke:"#0ea5e9",strokeWidth:"2.5"}),e.jsx("text",{x:"32",y:"21",fill:"#cbd5e1",fontSize:"9",children:"Model A: Sigmoid"}),e.jsx("line",{x1:"10",y1:"36",x2:"25",y2:"36",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"3,3"}),e.jsx("text",{x:"32",y:"39",fill:"#cbd5e1",fontSize:"9",children:"Model B: Baseline"})]}):e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"10",y1:"20",x2:"22",y2:"20",stroke:"#0ea5e9",strokeWidth:"2.5"}),e.jsx("text",{x:"28",y:"23",fill:"#cbd5e1",fontSize:"8.5",children:"Model A"}),e.jsx("line",{x1:"90",y1:"20",x2:"102",y2:"20",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"3,3"}),e.jsx("text",{x:"108",y:"23",fill:"#cbd5e1",fontSize:"8.5",children:"Model B"})]})]}),e.jsx("text",{x:l==="outside"?"240":"280",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Feature Dimension $x \\in \\mathbb{R}$"}),e.jsx("text",{x:"15",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 15 110)",children:"Output Magnitude"})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(Q,{className:"w-3.5 h-3.5 text-teal-400"}),"Generated Matplotlib Python Code:"]}),e.jsx("pre",{className:"text-teal-300",children:`ax.set_title(r"${j[c].latexStr}", fontsize=12, pad=${x})
ax.set_xlabel(r"Feature Space $x \\in \\mathbb{R}$", labelpad=8)
${l==="outside"?`ax.legend(bbox_to_anchor=(1.02, 1), loc='upper left', ncol=${i}, frameon=True)`:`ax.legend(loc='${l.replace("_"," ")}', ncol=${i}, shadow=True)`}`})]})]})]})}),p==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-teal-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore LaTeX mathtext, legend positioning with bbox_to_anchor, and multi-legend handlers."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(s=>e.jsxs("button",{onClick:()=>I(s),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${m===s?"bg-teal-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",s]},s))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-teal-400",children:f[m].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:f[m].desc})]}),e.jsxs("button",{onClick:()=>_(f[m].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:f[m].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-teal-400 w-5 h-5"}),"Typography & Legend Placement Reference"]}),e.jsxs("button",{onClick:()=>_(le),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:le})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(D,{className:"text-teal-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of LaTeX typography, bbox_to_anchor, and legend handlers."})]}),h&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-teal-950 border border-teal-500/40 text-teal-300 text-sm font-bold",children:["Score: ",S()," / ",G.length," (",Math.round(S()/G.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:G.map((s,g)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[g+1,". ",s.question]}),e.jsx("div",{className:"space-y-2",children:s.options.map((y,t)=>{const o=b[s.id]===t,d=s.correctAnswer===t;let w="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return h?d?w="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":o&&!d&&(w="border-rose-500 bg-rose-950/40 text-rose-200"):o&&(w="border-teal-500 bg-teal-950/50 text-teal-200 ring-1 ring-teal-500"),e.jsx("button",{onClick:()=>!h&&N(s.id,t),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${w}`,children:y},t)})}),h&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-teal-300",children:"Explanation:"})," ",s.explanation]})]},s.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{C({}),T(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>T(!0),disabled:Object.keys(b).length<G.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-teal-600 text-white hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-teal-600/30",children:"Submit Quiz"})]})]})]})]})}const Oe=Object.freeze(Object.defineProperty({__proto__:null,default:_e},Symbol.toStringTag,{value:"Module"})),Ce=`"""\r
=============================================================================\r
TOPIC 9: Setting Axis Limits\r
Script 01: Precision Limits, Margins & Tight Autoscaling\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Setting Explicit Limits vs Setting Margins")\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 4.5))\r
\r
x = np.linspace(0, 100, 100)\r
# Model training accuracy converging towards 100%\r
acc = 100 / (1 + 9 * np.exp(-0.06 * x))\r
\r
# 1. Without explicit limits: Matplotlib adds 5% default margin padding\r
ax1.plot(x, acc, color='#0284c7', lw=2.5)\r
ax1.set_title("1. Default Autoscale (With Auto Margins)", fontweight='bold')\r
ax1.set_xlabel("Epoch")\r
ax1.set_ylabel("Accuracy (%)")\r
ax1.grid(True, linestyle=":", alpha=0.4)\r
\r
# 2. With strict business limits (e.g. Accuracy fixed 0 to 100, Epochs 0 to 100)\r
ax2.plot(x, acc, color='#10b981', lw=2.5)\r
ax2.set_xlim(0, 100)\r
ax2.set_ylim(0, 105)\r
ax2.axhline(100, color='#ef4444', linestyle='--', label='100% Ideal Ceiling')\r
ax2.set_title("2. Explicit Limits: ax.set_xlim(0, 100), set_ylim(0, 105)", fontweight='bold')\r
ax2.set_xlabel("Epoch")\r
ax2.set_ylabel("Accuracy (%)")\r
ax2.legend()\r
ax2.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Explicit axis limits and autoscale constraints demonstrated successfully.")\r
`,Te=`"""\r
=============================================================================\r
TOPIC 9: Setting Axis Limits\r
Script 02: Inverted Axes & Equal Aspect Ratios in ML Geometry\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Equal Aspect Ratio (ax.set_aspect('equal')) for Euclidean Distance")\r
\r
np.random.seed(42)\r
# Principal Component Analysis (PCA) 2D Projection\r
pca1 = np.random.normal(0, 2, 100)\r
pca2 = np.random.normal(0, 1, 100)\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 5))\r
\r
# 1. Distorted aspect ratio (Default: stretches axes independently)\r
ax1.scatter(pca1, pca2, color='#8b5cf6', alpha=0.7, edgecolor='black')\r
# Draw a unit circle to illustrate distortion\r
theta = np.linspace(0, 2*np.pi, 100)\r
ax1.plot(np.cos(theta)*2, np.sin(theta)*2, 'r--', label='Circle Radius = 2')\r
ax1.set_title("1. Default Aspect (Distorted Euclidean Distance)", fontweight='bold')\r
ax1.set_xlabel("PC 1")\r
ax1.set_ylabel("PC 2")\r
ax1.legend()\r
ax1.grid(True, linestyle=":", alpha=0.4)\r
\r
# 2. Equal Aspect ratio (Preserves true geometric circularity and distance)\r
ax2.scatter(pca1, pca2, color='#10b981', alpha=0.7, edgecolor='black')\r
ax2.plot(np.cos(theta)*2, np.sin(theta)*2, 'r--', label='True Circle Radius = 2')\r
ax2.set_aspect('equal') # 1 unit in X = 1 unit in Y\r
ax2.set_title("2. ax.set_aspect('equal') (Geometric Integrity)", fontweight='bold')\r
ax2.set_xlabel("PC 1")\r
ax2.set_ylabel("PC 2")\r
ax2.legend()\r
ax2.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Aspect ratio normalization demonstrated for PCA distance preservation.")\r
`,ke=`"""\r
=============================================================================\r
TOPIC 9: Setting Axis Limits\r
Script 03: Logarithmic & Symmetrical Log (symlog) Limits\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Standard Log vs Symlog for Negative / Zero Values")\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# 1. Standard Logarithmic Scale for Regularization Alpha spanning 8 decades\r
alphas = np.logspace(-6, 2, 100)\r
# Ridge/Lasso Coefficients decay\r
ridge_coefs = 10 / (1 + alphas * 100)\r
\r
ax1.plot(alphas, ridge_coefs, color='#38bdf8', lw=2.5)\r
ax1.set_xscale('log')\r
ax1.set_xlim(1e-6, 1e2)\r
ax1.set_title("1. Standard Log Scale: ax.set_xscale('log')", fontweight='bold')\r
ax1.set_xlabel("L2 Regularization Alpha (log scale)")\r
ax1.set_ylabel("Weight Magnitude")\r
ax1.grid(True, which="both", linestyle=":", alpha=0.5)\r
\r
# 2. Symmetrical Log (symlog) - Allows values spanning [-1000 to +1000] including 0!\r
# Gradient updates that oscillate between positive and negative values\r
steps = np.arange(100)\r
gradients = (np.sin(steps * 0.2) * 10 ** (np.random.uniform(-2, 3, 100)))\r
\r
ax2.plot(steps, gradients, color='#ec4899', lw=1.8, marker='.')\r
ax2.set_yscale('symlog', linthresh=0.01) # Linear range between -0.01 and +0.01\r
ax2.set_title("2. Symmetrical Log: ax.set_yscale('symlog', linthresh=0.01)", fontweight='bold')\r
ax2.set_xlabel("Optimization Step")\r
ax2.set_ylabel("Gradient (symlog scale)")\r
ax2.grid(True, which="both", linestyle=":", alpha=0.5)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Log and Symmetrical Log (symlog) scaling demonstrated.")\r
`,ie="MATPLOTLIB ESSENTIALS: TOPIC 9 NOTE\r\n=============================================================================\r\nTOPIC: Axis Limits, Margins, Inversion & Aspect Ratio Control\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. EXPLICIT AXIS LIMITS:\r\n   - `ax.set_xlim(left, right)` or `plt.xlim(xmin, xmax)`\r\n   - `ax.set_ylim(bottom, top)` or `plt.ylim(ymin, ymax)`\r\n   - Get current limits: `xmin, xmax = ax.get_xlim()`\r\n   - Setting limits automatically clamps zoom region and prevents misleading autoscaling.\r\n\r\n2. MARGINS & TIGHT AUTOSCALING:\r\n   - `ax.margins(x=0.0, y=0.05)`: Controls whitespace padding percentage around the data envelope.\r\n   - `ax.autoscale(enable=True, axis='both', tight=True)`: Removes all whitespace padding up to data extrema.\r\n\r\n3. INVERTING AXIS DIRECTIONS:\r\n   - `ax.invert_yaxis()` or `ax.set_ylim(top, bottom)` (reversed bounds)\r\n   - `ax.invert_xaxis()`\r\n   - Typical use cases: Matrix indices (row 0 at top), geological depth plots, leaderboard ranking tables.\r\n\r\n4. ASPECT RATIO NORMALIZATION:\r\n   - `ax.set_aspect('equal')`: Ensures 1 unit along the X-axis is physically equal in pixels to 1 unit along the Y-axis.\r\n   - Essential for: PCA projections, K-Means clustering, SVM margins, geographical coordinates where Euclidean distance distortion ruins interpretation.\r\n\r\n5. NON-LINEAR SCALES:\r\n   - `ax.set_xscale('log')` / `ax.set_yscale('log')`: Logarithmic base-10 scale (strictly positive values).\r\n   - `ax.set_yscale('symlog', linthresh=0.01)`: Symmetrical log allowing zero and negative numbers with a linear threshold near zero.\r\n   - `ax.set_yscale('logit')`: Scales probabilities in (0, 1) to logits.\r\n",X=[{id:1,question:"When plotting 2D Principal Component Analysis (PCA) or K-Means clusters, why is `ax.set_aspect('equal')` critical?",options:["It prevents Matplotlib from crashing on large arrays","It ensures 1 unit on the X-axis equals 1 unit on the Y-axis, preserving true Euclidean distances and preventing circular clusters from appearing stretched into ellipses","It normalizes values between 0 and 1 automatically","It removes the gridlines"],correctAnswer:1,explanation:"`ax.set_aspect('equal')` preserves true geometric distances so visual cluster separation accurately reflects mathematical Euclidean distance."},{id:2,question:"Which scale type should be used when data spans multiple orders of magnitude but contains both negative numbers and exact zeros?",options:["ax.set_yscale('log')","ax.set_yscale('symlog', linthresh=0.01)","ax.set_yscale('linear')","ax.set_yscale('exponential')"],correctAnswer:1,explanation:"Standard `log` scale is undefined for zero and negative values. `symlog` (symmetrical log) uses a linear mapping within `[-linthresh, +linthresh]` and logarithmic mapping beyond."},{id:3,question:"How can you invert the vertical Y-axis so that the origin (0) or highest rank is at the top of the chart?",options:["ax.flip_vertical()","ax.invert_yaxis()","ax.reverse(axis='y')","ax.set_direction('down')"],correctAnswer:1,explanation:"`ax.invert_yaxis()` inverts the direction of the Y-axis numbers, commonly used for image arrays, ranking boards, and depth profiles."},{id:4,question:"How do you strip all default whitespace margin padding around the plot line to clamp axes tightly to data boundaries?",options:["ax.set_margins(0, 0) or ax.autoscale(tight=True)","ax.tight_padding()","plt.no_margins()","ax.clamp_edges()"],correctAnswer:0,explanation:"`ax.margins(0)` or `ax.autoscale(tight=True)` sets the relative margin padding to zero, fixing axis limits to the exact data minimum and maximum."}];function Ae(){const[p,O]=r.useState("studio"),[m,I]=r.useState(1),[u,v]=r.useState(!1),[l,k]=r.useState(0),[i,A]=r.useState(100),[c,E]=r.useState(0),[x,F]=r.useState(100),[b,C]=r.useState(!1),[h,T]=r.useState(!1),[f,_]=r.useState(!1),[N,S]=r.useState({}),[j,n]=r.useState(!1),a={1:{name:"01_axis_limits_and_margins.py",code:Ce,desc:"Setting explicit limits (set_xlim, set_ylim), margins, and tight autoscaling"},2:{name:"02_inverted_and_aspect_ratio_limits.py",code:Te,desc:"Equal aspect ratios for PCA/Euclidean distances and inverted axes"},3:{name:"03_log_and_symlog_scales.py",code:ke,desc:"Logarithmic and symmetrical log (symlog) scaling for vast dynamic ranges"}},s=t=>{navigator.clipboard.writeText(t),v(!0),setTimeout(()=>v(!1),2e3)},g=(t,o)=>{S(d=>({...d,[t]:o}))},y=()=>{let t=0;return X.forEach(o=>{N[o.id]===o.correctAnswer&&t++}),t};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-blue-900/40 via-sky-900/30 to-indigo-900/40 border border-blue-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 9: Setting Axis Limits & Scales"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Gain precise viewport control over your machine learning charts. Master explicit limits (",e.jsx("code",{className:"text-blue-300 font-mono",children:"ax.set_xlim"}),", ",e.jsx("code",{className:"text-blue-300 font-mono",children:"ax.set_ylim"}),"), margin clamping, inverted axes for rankings, Euclidean aspect ratio normalization (",e.jsx("code",{className:"text-blue-300 font-mono",children:"ax.set_aspect('equal')"}),"), and logarithmic/symlog scaling."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5",children:[e.jsx(se,{className:"w-3.5 h-3.5"})," set_xlim & set_ylim"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(de,{className:"w-3.5 h-3.5"})," Log & Symlog Scales"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-blue-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"When Tuhina plotted learning rate decay from 0.1 down to 0.00001, on a linear axis all values after epoch 5 looked like a flat zero line! Switching to ',e.jsx("code",{className:"text-blue-300 font-mono",children:"ax.set_yscale('log')"})," and clamping ",e.jsx("code",{className:"text-blue-300 font-mono",children:"ax.set_xlim(0, 50)"}),' revealed the true exponential decay curve. Controlling axes limits is vital for honest data interpretation!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Limits & Scale Studio",icon:se},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:L},{id:"quiz",label:"MCQ Assessment",icon:D}].map(t=>{const o=t.icon;return e.jsxs("button",{onClick:()=>O(t.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${p===t.id?"border-blue-500 text-blue-400 bg-blue-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(o,{className:"w-4 h-4"}),t.label]},t.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[p==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(Y,{className:"text-blue-400 w-5 h-5"}),"Viewport Bounds & Scaling"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"ax.set_xlim X-Min"}),e.jsx("span",{className:"text-blue-400 font-mono",children:l})]}),e.jsx("input",{type:"range",min:"0",max:"40",value:l,onChange:t=>k(parseInt(t.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"ax.set_xlim X-Max"}),e.jsx("span",{className:"text-blue-400 font-mono",children:i})]}),e.jsx("input",{type:"range",min:"50",max:"100",value:i,onChange:t=>A(parseInt(t.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"})]})]}),e.jsxs("div",{className:"space-y-3 pt-2 border-t border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"ax.set_ylim Y-Min"}),e.jsxs("span",{className:"text-blue-400 font-mono",children:[c,"%"]})]}),e.jsx("input",{type:"range",min:"0",max:"50",value:c,onChange:t=>E(parseInt(t.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"ax.set_ylim Y-Max"}),e.jsxs("span",{className:"text-blue-400 font-mono",children:[x,"%"]})]}),e.jsx("input",{type:"range",min:"60",max:"120",value:x,onChange:t=>F(parseInt(t.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"})]})]}),e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-800",children:[e.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"ax.set_yscale('log')"}),e.jsx("button",{onClick:()=>C(!b),className:`px-3 py-1 rounded text-xs font-bold transition ${b?"bg-blue-600 text-white":"bg-slate-800 text-slate-400"}`,children:b?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"ax.invert_yaxis()"}),e.jsx("button",{onClick:()=>T(!h),className:`px-3 py-1 rounded text-xs font-bold transition ${h?"bg-blue-600 text-white":"bg-slate-800 text-slate-400"}`,children:h?"INVERTED":"NORMAL"})]}),e.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300",children:"ax.set_aspect('equal')"}),e.jsx("button",{onClick:()=>_(!f),className:`px-3 py-1 rounded text-xs font-bold transition ${f?"bg-blue-600 text-white":"bg-slate-800 text-slate-400"}`,children:f?"EQUAL":"AUTO"})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(U,{className:"w-4 h-4 text-blue-400"}),"Live Viewport Output"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-blue-300 border border-slate-800",children:["xlim=(",l,", ",i,") | ylim=(",c,", ",x,")"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"50",y1:t,x2:"480",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"50",y1:"200",x2:"480",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsxs("g",{transform:h?"scale(1, -1) translate(0, -220)":"",children:[e.jsx("path",{d:"M 50 190 C 180 180, 260 70, 480 45",fill:"none",stroke:"#38bdf8",strokeWidth:"3"}),e.jsx("line",{x1:"50",y1:"40",x2:"480",y2:"40",stroke:"#ef4444",strokeDasharray:"4,4",strokeWidth:"1.5"}),e.jsx("text",{x:"470",y:"32",fill:"#ef4444",fontSize:"9",textAnchor:"end",children:"100% Target"})]}),e.jsx("text",{x:"50",y:"215",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:l}),e.jsx("text",{x:"480",y:"215",fill:"#94a3b8",fontSize:"9",textAnchor:"middle",children:i}),e.jsxs("text",{x:"40",y:"203",fill:"#94a3b8",fontSize:"9",textAnchor:"end",children:[h?x:c,"%"]}),e.jsxs("text",{x:"40",y:"30",fill:"#94a3b8",fontSize:"9",textAnchor:"end",children:[h?c:x,"%"]}),e.jsx("text",{x:"265",y:"235",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Epochs (ax.set_xlim)"}),e.jsx("text",{x:"15",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 15 110)",children:b?"Accuracy (Log Scale)":"Accuracy (Percentage)"})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(Q,{className:"w-3.5 h-3.5 text-blue-400"}),"Generated Matplotlib Python Code:"]}),e.jsx("pre",{className:"text-blue-300",children:`ax.set_xlim(${l}, ${i})
ax.set_ylim(${c}, ${x})
${b?`ax.set_yscale('log')
`:""}${h?`ax.invert_yaxis()
`:""}${f?`ax.set_aspect('equal')
`:""}ax.plot(epochs, accuracy, color='#38bdf8')`})]})]})]})}),p==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-blue-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore axis limits, aspect ratio normalization, and log/symlog scaling."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(t=>e.jsxs("button",{onClick:()=>I(t),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${m===t?"bg-blue-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",t]},t))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-blue-400",children:a[m].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:a[m].desc})]}),e.jsxs("button",{onClick:()=>s(a[m].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:a[m].code})})]}),p==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-blue-400 w-5 h-5"}),"Axis Limits, Margins & Scaling Reference"]}),e.jsxs("button",{onClick:()=>s(ie),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[u?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(z,{className:"w-3.5 h-3.5"}),u?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ie})]}),p==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(D,{className:"text-blue-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of axis limits, margins, aspect ratio, and symlog scales."})]}),j&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-blue-950 border border-blue-500/40 text-blue-300 text-sm font-bold",children:["Score: ",y()," / ",X.length," (",Math.round(y()/X.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:X.map((t,o)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[o+1,". ",t.question]}),e.jsx("div",{className:"space-y-2",children:t.options.map((d,w)=>{const B=N[t.id]===w,R=t.correctAnswer===w;let $="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return j?R?$="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":B&&!R&&($="border-rose-500 bg-rose-950/40 text-rose-200"):B&&($="border-blue-500 bg-blue-950/50 text-blue-200 ring-1 ring-blue-500"),e.jsx("button",{onClick:()=>!j&&g(t.id,w),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${$}`,children:d},w)})}),j&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-blue-300",children:"Explanation:"})," ",t.explanation]})]},t.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{S({}),n(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>n(!0),disabled:Object.keys(N).length<X.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-blue-600/30",children:"Submit Quiz"})]})]})]})]})}const Ie=Object.freeze(Object.defineProperty({__proto__:null,default:Ae},Symbol.toStringTag,{value:"Module"}));export{De as T,Pe as a,ze as b,Oe as c,Ie as d};
