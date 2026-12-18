import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{cl as ee,g as R,i as O,l as E,u as z,y as G,p as P,C as $,aC as ce,b4 as Z,aw as te,bS as se}from"./vendor-icons-DglONwLN.js";const pe=`"""\r
01_scatterplot_hue_size.py\r
Title: Multi-dimensional Encoding with sns.scatterplot()\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import pandas as pd\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: sns.scatterplot() Multi-channel Visuals")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # Seaborn scatterplot allows encoding up to 5 dimensions on 2D space:\r
    # 1. x position\r
    # 2. y position\r
    # 3. hue (color category or continuous gradient)\r
    # 4. size (point diameter)\r
    # 5. style (marker shape: circle, square, triangle, x)\r
\r
    tips = sns.load_dataset("tips")\r
\r
    plt.figure(figsize=(9, 5))\r
    sns.scatterplot(\r
        data=tips,\r
        x="total_bill",\r
        y="tip",\r
        hue="time",\r
        style="smoker",\r
        size="size",\r
        sizes=(30, 200),\r
        alpha=0.85,\r
        palette="magma"\r
    )\r
\r
    plt.title("Multi-channel Scatter: Bill vs Tip by Meal Time, Smoker, and Table Size", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully generated multi-dimensional scatter plot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,xe=`"""\r
02_lineplot_aggregation_ci.py\r
Title: sns.lineplot() with Automatic Aggregation and Uncertainty Bands\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Time Series & Repeated Measurements")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # fmri dataset contains repeated signals across multiple subjects and time points\r
    fmri = sns.load_dataset("fmri")\r
\r
    plt.figure(figsize=(9, 5))\r
    # When multiple y measurements exist for the same x,\r
    # sns.lineplot() automatically aggregates the mean and draws a shaded 95% confidence band!\r
    sns.lineplot(\r
        data=fmri,\r
        x="timepoint",\r
        y="signal",\r
        hue="event",\r
        style="region",\r
        markers=True,\r
        dashes=False,\r
        errorbar="ci"\r
    )\r
\r
    plt.title("FMRI Signal over Timepoint with 95% Bootstrap Confidence Bands", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully generated lineplot with automatic aggregation.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,me=`"""\r
03_relplot_facets.py\r
Title: Figure-level Relationship Plotting with sns.relplot() Facets\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Faceting Subplots with sns.relplot()")\r
    print("   Instructor: Sukanta Hui | Students: Mahima, Tuhina, Sachin")\r
    print("=" * 65)\r
\r
    tips = sns.load_dataset("tips")\r
\r
    # sns.relplot() is the Figure-level entry point for relationship plots (kind="scatter" or kind="line").\r
    # It allows splitting subplots into rows and columns effortlessly using \`col\` and \`row\`!\r
    g = sns.relplot(\r
        data=tips,\r
        x="total_bill",\r
        y="tip",\r
        hue="smoker",\r
        col="time",\r
        row="sex",\r
        kind="scatter",\r
        height=3.5,\r
        aspect=1.2\r
    )\r
\r
    g.fig.subplots_adjust(top=0.9)\r
    g.fig.suptitle("Faceted Multi-panel Scatter Matrix: Bill vs Tip", fontsize=14)\r
    print("✓ Successfully generated multi-column faceted relationship plot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,re=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 5 - RELATIONSHIP PLOTS (SCATTERPLOT & LINEPLOT)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. RELATIONSHIP PLOTTING PARADIGM:\r
--------------------------------------------------------------------------------\r
Relationship plots visualize how two continuous variables relate to each other,\r
while conditioning on additional categorical or continuous dimensions.\r
\r
a) sns.scatterplot():\r
   - Used for bivariate continuous data pairs (e.g. Study Hours vs ML Score).\r
   - Visual encoding arguments:\r
     * hue: maps color (categorical or continuous colormap gradient)\r
     * size: scales marker area proportional to variable magnitude\r
     * sizes: tuple of (min_size, max_size) in points\r
     * style: maps different glyph markers (circles, crosses, squares)\r
     * alpha: controls opacity for dense overplotted clouds\r
\r
b) sns.lineplot():\r
   - Used for time series, ordered sequences, or repeated trial measurements.\r
   - Crucial automatic behavior: When multiple Y-values exist for each X-value,\r
     Seaborn calculates the mean line and automatically renders a shaded \r
     95% bootstrap confidence interval band!\r
   - Set errorbar=None to suppress the uncertainty shading.\r
