import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{g as V,q as he,h as Y,cb as J,x as M,s as P,u as L,a$ as me,ad as X,p as z,C as O,D as be,ck as ue,y as q,b4 as ge,c1 as te,a as fe,bZ as ye,cl as je,b as oe,bz as se}from"./vendor-icons-DglONwLN.js";const we=`"""\r
=============================================================================\r
TOPIC 0: Introduction to Matplotlib - Architecture & Foundations\r
Script 01: Matplotlib Three-Layer Architecture & Core Concepts\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import numpy as np\r
import matplotlib\r
import matplotlib.pyplot as plt\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
# -----------------------------------------------------------------------------\r
# 1. Matplotlib Three-Layer Architecture\r
# -----------------------------------------------------------------------------\r
section("1. The Three Layers of Matplotlib Architecture")\r
\r
print(f"Matplotlib Version : {matplotlib.__version__}")\r
print(f"Current Backend    : {matplotlib.get_backend()}")\r
\r
print("""\r
Matplotlib is structured in three hierarchical tiers:\r
1. Backend Layer (Canvas, Renderer, Event handling):\r
   - Handles physical rendering to raster/vector formats (PNG, SVG, PDF) or GUI canvases (TkAgg, Qt5Agg, WebAgg).\r
2. Artist Layer (Figure, Axes, Axis, Text, Line2D, Rectangle):\r
   - Every visible pixel in Matplotlib belongs to an 'Artist'.\r
   - Figure holds Axes, Axes holds Line2D / Text / Patches.\r
3. Scripting Layer (matplotlib.pyplot):\r
   - Stateful procedural wrapper designed for interactive exploratory analysis.\r
""")\r
\r
# -----------------------------------------------------------------------------\r
# 2. Stateful Pyplot Interface vs Object-Oriented (OO) Interface\r
# -----------------------------------------------------------------------------\r
section("2. Stateful (pyplot) vs Object-Oriented (OO) Paradigm")\r
\r
# A. Stateful Pyplot style (MATLAB-like, tracks active figure/axes implicitly)\r
plt.figure(figsize=(6, 3))\r
plt.plot([1, 2, 3, 4], [10, 25, 20, 35], 'b-o', label="Stateful Sales")\r
plt.title("Stateful pyplot Style (Implicit Active Axes)")\r
plt.xlabel("Quarter")\r
plt.ylabel("Revenue (Lakh INR)")\r
plt.legend()\r
plt.close() # Close memory buffer\r
print("✓ Stateful pyplot code executed: tracks plt.gca() and plt.gcf() under the hood.")\r
\r
# B. Object-Oriented (OO) style (Recommended for production, explicit handles)\r
fig, ax = plt.subplots(figsize=(6, 3))\r
ax.plot([1, 2, 3, 4], [10, 25, 20, 35], color="#0284c7", marker="s", label="OO Sales")\r
ax.set_title("Object-Oriented Style (Explicit Figure & Axes Handles)")\r
ax.set_xlabel("Quarter")\r
ax.set_ylabel("Revenue (Lakh INR)")\r
ax.legend()\r
plt.close(fig)\r
print("✓ OO style code executed: explicitly manipulates \`fig\` and \`ax\` objects.")\r
\r
# -----------------------------------------------------------------------------\r
# 3. Comparing the Approaches for ML Workflows\r
# -----------------------------------------------------------------------------\r
section("3. Why OO Style is Preferred in Machine Learning")\r
print("""\r
• In ML dashboards & subplots, OO style prevents subtle bugs caused by the state machine\r
  accidentally drawing on the wrong figure or subplot.\r
• OO allows fine-grained control over tick locators, formatters, spines, and dual axes.\r
""")\r
`,ve=`"""\r
=============================================================================\r
TOPIC 0: Introduction to Matplotlib\r
Script 02: Pyplot State Machine & Canvas Lifecycle\r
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
section("1. The Stateful Pyplot Lifecycle (gcf and gca)")\r
\r
# Get Current Figure (gcf) and Get Current Axes (gca)\r
plt.figure(1, figsize=(6, 3))\r
current_fig = plt.gcf()\r
current_ax = plt.gca()\r
\r
print(f"Active Figure Number : {current_fig.number}")\r
print(f"Active Axes Object   : {current_ax}")\r
\r
# Generating synthetic batch training loss data for Coder & AccoTax ML Lab\r
epochs = np.arange(1, 11)\r
train_loss = 1.0 / (epochs ** 0.5) + np.random.normal(0, 0.02, size=10)\r
val_loss = 1.1 / (epochs ** 0.45) + np.random.normal(0, 0.03, size=10)\r
\r
plt.plot(epochs, train_loss, 'r--o', label="Training Loss")\r
plt.plot(epochs, val_loss, 'b-s', label="Validation Loss")\r
plt.title("Model Convergence Across Epochs")\r
plt.xlabel("Epoch")\r
plt.ylabel("Cross-Entropy Loss")\r
plt.legend()\r
plt.grid(True, linestyle=":", alpha=0.6)\r
\r
# Lifecycle demonstration: plt.draw() vs plt.show() vs plt.close()\r
print("Figure rendered in background memory buffer.")\r
plt.close(1)\r
print("Figure 1 memory cleared using plt.close(1).")\r
`,Ne=`"""\r
=============================================================================\r
TOPIC 0: Introduction to Matplotlib\r
Script 03: Data Pipelines - Interfacing Lists, NumPy, and Pandas\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
import matplotlib.pyplot as plt\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Feeding Diverse Data Structures into Matplotlib")\r
\r
# 1. Native Python lists\r
x_list = [10, 20, 30, 40, 50]\r
y_list = [15, 28, 42, 65, 89]\r
\r
# 2. NumPy 1D and 2D arrays\r
x_np = np.linspace(0, 10, 50)\r
y_np = np.sin(x_np)\r
\r
# 3. Pandas DataFrame & Series\r
df = pd.DataFrame({\r
    'Student': ['Debangshu', 'Susmita', 'Swadeep', 'Tuhina', 'Sachin'],\r
    'Score': [88, 94, 76, 91, 84],\r
    'Attendance': [95, 98, 85, 92, 89]\r
})\r
\r
fig, axs = plt.subplots(1, 3, figsize=(15, 4))\r
\r
# Plot list data\r
axs[0].plot(x_list, y_list, color='#e11d48', marker='o')\r
axs[0].set_title("1. Python Lists Input")\r
\r
# Plot NumPy array\r
axs[1].plot(x_np, y_np, color='#0284c7', lw=2)\r
axs[1].set_title("2. NumPy Array Input")\r
\r
# Plot Pandas DataFrame using 'data' parameter keyword\r
axs[2].bar('Student', 'Score', data=df, color='#10b981', alpha=0.85)\r
axs[2].set_title("3. Pandas DataFrame Input")\r
axs[2].tick_params(axis='x', rotation=30)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Successfully piped Lists, NumPy ndarrays, and Pandas DataFrames into Matplotlib!")\r
`,re=`MATPLOTLIB ESSENTIALS: TOPIC 0 NOTE\r
=============================================================================\r
TOPIC: Introduction to Matplotlib & Data Visualization Foundations\r
MENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r
=============================================================================\r
\r
1. CORE PURPOSE & HISTORY:\r
   - Matplotlib is the bedrock 2D plotting library in the Python Scientific Stack.\r
   - Conceived by John D. Hunter (2003) to replicate MATLAB's visual workflows in Python.\r
   - Built on top of NumPy arrays; serves as the underlying visual engine for Seaborn, Pandas plotting, and scikit-plot.\r
\r
2. THREE-LAYER HIERARCHICAL ARCHITECTURE:\r
   a) Backend Layer:\r
      - Interacts with output devices, OS windowing systems, and file formats.\r
      - User Interface Backends (Interactive): TkAgg, PyQt6/Qt5Agg, WXAgg, WebAgg.\r
      - Hardcopy Backends (Non-interactive): Anti-Grain Geometry (Agg - PNG), PDF, SVG, PS.\r
   b) Artist Layer:\r
      - Contains every visual primitive drawn on screen.\r
      - Two categories of Artists:\r
        * Primitive: Line2D, Rectangle, Circle, Polygon, Text, AxesImage.\r
        * Composite: Figure, Axes, Axis, Tick.\r
   c) Scripting Layer (matplotlib.pyplot):\r
      - Procedural interface that maintains internal state of active figure and axes.\r
\r
3. STATEFUL VS OBJECT-ORIENTED (OO) INTERFACE:\r
   - Stateful (plt.plot): Implicitly tracks current figure (plt.gcf()) and axes (plt.gca()). Best for quick interactive 1-liner exploration.\r
   - Object-Oriented (fig, ax = plt.subplots()): Explicitly binds figure and axes handles. Mandatory for multi-axis subplots, custom layouts, and clean production ML dashboards.\r
\r
4. MEMORY & RESOURCE MANAGEMENT:\r
   - Every figure created resides in memory until explicitly closed.\r
   - In loops or servers, failure to run \`plt.close(fig)\` or \`plt.close('all')\` leads to severe memory leaks (Matplotlib warning: More than 20 figures open).\r
\r
5. DATA INPUT CAPABILITIES:\r
   - Native Python lists/tuples.\r
   - NumPy 1D, 2D, and masked ndarrays.\r
   - Pandas Series and DataFrames (directly or via \`data=df\` argument).\r
`,R=[{id:1,question:"Which of the following describes the three-layer architecture of Matplotlib from lowest to highest level?",options:["Backend Layer -> Artist Layer -> Scripting Layer (pyplot)","Scripting Layer -> Backend Layer -> Artist Layer","Artist Layer -> Canvas Layer -> UI Layer","Data Layer -> Model Layer -> View Layer"],correctAnswer:0,explanation:"Matplotlib is structured into the Backend Layer (rendering/output), Artist Layer (visual primitives & hierarchy), and Scripting Layer (matplotlib.pyplot procedural interface)."},{id:2,question:"What is the primary difference between the stateful pyplot interface and the Object-Oriented (OO) interface?",options:["Pyplot is written in C while OO is written in Python.","Pyplot implicitly manages the current active Figure and Axes, whereas OO explicitly instantiates and calls methods on Figure and Axes objects.","OO is deprecated in Matplotlib 3.x and only pyplot is recommended.","Pyplot requires GPU acceleration while OO runs on CPU."],correctAnswer:1,explanation:"The stateful pyplot interface tracks active canvas state using internal pointers (like plt.gca() and plt.gcf()), whereas OO explicitly returns (fig, ax) objects for direct manipulation."},{id:3,question:"When generating multiple plots inside a high-throughput loop or web backend, what command must be called to prevent memory leaks?",options:["plt.free()","plt.clear_memory()","plt.close(fig) or plt.close('all')","plt.gc.collect()"],correctAnswer:2,explanation:"Matplotlib retains Figure objects in memory until they are explicitly destroyed with `plt.close(fig)` or `plt.close('all')`."},{id:4,question:"In the Matplotlib hierarchy, what is an 'Axes'?",options:["The plural of axis only (X and Y lines)","The bounding region/subplot where data is actually plotted, containing its own coordinate system, ticks, labels, and plot elements","The entire desktop application window","The raster image encoder"],correctAnswer:1,explanation:"An Axes is the actual plot/canvas area inside a Figure with a coordinate system where lines, bars, dots, ticks, and legends live. A single Figure can contain multiple Axes."}];function ke(){const[m,I]=o.useState("studio"),[b,D]=o.useState(1),[y,v]=o.useState(!1),[i,j]=o.useState("artist"),[h,_]=o.useState("oo"),[x,T]=o.useState("loss"),[c,C]=o.useState({}),[u,N]=o.useState(!1),f={1:{name:"01_matplotlib_intro_and_architecture.py",code:we,desc:"Matplotlib 3-Layer Architecture (Backend, Artist, Scripting)"},2:{name:"02_pyplot_workflow_and_philosophy.py",code:ve,desc:"Stateful pyplot state machine (gcf, gca, draw, close)"},3:{name:"03_matplotlib_data_pipelines.py",code:Ne,desc:"Interfacing Lists, NumPy Arrays, and Pandas DataFrames"}},n=a=>{navigator.clipboard.writeText(a),v(!0),setTimeout(()=>v(!1),2e3)},g=(a,t)=>{C(d=>({...d,[a]:t}))},w=()=>{let a=0;return R.forEach(t=>{c[t.id]===t.correctAnswer&&a++}),a};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-sky-900/40 via-indigo-900/30 to-purple-900/40 border border-sky-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 0: Introduction to Matplotlib"}),e.jsx("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:"Master the foundational 2D visualization engine powering Python data science. Explore the three-layer architecture (Backend, Artist, Scripting), understand the stateful vs Object-Oriented paradigms, and build reliable visual ML pipelines."})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30 flex items-center gap-1.5",children:[e.jsx(he,{className:"w-3.5 h-3.5"})," Matplotlib 3.x"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5",children:[e.jsx(Y,{className:"w-3.5 h-3.5"})," Core Architecture"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-sky-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"Welcome students (Debangshu, Susmita, Swadeep, Tuhina, Sachin)! Before jumping into simple line plots, remember that Matplotlib is not just a library—it is an Artist-driven graphic rendering engine. If you master the distinction between the stateful ',e.jsx("code",{className:"text-sky-300",children:"plt.plot()"})," shortcut and the production-grade Object-Oriented ",e.jsx("code",{className:"text-emerald-300",children:"fig, ax = plt.subplots()"}),' pattern, you will never struggle with misplaced subplots or memory leaks in your ML training loops."']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Visual Studio",icon:J},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:P},{id:"quiz",label:"MCQ Assessment",icon:L}].map(a=>{const t=a.icon;return e.jsxs("button",{onClick:()=>I(a.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${m===a.id?"border-sky-500 text-sky-400 bg-sky-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(t,{className:"w-4 h-4"}),a.label]},a.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[m==="studio"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-2 flex items-center gap-2",children:[e.jsx(Y,{className:"text-sky-400 w-5 h-5"}),"Matplotlib Three-Layer Engine Explorer"]}),e.jsx("p",{className:"text-slate-400 text-sm mb-6",children:"Click each architectural layer below to inspect its responsibility, classes, and typical usage in ML systems."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("button",{onClick:()=>j("scripting"),className:`p-4 rounded-xl text-left border transition-all ${i==="scripting"?"bg-sky-950/60 border-sky-500 shadow-lg ring-1 ring-sky-500":"bg-slate-950/50 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"font-bold text-sky-300",children:"Layer 3: Scripting"}),e.jsx("span",{className:"text-xs bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded",children:"matplotlib.pyplot"})]}),e.jsx("p",{className:"text-xs text-slate-300",children:"High-level procedural interface that tracks state implicitly for rapid interactive exploration."})]}),e.jsxs("button",{onClick:()=>j("artist"),className:`p-4 rounded-xl text-left border transition-all ${i==="artist"?"bg-indigo-950/60 border-indigo-500 shadow-lg ring-1 ring-indigo-500":"bg-slate-950/50 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Layer 2: Artist"}),e.jsx("span",{className:"text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded",children:"Figure, Axes, Line2D"})]}),e.jsx("p",{className:"text-xs text-slate-300",children:"The visual core. Every visible element (primitives and containers) is an Artist instance with properties."})]}),e.jsxs("button",{onClick:()=>j("backend"),className:`p-4 rounded-xl text-left border transition-all ${i==="backend"?"bg-purple-950/60 border-purple-500 shadow-lg ring-1 ring-purple-500":"bg-slate-950/50 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"font-bold text-purple-300",children:"Layer 1: Backend"}),e.jsx("span",{className:"text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded",children:"Agg, TkAgg, PDF, SVG"})]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Hardware rendering target. Translates Artists into raster pixels, vectors, or GUI application surfaces."})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5",children:[i==="scripting"&&e.jsxs("div",{children:[e.jsxs("h3",{className:"text-md font-bold text-sky-400 mb-2",children:["Scripting Layer (",e.jsx("code",{className:"text-sky-300",children:"matplotlib.pyplot"}),")"]}),e.jsxs("p",{className:"text-sm text-slate-300 mb-3",children:["Designed to feel intuitive for users migrating from MATLAB. Exposes simple functions like ",e.jsx("code",{className:"text-sky-300",children:"plt.plot()"}),", ",e.jsx("code",{className:"text-sky-300",children:"plt.title()"}),", and ",e.jsx("code",{className:"text-sky-300",children:"plt.show()"}),". Under the hood, it calls ",e.jsx("code",{className:"text-sky-300",children:"plt.gca()"})," (get current axes) and forwards calls to the active Artist."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-200 border border-slate-800",children:["import matplotlib.pyplot as plt",e.jsx("br",{}),"plt.plot([1, 2, 3], [4, 5, 6])  # Implicitly creates Figure 1 & Axes 1",e.jsx("br",{}),'plt.title("Quick Plot")',e.jsx("br",{}),"plt.show()"]})]}),i==="artist"&&e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-indigo-400 mb-2",children:"Artist Layer (Object-Oriented Core)"}),e.jsxs("p",{className:"text-sm text-slate-300 mb-3",children:["Comprises two sub-types: ",e.jsx("strong",{children:"Primitives"})," (Line2D, Text, Rectangle, Patch, Polygon) and ",e.jsx("strong",{children:"Containers"})," (Figure, Axes, Axis, Tick). All customizable properties (color, linewidth, alpha, transform) live here."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-200 border border-slate-800",children:["fig, ax = plt.subplots(figsize=(8, 4))  # Explicit Container instantiation",e.jsx("br",{}),'line, = ax.plot(x, y, color="#0284c7")  # Returns Line2D Primitive Artist',e.jsx("br",{}),'ax.set_title("Precision ML Metric")',e.jsx("br",{}),'ax.grid(True, linestyle="--", alpha=0.5)']})]}),i==="backend"&&e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-bold text-purple-400 mb-2",children:"Backend Layer (Rendering & Export)"}),e.jsxs("p",{className:"text-sm text-slate-300 mb-3",children:["Consists of three classes: ",e.jsx("strong",{children:"FigureCanvas"})," (area onto which figure is drawn), ",e.jsx("strong",{children:"Renderer"})," (the brush that draws on canvas), and ",e.jsx("strong",{children:"Event"})," (mouse/keyboard input handler)."]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300",children:[e.jsxs("div",{className:"bg-slate-900 p-3 rounded border border-slate-800",children:[e.jsx("span",{className:"font-bold text-purple-300",children:"Interactive GUI Backends:"}),e.jsxs("ul",{className:"list-disc list-inside mt-1 space-y-1 text-slate-400",children:[e.jsx("li",{children:"TkAgg (Tkinter window)"}),e.jsx("li",{children:"Qt5Agg / PyQt6"}),e.jsx("li",{children:"WebAgg (Interactive web browser)"})]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded border border-slate-800",children:[e.jsx("span",{className:"font-bold text-purple-300",children:"Non-Interactive Hardcopy Backends:"}),e.jsxs("ul",{className:"list-disc list-inside mt-1 space-y-1 text-slate-400",children:[e.jsx("li",{children:"Agg (Anti-Grain Geometry - PNG raster)"}),e.jsx("li",{children:"PDF / PS (Vector documents)"}),e.jsx("li",{children:"SVG (Scalable Vector Graphics for web)"})]})]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(me,{className:"text-emerald-400 w-5 h-5"}),"Live Canvas Simulator: Stateful vs OO Paradigm"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Toggle coding styles and datasets to see how Matplotlib structures internal object state."})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-lg border border-slate-800",children:[e.jsx("button",{onClick:()=>_("stateful"),className:`px-3 py-1 text-xs font-semibold rounded ${h==="stateful"?"bg-sky-600 text-white":"text-slate-400 hover:text-white"}`,children:"Stateful (plt.plot)"}),e.jsx("button",{onClick:()=>_("oo"),className:`px-3 py-1 text-xs font-semibold rounded ${h==="oo"?"bg-emerald-600 text-white":"text-slate-400 hover:text-white"}`,children:"Object-Oriented (fig, ax)"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-lg border border-slate-800",children:[e.jsx("button",{onClick:()=>T("loss"),className:`px-3 py-1 text-xs font-semibold rounded ${x==="loss"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:"ML Loss Curve"}),e.jsx("button",{onClick:()=>T("students"),className:`px-3 py-1 text-xs font-semibold rounded ${x==="students"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:"Student Scores"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",children:[e.jsxs("div",{className:"lg:col-span-7 bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center",children:[e.jsx("div",{className:"w-full text-center mb-2",children:e.jsx("span",{className:"text-xs uppercase tracking-wider font-bold text-slate-400",children:x==="loss"?"Model Epochs vs Validation Loss":"Coder & AccoTax ML Cohort Marks"})}),x==="loss"?e.jsxs("svg",{viewBox:"0 0 500 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(a=>e.jsx("line",{x1:"50",y1:a,x2:"470",y2:a,stroke:"#334155",strokeDasharray:"3,3",strokeWidth:"1"},a)),[50,150,250,350,450].map(a=>e.jsx("line",{x1:a,y1:"20",x2:a,y2:"210",stroke:"#334155",strokeDasharray:"3,3",strokeWidth:"1"},a)),e.jsx("line",{x1:"50",y1:"210",x2:"470",y2:"210",stroke:"#94a3b8",strokeWidth:"2"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"210",stroke:"#94a3b8",strokeWidth:"2"}),e.jsx("polyline",{fill:"none",stroke:"#f43f5e",strokeWidth:"3",strokeDasharray:"4,4",points:"50,40 100,90 160,130 230,160 300,180 380,190 450,195"}),e.jsx("polyline",{fill:"none",stroke:"#38bdf8",strokeWidth:"3",points:"50,55 100,105 160,140 230,165 300,175 380,178 450,182"}),[[50,40],[100,90],[160,130],[230,160],[300,180],[380,190],[450,195]].map(([a,t],d)=>e.jsx("circle",{cx:a,cy:t,r:"4",fill:"#f43f5e"},`t-${d}`)),[[50,55],[100,105],[160,140],[230,165],[300,175],[380,178],[450,182]].map(([a,t],d)=>e.jsx("rect",{x:a-3.5,y:t-3.5,width:"7",height:"7",fill:"#38bdf8"},`v-${d}`)),e.jsx("text",{x:"260",y:"235",fill:"#94a3b8",fontSize:"11",textAnchor:"middle",children:"Epoch (1 to 10)"}),e.jsx("text",{x:"20",y:"115",fill:"#94a3b8",fontSize:"11",textAnchor:"middle",transform:"rotate(-90 20 115)",children:"Loss"}),e.jsx("rect",{x:"330",y:"30",width:"130",height:"50",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("line",{x1:"340",y1:"45",x2:"365",y2:"45",stroke:"#f43f5e",strokeWidth:"2",strokeDasharray:"3,3"}),e.jsx("text",{x:"375",y:"49",fill:"#f43f5e",fontSize:"10",children:"Train Loss"}),e.jsx("line",{x1:"340",y1:"65",x2:"365",y2:"65",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"375",y:"69",fill:"#38bdf8",fontSize:"10",children:"Val Loss"})]}):e.jsxs("svg",{viewBox:"0 0 500 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(a=>e.jsx("line",{x1:"50",y1:a,x2:"470",y2:a,stroke:"#334155",strokeDasharray:"3,3",strokeWidth:"1"},a)),e.jsx("line",{x1:"50",y1:"210",x2:"470",y2:"210",stroke:"#94a3b8",strokeWidth:"2"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"210",stroke:"#94a3b8",strokeWidth:"2"}),[{name:"Debangshu",score:88,x:80,h:140,color:"#38bdf8"},{name:"Susmita",score:94,x:160,h:160,color:"#10b981"},{name:"Swadeep",score:76,x:240,h:110,color:"#f59e0b"},{name:"Tuhina",score:91,x:320,h:150,color:"#ec4899"},{name:"Sachin",score:84,x:400,h:130,color:"#8b5cf6"}].map((a,t)=>e.jsxs("g",{children:[e.jsx("rect",{x:a.x-20,y:210-a.h,width:"40",height:a.h,fill:a.color,rx:"4",opacity:"0.85"}),e.jsx("text",{x:a.x,y:200-a.h,fill:"#ffffff",fontSize:"10",textAnchor:"middle",fontWeight:"bold",children:a.score}),e.jsx("text",{x:a.x,y:"225",fill:"#cbd5e1",fontSize:"10",textAnchor:"middle",children:a.name})]},t)),e.jsx("text",{x:"20",y:"115",fill:"#94a3b8",fontSize:"11",textAnchor:"middle",transform:"rotate(-90 20 115)",children:"Marks (%)"})]})]}),e.jsxs("div",{className:"lg:col-span-5 bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-slate-400 font-semibold flex items-center gap-1.5",children:[e.jsx(X,{className:"w-3.5 h-3.5 text-sky-400"}),h==="stateful"?"Pyplot Stateful Script":"Object-Oriented (OO) Script"]}),e.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300",children:"Python 3"})]}),h==="stateful"?e.jsx("pre",{className:"text-sky-300 leading-relaxed overflow-x-auto",children:`import matplotlib.pyplot as plt

# 1. Stateful implicit canvas
plt.figure(figsize=(6, 3))
plt.plot(epochs, train_loss, 'r--', label='Train Loss')
plt.plot(epochs, val_loss, 'b-', label='Val Loss')

# 2. Stateful mutations
plt.title("Model Convergence")
plt.xlabel("Epoch")
plt.ylabel("Loss")
plt.legend()
plt.grid(True)
plt.show()`}):e.jsx("pre",{className:"text-emerald-300 leading-relaxed overflow-x-auto",children:`import matplotlib.pyplot as plt

# 1. Explicit Container & Axes
fig, ax = plt.subplots(figsize=(6, 3))

# 2. Direct Artist methods
ax.plot(epochs, train_loss, 'r--', label='Train Loss')
ax.plot(epochs, val_loss, 'b-', label='Val Loss')

ax.set_title("Model Convergence")
ax.set_xlabel("Epoch")
ax.set_ylabel("Loss")
ax.legend()
ax.grid(True)
plt.show()`}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400",children:[e.jsx("strong",{className:"text-slate-200",children:"Key Takeaway:"})," ",h==="stateful"?"Pyplot assumes an active global state. Can cause cross-axis mutation bugs when multiple figures are open.":"OO approach uses explicit handles `fig` and `ax`, making it robust for subplots and multi-threaded ML servers."]})]})]})]})]}),m==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-sky-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore production-ready runnable scripts covering architecture, state machine management, and data pipelines."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(a=>e.jsxs("button",{onClick:()=>D(a),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${b===a?"bg-sky-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",a]},a))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-sky-400",children:f[b].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:f[b].desc})]}),e.jsxs("button",{onClick:()=>n(f[b].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:f[b].code})})]}),m==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(P,{className:"text-sky-400 w-5 h-5"}),"Comprehensive Technical Notes"]}),e.jsxs("button",{onClick:()=>n(re),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:re})]}),m==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-sky-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of Matplotlib architecture, state management, and OO interfaces."})]}),u&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-sky-950 border border-sky-500/40 text-sky-300 text-sm font-bold",children:["Score: ",w()," / ",R.length," (",Math.round(w()/R.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:R.map((a,t)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[t+1,". ",a.question]}),e.jsx("div",{className:"space-y-2",children:a.options.map((d,l)=>{const r=c[a.id]===l,p=a.correctAnswer===l;let k="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return u?p?k="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":r&&!p&&(k="border-rose-500 bg-rose-950/40 text-rose-200"):r&&(k="border-sky-500 bg-sky-950/50 text-sky-200 ring-1 ring-sky-500"),e.jsx("button",{onClick:()=>!u&&g(a.id,l),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${k}`,children:d},l)})}),u&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-sky-300",children:"Explanation:"})," ",a.explanation]})]},a.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{C({}),N(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>N(!0),disabled:Object.keys(c).length<R.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-sky-600/30",children:"Submit Quiz"})]})]})]})]})}const He=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})),Se=`"""\r
=============================================================================\r
TOPIC 1: Installing and Importing Matplotlib\r
Script 01: Installation, Import Conventions & Backend Selection\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import sys\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
# -----------------------------------------------------------------------------\r
# 1. Standard Installation Commands (Terminal)\r
# -----------------------------------------------------------------------------\r
section("1. Installation Commands")\r
print("""\r
To install Matplotlib in your Python/Conda environment:\r
  • Standard pip  : pip install matplotlib\r
  • Conda env     : conda install -c conda-forge matplotlib\r
  • Full ML Stack : pip install numpy pandas matplotlib seaborn scikit-learn\r
""")\r
\r
# -----------------------------------------------------------------------------\r
# 2. Canonical Import Conventions & Backend Switching\r
# -----------------------------------------------------------------------------\r
section("2. Canonical Imports & Backend Configuration")\r
\r
# IMPORTANT: Backend must be set BEFORE importing pyplot if running headless\r
import matplotlib\r
# matplotlib.use('Agg')  # Headless backend (ideal for web servers & Docker)\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
print(f"Python Executable   : {sys.executable}")\r
print(f"Matplotlib Version  : {matplotlib.__version__}")\r
print(f"Config File Path    : {matplotlib.matplotlib_fname()}")\r
print(f"Active Render Backend: {matplotlib.get_backend()}")\r
\r
# -----------------------------------------------------------------------------\r
# 3. Verifying Installation with a Minimal Plot\r
# -----------------------------------------------------------------------------\r
section("3. Verification Test Plot")\r
\r
fig, ax = plt.subplots(figsize=(5, 3))\r
x = np.linspace(0, 2 * np.pi, 100)\r
ax.plot(x, np.sin(x), label="sin(x)", color="#2563eb", lw=2)\r
ax.plot(x, np.cos(x), label="cos(x)", color="#db2777", lw=2, linestyle="--")\r
ax.set_title("Matplotlib Installation Verified")\r
ax.set_xlabel("Theta (radians)")\r
ax.set_ylabel("Amplitude")\r
ax.legend()\r
ax.grid(True, alpha=0.3)\r
plt.close(fig)\r
\r
print("✓ Matplotlib successfully initialized and functional!")\r
`,Ce=`"""\r
=============================================================================\r
TOPIC 1: Installing and Importing Matplotlib\r
Script 02: Matplotlib Configuration & rcParams Customization\r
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
section("1. Inspecting & Modifying rcParams Globally")\r
\r
# Display a selection of common rcParams keys\r
keys_to_inspect = [\r
    'figure.figsize', 'figure.dpi', 'font.size', 'font.family',\r
    'lines.linewidth', 'axes.grid', 'savefig.dpi'\r
]\r
\r
print("Default Parameter Values:")\r
for k in keys_to_inspect:\r
    print(f"  {k:<20} : {plt.rcParams[k]}")\r
\r
# Updating rcParams globally for high-resolution publication charts\r
plt.rcParams.update({\r
    'figure.figsize': (8, 4),\r
    'figure.dpi': 150,\r
    'font.size': 11,\r
    'lines.linewidth': 2.5,\r
    'axes.grid': True,\r
    'grid.alpha': 0.4,\r
    'grid.linestyle': '--'\r
})\r
\r
print("\\nUpdated Custom Parameters for Coder & AccoTax Lab Reports:")\r
for k in keys_to_inspect:\r
    print(f"  {k:<20} : {plt.rcParams[k]}")\r
\r
# Creating a test plot reflecting the updated rcParams\r
fig, ax = plt.subplots()\r
x = np.linspace(-3, 3, 100)\r
# Sigmoid activation function commonly used in Logistic Regression\r
sigmoid = 1 / (1 + np.exp(-x))\r
ax.plot(x, sigmoid, color='#10b981', label=r'$\\sigma(z) = \\frac{1}{1 + e^{-z}}$')\r
ax.set_title("Logistic Sigmoid Curve (Rendered with custom rcParams)")\r
ax.set_xlabel("Logits (z)")\r
ax.set_ylabel("Probability P(Y=1)")\r
ax.legend()\r
plt.close(fig)\r
\r
# Reset rcParams back to default factory settings\r
plt.rcdefaults()\r
print("\\n✓ Restored defaults using plt.rcdefaults()")\r
`,Ae=`"""\r
=============================================================================\r
TOPIC 1: Installing and Importing Matplotlib\r
Script 03: Built-In Style Sheets & Context Managers\r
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
section("1. Listing Available Style Sheets")\r
available_styles = plt.style.available\r
print(f"Total Available Styles: {len(available_styles)}")\r
print("Sample of popular styles:")\r
for s in available_styles[:10]:\r
    print(f"  - {s}")\r
\r
section("2. Using Context Managers for Scoped Styling")\r
# With context manager: style applies ONLY inside the with block!\r
x = np.linspace(0, 10, 100)\r
\r
with plt.style.context('dark_background'):\r
    fig, ax = plt.subplots(figsize=(6, 3))\r
    ax.plot(x, np.sin(x), color="#38bdf8", label="Sin Wave (Dark Mode)")\r
    ax.set_title("Scoped Dark Background Theme")\r
    ax.legend()\r
    plt.close(fig)\r
    print("✓ Rendered chart inside 'dark_background' context.")\r
\r
# Verify outside context is default\r
print(f"Current outside background color: {plt.rcParams['figure.facecolor']}")\r
`,ae="MATPLOTLIB ESSENTIALS: TOPIC 1 NOTE\r\n=============================================================================\r\nTOPIC: Installing, Importing, and Configuring Matplotlib\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. INSTALLATION ECOSYSTEM:\r\n   - Command: `pip install matplotlib` or `conda install matplotlib`\r\n   - Dependencies: Automatically brings NumPy, pillow, cycler, fonttools, kiwisolver, pyparsing, packaging, python-dateutil.\r\n\r\n2. IMPORT CONVENTIONS:\r\n   - Standard Pyplot interface: `import matplotlib.pyplot as plt`\r\n   - Root package: `import matplotlib`\r\n   - Setting headless backend:\r\n     `import matplotlib`\r\n     `matplotlib.use('Agg')`  # MUST occur BEFORE importing matplotlib.pyplot\r\n\r\n3. RCPARAMS CONFIGURATION SYSTEM:\r\n   - `matplotlib.rcParams` is a runtime dictionary containing all global default visual aesthetics.\r\n   - Common keys:\r\n     * `figure.figsize`: Tuple (width, height) in inches (e.g. (8, 5))\r\n     * `figure.dpi`: Dots per inch (resolution, e.g. 100 for screen, 300 for print)\r\n     * `font.size`: Base font size (default ~10)\r\n     * `axes.grid`: Boolean (True/False)\r\n     * `lines.linewidth`: Default line width in points\r\n     * `savefig.bbox`: 'tight' prevents cutting off axis labels during export\r\n   - Updating parameters: `plt.rcParams.update({'font.size': 12, 'figure.dpi': 120})`\r\n   - Resetting to defaults: `plt.rcdefaults()`\r\n\r\n4. STYLE SHEETS & CONTEXT MANAGERS:\r\n   - Inspect styles: `plt.style.available`\r\n   - Global application: `plt.style.use('seaborn-v0_8-whitegrid')`, `plt.style.use('dark_background')`, `plt.style.use('ggplot')`\r\n   - Scoped application (Context Manager):\r\n     ```python\r\n     with plt.style.context('fivethirtyeight'):\r\n         fig, ax = plt.subplots()\r\n         ax.plot(x, y)\r\n     ```\r\n     This prevents changing global styles across subsequent figures in your notebook or script.\r\n",$=[{id:1,question:"What is the industry-standard alias for importing the Matplotlib scripting layer?",options:["import matplotlib as mp","import matplotlib.pyplot as plt","import pyplot as pt","from matplotlib import plot"],correctAnswer:1,explanation:"`import matplotlib.pyplot as plt` is the universal, standardized alias across the entire Python data science community."},{id:2,question:"If running Python on a headless server without a display GUI (such as an AWS EC2 instance or Docker container), which backend should be selected before importing pyplot?",options:["matplotlib.use('Agg')","matplotlib.use('TkAgg')","matplotlib.use('Qt5Agg')","matplotlib.use('DisplayGUI')"],correctAnswer:0,explanation:"'Agg' (Anti-Grain Geometry) is a non-interactive raster backend that renders PNG images directly into memory without requiring an X11/GUI display server."},{id:3,question:"How can you temporarily apply a style sheet to a single figure without mutating the global plotting defaults?",options:["plt.style.temp('dark_background')","plt.style.isolate('dark_background')","with plt.style.context('dark_background'):","plt.rcParams.scope('dark_background')"],correctAnswer:2,explanation:"Using the Python context manager `with plt.style.context('theme_name'):` scopes the style configuration strictly within that code block and automatically restores previous defaults afterwards."},{id:4,question:"Which rcParams key controls the physical dimensions of newly created Figures in inches?",options:["figure.size_in_pixels","figure.figsize","axes.dimensions","plot.canvas_inches"],correctAnswer:1,explanation:"`figure.figsize` takes a tuple of floats `(width, height)` specified in inches (e.g., `(10, 6)`)."}];function _e(){const[m,I]=o.useState("studio"),[b,D]=o.useState(1),[y,v]=o.useState(!1),[i,j]=o.useState("dark_background"),[h,_]=o.useState(100),[x,T]=o.useState(2.5),[c,C]=o.useState(!0),[u,N]=o.useState({}),[f,n]=o.useState(!1),g={1:{name:"01_install_import_and_backends.py",code:Se,desc:"Installation, standard import aliases, and non-interactive backend selection"},2:{name:"02_configuration_and_rcparams.py",code:Ce,desc:"Global matplotlib.rcParams configuration and runtime resetting"},3:{name:"03_built_in_styles_and_themes.py",code:Ae,desc:"Built-in styles, theme exploration, and scoped context managers"}},w=r=>{navigator.clipboard.writeText(r),v(!0),setTimeout(()=>v(!1),2e3)},a=(r,p)=>{N(k=>({...k,[r]:p}))},t=()=>{let r=0;return $.forEach(p=>{u[p.id]===p.correctAnswer&&r++}),r},l=(()=>{switch(i){case"dark_background":return{bg:"#090d16",cardBg:"#0f172a",gridColor:"#334155",axisColor:"#94a3b8",textColor:"#f8fafc",lineColor:"#38bdf8",line2Color:"#f43f5e"};case"seaborn_grid":return{bg:"#e2e8f0",cardBg:"#f1f5f9",gridColor:"#ffffff",axisColor:"#475569",textColor:"#0f172a",lineColor:"#2563eb",line2Color:"#059669"};case"ggplot":return{bg:"#d6d3d1",cardBg:"#e7e5e4",gridColor:"#ffffff",axisColor:"#57534e",textColor:"#1c1917",lineColor:"#dc2626",line2Color:"#2563eb"};default:return{bg:"#ffffff",cardBg:"#ffffff",gridColor:"#e2e8f0",axisColor:"#000000",textColor:"#000000",lineColor:"#0000ff",line2Color:"#ff0000"}}})();return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-teal-900/40 border border-blue-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 1: Installing & Importing Matplotlib"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Master the Python plotting ecosystem setup, standard ",e.jsx("code",{className:"text-blue-300 font-mono",children:"import matplotlib.pyplot as plt"})," conventions, headless server backend configuration (",e.jsx("code",{className:"text-blue-300 font-mono",children:"Agg"}),"), and global visual tuning with ",e.jsx("code",{className:"text-blue-300 font-mono",children:"plt.rcParams"})," and themes."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5",children:[e.jsx(be,{className:"w-3.5 h-3.5"})," pip / conda"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(ue,{className:"w-3.5 h-3.5"})," rcParams & Styles"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-blue-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"When Sachin and Swadeep first tried running Matplotlib on our Linux cloud server, their scripts crashed with ',e.jsx("code",{className:"text-rose-300",children:"UserWarning: Matplotlib is currently using agg, which is a non-GUI backend"})," or ",e.jsx("code",{className:"text-rose-300",children:"no display name and no $DISPLAY environment variable"}),". Understanding headless backends and centralizing chart aesthetics in ",e.jsx("code",{className:"text-sky-300",children:"plt.rcParams"}),' turns beginner scripts into robust ML pipelines!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive rcParams & Themes",icon:J},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:P},{id:"quiz",label:"MCQ Assessment",icon:L}].map(r=>{const p=r.icon;return e.jsxs("button",{onClick:()=>I(r.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${m===r.id?"border-blue-500 text-blue-400 bg-blue-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(p,{className:"w-4 h-4"}),r.label]},r.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[m==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(q,{className:"text-blue-400 w-5 h-5"}),"Live rcParams Studio"]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5",children:[e.jsx(ge,{className:"w-3.5 h-3.5 text-blue-400"}),"Style Sheet (plt.style.use)"]}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"dark_background",label:"dark_background"},{id:"seaborn_grid",label:"seaborn-whitegrid"},{id:"ggplot",label:"ggplot (R-style)"},{id:"classic",label:"classic (default)"}].map(r=>e.jsx("button",{onClick:()=>j(r.id),className:`px-3 py-2 rounded-lg text-xs font-medium border text-left transition ${i===r.id?"border-blue-500 bg-blue-950/60 text-blue-300 ring-1 ring-blue-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:r.label},r.id))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"lines.linewidth"}),e.jsxs("span",{className:"text-blue-400 font-mono",children:[x," pt"]})]}),e.jsx("input",{type:"range",min:"1",max:"5",step:"0.5",value:x,onChange:r=>T(parseFloat(r.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"figure.dpi (Resolution)"}),e.jsxs("span",{className:"text-blue-400 font-mono",children:[h," DPI"]})]}),e.jsx("input",{type:"range",min:"72",max:"200",step:"10",value:h,onChange:r=>_(parseInt(r.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"})]}),e.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300",children:"axes.grid"}),e.jsx("button",{onClick:()=>C(!c),className:`px-4 py-1.5 rounded-lg text-xs font-bold transition ${c?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:c?"Enabled (True)":"Disabled (False)"})]})]}),e.jsxs("div",{className:"lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:["Rendered Canvas (Theme: ",i," | DPI: ",h,")"]}),e.jsxs("span",{className:"text-[11px] text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800 font-mono",children:["plt.rcParams['figure.dpi'] = ",h]})]}),e.jsx("div",{className:"w-full rounded-xl p-6 transition-colors duration-300 flex items-center justify-center border border-slate-800/80",style:{backgroundColor:l.bg},children:e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[c&&e.jsxs(e.Fragment,{children:[[40,80,120,160,200].map(r=>e.jsx("line",{x1:"45",y1:r,x2:"475",y2:r,stroke:l.gridColor,strokeDasharray:"4,4",strokeWidth:"1"},r)),[45,130,215,300,385,470].map(r=>e.jsx("line",{x1:r,y1:"20",x2:r,y2:"200",stroke:l.gridColor,strokeDasharray:"4,4",strokeWidth:"1"},r))]}),e.jsx("line",{x1:"45",y1:"200",x2:"475",y2:"200",stroke:l.axisColor,strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"20",x2:"45",y2:"200",stroke:l.axisColor,strokeWidth:"1.5"}),e.jsx("path",{d:"M 45 110 Q 150 20 255 110 T 465 110",fill:"none",stroke:l.lineColor,strokeWidth:x}),e.jsx("path",{d:"M 45 30 Q 150 190 255 30 T 465 30",fill:"none",stroke:l.line2Color,strokeWidth:x,strokeDasharray:"4,4"}),e.jsx("rect",{x:"330",y:"25",width:"135",height:"50",fill:l.cardBg,rx:"4",stroke:l.gridColor}),e.jsx("line",{x1:"340",y1:"40",x2:"365",y2:"40",stroke:l.lineColor,strokeWidth:x}),e.jsx("text",{x:"375",y:"44",fill:l.textColor,fontSize:"10",fontWeight:"bold",children:"Activation (Sigmoid)"}),e.jsx("line",{x1:"340",y1:"60",x2:"365",y2:"60",stroke:l.line2Color,strokeWidth:x,strokeDasharray:"3,3"}),e.jsx("text",{x:"375",y:"64",fill:l.textColor,fontSize:"10",fontWeight:"bold",children:"Derivative"}),e.jsx("text",{x:"260",y:"225",fill:l.textColor,fontSize:"11",textAnchor:"middle",children:"Input Feature (z)"}),e.jsx("text",{x:"20",y:"110",fill:l.textColor,fontSize:"11",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Probability"})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(X,{className:"w-3.5 h-3.5 text-blue-400"}),"Equivalent Matplotlib Python Code:"]}),e.jsx("pre",{className:"text-blue-300",children:`import matplotlib.pyplot as plt

plt.style.use('${i}')
plt.rcParams.update({
    'figure.dpi': ${h},
    'lines.linewidth': ${x},
    'axes.grid': ${c?"True":"False"}
})`})]})]})]})}),m==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-blue-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore installation, backend handling, rcParams management, and styles."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(r=>e.jsxs("button",{onClick:()=>D(r),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${b===r?"bg-blue-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",r]},r))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-blue-400",children:g[b].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:g[b].desc})]}),e.jsxs("button",{onClick:()=>w(g[b].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:g[b].code})})]}),m==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(P,{className:"text-blue-400 w-5 h-5"}),"Technical Installation & Configuration Reference"]}),e.jsxs("button",{onClick:()=>w(ae),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ae})]}),m==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-blue-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of package setup, backends, and rcParams customizations."})]}),f&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-blue-950 border border-blue-500/40 text-blue-300 text-sm font-bold",children:["Score: ",t()," / ",$.length," (",Math.round(t()/$.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:$.map((r,p)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[p+1,". ",r.question]}),e.jsx("div",{className:"space-y-2",children:r.options.map((k,A)=>{const K=u[r.id]===A,B=r.correctAnswer===A;let F="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return f?B?F="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":K&&!B&&(F="border-rose-500 bg-rose-950/40 text-rose-200"):K&&(F="border-blue-500 bg-blue-950/50 text-blue-200 ring-1 ring-blue-500"),e.jsx("button",{onClick:()=>!f&&a(r.id,A),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${F}`,children:k},A)})}),f&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-blue-300",children:"Explanation:"})," ",r.explanation]})]},r.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{N({}),n(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>n(!0),disabled:Object.keys(u).length<$.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-blue-600/30",children:"Submit Quiz"})]})]})]})]})}const Ge=Object.freeze(Object.defineProperty({__proto__:null,default:_e},Symbol.toStringTag,{value:"Module"})),Te=`"""\r
=============================================================================\r
TOPIC 2: Figure and Axes Concept\r
Script 01: The Visual Anatomy of a Matplotlib Plot\r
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
# -----------------------------------------------------------------------------\r
# 1. Deconstructing Figure vs Axes vs Axis\r
# -----------------------------------------------------------------------------\r
section("1. Figure vs Axes vs Axis Hierarchy")\r
\r
# Create Figure and Axes\r
fig, ax = plt.subplots(figsize=(8, 4))\r
\r
print(f"Figure Type       : {type(fig)}")\r
print(f"Axes Type         : {type(ax)}")\r
print(f"X-Axis Object     : {type(ax.xaxis)}")\r
print(f"Y-Axis Object     : {type(ax.yaxis)}")\r
print(f"Spines (Borders)  : {list(ax.spines.keys())}")\r
\r
# -----------------------------------------------------------------------------\r
# 2. Manipulating Spines, Ticks, and Grids\r
# -----------------------------------------------------------------------------\r
section("2. Fine-Grained Artist Manipulation")\r
\r
x = np.linspace(-5, 5, 200)\r
y = np.tanh(x)\r
\r
ax.plot(x, y, color="#6366f1", lw=2.5, label=r'$\\tanh(x)$')\r
\r
# Spine Customization (Clean ML look: hide top & right spines)\r
ax.spines['top'].set_visible(False)\r
ax.spines['right'].set_visible(False)\r
ax.spines['left'].set_color('#94a3b8')\r
ax.spines['bottom'].set_color('#94a3b8')\r
\r
# Customizing Ticks & Labels\r
ax.set_title("Hyperbolic Tangent Activation Anatomy", fontsize=13, fontweight='bold', pad=12)\r
ax.set_xlabel("Input Feature (x)", fontsize=10, labelpad=8)\r
ax.set_ylabel("Activation tanh(x)", fontsize=10, labelpad=8)\r
\r
# Major and Minor Ticks\r
ax.minorticks_on()\r
ax.grid(which='major', linestyle='-', linewidth=0.7, alpha=0.6)\r
ax.grid(which='minor', linestyle=':', linewidth=0.4, alpha=0.3)\r
\r
ax.legend(frameon=True, facecolor="#1e293b", edgecolor="#475569")\r
\r
plt.close(fig)\r
print("✓ Anatomy plot constructed: Spines, Ticks, Major/Minor grids customized successfully.")\r
`,Me=`"""\r
=============================================================================\r
TOPIC 2: Figure and Axes Concept\r
Script 02: Multi-Axes Subplot Layouts & Dimension Unpacking\r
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
section("1. Unpacking 1D vs 2D Axes Arrays")\r
\r
# 1D Row of Subplots (1x3)\r
fig1, axs_1d = plt.subplots(1, 3, figsize=(12, 3))\r
print(f"1D axs shape: {axs_1d.shape} | Access via axs[0], axs[1], axs[2]")\r
plt.close(fig1)\r
\r
# 2D Grid of Subplots (2x2)\r
fig2, axs_2d = plt.subplots(2, 2, figsize=(8, 6), sharex=True, sharey=True)\r
print(f"2D axs shape: {axs_2d.shape} | Access via axs[row, col] or axs.flatten()")\r
\r
x = np.linspace(-3, 3, 100)\r
activations = {\r
    "ReLU": np.maximum(0, x),\r
    "LeakyReLU": np.where(x > 0, x, x * 0.1),\r
    "Sigmoid": 1 / (1 + np.exp(-x)),\r
    "ELU": np.where(x > 0, x, np.exp(x) - 1)\r
}\r
\r
# Iterating over flattened axes array\r
for ax, (name, y_vals) in zip(axs_2d.flatten(), activations.items()):\r
    ax.plot(x, y_vals, color="#0ea5e9", lw=2)\r
    ax.set_title(f"Func: {name}")\r
    ax.grid(True, linestyle="--", alpha=0.5)\r
\r
fig2.suptitle("Deep Learning Activation Functions Multi-Axes Grid", fontsize=14, fontweight='bold')\r
plt.tight_layout()\r
plt.close(fig2)\r
\r
print("✓ Successfully populated 2x2 grid using vectorized axes indexing.")\r
`,Pe=`"""\r
=============================================================================\r
TOPIC 2: Figure and Axes Concept\r
Script 03: Coordinate Transforms & Precision Text Annotations\r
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
section("1. Understanding Coordinate Transform Systems")\r
print("""\r
Matplotlib supports 3 primary coordinate spaces for placing text/shapes:\r
  1. ax.transData    : Data points (e.g., x=4.5, y=98.2)\r
  2. ax.transAxes    : Fraction of axes (0.0 to 1.0, where (0,0)=bottom-left, (1,1)=top-right)\r
  3. fig.transFigure : Fraction of entire window canvas (0.0 to 1.0)\r
""")\r
\r
fig, ax = plt.subplots(figsize=(7, 4))\r
x = np.linspace(0, 10, 100)\r
y = np.exp(-0.3 * x) * np.sin(2 * np.pi * 0.5 * x)\r
\r
ax.plot(x, y, color="#8b5cf6", lw=2, label="Damped Harmonic Oscillation")\r
\r
# 1. Annotation using Data coordinates + Arrow\r
peak_x, peak_y = 0.5, np.exp(-0.3 * 0.5) * np.sin(np.pi * 0.5)\r
ax.annotate(\r
    f"First Peak ({peak_x:.1f}, {peak_y:.2f})",\r
    xy=(peak_x, peak_y),\r
    xytext=(peak_x + 1.5, peak_y + 0.3),\r
    arrowprops=dict(facecolor='#f43f5e', shrink=0.05, width=1.5, headwidth=7),\r
    fontsize=10,\r
    fontweight='bold',\r
    color='#f43f5e'\r
)\r
\r
# 2. Watermark / Metric Box using Axes Coordinates (Relative 0.0 to 1.0)\r
ax.text(\r
    0.95, 0.95,\r
    "Coder & AccoTax ML Lab\\nModel Precision: 98.4%",\r
    transform=ax.transAxes,\r
    fontsize=9,\r
    verticalalignment='top',\r
    horizontalalignment='right',\r
    bbox=dict(boxstyle='round,pad=0.5', facecolor='#0f172a', edgecolor='#6366f1', alpha=0.9),\r
    color='#e2e8f0'\r
)\r
\r
ax.set_title("Coordinate Transform Demonstration")\r
ax.grid(True, alpha=0.3)\r
plt.close(fig)\r
\r
print("✓ Annotated chart created using both transData and transAxes coordinate systems.")\r
`,ne="MATPLOTLIB ESSENTIALS: TOPIC 2 NOTE\r\n=============================================================================\r\nTOPIC: Figure, Axes, Axis, Spines & Coordinate Transforms\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. THE CORE HIERARCHY:\r\n   - Figure (Top container): The entire window or page canvas holding one or more Axes. Created with `plt.figure()` or `plt.subplots()`.\r\n   - Axes (The Plot region): The coordinate bounding box where data is actually plotted. Contains methods like `.plot()`, `.scatter()`, `.set_title()`, `.set_xlabel()`.\r\n   - Axis (X and Y Number Lines): Objects (`ax.xaxis`, `ax.yaxis`) managing ticks, tick locators, grid lines, and data scaling (linear/log).\r\n   - Spines (Bounding Borders): The 4 boundary lines of the data area (`ax.spines['top']`, `'bottom'`, `'left'`, `'right'`).\r\n\r\n2. MULTI-AXES SUBPLOT LAYOUTS:\r\n   - `fig, ax = plt.subplots(nrows, ncols)`\r\n   - When nrows=1, ncols=1: returns scalar `ax`\r\n   - When nrows=1, ncols>1 or nrows>1, ncols=1: returns 1D array `axs[0]`, `axs[1]`\r\n   - When nrows>1, ncols>1: returns 2D ndarray `axs[row, col]`\r\n   - Flattening 2D arrays: `for ax in axs.flatten():` or `axs.ravel()` makes looping clean regardless of grid dimensions.\r\n   - `sharex=True, sharey=True`: Synchronizes axis limits and zoom across all subplots.\r\n\r\n3. COORDINATE SYSTEMS & TRANSFORMS:\r\n   - `ax.transData`: Uses raw data values (e.g., x=10.5, y=250.0). Ideal for marking outlier data points.\r\n   - `ax.transAxes`: Relative coordinates within the current Axes (0.0 to 1.0, where (0,0)=bottom-left, (1,1)=top-right). Ideal for metric boxes, legends, and corner text.\r\n   - `fig.transFigure`: Relative coordinates across the whole canvas. Ideal for overall super-titles and watermarks.\r\n\r\n4. ARTIST CUSTOMIZATION TIPS:\r\n   - Hiding spines: `ax.spines['top'].set_visible(False)`\r\n   - Super title for figure: `fig.suptitle(\"Main Title\", fontsize=16)`\r\n   - Automatic layout spacing: `plt.tight_layout()` or `plt.subplots(..., constrained_layout=True)`\r\n",W=[{id:1,question:"What is returned by calling `fig, axs = plt.subplots(2, 3)`?",options:["A Figure object and a single Axes object","A Figure object and a 2D NumPy array of Axes objects of shape (2, 3)","A list of 6 Figure objects","A Figure object and a 1D Python list of 6 tuples"],correctAnswer:1,explanation:"`plt.subplots(nrows, ncols)` returns a Figure container and a 2D NumPy ndarray of Axes instances indexed by `axs[row, col]` when both nrows and ncols > 1."},{id:2,question:"What are 'Spines' in a Matplotlib Axes object?",options:["The legend bounding box borders","The 4 lines connecting the axis tick marks that delimit the data area (top, bottom, left, right)","The line connecting data points in a line plot","The internal background gridlines"],correctAnswer:1,explanation:"Spines are the 4 boundary lines delimiting the data area (`top`, `bottom`, `left`, `right`) which can be hidden or moved to style charts."},{id:3,question:"When placing a text box in the upper right corner of a subplot regardless of the data scale, which coordinate transform should be specified?",options:["transform=ax.transData","transform=ax.transAxes with coordinates near (0.95, 0.95)","transform=ax.pixels","transform=plt.globalTransform"],correctAnswer:1,explanation:"`ax.transAxes` uses normalized unit coordinates from (0,0) at bottom-left to (1,1) at top-right of the Axes, making it independent of data limits."},{id:4,question:"How do you set a single main title for an entire Figure containing multiple subplots?",options:["ax.set_title()","plt.axes_title()","fig.suptitle()","fig.add_header()"],correctAnswer:2,explanation:"`fig.suptitle('Global Title')` adds a centralized super-title across the whole Figure above all individual Axes titles."}];function Le(){const[m,I]=o.useState("studio"),[b,D]=o.useState(1),[y,v]=o.useState(!1),[i,j]=o.useState("axes"),[h,_]=o.useState({}),[x,T]=o.useState(!1),c={1:{name:"01_figure_axes_anatomy.py",code:Te,desc:"Anatomy of Figure, Axes, Axis, Spines, and Ticks"},2:{name:"02_subplots_layout_anatomy.py",code:Me,desc:"Multi-Axes subplots, 1D/2D array indexing, and layout management"},3:{name:"03_axes_coordinates_and_transforms.py",code:Pe,desc:"Coordinate transform systems (transData, transAxes, transFigure)"}},C=n=>{navigator.clipboard.writeText(n),v(!0),setTimeout(()=>v(!1),2e3)},u=(n,g)=>{_(w=>({...w,[n]:g}))},N=()=>{let n=0;return W.forEach(g=>{h[g.id]===g.correctAnswer&&n++}),n},f={figure:{name:"Figure Container (fig)",role:"The overarching top-level window/canvas holding one or more subplots, titles, and global canvas properties.",methods:["fig.suptitle()","fig.savefig()","fig.tight_layout()","fig.colorbar()"],color:"border-purple-500 text-purple-300 bg-purple-950/40"},axes:{name:"Axes Object (ax)",role:"The coordinate bounding box (subplot) where data points, lines, bars, legends, and gridlines reside.",methods:["ax.plot()","ax.set_title()","ax.set_xlabel()","ax.set_ylim()","ax.grid()"],color:"border-sky-500 text-sky-300 bg-sky-950/40"},spines:{name:"Spines (ax.spines)",role:"The four boundary lines enclosing the data area: 'top', 'bottom', 'left', 'right'. Can be hidden or colored.",methods:["ax.spines['top'].set_visible(False)","ax.spines['left'].set_color('gray')"],color:"border-emerald-500 text-emerald-300 bg-emerald-950/40"},axis:{name:"X-Axis / Y-Axis (ax.xaxis, ax.yaxis)",role:"Handles tick marks, tick locators, major/minor tick formatting, and data scale (linear, log).",methods:["ax.xaxis.set_major_locator()","ax.yaxis.set_major_formatter()","ax.minorticks_on()"],color:"border-amber-500 text-amber-300 bg-amber-950/40"},annotation:{name:"Annotations & Text (ax.annotate / ax.text)",role:"Places contextual callouts, arrows, and KPI metric watermarks using Data or Axes coordinates.",methods:["ax.annotate('Outlier', xy=(x,y), xytext=(x2,y2), arrowprops=...)","ax.text(0.95, 0.95, 'KPI', transform=ax.transAxes)"],color:"border-rose-500 text-rose-300 bg-rose-950/40"}};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-sky-900/40 border border-indigo-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 2: Figure & Axes Concept"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Deconstruct the visual anatomy of a Matplotlib chart. Master the distinction between the top-level ",e.jsx("code",{className:"text-indigo-300",children:"Figure"})," container, the plotting ",e.jsx("code",{className:"text-sky-300",children:"Axes"}),", ",e.jsx("code",{className:"text-emerald-300",children:"Spines"}),", ",e.jsx("code",{className:"text-amber-300",children:"Axis ticks"}),", and coordinate spaces."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5",children:[e.jsx(te,{className:"w-3.5 h-3.5"})," Figure Canvas"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30 flex items-center gap-1.5",children:[e.jsx(fe,{className:"w-3.5 h-3.5"})," Axes Subplots"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-indigo-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"Students frequently confuse an ',e.jsx("code",{className:"text-sky-300",children:"Axes"})," with the plural of the x-axis line! In Matplotlib, the ",e.jsx("strong",{children:"Figure"})," is the picture frame, the ",e.jsx("strong",{children:"Axes"})," is the canvas with coordinate systems where you paint graphs, and the ",e.jsx("strong",{children:"Axis"}),' is the number line with ticks. Once Susmita and Debangshu understood this hierarchy, creating multi-subplot neural network metric dashboards became effortless."']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Visual Anatomy Explorer",icon:J},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:P},{id:"quiz",label:"MCQ Assessment",icon:L}].map(n=>{const g=n.icon;return e.jsxs("button",{onClick:()=>I(n.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${m===n.id?"border-indigo-500 text-indigo-400 bg-indigo-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(g,{className:"w-4 h-4"}),n.label]},n.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[m==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(te,{className:"text-indigo-400 w-5 h-5"}),"Visual Anatomy Interactive Diagram"]}),e.jsx("span",{className:"text-xs text-slate-400",children:"Click any element button or hotspot to inspect its role"})]}),e.jsx("div",{className:"relative bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 540 280",className:"w-full max-w-xl h-64",children:[e.jsx("rect",{x:"10",y:"10",width:"520",height:"260",fill:"#0b0f19",stroke:i==="figure"?"#a855f7":"#475569",strokeWidth:i==="figure"?"3":"1.5",strokeDasharray:i==="figure"?"0":"6,6",rx:"10",className:"cursor-pointer transition-all",onClick:()=>j("figure")}),e.jsx("text",{x:"30",y:"30",fill:"#a855f7",fontSize:"11",fontWeight:"bold",children:"Figure Container (fig)"}),e.jsx("text",{x:"270",y:"35",fill:"#f8fafc",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:'fig.suptitle("Machine Learning Training Evaluation Dashboard")'}),e.jsx("rect",{x:"70",y:"60",width:"430",height:"170",fill:"#0f172a",stroke:i==="axes"?"#38bdf8":"#334155",strokeWidth:i==="axes"?"3":"1.5",rx:"4",className:"cursor-pointer transition-all",onClick:()=>j("axes")}),e.jsx("text",{x:"85",y:"80",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"Axes (ax)"}),e.jsx("line",{x1:"70",y1:"230",x2:"500",y2:"230",stroke:i==="spines"?"#10b981":"#64748b",strokeWidth:i==="spines"?"4":"2",className:"cursor-pointer",onClick:()=>j("spines")}),e.jsx("line",{x1:"70",y1:"60",x2:"70",y2:"230",stroke:i==="spines"?"#10b981":"#64748b",strokeWidth:i==="spines"?"4":"2",className:"cursor-pointer",onClick:()=>j("spines")}),e.jsx("line",{x1:"70",y1:"60",x2:"500",y2:"60",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3,3"}),e.jsx("line",{x1:"500",y1:"60",x2:"500",y2:"230",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3,3"}),[100,140,180].map(n=>e.jsx("line",{x1:"70",y1:n,x2:"500",y2:n,stroke:"#1e293b",strokeDasharray:"3,3"},n)),[150,240,330,420].map(n=>e.jsx("line",{x1:n,y1:"60",x2:n,y2:"230",stroke:"#1e293b",strokeDasharray:"3,3"},n)),e.jsx("path",{d:"M 70 210 Q 180 190 280 120 T 500 80",fill:"none",stroke:"#6366f1",strokeWidth:"3"}),[{x:70,label:"0"},{x:150,label:"25"},{x:240,label:"50"},{x:330,label:"75"},{x:420,label:"100"},{x:500,label:"125"}].map((n,g)=>e.jsxs("g",{className:"cursor-pointer",onClick:()=>j("axis"),children:[e.jsx("line",{x1:n.x,y1:"230",x2:n.x,y2:"236",stroke:i==="axis"?"#f59e0b":"#94a3b8",strokeWidth:"2"}),e.jsx("text",{x:n.x,y:"248",fill:i==="axis"?"#f59e0b":"#94a3b8",fontSize:"9",textAnchor:"middle",children:n.label})]},g)),[{y:230,label:"0.0"},{y:180,label:"0.3"},{y:140,label:"0.6"},{y:100,label:"0.9"},{y:60,label:"1.0"}].map((n,g)=>e.jsxs("g",{className:"cursor-pointer",onClick:()=>j("axis"),children:[e.jsx("line",{x1:"64",y1:n.y,x2:"70",y2:n.y,stroke:i==="axis"?"#f59e0b":"#94a3b8",strokeWidth:"2"}),e.jsx("text",{x:"58",y:n.y+3,fill:i==="axis"?"#f59e0b":"#94a3b8",fontSize:"9",textAnchor:"end",children:n.label})]},g)),e.jsxs("g",{className:"cursor-pointer",onClick:()=>j("annotation"),children:[e.jsx("circle",{cx:"280",cy:"120",r:"5",fill:"#f43f5e"}),e.jsx("line",{x1:"280",y1:"120",x2:"330",y2:"90",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("rect",{x:"330",y:"75",width:"100",height:"25",fill:"#1e1b4b",stroke:"#f43f5e",rx:"4"}),e.jsx("text",{x:"380",y:"91",fill:"#fda4af",fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:"ax.annotate()"})]}),e.jsx("text",{x:"285",y:"265",fill:"#cbd5e1",fontSize:"10",textAnchor:"middle",children:"Epochs (ax.set_xlabel)"}),e.jsx("text",{x:"25",y:"145",fill:"#cbd5e1",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 25 145)",children:"Accuracy (ax.set_ylabel)"})]})})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800",children:Object.keys(f).map(n=>e.jsx("button",{onClick:()=>j(n),className:`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all ${i===n?f[n].color+" ring-1":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:n},n))})]}),e.jsxs("div",{className:"lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2",children:[e.jsx(ye,{className:"w-4 h-4 text-indigo-400"}),"Artist Component Inspector"]}),e.jsx("h3",{className:"text-xl font-extrabold text-white",children:f[i].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-2 leading-relaxed",children:f[i].role})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-300 uppercase tracking-wider block mb-2",children:"Key Methods & Properties:"}),e.jsx("div",{className:"space-y-1.5",children:f[i].methods.map((n,g)=>e.jsx("div",{className:"bg-slate-950 p-2 rounded-lg border border-slate-800 font-mono text-xs text-indigo-300",children:n},g))})]}),e.jsxs("div",{className:"bg-indigo-950/40 border border-indigo-500/30 p-3.5 rounded-xl text-xs text-indigo-200",children:[e.jsx("strong",{className:"font-semibold text-white",children:"Pro Tip:"})," When plotting 4 metrics (Loss, Accuracy, Precision, Recall), use ",e.jsx("code",{className:"text-sky-300",children:"fig, axs = plt.subplots(2, 2)"})," and loop with ",e.jsx("code",{className:"text-sky-300",children:"for ax in axs.flat:"}),"."]})]})]})}),m==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-indigo-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore plot anatomy, multi-axes grid unpacking, and coordinate transformations."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(n=>e.jsxs("button",{onClick:()=>D(n),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${b===n?"bg-indigo-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",n]},n))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-indigo-400",children:c[b].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:c[b].desc})]}),e.jsxs("button",{onClick:()=>C(c[b].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:c[b].code})})]}),m==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(P,{className:"text-indigo-400 w-5 h-5"}),"Technical Reference & Hierarchy Notes"]}),e.jsxs("button",{onClick:()=>C(ne),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ne})]}),m==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-indigo-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of Figure, Axes, Spines, and coordinate spaces."})]}),x&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-indigo-950 border border-indigo-500/40 text-indigo-300 text-sm font-bold",children:["Score: ",N()," / ",W.length," (",Math.round(N()/W.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:W.map((n,g)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[g+1,". ",n.question]}),e.jsx("div",{className:"space-y-2",children:n.options.map((w,a)=>{const t=h[n.id]===a,d=n.correctAnswer===a;let l="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return x?d?l="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":t&&!d&&(l="border-rose-500 bg-rose-950/40 text-rose-200"):t&&(l="border-indigo-500 bg-indigo-950/50 text-indigo-200 ring-1 ring-indigo-500"),e.jsx("button",{onClick:()=>!x&&u(n.id,a),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${l}`,children:w},a)})}),x&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-indigo-300",children:"Explanation:"})," ",n.explanation]})]},n.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),T(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>T(!0),disabled:Object.keys(h).length<W.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-indigo-600/30",children:"Submit Quiz"})]})]})]})]})}const Ve=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"})),ze=`"""\r
=============================================================================\r
TOPIC 3: Line Plot with plt.plot()\r
Script 01: Line Styling, Colors, Linewidths & Markers\r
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
section("1. Format Strings (fmt) vs Explicit Keyword Arguments")\r
print("""\r
Format String shortcut: '[marker][line][color]' (e.g. 'ro--', 'b-s', 'g:^')\r
Explicit Keyword Arguments (Preferred for readability):\r
  color='#0284c7', linestyle='--', linewidth=2.5,\r
  marker='o', markersize=8, markerfacecolor='white', markeredgecolor='#0284c7'\r
""")\r
\r
x = np.arange(1, 11)\r
# Polynomial complexity growth simulation in ML algorithms\r
linear = x * 10\r
log_linear = x * np.log2(x + 1) * 6\r
quadratic = (x ** 2)\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
# 1. Solid line with circular markers\r
ax.plot(x, linear, color='#0284c7', linestyle='-', linewidth=2,\r
        marker='o', markersize=6, label=r'Linear $O(N)$')\r
\r
# 2. Dashed line with square markers\r
ax.plot(x, log_linear, color='#10b981', linestyle='--', linewidth=2.5,\r
        marker='s', markersize=6, markerfacecolor='#ecfdf5', label=r'Log-Linear $O(N \\log N)$')\r
\r
# 3. Dotted line with triangle markers\r
ax.plot(x, quadratic, color='#f43f5e', linestyle=':', linewidth=2.5,\r
        marker='^', markersize=7, label=r'Quadratic $O(N^2)$')\r
\r
ax.set_title("Algorithm Time Complexity Scaling", fontsize=12, fontweight='bold')\r
ax.set_xlabel("Input Size (N items in thousands)")\r
ax.set_ylabel("Execution Time (milliseconds)")\r
ax.legend(frameon=True, loc="upper left")\r
ax.grid(True, linestyle="--", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Multi-line styled chart successfully constructed!")\r
`,Oe=`"""\r
=============================================================================\r
TOPIC 3: Line Plot with plt.plot()\r
Script 02: Confidence Bands & Shaded Intervals with fill_between\r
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
section("1. Plotting Mean Curves with Standard Deviation Confidence Bands")\r
\r
# Simulating 5-Fold Cross-Validation Accuracy across Hyperparameter C values\r
c_values = np.logspace(-2, 3, 20)\r
mean_acc = 0.95 - 0.25 * np.exp(-c_values / 10) + 0.05 * np.log10(c_values + 1)\r
mean_acc = np.clip(mean_acc, 0.65, 0.96)\r
std_acc = 0.03 + 0.02 * np.sin(np.linspace(0, 3, 20)) ** 2\r
\r
lower_band = mean_acc - std_acc\r
upper_band = mean_acc + std_acc\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
# Plot Mean Validation Curve\r
ax.plot(c_values, mean_acc, color='#6366f1', lw=2.5, marker='o', label="Mean CV Accuracy")\r
\r
# Fill confidence band\r
ax.fill_between(c_values, lower_band, upper_band, color='#6366f1', alpha=0.25, label=r'$\\pm 1$ Std Dev Band')\r
\r
# Formatting for Hyperparameter tuning\r
ax.set_xscale('log')\r
ax.set_title("Support Vector Classifier: Accuracy vs Regularization Parameter (C)", fontsize=11, fontweight='bold')\r
ax.set_xlabel("Hyperparameter C (Log Scale)")\r
ax.set_ylabel("Cross-Validation Score")\r
ax.set_ylim(0.55, 1.0)\r
ax.legend(loc="lower right")\r
ax.grid(True, which="both", linestyle=":", alpha=0.5)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Shaded confidence interval line chart rendered with fill_between.")\r
`,Ie=`"""\r
=============================================================================\r
TOPIC 3: Line Plot with plt.plot()\r
Script 03: Step Plots, Dual Y-Axes, and Logarithmic Loss Decay\r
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
section("1. Step Plots & Dual Axes with ax.twinx()")\r
\r
epochs = np.arange(1, 21)\r
# Learning rate schedule (Step decay every 5 epochs)\r
lr_schedule = 0.01 * (0.5 ** (epochs // 5))\r
loss = 2.0 * np.exp(-0.25 * epochs) + 0.05 * np.random.rand(20)\r
\r
fig, ax1 = plt.subplots(figsize=(8, 4.5))\r
\r
# Plot Loss on Primary Y-Axis (ax1)\r
color_loss = '#ef4444'\r
ax1.set_xlabel("Training Epoch")\r
ax1.set_ylabel("Training Loss", color=color_loss, fontweight='bold')\r
line1 = ax1.plot(epochs, loss, color=color_loss, lw=2, marker='o', label="Train Loss")\r
ax1.tick_params(axis='y', labelcolor=color_loss)\r
ax1.set_yscale('log') # Log scale for exponential loss decay\r
ax1.grid(True, linestyle="--", alpha=0.3)\r
\r
# Create Secondary Y-Axis sharing the same X-axis\r
ax2 = ax1.twinx()\r
color_lr = '#06b6d4'\r
ax2.set_ylabel("Learning Rate (Step Decay)", color=color_lr, fontweight='bold')\r
# Step plot for discrete schedule changes\r
line2 = ax2.step(epochs, lr_schedule, where='mid', color=color_lr, lw=2.5, linestyle='--', label="Learning Rate")\r
ax2.tick_params(axis='y', labelcolor=color_lr)\r
\r
# Combined Legend from both axes\r
lines = line1 + line2\r
labels = [l.get_label() for l in lines]\r
ax1.legend(lines, labels, loc="upper right")\r
\r
plt.title("Neural Net Loss vs Learning Rate Schedule", fontsize=12, fontweight='bold')\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Successfully generated dual-axis plot with ax.twinx() and ax.step()!")\r
`,le="MATPLOTLIB ESSENTIALS: TOPIC 3 NOTE\r\n=============================================================================\r\nTOPIC: Line Plots (plt.plot / ax.plot) & Advanced Curve Customization\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. CORE SIGNATURE:\r\n   - `ax.plot(x, y, [fmt], **kwargs)`\r\n   - Format String shortcut: `fmt = '[marker][line][color]'` (e.g. `'r--o'`, `'b:'`, `'g-s'`).\r\n   - If only 1 array is passed (`ax.plot(y)`), x defaults to `range(len(y))`.\r\n\r\n2. KEY KEYWORD ARGUMENTS:\r\n   - `color`: Hex strings (`'#0284c7'`), named colors (`'crimson'`), or RGB/RGBA tuples.\r\n   - `linestyle` (`ls`): `'-'` (solid), `'--'` (dashed), `':'` (dotted), `'-.'` (dash-dot).\r\n   - `linewidth` (`lw`): Float width in points (e.g. `2.5`).\r\n   - `alpha`: Float opacity between 0.0 (transparent) and 1.0 (opaque).\r\n   - `marker`: `'o'` (circle), `'s'` (square), `'^'` (triangle up), `'d'` (diamond), `'x'`, `'+'`, `'*'`, `'v'`.\r\n   - `markersize` (`ms`): Marker diameter in points.\r\n   - `markerfacecolor` (`mfc`): Fill color inside marker.\r\n   - `markeredgecolor` (`mec`): Outer rim stroke color.\r\n\r\n3. ADVANCED LINE TECHNIQUES IN MACHINE LEARNING:\r\n   - Confidence intervals: `ax.fill_between(x, y_lower, y_upper, alpha=0.2, color='...')`\r\n   - Step plots (e.g., learning rate schedules): `ax.step(x, y, where='mid')`\r\n   - Logarithmic scales: `ax.set_xscale('log')` or `ax.set_yscale('log')` (essential for loss decay, learning rates).\r\n   - Dual Y-Axes: `ax2 = ax.twinx()` allows plotting loss and learning rate on separate scales over identical epochs.\r\n",H=[{id:1,question:"In the shorthand format string 'g--^' passed to `plt.plot()`, what do 'g', '--', and '^' specify?",options:["Green color, dashed line style, and triangle-up markers","Gradient fill, double line width, and peak detection","Gray color, dash-dot style, and circle markers","Global scope, dotted style, and diamond markers"],correctAnswer:0,explanation:"In Matplotlib format strings, 'g' represents the color green, '--' sets the line style to dashed, and '^' configures triangle-up data markers."},{id:2,question:"Which Matplotlib method is used to shade confidence intervals or variance bands between two curves?",options:["ax.shade_range()","ax.fill_between(x, y1, y2, alpha=...)","ax.draw_confidence()","ax.polygon_band()"],correctAnswer:1,explanation:"`ax.fill_between(x, y1, y2)` fills the polygon area between curves y1 and y2 along the x-coordinates, commonly used for standard deviation bands."},{id:3,question:"How do you instantiate a secondary Y-axis that shares the same X-axis with the primary subplot?",options:["ax2 = ax.duplicate_axis()","ax2 = ax.twinx()","ax2 = plt.secondary_y()","ax2 = ax.split_y()"],correctAnswer:1,explanation:"`ax.twinx()` creates a twin Axes sharing the same x-axis but with an independent y-axis on the right."},{id:4,question:"What happens if you pass only a single 1D array `y` to `plt.plot(y)` without providing `x`?",options:["It raises a ValueError: missing X data","It automatically generates X as sequential integers `0, 1, ..., len(y) - 1`","It plots a vertical line at x = 0","It treats the array as both X and Y coordinates"],correctAnswer:1,explanation:"When only one array is provided, Matplotlib assumes `x = range(len(y))`."}];function De(){const[m,I]=o.useState("studio"),[b,D]=o.useState(1),[y,v]=o.useState(!1),[i,j]=o.useState(2.5),[h,_]=o.useState("solid"),[x,T]=o.useState("circle"),[c,C]=o.useState(6),[u,N]=o.useState("#38bdf8"),[f,n]=o.useState(!0),[g,w]=o.useState("convergence"),[a,t]=o.useState({}),[d,l]=o.useState(!1),r={1:{name:"01_line_plot_styling_and_formats.py",code:ze,desc:"Format strings (fmt), colors, linewidths, and custom markers"},2:{name:"02_multiline_and_shading_fill_between.py",code:Oe,desc:"Multi-line series and shaded confidence intervals using fill_between"},3:{name:"03_time_series_and_loss_curves.py",code:Ie,desc:"Step plots, logarithmic scales, and dual-axis visualization with twinx()"}},p=s=>{navigator.clipboard.writeText(s),v(!0),setTimeout(()=>v(!1),2e3)},k=(s,S)=>{t(E=>({...E,[s]:S}))},A=()=>{let s=0;return H.forEach(S=>{a[S.id]===S.correctAnswer&&s++}),s},B=g==="convergence"?[{x:50,y:190,upper:175,lower:205},{x:110,y:140,upper:125,lower:155},{x:180,y:100,upper:85,lower:115},{x:260,y:75,upper:62,lower:88},{x:340,y:60,upper:48,lower:72},{x:420,y:52,upper:42,lower:62},{x:480,y:48,upper:38,lower:58}]:[{x:50,y:180,upper:165,lower:195},{x:110,y:60,upper:45,lower:75},{x:180,y:170,upper:155,lower:185},{x:260,y:70,upper:55,lower:85},{x:340,y:160,upper:145,lower:175},{x:420,y:80,upper:65,lower:95},{x:480,y:150,upper:135,lower:165}],F=B.map(s=>`${s.x},${s.y}`).join(" "),de=B.map(s=>`${s.x},${s.upper}`).join(" "),ce=[...B].reverse().map(s=>`${s.x},${s.lower}`).join(" "),xe=`${de} ${ce}`,pe=()=>{switch(h){case"dashed":return"6,6";case"dotted":return"2,4";case"dashdot":return"6,3,2,3";default:return"none"}};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-cyan-900/40 via-blue-900/30 to-indigo-900/40 border border-cyan-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 3: Line Plot with plt.plot()"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Master the workhorse of machine learning evaluation. Plot loss convergence, validation accuracy over epochs, model complexity curves, confidence intervals with ",e.jsx("code",{className:"text-cyan-300",children:"fill_between"}),", and twin-axis metric overlays."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5",children:[e.jsx(je,{className:"w-3.5 h-3.5"})," plt.plot()"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(Y,{className:"w-3.5 h-3.5"})," Confidence Bands"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-cyan-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"In our Barrackpore ML batches, Tuhina and Mahima were analyzing cross-validation results across different regularization strengths. A simple line was not enough—they needed to visualize the variance with ',e.jsx("code",{className:"text-cyan-300",children:"ax.fill_between()"}),' to detect overfitting. Line plots are the bread and butter of hyperparameter tuning!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Line Plot Customizer",icon:q},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:P},{id:"quiz",label:"MCQ Assessment",icon:L}].map(s=>{const S=s.icon;return e.jsxs("button",{onClick:()=>I(s.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${m===s.id?"border-cyan-500 text-cyan-400 bg-cyan-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(S,{className:"w-4 h-4"}),s.label]},s.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[m==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(q,{className:"text-cyan-400 w-5 h-5"}),"Line & Marker Customizer"]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Metric Simulation Dataset"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("button",{onClick:()=>w("convergence"),className:`px-3 py-2 rounded-lg text-xs font-semibold border transition ${g==="convergence"?"border-cyan-500 bg-cyan-950/60 text-cyan-300 ring-1 ring-cyan-500":"border-slate-800 bg-slate-950 text-slate-400"}`,children:"Training Loss Decay"}),e.jsx("button",{onClick:()=>w("oscillating"),className:`px-3 py-2 rounded-lg text-xs font-semibold border transition ${g==="oscillating"?"border-cyan-500 bg-cyan-950/60 text-cyan-300 ring-1 ring-cyan-500":"border-slate-800 bg-slate-950 text-slate-400"}`,children:"Stochastic Gradient Flow"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"linestyle (ls)"}),e.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:["solid","dashed","dotted","dashdot"].map(s=>e.jsx("button",{onClick:()=>_(s),className:`px-2 py-1.5 rounded-lg text-xs font-medium border capitalize text-center transition ${h===s?"border-cyan-500 bg-cyan-950 text-cyan-300":"border-slate-800 bg-slate-950 text-slate-400"}`,children:s},s))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"marker shape"}),e.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:[{id:"circle",label:"Circle ('o')"},{id:"square",label:"Square ('s')"},{id:"triangle",label:"Triangle ('^')"},{id:"diamond",label:"Diamond ('d')"}].map(s=>e.jsx("button",{onClick:()=>T(s.id),className:`px-2 py-1.5 rounded-lg text-xs font-medium border text-center transition ${x===s.id?"border-cyan-500 bg-cyan-950 text-cyan-300":"border-slate-800 bg-slate-950 text-slate-400"}`,children:s.label},s.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Line Color"}),e.jsx("div",{className:"flex gap-2",children:["#38bdf8","#10b981","#f43f5e","#a855f7","#f59e0b"].map(s=>e.jsx("button",{onClick:()=>N(s),className:`w-8 h-8 rounded-full transition-transform ${u===s?"scale-125 ring-2 ring-white ring-offset-2 ring-offset-slate-950":"opacity-75 hover:opacity-100"}`,style:{backgroundColor:s}},s))})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"linewidth (lw)"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:[i," pt"]})]}),e.jsx("input",{type:"range",min:"1",max:"6",step:"0.5",value:i,onChange:s=>j(parseFloat(s.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"markersize (ms)"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:[c," pt"]})]}),e.jsx("input",{type:"range",min:"3",max:"12",step:"1",value:c,onChange:s=>C(parseInt(s.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"})]})]}),e.jsxs("div",{className:"flex items-center justify-between pt-3 border-t border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300",children:"ax.fill_between() Confidence Band"}),e.jsx("button",{onClick:()=>n(!f),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition ${f?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400"}`,children:f?"Enabled":"Disabled"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(oe,{className:"w-4 h-4 text-cyan-400"}),"Live Matplotlib Visual Output"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-800",children:["ax.plot(x, y, color='",u,"', ls='",h,"', marker='",x[0],"')"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,90,130,170,210].map(s=>e.jsx("line",{x1:"45",y1:s,x2:"490",y2:s,stroke:"#1e293b",strokeDasharray:"3,3"},s)),[50,110,180,260,340,420,480].map(s=>e.jsx("line",{x1:s,y1:"30",x2:s,y2:"210",stroke:"#1e293b",strokeDasharray:"3,3"},s)),e.jsx("line",{x1:"45",y1:"210",x2:"490",y2:"210",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"30",x2:"45",y2:"210",stroke:"#64748b",strokeWidth:"1.5"}),f&&e.jsx("polygon",{points:xe,fill:u,opacity:"0.2"}),e.jsx("polyline",{fill:"none",stroke:u,strokeWidth:i,strokeDasharray:pe(),points:F}),B.map((s,S)=>{const E=c/2;return x==="square"?e.jsx("rect",{x:s.x-E,y:s.y-E,width:c,height:c,fill:"#ffffff",stroke:u,strokeWidth:"2"},S):x==="triangle"?e.jsx("polygon",{points:`${s.x},${s.y-c} ${s.x-c},${s.y+E} ${s.x+c},${s.y+E}`,fill:"#ffffff",stroke:u,strokeWidth:"2"},S):x==="diamond"?e.jsx("polygon",{points:`${s.x},${s.y-c} ${s.x+c},${s.y} ${s.x},${s.y+c} ${s.x-c},${s.y}`,fill:"#ffffff",stroke:u,strokeWidth:"2"},S):e.jsx("circle",{cx:s.x,cy:s.y,r:c/2,fill:"#ffffff",stroke:u,strokeWidth:"2"},S)}),e.jsx("text",{x:"270",y:"235",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Epochs / Hyperparameter Steps"}),e.jsx("text",{x:"20",y:"120",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 120)",children:"Loss / Metric Score"})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(X,{className:"w-3.5 h-3.5 text-cyan-400"}),"Generated Matplotlib Python Code:"]}),e.jsx("pre",{className:"text-cyan-300",children:`fig, ax = plt.subplots(figsize=(8, 4))
${f?`ax.fill_between(x, y_lower, y_upper, color='${u}', alpha=0.2, label='Confidence Interval')
`:""}ax.plot(x, y, color='${u}', linestyle='${h==="solid"?"-":h==="dashed"?"--":h==="dotted"?":":"-."}', linewidth=${i}, marker='${x[0]}', markersize=${c}, markerfacecolor='white', markeredgecolor='${u}', label='Training Metric')
ax.set_title("Machine Learning Metric Progression")
ax.legend()
plt.show()`})]})]})]})}),m==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-cyan-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore line plot formatting, confidence bands with fill_between, and twinx dual-axis curves."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(s=>e.jsxs("button",{onClick:()=>D(s),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${b===s?"bg-cyan-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",s]},s))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-cyan-400",children:r[b].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:r[b].desc})]}),e.jsxs("button",{onClick:()=>p(r[b].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:r[b].code})})]}),m==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(P,{className:"text-cyan-400 w-5 h-5"}),"Line Plot Styling & Customization Notes"]}),e.jsxs("button",{onClick:()=>p(le),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:le})]}),m==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-cyan-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your mastery of plt.plot, format strings, markers, and confidence intervals."})]}),d&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-sm font-bold",children:["Score: ",A()," / ",H.length," (",Math.round(A()/H.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:H.map((s,S)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[S+1,". ",s.question]}),e.jsx("div",{className:"space-y-2",children:s.options.map((E,U)=>{const Z=a[s.id]===U,ee=s.correctAnswer===U;let Q="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return d?ee?Q="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":Z&&!ee&&(Q="border-rose-500 bg-rose-950/40 text-rose-200"):Z&&(Q="border-cyan-500 bg-cyan-950/50 text-cyan-200 ring-1 ring-cyan-500"),e.jsx("button",{onClick:()=>!d&&k(s.id,U),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${Q}`,children:E},U)})}),d&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-cyan-300",children:"Explanation:"})," ",s.explanation]})]},s.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{t({}),l(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>l(!0),disabled:Object.keys(a).length<H.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-cyan-600 text-white hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-cyan-600/30",children:"Submit Quiz"})]})]})]})]})}const Ue=Object.freeze(Object.defineProperty({__proto__:null,default:De},Symbol.toStringTag,{value:"Module"})),Ee=`"""\r
=============================================================================\r
TOPIC 4: Bar Chart with plt.bar()\r
Script 01: Vertical vs Horizontal Bar Charts & Custom Colors\r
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
section("1. Vertical Bar Chart (plt.bar)")\r
\r
categories = ['Random Forest', 'XGBoost', 'Logistic Reg', 'SVM', 'KNN']\r
f1_scores = [0.92, 0.95, 0.81, 0.88, 0.79]\r
colors = ['#38bdf8', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 4.5))\r
\r
# Vertical Bars (ax1)\r
bars1 = ax1.bar(categories, f1_scores, color=colors, width=0.55, edgecolor='#0f172a', linewidth=1.2)\r
ax1.set_title("ML Model F1-Scores (Vertical Bar)", fontweight='bold')\r
ax1.set_ylabel("F1 Score")\r
ax1.set_ylim(0, 1.1)\r
ax1.tick_params(axis='x', rotation=25)\r
ax1.grid(axis='y', linestyle='--', alpha=0.4)\r
\r
# Modern Matplotlib 3.4+ Direct Labeling\r
ax1.bar_label(bars1, fmt='%.2f', padding=3, fontweight='bold')\r
\r
# Horizontal Bars (ax2) - Great for long category labels\r
bars2 = ax2.barh(categories, f1_scores, color=colors, height=0.55, edgecolor='#0f172a', linewidth=1.2)\r
ax2.set_title("ML Model F1-Scores (Horizontal Bar)", fontweight='bold')\r
ax2.set_xlabel("F1 Score")\r
ax2.set_xlim(0, 1.1)\r
ax2.grid(axis='x', linestyle='--', alpha=0.4)\r
ax2.bar_label(bars2, fmt='%.2f', padding=5, fontweight='bold')\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Vertical and Horizontal bar charts created with ax.bar_label annotations.")\r
`,Be=`"""\r
=============================================================================\r
TOPIC 4: Bar Chart with plt.bar()\r
Script 02: Grouped (Clustered) & Stacked Bar Charts\r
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
section("1. Grouped Bar Chart with Numeric Offsets")\r
\r
models = ['Model A (Base)', 'Model B (+Tuning)', 'Model C (+Ensemble)']\r
train_acc = [0.82, 0.91, 0.97]\r
test_acc  = [0.78, 0.88, 0.93]\r
\r
x = np.arange(len(models)) # [0, 1, 2]\r
width = 0.35              # Width of each bar\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# Grouped Layout: Shift x positions by +/- width/2\r
rects1 = ax1.bar(x - width/2, train_acc, width, label='Train Accuracy', color='#0284c7')\r
rects2 = ax1.bar(x + width/2, test_acc,  width, label='Test Accuracy',  color='#10b981')\r
\r
ax1.set_title("Grouped Bars: Train vs Test Generalization", fontweight='bold')\r
ax1.set_xticks(x)\r
ax1.set_xticklabels(models)\r
ax1.set_ylim(0, 1.15)\r
ax1.legend()\r
ax1.grid(axis='y', linestyle=':', alpha=0.5)\r
ax1.bar_label(rects1, fmt='%.2f', padding=2)\r
ax1.bar_label(rects2, fmt='%.2f', padding=2)\r
\r
# Stacked Layout: Using the 'bottom' argument\r
# Confusion Matrix breakdown simulation: True Positives + False Positives\r
tp = np.array([45, 60, 52])\r
fp = np.array([12, 8, 4])\r
\r
ax2.bar(models, tp, width=0.5, label='True Positives', color='#6366f1')\r
ax2.bar(models, fp, width=0.5, bottom=tp, label='False Positives', color='#f43f5e')\r
\r
ax2.set_title("Stacked Bars: Positive Predictions Breakdown", fontweight='bold')\r
ax2.set_ylabel("Instance Count")\r
ax2.legend()\r
ax2.grid(axis='y', linestyle=':', alpha=0.5)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Grouped and Stacked Bar charts created successfully!")\r
`,Fe=`"""\r
=============================================================================\r
TOPIC 4: Bar Chart with plt.bar()\r
Script 03: Feature Importance Bar Chart with Error Bars (yerr/xerr)\r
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
section("1. Feature Importance with Standard Deviation Error Bars")\r
\r
features = ['Age', 'Annual_Income', 'Credit_Score', 'Loan_Amount', 'Debt_Ratio']\r
importances = np.array([0.12, 0.28, 0.34, 0.16, 0.10])\r
std_devs    = np.array([0.02, 0.04, 0.05, 0.03, 0.015])\r
\r
# Sort descending for readable visual hierarchy\r
indices = np.argsort(importances)\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
bars = ax.barh(\r
    np.array(features)[indices],\r
    importances[indices],\r
    xerr=std_devs[indices],\r
    color='#0ea5e9',\r
    capsize=5,\r
    edgecolor='#0369a1',\r
    alpha=0.9\r
)\r
\r
ax.set_title("Random Forest: Gini Feature Importance (with 5-fold Std Dev)", fontweight='bold')\r
ax.set_xlabel("Mean Impurity Decrease")\r
ax.grid(axis='x', linestyle='--', alpha=0.4)\r
ax.bar_label(bars, fmt='%.2f', padding=8, fontweight='bold', color='#f8fafc')\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Feature Importance ranking chart with error bars exported successfully.")\r
`,ie="MATPLOTLIB ESSENTIALS: TOPIC 4 NOTE\r\n=============================================================================\r\nTOPIC: Bar Charts (plt.bar, plt.barh, Grouped, Stacked, Error Bars)\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. BAR CHART VARIANTS:\r\n   - Vertical Bars: `ax.bar(x, height, width=0.8, bottom=None, align='center', **kwargs)`\r\n   - Horizontal Bars: `ax.barh(y, width, height=0.8, left=None, align='center', **kwargs)`\r\n   - When to use Horizontal: When category labels are lengthy (e.g. feature names, long class names) to avoid overlapping text.\r\n\r\n2. GROUPED (CLUSTERED) BARS:\r\n   - Calculate numeric baseline positions: `x = np.arange(len(categories))`\r\n   - Offset series by half bar width:\r\n     `ax.bar(x - width/2, series1, width=width, label='Series 1')`\r\n     `ax.bar(x + width/2, series2, width=width, label='Series 2')`\r\n   - Set tick positions and labels explicitly:\r\n     `ax.set_xticks(x)`\r\n     `ax.set_xticklabels(categories)`\r\n\r\n3. STACKED BARS:\r\n   - Use the `bottom` argument in vertical bars:\r\n     `ax.bar(categories, part1, label='Part 1')`\r\n     `ax.bar(categories, part2, bottom=part1, label='Part 2')`\r\n   - Use the `left` argument in horizontal bars:\r\n     `ax.barh(categories, part2, left=part1)`\r\n\r\n4. ERROR BARS & ANNOTATIONS:\r\n   - Error bars: `yerr=std_values` (vertical) or `xerr=std_values` (horizontal) with `capsize=4`.\r\n   - Direct Bar Labeling (Matplotlib 3.4+):\r\n     `bars = ax.bar(...)`\r\n     `ax.bar_label(bars, fmt='%.2f', padding=3)`\r\n",G=[{id:1,question:"Which parameter in `ax.bar()` enables creating stacked bar charts by placing a series on top of another?",options:["stack_on","bottom","offset_y","layer"],correctAnswer:1,explanation:"The `bottom` keyword argument in `ax.bar(x, height, bottom=previous_series)` specifies the baseline y-coordinate where the new bar begins."},{id:2,question:"When plotting horizontal bar charts with `ax.barh()`, which parameter specifies the error bar uncertainties?",options:["yerr","xerr","h_error","uncertainty"],correctAnswer:1,explanation:"In `ax.barh()`, values extend horizontally along the X-axis, so errors are horizontal along the X-axis and specified via `xerr`."},{id:3,question:"What is the recommended modern method in Matplotlib (3.4+) to automatically place value labels on top of bar charts?",options:["ax.annotate_bars()","ax.bar_label(bars_container, fmt='%.2f')","plt.show_bar_values()","ax.text_on_bars()"],correctAnswer:1,explanation:"`ax.bar_label(container, fmt='%.2f', padding=3)` is the built-in helper introduced in Matplotlib 3.4+ that automatically computes center/top coordinates for each bar."},{id:4,question:"Why are horizontal bar charts (`plt.barh()`) often preferred for Tree Model Feature Importance rankings?",options:["They consume 50% less RAM than vertical charts","They allow long feature names (e.g., 'Annual_Household_Income') to be read horizontally without awkward 90-degree rotations","They automatically normalize feature weights between 0 and 1","They only work with Scikit-learn outputs"],correctAnswer:1,explanation:"Horizontal bar charts provide ample vertical space for readable feature names along the Y-axis without requiring rotated labels."}];function Re(){const[m,I]=o.useState("studio"),[b,D]=o.useState(1),[y,v]=o.useState(!1),[i,j]=o.useState("vertical"),[h,_]=o.useState(!0),[x,T]=o.useState(!1),[c,C]=o.useState({}),[u,N]=o.useState(!1),f={1:{name:"01_vertical_horizontal_bars.py",code:Ee,desc:"Vertical & horizontal bar charts with modern ax.bar_label annotations"},2:{name:"02_grouped_and_stacked_bars.py",code:Be,desc:"Grouped bars with numeric offsets and stacked bars using bottom parameter"},3:{name:"03_bar_containers_and_annotations.py",code:Fe,desc:"Feature importance ranking charts with error bars (xerr / yerr)"}},n=t=>{navigator.clipboard.writeText(t),v(!0),setTimeout(()=>v(!1),2e3)},g=(t,d)=>{C(l=>({...l,[t]:d}))},w=()=>{let t=0;return G.forEach(d=>{c[d.id]===d.correctAnswer&&t++}),t},a=[{name:"XGBoost",train:.96,test:.92,std:.03,color:"#10b981"},{name:"Random Forest",train:.94,test:.89,std:.04,color:"#38bdf8"},{name:"Logistic Reg",train:.82,test:.8,std:.02,color:"#f59e0b"},{name:"SVM (RBF)",train:.91,test:.86,std:.035,color:"#8b5cf6"},{name:"KNN (k=5)",train:.85,test:.78,std:.05,color:"#ec4899"}];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-sky-900/40 border border-emerald-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(V,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 4: Bar Chart with plt.bar()"}),e.jsx("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:"Master categorical comparisons in machine learning. Plot model benchmark metrics (Accuracy, F1-Score), compare Train vs Test generalization with grouped bars, evaluate confusion breakdowns with stacked bars, and rank feature importances with horizontal error bars."})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5",children:[e.jsx(se,{className:"w-3.5 h-3.5"})," plt.bar & barh"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1.5",children:[e.jsx(Y,{className:"w-3.5 h-3.5"})," Grouped & Stacked"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-emerald-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"When Swadeep and Sachin were building a credit risk classifier, they had 15 feature importances with long names like ',e.jsx("code",{className:"text-slate-200",children:"Revolving_Utilization_Of_Unsecured_Lines"}),". Vertical bars turned the labels into an unreadable slanted mess! Switching to ",e.jsx("code",{className:"text-emerald-300",children:"plt.barh()"})," sorted by importance and annotated with ",e.jsx("code",{className:"text-emerald-300",children:"ax.bar_label()"}),' turned their report into an executive-ready dashboard."']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Bar Studio",icon:se},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:M},{id:"notes",label:"Revision Notes",icon:P},{id:"quiz",label:"MCQ Assessment",icon:L}].map(t=>{const d=t.icon;return e.jsxs("button",{onClick:()=>I(t.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${m===t.id?"border-emerald-500 text-emerald-400 bg-emerald-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(d,{className:"w-4 h-4"}),t.label]},t.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[m==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(q,{className:"text-emerald-400 w-5 h-5"}),"Bar Layout Configuration"]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Chart Variant / Geometry"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"vertical",label:"Vertical (plt.bar)"},{id:"horizontal",label:"Horizontal (plt.barh)"},{id:"grouped",label:"Grouped (Clustered)"},{id:"stacked",label:"Stacked (bottom=...)"}].map(t=>e.jsx("button",{onClick:()=>j(t.id),className:`px-3 py-2.5 rounded-lg text-xs font-semibold border text-left transition ${i===t.id?"border-emerald-500 bg-emerald-950/60 text-emerald-300 ring-1 ring-emerald-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:t.label},t.id))})]}),e.jsxs("div",{className:"space-y-3 pt-2",children:[e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300",children:"ax.bar_label() Annotations"}),e.jsx("button",{onClick:()=>_(!h),className:`px-3 py-1 rounded text-xs font-bold transition ${h?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:h?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300",children:"Error Bars (xerr / yerr std)"}),e.jsx("button",{onClick:()=>T(!x),className:`px-3 py-1 rounded text-xs font-bold transition ${x?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(oe,{className:"w-4 h-4 text-emerald-400"}),"Live Model Benchmark Visualization"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-emerald-300 border border-slate-800 capitalize",children:["Mode: ",i]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:[i==="vertical"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"45",y1:t,x2:"480",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"45",y1:"200",x2:"480",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"20",x2:"45",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),a.map((t,d)=>{const l=70+d*85,r=t.test*170,p=200-r;return e.jsxs("g",{children:[e.jsx("rect",{x:l-22,y:p,width:"44",height:r,fill:t.color,rx:"4",opacity:"0.9"}),x&&e.jsxs("g",{children:[e.jsx("line",{x1:l,y1:p-t.std*100,x2:l,y2:p+t.std*100,stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:l-6,y1:p-t.std*100,x2:l+6,y2:p-t.std*100,stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:l-6,y1:p+t.std*100,x2:l+6,y2:p+t.std*100,stroke:"#ffffff",strokeWidth:"1.5"})]}),h&&e.jsx("text",{x:l,y:p-(x?t.std*100+4:5),fill:"#f8fafc",fontSize:"10",textAnchor:"middle",fontWeight:"bold",children:t.test.toFixed(2)}),e.jsx("text",{x:l,y:"215",fill:"#cbd5e1",fontSize:"9",textAnchor:"middle",children:t.name})]},d)}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Test Accuracy"})]}),i==="horizontal"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[[100,200,300,400,480].map(t=>e.jsx("line",{x1:t,y1:"20",x2:t,y2:"210",stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"100",y1:"210",x2:"480",y2:"210",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"100",y1:"20",x2:"100",y2:"210",stroke:"#64748b",strokeWidth:"1.5"}),a.map((t,d)=>{const l=35+d*36,r=t.test*360;return e.jsxs("g",{children:[e.jsx("text",{x:"92",y:l+14,fill:"#cbd5e1",fontSize:"10",textAnchor:"end",children:t.name}),e.jsx("rect",{x:"100",y:l,width:r,height:"22",fill:t.color,rx:"3",opacity:"0.9"}),x&&e.jsxs("g",{children:[e.jsx("line",{x1:100+r-t.std*200,y1:l+11,x2:100+r+t.std*200,y2:l+11,stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:100+r-t.std*200,y1:l+6,x2:100+r-t.std*200,y2:l+16,stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:100+r+t.std*200,y1:l+6,x2:100+r+t.std*200,y2:l+16,stroke:"#ffffff",strokeWidth:"1.5"})]}),h&&e.jsx("text",{x:100+r+(x?t.std*200+8:8),y:l+15,fill:"#f8fafc",fontSize:"10",fontWeight:"bold",children:t.test.toFixed(2)})]},d)}),e.jsx("text",{x:"290",y:"232",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"F1-Score / Accuracy"})]}),i==="grouped"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"45",y1:t,x2:"480",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"45",y1:"200",x2:"480",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"20",x2:"45",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),a.slice(0,4).map((t,d)=>{const l=85+d*105,r=t.train*170,p=t.test*170;return e.jsxs("g",{children:[e.jsx("rect",{x:l-22,y:200-r,width:"20",height:r,fill:"#0284c7",rx:"3"}),e.jsx("rect",{x:l+2,y:200-p,width:"20",height:p,fill:"#10b981",rx:"3"}),e.jsx("text",{x:l,y:"215",fill:"#cbd5e1",fontSize:"9",textAnchor:"middle",children:t.name})]},d)}),e.jsx("rect",{x:"330",y:"25",width:"140",height:"45",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("rect",{x:"340",y:"35",width:"12",height:"12",fill:"#0284c7",rx:"2"}),e.jsx("text",{x:"360",y:"45",fill:"#cbd5e1",fontSize:"10",children:"Train Acc"}),e.jsx("rect",{x:"340",y:"53",width:"12",height:"12",fill:"#10b981",rx:"2"}),e.jsx("text",{x:"360",y:"63",fill:"#cbd5e1",fontSize:"10",children:"Test Acc"})]}),i==="stacked"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"45",y1:t,x2:"480",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"45",y1:"200",x2:"480",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"20",x2:"45",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),a.slice(0,4).map((t,d)=>{const l=85+d*105,r=110,p=35;return e.jsxs("g",{children:[e.jsx("rect",{x:l-18,y:200-r,width:"36",height:r,fill:"#6366f1",rx:"2"}),e.jsx("rect",{x:l-18,y:200-r-p,width:"36",height:p,fill:"#f43f5e",rx:"2"}),e.jsx("text",{x:l,y:"215",fill:"#cbd5e1",fontSize:"9",textAnchor:"middle",children:t.name})]},d)}),e.jsx("rect",{x:"330",y:"25",width:"140",height:"45",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("rect",{x:"340",y:"35",width:"12",height:"12",fill:"#6366f1",rx:"2"}),e.jsx("text",{x:"360",y:"45",fill:"#cbd5e1",fontSize:"10",children:"True Positives"}),e.jsx("rect",{x:"340",y:"53",width:"12",height:"12",fill:"#f43f5e",rx:"2"}),e.jsx("text",{x:"360",y:"63",fill:"#cbd5e1",fontSize:"10",children:"False Positives"})]})]})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(X,{className:"w-3.5 h-3.5 text-emerald-400"}),"Python Snippet:"]}),e.jsx("pre",{className:"text-emerald-300",children:i==="vertical"?`bars = ax.bar(models, test_scores, color=colors, width=0.55)
${h?`ax.bar_label(bars, fmt='%.2f', padding=3)
`:""}ax.set_ylabel("Accuracy")`:i==="horizontal"?`bars = ax.barh(models, test_scores, color=colors, height=0.55)
${h?`ax.bar_label(bars, fmt='%.2f', padding=5)
`:""}ax.set_xlabel("Accuracy")`:i==="grouped"?`x = np.arange(len(models))
ax.bar(x - 0.17, train_acc, 0.35, label='Train')
ax.bar(x + 0.17, test_acc, 0.35, label='Test')
ax.set_xticks(x); ax.set_xticklabels(models)`:`ax.bar(models, true_positives, width=0.5, label='TP', color='#6366f1')
ax.bar(models, false_positives, width=0.5, bottom=true_positives, label='FP', color='#f43f5e')`})]})]})]})}),m==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(M,{className:"text-emerald-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore vertical, horizontal, grouped, stacked, and error bar charts."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(t=>e.jsxs("button",{onClick:()=>D(t),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${b===t?"bg-emerald-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",t]},t))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-emerald-400",children:f[b].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:f[b].desc})]}),e.jsxs("button",{onClick:()=>n(f[b].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:f[b].code})})]}),m==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(P,{className:"text-emerald-400 w-5 h-5"}),"Bar Chart Technical Reference Notes"]}),e.jsxs("button",{onClick:()=>n(ie),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[y?e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ie})]}),m==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(L,{className:"text-emerald-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of bar charts, barh, grouped offsets, and stacked bars."})]}),u&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-sm font-bold",children:["Score: ",w()," / ",G.length," (",Math.round(w()/G.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:G.map((t,d)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[d+1,". ",t.question]}),e.jsx("div",{className:"space-y-2",children:t.options.map((l,r)=>{const p=c[t.id]===r,k=t.correctAnswer===r;let A="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return u?k?A="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":p&&!k&&(A="border-rose-500 bg-rose-950/40 text-rose-200"):p&&(A="border-emerald-500 bg-emerald-950/50 text-emerald-200 ring-1 ring-emerald-500"),e.jsx("button",{onClick:()=>!u&&g(t.id,r),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${A}`,children:l},r)})}),u&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-emerald-300",children:"Explanation:"})," ",t.explanation]})]},t.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{C({}),N(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>N(!0),disabled:Object.keys(c).length<G.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-emerald-600/30",children:"Submit Quiz"})]})]})]})]})}const Qe=Object.freeze(Object.defineProperty({__proto__:null,default:Re},Symbol.toStringTag,{value:"Module"}));export{He as T,Ge as a,Ve as b,Ue as c,Qe as d};
