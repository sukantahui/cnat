import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{g as R,cm as G,ba as te,x as k,s as S,u as N,y as O,b as B,ad as W,p as _,C,aC as Q,cb as se,ac as q,z as re,cn as X,cl as ae,co as U,c1 as ne}from"./vendor-icons-DglONwLN.js";const ie=`"""\r
=============================================================================\r
TOPIC 10: Saving Figures with plt.savefig()\r
Script 01: Export Formats (Raster vs Vector), DPI & Bounding Boxes\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
import os\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Exporting High-Resolution Publication Figures")\r
\r
fig, ax = plt.subplots(figsize=(6, 3.5))\r
x = np.linspace(0, 10, 100)\r
ax.plot(x, np.sin(x), color='#0284c7', lw=2, label=r'$\\sin(x)$')\r
ax.plot(x, np.cos(x), color='#f43f5e', lw=2, linestyle='--', label=r'$\\cos(x)$')\r
\r
ax.set_title("Publication-Grade Waveform Export", fontweight='bold')\r
ax.set_xlabel("Time (seconds)")\r
ax.set_ylabel("Signal Amplitude")\r
ax.legend(loc="upper right")\r
ax.grid(True, linestyle=":", alpha=0.4)\r
\r
# 1. Raster PNG (Lossless compressed bitmap, ideal for web/apps)\r
# bbox_inches='tight' ensures outside legends and titles are never clipped!\r
fig.savefig("signal_plot_300dpi.png", dpi=300, bbox_inches='tight', transparent=False)\r
print("✓ Saved 300 DPI raster image: signal_plot_300dpi.png")\r
\r
# 2. Vector SVG (Infinite scalability, ideal for web UI & Illustrator)\r
fig.savefig("signal_plot.svg", format='svg', bbox_inches='tight')\r
print("✓ Saved scalable vector graphic: signal_plot.svg")\r
\r
# 3. Vector PDF (Embedded fonts, ideal for LaTeX papers & conference submissions)\r
fig.savefig("signal_plot.pdf", format='pdf', bbox_inches='tight')\r
print("✓ Saved vector document: signal_plot.pdf")\r
\r
# Clean up sample files from disk\r
for f in ["signal_plot_300dpi.png", "signal_plot.svg", "signal_plot.pdf"]:\r
    if os.path.exists(f):\r
        os.remove(f)\r
\r
plt.close(fig)\r
`,le=`"""\r
=============================================================================\r
TOPIC 10: Saving Figures with plt.savefig()\r
Script 02: In-Memory BytesIO Streams for Web APIs & Base64 Embedding\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import io\r
import base64\r
import matplotlib.pyplot as plt\r
import numpy as np\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Exporting Charts directly to RAM Buffer (FastAPI/Flask API Pattern)")\r
\r
fig, ax = plt.subplots(figsize=(5, 3))\r
categories = ['Precision', 'Recall', 'F1-Score', 'ROC-AUC']\r
scores = [0.92, 0.88, 0.90, 0.95]\r
bars = ax.bar(categories, scores, color=['#38bdf8', '#818cf8', '#c084fc', '#f472b6'], width=0.5)\r
ax.set_ylim(0, 1.1)\r
ax.set_title("API Dynamic Metric Response", fontweight='bold')\r
ax.bar_label(bars, fmt='%.2f', padding=3)\r
\r
# Create an in-memory byte buffer\r
buffer = io.BytesIO()\r
\r
# Save to buffer stream without writing to physical disk storage\r
fig.savefig(buffer, format='png', dpi=120, bbox_inches='tight')\r
buffer.seek(0) # Rewind stream pointer to beginning\r
\r
# Encode to Base64 string for direct HTML / JSON API payloads\r
img_base64 = base64.b64encode(buffer.read()).decode('utf-8')\r
data_uri = f"data:image/png;base64,{img_base64[:40]}..." # Truncated display\r
\r
print("✓ Successfully rendered Figure directly into RAM BytesIO stream!")\r
print(f"Total In-Memory Buffer Size: {buffer.getbuffer().nbytes:,} bytes")\r
print(f"Base64 URI Preview         : {data_uri}")\r
\r
buffer.close()\r
plt.close(fig)\r
`,oe=`"""\r
=============================================================================\r
TOPIC 10: Saving Figures with plt.savefig()\r
Script 03: Automated Multi-Page PDF Diagnostics Report\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import os\r
import numpy as np\r
import matplotlib.pyplot as plt\r
from matplotlib.backends.backend_pdf import PdfPages\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Multi-Page PDF Export using PdfPages Context Manager")\r
\r
pdf_filename = "ML_Diagnostics_Report.pdf"\r
\r
with PdfPages(pdf_filename) as pdf:\r
    # Page 1: Loss Convergence\r
    fig1, ax1 = plt.subplots(figsize=(7, 4))\r
    epochs = np.arange(1, 21)\r
    ax1.plot(epochs, 1.0 / epochs**0.5, 'r--o', label='Training Loss')\r
    ax1.set_title("Page 1: Training Convergence Curve", fontweight='bold')\r
    ax1.set_xlabel("Epoch")\r
    ax1.set_ylabel("Loss")\r
    ax1.legend()\r
    ax1.grid(True, alpha=0.3)\r
    pdf.savefig(fig1, bbox_inches='tight') # Attach page 1\r
    plt.close(fig1)\r
\r
    # Page 2: Confusion Matrix\r
    fig2, ax2 = plt.subplots(figsize=(5, 4))\r
    cm = np.array([[850, 45], [30, 920]])\r
    im = ax2.imshow(cm, cmap='Blues')\r
    ax2.set_title("Page 2: Confusion Matrix", fontweight='bold')\r
    fig2.colorbar(im, ax=ax2)\r
    pdf.savefig(fig2, bbox_inches='tight') # Attach page 2\r
    plt.close(fig2)\r
\r
    # Page 3: Metadata Summary\r
    d = pdf.infodict()\r
    d['Title'] = 'Coder & AccoTax ML Production Audit'\r
    d['Author'] = 'Sukanta Hui'\r
    d['Subject'] = 'Automated Model Verification Report'\r
\r
print(f"✓ Multi-page PDF report compiled: {pdf_filename} (2 Pages generated)")\r
\r
if os.path.exists(pdf_filename):\r
    os.remove(pdf_filename)\r
`,Z="MATPLOTLIB ESSENTIALS: TOPIC 10 NOTE\r\n=============================================================================\r\nTOPIC: Saving Figures (plt.savefig, Raster vs Vector, DPI, In-Memory Streams)\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. CORE FUNCTION SIGNATURE:\r\n   - `plt.savefig(fname, dpi=None, facecolor='w', edgecolor='w', orientation='portrait', papertype=None, format=None, transparent=False, bbox_inches=None, pad_inches=0.1, **kwargs)`\r\n\r\n2. CRITICAL PARAMETERS:\r\n   - `dpi` (Dots Per Inch):\r\n     * Screen / Web preview: `dpi=100` to `150`\r\n     * High-res print / Publication papers: `dpi=300` to `600`\r\n   - `bbox_inches='tight'`: Automatically computes the bounding box around all Artists (including external titles and legends) and crops excess whitespace. MANDATORY for clean exports.\r\n   - `transparent=True`: Renders the figure and axes backgrounds transparent (useful for dark mode web pages & keynotes).\r\n   - `format`: Force specific format extension (`'png'`, `'pdf'`, `'svg'`, `'jpg'`, `'eps'`).\r\n\r\n3. RASTER VS VECTOR FORMATS:\r\n   - Raster (Pixel-based: PNG, JPG): Fixed pixel grid; zooming in causes pixelation. Ideal for complex scatter plots with 1,000,000 dots where vectors would become huge files.\r\n   - Vector (Math/Path-based: SVG, PDF, EPS): Scalable to infinite resolutions without quality loss; text remains selectable. Ideal for line plots, bar charts, and LaTeX papers.\r\n\r\n4. SERVERLESS & IN-MEMORY EXPORTS:\r\n   - Avoid slow disk I/O on web backends (FastAPI, Flask, Django):\r\n     ```python\r\n     buf = io.BytesIO()\r\n     fig.savefig(buf, format='png', bbox_inches='tight')\r\n     buf.seek(0)\r\n     # Send directly in HTTP response\r\n     ```\r\n\r\n5. MULTI-PAGE PDF CREATION:\r\n   - `from matplotlib.backends.backend_pdf import PdfPages`\r\n   - `with PdfPages('report.pdf') as pdf: pdf.savefig(fig1); pdf.savefig(fig2)`\r\n",D=[{id:1,question:"Why is `bbox_inches='tight'` considered essential when calling `plt.savefig()`?",options:["It compresses the image by 90% using GZIP","It recalculates the bounding box to ensure external elements like outside legends, super-titles, and tick labels are not clipped off at the canvas borders","It converts the plot to 4K UHD automatically","It makes the image background transparent"],correctAnswer:1,explanation:"By default, `savefig` uses the nominal figure dimensions, which often crops out legends placed with `bbox_to_anchor` or large titles. `bbox_inches='tight'` dynamically expands/crops the canvas to fit all artists."},{id:2,question:"When embedding Matplotlib plots into a REST API response (FastAPI/Flask) without creating temporary files on the hard drive, which standard library module is used?",options:["io.BytesIO()","os.ram_disk()","sys.tempfile()","math.memory_buffer()"],correctAnswer:0,explanation:"`io.BytesIO()` creates an in-memory binary stream in RAM where `plt.savefig(buffer, format='png')` writes bytes directly for zero-disk I/O."},{id:3,question:"Which file format preserves infinite mathematical scalability and selectable font text for Academic LaTeX publications?",options:["PNG","JPEG","PDF or SVG (Vector formats)","BMP"],correctAnswer:2,explanation:"Vector formats (PDF, SVG, EPS) store lines, text, and geometric curves as mathematical paths that scale infinitely without pixelation."},{id:4,question:"Which class in Matplotlib allows combining multiple separate Figure plots into a single multi-page PDF document?",options:["matplotlib.backends.backend_pdf.PdfPages","plt.multi_save()","matplotlib.document.PDFWriter","plt.export_book()"],correctAnswer:0,explanation:"`PdfPages` acts as a context manager (`with PdfPages('doc.pdf') as pdf:`) allowing sequential calls to `pdf.savefig(fig)` to append pages."}];function de(){const[d,T]=l.useState("studio"),[c,A]=l.useState(1),[p,g]=l.useState(!1),[n,M]=l.useState("png"),[m,v]=l.useState(300),[o,w]=l.useState(!0),[x,j]=l.useState(!1),[f,y]=l.useState({}),[t,s]=l.useState(!1),r={1:{name:"01_savefig_parameters_and_formats.py",code:ie,desc:"Raster (PNG) vs Vector (SVG/PDF) exports, DPI resolutions, and tight bounding boxes"},2:{name:"02_in_memory_buffers_and_web_export.py",code:le,desc:"In-memory io.BytesIO() streams for REST APIs (FastAPI/Flask) and Base64 payloads"},3:{name:"03_batch_report_export_pipelines.py",code:oe,desc:"Multi-page PDF compilation using matplotlib.backends.backend_pdf.PdfPages"}},i=a=>{navigator.clipboard.writeText(a),g(!0),setTimeout(()=>g(!1),2e3)},h=(a,u)=>{y(P=>({...P,[a]:u}))},b=()=>{let a=0;return D.forEach(u=>{f[u.id]===u.correctAnswer&&a++}),a};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-blue-900/40 border border-purple-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-purple-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(R,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 10: Saving Figures with plt.savefig()"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Export and publish production ML visuals. Master raster (PNG/JPG) vs vector (SVG/PDF) choices, resolution tuning with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"dpi=300"}),", margin clipping prevention with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"bbox_inches='tight'"}),", zero-disk in-memory RAM streams with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"io.BytesIO()"}),", and multi-page ",e.jsx("code",{className:"text-purple-300 font-mono",children:"PdfPages"})," report pipelines."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5",children:[e.jsx(G,{className:"w-3.5 h-3.5"})," plt.savefig()"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(te,{className:"w-3.5 h-3.5"})," In-Memory BytesIO"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-purple-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"Mahima and Abhronila spent hours building a Flask dashboard that generated customer loss charts, but each request wrote temporary PNG files to the hard drive, causing server disk bottlenecks! Transitioning to ',e.jsx("code",{className:"text-purple-300 font-mono",children:"io.BytesIO()"})," with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"bbox_inches='tight'"}),' delivered high-res images in RAM with zero disk I/O lag!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Export Pipeline Studio",icon:G},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:k},{id:"notes",label:"Revision Notes",icon:S},{id:"quiz",label:"MCQ Assessment",icon:N}].map(a=>{const u=a.icon;return e.jsxs("button",{onClick:()=>T(a.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${d===a.id?"border-purple-500 text-purple-400 bg-purple-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(u,{className:"w-4 h-4"}),a.label]},a.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[d==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(O,{className:"text-purple-400 w-5 h-5"}),"savefig Parameter Engine"]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2",children:"Target File Format"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"png",label:"PNG (Raster)",badge:"Lossless"},{id:"svg",label:"SVG (Vector)",badge:"Scalable"},{id:"pdf",label:"PDF (Vector)",badge:"Doc"}].map(a=>e.jsxs("button",{onClick:()=>M(a.id),className:`p-2.5 rounded-lg text-xs font-semibold border text-left transition ${n===a.id?"border-purple-500 bg-purple-950/60 text-purple-300 ring-1 ring-purple-500":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{children:a.label}),e.jsx("div",{className:"text-[10px] text-slate-400 font-normal",children:a.badge})]},a.id))})]}),n==="png"&&e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Resolution (dpi parameter)"}),e.jsxs("span",{className:"text-purple-400 font-mono",children:[m," DPI"]})]}),e.jsx("input",{type:"range",min:"72",max:"600",step:"50",value:m,onChange:a=>v(parseInt(a.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 mt-1",children:[e.jsx("span",{children:"72 (Web Draft)"}),e.jsx("span",{children:"300 (Publication)"}),e.jsx("span",{children:"600 (Ultra)"})]})]}),e.jsxs("div",{className:"space-y-3 pt-2 border-t border-slate-800",children:[e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300 block",children:"bbox_inches='tight'"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Prevents clipping outside titles/legends"})]}),e.jsx("button",{onClick:()=>w(!o),className:`px-3 py-1 rounded text-xs font-bold transition ${o?"bg-purple-600 text-white":"bg-slate-800 text-slate-400"}`,children:o?"ENABLED":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300 block",children:"transparent=True"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Alpha transparent canvas background"})]}),e.jsx("button",{onClick:()=>j(!x),className:`px-3 py-1 rounded text-xs font-bold transition ${x?"bg-purple-600 text-white":"bg-slate-800 text-slate-400"}`,children:x?"ON":"OFF"})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(B,{className:"w-4 h-4 text-purple-400"}),"Live Export Canvas Bounding Preview"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-purple-300 border border-slate-800 uppercase",children:["format: ",n," | ",o?"tight crop":"loose crop"]})]}),e.jsx("div",{className:`rounded-xl p-6 border transition-all flex items-center justify-center ${x?"bg-transparent border-dashed border-purple-500/40":"bg-slate-950 border-slate-800"}`,children:e.jsxs("svg",{viewBox:"0 0 520 240",className:"w-full max-w-lg h-56",children:[e.jsx("rect",{x:o?"20":"5",y:o?"15":"5",width:o?"480":"510",height:o?"210":"230",fill:"none",stroke:"#a855f7",strokeDasharray:"4,4",strokeWidth:"1.5",rx:"6"}),e.jsx("text",{x:o?"28":"12",y:o?"28":"16",fill:"#a855f7",fontSize:"8",children:o?"bbox_inches='tight' (Clipped to content)":"Nominal Canvas Window"}),e.jsx("rect",{x:"60",y:"45",width:"410",height:"150",fill:"#0f172a",stroke:"#334155",rx:"3"}),e.jsx("path",{d:"M 60 120 Q 110 50 160 120 T 260 120 T 360 120 T 460 120",fill:"none",stroke:"#38bdf8",strokeWidth:"2.5"}),e.jsx("text",{x:"265",y:"38",fill:"#f8fafc",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Model Output Validation Signal"}),e.jsx("text",{x:"265",y:"215",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Time (seconds)"}),e.jsx("text",{x:"45",y:"120",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 45 120)",children:"Amplitude (V)"})]})})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5 text-purple-400"}),"Generated Matplotlib Python Code:"]}),e.jsx("pre",{className:"text-purple-300",children:`# Exporting production graphic
fig.savefig(
    "model_signal.${n}",
    format="${n}",
    ${n==="png"?`dpi=${m},
    `:""}bbox_inches="${o?"tight":"standard"}",
    transparent=${x?"True":"False"}
)
plt.close(fig) # Essential memory cleanup!`})]})]})]})}),d==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(k,{className:"text-purple-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore raster/vector formats, in-memory BytesIO streams, and multi-page PDF compilation."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(a=>e.jsxs("button",{onClick:()=>A(a),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${c===a?"bg-purple-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",a]},a))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-purple-400",children:r[c].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:r[c].desc})]}),e.jsxs("button",{onClick:()=>i(r[c].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:r[c].code})})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"text-purple-400 w-5 h-5"}),"Figure Export & Savefig Technical Notes"]}),e.jsxs("button",{onClick:()=>i(Z),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:Z})]}),d==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(N,{className:"text-purple-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of savefig parameters, vector formats, and BytesIO buffers."})]}),t&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-300 text-sm font-bold",children:["Score: ",b()," / ",D.length," (",Math.round(b()/D.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:D.map((a,u)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[u+1,". ",a.question]}),e.jsx("div",{className:"space-y-2",children:a.options.map((P,F)=>{const V=f[a.id]===F,H=a.correctAnswer===F;let $="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return t?H?$="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":V&&!H&&($="border-rose-500 bg-rose-950/40 text-rose-200"):V&&($="border-purple-500 bg-purple-950/50 text-purple-200 ring-1 ring-purple-500"),e.jsx("button",{onClick:()=>!t&&h(a.id,F),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${$}`,children:P},F)})}),t&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-purple-300",children:"Explanation:"})," ",a.explanation]})]},a.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{y({}),s(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>s(!0),disabled:Object.keys(f).length<D.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-purple-600 text-white hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-purple-600/30",children:"Submit Quiz"})]})]})]})]})}const Te=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})),ce=`"""\r
=============================================================================\r
TOPIC 11: Subplots with plt.subplot()\r
Script 01: Classic 1-Based Subplot Indexing vs plt.subplots()\r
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
section("1. Classic Procedural plt.subplot(nrows, ncols, index)")\r
print("""\r
Classic 3-digit shorthand notation:\r
  • plt.subplot(2, 2, 1) or plt.subplot(221) -> Top-Left (1-indexed)\r
  • plt.subplot(2, 2, 2) or plt.subplot(222) -> Top-Right\r
  • plt.subplot(2, 2, 3) or plt.subplot(223) -> Bottom-Left\r
  • plt.subplot(2, 2, 4) or plt.subplot(224) -> Bottom-Right\r
""")\r
\r
fig = plt.figure(figsize=(9, 6))\r
\r
x = np.linspace(0, 10, 100)\r
\r
# Subplot 1: Sine\r
plt.subplot(2, 2, 1)\r
plt.plot(x, np.sin(x), 'b-')\r
plt.title("1. Sine Wave")\r
plt.grid(True, alpha=0.3)\r
\r
# Subplot 2: Cosine\r
plt.subplot(2, 2, 2)\r
plt.plot(x, np.cos(x), 'r--')\r
plt.title("2. Cosine Wave")\r
plt.grid(True, alpha=0.3)\r
\r
# Subplot 3: Exponential Decay\r
plt.subplot(2, 2, 3)\r
plt.plot(x, np.exp(-0.3 * x), 'g:')\r
plt.title("3. Exponential Decay")\r
plt.grid(True, alpha=0.3)\r
\r
# Subplot 4: Damped Oscillation\r
plt.subplot(2, 2, 4)\r
plt.plot(x, np.exp(-0.2 * x) * np.sin(2 * x), 'm-.')\r
plt.title("4. Damped Oscillation")\r
plt.grid(True, alpha=0.3)\r
\r
fig.suptitle("Classic 2x2 Multi-Panel Visual using plt.subplot()", fontsize=13, fontweight='bold')\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ 2x2 subplot grid constructed using classic 1-indexed procedural commands.")\r
`,xe=`"""\r
=============================================================================\r
TOPIC 11: Subplots with plt.subplot()\r
Script 02: Complex GridSpec Layouts (Marginal Distribution Plot)\r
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
section("1. Joint Feature Scatter with Marginal Histograms using GridSpec")\r
\r
np.random.seed(42)\r
x = np.random.randn(500)\r
y = 0.5 * x + np.random.randn(500) * 0.8\r
\r
fig = plt.figure(figsize=(8, 8))\r
\r
# Define GridSpec layout: 4 rows x 4 cols with custom height/width ratios\r
gs = fig.add_gridspec(\r
    4, 4,\r
    width_ratios=[4, 4, 4, 1.2],\r
    height_ratios=[1.2, 4, 4, 4],\r
    wspace=0.1, hspace=0.1\r
)\r
\r
# 1. Top Marginal Histogram for Feature X: Spans Row 0, Cols 0 to 2\r
ax_histx = fig.add_subplot(gs[0, 0:3])\r
ax_histx.hist(x, bins=30, color='#38bdf8', edgecolor='#0f172a')\r
ax_histx.tick_params(axis='x', labelbottom=False)\r
ax_histx.set_ylabel("Counts")\r
ax_histx.grid(True, linestyle=":", alpha=0.3)\r
\r
# 2. Main Central 2D Scatter: Spans Rows 1 to 3, Cols 0 to 2\r
ax_scatter = fig.add_subplot(gs[1:4, 0:3], sharex=ax_histx)\r
ax_scatter.scatter(x, y, color='#6366f1', alpha=0.6, edgecolors='black', s=25)\r
ax_scatter.set_xlabel("Feature X")\r
ax_scatter.set_ylabel("Feature Y")\r
ax_scatter.grid(True, linestyle=":", alpha=0.3)\r
\r
# 3. Right Marginal Histogram for Feature Y: Spans Rows 1 to 3, Col 3\r
ax_histy = fig.add_subplot(gs[1:4, 3], sharey=ax_scatter)\r
ax_histy.hist(y, bins=30, orientation='horizontal', color='#ec4899', edgecolor='#0f172a')\r
ax_histy.tick_params(axis='y', labelleft=False)\r
ax_histy.set_xlabel("Counts")\r
ax_histy.grid(True, linestyle=":", alpha=0.3)\r
\r
fig.suptitle("Machine Learning Bivariate Feature Correlation & Marginals", fontsize=12, fontweight='bold', y=0.95)\r
plt.close(fig)\r
\r
print("✓ Complex asymmetric layout with marginal distribution plots created via GridSpec.")\r
`,pe=`"""\r
=============================================================================\r
TOPIC 11: Subplots with plt.subplot()\r
Script 03: Inset Zoom Axes (ax.inset_axes & indicate_inset_zoom)\r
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
section("1. Magnifying Critical Model Regions with Inset Axes")\r
\r
fig, ax = plt.subplots(figsize=(8, 4.5))\r
\r
x = np.linspace(0, 10, 500)\r
# High-frequency signal with subtle local minimum\r
loss = np.exp(-0.3 * x) * np.sin(5 * x) + 0.5\r
\r
ax.plot(x, loss, color='#0284c7', lw=2, label='Global Loss Landscape')\r
ax.set_title("Loss Landscape with Inset Zoom on Local Minimum", fontweight='bold')\r
ax.set_xlabel("Parameter Value (w)")\r
ax.set_ylabel("Loss Function Value")\r
ax.grid(True, alpha=0.3)\r
\r
# 1. Create Inset Axes within main plot bounds: [x0, y0, width, height] in normalized axes units\r
axins = ax.inset_axes([0.5, 0.45, 0.45, 0.45])\r
axins.plot(x, loss, color='#0284c7', lw=2.5)\r
\r
# Sub-region coordinates to zoom into\r
x1, x2, y1, y2 = 2.8, 3.8, 0.05, 0.45\r
axins.set_xlim(x1, x2)\r
axins.set_ylim(y1, y2)\r
axins.grid(True, linestyle=":", alpha=0.6)\r
axins.set_title("Zoom (Local Min)", fontsize=8, fontweight='bold')\r
\r
# 2. Draw connecting indicator lines between zoomed region and inset box\r
ax.indicate_inset_zoom(axins, edgecolor='#ef4444', alpha=0.8)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Inset magnification subplot generated with connecting indicator lines.")\r
`,K="MATPLOTLIB ESSENTIALS: TOPIC 11 NOTE\r\n=============================================================================\r\nTOPIC: Subplots (plt.subplot, GridSpec, Inset Zoom Axes)\r\nMENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r\n=============================================================================\r\n\r\n1. SUBPLOT SYNTAX PARADIGMS:\r\n   - Procedural 1-indexed: `plt.subplot(nrows, ncols, index)` where index ranges from `1` to `nrows * ncols`.\r\n   - 3-digit shortcut: `plt.subplot(221)` (only valid when nrows, ncols, index are single digits < 10).\r\n   - Object-Oriented multi-axes: `fig, axs = plt.subplots(nrows, ncols)` (returns 0-indexed ndarray).\r\n\r\n2. ADVANCED ASYMMETRIC GRIDSPEC:\r\n   - `import matplotlib.gridspec as gridspec` or `gs = fig.add_gridspec(nrows, ncols, width_ratios=[...], height_ratios=[...])`\r\n   - Slicing multi-cell spans:\r\n     * `ax_hero = fig.add_subplot(gs[0, :])` (spans full top row)\r\n     * `ax_b1   = fig.add_subplot(gs[1, 0])` (bottom left)\r\n     * `ax_b2   = fig.add_subplot(gs[1, 1])` (bottom right)\r\n   - Spacing control: `wspace=0.2, hspace=0.3`\r\n\r\n3. INSET ZOOM REGIONS:\r\n   - Embedding a zoomed microscope view inside a main plot:\r\n     ```python\r\n     axins = ax.inset_axes([x0, y0, width, height]) # Relative units [0.0 to 1.0]\r\n     axins.plot(x, y)\r\n     axins.set_xlim(zoom_xmin, zoom_xmax)\r\n     axins.set_ylim(zoom_ymin, zoom_ymax)\r\n     ax.indicate_inset_zoom(axins, edgecolor='red') # Draws indicator lines\r\n     ```\r\n\r\n4. SYNCHRONIZING AXES:\r\n   - `sharex=ax_ref`, `sharey=ax_ref` links panning and zooming across multiple subplots.\r\n",z=[{id:1,question:"In the classic procedural call `plt.subplot(3, 2, 4)`, what is the row and column position of the subplot?",options:["Row 2, Column 2 (2nd row, 2nd column)","Row 3, Column 2","Row 1, Column 4","Row 2, Column 1"],correctAnswer:0,explanation:"In a 3-row by 2-column grid, index 1=R1C1, index 2=R1C2, index 3=R2C1, and index 4=R2C2 (Row 2, Column 2)."},{id:2,question:"Which Matplotlib layout engine allows creating asymmetric subplots where a 'hero' plot spans across multiple rows or columns?",options:["matplotlib.gridspec.GridSpec / fig.add_gridspec()","plt.canvas_slice()","plt.mesh_subplots()","ax.span_table()"],correctAnswer:0,explanation:"`GridSpec` allows slicing grid cells across multiple rows and columns (e.g., `gs[0, :]` for full width, `gs[1:, 0]` for column span)."},{id:3,question:"How do you add an inset magnification box and automatically draw bounding connecting lines to the magnified region in Matplotlib?",options:["ax.inset_axes([x, y, w, h]) followed by ax.indicate_inset_zoom(axins)","plt.magnify()","ax.zoom_window()","fig.add_microscope()"],correctAnswer:0,explanation:"`ax.inset_axes()` instantiates the embedded child Axes and `ax.indicate_inset_zoom(axins)` draws the connector lines and box outline."},{id:4,question:"How does subplot indexing in `plt.subplot()` differ from NumPy array indexing in `plt.subplots()`?",options:["`plt.subplot()` is 1-indexed (1 to N), whereas `plt.subplots()` returns a 0-indexed NumPy ndarray (axs[0, 0])","`plt.subplot()` uses letters while `plt.subplots()` uses numbers","`plt.subplot()` is only for 3D plots","There is no difference"],correctAnswer:0,explanation:"`plt.subplot(nrows, ncols, index)` is 1-indexed following MATLAB conventions, whereas `plt.subplots()` returns standard 0-indexed NumPy arrays."}];function me(){const[d,T]=l.useState("studio"),[c,A]=l.useState(1),[p,g]=l.useState(!1),[n,M]=l.useState("grid2x2"),[m,v]=l.useState({}),[o,w]=l.useState(!1),x={1:{name:"01_classic_subplot_syntax_and_indexing.py",code:ce,desc:"Classic 1-indexed plt.subplot(nrows, ncols, index) and 3-digit shorthand (221)"},2:{name:"02_complex_gridspec_asymmetric_layouts.py",code:xe,desc:"Complex asymmetric GridSpec layouts, spanning cells, and marginal distribution plots"},3:{name:"03_inset_axes_and_zoomed_regions.py",code:pe,desc:"Embedded microscope inset axes (ax.inset_axes) with connector lines"}},j=t=>{navigator.clipboard.writeText(t),g(!0),setTimeout(()=>g(!1),2e3)},f=(t,s)=>{v(r=>({...r,[t]:s}))},y=()=>{let t=0;return z.forEach(s=>{m[s.id]===s.correctAnswer&&t++}),t};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-indigo-900/40 via-blue-900/30 to-violet-900/40 border border-indigo-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(R,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 11: Subplots with plt.subplot() & GridSpec"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["Construct multi-panel model evaluation dashboards. Master classic 1-indexed ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"plt.subplot()"}),", modern ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"GridSpec"})," for asymmetric cell spanning (marginal histograms), and microscope ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"ax.inset_axes"})," for magnifying loss minima."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(Q,{className:"w-3.5 h-3.5"})," plt.subplot & GridSpec"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5",children:[e.jsx(se,{className:"w-3.5 h-3.5"})," Inset Zoom Axes"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-indigo-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:['"When Sachin and Swadeep built a real-time training monitor, they wanted the main training loss curve on top taking 70% of the screen, and two smaller plots below comparing learning rate and gradient norms. Standard subplots were too rigid—using ',e.jsx("code",{className:"text-indigo-300 font-mono",children:"GridSpec"}),' gave them total layout freedom to build professional ML monitor dashboards!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Subplots & GridSpec Studio",icon:Q},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:k},{id:"notes",label:"Revision Notes",icon:S},{id:"quiz",label:"MCQ Assessment",icon:N}].map(t=>{const s=t.icon;return e.jsxs("button",{onClick:()=>T(t.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${d===t.id?"border-indigo-500 text-indigo-400 bg-indigo-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(s,{className:"w-4 h-4"}),t.label]},t.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[d==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(O,{className:"text-indigo-400 w-5 h-5"}),"Subplot Layout Architectures"]}),e.jsx("div",{className:"space-y-2.5",children:[{id:"grid2x2",title:"1. Symmetrical 2x2 Grid",desc:"Classic 4-panel evaluation: Loss, Accuracy, Precision, Recall"},{id:"hero",title:"2. Asymmetric Hero Dashboard",desc:"Wide Top Hero Plot + 2 Small Bottom Subplots (GridSpec)"},{id:"marginals",title:"3. Joint Plot with Marginals",desc:"Central Scatter + Top & Right Marginal Histograms"},{id:"inset",title:"4. Microscope Inset Zoom",desc:"Child Axes embedded inside main plot with connector lines"}].map(t=>e.jsxs("button",{onClick:()=>M(t.id),className:`w-full text-left p-3 rounded-xl border transition ${n===t.id?"border-indigo-500 bg-indigo-950/60 text-indigo-200 ring-1 ring-indigo-500 shadow-md":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-white text-xs",children:t.title}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:t.desc})]},t.id))})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(B,{className:"w-4 h-4 text-indigo-400"}),"Live Subplot Structure Visualizer"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-indigo-300 border border-slate-800 uppercase",children:["Architecture: ",n]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:[n==="grid2x2"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[e.jsxs("g",{children:[e.jsx("rect",{x:"20",y:"20",width:"220",height:"95",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("text",{x:"35",y:"40",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"plt.subplot(2, 2, 1): Train Loss"}),e.jsx("path",{d:"M 35 100 Q 100 80 220 55",fill:"none",stroke:"#38bdf8",strokeWidth:"2"})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"260",y:"20",width:"220",height:"95",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("text",{x:"275",y:"40",fill:"#10b981",fontSize:"10",fontWeight:"bold",children:"plt.subplot(2, 2, 2): Val Accuracy"}),e.jsx("path",{d:"M 275 95 Q 360 80 460 45",fill:"none",stroke:"#10b981",strokeWidth:"2"})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"20",y:"125",width:"220",height:"95",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("text",{x:"35",y:"145",fill:"#f59e0b",fontSize:"10",fontWeight:"bold",children:"plt.subplot(2, 2, 3): F1-Score"}),e.jsx("path",{d:"M 35 200 Q 120 180 220 155",fill:"none",stroke:"#f59e0b",strokeWidth:"2"})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"260",y:"125",width:"220",height:"95",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("text",{x:"275",y:"145",fill:"#ec4899",fontSize:"10",fontWeight:"bold",children:"plt.subplot(2, 2, 4): Learning Rate"}),e.jsx("path",{d:"M 275 155 L 340 155 L 340 180 L 410 180 L 410 205 L 460 205",fill:"none",stroke:"#ec4899",strokeWidth:"2"})]})]}),n==="hero"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[e.jsxs("g",{children:[e.jsx("rect",{x:"20",y:"15",width:"460",height:"110",fill:"#0f172a",stroke:"#6366f1",strokeWidth:"1.5",rx:"4"}),e.jsx("text",{x:"35",y:"35",fill:"#a5b4fc",fontSize:"11",fontWeight:"bold",children:"gs[0, :] : Hero Training Convergence Curve"}),e.jsx("path",{d:"M 40 110 Q 150 90 280 50 T 460 35",fill:"none",stroke:"#818cf8",strokeWidth:"2.5"})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"20",y:"135",width:"220",height:"90",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("text",{x:"35",y:"155",fill:"#38bdf8",fontSize:"10",fontWeight:"bold",children:"gs[1, 0]: Gradient Norms"}),e.jsx("path",{d:"M 35 210 Q 100 180 220 170",fill:"none",stroke:"#38bdf8",strokeWidth:"2"})]}),e.jsxs("g",{children:[e.jsx("rect",{x:"260",y:"135",width:"220",height:"90",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("text",{x:"275",y:"155",fill:"#10b981",fontSize:"10",fontWeight:"bold",children:"gs[1, 1]: Epoch Durations"}),e.jsx("rect",{x:"285",y:"170",width:"25",height:"40",fill:"#10b981",rx:"2"}),e.jsx("rect",{x:"325",y:"165",width:"25",height:"45",fill:"#10b981",rx:"2"}),e.jsx("rect",{x:"365",y:"160",width:"25",height:"50",fill:"#10b981",rx:"2"}),e.jsx("rect",{x:"405",y:"162",width:"25",height:"48",fill:"#10b981",rx:"2"})]})]}),n==="marginals"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[e.jsx("rect",{x:"30",y:"15",width:"340",height:"45",fill:"#0f172a",stroke:"#38bdf8",rx:"3"}),e.jsx("text",{x:"45",y:"32",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"Top Marginal Hist (Feature X)"}),e.jsx("rect",{x:"30",y:"65",width:"340",height:"155",fill:"#0f172a",stroke:"#6366f1",rx:"3"}),e.jsx("text",{x:"45",y:"85",fill:"#a5b4fc",fontSize:"10",fontWeight:"bold",children:"Bivariate Feature Scatter Space"}),e.jsx("rect",{x:"380",y:"65",width:"90",height:"155",fill:"#0f172a",stroke:"#ec4899",rx:"3"}),e.jsx("text",{x:"390",y:"85",fill:"#ec4899",fontSize:"9",fontWeight:"bold",children:"Right Hist"})]}),n==="inset"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[e.jsx("rect",{x:"20",y:"15",width:"460",height:"210",fill:"#0f172a",stroke:"#334155",rx:"4"}),e.jsx("path",{d:"M 30 180 Q 120 170 200 130 T 360 80 T 470 50",fill:"none",stroke:"#38bdf8",strokeWidth:"2.5"}),e.jsx("rect",{x:"180",y:"115",width:"40",height:"30",fill:"none",stroke:"#ef4444",strokeDasharray:"3,3",strokeWidth:"1.5"}),e.jsx("line",{x1:"220",y1:"115",x2:"280",y2:"45",stroke:"#ef4444",strokeWidth:"1.2",strokeDasharray:"2,2"}),e.jsx("line",{x1:"220",y1:"145",x2:"280",y2:"135",stroke:"#ef4444",strokeWidth:"1.2",strokeDasharray:"2,2"}),e.jsx("rect",{x:"280",y:"45",width:"180",height:"90",fill:"#0b0f19",stroke:"#ef4444",strokeWidth:"1.5",rx:"4"}),e.jsx("text",{x:"290",y:"62",fill:"#ef4444",fontSize:"9",fontWeight:"bold",children:"ax.inset_axes (Microscope Zoom)"}),e.jsx("path",{d:"M 290 115 Q 360 110 440 85",fill:"none",stroke:"#38bdf8",strokeWidth:"3"})]})]})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5 text-indigo-400"}),"Python Matplotlib Layout Code:"]}),e.jsx("pre",{className:"text-indigo-300",children:n==="grid2x2"?`fig, axs = plt.subplots(2, 2, figsize=(9, 6))
axs[0, 0].plot(epochs, train_loss)
axs[0, 1].plot(epochs, val_acc)
axs[1, 0].plot(epochs, f1_scores)
axs[1, 1].step(epochs, lr_schedule)`:n==="hero"?`gs = fig.add_gridspec(2, 2, height_ratios=[2, 1])
ax_hero = fig.add_subplot(gs[0, :]) # Spans full top row
ax_b1   = fig.add_subplot(gs[1, 0])
ax_b2   = fig.add_subplot(gs[1, 1])`:n==="marginals"?`gs = fig.add_gridspec(4, 4, width_ratios=[4,4,4,1.2], height_ratios=[1.2,4,4,4])
ax_histx = fig.add_subplot(gs[0, 0:3])
ax_main  = fig.add_subplot(gs[1:4, 0:3])
ax_histy = fig.add_subplot(gs[1:4, 3])`:`axins = ax.inset_axes([0.5, 0.45, 0.45, 0.45])
axins.plot(x, loss)
axins.set_xlim(2.8, 3.8); axins.set_ylim(0.05, 0.45)
ax.indicate_inset_zoom(axins, edgecolor='red')`})]})]})]})}),d==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(k,{className:"text-indigo-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore procedural subplots, asymmetric GridSpec layouts, and inset zoom magnifications."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(t=>e.jsxs("button",{onClick:()=>A(t),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${c===t?"bg-indigo-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",t]},t))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-indigo-400",children:x[c].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:x[c].desc})]}),e.jsxs("button",{onClick:()=>j(x[c].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:x[c].code})})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"text-indigo-400 w-5 h-5"}),"Subplots & GridSpec Technical Notes"]}),e.jsxs("button",{onClick:()=>j(K),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:K})]}),d==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(N,{className:"text-indigo-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of subplot indexing, GridSpec spanning, and inset zoom axes."})]}),o&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-indigo-950 border border-indigo-500/40 text-indigo-300 text-sm font-bold",children:["Score: ",y()," / ",z.length," (",Math.round(y()/z.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:z.map((t,s)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[s+1,". ",t.question]}),e.jsx("div",{className:"space-y-2",children:t.options.map((r,i)=>{const h=m[t.id]===i,b=t.correctAnswer===i;let a="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return o?b?a="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":h&&!b&&(a="border-rose-500 bg-rose-950/40 text-rose-200"):h&&(a="border-indigo-500 bg-indigo-950/50 text-indigo-200 ring-1 ring-indigo-500"),e.jsx("button",{onClick:()=>!o&&f(t.id,i),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${a}`,children:r},i)})}),o&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-indigo-300",children:"Explanation:"})," ",t.explanation]})]},t.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{v({}),w(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>w(!0),disabled:Object.keys(m).length<z.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-indigo-600/30",children:"Submit Quiz"})]})]})]})]})}const Ae=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),he=`"""\r
=============================================================================\r
TOPIC 12: Worked Example 1: Plotting Student Marks\r
Script 01: Multi-Subject Grouped Benchmark Comparison\r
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
section("1. Multi-Subject Academic Benchmark Comparison")\r
\r
students = ['Debangshu', 'Susmita', 'Swadeep', 'Tuhina', 'Sachin', 'Mahima', 'Abhronila']\r
python_marks = [88, 95, 74, 92, 85, 90, 89]\r
ml_marks     = [84, 98, 70, 94, 88, 92, 91]\r
sql_marks    = [90, 92, 82, 89, 84, 88, 86]\r
\r
x = np.arange(len(students))\r
width = 0.26\r
\r
fig, ax = plt.subplots(figsize=(12, 5))\r
\r
rects1 = ax.bar(x - width, python_marks, width, label='Python Core', color='#0284c7', edgecolor='#0f172a')\r
rects2 = ax.bar(x,         ml_marks,     width, label='Machine Learning', color='#10b981', edgecolor='#0f172a')\r
rects3 = ax.bar(x + width, sql_marks,    width, label='SQL & Data Eng', color='#f59e0b', edgecolor='#0f172a')\r
\r
ax.set_title("Coder & AccoTax Barrackpore: Student Subject Performance Benchmark", fontsize=13, fontweight='bold', pad=15)\r
ax.set_ylabel("Marks Obtained (%)", fontsize=10)\r
ax.set_xticks(x)\r
ax.set_xticklabels(students, fontsize=10, fontweight='semibold')\r
ax.set_ylim(0, 115)\r
ax.axhline(75, color='#ef4444', linestyle=':', label='Distinction Threshold (75%)')\r
ax.legend(loc='upper right', framealpha=0.9)\r
ax.grid(axis='y', linestyle='--', alpha=0.4)\r
\r
# Value annotations\r
ax.bar_label(rects1, padding=2, fontsize=8)\r
ax.bar_label(rects2, padding=2, fontsize=8)\r
ax.bar_label(rects3, padding=2, fontsize=8)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Student multi-subject benchmark chart generated successfully.")\r
`,be=`"""\r
=============================================================================\r
TOPIC 12: Worked Example 1: Plotting Student Marks\r
Script 02: Mock Test Progression & Trajectory Curves\r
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
section("1. Student Score Trajectory Across 6 Consecutive Mock Tests")\r
\r
mock_tests = ['Mock 1', 'Mock 2', 'Mock 3', 'Mock 4', 'Mock 5', 'Mock 6']\r
\r
# Progress of 4 sample students\r
debangshu = [68, 74, 80, 84, 86, 91]\r
susmita   = [82, 85, 90, 92, 95, 98]\r
swadeep   = [55, 62, 68, 72, 75, 82]\r
tuhina    = [78, 82, 86, 89, 93, 95]\r
\r
fig, ax = plt.subplots(figsize=(9, 5))\r
\r
ax.plot(mock_tests, debangshu, marker='o', lw=2.5, color='#0284c7', label='Debangshu (Steady Growth)')\r
ax.plot(mock_tests, susmita,   marker='s', lw=2.5, color='#10b981', label='Susmita (Top Performer)')\r
ax.plot(mock_tests, swadeep,   marker='^', lw=2.5, color='#f59e0b', label='Swadeep (Most Improved +27%)')\r
ax.plot(mock_tests, tuhina,    marker='d', lw=2.5, color='#ec4899', label='Tuhina (Consistent Distinction)')\r
\r
ax.set_title("Student Learning Trajectory Across ML Mock Tests", fontsize=12, fontweight='bold', pad=12)\r
ax.set_xlabel("Mock Test Series")\r
ax.set_ylabel("Score (%)")\r
ax.set_ylim(50, 105)\r
ax.axhline(80, color='#64748b', linestyle='--', alpha=0.6, label='Distinction Benchmark (80%)')\r
ax.legend(loc='lower right', frameon=True)\r
ax.grid(True, linestyle=":", alpha=0.5)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Progression timeline chart successfully rendered.")\r
`,ue=`"""\r
=============================================================================\r
TOPIC 12: Worked Example 1: Plotting Student Marks\r
Script 03: Radar / Spider Competency Assessment in Polar Coordinates\r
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
section("1. Radar Spider Chart in Polar Projection (subplot_kw=dict(polar=True))")\r
\r
categories = ['NumPy & Math', 'Pandas Cleaning', 'Matplotlib EDA', 'Scikit-Learn ML', 'Feature Eng', 'Model Tuning']\r
N = len(categories)\r
\r
# Competency marks for Susmita vs Swadeep\r
susmita_scores = [95, 98, 92, 96, 90, 94]\r
swadeep_scores = [75, 82, 88, 79, 85, 80]\r
\r
# Compute angle for each category (closing the polygon by repeating first value)\r
angles = [n / float(N) * 2 * np.pi for n in range(N)]\r
angles += angles[:1]\r
\r
susmita_scores += susmita_scores[:1]\r
swadeep_scores += swadeep_scores[:1]\r
\r
fig, ax = plt.subplots(figsize=(7, 7), subplot_kw=dict(polar=True))\r
\r
# Draw category lines & labels\r
plt.xticks(angles[:-1], categories, color='#cbd5e1', size=9, fontweight='bold')\r
ax.set_rlabel_position(0)\r
plt.yticks([40, 60, 80, 100], ["40%", "60%", "80%", "100%"], color="#94a3b8", size=8)\r
plt.ylim(0, 100)\r
\r
# Plot Susmita\r
ax.plot(angles, susmita_scores, color='#10b981', linewidth=2, linestyle='solid', label='Susmita (Expert)')\r
ax.fill(angles, susmita_scores, color='#10b981', alpha=0.25)\r
\r
# Plot Swadeep\r
ax.plot(angles, swadeep_scores, color='#f59e0b', linewidth=2, linestyle='solid', label='Swadeep (Emerging)')\r
ax.fill(angles, swadeep_scores, color='#f59e0b', alpha=0.25)\r
\r
plt.title("Student Skillset Radar Assessment", size=13, color='#f8fafc', y=1.08, fontweight='bold')\r
plt.legend(loc='upper right', bbox_to_anchor=(0.1, 0.1))\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Radar / Spider chart rendered in polar coordinates.")\r
`,Y=`MATPLOTLIB ESSENTIALS: TOPIC 12 NOTE\r
=============================================================================\r
TOPIC: Worked Example 1 - Academic Performance & Student Marks Analysis\r
MENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r
=============================================================================\r
\r
1. PEDAGOGICAL CONTEXT:\r
   - Case study tracking students at Coder & AccoTax Barrackpore: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila.\r
   - Core visual objectives:\r
     * Cross-subject comparison across cohorts (Grouped Bars).\r
     * Score growth trajectory over multiple mock exams (Multi-series line plot).\r
     * Multi-skill competency profiling (Polar Spider/Radar plot).\r
\r
2. GROUPED MULTI-SUBJECT ARCHITECTURE:\r
   - Calculate numeric centers: \`x = np.arange(len(students))\`\r
   - Symmetric offsets: \`x - width\`, \`x\`, \`x + width\`\r
   - Explicit axis tick binding: \`ax.set_xticks(x); ax.set_xticklabels(students)\`\r
   - Annotation with \`ax.bar_label(rects, padding=2)\`\r
\r
3. RADAR / SPIDER PLOT IMPLEMENTATION:\r
   - Uses polar projection: \`fig, ax = plt.subplots(subplot_kw=dict(polar=True))\`\r
   - Angles generation: \`angles = [n / N * 2 * np.pi for n in range(N)]\`\r
   - Closing the loop: Append \`angles[:1]\` and \`scores[:1]\` so the line polygon connects back to the start.\r
   - Fill polygon: \`ax.fill(angles, scores, alpha=0.25)\`\r
\r
4. DECISION INSIGHTS FOR INSTRUCTORS:\r
   - Grouped bars identify subjects needing remedial sessions.\r
   - Line plots identify high velocity vs plateauing students.\r
   - Radar charts provide holistic student diagnostic profiles.\r
`,I=[{id:1,question:"When creating a Radar (Spider) chart in Matplotlib, which projection argument must be passed to `plt.subplots()`?",options:["subplot_kw=dict(polar=True)","projection='radar'","polar_mode=True","chart_type='spider'"],correctAnswer:0,explanation:"Radar charts in Matplotlib are constructed on a polar coordinate system by passing `subplot_kw=dict(polar=True)`."},{id:2,question:"Why must the first score and angle be appended to the end of the arrays (`scores += scores[:1]`) when drawing a Radar plot?",options:["To increase the average score","To close the perimeter polygon loop back to the initial category vertex","To prevent division by zero","To enable 3D rendering"],correctAnswer:1,explanation:"Appending the first vertex coordinates to the end of the list ensures the line and shaded fill complete a full 360-degree closed polygon."},{id:3,question:"In a 3-subject grouped bar chart with bar width = 0.25, what are the respective horizontal offsets applied to array `x` for the three bars?",options:["`x - 0.25`, `x`, `x + 0.25`","`x - 1`, `x`, `x + 1`","`x / 3`, `x / 2`, `x`","`x`, `x + 0.5`, `x + 1.0`"],correctAnswer:0,explanation:"Placing the middle bar at `x`, the left bar at `x - width`, and the right bar at `x + width` creates a symmetrically grouped cluster."},{id:4,question:"Which visual element is best suited to denote an academic pass/fail or distinction benchmark (e.g. 75%) across all students?",options:["ax.axhline(75, color='red', linestyle='--')","ax.plot(75, 75)","plt.grid(75)","ax.set_ylim(75)"],correctAnswer:0,explanation:"`ax.axhline(75, linestyle='--')` draws a clean horizontal benchmark threshold across the full width of the Axes."}];function ge(){const[d,T]=l.useState("studio"),[c,A]=l.useState(1),[p,g]=l.useState(!1),[n,M]=l.useState("grouped"),[m,v]=l.useState({}),[o,w]=l.useState(!1),x={1:{name:"01_student_marks_grouped_bar.py",code:he,desc:"Multi-subject grouped bar benchmark comparison across student cohorts"},2:{name:"02_student_progress_timeline_and_ranking.py",code:be,desc:"Mock test score progression and growth trajectory curves"},3:{name:"03_radar_spider_competency_chart.py",code:ue,desc:"Polar coordinate spider/radar assessment for multi-skill evaluations"}},j=s=>{navigator.clipboard.writeText(s),g(!0),setTimeout(()=>g(!1),2e3)},f=(s,r)=>{v(i=>({...i,[s]:r}))},y=()=>{let s=0;return I.forEach(r=>{m[r.id]===r.correctAnswer&&s++}),s},t=[{name:"Debangshu",py:88,ml:84,sql:90},{name:"Susmita",py:95,ml:98,sql:92},{name:"Swadeep",py:74,ml:70,sql:82},{name:"Tuhina",py:92,ml:94,sql:89},{name:"Sachin",py:85,ml:88,sql:84}];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-blue-900/40 border border-emerald-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(R,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 12: Worked Example 1 — Plotting Student Marks"}),e.jsx("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:"End-to-end practical case study from Coder & AccoTax (Barrackpore). Compare student cohorts across Python, ML, and SQL using grouped bar benchmarks, analyze mock test progression curves, and build polar radar/spider competency profiles."})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5",children:[e.jsx(q,{className:"w-3.5 h-3.5"})," Case Study 01"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5",children:[e.jsx(re,{className:"w-3.5 h-3.5"})," Performance Analytics"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-emerald-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsx("p",{className:"text-slate-300 mt-1",children:'"In our Barrackpore classroom, we evaluate students across multiple dimensions: raw subject benchmark scores, test-over-test velocity, and multi-skill competency webs. This worked example demonstrates how to synthesize these three distinct perspectives into production-grade Matplotlib figures!"'})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Academic Analytics Studio",icon:q},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:k},{id:"notes",label:"Revision Notes",icon:S},{id:"quiz",label:"MCQ Assessment",icon:N}].map(s=>{const r=s.icon;return e.jsxs("button",{onClick:()=>T(s.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${d===s.id?"border-emerald-500 text-emerald-400 bg-emerald-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(r,{className:"w-4 h-4"}),s.label]},s.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[d==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(O,{className:"text-emerald-400 w-5 h-5"}),"Analytics Perspective"]}),e.jsx("div",{className:"space-y-2.5",children:[{id:"grouped",title:"1. Grouped Subject Benchmark",desc:"Python vs ML vs SQL across all students"},{id:"timeline",title:"2. Score Growth Trajectory",desc:"6 Mock tests showing learning acceleration"},{id:"radar",title:"3. Polar Radar Competency Web",desc:"6-Skill diagnostic profile (Susmita vs Swadeep)"}].map(s=>e.jsxs("button",{onClick:()=>M(s.id),className:`w-full text-left p-3.5 rounded-xl border transition ${n===s.id?"border-emerald-500 bg-emerald-950/60 text-emerald-200 ring-1 ring-emerald-500 shadow-md":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-white text-xs",children:s.title}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:s.desc})]},s.id))}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300",children:[e.jsx("strong",{className:"text-emerald-300 block mb-1",children:"Pedagogical Insight:"}),n==="grouped"&&"Grouped bars highlight that while Susmita leads overall with 98% in ML, Swadeep excels in SQL (82%) despite needing support in ML.",n==="timeline"&&"The trajectory curve highlights Swadeep's steep +27% learning curve from Mock 1 (55%) to Mock 6 (82%).",n==="radar"&&"The polar radar chart reveals Susmita's balanced mastery across all 6 data science domains."]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(B,{className:"w-4 h-4 text-emerald-400"}),"Live Educational Dashboard"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-emerald-300 border border-slate-800 uppercase",children:["View: ",n]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:[n==="grouped"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(s=>e.jsx("line",{x1:"45",y1:s,x2:"490",y2:s,stroke:"#1e293b",strokeDasharray:"3,3"},s)),e.jsx("line",{x1:"45",y1:"72",x2:"490",y2:"72",stroke:"#ef4444",strokeDasharray:"4,4",strokeWidth:"1.2"}),e.jsx("text",{x:"480",y:"66",fill:"#ef4444",fontSize:"8",textAnchor:"end",children:"75% Distinction"}),e.jsx("line",{x1:"45",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"20",x2:"45",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),t.map((s,r)=>{const i=75+r*85,h=s.py/100*170,b=s.ml/100*170,a=s.sql/100*170;return e.jsxs("g",{children:[e.jsx("rect",{x:i-24,y:200-h,width:"15",height:h,fill:"#0284c7",rx:"2"}),e.jsx("rect",{x:i-7,y:200-b,width:"15",height:b,fill:"#10b981",rx:"2"}),e.jsx("rect",{x:i+10,y:200-a,width:"15",height:a,fill:"#f59e0b",rx:"2"}),e.jsx("text",{x:i,y:"215",fill:"#cbd5e1",fontSize:"9",textAnchor:"middle",children:s.name})]},r)}),e.jsx("rect",{x:"330",y:"20",width:"150",height:"35",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("rect",{x:"338",y:"27",width:"8",height:"8",fill:"#0284c7"}),e.jsx("text",{x:"350",y:"34",fill:"#cbd5e1",fontSize:"8",children:"Python"}),e.jsx("rect",{x:"385",y:"27",width:"8",height:"8",fill:"#10b981"}),e.jsx("text",{x:"397",y:"34",fill:"#cbd5e1",fontSize:"8",children:"ML"}),e.jsx("rect",{x:"425",y:"27",width:"8",height:"8",fill:"#f59e0b"}),e.jsx("text",{x:"437",y:"34",fill:"#cbd5e1",fontSize:"8",children:"SQL"})]}),n==="timeline"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(s=>e.jsx("line",{x1:"45",y1:s,x2:"490",y2:s,stroke:"#1e293b",strokeDasharray:"3,3"},s)),e.jsx("line",{x1:"45",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"45",y1:"20",x2:"45",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("polyline",{fill:"none",stroke:"#10b981",strokeWidth:"2.5",points:"70,60 145,55 225,45 305,40 385,30 465,24"}),e.jsx("polyline",{fill:"none",stroke:"#f59e0b",strokeWidth:"2.5",strokeDasharray:"4,4",points:"70,120 145,105 225,90 305,80 385,72 465,58"}),e.jsx("polyline",{fill:"none",stroke:"#0284c7",strokeWidth:"2",points:"70,95 145,85 225,72 305,65 385,60 465,48"}),["M1","M2","M3","M4","M5","M6"].map((s,r)=>e.jsx("text",{x:70+r*79,y:"215",fill:"#cbd5e1",fontSize:"9",textAnchor:"middle",children:s},r)),e.jsx("rect",{x:"320",y:"80",width:"160",height:"55",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("line",{x1:"330",y1:"92",x2:"350",y2:"92",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"355",y:"95",fill:"#cbd5e1",fontSize:"8.5",children:"Susmita (Leader)"}),e.jsx("line",{x1:"330",y1:"108",x2:"350",y2:"108",stroke:"#f59e0b",strokeWidth:"2",strokeDasharray:"3,3"}),e.jsx("text",{x:"355",y:"111",fill:"#cbd5e1",fontSize:"8.5",children:"Swadeep (+27% Growth)"}),e.jsx("line",{x1:"330",y1:"124",x2:"350",y2:"124",stroke:"#0284c7",strokeWidth:"2"}),e.jsx("text",{x:"355",y:"127",fill:"#cbd5e1",fontSize:"8.5",children:"Debangshu (Steady)"})]}),n==="radar"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[25,50,75,95].map(s=>e.jsx("circle",{cx:"260",cy:"125",r:s,fill:"none",stroke:"#334155",strokeDasharray:"3,3"},s)),[0,60,120,180,240,300].map(s=>{const r=s*Math.PI/180;return e.jsx("line",{x1:"260",y1:"125",x2:260+95*Math.cos(r),y2:125+95*Math.sin(r),stroke:"#475569"},s)}),e.jsx("polygon",{points:"350,125 305,200 215,200 170,125 215,50 305,50",fill:"#10b981",opacity:"0.3",stroke:"#10b981",strokeWidth:"2"}),e.jsx("polygon",{points:"335,125 295,185 230,185 190,125 230,65 295,65",fill:"#f59e0b",opacity:"0.3",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"365",y:"128",fill:"#cbd5e1",fontSize:"8",children:"Python Core"}),e.jsx("text",{x:"315",y:"215",fill:"#cbd5e1",fontSize:"8",children:"Pandas EDA"}),e.jsx("text",{x:"205",y:"215",fill:"#cbd5e1",fontSize:"8",children:"Scikit-Learn"}),e.jsx("text",{x:"130",y:"128",fill:"#cbd5e1",fontSize:"8",children:"Math/Stats"}),e.jsx("text",{x:"205",y:"42",fill:"#cbd5e1",fontSize:"8",children:"Feature Eng"}),e.jsx("text",{x:"315",y:"42",fill:"#cbd5e1",fontSize:"8",children:"Model Tuning"})]})]})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5 text-emerald-400"}),"Python Matplotlib Code:"]}),e.jsx("pre",{className:"text-emerald-300",children:n==="grouped"?`rects1 = ax.bar(x - 0.26, python_marks, 0.26, label='Python')
rects2 = ax.bar(x, ml_marks, 0.26, label='ML')
rects3 = ax.bar(x + 0.26, sql_marks, 0.26, label='SQL')
ax.set_xticks(x); ax.set_xticklabels(students)
ax.axhline(75, color='r', linestyle=':', label='Distinction')`:n==="timeline"?`for name, scores in student_series.items():
    ax.plot(mock_tests, scores, marker='o', lw=2.5, label=name)
ax.set_ylim(50, 100); ax.legend()`:`fig, ax = plt.subplots(subplot_kw=dict(polar=True))
ax.plot(angles, susmita_scores, color='#10b981', label='Susmita')
ax.fill(angles, susmita_scores, color='#10b981', alpha=0.25)`})]})]})]})}),d==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(k,{className:"text-emerald-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore multi-subject benchmarks, trajectory timelines, and polar radar competency webs."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(s=>e.jsxs("button",{onClick:()=>A(s),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${c===s?"bg-emerald-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",s]},s))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-emerald-400",children:x[c].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:x[c].desc})]}),e.jsxs("button",{onClick:()=>j(x[c].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:x[c].code})})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"text-emerald-400 w-5 h-5"}),"Case Study 1: Educational Analytics Notes"]}),e.jsxs("button",{onClick:()=>j(Y),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:Y})]}),d==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(N,{className:"text-emerald-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of grouped benchmark charts and polar radar plots."})]}),o&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-sm font-bold",children:["Score: ",y()," / ",I.length," (",Math.round(y()/I.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:I.map((s,r)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[r+1,". ",s.question]}),e.jsx("div",{className:"space-y-2",children:s.options.map((i,h)=>{const b=m[s.id]===h,a=s.correctAnswer===h;let u="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return o?a?u="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":b&&!a&&(u="border-rose-500 bg-rose-950/40 text-rose-200"):b&&(u="border-emerald-500 bg-emerald-950/50 text-emerald-200 ring-1 ring-emerald-500"),e.jsx("button",{onClick:()=>!o&&f(s.id,h),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${u}`,children:i},h)})}),o&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-emerald-300",children:"Explanation:"})," ",s.explanation]})]},s.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{v({}),w(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>w(!0),disabled:Object.keys(m).length<I.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-emerald-600/30",children:"Submit Quiz"})]})]})]})]})}const Me=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),fe=`"""\r
=============================================================================\r
TOPIC 13: Worked Example 2: Histogram of Salary Distribution\r
Script 01: Right-Skewed Compensation, Mean vs Median & Log-Normal PDF\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
from scipy import stats\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Data Science Industry Salary Distribution Analysis")\r
\r
np.random.seed(42)\r
# Simulating 1,200 tech compensation packages (in Lakhs INR per annum)\r
# Right-skewed Log-Normal distribution\r
salaries = np.random.lognormal(mean=2.3, sigma=0.6, size=1200) * 1.5\r
salaries = np.clip(salaries, 3.5, 65.0)\r
\r
mean_sal = np.mean(salaries)\r
median_sal = np.median(salaries)\r
skewness = stats.skew(salaries)\r
\r
print(f"Sample Count    : {len(salaries)}")\r
print(f"Mean Salary     : ₹{mean_sal:.2f} LPA")\r
print(f"Median Salary   : ₹{median_sal:.2f} LPA (Disparity: ₹{mean_sal - median_sal:.2f} LPA)")\r
print(f"Sample Skewness : {skewness:.3f} (Heavily Right-Skewed)")\r
\r
fig, ax = plt.subplots(figsize=(9, 5))\r
\r
# Plot Density Histogram\r
counts, bins, _ = ax.hist(\r
    salaries,\r
    bins=35,\r
    density=True,\r
    color='#38bdf8',\r
    edgecolor='#0f172a',\r
    alpha=0.7,\r
    label='Salary Distribution (Density)'\r
)\r
\r
# Overlay Mean and Median Vertical Reference Lines\r
ax.axvline(median_sal, color='#10b981', lw=2.5, linestyle='-', label=f'Median: ₹{median_sal:.1f} LPA')\r
ax.axvline(mean_sal, color='#ef4444', lw=2.5, linestyle='--', label=f'Mean: ₹{mean_sal:.1f} LPA (Skewed)')\r
\r
# Annotate Skewness Warning\r
ax.text(\r
    0.95, 0.70,\r
    f"Right-Skewness: +{skewness:.2f}\\nMean > Median confirms\\nhigh-earner executive tail.",\r
    transform=ax.transAxes,\r
    ha='right',\r
    bbox=dict(boxstyle='round', facecolor='#0f172a', edgecolor='#38bdf8')\r
)\r
\r
ax.set_title("Tech Industry Data Science Salary Distribution (Kolkata & Bengaluru)", fontweight='bold')\r
ax.set_xlabel("Annual Compensation (Lakh INR)")\r
ax.set_ylabel("Probability Density")\r
ax.legend(loc='upper right')\r
ax.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Salary histogram with statistical summary metrics rendered.")\r
`,ye=`"""\r
=============================================================================\r
TOPIC 13: Worked Example 2: Histogram of Salary Distribution\r
Script 02: Hybrid Aligned Boxplot + Histogram GridSpec Dashboard\r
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
section("1. Aligned Boxplot + Histogram Outlier Analysis")\r
\r
np.random.seed(42)\r
salaries = np.random.lognormal(mean=2.3, sigma=0.6, size=1000) * 1.5\r
salaries = np.clip(salaries, 3.5, 65.0)\r
\r
fig = plt.figure(figsize=(9, 6))\r
\r
# 2-row GridSpec sharing X-axis: Top boxplot (25% height), Bottom histogram (75% height)\r
gs = fig.add_gridspec(2, 1, height_ratios=[1, 3], hspace=0.05)\r
\r
# 1. Top Boxplot\r
ax_box = fig.add_subplot(gs[0])\r
ax_box.boxplot(\r
    salaries,\r
    vert=False,\r
    patch_artist=True,\r
    boxprops=dict(facecolor='#6366f1', color='#4338ca'),\r
    medianprops=dict(color='#f43f5e', lw=2),\r
    flierprops=dict(marker='o', markerfacecolor='#f43f5e', markersize=4, alpha=0.6)\r
)\r
ax_box.tick_params(axis='x', labelbottom=False)\r
ax_box.set_yticks([])\r
ax_box.set_title("Aligned Boxplot (Outlier Detection) & Density Histogram", fontweight='bold', pad=12)\r
ax_box.grid(True, linestyle=":", alpha=0.3)\r
\r
# 2. Bottom Histogram\r
ax_hist = fig.add_subplot(gs[1], sharex=ax_box)\r
ax_hist.hist(salaries, bins=35, color='#0ea5e9', edgecolor='#0f172a', alpha=0.85)\r
ax_hist.set_xlabel("Annual Salary (Lakh INR)")\r
ax_hist.set_ylabel("Frequency Count")\r
ax_hist.grid(True, linestyle=":", alpha=0.3)\r
\r
plt.close(fig)\r
\r
print("✓ Aligned Boxplot + Histogram hybrid dashboard constructed.")\r
`,we=`"""\r
=============================================================================\r
TOPIC 13: Worked Example 2: Histogram of Salary Distribution\r
Script 03: Feature Preprocessing - Log1p Normalization Pipeline\r
Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
=============================================================================\r
"""\r
\r
import matplotlib.pyplot as plt\r
import numpy as np\r
from scipy import stats\r
\r
def section(title):\r
    print(f"\\n{'='*75}\\n  {title.upper()}\\n{'='*75}")\r
\r
section("1. Transforming Skewed Feature to Gaussian Normal Space")\r
\r
np.random.seed(42)\r
raw_salaries = np.random.lognormal(mean=2.3, sigma=0.6, size=1000) * 1.5\r
\r
# Apply log1p transform (ln(1 + x))\r
log_salaries = np.log1p(raw_salaries)\r
\r
raw_skew = stats.skew(raw_salaries)\r
log_skew = stats.skew(log_salaries)\r
\r
print(f"Raw Salary Skewness         : +{raw_skew:.3f} (Violates normality assumption)")\r
print(f"Log-Transformed Skewness    : +{log_skew:.3f} (Near-Gaussian symmetric)")\r
\r
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 4.5))\r
\r
# 1. Raw Skewed Distribution\r
ax1.hist(raw_salaries, bins=30, color='#f43f5e', edgecolor='#0f172a', alpha=0.75)\r
ax1.set_title(f"1. Raw Skewed Salaries (Skew: +{raw_skew:.2f})", fontweight='bold')\r
ax1.set_xlabel("Annual Salary (LPA)")\r
ax1.set_ylabel("Count")\r
ax1.grid(True, linestyle=":", alpha=0.3)\r
\r
# 2. Log-Transformed Normal Distribution\r
ax2.hist(log_salaries, bins=30, color='#10b981', edgecolor='#0f172a', alpha=0.75)\r
ax2.set_title(f"2. Log-Transformed: np.log1p(x) (Skew: {log_skew:.2f})", fontweight='bold')\r
ax2.set_xlabel("log(1 + Salary)")\r
ax2.set_ylabel("Count")\r
ax2.grid(True, linestyle=":", alpha=0.3)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Before-and-after log transformation comparison plot generated.")\r
`,J=`MATPLOTLIB ESSENTIALS: TOPIC 13 NOTE\r
=============================================================================\r
TOPIC: Worked Example 2 - Salary Distribution, Skewness & Log Transforms\r
MENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r
=============================================================================\r
\r
1. REAL-WORLD DATA CHALLENGE:\r
   - Compensation and economic variables (income, sales volume, web traffic) almost always exhibit heavy positive (right) skewness.\r
   - A minority of extreme outliers (CXO packages of ₹50L - ₹80L) pulls the Mean substantially higher than the Median.\r
\r
2. STATISTICAL DIAGNOSTICS WITH MATPLOTLIB:\r
   - Overlaying vertical reference lines:\r
     \`ax.axvline(np.median(salaries), color='green', label='Median')\`\r
     \`ax.axvline(np.mean(salaries), color='red', linestyle='--', label='Mean')\`\r
   - When Mean > Median: Positive (right) skew.\r
   - When Mean < Median: Negative (left) skew.\r
\r
3. HYBRID BOXPLOT + HISTOGRAM ARCHITECTURE:\r
   - Synchronized dual-panel layout using \`gs = fig.add_gridspec(2, 1, height_ratios=[1, 3], hspace=0)\`:\r
     * Top horizontal boxplot (\`vert=False\`) isolates isolated flier points beyond \`1.5 * IQR\`.\r
     * Bottom histogram shows full density envelope sharing the exact same X-axis.\r
\r
4. PREPROCESSING PIPELINES FOR ML:\r
   - Linear Regression, Lasso/Ridge, Neural Networks assume normally distributed features/residuals.\r
   - Applying \`np.log1p(salaries)\` compresses the long right tail and converts log-normal distributions into symmetric Gaussians.\r
`,L=[{id:1,question:"In a heavily right-skewed salary distribution, what is the expected relationship between the Mean and Median values on the histogram?",options:["Mean > Median (Mean is pulled to the right by high-earning outlier salaries)","Mean < Median","Mean == Median exactly","Median is always zero"],correctAnswer:0,explanation:"Extreme positive outliers pull the sensitive arithmetic Mean towards the right tail, whereas the robust Median remains centered near the typical employee salary."},{id:2,question:"Why is an aligned Boxplot placed directly above a Histogram in professional exploratory data analysis (EDA)?",options:["It doubles the chart resolution","It provides immediate visual alignment between the IQR/outliers (box) and the multimodal density peaks (histogram) along the shared X-axis","Boxplots are required for 3D printing","Histograms cannot show positive numbers"],correctAnswer:1,explanation:"Combining a horizontal boxplot and histogram on a shared X-axis gives a complete picture of quartiles, outliers, and density peaks simultaneously."},{id:3,question:"Which NumPy transformation is standard practice before feeding right-skewed compensation features into a Linear Regression model?",options:["np.log1p(x) (computes natural log of 1 + x)","np.square(x)","np.sin(x)","np.cumprod(x)"],correctAnswer:0,explanation:"`np.log1p(x)` safely maps right-skewed positive data into a symmetric Gaussian-like distribution while avoiding `log(0)` errors."},{id:4,question:"Which Matplotlib command draws a vertical line denoting the sample Median across the entire vertical span of a histogram?",options:["ax.axvline(median_val, color='green')","ax.draw_v(median_val)","plt.vertical_grid(median_val)","ax.plot_col(median_val)"],correctAnswer:0,explanation:"`ax.axvline(x)` draws an infinite vertical reference line from the bottom to the top of the Axes."}];function je(){const[d,T]=l.useState("studio"),[c,A]=l.useState(1),[p,g]=l.useState(!1),[n,M]=l.useState("skewed"),[m,v]=l.useState(25),[o,w]=l.useState({}),[x,j]=l.useState(!1),f={1:{name:"01_salary_skewness_and_kde.py",code:fe,desc:"Right-skewed compensation distributions, mean vs median disparity, and skewness metrics"},2:{name:"02_hybrid_box_histogram_dashboard.py",code:ye,desc:"Synchronized dual-panel GridSpec aligning a horizontal boxplot with a density histogram"},3:{name:"03_log_transformed_salary_pipeline.py",code:we,desc:"Feature normalization using np.log1p(x) to achieve Gaussian symmetry for ML models"}},y=r=>{navigator.clipboard.writeText(r),g(!0),setTimeout(()=>g(!1),2e3)},t=(r,i)=>{w(h=>({...h,[r]:i}))},s=()=>{let r=0;return L.forEach(i=>{o[i.id]===i.correctAnswer&&r++}),r};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-sky-900/40 via-blue-900/30 to-indigo-900/40 border border-sky-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(R,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 13: Worked Example 2 — Salary Distribution & Skewness"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["End-to-end practical case study analyzing tech industry compensation in Kolkata and Bengaluru. Diagnose positive skewness with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ax.axvline"})," (Mean vs Median), construct aligned Boxplot + Histogram EDA dashboards, and prepare features with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"np.log1p()"})," normalizations."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30 flex items-center gap-1.5",children:[e.jsx(X,{className:"w-3.5 h-3.5"})," Case Study 02"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(ae,{className:"w-3.5 h-3.5"})," Skewness & Log1p"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-sky-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsx("p",{className:"text-slate-300 mt-1",children:'"When Swadeep and Sachin analyzed salary distributions, the Mean was ₹18.5 LPA but the Median was ₹12.0 LPA! The histogram immediately exposed why: a handful of senior lead architects earning ₹50L+ pulled the mean up. Visualizing this skewness warned us that Linear Regression would produce poor predictions without a log transformation!"'})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Salary Distribution Studio",icon:X},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:k},{id:"notes",label:"Revision Notes",icon:S},{id:"quiz",label:"MCQ Assessment",icon:N}].map(r=>{const i=r.icon;return e.jsxs("button",{onClick:()=>T(r.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${d===r.id?"border-sky-500 text-sky-400 bg-sky-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(i,{className:"w-4 h-4"}),r.label]},r.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[d==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(O,{className:"text-sky-400 w-5 h-5"}),"Statistical View Controls"]}),e.jsx("div",{className:"space-y-2.5",children:[{id:"skewed",title:"1. Raw Skewed Salary Histogram",desc:"Mean (₹18.5L) vs Median (₹12.0L) Disparity"},{id:"hybrid",title:"2. Aligned Boxplot + Histogram",desc:"Outlier isolation with shared horizontal axes"},{id:"transformed",title:"3. np.log1p(x) Normalization",desc:"Gaussian symmetry transformation for regression"}].map(r=>e.jsxs("button",{onClick:()=>M(r.id),className:`w-full text-left p-3.5 rounded-xl border transition ${n===r.id?"border-sky-500 bg-sky-950/60 text-sky-200 ring-1 ring-sky-500 shadow-md":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-white text-xs",children:r.title}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:r.desc})]},r.id))}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300 mb-1",children:[e.jsx("span",{children:"Histogram Bins (bins parameter)"}),e.jsx("span",{className:"text-sky-400 font-mono",children:m})]}),e.jsx("input",{type:"range",min:"15",max:"40",step:"5",value:m,onChange:r=>v(parseInt(r.target.value)),className:"w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-sky-500"})]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(B,{className:"w-4 h-4 text-sky-400"}),"Live Statistical Analysis Canvas"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-sky-300 border border-slate-800 uppercase",children:["Mode: ",n]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:[n==="skewed"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(r=>e.jsx("line",{x1:"50",y1:r,x2:"490",y2:r,stroke:"#1e293b",strokeDasharray:"3,3"},r)),e.jsx("line",{x1:"50",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),[{x:55,h:45},{x:75,h:110},{x:95,h:165},{x:115,h:175},{x:135,h:150},{x:155,h:120},{x:175,h:90},{x:195,h:70},{x:215,h:55},{x:235,h:40},{x:255,h:30},{x:275,h:22},{x:295,h:16},{x:315,h:12},{x:335,h:10},{x:355,h:7},{x:375,h:5},{x:395,h:4},{x:415,h:3},{x:435,h:2},{x:455,h:2}].map((r,i)=>e.jsx("rect",{x:r.x,y:200-r.h,width:"16",height:r.h,fill:"#38bdf8",opacity:"0.8",stroke:"#0284c7",rx:"1"},i)),e.jsx("line",{x1:"125",y1:"20",x2:"125",y2:"200",stroke:"#10b981",strokeWidth:"2.5"}),e.jsx("line",{x1:"175",y1:"20",x2:"175",y2:"200",stroke:"#ef4444",strokeWidth:"2.5",strokeDasharray:"4,4"}),e.jsx("rect",{x:"300",y:"25",width:"180",height:"55",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("line",{x1:"310",y1:"40",x2:"330",y2:"40",stroke:"#10b981",strokeWidth:"2.5"}),e.jsx("text",{x:"338",y:"44",fill:"#cbd5e1",fontSize:"9",children:"Median: ₹12.0 LPA"}),e.jsx("line",{x1:"310",y1:"60",x2:"330",y2:"60",stroke:"#ef4444",strokeWidth:"2.5",strokeDasharray:"4,4"}),e.jsx("text",{x:"338",y:"64",fill:"#cbd5e1",fontSize:"9",children:"Mean: ₹18.5 LPA (Skewed)"}),e.jsx("text",{x:"270",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Annual Compensation (Lakh INR)"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Frequency Count"})]}),n==="hybrid"&&e.jsxs("svg",{viewBox:"0 0 500 240",className:"w-full max-w-lg h-56",children:[e.jsxs("g",{children:[e.jsx("rect",{x:"50",y:"15",width:"420",height:"50",fill:"#0b0f19",stroke:"#334155",rx:"3"}),e.jsx("rect",{x:"110",y:"25",width:"90",height:"30",fill:"#6366f1",opacity:"0.6",stroke:"#818cf8",rx:"2"}),e.jsx("line",{x1:"140",y1:"25",x2:"140",y2:"55",stroke:"#f43f5e",strokeWidth:"2.5"}),e.jsx("line",{x1:"75",y1:"40",x2:"110",y2:"40",stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:"200",y1:"40",x2:"310",y2:"40",stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("circle",{cx:"370",cy:"40",r:"3.5",fill:"#f43f5e"}),e.jsx("circle",{cx:"420",cy:"40",r:"3.5",fill:"#f43f5e"}),e.jsx("circle",{cx:"450",cy:"40",r:"3.5",fill:"#f43f5e"}),e.jsx("text",{x:"60",y:"30",fill:"#a5b4fc",fontSize:"8",fontWeight:"bold",children:"Boxplot Outliers"})]}),e.jsxs("g",{transform:"translate(0, 50)",children:[e.jsx("line",{x1:"50",y1:"160",x2:"470",y2:"160",stroke:"#64748b",strokeWidth:"1.5"}),[{x:55,h:30},{x:80,h:90},{x:105,h:125},{x:130,h:130},{x:155,h:100},{x:180,h:70},{x:205,h:45},{x:230,h:30},{x:255,h:20},{x:280,h:15},{x:305,h:10},{x:330,h:6},{x:355,h:4},{x:420,h:2},{x:450,h:2}].map((r,i)=>e.jsx("rect",{x:r.x,y:160-r.h,width:"20",height:r.h,fill:"#0ea5e9",opacity:"0.8",stroke:"#0284c7",rx:"1"},i))]})]}),n==="transformed"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(r=>e.jsx("line",{x1:"50",y1:r,x2:"490",y2:r,stroke:"#1e293b",strokeDasharray:"3,3"},r)),e.jsx("line",{x1:"50",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),[{x:70,h:10},{x:100,h:35},{x:130,h:75},{x:160,h:125},{x:190,h:165},{x:220,h:180},{x:250,h:175},{x:280,h:145},{x:310,h:100},{x:340,h:60},{x:370,h:30},{x:400,h:12}].map((r,i)=>e.jsx("rect",{x:r.x,y:200-r.h,width:"24",height:r.h,fill:"#10b981",opacity:"0.85",stroke:"#047857",rx:"2"},i)),e.jsx("text",{x:"270",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Log-Transformed: np.log1p(Salary) (Near-Gaussian Normal)"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Frequency Count"})]})]})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5 text-sky-400"}),"Python Matplotlib Code:"]}),e.jsx("pre",{className:"text-sky-300",children:n==="skewed"?`ax.hist(salaries, bins=${m}, color='#38bdf8', edgecolor='black')
ax.axvline(np.median(salaries), color='#10b981', lw=2.5, label='Median')
ax.axvline(np.mean(salaries), color='#ef4444', lw=2.5, linestyle='--', label='Mean')
ax.legend()`:n==="hybrid"?`gs = fig.add_gridspec(2, 1, height_ratios=[1, 3], hspace=0.05)
ax_box = fig.add_subplot(gs[0])
ax_box.boxplot(salaries, vert=False)
ax_hist = fig.add_subplot(gs[1], sharex=ax_box)
ax_hist.hist(salaries, bins=35)`:`log_salaries = np.log1p(salaries)
ax.hist(log_salaries, bins=30, color='#10b981', edgecolor='black')
ax.set_title("Log-Transformed Normal Distribution")`})]})]})]})}),d==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(k,{className:"text-sky-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore salary distribution histograms, boxplot hybrid dashboards, and log1p transforms."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(r=>e.jsxs("button",{onClick:()=>A(r),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${c===r?"bg-sky-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",r]},r))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-sky-400",children:f[c].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:f[c].desc})]}),e.jsxs("button",{onClick:()=>y(f[c].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:f[c].code})})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"text-sky-400 w-5 h-5"}),"Case Study 2: Compensation Analytics Notes"]}),e.jsxs("button",{onClick:()=>y(J),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:J})]}),d==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(N,{className:"text-sky-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of right-skewed distributions, mean vs median, and log transforms."})]}),x&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-sky-950 border border-sky-500/40 text-sky-300 text-sm font-bold",children:["Score: ",s()," / ",L.length," (",Math.round(s()/L.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:L.map((r,i)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[i+1,". ",r.question]}),e.jsx("div",{className:"space-y-2",children:r.options.map((h,b)=>{const a=o[r.id]===b,u=r.correctAnswer===b;let P="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return x?u?P="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":a&&!u&&(P="border-rose-500 bg-rose-950/40 text-rose-200"):a&&(P="border-sky-500 bg-sky-950/50 text-sky-200 ring-1 ring-sky-500"),e.jsx("button",{onClick:()=>!x&&t(r.id,b),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${P}`,children:h},b)})}),x&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-sky-300",children:"Explanation:"})," ",r.explanation]})]},r.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{w({}),j(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>j(!0),disabled:Object.keys(o).length<L.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-sky-600/30",children:"Submit Quiz"})]})]})]})]})}const Pe=Object.freeze(Object.defineProperty({__proto__:null,default:je},Symbol.toStringTag,{value:"Module"})),ve=`"""\r
=============================================================================\r
TOPIC 14: Worked Example 3: Scatter Plot of Features\r
Script 01: Multi-Class 2D Feature Separation (Iris Dataset EDA)\r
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
section("1. 2D Multi-Class Feature Separation (Petal Length vs Width)")\r
\r
np.random.seed(42)\r
# Simulating 3 Iris Species (Setosa, Versicolor, Virginica)\r
n_per_class = 50\r
\r
# Setosa (Linearly separable, small petals)\r
setosa_x = np.random.normal(1.5, 0.2, n_per_class)\r
setosa_y = np.random.normal(0.25, 0.1, n_per_class)\r
\r
# Versicolor (Medium petals)\r
versicolor_x = np.random.normal(4.2, 0.4, n_per_class)\r
versicolor_y = np.random.normal(1.3, 0.2, n_per_class)\r
\r
# Virginica (Large petals, overlaps slightly with Versicolor)\r
virginica_x = np.random.normal(5.5, 0.5, n_per_class)\r
virginica_y = np.random.normal(2.0, 0.3, n_per_class)\r
\r
fig, ax = plt.subplots(figsize=(9, 5.5))\r
\r
ax.scatter(setosa_x, setosa_y, color='#10b981', marker='o', s=55, alpha=0.85, edgecolors='black', label='Iris Setosa (Class 0)')\r
ax.scatter(versicolor_x, versicolor_y, color='#0284c7', marker='s', s=50, alpha=0.85, edgecolors='black', label='Iris Versicolor (Class 1)')\r
ax.scatter(virginica_x, virginica_y, color='#ec4899', marker='^', s=60, alpha=0.85, edgecolors='black', label='Iris Virginica (Class 2)')\r
\r
# Add threshold line showing linear separability of Setosa\r
ax.axvline(2.5, color='#ef4444', linestyle='--', label='Linear Separator (Setosa)')\r
\r
ax.set_title("Iris Feature Space: Petal Length vs Petal Width", fontsize=12, fontweight='bold', pad=12)\r
ax.set_xlabel("Petal Length (cm)", fontsize=10)\r
ax.set_ylabel("Petal Width (cm)", fontsize=10)\r
ax.legend(loc='upper left', frameon=True, framealpha=0.9)\r
ax.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Multi-class 2D feature scatter plot created successfully.")\r
`,ke=`"""\r
=============================================================================\r
TOPIC 14: Worked Example 3: Scatter Plot of Features\r
Script 02: Decision Boundary Contour Mesh & Data Scatter Overlay\r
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
section("1. 2D Classification Decision Boundary Visualizer")\r
\r
# Generate synthetic non-linear 2D classification dataset\r
np.random.seed(42)\r
x1 = np.random.uniform(-3, 3, 200)\r
x2 = np.random.uniform(-3, 3, 200)\r
# Non-linear boundary: circle of radius 1.8\r
y_labels = (x1**2 + x2**2 < 3.2).astype(int)\r
\r
# Create 2D Meshgrid for decision contour\r
xx, yy = np.meshgrid(np.linspace(-3.5, 3.5, 200), np.linspace(-3.5, 3.5, 200))\r
# Decision function Z\r
zz = (xx**2 + yy**2 < 3.2).astype(int)\r
\r
fig, ax = plt.subplots(figsize=(8, 6))\r
\r
# 1. Background Filled Contour of Decision Region\r
contour = ax.contourf(xx, yy, zz, levels=1, cmap='coolwarm', alpha=0.3)\r
ax.contour(xx, yy, zz, levels=[0.5], colors='#ef4444', linewidths=2.5, linestyles='--')\r
\r
# 2. Overlaid Sample Scatter Points\r
scatter = ax.scatter(\r
    x1, x2,\r
    c=y_labels,\r
    cmap='coolwarm',\r
    edgecolors='black',\r
    s=55,\r
    alpha=0.9\r
)\r
\r
ax.set_title("Non-Linear SVM / Neural Net Circular Decision Boundary", fontweight='bold', pad=12)\r
ax.set_xlabel("Feature $X_1$")\r
ax.set_ylabel("Feature $X_2$")\r
ax.set_aspect('equal')\r
ax.grid(True, linestyle=":", alpha=0.3)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ Decision boundary contourf plot with overlaid data scatter rendered.")\r
`,Se=`"""\r
=============================================================================\r
TOPIC 14: Worked Example 3: Scatter Plot of Features\r
Script 03: PCA Dimensionality Reduction Scatter (High-D to 2D)\r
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
section("1. Visualizing High-Dimensional Data via PCA Projection")\r
\r
np.random.seed(42)\r
n = 150\r
\r
# Simulating 10-dimensional feature space projected onto 2 Principal Components\r
pc1_benign = np.random.normal(-2.5, 1.2, n)\r
pc2_benign = np.random.normal(0.5, 1.0, n)\r
\r
pc1_malignant = np.random.normal(2.5, 1.5, n)\r
pc2_malignant = np.random.normal(-0.5, 1.3, n)\r
\r
fig, ax = plt.subplots(figsize=(9, 5.5))\r
\r
ax.scatter(pc1_benign, pc2_benign, color='#10b981', s=50, alpha=0.75, edgecolors='black', label='Benign Tumors (Class 0)')\r
ax.scatter(pc1_malignant, pc2_malignant, color='#f43f5e', s=50, alpha=0.75, edgecolors='black', marker='^', label='Malignant Tumors (Class 1)')\r
\r
# Annotating Explained Variance\r
ax.text(\r
    0.05, 0.92,\r
    "PCA Projection:\\nPC1 Explained Variance: 64.2%\\nPC2 Explained Variance: 21.8%\\nCumulative Information: 86.0%",\r
    transform=ax.transAxes,\r
    fontsize=9,\r
    bbox=dict(boxstyle='round', facecolor='#0f172a', edgecolor='#64748b')\r
)\r
\r
ax.set_title("Breast Cancer Dataset: 30 Features Projected onto 2D PCA Space", fontweight='bold', pad=12)\r
ax.set_xlabel("Principal Component 1 (64.2% Variance)")\r
ax.set_ylabel("Principal Component 2 (21.8% Variance)")\r
ax.set_aspect('equal')\r
ax.legend(loc='upper right')\r
ax.grid(True, linestyle=":", alpha=0.4)\r
\r
plt.tight_layout()\r
plt.close(fig)\r
\r
print("✓ PCA 2D projection scatter plot with explained variance metadata generated.")\r
`,ee=`MATPLOTLIB ESSENTIALS: TOPIC 14 NOTE\r
=============================================================================\r
TOPIC: Worked Example 3 - Machine Learning Feature Space & Decision Boundaries\r
MENTOR: Sukanta Hui | Coder & AccoTax (Barrackpore)\r
=============================================================================\r
\r
1. FEATURE EXPLORATION (EDA):\r
   - 2D scatter plots reveal pairwise linear vs non-linear relationships.\r
   - Iris dataset classic insight: Petal Length vs Petal Width linearly separates Iris Setosa completely from Versicolor and Virginica.\r
\r
2. DECISION BOUNDARY VISUALIZATION:\r
   - Recipe for plotting classifier decision surfaces in Matplotlib:\r
     1. Create 2D grid: \`xx, yy = np.meshgrid(np.linspace(x_min, x_max, 200), np.linspace(y_min, y_max, 200))\`\r
     2. Predict labels on grid: \`zz = model.predict(np.c_[xx.ravel(), yy.ravel()]).reshape(xx.shape)\`\r
     3. Draw background filled region: \`ax.contourf(xx, yy, zz, alpha=0.3, cmap='coolwarm')\`\r
     4. Draw separator boundary: \`ax.contour(xx, yy, zz, levels=[0.5], colors='red', linewidths=2)\`\r
     5. Overlay training samples: \`ax.scatter(X[:,0], X[:,1], c=y, cmap='coolwarm', edgecolors='k')\`\r
\r
3. PCA PROJECTIONS & DISTANCES:\r
   - High-dimensional datasets (e.g. 30 features in Breast Cancer) cannot be plotted directly.\r
   - PCA reduces features to PC1 and PC2.\r
   - Always set \`ax.set_aspect('equal')\` so that visual clustering distances match real mathematical orthogonal variance.\r
`,E=[{id:1,question:"What combination of Matplotlib functions is used to plot a 2D Machine Learning classification decision boundary with overlaid sample points?",options:["`ax.contourf(xx, yy, zz)` for background regions and `ax.scatter(X[:,0], X[:,1], c=y)` for points","`plt.pie()` and `plt.bar()`","`ax.plot()` only","`ax.hist2d()` and `ax.boxplot()`"],correctAnswer:0,explanation:"`ax.contourf` colors the 2D grid predicted by the ML model, and `ax.scatter` overlays the actual training/test data points on top."},{id:2,question:"When plotting 2D Principal Component Analysis (PCA) projections, what metadata should ideally be displayed on the axis labels or annotations?",options:["The Explained Variance Ratio of each Principal Component (e.g. PC1: 64.2%, PC2: 21.8%)","The model's random seed number","The CPU temperature","The file save path"],correctAnswer:0,explanation:"Including the explained variance ratio informs viewers how much of the original dataset's total information/spread is captured by each 2D axis."},{id:3,question:"In the famous Iris dataset, which pair of features achieves nearly 100% linear separation of Iris Setosa from the other two species?",options:["Petal Length vs Petal Width","Sepal Width vs Sepal Width","ID vs Index","Target vs Target"],correctAnswer:0,explanation:"Petal Length and Petal Width have completely distinct clusters for Iris Setosa (under 2.5 cm length) compared to Versicolor and Virginica."},{id:4,question:"Why is `np.meshgrid()` used prior to calling `ax.contourf()` for ML decision boundaries?",options:["To generate a dense 2D coordinate grid of evaluation points across the entire feature plane","To sort the data array alphabetically","To compress memory","To calculate standard deviation"],correctAnswer:0,explanation:"`np.meshgrid(x_range, y_range)` constructs 2D matrices of coordinates covering every pixel in the plot window so the classifier can predict labels at every grid coordinate."}];function Ne(){const[d,T]=l.useState("studio"),[c,A]=l.useState(1),[p,g]=l.useState(!1),[n,M]=l.useState("iris"),[m,v]=l.useState({}),[o,w]=l.useState(!1),x={1:{name:"01_multiclass_eda_scatter_matrix.py",code:ve,desc:"2D Multi-class feature separation, cluster boundaries, and separator lines (Iris dataset)"},2:{name:"02_decision_boundary_contour_scatter.py",code:ke,desc:"Decision boundary visualization using np.meshgrid, ax.contourf, and overlaid scatter points"},3:{name:"03_pca_feature_projection_scatter.py",code:Se,desc:"High-dimensional feature space reduction using PCA with explained variance metadata"}},j=t=>{navigator.clipboard.writeText(t),g(!0),setTimeout(()=>g(!1),2e3)},f=(t,s)=>{v(r=>({...r,[t]:s}))},y=()=>{let t=0;return E.forEach(s=>{m[s.id]===s.correctAnswer&&t++}),t};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-7xl mx-auto mb-8 bg-gradient-to-r from-pink-900/40 via-rose-900/30 to-indigo-900/40 border border-pink-700/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-pink-400 text-sm font-semibold tracking-wide uppercase mb-1",children:[e.jsx(R,{className:"w-4 h-4"})," Machine Learning Visual Foundations • Segment 009 Module 003"]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Topic 14: Worked Example 3 — Feature Scatter & Decision Boundaries"}),e.jsxs("p",{className:"text-slate-300 mt-2 text-base max-w-3xl",children:["End-to-end practical machine learning case study. Explore pairwise continuous feature separations (Iris EDA), generate non-linear classifier decision boundaries with ",e.jsx("code",{className:"text-pink-300 font-mono",children:"ax.contourf"})," and ",e.jsx("code",{className:"text-pink-300 font-mono",children:"np.meshgrid"}),", and project 30-dimensional clinical datasets onto 2D PCA manifolds."]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-3",children:[e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-pink-500/20 text-pink-300 border border-pink-500/30 flex items-center gap-1.5",children:[e.jsx(U,{className:"w-3.5 h-3.5"})," Case Study 03"]}),e.jsxs("span",{className:"px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5",children:[e.jsx(ne,{className:"w-3.5 h-3.5"})," Decision Contours & PCA"]})]})]}),e.jsxs("div",{className:"mt-6 bg-slate-900/70 border border-slate-700/50 rounded-xl p-4 flex items-start gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center font-bold text-white shrink-0 shadow-md",children:"SH"}),e.jsxs("div",{className:"text-sm",children:[e.jsx("span",{className:"font-semibold text-pink-300",children:"Sukanta Hui (Coder & AccoTax, Barrackpore):"}),e.jsxs("p",{className:"text-slate-300 mt-1",children:[`"When teaching Support Vector Machines (SVM) and Random Forests to Susmita and Debangshu, mathematical loss formulas alone don't build intuition. Generating 2D meshgrid contours with `,e.jsx("code",{className:"text-pink-300 font-mono",children:"ax.contourf()"}),' lets students visually watch how non-linear kernels bend decision boundaries around complex clusters!"']})]})]})]}),e.jsx("div",{className:"max-w-7xl mx-auto mb-6",children:e.jsx("div",{className:"flex border-b border-slate-800 space-x-2",children:[{id:"studio",label:"Interactive Feature & Boundary Studio",icon:U},{id:"lab",label:"Python Code Lab (3 Scripts)",icon:k},{id:"notes",label:"Revision Notes",icon:S},{id:"quiz",label:"MCQ Assessment",icon:N}].map(t=>{const s=t.icon;return e.jsxs("button",{onClick:()=>T(t.id),className:`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg ${d===t.id?"border-pink-500 text-pink-400 bg-pink-950/30":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"}`,children:[e.jsx(s,{className:"w-4 h-4"}),t.label]},t.id)})})}),e.jsxs("div",{className:"max-w-7xl mx-auto",children:[d==="studio"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx(O,{className:"text-pink-400 w-5 h-5"}),"Machine Learning EDA Scenarios"]}),e.jsx("div",{className:"space-y-2.5",children:[{id:"iris",title:"1. Iris 2D Feature Space EDA",desc:"Petal Length vs Width showing Setosa linear separation"},{id:"boundary",title:"2. Non-Linear Decision Contour",desc:"np.meshgrid + ax.contourf circular decision boundary"},{id:"pca",title:"3. PCA 2D Manifold Projection",desc:"30-Feature Breast Cancer dataset reduced to 2D"}].map(t=>e.jsxs("button",{onClick:()=>M(t.id),className:`w-full text-left p-3.5 rounded-xl border transition ${n===t.id?"border-pink-500 bg-pink-950/60 text-pink-200 ring-1 ring-pink-500 shadow-md":"border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-white text-xs",children:t.title}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:t.desc})]},t.id))}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300",children:[e.jsx("strong",{className:"text-pink-300 block mb-1",children:"Key Takeaway:"}),n==="iris"&&"Setosa (green) has petal length < 2.5cm, forming a 100% linearly separable cluster.",n==="boundary"&&"The red dashed line at contour level 0.5 marks the exact mathematical decision threshold between class 0 and 1.",n==="pca"&&"PC1 (64.2%) and PC2 (21.8%) together preserve 86.0% of the entire 30-dimensional variance."]})]}),e.jsxs("div",{className:"lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(B,{className:"w-4 h-4 text-pink-400"}),"Live Feature Space Visualizer"]}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-pink-300 border border-slate-800 uppercase",children:["Scenario: ",n]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex items-center justify-center",children:[n==="iris"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"50",y1:t,x2:"490",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"50",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"160",y1:"20",x2:"160",y2:"200",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"4,4"}),e.jsx("text",{x:"155",y:"35",fill:"#ef4444",fontSize:"8",textAnchor:"end",children:"Setosa Linear Boundary"}),[{x:75,y:185},{x:90,y:175},{x:105,y:180},{x:120,y:170},{x:135,y:182}].map((t,s)=>e.jsx("circle",{cx:t.x,cy:t.y,r:"5",fill:"#10b981",stroke:"#0f172a",strokeWidth:"1.2"},`s-${s}`)),[{x:230,y:130},{x:250,y:115},{x:270,y:125},{x:290,y:110},{x:310,y:120}].map((t,s)=>e.jsx("rect",{x:t.x-4,y:t.y-4,width:"8",height:"8",fill:"#0284c7",stroke:"#0f172a",strokeWidth:"1.2"},`v-${s}`)),[{x:360,y:80},{x:385,y:65},{x:410,y:75},{x:435,y:55},{x:460,y:65}].map((t,s)=>e.jsx("polygon",{points:`${t.x},${t.y-5} ${t.x-5},${t.y+4} ${t.x+5},${t.y+4}`,fill:"#ec4899",stroke:"#0f172a",strokeWidth:"1.2"},`vg-${s}`)),e.jsxs("g",{transform:"translate(320, 140)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"50",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("circle",{cx:"15",cy:"12",r:"4",fill:"#10b981"}),e.jsx("text",{x:"25",y:"15",fill:"#cbd5e1",fontSize:"8",children:"Setosa (Class 0)"}),e.jsx("rect",{x:"11",y:"22",width:"7",height:"7",fill:"#0284c7"}),e.jsx("text",{x:"25",y:"28",fill:"#cbd5e1",fontSize:"8",children:"Versicolor (Class 1)"}),e.jsx("polygon",{points:"15,35 11,43 19,43",fill:"#ec4899"}),e.jsx("text",{x:"25",y:"42",fill:"#cbd5e1",fontSize:"8",children:"Virginica (Class 2)"})]}),e.jsx("text",{x:"270",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Petal Length (cm)"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Petal Width (cm)"})]}),n==="boundary"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[e.jsx("circle",{cx:"260",cy:"125",r:"75",fill:"#3b82f6",opacity:"0.25"}),e.jsx("circle",{cx:"260",cy:"125",r:"75",fill:"none",stroke:"#ef4444",strokeWidth:"2.5",strokeDasharray:"5,5"}),[{x:240,y:110},{x:265,y:130},{x:280,y:105},{x:235,y:145},{x:270,y:150}].map((t,s)=>e.jsx("circle",{cx:t.x,cy:t.y,r:"5",fill:"#38bdf8",stroke:"#0f172a",strokeWidth:"1.2"},`in-${s}`)),[{x:140,y:60},{x:380,y:60},{x:130,y:190},{x:390,y:180},{x:430,y:120}].map((t,s)=>e.jsx("rect",{x:t.x-4,y:t.y-4,width:"8",height:"8",fill:"#f43f5e",stroke:"#0f172a",strokeWidth:"1.2"},`out-${s}`)),e.jsx("text",{x:"260",y:"235",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Feature X1"}),e.jsx("text",{x:"20",y:"125",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 125)",children:"Feature X2"})]}),n==="pca"&&e.jsxs("svg",{viewBox:"0 0 520 250",className:"w-full max-w-lg h-56",children:[[50,100,150,200].map(t=>e.jsx("line",{x1:"50",y1:t,x2:"490",y2:t,stroke:"#1e293b",strokeDasharray:"3,3"},t)),e.jsx("line",{x1:"50",y1:"200",x2:"490",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"20",x2:"50",y2:"200",stroke:"#64748b",strokeWidth:"1.5"}),[{x:120,y:90},{x:140,y:110},{x:160,y:80},{x:180,y:120},{x:200,y:100}].map((t,s)=>e.jsx("circle",{cx:t.x,cy:t.y,r:"5",fill:"#10b981",stroke:"#0f172a",strokeWidth:"1.2"},`b-${s}`)),[{x:330,y:140},{x:350,y:160},{x:370,y:130},{x:390,y:170},{x:410,y:150}].map((t,s)=>e.jsx("polygon",{points:`${t.x},${t.y-5} ${t.x-5},${t.y+4} ${t.x+5},${t.y+4}`,fill:"#f43f5e",stroke:"#0f172a",strokeWidth:"1.2"},`m-${s}`)),e.jsx("rect",{x:"70",y:"25",width:"200",height:"40",fill:"#0f172a",rx:"4",stroke:"#334155"}),e.jsx("text",{x:"80",y:"40",fill:"#f8fafc",fontSize:"8.5",fontWeight:"bold",children:"PC1: 64.2% | PC2: 21.8% Variance"}),e.jsx("text",{x:"80",y:"55",fill:"#10b981",fontSize:"8",children:"Preserved Total Info: 86.0%"}),e.jsx("text",{x:"270",y:"225",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",children:"Principal Component 1 (64.2%)"}),e.jsx("text",{x:"20",y:"110",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",transform:"rotate(-90 20 110)",children:"Principal Component 2 (21.8%)"})]})]})]}),e.jsxs("div",{className:"mt-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-400 text-[11px] mb-1 font-semibold flex items-center gap-1",children:[e.jsx(W,{className:"w-3.5 h-3.5 text-pink-400"}),"Python Matplotlib Code:"]}),e.jsx("pre",{className:"text-pink-300",children:n==="iris"?`ax.scatter(setosa_x, setosa_y, color='#10b981', label='Setosa')
ax.scatter(versi_x, versi_y, color='#0284c7', label='Versicolor')
ax.scatter(virg_x, virg_y, color='#ec4899', label='Virginica')
ax.axvline(2.5, color='r', linestyle='--', label='Setosa Boundary')
ax.legend()`:n==="boundary"?`ax.contourf(xx, yy, zz, levels=1, cmap='coolwarm', alpha=0.3)
ax.contour(xx, yy, zz, levels=[0.5], colors='red', linewidths=2.5)
ax.scatter(x1, x2, c=y_labels, cmap='coolwarm', edgecolors='black')`:`ax.scatter(pc1_benign, pc2_benign, color='#10b981', label='Benign')
ax.scatter(pc1_malignant, pc2_malignant, color='#f43f5e', label='Malignant')
ax.set_aspect('equal')`})]})]})]})}),d==="lab"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(k,{className:"text-pink-400 w-5 h-5"}),"Python Multi-Script Visualization Laboratory"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Explore Iris EDA scatter, classifier decision boundary contours, and PCA projections."})]}),e.jsx("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1",children:[1,2,3].map(t=>e.jsxs("button",{onClick:()=>A(t),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${c===t?"bg-pink-600 text-white shadow-md":"text-slate-400 hover:text-slate-200 hover:bg-slate-900"}`,children:["Script 0",t]},t))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-mono text-pink-400",children:x[c].name}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:x[c].desc})]}),e.jsxs("button",{onClick:()=>j(x[c].code),className:"self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]",children:x[c].code})})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(S,{className:"text-pink-400 w-5 h-5"}),"Case Study 3: Feature Space & Decision Boundary Notes"]}),e.jsxs("button",{onClick:()=>j(ee),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition",children:[p?e.jsx(_,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(C,{className:"w-3.5 h-3.5"}),p?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed",children:ee})]}),d==="quiz"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:[e.jsx(N,{className:"text-pink-400 w-5 h-5"}),"Knowledge Verification Quiz"]}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"Test your understanding of decision boundaries, contour plots, and PCA projections."})]}),o&&e.jsxs("div",{className:"px-4 py-2 rounded-xl bg-pink-950 border border-pink-500/40 text-pink-300 text-sm font-bold",children:["Score: ",y()," / ",E.length," (",Math.round(y()/E.length*100),"%)"]})]}),e.jsx("div",{className:"space-y-6",children:E.map((t,s)=>e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white mb-3",children:[s+1,". ",t.question]}),e.jsx("div",{className:"space-y-2",children:t.options.map((r,i)=>{const h=m[t.id]===i,b=t.correctAnswer===i;let a="border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700";return o?b?a="border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold":h&&!b&&(a="border-rose-500 bg-rose-950/40 text-rose-200"):h&&(a="border-pink-500 bg-pink-950/50 text-pink-200 ring-1 ring-pink-500"),e.jsx("button",{onClick:()=>!o&&f(t.id,i),className:`w-full text-left p-3 rounded-lg text-xs border transition-all ${a}`,children:r},i)})}),o&&e.jsxs("div",{className:"mt-3 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-pink-300",children:"Explanation:"})," ",t.explanation]})]},t.id))}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{v({}),w(!1)},className:"px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition",children:"Reset"}),e.jsx("button",{onClick:()=>w(!0),disabled:Object.keys(m).length<E.length,className:"px-5 py-2 rounded-lg text-xs font-semibold bg-pink-600 text-white hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-pink-600/30",children:"Submit Quiz"})]})]})]})]})}const De=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"}));export{Te as T,Ae as a,Me as b,Pe as c,De as d};