\r
c) Figure-Level wrapper: sns.relplot()\r
   - Combines scatter and line into a unified interface:\r
     kind="scatter" (default) or kind="line"\r
   - Supports subgrid faceting across variables via \`col="var1"\` and \`row="var2"\`.\r
\r
2. BARRACKPORE BATCH MEMORY MANTRA:\r
--------------------------------------------------------------------------------\r
- "Axes-level functions (sns.scatterplot, sns.lineplot) go inside plt.subplots()."\r
- "Figure-level functions (sns.relplot) create their own multi-window grid automatically!"\r
`,W=[{id:1,question:"How many distinct visual dimensions can you simultaneously encode on a 2D `sns.scatterplot()`?",options:["Only 2 (X and Y)","Up to 5 (X, Y, hue, size, and style)","Exactly 100","Only 1"],correctAnswer:1,explanation:"Seaborn allows encoding X position, Y position, color (hue), point size (size), and marker glyph (style) simultaneously."},{id:2,question:"When `sns.lineplot()` receives multiple observations for the same x-coordinate, what does it automatically render by default?",options:["A single random point","An error exception","The mean trajectory line surrounded by a shaded 95% bootstrap confidence interval band","A pie chart"],correctAnswer:2,explanation:"`sns.lineplot()` aggregates repeated measurements into a mean line with a shaded confidence interval band."},{id:3,question:"Which figure-level function acts as the universal wrapper for scatterplot and lineplot across facet grids?",options:["sns.relplot()","sns.catplot()","sns.displot()","sns.pairplot()"],correctAnswer:0,explanation:"`sns.relplot()` is the figure-level function for relationship plots (with kind='scatter' or kind='line')."},{id:4,question:"In `sns.relplot()`, which parameters are used to create a 2D matrix of subplots conditioned on categorical variables?",options:["x_split and y_split","col and row","grid_x and grid_y","sub_a and sub_b"],correctAnswer:1,explanation:"`col` and `row` parameters facet the dataset into separate subplot columns and rows automatically."}],ue=[{name:"Debangshu",hours:14,score:92,projCount:5,dept:"Deep Learning",style:"circle"},{name:"Susmita",hours:16,score:96,projCount:6,dept:"Data Science",style:"square"},{name:"Swadeep",hours:8,score:72,projCount:2,dept:"Web ML",style:"cross"},{name:"Tuhina",hours:13,score:89,projCount:4,dept:"Data Science",style:"square"},{name:"Sachin",hours:10,score:78,projCount:3,dept:"Web ML",style:"cross"},{name:"Mahima",hours:15,score:95,projCount:5,dept:"Deep Learning",style:"circle"},{name:"Abhronila",hours:11,score:85,projCount:4,dept:"Data Science",style:"square"}],q=[{x:6,y:60,low:55,high:65},{x:8,y:72,low:67,high:77},{x:10,y:78,low:73,high:83},{x:12,y:84,low:79,high:89},{x:14,y:91,low:86,high:95},{x:16,y:96,low:92,high:99}],he={"Deep Learning":"#ec4899","Data Science":"#3b82f6","Web ML":"#10b981"};function be(){const[u,H]=l.useState("interactive"),[w,D]=l.useState(0),[y,S]=l.useState(!1),[x,M]=l.useState("scatter"),[h,L]=l.useState(!0),[m,I]=l.useState(!0),[c,T]=l.useState(!0),[v,_]=l.useState(!0),[j,C]=l.useState(null),[i,f]=l.useState({}),[b,k]=l.useState(!1),a=[{name:"01_scatterplot_hue_size.py",code:pe},{name:"02_lineplot_aggregation_ci.py",code:xe},{name:"03_relplot_facets.py",code:me}],t=r=>{navigator.clipboard.writeText(r),S(!0),setTimeout(()=>S(!1),2e3)},s=(r,o)=>{b||f(d=>({...d,[r]:o}))},n=()=>{let r=0;return W.forEach(o=>{i[o.id]===o.correctAnswer&&r++}),r},p=q.map(r=>{const o=60+(r.x-6)/10*400,d=240-(r.y-50)/50*190;return`${o},${d}`}).join(" "),g=()=>{const r=q.map(d=>{const N=60+(d.x-6)/10*400,A=240-(d.high-50)/50*190;return`${N},${A}`}),o=[...q].reverse().map(d=>{const N=60+(d.x-6)/10*400,A=240-(d.low-50)/50*190;return`${N},${A}`});return`M ${r[0]} ${r.slice(1).map(d=>`L ${d}`).join(" ")} ${o.map(d=>`L ${d}`).join(" ")} Z`};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 border border-sky-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ee,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 5"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Relationship Plots: scatterplot & lineplot"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Explore continuous statistical relationships. Encode multidimensional channels with hue, size, style, and automatic time series aggregation."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Relationship Plot Studio",icon:R},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:z}].map(r=>{const o=r.icon,d=u===r.id;return e.jsxs("button",{onClick:()=>H(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${d?"bg-sky-600 text-white shadow-lg shadow-sky-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(o,{className:"w-4 h-4"}),r.label]},r.id)})})]}),u==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(G,{className:"w-4 h-4"}),e.jsx("span",{children:"Plot Family & Encodings"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>M("scatter"),className:`p-2.5 rounded-xl text-xs font-semibold transition-all ${x==="scatter"?"bg-sky-600 text-white border border-sky-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"sns.scatterplot()"}),e.jsx("button",{onClick:()=>M("line"),className:`p-2.5 rounded-xl text-xs font-semibold transition-all ${x==="line"?"bg-sky-600 text-white border border-sky-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:"sns.lineplot()"})]}),x==="scatter"?e.jsxs("div",{className:"space-y-2 pt-2",children:[e.jsx("div",{className:"text-xs font-medium text-slate-300",children:"Visual Encoding Channels:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("button",{onClick:()=>L(!h),className:`w-full p-2.5 rounded-xl text-xs font-mono flex items-center justify-between border ${h?"bg-sky-950/60 border-sky-500 text-sky-300":"bg-slate-950 border-slate-800 text-slate-500"}`,children:[e.jsx("span",{children:'hue="Track" (Color)'}),e.jsx("span",{children:h?"✓ ON":"OFF"})]}),e.jsxs("button",{onClick:()=>I(!m),className:`w-full p-2.5 rounded-xl text-xs font-mono flex items-center justify-between border ${m?"bg-sky-950/60 border-sky-500 text-sky-300":"bg-slate-950 border-slate-800 text-slate-500"}`,children:[e.jsx("span",{children:'size="Projects" (Point Area)'}),e.jsx("span",{children:m?"✓ ON":"OFF"})]}),e.jsxs("button",{onClick:()=>T(!c),className:`w-full p-2.5 rounded-xl text-xs font-mono flex items-center justify-between border ${c?"bg-sky-950/60 border-sky-500 text-sky-300":"bg-slate-950 border-slate-800 text-slate-500"}`,children:[e.jsx("span",{children:'style="Track" (Markers)'}),e.jsx("span",{children:c?"✓ ON":"OFF"})]})]})]}):e.jsx("div",{className:"space-y-3 pt-2",children:e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300 font-medium",children:"95% Shaded CI Band:"}),e.jsx("button",{onClick:()=>_(!v),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${v?"bg-sky-600 text-white":"bg-slate-800 text-slate-400"}`,children:v?"Enabled":"Disabled"})]})}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-sky-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsxs("div",{className:"text-indigo-300",children:["sns.",x==="scatter"?"scatterplot":"lineplot","("]}),e.jsx("div",{className:"pl-3 text-slate-400",children:'data=df, x="Hours", y="Score",'}),x==="scatter"&&h&&e.jsx("div",{className:"pl-3 text-sky-300",children:'hue="Track",'}),x==="scatter"&&m&&e.jsx("div",{className:"pl-3 text-amber-300",children:'size="Projects", sizes=(40, 180),'}),x==="scatter"&&c&&e.jsx("div",{className:"pl-3 text-pink-300",children:'style="Track",'}),x==="line"&&v&&e.jsx("div",{className:"pl-3 text-emerald-300",children:'errorbar="ci",'}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(ee,{className:"w-4 h-4 text-sky-400"}),"Live SVG Rendering: sns.",x==="scatter"?"scatterplot":"lineplot","()"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Study Hours vs ML Exam Score"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"500",height:"290",viewBox:"0 0 500 290",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"50",x2:"470",y2:"50",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"110",x2:"470",y2:"110",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"170",x2:"470",y2:"170",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"240",x2:"470",y2:"240",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"240",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"244",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"50"}),e.jsx("text",{x:"40",y:"174",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"65"}),e.jsx("text",{x:"40",y:"114",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"80"}),e.jsx("text",{x:"40",y:"54",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"100"}),[6,8,10,12,14,16].map(r=>{const o=60+(r-6)/10*400;return e.jsxs("g",{children:[e.jsx("line",{x1:o,y1:"240",x2:o,y2:"245",stroke:"#94a3b8"}),e.jsxs("text",{x:o,y:"260",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:[r,"h"]})]},r)}),x==="scatter"&&ue.map((r,o)=>{const d=60+(r.hours-6)/10*400,N=240-(r.score-50)/50*190,A=m?5+r.projCount*2.2:8,F=h?he[r.dept]:"#38bdf8";return e.jsxs("g",{className:"cursor-pointer",onMouseEnter:()=>C(r),onMouseLeave:()=>C(null),children:[c&&r.style==="square"?e.jsx("rect",{x:d-A,y:N-A,width:A*2,height:A*2,fill:F,stroke:"#ffffff",strokeWidth:"1.5",opacity:"0.9"}):e.jsx("circle",{cx:d,cy:N,r:A,fill:F,stroke:"#ffffff",strokeWidth:"1.5",opacity:"0.9"}),e.jsx("text",{x:d,y:N-A-4,fill:"#e2e8f0",fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:r.name})]},o)}),x==="line"&&e.jsxs(e.Fragment,{children:[v&&e.jsx("path",{d:g(),fill:"#38bdf8",opacity:"0.25"}),e.jsx("polyline",{points:p,fill:"none",stroke:"#0284c7",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"}),q.map((r,o)=>{const d=60+(r.x-6)/10*400,N=240-(r.y-50)/50*190;return e.jsx("circle",{cx:d,cy:N,r:"4.5",fill:"#38bdf8",stroke:"#ffffff",strokeWidth:"1.5"},o)})]}),e.jsx("text",{x:"260",y:"280",fill:"#e2e8f0",fontSize:"11",fontWeight:"600",textAnchor:"middle",children:"Study Hours / Week"})]})}),e.jsx("div",{className:"flex flex-col sm:flex-row justify-between items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs",children:j?e.jsxs("div",{className:"text-sky-400 font-mono",children:["🎓 ",j.name,": ",j.hours," hrs -> Score ",j.score," | Track: ",j.dept," | ",j.projCount," Projects"]}):e.jsx("div",{className:"text-slate-400 font-mono",children:x==="scatter"?"Hover a dot to inspect multidimensional metadata":"Solid line: Mean regression curve | Shading: 95% Confidence Interval"})})]})]}),u==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:a.map((r,o)=>e.jsx("button",{onClick:()=>D(o),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===o?"bg-sky-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:r.name},r.name))}),e.jsxs("button",{onClick:()=>t(a[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-sky-300 overflow-x-auto leading-relaxed max-h-[480px]",children:a[w].code})})]}),u==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 5 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>t(re),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:re})]}),u==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 font-semibold text-sm",children:[e.jsx(z,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 5 Knowledge Assessment (4 Questions)"})]}),b&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold",children:["Score: ",n()," / ",W.length]})]}),e.jsx("div",{className:"space-y-6",children:W.map((r,o)=>{const d=i[r.id],N=d===r.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[o+1,". ",r.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:r.options.map((A,F)=>{const J=d===F;let B="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return b?F===r.correctAnswer?B="bg-emerald-950/70 border-emerald-500 text-emerald-300":J&&(B="bg-rose-950/70 border-rose-500 text-rose-300"):J&&(B="bg-sky-600/30 border-sky-500 text-sky-200"),e.jsx("button",{onClick:()=>s(r.id,F),className:`p-3 rounded-lg border text-left text-xs transition-all ${B}`,children:A},F)})}),b&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${N?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:N?"✓ Correct: ":"✗ Incorrect: "}),r.explanation]})]},r.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{f({}),k(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>k(!0),disabled:Object.keys(i).length<W.length,className:"px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-sky-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Le=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})),ge=`"""\r
01_heatmap_basics.py\r
Title: 2D Matrix Heatmaps with sns.heatmap()\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import numpy as np\r
import pandas as pd\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: 2D Matrix Heatmap Fundamentals")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Abhronila")\r
    print("=" * 65)\r
\r
    # 1. Create a simulated student test scores matrix\r
    # Rows: Students | Columns: Machine Learning Subjects\r
    students = ["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"]\r
    subjects = ["Linear Reg", "Logistic Reg", "Decision Trees", "K-Means", "Neural Nets"]\r
    \r
    np.random.seed(42)\r
    scores = np.random.randint(65, 99, size=(len(students), len(subjects)))\r
    df_scores = pd.DataFrame(scores, index=students, columns=subjects)\r
\r
    print("\\n📊 Student Exam Score Matrix:")\r
    print(df_scores)\r
\r
    # 2. Draw heatmap\r
    plt.figure(figsize=(8, 5))\r
    sns.heatmap(\r
        df_scores,\r
        annot=True,\r
        fmt="d",\r
        cmap="YlGnBu",\r
        linewidths=1.0,\r
        cbar_kws={"label": "Marks (/100)"}\r
    )\r
\r
    plt.title("Barrackpore Batch: ML Subject Performance Matrix", fontsize=12, pad=10)\r
    plt.tight_layout()\r
    print("\\n✓ Successfully rendered matrix heatmap with numeric annotations.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,fe=`"""\r
02_heatmap_annot_fmt_cmap.py\r
Title: Customizing Heatmaps: annot, fmt, cmap, center, and vmin/vmax\r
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
    print("🎓 Seaborn Essentials Lab 02: Color Maps, Center Anchors & Formats")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # Key parameters in sns.heatmap():\r
    # - annot=True : prints cell values\r
    # - fmt=".2f" / "d" : string formatting code\r
    # - cmap="viridis" / "coolwarm" / "rocket" / "mako"\r
    # - center=0.0 : anchors the midpoint of diverging colormap\r
    # - vmin / vmax : anchors min and max color bounds\r
\r
    flights = sns.load_dataset("flights")\r
    flights_pivot = flights.pivot(index="month", columns="year", values="passengers")\r
\r
    plt.figure(figsize=(9, 6))\r
    sns.heatmap(\r
        flights_pivot,\r
        annot=True,\r
        fmt="d",\r
        cmap="magma",\r
        linewidths=0.5,\r
        linecolor="#334155"\r
    )\r
    plt.title("Monthly Airline Passengers Matrix (1949 - 1960)", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully created pivot table passenger heatmap.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ye=`"""\r
03_clustermap_hierarchy.py\r
Title: Hierarchical Clustering with sns.clustermap()\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: sns.clustermap() with Dendrograms")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Swadeep")\r
    print("=" * 65)\r
\r
    # sns.clustermap() performs hierarchical agglomerative clustering on rows and columns!\r
    # It re-orders rows and columns such that similar samples are grouped together.\r
\r
    iris = sns.load_dataset("iris")\r
    species = iris.pop("species")\r
\r
    # Standardize features before clustering\r
    g = sns.clustermap(\r
        iris,\r
        cmap="mako",\r
        standard_scale=1, # Normalize columns to [0, 1]\r
        figsize=(8, 8)\r
    )\r
\r
    print("✓ Successfully executed hierarchical clustermap with dendrogram trees.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ne=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 6 - HEATMAP (SNS.HEATMAP)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS A HEATMAP?\r
--------------------------------------------------------------------------------\r
A heatmap is a 2D grid representation of data where individual values are \r
contained in a matrix and represented as colors.\r
\r
2. REQUIREMENTS FOR SNS.HEATMAP():\r
--------------------------------------------------------------------------------\r
- Input data MUST be a 2D rectangular array, Pandas 2D DataFrame, or pivot table.\r
- All cell entries must be numeric.\r
\r
3. ESSENTIAL CONFIGURATION PARAMETERS:\r
--------------------------------------------------------------------------------\r
- annot (bool or 2D array):\r
  If True, writes the numeric data value in each cell.\r
- fmt (str):\r
  String formatting code for annotations:\r
  * "d" -> integer (e.g. 85)\r
  * ".2f" -> float with 2 decimals (e.g. 0.85)\r
  * ".1%" -> percentage\r
- cmap (str / colormap):\r
  * Sequential: "viridis", "plasma", "YlGnBu", "rocket", "mako"\r
  * Diverging: "coolwarm", "vlag", "icefire", "Spectral"\r
- center (float):\r
  Value at which the colormap is centered (essential for correlation matrices centered at 0.0).\r
- linewidths (float):\r
  Adds separating grid lines between heatmap tiles (e.g. linewidths=1).\r
- linecolor (color):\r
  Color of the grid separating borders.\r
- cbar (bool):\r
  Whether to draw the colorbar legend on the right side.\r
\r
4. SNS.CLUSTERMAP():\r
--------------------------------------------------------------------------------\r
Hierarchical clustering extension that computes linkage distances and re-orders\r
rows and columns alongside tree dendrograms.\r
`,U=[{id:1,question:"What format must input data have to be plotted with `sns.heatmap()`?",options:["A 1D Python list of strings","A 2D rectangular matrix, DataFrame, or pivot table of numeric values","A SQL database query string","A 3D image tensor"],correctAnswer:1,explanation:"`sns.heatmap()` requires 2D tabular numerical data such as a 2D NumPy array or DataFrame / pivot table."},{id:2,question:"Which parameter in `sns.heatmap()` prints the actual numeric values inside each matrix tile?",options:["show_text=True","annot=True","values=True","labels=True"],correctAnswer:1,explanation:"`annot=True` writes the cell data values on the tiles."},{id:3,question:"What formatting string `fmt` is used to format floating point values to two decimal places in a heatmap?",options:["fmt='.2f'","fmt='float2'","fmt='%2d'","fmt='2decimal'"],correctAnswer:0,explanation:"`fmt='.2f'` specifies standard 2-decimal-place floating-point formatting."},{id:4,question:"How does `sns.clustermap()` differ from `sns.heatmap()`?",options:["It only works with sound audio files","It performs hierarchical clustering to group similar rows and columns together with dendrograms","It cannot display colors","It deletes outlier cells"],correctAnswer:1,explanation:"`sns.clustermap()` applies hierarchical clustering and reorders rows/columns to display similarity structures visually."}],je=["Debangshu","Susmita","Swadeep","Tuhina","Sachin"],ae=["LinReg","LogReg","DecTrees","KMeans","NeuralNets"],ve=[[88,92,85,90,94],[95,98,92,96,99],[72,70,78,75,71],[91,89,94,88,92],[79,82,76,80,85]];function we(){const[u,H]=l.useState("interactive"),[w,D]=l.useState(0),[y,S]=l.useState(!1),[x,M]=l.useState(!0),[h,L]=l.useState("YlGnBu"),[m,I]=l.useState(1),[c,T]=l.useState(null),[v,_]=l.useState({}),[j,C]=l.useState(!1),i=[{name:"01_heatmap_basics.py",code:ge},{name:"02_heatmap_annot_fmt_cmap.py",code:fe},{name:"03_clustermap_hierarchy.py",code:ye}],f=t=>{navigator.clipboard.writeText(t),S(!0),setTimeout(()=>S(!1),2e3)},b=(t,s)=>{j||_(n=>({...n,[t]:s}))},k=()=>{let t=0;return U.forEach(s=>{v[s.id]===s.correctAnswer&&t++}),t},a=t=>{const s=(t-70)/30;if(h==="YlGnBu"){const n=Math.round(255*(1-s*.9)),p=Math.round(240*(1-s*.4)+50*s),g=Math.round(150*(1-s)+240*s);return`rgb(${n}, ${p}, ${g})`}else if(h==="coolwarm")if(s<.5){const n=s*2;return`rgb(${Math.round(59+196*n)}, ${Math.round(130+125*n)}, ${Math.round(246+9*n)})`}else{const n=(s-.5)*2;return`rgb(${Math.round(255-15*(1-n))}, ${Math.round(255-180*n)}, ${Math.round(255-200*n)})`}else if(h==="magma"){const n=Math.round(20+235*s),p=Math.round(10+180*s*s),g=Math.round(60+120*(1-s));return`rgb(${n}, ${p}, ${g})`}else{const n=Math.round(68+185*s*(1-s)),p=Math.round(1+230*s),g=Math.round(84+100*(1-s));return`rgb(${n}, ${p}, ${g})`}};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 border border-teal-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-teal-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ce,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 6"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Heatmaps with sns.heatmap()"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Visualize 2D matrix grids, pivot tables, and tabular intensities. Master numeric cell annotations, color scales, and boundary customization."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Heatmap Matrix Studio",icon:R},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:z}].map(t=>{const s=t.icon,n=u===t.id;return e.jsxs("button",{onClick:()=>H(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${n?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(s,{className:"w-4 h-4"}),t.label]},t.id)})})]}),u==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-teal-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(G,{className:"w-4 h-4"}),e.jsx("span",{children:"Heatmap Styling Parameters"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Colormap Palette (cmap=...):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["YlGnBu","viridis","coolwarm","magma"].map(t=>e.jsx("button",{onClick:()=>L(t),className:`px-3 py-2 rounded-lg text-xs font-mono transition-all ${h===t?"bg-teal-600 text-white border border-teal-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:t},t))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Cell Annotations (annot=True):"}),e.jsx("button",{onClick:()=>M(!x),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${x?"bg-teal-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"Grid Line Spacing (linewidths):"}),e.jsxs("span",{className:"font-mono text-teal-400",children:[m,"px"]})]}),e.jsx("input",{type:"range",min:"0",max:"4",step:"1",value:m,onChange:t=>I(Number(t.target.value)),className:"w-full accent-teal-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-teal-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsx("div",{className:"text-indigo-300",children:"sns.heatmap("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"df_scores,"}),e.jsxs("div",{className:"pl-3 text-teal-300",children:["annot=",x?"True":"False",","]}),e.jsx("div",{className:"pl-3 text-slate-400",children:'fmt="d",'}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:['cmap="',h,'",']}),e.jsxs("div",{className:"pl-3 text-amber-300",children:["linewidths=",m]}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(Z,{className:"w-4 h-4 text-teal-400"}),"Live SVG Heatmap Grid"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Scores Matrix [5x5]"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"490",height:"290",viewBox:"0 0 490 290",className:"max-w-full",children:[ae.map((t,s)=>e.jsx("text",{x:110+s*65+32,y:"25",fill:"#e2e8f0",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:t},t)),je.map((t,s)=>e.jsxs("g",{children:[e.jsx("text",{x:"95",y:45+s*45+26,fill:"#cbd5e1",fontSize:"11",fontWeight:"600",textAnchor:"end",children:t}),ve[s].map((n,p)=>{const g=110+p*65,r=45+s*45,o=a(n),d=c&&c.row===s&&c.col===p;return e.jsxs("g",{className:"cursor-pointer",onMouseEnter:()=>T({student:t,subject:ae[p],val:n,row:s,col:p}),onMouseLeave:()=>T(null),children:[e.jsx("rect",{x:g+m/2,y:r+m/2,width:65-m,height:45-m,fill:o,stroke:d?"#ffffff":"#0f172a",strokeWidth:d?2:.5,rx:"2"}),x&&e.jsx("text",{x:g+32,y:r+27,fill:n>88?"#ffffff":"#0f172a",fontSize:"12",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:n})]},`${s}-${p}`)})]},t)),e.jsxs("g",{transform:"translate(445, 45)",children:[e.jsx("rect",{x:"0",y:"0",width:"16",height:"225",fill:"url(#cbarGradient)",rx:"2",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:"22",y:"10",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"100"}),e.jsx("text",{x:"22",y:"115",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"85"}),e.jsx("text",{x:"22",y:"225",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"70"})]}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"cbarGradient",x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:a(100)}),e.jsx("stop",{offset:"50%",stopColor:a(85)}),e.jsx("stop",{offset:"100%",stopColor:a(70)})]})})]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[c?e.jsxs("span",{className:"text-teal-300 font-mono font-bold",children:["🎯 ",c.student," • ",c.subject," : Score = ",c.val,"/100"]}):e.jsx("span",{className:"text-slate-500 italic",children:"Hover any tile to inspect student performance coordinates"}),e.jsx("span",{className:"font-mono text-slate-400",children:"Matrix size: 5 × 5"})]})]})]}),u==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:i.map((t,s)=>e.jsx("button",{onClick:()=>D(s),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===s?"bg-teal-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},t.name))}),e.jsxs("button",{onClick:()=>f(i[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-teal-300 overflow-x-auto leading-relaxed max-h-[480px]",children:i[w].code})})]}),u==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-teal-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 6 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>f(ne),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ne})]}),u==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-teal-400 font-semibold text-sm",children:[e.jsx(z,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 6 Knowledge Assessment (4 Questions)"})]}),j&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-semibold",children:["Score: ",k()," / ",U.length]})]}),e.jsx("div",{className:"space-y-6",children:U.map((t,s)=>{const n=v[t.id],p=n===t.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[s+1,". ",t.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:t.options.map((g,r)=>{const o=n===r;let d="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return j?r===t.correctAnswer?d="bg-emerald-950/70 border-emerald-500 text-emerald-300":o&&(d="bg-rose-950/70 border-rose-500 text-rose-300"):o&&(d="bg-teal-600/30 border-teal-500 text-teal-200"),e.jsx("button",{onClick:()=>b(t.id,r),className:`p-3 rounded-lg border text-left text-xs transition-all ${d}`,children:g},r)})}),j&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${p?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:p?"✓ Correct: ":"✗ Incorrect: "}),t.explanation]})]},t.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),C(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>C(!0),disabled:Object.keys(v).length<U.length,className:"px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-teal-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Fe=Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})),Ne=`"""\r
01_df_corr_matrix.py\r
Title: Pearson Correlation Matrix Computation and Heatmap Mapping\r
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
    print("🎓 Seaborn Essentials Lab 01: Pearson Feature Correlation Heatmap")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # In Machine Learning Exploratory Data Analysis (EDA),\r
    # visualizing pairwise Pearson correlation coefficients (r in [-1, +1]) is vital\r
    # to identify multicollinearity and strong predictive features.\r
\r
    iris = sns.load_dataset("iris")\r
    # In Pandas >= 2.0, df.corr(numeric_only=True) ensures only numeric columns are correlated\r
    corr_matrix = iris.corr(numeric_only=True)\r
\r
    print("\\n📊 Iris Feature Correlation Matrix (r):")\r
    print(corr_matrix.round(3))\r
\r
    plt.figure(figsize=(7, 5.5))\r
    # Diverging colormap with center=0 is standard best practice for correlations\r
    sns.heatmap(\r
        corr_matrix,\r
        annot=True,\r
        fmt=".2f",\r
        cmap="coolwarm",\r
        vmin=-1,\r
        vmax=1,\r
        center=0,\r
        square=True,\r
        linewidths=1.5,\r
        cbar_kws={"shrink": 0.8}\r
    )\r
\r
    plt.title("Iris Feature Correlation Heatmap (center=0, vmin=-1, vmax=1)", fontsize=11, pad=10)\r
    plt.tight_layout()\r
    print("\\n✓ Successfully plotted standard correlation heatmap.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Se=`"""\r
02_mask_upper_triangle.py\r
Title: Eliminating Redundancy: Masking Upper Triangle in Correlation Heatmaps\r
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
    print("🎓 Seaborn Essentials Lab 02: Lower-Triangle Correlation Masking")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # Since corr(A, B) == corr(B, A), a full matrix is redundant.\r
    # We use np.triu() to create a boolean mask for the upper triangle!\r
\r
    tips = sns.load_dataset("tips")\r
    corr = tips.corr(numeric_only=True)\r
\r
    # Generate a boolean mask for the upper triangle\r
    mask = np.triu(np.ones_like(corr, dtype=bool))\r
\r
    plt.figure(figsize=(6, 5))\r
    sns.heatmap(\r
        corr,\r
        mask=mask,\r
        annot=True,\r
        fmt=".2f",\r
        cmap="vlag",\r
        vmin=-1,\r
        vmax=1,\r
        center=0,\r
        square=True,\r
        linewidths=1.5\r
    )\r
\r
    plt.title("Masked Lower Triangle Correlation Heatmap", fontsize=11, pad=10)\r
    plt.tight_layout()\r
    print("✓ Successfully rendered lower-triangle masked correlation heatmap.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ke=`"""\r
03_feature_selection_corr.py\r
Title: Identifying Multicollinearity and Filtering Target Correlations\r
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
    print("🎓 Seaborn Essentials Lab 03: Feature Selection via Target Correlation")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Abhronila")\r
    print("=" * 65)\r
\r
    # Simulated Housing dataset\r
    np.random.seed(42)\r
    n = 200\r
    sqft = np.random.uniform(800, 3500, n)\r
    bedrooms = np.random.randint(1, 6, n)\r
    bathrooms = bedrooms * 0.7 + np.random.normal(0, 0.3, n)\r
    age = np.random.uniform(1, 40, n)\r
    price = sqft * 300 + bedrooms * 15000 - age * 2000 + np.random.normal(0, 20000, n)\r
\r
    df_house = pd.DataFrame({\r
        "sqft": sqft,\r
        "bedrooms": bedrooms,\r
        "bathrooms": bathrooms,\r
        "age": age,\r
        "price": price\r
    })\r
\r
    # Compute correlation with target variable only ('price')\r
    target_corr = df_house.corr()[["price"]].sort_values(by="price", ascending=False)\r
    print("\\n🔍 Correlations with Target Feature ('price'):")\r
    print(target_corr.round(3))\r
\r
    plt.figure(figsize=(4, 6))\r
    sns.heatmap(\r
        target_corr,\r
        annot=True,\r
        fmt=".3f",\r
        cmap="coolwarm",\r
        vmin=-1,\r
        vmax=1,\r
        center=0,\r
        linewidths=1\r
    )\r
    plt.title("Feature Importance Ranking via Correlation", fontsize=11)\r
    plt.tight_layout()\r
    print("✓ Successfully rendered 1D target feature correlation bar.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,oe=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 7 - CORRELATION MATRIX VISUALIZATION\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS A CORRELATION MATRIX?\r
--------------------------------------------------------------------------------\r
A correlation matrix displays Pearson correlation coefficients (r) between all \r
pairs of numerical features in a dataset.\r
- Value range: [-1.0, +1.0]\r
  * +1.0: Perfect positive linear relationship (as X rises, Y rises).\r
  * 0.0: No linear relationship.\r
  * -1.0: Perfect negative linear relationship (as X rises, Y falls).\r
\r
2. BEST PRACTICES FOR CORRELATION HEATMAPS:\r
--------------------------------------------------------------------------------\r
a) Always use a diverging colormap (e.g., cmap="coolwarm", "vlag", or "RdBu_r").\r
b) Set center=0, vmin=-1, vmax=1 so 0 is neutral and extremes are balanced.\r
c) Set annot=True and fmt=".2f" to show numeric coefficients.\r
d) Set square=True to keep cells square for visual balance.\r
e) Mask the redundant upper triangle using \`mask = np.triu(np.ones_like(corr, dtype=bool))\`.\r
\r
3. MACHINE LEARNING APPLICATIONS:\r
--------------------------------------------------------------------------------\r
- Multicollinearity Detection: If two independent features have r > 0.85 (e.g. sqft and num_rooms),\r
  one of them may need to be dropped to prevent instability in Linear/Logistic Regression.\r
- Feature Selection: Correlating all features against the target variable (y)\r
  ranks which features hold the strongest predictive signal.\r
`,K=[{id:1,question:"Why should `vmin=-1`, `vmax=1`, and `center=0` always be set when plotting a correlation matrix heatmap?",options:["To force the colorbar to symmetrically align neutral 0.0 with the midpoint color and range from -1 to +1","Because Seaborn crashes without these parameters","To convert values into percentages","To remove negative numbers"],correctAnswer:0,explanation:"Setting vmin=-1, vmax=1, and center=0 ensures diverging colormaps (like coolwarm) treat 0 as neutral white/grey, negative values as blue, and positive as red."},{id:2,question:"How do you mask the redundant upper-triangular half of a symmetric correlation matrix in Seaborn?",options:["Pass mask=np.triu(np.ones_like(corr, dtype=bool)) to sns.heatmap()","Pass hide_upper=True","Delete half the columns in the DataFrame","Pass triangle='lower'"],correctAnswer:0,explanation:"`np.triu(np.ones_like(corr, dtype=bool))` creates a boolean mask for the upper triangle which `sns.heatmap(mask=...)` hides."},{id:3,question:"What ML issue can be diagnosed when two predictor features show an extremely high correlation (e.g. r = 0.96)?",options:["Overfitting","Multicollinearity","Underfitting","Vanishing Gradient"],correctAnswer:1,explanation:"High pairwise correlation between independent features indicates multicollinearity, which can destabilize linear regression coefficients."},{id:4,question:"Which colormap is most recommended for correlation matrices?",options:["Sequential colormaps like Greys","Diverging colormaps like coolwarm, vlag, or RdBu_r","Single solid black color","Random RGB palette"],correctAnswer:1,explanation:"Diverging colormaps (coolwarm, vlag) visually distinguish positive correlations (+1) from negative correlations (-1) around a neutral center (0)."}],X=["Hours","Attend","Projects","ExamScore"],_e=[[1,.72,.81,.94],[.72,1,.64,.76],[.81,.64,1,.88],[.94,.76,.88,1]];function Ce(){const[u,H]=l.useState("interactive"),[w,D]=l.useState(0),[y,S]=l.useState(!1),[x,M]=l.useState(!1),[h,L]=l.useState("coolwarm"),[m,I]=l.useState(0),[c,T]=l.useState(null),[v,_]=l.useState({}),[j,C]=l.useState(!1),i=[{name:"01_df_corr_matrix.py",code:Ne},{name:"02_mask_upper_triangle.py",code:Se},{name:"03_feature_selection_corr.py",code:ke}],f=t=>{navigator.clipboard.writeText(t),S(!0),setTimeout(()=>S(!1),2e3)},b=(t,s)=>{j||_(n=>({...n,[t]:s}))},k=()=>{let t=0;return K.forEach(s=>{v[s.id]===s.correctAnswer&&t++}),t},a=t=>{if(Math.abs(t)<m&&t!==1)return"#1e293b";if(h==="coolwarm")if(t>=0){const s=Math.round(239*t+50*(1-t)),n=Math.round(68*(1-t)+50*(1-t)),p=Math.round(68*(1-t)+50*(1-t));return`rgb(${s}, ${n}, ${p})`}else{const s=Math.abs(t),n=Math.round(59*(1-s)+50*(1-s)),p=Math.round(130*(1-s)+50*(1-s)),g=Math.round(246*s+50*(1-s));return`rgb(${n}, ${p}, ${g})`}else if(t>=0){const s=Math.round(225*t+40*(1-t)),n=Math.round(80*t+40*(1-t)),p=Math.round(80*t+40*(1-t));return`rgb(${s}, ${n}, ${p})`}else{const s=Math.abs(t);return`rgb(${Math.round(40*(1-s))}, ${Math.round(120*s+40*(1-s))}, ${Math.round(220*s)})`}};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 border border-rose-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(te,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 7"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Correlation Matrix Visualization"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Diagnose collinearity, feature correlations, and target associations. Master upper-triangle masking, symmetric diverging scales, and ML feature selection."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Correlation Matrix Studio",icon:R},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:z}].map(t=>{const s=t.icon,n=u===t.id;return e.jsxs("button",{onClick:()=>H(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${n?"bg-rose-600 text-white shadow-lg shadow-rose-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(s,{className:"w-4 h-4"}),t.label]},t.id)})})]}),u==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(G,{className:"w-4 h-4"}),e.jsx("span",{children:"Correlation Controls"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Mask Upper Triangle:"}),e.jsx("button",{onClick:()=>M(!x),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${x?"bg-rose-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Diverging Colormap:"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["coolwarm","vlag"].map(t=>e.jsx("button",{onClick:()=>L(t),className:`px-3 py-2 rounded-lg text-xs font-mono transition-all ${h===t?"bg-rose-600 text-white border border-rose-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:t},t))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"Highlight Threshold (|r| >=):"}),e.jsx("span",{className:"font-mono text-rose-400",children:m.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.0",max:"0.9",step:"0.05",value:m,onChange:t=>I(Number(t.target.value)),className:"w-full accent-rose-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-rose-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsx("div",{className:"text-slate-400",children:"corr = df.corr(numeric_only=True)"}),x&&e.jsx("div",{className:"text-amber-300",children:"mask = np.triu(np.ones_like(corr, dtype=bool))"}),e.jsx("div",{className:"text-indigo-300",children:"sns.heatmap("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"corr,"}),x&&e.jsx("div",{className:"pl-3 text-amber-300",children:"mask=mask,"}),e.jsx("div",{className:"pl-3 text-rose-300",children:'annot=True, fmt=".2f",'}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:['cmap="',h,'", vmin=-1, vmax=1, center=0,']}),e.jsx("div",{className:"pl-3 text-slate-400",children:"square=True, linewidths=1.5"}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(te,{className:"w-4 h-4 text-rose-400"}),"Live Correlation Matrix (Pearson r)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Student Dataset Features"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"490",height:"290",viewBox:"0 0 490 290",className:"max-w-full",children:[X.map((t,s)=>e.jsx("text",{x:110+s*70+35,y:"25",fill:"#e2e8f0",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:t},t)),X.map((t,s)=>e.jsxs("g",{children:[e.jsx("text",{x:"95",y:45+s*52+30,fill:"#cbd5e1",fontSize:"11",fontWeight:"600",textAnchor:"end",children:t}),_e[s].map((n,p)=>{if(x&&p>s)return null;const r=110+p*70,o=45+s*52,d=a(n),N=c&&c.row===s&&c.col===p;return e.jsxs("g",{className:"cursor-pointer",onMouseEnter:()=>T({feat1:t,feat2:X[p],r:n,row:s,col:p}),onMouseLeave:()=>T(null),children:[e.jsx("rect",{x:r+1,y:o+1,width:68,height:50,fill:d,stroke:N?"#ffffff":"#0f172a",strokeWidth:N?2:1,rx:"3"}),e.jsx("text",{x:r+35,y:o+30,fill:"#ffffff",fontSize:"12",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:n.toFixed(2)})]},`${s}-${p}`)})]},t)),e.jsxs("g",{transform:"translate(425, 45)",children:[e.jsx("rect",{x:"0",y:"0",width:"16",height:"208",fill:"url(#corrGradient)",rx:"2",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:"22",y:"10",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"+1.0"}),e.jsx("text",{x:"22",y:"109",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"0.0"}),e.jsx("text",{x:"22",y:"208",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"-1.0"})]}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"corrGradient",x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:a(1)}),e.jsx("stop",{offset:"50%",stopColor:a(0)}),e.jsx("stop",{offset:"100%",stopColor:a(-1)})]})})]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[c?e.jsxs("span",{className:"text-rose-300 font-mono font-bold",children:["🔍 ",c.feat1," ↔ ",c.feat2," : r = ",c.r.toFixed(2)," ",c.r>=.85&&c.feat1!==c.feat2?"⚠ High Collinearity!":c.r>=.7?"✓ Strong Linear Signal":"• Moderate Relationship"]}):e.jsx("span",{className:"text-slate-500 italic",children:"Hover any correlation tile to inspect ML relationship strength"}),e.jsx("span",{className:"font-mono text-slate-400",children:"Pearson Correlation r"})]})]})]}),u==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:i.map((t,s)=>e.jsx("button",{onClick:()=>D(s),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===s?"bg-rose-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},t.name))}),e.jsxs("button",{onClick:()=>f(i[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-rose-300 overflow-x-auto leading-relaxed max-h-[480px]",children:i[w].code})})]}),u==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 7 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>f(oe),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:oe})]}),u==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-semibold text-sm",children:[e.jsx(z,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 7 Knowledge Assessment (4 Questions)"})]}),j&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold",children:["Score: ",k()," / ",K.length]})]}),e.jsx("div",{className:"space-y-6",children:K.map((t,s)=>{const n=v[t.id],p=n===t.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[s+1,". ",t.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:t.options.map((g,r)=>{const o=n===r;let d="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return j?r===t.correctAnswer?d="bg-emerald-950/70 border-emerald-500 text-emerald-300":o&&(d="bg-rose-950/70 border-rose-500 text-rose-300"):o&&(d="bg-rose-600/30 border-rose-500 text-rose-200"),e.jsx("button",{onClick:()=>b(t.id,r),className:`p-3 rounded-lg border text-left text-xs transition-all ${d}`,children:g},r)})}),j&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${p?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:p?"✓ Correct: ":"✗ Incorrect: "}),t.explanation]})]},t.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),C(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>C(!0),disabled:Object.keys(v).length<K.length,className:"px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-rose-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Re=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})),Te=`"""\r
01_pairplot_iris_demo.py\r
Title: Automated Multivariable Exploratory Grid with sns.pairplot()\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 01: sns.pairplot() Pairwise Relationships")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # In Machine Learning EDA, \`sns.pairplot()\` plots:\r
    # 1. Off-diagonal elements: Bivariate scatter plots between every feature pair (X_i vs X_j)\r
    # 2. Diagonal elements: Univariate distribution (KDE or Histogram) for each individual feature!\r
\r
    iris = sns.load_dataset("iris")\r
    print("\\nDataset: Iris dataset preview:")\r
    print(iris.head(4))\r
\r
    # Generate pairwise plot grouped by flower species\r
    g = sns.pairplot(\r
        data=iris,\r
        hue="species",\r
        diag_kind="kde",\r
        palette="bright",\r
        corner=False # Full grid matrix\r
    )\r
\r
    g.fig.subplots_adjust(top=0.94)\r
    g.fig.suptitle("Iris Feature Pairwise Scatter & Diagonal KDE Matrix", fontsize=13)\r
    print("✓ Successfully created Iris multi-feature pair plot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ae=`"""\r
02_pairplot_hue_palette.py\r
Title: Corner Pairplot Optimization and Diagonal Customization\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Reducing Clutter with corner=True")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # For datasets with many features (e.g. 10 features = 100 subplots),\r
    # pairplot can be slow and redundant.\r
    # Setting \`corner=True\` plots only the lower triangle!\r
\r
    tips = sns.load_dataset("tips")\r
\r
    g = sns.pairplot(\r
        data=tips,\r
        hue="sex",\r
        diag_kind="hist",\r
        corner=True, # Suppresses upper triangle\r
        palette="husl",\r
        plot_kws={"alpha": 0.6, "s": 35}\r
    )\r
\r
    g.fig.subplots_adjust(top=0.92)\r
    g.fig.suptitle("Corner Pair Plot on Restaurant Tips", fontsize=12)\r
    print("✓ Successfully rendered memory-efficient corner pairplot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Me=`"""\r
03_pairgrid_custom_mapping.py\r
Title: Advanced Custom Subplot Mapping with PairGrid\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Precision Control with sns.PairGrid()")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Mahima")\r
    print("=" * 65)\r
\r
    # \`sns.pairplot()\` is a high-level convenience wrapper over \`sns.PairGrid()\`.\r
    # With PairGrid, you can map different plot types to upper, diagonal, and lower quadrants!\r
\r
    iris = sns.load_dataset("iris")\r
    g = sns.PairGrid(iris, hue="species", palette="Set1")\r
\r
    # 1. Upper quadrant: Scatter plots\r
    g.map_upper(sns.scatterplot, alpha=0.7)\r
    # 2. Diagonal quadrant: KDE curves\r
    g.map_diag(sns.kdeplot, fill=True)\r
    # 3. Lower quadrant: 2D KDE contour density maps!\r
    g.map_lower(sns.kdeplot, levels=5)\r
\r
    g.add_legend()\r
    print("✓ Successfully executed advanced tripartite PairGrid mapping.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ie=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 8 - PAIR PLOT (SNS.PAIRPLOT)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. PURPOSE OF PAIRPLOT IN MACHINE LEARNING:\r
--------------------------------------------------------------------------------\r
- Pairplot (\`sns.pairplot()\`) creates an N x N matrix of subplots for all N numerical \r
  features in a dataset.\r
- Off-Diagonal Subplots: Bivariate scatter plots showing linear/non-linear relationships, \r
  clusters, and separability between features.\r
- Diagonal Subplots: Univariate distribution for a single feature (either 'kde' or 'hist').\r
\r
2. ESSENTIAL PARAMETERS:\r
--------------------------------------------------------------------------------\r
- data: pandas DataFrame\r
- hue: categorical target column (colors dots by class to check class separability!)\r
- diag_kind: "kde" (smooth density) or "hist" (binned histogram)\r
- corner: True/False (if True, drops the redundant upper-triangular subplots)\r
- vars: list of specific columns to include (e.g. vars=['hours', 'score'])\r
- palette: "bright", "Set1", "viridis", "coolwarm", etc.\r
- kind: "scatter" or "reg" (overlays linear regression fit line!)\r
\r
3. UNDERLYING ENGINE: SNS.PAIRGRID\r
--------------------------------------------------------------------------------\r
PairGrid allows mapping custom plotting functions to different regions:\r
    g = sns.PairGrid(df, hue="class")\r
    g.map_upper(sns.scatterplot)\r
    g.map_diag(sns.histplot)\r
    g.map_lower(sns.kdeplot)\r
\r
4. ML INSIGHT:\r
--------------------------------------------------------------------------------\r
If pairplot scatter clouds show distinct separation along two features,\r
linear algorithms (like Logistic Regression or Linear SVM) will achieve \r
high classification accuracy!\r
`,Q=[{id:1,question:"What does `sns.pairplot()` plot on the diagonal elements of the grid by default?",options:["Pie charts","Univariate distribution (KDE or Histogram) of each feature individually","Correlation coefficient numbers only","Blank white boxes"],correctAnswer:1,explanation:"Diagonal elements plot the univariate distribution of that specific feature (using `diag_kind='kde'` or `diag_kind='hist'`)."},{id:2,question:"What is the primary benefit of setting `corner=True` in `sns.pairplot()`?",options:["It speeds up computation and removes visual clutter by suppressing redundant upper-triangular subplots","It turns the plot into a 3D rotating cube","It adds rounded corners to each subplot window","It filters out null rows"],correctAnswer:0,explanation:"`corner=True` plots only the lower triangle and diagonal, cutting rendering time and removing duplicate pair comparisons."},{id:3,question:"How is `sns.PairGrid` related to `sns.pairplot`?",options:["PairGrid is the lower-level class that pairplot wraps; it allows custom mapping (map_upper, map_diag, map_lower)","They are completely unrelated packages","PairGrid is deprecated and should not be used","PairGrid only works with audio datasets"],correctAnswer:0,explanation:"`sns.PairGrid` is the underlying flexible grid class that allows assigning different plot types to upper, lower, and diagonal quadrants."},{id:4,question:"Why is `hue='target_class'` so useful when examining pairplots for classification datasets?",options:["It instantly reveals whether classes form separable clusters in feature space","It converts text into embeddings","It normalizes all columns to mean 0","It encodes audio tracks"],correctAnswer:0,explanation:"Coloring by target class lets you visually assess feature separability and cluster boundaries across all feature pairs."}],Y=["Hours","Projects","ExamScore"];function Ie(){const[u,H]=l.useState("interactive"),[w,D]=l.useState(0),[y,S]=l.useState(!1),[x,M]=l.useState(!1),[h,L]=l.useState("kde"),[m,I]=l.useState(!0),[c,T]=l.useState(null),[v,_]=l.useState({}),[j,C]=l.useState(!1),i=[{name:"01_pairplot_iris_demo.py",code:Te},{name:"02_pairplot_hue_palette.py",code:Ae},{name:"03_pairgrid_custom_mapping.py",code:Me}],f=a=>{navigator.clipboard.writeText(a),S(!0),setTimeout(()=>S(!1),2e3)},b=(a,t)=>{j||_(s=>({...s,[a]:t}))},k=()=>{let a=0;return Q.forEach(t=>{v[t.id]===t.correctAnswer&&a++}),a};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-amber-950 via-slate-900 to-orange-950 border border-amber-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(se,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 8"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Pair Plot with sns.pairplot()"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Automate multivariable exploratory data analysis (EDA). Generate N×N scatter-plot matrices with diagonal KDE/histogram density curves."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Pairplot Grid Studio",icon:R},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:z}].map(a=>{const t=a.icon,s=u===a.id;return e.jsxs("button",{onClick:()=>H(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${s?"bg-amber-600 text-white shadow-lg shadow-amber-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(t,{className:"w-4 h-4"}),a.label]},a.id)})})]}),u==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(G,{className:"w-4 h-4"}),e.jsx("span",{children:"Pairplot Grid Layout Controls"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Corner Mode (corner=True):"}),e.jsx("button",{onClick:()=>M(!x),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${x?"bg-amber-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Diagonal Subplot (diag_kind):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["kde","hist"].map(a=>e.jsx("button",{onClick:()=>L(a),className:`px-3 py-2 rounded-lg text-xs font-mono uppercase transition-all ${h===a?"bg-amber-600 text-white border border-amber-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:a},a))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:'Group by Track (hue="Track"):'}),e.jsx("button",{onClick:()=>I(!m),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${m?"bg-amber-600 text-white":"bg-slate-800 text-slate-400"}`,children:m?"ON":"OFF"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-amber-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsx("div",{className:"text-indigo-300",children:"sns.pairplot("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"data=df,"}),m&&e.jsx("div",{className:"pl-3 text-amber-300",children:'hue="Track",'}),e.jsxs("div",{className:"pl-3 text-cyan-300",children:['diag_kind="',h,'",']}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:["corner=",x?"True":"False"]}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(se,{className:"w-4 h-4 text-amber-400"}),"Live 3×3 Pairplot Matrix Grid"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"3 Continuous Features"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"480",height:"290",viewBox:"0 0 480 290",className:"max-w-full",children:[Y.map((a,t)=>Y.map((s,n)=>{if(x&&n>t)return null;const g=t===n,r=65+n*125,o=25+t*80;return e.jsxs("g",{className:"cursor-pointer",onClick:()=>T({row:a,col:s,isDiag:g}),children:[e.jsx("rect",{x:r,y:o,width:110,height:68,fill:"#090d16",stroke:"#334155",strokeWidth:"1",rx:"4"}),g?h==="kde"?e.jsx("path",{d:`M ${r+10} ${o+55} Q ${r+35} ${o+15}, ${r+55} ${o+15} T ${r+100} ${o+55}`,fill:"none",stroke:m?"#f59e0b":"#38bdf8",strokeWidth:"2.5"}):e.jsxs("g",{fill:m?"#f59e0b":"#38bdf8",opacity:"0.7",children:[e.jsx("rect",{x:r+15,y:o+38,width:"16",height:"22",rx:"1"}),e.jsx("rect",{x:r+35,y:o+18,width:"16",height:"42",rx:"1"}),e.jsx("rect",{x:r+55,y:o+10,width:"16",height:"50",rx:"1"}),e.jsx("rect",{x:r+75,y:o+28,width:"16",height:"32",rx:"1"})]}):e.jsxs("g",{children:[e.jsx("circle",{cx:r+25,cy:o+48,r:"3",fill:m?"#ec4899":"#38bdf8"}),e.jsx("circle",{cx:r+45,cy:o+38,r:"3",fill:m?"#3b82f6":"#38bdf8"}),e.jsx("circle",{cx:r+65,cy:o+26,r:"3",fill:m?"#10b981":"#38bdf8"}),e.jsx("circle",{cx:r+85,cy:o+16,r:"3",fill:m?"#ec4899":"#38bdf8"}),e.jsx("circle",{cx:r+72,cy:o+22,r:"3",fill:m?"#3b82f6":"#38bdf8"})]}),e.jsx("text",{x:r+6,y:o+14,fill:"#64748b",fontSize:"8",fontFamily:"monospace",children:g?`${a} (PDF)`:`${s} vs ${a}`})]},`${t}-${n}`)})),Y.map((a,t)=>e.jsx("text",{x:"55",y:25+t*80+38,fill:"#cbd5e1",fontSize:"10",fontWeight:"bold",textAnchor:"end",children:a},a)),Y.map((a,t)=>e.jsx("text",{x:65+t*125+55,y:"280",fill:"#cbd5e1",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:a},a))]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[c?e.jsxs("span",{className:"text-amber-300 font-mono font-bold",children:["🔍 Selected Subplot: ",c.col," × ",c.row," (",c.isDiag?"Univariate PDF":"Bivariate Scatter",")"]}):e.jsx("span",{className:"text-slate-500 italic",children:"Click any mini-subplot tile to inspect relationship details"}),e.jsx("span",{className:"font-mono text-slate-400",children:x?"6 Subplots (Corner)":"9 Subplots (Full 3×3)"})]})]})]}),u==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:i.map((a,t)=>e.jsx("button",{onClick:()=>D(t),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===t?"bg-amber-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:a.name},a.name))}),e.jsxs("button",{onClick:()=>f(i[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-amber-300 overflow-x-auto leading-relaxed max-h-[480px]",children:i[w].code})})]}),u==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 8 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>f(ie),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ie})]}),u==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-semibold text-sm",children:[e.jsx(z,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 8 Knowledge Assessment (4 Questions)"})]}),j&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold",children:["Score: ",k()," / ",Q.length]})]}),e.jsx("div",{className:"space-y-6",children:Q.map((a,t)=>{const s=v[a.id],n=s===a.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[t+1,". ",a.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:a.options.map((p,g)=>{const r=s===g;let o="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return j?g===a.correctAnswer?o="bg-emerald-950/70 border-emerald-500 text-emerald-300":r&&(o="bg-rose-950/70 border-rose-500 text-rose-300"):r&&(o="bg-amber-600/30 border-amber-500 text-amber-200"),e.jsx("button",{onClick:()=>b(a.id,g),className:`p-3 rounded-lg border text-left text-xs transition-all ${o}`,children:p},g)})}),j&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${n?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:n?"✓ Correct: ":"✗ Incorrect: "}),a.explanation]})]},a.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),C(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>C(!0),disabled:Object.keys(v).length<Q.length,className:"px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-amber-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Oe=Object.freeze(Object.defineProperty({__proto__:null,default:Ie},Symbol.toStringTag,{value:"Module"})),Ee=`"""\r
01_hue_grouping_scatter.py\r
Title: Color Dimension Encoding with Categorical and Numeric 'hue'\r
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
    print("🎓 Seaborn Essentials Lab 01: The Power of 'hue' Grouping")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Abhronila")\r
    print("=" * 65)\r
\r
    # In Seaborn, 'hue' behaves intelligently depending on the data type:\r
    # 1. Categorical / String column: Assigns discrete categorical palette (e.g. Set1, muted)\r
    # 2. Continuous / Numeric column: Assigns a sequential color gradient (e.g. viridis, rocket)\r
\r
    tips = sns.load_dataset("tips")\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))\r
\r
    # 1. Categorical Hue (discrete colors with named legend items)\r
    sns.scatterplot(\r
        data=tips,\r
        x="total_bill",\r
        y="tip",\r
        hue="day",\r
        palette="bright",\r
        s=80,\r
        ax=axes[0]\r
    )\r
    axes[0].set_title("Categorical Hue: hue='day' (Discrete Palettes)", fontsize=11)\r
\r
    # 2. Numeric Continuous Hue (sequential gradient colormap)\r
    sns.scatterplot(\r
        data=tips,\r
        x="total_bill",\r
        y="tip",\r
        hue="size",\r
        palette="viridis",\r
        s=80,\r
        ax=axes[1]\r
    )\r
    axes[1].set_title("Continuous Numeric Hue: hue='size' (Colormap Gradient)", fontsize=11)\r
\r
    plt.tight_layout()\r
    print("✓ Successfully generated categorical vs continuous hue demonstrations.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ze=`"""\r
02_hue_in_categorical_plots.py\r
Title: Secondary Sub-Grouping in Barplots, Boxplots, and Countplots\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Categorical Nested Grouping via hue")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # In categorical plots (barplot, boxplot, countplot),\r
    # \`x\` provides primary grouping while \`hue\` splits each primary bar/box into sub-groups (dodged by default)!\r
\r
    tips = sns.load_dataset("tips")\r
\r
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))\r
\r
    # 1. Nested Boxplot: x='day', hue='smoker'\r
    sns.boxplot(\r
        data=tips,\r
        x="day",\r
        y="total_bill",\r
        hue="smoker",\r
        palette="coolwarm",\r
        ax=axes[0]\r
    )\r
    axes[0].set_title("Nested Boxplot: Days split by Smoker status", fontsize=11)\r
\r
    # 2. Nested Countplot: x='day', hue='time'\r
    sns.countplot(\r
        data=tips,\r
        x="day",\r
        hue="time",\r
        palette="Set2",\r
        ax=axes[1]\r
    )\r
    axes[1].set_title("Nested Countplot: Days split by Meal Time", fontsize=11)\r
\r
    plt.tight_layout()\r
    print("✓ Successfully created nested categorical sub-grouped figures.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Pe=`"""\r
03_hue_style_size_combinations.py\r
Title: Orthogonal Aesthetic Mapping: Combining hue, style, and size\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Orthogonal Multi-Variable Encodings")\r
    print("   Instructor: Sukanta Hui | Students: Swadeep, Sachin, Tuhina")\r
    print("=" * 65)\r
\r
    tips = sns.load_dataset("tips")\r
\r
    # Combining:\r
    # - hue: 'smoker' (color)\r
    # - style: 'time' (Dinner vs Lunch marker symbol)\r
    # - size: 'size' (Party table count)\r
    plt.figure(figsize=(9, 5.5))\r
    sns.scatterplot(\r
        data=tips,\r
        x="total_bill",\r
        y="tip",\r
        hue="smoker",\r
        style="time",\r
        size="size",\r
        sizes=(40, 220),\r
        palette={"Yes": "#ef4444", "No": "#3b82f6"},\r
        markers={"Lunch": "o", "Dinner": "s"},\r
        alpha=0.85\r
    )\r
\r
    plt.title("Orthogonal Visual Encodings: Bill vs Tip with Multi-Legends", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully rendered combined multi-dimensional aesthetic figure.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,le=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 9 - USING HUE FOR GROUPING\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS 'HUE' IN SEABORN?\r
--------------------------------------------------------------------------------\r
- 'hue' is Seaborn's color-encoding parameter for conditioning graphics on \r
  a third variable.\r
- It automatically creates legends, resolves color palettes, and segments statistics.\r
\r
2. CATEGORICAL VS NUMERIC HUE:\r
--------------------------------------------------------------------------------\r
a) Categorical Hue (Strings / Categories):\r
   - Example: hue="Gender", hue="Track", hue="Department"\r
   - Maps distinct, qualitative colors (e.g. Set1, muted, bright).\r
   - Generates discrete legend entries.\r
   - In bar/box plots, causes automatic dodging (side-by-side splitting).\r
\r
b) Continuous / Numeric Hue (Floats / Integers):\r
   - Example: hue="Age", hue="Salary", hue="ExamScore"\r
   - Automatically maps a continuous sequential colormap gradient (e.g. viridis, flare).\r
   - Generates a gradient scale legend instead of discrete swatches.\r
\r
3. FINE-TUNING HUE BEHAVIORS:\r
--------------------------------------------------------------------------------\r
- palette: Custom color dictionary, e.g. palette={'M': '#3b82f6', 'F': '#ec4899'}\r
- hue_order: Controls the order of categories in both plot and legend.\r
- dodge (in categorical plots):\r
  * dodge=True (default): bars/boxes appear side by side.\r
  * dodge=False: bars/boxes overlay on top of each other.\r
`,V=[{id:1,question:"How does Seaborn handle `hue` when the assigned column contains continuous floating-point numbers instead of text strings?",options:["It throws a TypeError","It automatically generates a continuous color gradient scale (e.g. viridis/flare) with a gradient legend","It ignores the hue completely","It rounds every number to zero"],correctAnswer:1,explanation:"When given numeric continuous data, Seaborn maps a sequential color gradient rather than discrete categorical swatches."},{id:2,question:"In `sns.barplot()` or `sns.boxplot()`, what effect does adding `hue='category'` produce by default?",options:["It creates 3D depth","It automatically dodges (splits side-by-side) the bars or boxes for each primary X category","It combines all bars into a single bar","It converts the plot into a pie chart"],correctAnswer:1,explanation:"In categorical plots, `hue` causes automatic dodging, rendering side-by-side sub-bars for each category."},{id:3,question:"How can you specify exact custom hex colors for individual hue categories in Seaborn?",options:["Pass a dictionary mapping category names to hex colors via `palette={'CatA': '#ff0000', 'CatB': '#00ff00'}`","Pass colors as a comma separated string in the title","Set plt.color() for every point manually","You cannot use custom colors in Seaborn"],correctAnswer:0,explanation:"Seaborn's `palette` parameter accepts a Python dictionary explicitly mapping each category label to a specific color hex code."},{id:4,question:"Which parameter controls the sorting order of hue groups in the legend and chart?",options:["sort_hue=True","hue_order=['GroupA', 'GroupB']","order_by='hue'","legend_sort=True"],correctAnswer:1,explanation:"`hue_order` explicitly specifies the sequence of hue categories."}],de=[{dept:"CS",gender:"Male",count:24,avgScore:84,color:"#38bdf8"},{dept:"CS",gender:"Female",count:28,avgScore:92,color:"#f472b6"},{dept:"ECE",gender:"Male",count:18,avgScore:76,color:"#38bdf8"},{dept:"ECE",gender:"Female",count:20,avgScore:82,color:"#f472b6"},{dept:"IT",gender:"Male",count:22,avgScore:80,color:"#38bdf8"},{dept:"IT",gender:"Female",count:25,avgScore:88,color:"#f472b6"}];function $e(){const[u,H]=l.useState("interactive"),[w,D]=l.useState(0),[y,S]=l.useState(!1),[x,M]=l.useState("gender"),[h,L]=l.useState(!0),[m,I]=l.useState({}),[c,T]=l.useState(!1),v=[{name:"01_hue_grouping_scatter.py",code:Ee},{name:"02_hue_in_categorical_plots.py",code:ze},{name:"03_hue_style_size_combinations.py",code:Pe}],_=i=>{navigator.clipboard.writeText(i),S(!0),setTimeout(()=>S(!1),2e3)},j=(i,f)=>{c||I(b=>({...b,[i]:f}))},C=()=>{let i=0;return V.forEach(f=>{m[f.id]===f.correctAnswer&&i++}),i};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-fuchsia-950 via-slate-900 to-indigo-950 border border-fuchsia-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-fuchsia-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(Z,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 9"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Using Hue for Grouping"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Master multidimensional conditioning in Seaborn. Compare discrete categorical palettes, automatic bar dodging, and continuous numeric color gradients."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Hue Grouping Studio",icon:R},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:E},{id:"quiz",label:"Knowledge Check",icon:z}].map(i=>{const f=i.icon,b=u===i.id;return e.jsxs("button",{onClick:()=>H(i.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${b?"bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(f,{className:"w-4 h-4"}),i.label]},i.id)})})]}),u==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-fuchsia-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(G,{className:"w-4 h-4"}),e.jsx("span",{children:"Hue Dimension Options"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Hue Encoding Type:"}),e.jsx("div",{className:"space-y-2",children:[{id:"gender",label:"Categorical (hue='Gender')",desc:"2 discrete color classes (Male / Female)"},{id:"dodge_toggle",label:"Dodge Control (dodge=True/False)",desc:"Side-by-side split vs overlay"}].map(i=>e.jsxs("div",{onClick:()=>M(i.id),className:`p-3 rounded-xl border cursor-pointer transition-all ${x===i.id?"bg-fuchsia-950/60 border-fuchsia-500 shadow":"bg-slate-950 border-slate-800 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-xs text-white",children:i.label}),e.jsx("p",{className:"text-[11px] text-slate-400 mt-0.5",children:i.desc})]},i.id))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"dodge (Side-by-side):"}),e.jsx("button",{onClick:()=>L(!h),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${h?"bg-fuchsia-600 text-white":"bg-slate-800 text-slate-400"}`,children:h?"True":"False"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-fuchsia-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsx("div",{className:"text-indigo-300",children:"sns.barplot("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"data=df,"}),e.jsx("div",{className:"pl-3 text-slate-400",children:'x="Department",'}),e.jsx("div",{className:"pl-3 text-slate-400",children:'y="ExamScore",'}),e.jsx("div",{className:"pl-3 text-fuchsia-300",children:'hue="Gender",'}),e.jsxs("div",{className:"pl-3 text-amber-300",children:["dodge=",h?"True":"False",","]}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:["palette=","{","'Male': '#38bdf8', 'Female': '#f472b6'","}"]}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(Z,{className:"w-4 h-4 text-fuchsia-400"}),'Live Sub-Grouped Bar Chart (hue="Gender")']}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Metric: Average Score"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"490",height:"280",viewBox:"0 0 490 280",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"50",x2:"450",y2:"50",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"110",x2:"450",y2:"110",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"170",x2:"450",y2:"170",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"230",x2:"450",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"234",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"0"}),e.jsx("text",{x:"40",y:"174",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"35"}),e.jsx("text",{x:"40",y:"114",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"70"}),e.jsx("text",{x:"40",y:"54",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"100"}),["CS","ECE","IT"].map((i,f)=>{const b=110+f*130,k=de.find(n=>n.dept===i&&n.gender==="Male"),a=de.find(n=>n.dept===i&&n.gender==="Female"),t=k.avgScore/100*180,s=a.avgScore/100*180;return h?e.jsxs("g",{children:[e.jsx("rect",{x:b-45,y:230-t,width:"40",height:t,fill:"#38bdf8",opacity:"0.9",rx:"3"}),e.jsx("text",{x:b-25,y:230-t-6,fill:"#38bdf8",fontSize:"10",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:k.avgScore}),e.jsx("rect",{x:b+5,y:230-s,width:"40",height:s,fill:"#f472b6",opacity:"0.9",rx:"3"}),e.jsx("text",{x:b+25,y:230-s-6,fill:"#f472b6",fontSize:"10",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:a.avgScore}),e.jsx("text",{x:b,y:"255",fill:"#e2e8f0",fontSize:"12",fontWeight:"600",textAnchor:"middle",children:i})]},i):e.jsxs("g",{children:[e.jsx("rect",{x:b-35,y:230-s,width:"70",height:s,fill:"#f472b6",opacity:"0.6",rx:"3"}),e.jsx("rect",{x:b-35,y:230-t,width:"70",height:t,fill:"#38bdf8",opacity:"0.6",rx:"3"}),e.jsx("text",{x:b,y:"255",fill:"#e2e8f0",fontSize:"12",fontWeight:"600",textAnchor:"middle",children:i})]},i)})]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Hue Legend:"}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-[#38bdf8]"}),e.jsx("span",{className:"text-slate-300",children:"Male"})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-[#f472b6]"}),e.jsx("span",{className:"text-slate-300",children:"Female"})]})]}),e.jsx("div",{className:"text-fuchsia-300 font-mono",children:h?"dodge=True: Side-by-side sub-bars":"dodge=False: Semi-transparent overlay"})]})]})]}),u==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:v.map((i,f)=>e.jsx("button",{onClick:()=>D(f),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${w===f?"bg-fuchsia-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:i.name},i.name))}),e.jsxs("button",{onClick:()=>_(v[w].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-fuchsia-300 overflow-x-auto leading-relaxed max-h-[480px]",children:v[w].code})})]}),u==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-fuchsia-400 font-semibold text-sm",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 9 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>_(le),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(P,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx($,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:le})]}),u==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-fuchsia-400 font-semibold text-sm",children:[e.jsx(z,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 9 Knowledge Assessment (4 Questions)"})]}),c&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 text-xs font-semibold",children:["Score: ",C()," / ",V.length]})]}),e.jsx("div",{className:"space-y-6",children:V.map((i,f)=>{const b=m[i.id],k=b===i.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[f+1,". ",i.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:i.options.map((a,t)=>{const s=b===t;let n="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return c?t===i.correctAnswer?n="bg-emerald-950/70 border-emerald-500 text-emerald-300":s&&(n="bg-rose-950/70 border-rose-500 text-rose-300"):s&&(n="bg-fuchsia-600/30 border-fuchsia-500 text-fuchsia-200"),e.jsx("button",{onClick:()=>j(i.id,t),className:`p-3 rounded-lg border text-left text-xs transition-all ${n}`,children:a},t)})}),c&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${k?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:k?"✓ Correct: ":"✗ Incorrect: "}),i.explanation]})]},i.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{I({}),T(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>T(!0),disabled:Object.keys(m).length<V.length,className:"px-5 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-fuchsia-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Ge=Object.freeze(Object.defineProperty({__proto__:null,default:$e},Symbol.toStringTag,{value:"Module"}));export{Le as T,Fe as a,Re as b,Oe as c,Ge as d};
