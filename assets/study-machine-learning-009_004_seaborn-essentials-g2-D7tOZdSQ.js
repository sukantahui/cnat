import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{b4 as V,g as I,i as O,l as M,u as P,y as U,p as E,C as D,aU as ce,z as pe,$ as Y,k as J,aC as Z,ad as ee,x as xe,j as me}from"./vendor-icons-DglONwLN.js";const he=`"""\r
01_set_theme_styles.py\r
Title: Mastering Seaborn Theme Styles (darkgrid, whitegrid, dark, white, ticks)\r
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
    print("🎓 Seaborn Essentials Lab 01: The 5 Built-in Seaborn Styles")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # 5 standard styles:\r
    # 1. 'darkgrid' (default, grey bg with white grid lines)\r
    # 2. 'whitegrid' (clean white bg with grey grid lines - best for heavy data)\r
    # 3. 'dark' (solid grey background without grid)\r
    # 4. 'white' (pure white background without grid)\r
    # 5. 'ticks' (white background with explicit tick notches on axes)\r
\r
    styles = ["darkgrid", "whitegrid", "dark", "white", "ticks"]\r
    tips = sns.load_dataset("tips")\r
\r
    for st in styles:\r
        sns.set_theme(style=st)\r
        fig, ax = plt.subplots(figsize=(6, 3))\r
        sns.boxplot(data=tips, x="day", y="total_bill", ax=ax, palette="Set3")\r
        ax.set_title(f"sns.set_theme(style='{st}')")\r
        plt.tight_layout()\r
        print(f"✓ Rendered boxplot in style: '{st}'")\r
        plt.close(fig)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ue=`"""\r
02_plotting_contexts.py\r
Title: Scaling Visual Elements via Plotting Contexts (paper, notebook, talk, poster)\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 02: Plotting Contexts & Font Scaling")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # 4 built-in contexts scale font sizes, line widths, and marker sizes:\r
    # 1. 'paper' (smallest elements, for print research papers)\r
    # 2. 'notebook' (default standard size for screen/jupyter)\r
    # 3. 'talk' (enlarged elements for PowerPoint / conference slides)\r
    # 4. 'poster' (largest elements for conference posters)\r
\r
    contexts = ["paper", "notebook", "talk", "poster"]\r
\r
    for ctx in contexts:\r
        sns.set_theme(context=ctx, style="whitegrid")\r
        fig, ax = plt.subplots(figsize=(6, 3))\r
        sns.lineplot(x=[1, 2, 3, 4], y=[10, 25, 20, 40], ax=ax, lw=2.5)\r
        ax.set_title(f"Context: sns.set_theme(context='{ctx}')")\r
        plt.tight_layout()\r
        print(f"✓ Configured context: '{ctx}'")\r
        plt.close(fig)\r
\r
    # You can also pass font_scale to multiply base font sizes\r
    sns.set_theme(context="notebook", font_scale=1.2)\r
    print("✓ Configured custom font_scale=1.2")\r
\r
if __name__ == "__main__":\r
    main()\r
`,be=`"""\r
03_custom_color_palettes.py\r
Title: Color Palettes: Qualitative, Sequential, and Diverging Schemes\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Essentials Lab 03: Color Palette Taxonomy")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Mahima")\r
    print("=" * 65)\r
\r
    # 1. Qualitative Palettes (Unordered categorical classes)\r
    # e.g., 'deep', 'muted', 'pastel', 'bright', 'dark', 'colorblind', 'Set2'\r
    qual_palette = sns.color_palette("colorblind", 6)\r
    print(f"Qualitative 'colorblind' palette (6 colors): {qual_palette}")\r
\r
    # 2. Sequential Palettes (Low to high continuous values)\r
    # e.g., 'Blues', 'viridis', 'rocket', 'mako', 'crest', 'flare'\r
    seq_palette = sns.color_palette("mako", as_cmap=False)\r
    print(f"Sequential 'mako' palette: {len(seq_palette)} hex steps")\r
\r
    # 3. Diverging Palettes (Low vs High with neutral center 0)\r
    # e.g., 'coolwarm', 'vlag', 'icefire', 'Spectral'\r
    div_palette = sns.color_palette("vlag", as_cmap=False)\r
    print(f"Diverging 'vlag' palette: {len(div_palette)} steps")\r
\r
    # Custom color palette creation with sns.color_palette()\r
    custom = sns.color_palette(["#ec4899", "#3b82f6", "#10b981", "#f59e0b"])\r
    print("✓ Successfully generated custom brand color palette.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,te=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 10 - SEABORN THEMES AND STYLES\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. THE UNIFIED THEMING API: SNS.SET_THEME()\r
--------------------------------------------------------------------------------\r
In modern Seaborn (>= 0.11), themes are set using:\r
    sns.set_theme(\r
        context="notebook",  # 'paper', 'notebook', 'talk', 'poster'\r
        style="darkgrid",    # 'darkgrid', 'whitegrid', 'dark', 'white', 'ticks'\r
        palette="deep",      # 'deep', 'muted', 'pastel', 'bright', 'dark', 'colorblind'\r
        font="sans-serif",\r
        font_scale=1.0,\r
        rc=None              # Matplotlib rcParams dictionary override\r
    )\r
\r
2. THE 5 CORE STYLES:\r
--------------------------------------------------------------------------------\r
1. 'darkgrid' (default): Subtle grey background with white gridlines.\r
2. 'whitegrid': Clean white background with faint grey gridlines (best for dense plots).\r
3. 'dark': Solid grey background without grid lines.\r
4. 'white': Pure white background without grid lines.\r
5. 'ticks': White background with explicit tick marks on the axes.\r
\r
3. THE 4 PLOTTING CONTEXTS:\r
--------------------------------------------------------------------------------\r
Context scales font size, line thickness, and marker points:\r
- 'paper'   : Smallest scale (0.8x), optimized for multi-column printed papers.\r
- 'notebook': Standard 1.0x scale for laptop screens and Jupyter notebooks.\r
- 'talk'    : Enlarged 1.3x scale for presentation slide projectors.\r
- 'poster'  : Maximum 1.6x scale for large-format academic conference posters.\r
\r
4. REMOVING AXIS SPINES WITH SNS.DESPINE():\r
--------------------------------------------------------------------------------\r
\`sns.despine()\` removes the top and right spines from the figure:\r
    sns.despine(top=True, right=True, left=False, bottom=False, offset=10)\r
`,B=[{id:1,question:"Which of the following is NOT one of the 5 built-in style presets in Seaborn?",options:["darkgrid","whitegrid","neon_cyberpunk","ticks"],correctAnswer:2,explanation:"The 5 built-in Seaborn styles are 'darkgrid', 'whitegrid', 'dark', 'white', and 'ticks'."},{id:2,question:"Which plotting context in `sns.set_theme(context=...)` scales up fonts and lines the most for large presentation projection?",options:["paper","notebook","poster","thumbnail"],correctAnswer:2,explanation:"'poster' has the highest base scaling multiplier (followed by 'talk', 'notebook', and 'paper')."},{id:3,question:"What does the `sns.despine()` helper function accomplish?",options:["It deletes outlier data points","It removes the top and right enclosing axis spines from the plot","It turns the background completely transparent","It flips the X and Y axes"],correctAnswer:1,explanation:"`sns.despine()` strips away unnecessary top and right axis spine borders for a cleaner aesthetic."},{id:4,question:"Which palette in Seaborn is specifically curated to ensure high readability for colorblind individuals?",options:["colorblind","spectral_raw","mono_black","rainbow"],correctAnswer:0,explanation:"Seaborn provides the 'colorblind' palette specifically optimized to be distinguishable across color vision deficiencies."}],fe={deep:["#4c72b0","#dd8452","#55a868","#c44e52"],muted:["#4878d0","#ee854a","#6acc64","#d65f5f"],bright:["#023eff","#ff7c00","#1ac938","#e8000b"],colorblind:["#0173b2","#de8f05","#029e73","#d55e00"],pastel:["#a1c9f4","#ffb482","#8de5a1","#ff9f9b"]};function ge(){const[b,W]=o.useState("interactive"),[k,F]=o.useState(0),[y,N]=o.useState(!1),[p,z]=o.useState("darkgrid"),[u,$]=o.useState("notebook"),[g,T]=o.useState("deep"),[f,A]=o.useState(!0),[w,_]=o.useState({}),[j,S]=o.useState(!1),v=[{name:"01_set_theme_styles.py",code:he},{name:"02_plotting_contexts.py",code:ue},{name:"03_custom_color_palettes.py",code:be}],C=t=>{navigator.clipboard.writeText(t),N(!0),setTimeout(()=>N(!1),2e3)},x=(t,a)=>{j||_(i=>({...i,[t]:a}))},d=()=>{let t=0;return B.forEach(a=>{w[a.id]===a.correctAnswer&&t++}),t},r=(()=>{let t="#0f172a",a="#334155",i="#e2e8f0",h=!1;p==="darkgrid"?(t="#1e293b",a="#334155",i="#f8fafc"):p==="whitegrid"?(t="#ffffff",a="#e2e8f0",i="#0f172a"):p==="dark"?(t="#0f172a",a="transparent",i="#f8fafc"):p==="white"?(t="#ffffff",a="transparent",i="#0f172a"):p==="ticks"&&(t="#ffffff",a="transparent",i="#0f172a",h=!0);let m=11,l=7,c=2;return u==="paper"?(m=9,l=5,c=1.5):u==="notebook"?(m=11,l=7,c=2):u==="talk"?(m=13,l=9,c=3):u==="poster"&&(m=15,l=11,c=3.5),{bg:t,grid:a,text:i,hasTicks:h,fontScale:m,pointRadius:l,lineWidth:c}})(),s=fe[g];return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-purple-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(V,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 10"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Seaborn Themes and Styles"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Master publication-grade aesthetic styling with sns.set_theme(). Configure styles, plotting contexts, color palettes, and spine despining."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Theme Customizer Studio",icon:I},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:M},{id:"quiz",label:"Knowledge Check",icon:P}].map(t=>{const a=t.icon,i=b===t.id;return e.jsxs("button",{onClick:()=>W(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${i?"bg-purple-600 text-white shadow-lg shadow-purple-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(a,{className:"w-4 h-4"}),t.label]},t.id)})})]}),b==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-purple-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(U,{className:"w-4 h-4"}),e.jsx("span",{children:"Theme Configuration Controls"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Style Preset (style=...):"}),e.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:["darkgrid","whitegrid","dark","white","ticks"].map(t=>e.jsx("button",{onClick:()=>z(t),className:`px-2 py-1.5 rounded-lg text-xs font-mono transition-all ${p===t?"bg-purple-600 text-white border border-purple-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:t},t))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Plotting Context (context=...):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["paper","notebook","talk","poster"].map(t=>e.jsx("button",{onClick:()=>$(t),className:`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${u===t?"bg-purple-600 text-white border border-purple-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:t},t))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Color Palette (palette=...):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["deep","muted","bright","colorblind","pastel"].map(t=>e.jsx("button",{onClick:()=>T(t),className:`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${g===t?"bg-purple-600 text-white border border-purple-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:t},t))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"sns.despine() (Remove Top/Right Spines):"}),e.jsx("button",{onClick:()=>A(!f),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${f?"bg-purple-600 text-white":"bg-slate-800 text-slate-400"}`,children:f?"ON":"OFF"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-purple-400 font-semibold mb-1",children:"# Generated Code:"}),e.jsx("div",{className:"text-indigo-300",children:"sns.set_theme("}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:['style="',p,'",']}),e.jsxs("div",{className:"pl-3 text-cyan-300",children:['context="',u,'",']}),e.jsxs("div",{className:"pl-3 text-amber-300",children:['palette="',g,'"']}),e.jsx("div",{className:"text-indigo-300",children:")"}),f&&e.jsx("div",{className:"text-purple-300",children:"sns.despine()"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(V,{className:"w-4 h-4 text-purple-400"}),"Live Themed Figure Canvas"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:[p," • ",u]})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 flex justify-center items-center overflow-x-auto transition-colors duration-200",style:{backgroundColor:r.bg},children:e.jsxs("svg",{width:"490",height:"280",viewBox:"0 0 490 280",className:"max-w-full",children:[r.grid!=="transparent"&&e.jsxs(e.Fragment,{children:[[50,100,150,200,250].map(t=>e.jsx("line",{x1:"50",y1:t,x2:"450",y2:t,stroke:r.grid,strokeWidth:"1"},`hg-${t}`)),[60,150,240,330,420].map(t=>e.jsx("line",{x1:t,y1:"30",x2:t,y2:"250",stroke:r.grid,strokeWidth:"1"},`vg-${t}`))]}),e.jsx("line",{x1:"50",y1:"250",x2:"450",y2:"250",stroke:r.text,strokeWidth:r.lineWidth}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"250",stroke:r.text,strokeWidth:r.lineWidth}),!f&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"50",y1:"30",x2:"450",y2:"30",stroke:r.text,strokeWidth:r.lineWidth}),e.jsx("line",{x1:"450",y1:"30",x2:"450",y2:"250",stroke:r.text,strokeWidth:r.lineWidth})]}),r.hasTicks&&e.jsxs(e.Fragment,{children:[[60,150,240,330,420].map(t=>e.jsx("line",{x1:t,y1:"250",x2:t,y2:"256",stroke:r.text,strokeWidth:"1.5"},`tx-${t}`)),[50,100,150,200,250].map(t=>e.jsx("line",{x1:"44",y1:t,x2:"50",y2:t,stroke:r.text,strokeWidth:"1.5"},`ty-${t}`))]}),[{x:90,y:190,cat:0},{x:140,y:150,cat:0},{x:200,y:120,cat:1},{x:250,y:100,cat:1},{x:310,y:80,cat:2},{x:360,y:65,cat:2},{x:410,y:45,cat:3}].map((t,a)=>e.jsx("circle",{cx:t.x,cy:t.y,r:r.pointRadius,fill:s[t.cat],stroke:"#ffffff",strokeWidth:1.5,opacity:"0.9"},a)),e.jsx("path",{d:"M 90 190 Q 250 110, 410 45",fill:"none",stroke:s[0],strokeWidth:r.lineWidth}),e.jsxs("text",{x:"250",y:"272",fill:r.text,fontSize:r.fontScale,fontWeight:"600",textAnchor:"middle",children:["Context: ",u," (Scale: ",r.fontScale,"px)"]}),e.jsx("text",{x:"-140",y:"20",fill:r.text,fontSize:r.fontScale,fontWeight:"600",textAnchor:"middle",transform:"rotate(-90)",children:"Feature Metric (Y)"})]})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Active Palette:"}),e.jsx("div",{className:"flex gap-1.5",children:s.map((t,a)=>e.jsx("span",{className:"w-5 h-5 rounded-md border border-slate-700 shadow",style:{backgroundColor:t}},a))})]}),e.jsx("div",{className:"text-purple-300 font-mono",children:f?"despine: Clean uncluttered top/right":"despine=False: Enclosed box frame"})]})]})]}),b==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:v.map((t,a)=>e.jsx("button",{onClick:()=>F(a),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${k===a?"bg-purple-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},t.name))}),e.jsxs("button",{onClick:()=>C(v[k].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-purple-300 overflow-x-auto leading-relaxed max-h-[480px]",children:v[k].code})})]}),b==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-purple-400 font-semibold text-sm",children:[e.jsx(M,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 10 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>C(te),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:te})]}),b==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-purple-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 10 Knowledge Assessment (4 Questions)"})]}),j&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-semibold",children:["Score: ",d()," / ",B.length]})]}),e.jsx("div",{className:"space-y-6",children:B.map((t,a)=>{const i=w[t.id],h=i===t.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[a+1,". ",t.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:t.options.map((m,l)=>{const c=i===l;let L="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return j?l===t.correctAnswer?L="bg-emerald-950/70 border-emerald-500 text-emerald-300":c&&(L="bg-rose-950/70 border-rose-500 text-rose-300"):c&&(L="bg-purple-600/30 border-purple-500 text-purple-200"),e.jsx("button",{onClick:()=>x(t.id,l),className:`p-3 rounded-lg border text-left text-xs transition-all ${L}`,children:m},l)})}),j&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${h?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:h?"✓ Correct: ":"✗ Incorrect: "}),t.explanation]})]},t.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),S(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>S(!0),disabled:Object.keys(w).length<B.length,className:"px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-purple-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Re=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),ye=`"""\r
01_student_marks_boxplot.py\r
Title: Worked Example 1: Box Plot Analysis of Exam Marks by Gender\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
"""\r
\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
import pandas as pd\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Seaborn Worked Example 1: Student Marks Conditioning by Gender")\r
    print("   Instructor: Sukanta Hui | Location: Barrackpore")\r
    print("=" * 65)\r
\r
    # 1. Create Barrackpore student exam marks dataset\r
    np.random.seed(42)\r
    n = 60\r
    genders = np.random.choice(["Male", "Female"], size=n, p=[0.45, 0.55])\r
    \r
    # Female scores centered at 88 with std 7; Male scores centered at 82 with std 9\r
    scores = [\r
        int(np.clip(np.random.normal(88, 7), 50, 100)) if g == "Female" \r
        else int(np.clip(np.random.normal(82, 9), 50, 100)) \r
        for g in genders\r
    ]\r
\r
    df = pd.DataFrame({"Gender": genders, "ML_Marks": scores})\r
    \r
    print("\\nSummary Statistics Grouped by Gender:")\r
    print(df.groupby("Gender")["ML_Marks"].describe().round(2))\r
\r
    # 2. Render publication-ready boxplot\r
    sns.set_theme(style="whitegrid", palette="pastel")\r
    plt.figure(figsize=(7, 5))\r
    \r
    ax = sns.boxplot(\r
        data=df,\r
        x="Gender",\r
        y="ML_Marks",\r
        palette={"Male": "#38bdf8", "Female": "#f472b6"},\r
        width=0.45,\r
        boxprops=dict(alpha=0.85)\r
    )\r
\r
    plt.title("Barrackpore Batch: Machine Learning Exam Marks by Gender", fontsize=12, pad=12)\r
    plt.xlabel("Student Gender", fontsize=11)\r
    plt.ylabel("ML Exam Marks (/100)", fontsize=11)\r
    \r
    print("\\n✓ Successfully rendered Gender marks boxplot.")\r
    plt.tight_layout()\r
\r
if __name__ == "__main__":\r
    main()\r
`,je=`"""\r
02_gender_comparisons_palette.py\r
Title: Multi-track Conditioning: Gender x Track Nested Boxplot\r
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
    print("🎓 Seaborn Worked Example 1: Nested Category Split (Gender × Track)")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # 2-level categorical analysis: X is Track, Hue is Gender\r
    data = {\r
        "Track": ["Deep Learning", "Data Science", "Web ML"] * 20,\r
        "Gender": (["Male"] * 10 + ["Female"] * 10) * 3,\r
        "Marks": np.random.randint(65, 100, 60)\r
    }\r
    df = pd.DataFrame(data)\r
\r
    plt.figure(figsize=(9, 5))\r
    sns.boxplot(\r
        data=df,\r
        x="Track",\r
        y="Marks",\r
        hue="Gender",\r
        palette={"Male": "#60a5fa", "Female": "#f472b6"},\r
        showmeans=True, # Displays green mean marker\r
        meanprops={"marker": "^", "markerfacecolor": "white", "markeredgecolor": "black"}\r
    )\r
\r
    plt.title("Exam Marks by Track and Gender (with Mean Indicators ^)", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully created nested track-gender boxplot with mean markers.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,we=`"""\r
03_stripplot_overlay_box.py\r
Title: Hybrid Visualization: Overlaying Raw Points (stripplot) on Boxplots\r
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
    print("🎓 Seaborn Worked Example 1: Jittered Stripplot + Boxplot Hybrid")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Abhronila")\r
    print("=" * 65)\r
\r
    # Combining a Boxplot with a jittered Stripplot lets you see BOTH:\r
    # 1. Macro summary statistics (Q1, Median, Q3, Whiskers)\r
    # 2. Micro sample density (actual individual student dots)\r
\r
    np.random.seed(42)\r
    df = pd.DataFrame({\r
        "Gender": ["Male"] * 25 + ["Female"] * 30,\r
        "Marks": np.concatenate([np.random.normal(80, 8, 25), np.random.normal(87, 6, 30)])\r
    })\r
\r
    plt.figure(figsize=(7, 5))\r
    \r
    # Base Boxplot\r
    sns.boxplot(\r
        data=df,\r
        x="Gender",\r
        y="Marks",\r
        palette="pastel",\r
        fliersize=0 # Hide default fliers to prevent duplicate points\r
    )\r
\r
    # Overlay jittered Stripplot\r
    sns.stripplot(\r
        data=df,\r
        x="Gender",\r
        y="Marks",\r
        color="#0f172a",\r
        alpha=0.6,\r
        jitter=0.2,\r
        size=6\r
    )\r
\r
    plt.title("Student Marks by Gender with Raw Jittered Observations", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Successfully rendered Boxplot + Stripplot hybrid overlay.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,re=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 11 - WORKED EXAMPLE 1 (BOX PLOT BY GENDER)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. PROBLEM FORMULATION:\r
--------------------------------------------------------------------------------\r
We wish to compare the Machine Learning assessment test scores between Male \r
and Female students across cohorts in Barrackpore.\r
- Goal: Assess central tendency, spread (IQR), skewness, and extreme outlier marks.\r
\r
2. STEP-BY-STEP IMPLEMENTATION:\r
--------------------------------------------------------------------------------\r
Step 1: Ingest tabular DataFrame with columns: ['Gender', 'ML_Marks', 'Track'].\r
Step 2: Configure high-level theme: \`sns.set_theme(style="whitegrid")\`.\r
Step 3: Call \`sns.boxplot(data=df, x="Gender", y="ML_Marks", palette={"Male": "#38bdf8", "Female": "#f472b6"})\`.\r
Step 4: (Optional Pro Tip) Overlay individual observations using \`sns.stripplot(..., jitter=0.2, alpha=0.6)\`.\r
Step 5: Set titles, axis labels, and remove unnecessary spines via \`sns.despine()\`.\r
\r
3. READING THE 5-POINT SUMMARY:\r
--------------------------------------------------------------------------------\r
- Upper Whisker : Q3 + 1.5 * IQR (or maximum non-outlier score)\r
- Q3 (75th percentile) : Upper edge of box (75% of cohort scored below this)\r
- Median (50th percentile) : Solid horizontal line inside the box\r
- Q1 (25th percentile) : Lower edge of box (25% of cohort scored below this)\r
- Lower Whisker : Q1 - 1.5 * IQR\r
- Outliers (Fliers) : Isolated points beyond whiskers.\r
`,R=[{id:1,question:"Why is `fliersize=0` recommended when overlaying `sns.stripplot()` on top of `sns.boxplot()`?",options:["To avoid plotting outlier points twice (once as a boxplot flier and once as a stripplot dot)","Because fliersize crashed Python in older versions","To remove all outliers from the DataFrame entirely","To force all points to be identical in color"],correctAnswer:0,explanation:"Setting `fliersize=0` on the boxplot hides its built-in outlier markers so they are not drawn twice when `sns.stripplot()` overlays all raw points."},{id:2,question:"What parameter in `sns.stripplot()` spreads overlapping points horizontally to make density visible?",options:["spread=True","jitter=0.2 (or jitter=True)","dodge_points=True","horizontal_noise=True"],correctAnswer:1,explanation:"`jitter` adds subtle random horizontal displacement to separate crowded points."},{id:3,question:"In a boxplot of marks, what does the solid line located inside the colored rectangular box indicate?",options:["The Mode","The 50th Percentile (Median)","The Standard Deviation","The Maximum mark"],correctAnswer:1,explanation:"The interior line inside a boxplot represents the sample Median (Q2 / 50th percentile)."},{id:4,question:"How do you pass a custom dictionary mapping 'Male' to blue and 'Female' to pink in `sns.boxplot()`?",options:["palette={'Male': '#38bdf8', 'Female': '#f472b6'}","colors='Male:blue, Female:pink'","hue_color={'Male': 'blue', 'Female': 'pink'}","map_gender={'Male': '#38bdf8'}"],correctAnswer:0,explanation:"The `palette` argument accepts a dictionary where keys are category strings and values are hex color codes."}],ke=[{name:"Debangshu",score:88,jitter:-12},{name:"Swadeep",score:72,jitter:14},{name:"Sachin",score:79,jitter:-6},{name:"Suman",score:84,jitter:10},{name:"Rohan",score:92,jitter:-18},{name:"Aritra",score:62,jitter:6}],ve=[{name:"Susmita",score:95,jitter:12},{name:"Tuhina",score:91,jitter:-14},{name:"Mahima",score:98,jitter:8},{name:"Abhronila",score:84,jitter:-8},{name:"Pooja",score:87,jitter:15},{name:"Riya",score:93,jitter:-10}],se={Male:{min:70,q1:76,median:82,mean:80.5,q3:88,max:94,outliers:[62],color:"#38bdf8"},Female:{min:80,q1:85,median:91,mean:91.3,q3:95,max:99,color:"#f472b6"}};function Ne(){const[b,W]=o.useState("interactive"),[k,F]=o.useState(0),[y,N]=o.useState(!1),[p,z]=o.useState(!0),[u,$]=o.useState(!0),[g,T]=o.useState(null),[f,A]=o.useState({}),[w,_]=o.useState(!1),j=[{name:"01_student_marks_boxplot.py",code:ye},{name:"02_gender_comparisons_palette.py",code:je},{name:"03_stripplot_overlay_box.py",code:we}],S=x=>{navigator.clipboard.writeText(x),N(!0),setTimeout(()=>N(!1),2e3)},v=(x,d)=>{w||A(n=>({...n,[x]:d}))},C=()=>{let x=0;return R.forEach(d=>{f[d.id]===d.correctAnswer&&x++}),x};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ce,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 11 (Worked Example 1)"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Worked Example 1: Box Plot of Marks by Gender"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"End-to-end practical case study. Compare examination mark distributions conditioned on gender with custom palettes, stripplot overlays, and mean markers."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Case Studio",icon:I},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:M},{id:"quiz",label:"Knowledge Check",icon:P}].map(x=>{const d=x.icon,n=b===x.id;return e.jsxs("button",{onClick:()=>W(x.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${n?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(d,{className:"w-4 h-4"}),x.label]},x.id)})})]}),b==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(U,{className:"w-4 h-4"}),e.jsx("span",{children:"Visual Enhancements"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Overlay Raw Points (stripplot):"}),e.jsx("button",{onClick:()=>z(!p),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${p?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400"}`,children:p?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Show Mean Indicator (showmeans=True):"}),e.jsx("button",{onClick:()=>$(!u),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${u?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400"}`,children:u?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400",children:"Statistical Summary:"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-sky-900/50 space-y-1",children:[e.jsx("span",{className:"text-sky-400 font-bold",children:"Male (n=25)"}),e.jsx("div",{children:"Median: 82"}),e.jsx("div",{children:"Mean: 80.5"}),e.jsx("div",{children:"IQR: [76 - 88]"}),e.jsx("div",{className:"text-rose-400",children:"Outlier: 62"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-pink-900/50 space-y-1",children:[e.jsx("span",{className:"text-pink-400 font-bold",children:"Female (n=30)"}),e.jsx("div",{children:"Median: 91"}),e.jsx("div",{children:"Mean: 91.3"}),e.jsx("div",{children:"IQR: [85 - 95]"}),e.jsx("div",{className:"text-emerald-400",children:"Outliers: None"})]})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-cyan-400 font-semibold mb-1",children:"# Python Code:"}),e.jsx("div",{className:"text-indigo-300",children:"sns.boxplot("}),e.jsx("div",{className:"pl-3 text-slate-400",children:'data=df, x="Gender", y="ML_Marks",'}),e.jsxs("div",{className:"pl-3 text-cyan-300",children:["palette=","{","'Male': '#38bdf8', 'Female': '#f472b6'","}",","]}),e.jsxs("div",{className:"pl-3 text-amber-300",children:["showmeans=",u?"True":"False"]}),e.jsx("div",{className:"text-indigo-300",children:")"}),p&&e.jsx("div",{className:"text-emerald-300 pt-1",children:'sns.stripplot(data=df, x="Gender", y="ML_Marks", color="#0f172a", jitter=0.2)'})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(pe,{className:"w-4 h-4 text-cyan-400"}),"Barrackpore Cohort: ML Exam Marks Conditioning"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Boxplot + Stripplot"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"480",height:"280",viewBox:"0 0 480 280",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"50",x2:"450",y2:"50",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"110",x2:"450",y2:"110",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"170",x2:"450",y2:"170",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"230",x2:"450",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"234",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"50"}),e.jsx("text",{x:"40",y:"174",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"65"}),e.jsx("text",{x:"40",y:"114",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"80"}),e.jsx("text",{x:"40",y:"54",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"100"}),(()=>{const d=se.Male,n=230-(d.min-50)/50*180,r=230-(d.max-50)/50*180,s=230-(d.q1-50)/50*180,t=230-(d.q3-50)/50*180,a=230-(d.median-50)/50*180,i=230-(d.mean-50)/50*180;return e.jsxs("g",{children:[e.jsx("line",{x1:160,y1:r,x2:160,y2:n,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:145,y1:r,x2:175,y2:r,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:145,y1:n,x2:175,y2:n,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("rect",{x:125,y:t,width:"70",height:s-t,fill:d.color,opacity:"0.8",stroke:"#ffffff",strokeWidth:"1.5",rx:"3"}),e.jsx("line",{x1:125,y1:a,x2:195,y2:a,stroke:"#ffffff",strokeWidth:"3"}),u&&e.jsx("polygon",{points:`160,${i-5} 155,${i+4} 165,${i+4}`,fill:"#ffffff",stroke:"#0f172a",strokeWidth:"1"}),d.outliers.map((h,m)=>{const l=230-(h-50)/50*180;return e.jsx("circle",{cx:160,cy:l,r:"4",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"1.5"},m)}),p&&ke.map((h,m)=>{const l=230-(h.score-50)/50*180,c=160+h.jitter;return e.jsx("circle",{cx:c,cy:l,r:"4.5",fill:"#0f172a",stroke:"#ffffff",strokeWidth:"1.5",opacity:"0.9",className:"cursor-pointer",onMouseEnter:()=>T({name:h.name,gender:"Male",score:h.score}),onMouseLeave:()=>T(null)},m)}),e.jsx("text",{x:160,y:"255",fill:"#e2e8f0",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Male"})]},"MaleBox")})(),(()=>{const d=se.Female,n=230-(d.min-50)/50*180,r=230-(d.max-50)/50*180,s=230-(d.q1-50)/50*180,t=230-(d.q3-50)/50*180,a=230-(d.median-50)/50*180,i=230-(d.mean-50)/50*180;return e.jsxs("g",{children:[e.jsx("line",{x1:330,y1:r,x2:330,y2:n,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:315,y1:r,x2:345,y2:r,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("line",{x1:315,y1:n,x2:345,y2:n,stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("rect",{x:295,y:t,width:"70",height:s-t,fill:d.color,opacity:"0.8",stroke:"#ffffff",strokeWidth:"1.5",rx:"3"}),e.jsx("line",{x1:295,y1:a,x2:365,y2:a,stroke:"#ffffff",strokeWidth:"3"}),u&&e.jsx("polygon",{points:`330,${i-5} 325,${i+4} 335,${i+4}`,fill:"#ffffff",stroke:"#0f172a",strokeWidth:"1"}),p&&ve.map((h,m)=>{const l=230-(h.score-50)/50*180,c=330+h.jitter;return e.jsx("circle",{cx:c,cy:l,r:"4.5",fill:"#0f172a",stroke:"#ffffff",strokeWidth:"1.5",opacity:"0.9",className:"cursor-pointer",onMouseEnter:()=>T({name:h.name,gender:"Female",score:h.score}),onMouseLeave:()=>T(null)},m)}),e.jsx("text",{x:330,y:"255",fill:"#e2e8f0",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"Female"})]},"FemaleBox")})()]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[g?e.jsxs("span",{className:"text-cyan-300 font-mono font-bold",children:["🎓 Student: ",g.name," (",g.gender,") • Score = ",g.score,"/100"]}):e.jsx("span",{className:"text-slate-500 italic",children:"Hover any jittered student dot to inspect individual test score"}),e.jsx("span",{className:"font-mono text-slate-400",children:"Total: 55 Students"})]})]})]}),b==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:j.map((x,d)=>e.jsx("button",{onClick:()=>F(d),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${k===d?"bg-cyan-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:x.name},x.name))}),e.jsxs("button",{onClick:()=>S(j[k].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-[480px]",children:j[k].code})})]}),b==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-sm",children:[e.jsx(M,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 11 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>S(re),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:re})]}),b==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 11 Knowledge Assessment (4 Questions)"})]}),w&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold",children:["Score: ",C()," / ",R.length]})]}),e.jsx("div",{className:"space-y-6",children:R.map((x,d)=>{const n=f[x.id],r=n===x.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[d+1,". ",x.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:x.options.map((s,t)=>{const a=n===t;let i="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return w?t===x.correctAnswer?i="bg-emerald-950/70 border-emerald-500 text-emerald-300":a&&(i="bg-rose-950/70 border-rose-500 text-rose-300"):a&&(i="bg-cyan-600/30 border-cyan-500 text-cyan-200"),e.jsx("button",{onClick:()=>v(x.id,t),className:`p-3 rounded-lg border text-left text-xs transition-all ${i}`,children:s},t)})}),w&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${r?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:r?"✓ Correct: ":"✗ Incorrect: "}),x.explanation]})]},x.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{A({}),_(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>_(!0),disabled:Object.keys(f).length<R.length,className:"px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-cyan-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const He=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})),Se=`"""\r
01_ml_feature_correlations.py\r
Title: Worked Example 2: Complete ML Feature Correlation Heatmap Pipeline\r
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
    print("🎓 Seaborn Worked Example 2: Production Correlation Analysis")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Abhronila")\r
    print("=" * 65)\r
\r
    # 1. Simulate California / Barrackpore Housing Features\r
    np.random.seed(42)\r
    n = 100\r
    sqft = np.random.uniform(700, 3200, n)\r
    rooms = np.round(sqft / 450 + np.random.normal(0, 0.4, n))\r
    dist_metro = np.random.uniform(0.5, 15.0, n) # km from Barrackpore station\r
    age = np.random.uniform(1, 35, n)\r
    price_lakhs = (sqft * 0.045 + rooms * 3.5 - dist_metro * 1.8 - age * 0.4 + np.random.normal(0, 5, n))\r
\r
    df = pd.DataFrame({\r
        "Area_SqFt": sqft,\r
        "Rooms": rooms,\r
        "Metro_Dist_KM": dist_metro,\r
        "Property_Age": age,\r
        "Price_Lakhs": price_lakhs\r
    })\r
\r
    # 2. Compute Pearson correlation matrix\r
    corr = df.corr(numeric_only=True)\r
    print("\\nCorrelation Matrix:")\r
    print(corr.round(2))\r
\r
    # 3. Mask upper triangle for clean EDA report\r
    mask = np.triu(np.ones_like(corr, dtype=bool))\r
\r
    # 4. Render diverging heatmap\r
    sns.set_theme(style="white")\r
    plt.figure(figsize=(7, 6))\r
    \r
    sns.heatmap(\r
        corr,\r
        mask=mask,\r
        annot=True,\r
        fmt=".2f",\r
        cmap="coolwarm",\r
        vmin=-1,\r
        vmax=1,\r
        center=0,\r
        square=True,\r
        linewidths=1.5,\r
        cbar_kws={"shrink": 0.8, "label": "Pearson Correlation (r)"}\r
    )\r
\r
    plt.title("Housing Dataset: Feature Multicollinearity & Price Predictors", fontsize=12, pad=12)\r
    plt.tight_layout()\r
    print("✓ Successfully created production-grade feature correlation heatmap.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,_e=`"""\r
02_filtered_correlations_heatmap.py\r
Title: Filtering Strong Predictive Features (|r| > 0.5) with sns.heatmap\r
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
    print("🎓 Seaborn Worked Example 2: Target-Centric Filtered Correlation")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # In high-dimensional datasets (e.g. 50+ features),\r
    # inspecting all pairwise cells is overwhelming.\r
    # We filter features having correlation with target > 0.5:\r
\r
    iris = sns.load_dataset("iris")\r
    corr = iris.corr(numeric_only=True)\r
\r
    # Let's rank features by correlation with petal length\r
    target_rank = corr[["petal_length"]].sort_values(by="petal_length", ascending=False)\r
    print("\\nFeature Correlation with 'petal_length':")\r
    print(target_rank)\r
\r
    plt.figure(figsize=(4, 5))\r
    sns.heatmap(\r
        target_rank,\r
        annot=True,\r
        fmt=".3f",\r
        cmap="mako",\r
        vmin=-1,\r
        vmax=1,\r
        center=0,\r
        linewidths=1.2\r
    )\r
\r
    plt.title("Target Ranking: petal_length", fontsize=11)\r
    plt.tight_layout()\r
    print("✓ Successfully created filtered target correlation strip.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ce=`"""\r
03_multicollinearity_analysis.py\r
Title: Automated Multicollinearity Drop Advice from Correlation Heatmaps\r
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
    print("🎓 Seaborn Worked Example 2: Multicollinearity Detection Algorithm")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Swadeep")\r
    print("=" * 65)\r
\r
    # If correlation between two predictors is > 0.85, they supply redundant signal\r
    # and inflate Variance Inflation Factor (VIF).\r
\r
    data = {\r
        "x1_temp_c": [20, 25, 30, 35, 40],\r
        "x2_temp_f": [68, 77, 86, 95, 104], # Perfect collinearity with x1 (r = 1.0)\r
        "x3_humidity": [80, 70, 60, 50, 40],\r
        "y_icecream_sales": [100, 150, 220, 290, 360]\r
    }\r
    df = pd.DataFrame(data)\r
\r
    corr = df.corr()\r
    print("Correlation matrix with collinear features:")\r
    print(corr.round(2))\r
\r
    # Automated check:\r
    redundant_pairs = []\r
    cols = corr.columns\r
    for i in range(len(cols)):\r
        for j in range(i + 1, len(cols)):\r
            if abs(corr.iloc[i, j]) > 0.90 and "y_icecream_sales" not in [cols[i], cols[j]]:\r
                redundant_pairs.append((cols[i], cols[j], corr.iloc[i, j]))\r
\r
    print("\\n🚨 Multicollinearity Detected:")\r
    for f1, f2, val in redundant_pairs:\r
        print(f"   • High redundancy between '{f1}' and '{f2}' (r = {val:.2f}) -> Drop one before ML modeling!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ne=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 12 - WORKED EXAMPLE 2 (FEATURE CORRELATION HEATMAP)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. COMPLETE WORKED EXAMPLE RECIPE:\r
--------------------------------------------------------------------------------\r
Task: Prepare a feature correlation heatmap for a housing price prediction dataset.\r
\r
Recipe:\r
1. Load dataset: \`df = pd.read_csv(...)\`\r
2. Compute Pearson matrix: \`corr = df.corr(numeric_only=True)\`\r
3. Create upper mask: \`mask = np.triu(np.ones_like(corr, dtype=bool))\`\r
4. Setup canvas: \`plt.figure(figsize=(8, 6))\`\r
5. Render heatmap:\r
   sns.heatmap(\r
       corr,\r
       mask=mask,\r
       annot=True,\r
       fmt=".2f",\r
       cmap="coolwarm",\r
       vmin=-1,\r
       vmax=1,\r
       center=0,\r
       square=True,\r
       linewidths=1.0,\r
       cbar_kws={"label": "Pearson r"}\r
   )\r
6. Add title and labels: \`plt.title("Housing Dataset: Feature Correlations")\`\r
\r
2. INTERPRETING MACHINE LEARNING CORRELATIONS:\r
--------------------------------------------------------------------------------\r
- Positive Correlations with Target (r > +0.6):\r
  Features like \`Area_SqFt\` and \`Rooms\` have high predictive value. Keep them!\r
- Negative Correlations with Target (r < -0.4):\r
  Features like \`Metro_Dist_KM\` and \`Property_Age\` naturally decrease price. Keep them!\r
- Multicollinear Independent Pairs (r(X1, X2) > 0.85):\r
  If \`Area_SqFt\` and \`Rooms\` correlate at r = 0.92, they provide duplicate variance.\r
  Consider dropping one or applying PCA to prevent unstable regression beta coefficients.\r
`,H=[{id:1,question:"In a real estate pricing dataset, if `Area_SqFt` and `Room_Count` show r = 0.94, what problem does this introduce into Linear Regression?",options:["Overfitting due to high Multicollinearity and inflated coefficient variance","Gradient explosion in Pandas","Underfitting","Categorical label imbalance"],correctAnswer:0,explanation:"A correlation of 0.94 between independent variables causes severe multicollinearity, leading to unstable and unreliable regression beta coefficients."},{id:2,question:"Why do data scientists rank features by `corr[['Target_Variable']].sort_values()` during preprocessing?",options:["To quickly select top features with strong positive/negative linear relationships to the target","To convert numbers to text strings","To delete missing NaN rows","To invert the matrix"],correctAnswer:0,explanation:"Sorting the single-column correlation against the target acts as a fast heuristic for filter-based feature selection."},{id:3,question:"Which parameter in `sns.heatmap()` shrinks or adds custom labels to the colorbar scale?",options:["cbar_kws={'shrink': 0.8, 'label': 'Pearson r'}","scale_bar={'size': 'small'}","colorbar_options={'shrink': 0.8}","legend_custom={'label': 'Pearson r'}"],correctAnswer:0,explanation:"`cbar_kws` is a dictionary that passes keyword arguments (like shrink, label, orientation) directly to the underlying Matplotlib colorbar."},{id:4,question:"In `df.corr(numeric_only=True)`, what error does `numeric_only=True` prevent in newer Pandas versions (>= 2.0)?",options:["TypeError when the DataFrame contains string/object columns that cannot be converted to floats","Memory leak errors","Network connection timeouts","Infinite recursion errors"],correctAnswer:0,explanation:"In Pandas 2.0+, `numeric_only=True` ensures string/categorical columns are cleanly bypassed without throwing a TypeError."}],G=["Area_SqFt","Rooms","Metro_KM","Age","Price"],Te=[[1,.91,-.42,-.15,.88],[.91,1,-.38,-.12,.82],[-.42,-.38,1,.05,-.58],[-.15,-.12,.05,1,-.34],[.88,.82,-.58,-.34,1]];function Ae(){const[b,W]=o.useState("interactive"),[k,F]=o.useState(0),[y,N]=o.useState(!1),[p,z]=o.useState(!0),[u,$]=o.useState(.85),[g,T]=o.useState(!1),[f,A]=o.useState(null),[w,_]=o.useState({}),[j,S]=o.useState(!1),v=[{name:"01_ml_feature_correlations.py",code:Se},{name:"02_filtered_correlations_heatmap.py",code:_e},{name:"03_multicollinearity_analysis.py",code:Ce}],C=r=>{navigator.clipboard.writeText(r),N(!0),setTimeout(()=>N(!1),2e3)},x=(r,s)=>{j||_(t=>({...t,[r]:s}))},d=()=>{let r=0;return H.forEach(s=>{w[s.id]===s.correctAnswer&&r++}),r},n=r=>{if(r>=0){const s=Math.round(239*r+50*(1-r)),t=Math.round(68*(1-r)+50*(1-r)),a=Math.round(68*(1-r)+50*(1-r));return`rgb(${s}, ${t}, ${a})`}else{const s=Math.abs(r),t=Math.round(59*(1-s)+50*(1-s)),a=Math.round(130*(1-s)+50*(1-s)),i=Math.round(246*s+50*(1-s));return`rgb(${t}, ${a}, ${i})`}};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-red-950 via-slate-900 to-indigo-950 border border-red-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-red-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-red-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(Y,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 12 (Worked Example 2)"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Worked Example 2: Heatmap of Feature Correlations"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"End-to-end Machine Learning feature correlation case study on a Real Estate Price dataset. Diagnose collinear pairs and select top predictive indicators."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Correlation Case Studio",icon:I},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:M},{id:"quiz",label:"Knowledge Check",icon:P}].map(r=>{const s=r.icon,t=b===r.id;return e.jsxs("button",{onClick:()=>W(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${t?"bg-red-600 text-white shadow-lg shadow-red-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(s,{className:"w-4 h-4"}),r.label]},r.id)})})]}),b==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-red-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(U,{className:"w-4 h-4"}),e.jsx("span",{children:"Feature Selection & Masking"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Mask Upper Triangle (np.triu):"}),e.jsx("button",{onClick:()=>z(!p),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${p?"bg-red-600 text-white":"bg-slate-800 text-slate-400"}`,children:p?"ON":"OFF"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"Highlight Target Feature ('Price'):"}),e.jsx("button",{onClick:()=>T(!g),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${g?"bg-red-600 text-white":"bg-slate-800 text-slate-400"}`,children:g?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsxs("span",{className:"text-slate-300 flex items-center gap-1",children:[e.jsx(J,{className:"w-3.5 h-3.5 text-amber-400"}),"Collinearity Alert (|r| >):"]}),e.jsx("span",{className:"font-mono text-amber-400",children:u.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.75",max:"0.95",step:"0.05",value:u,onChange:r=>$(Number(r.target.value)),className:"w-full accent-amber-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5",children:[e.jsxs("div",{className:"text-amber-400 font-bold flex items-center gap-1.5",children:[e.jsx(J,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"ML Diagnostic Engine:"})]}),e.jsxs("p",{className:"text-slate-300",children:["• ",e.jsx("span",{className:"text-rose-400 font-bold",children:"Area_SqFt ↔ Rooms (r = 0.91)"}),": High collinearity! Dropping 'Rooms' prevents coefficient variance inflation."]}),e.jsxs("p",{className:"text-emerald-300",children:["• ",e.jsx("span",{className:"font-bold",children:"Price Predictors"}),": Area (+0.88) & Metro Distance (-0.58) provide strong linear signals."]})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(Y,{className:"w-4 h-4 text-red-400"}),"Housing Price Dataset Feature Correlation Matrix"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"5 Continuous Features"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"490",height:"290",viewBox:"0 0 490 290",className:"max-w-full",children:[G.map((r,s)=>e.jsx("text",{x:110+s*62+31,y:"25",fill:g&&r==="Price"?"#fbbf24":"#e2e8f0",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:r},r)),G.map((r,s)=>e.jsxs("g",{children:[e.jsx("text",{x:"95",y:45+s*45+26,fill:g&&r==="Price"?"#fbbf24":"#cbd5e1",fontSize:"10",fontWeight:"600",textAnchor:"end",children:r}),Te[s].map((t,a)=>{if(p&&a>s)return null;const h=110+a*62,m=45+s*45,l=n(t),c=Math.abs(t)>=u&&s!==a&&r!=="Price"&&G[a]!=="Price",L=f&&f.row===s&&f.col===a;return e.jsxs("g",{className:"cursor-pointer",onMouseEnter:()=>A({f1:r,f2:G[a],r:t,isCollinear:c,row:s,col:a}),onMouseLeave:()=>A(null),children:[e.jsx("rect",{x:h+1,y:m+1,width:60,height:43,fill:l,stroke:c?"#f59e0b":L?"#ffffff":"#0f172a",strokeWidth:c?2.5:L?2:1,rx:"2"}),e.jsx("text",{x:h+31,y:m+26,fill:"#ffffff",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:t.toFixed(2)})]},`${s}-${a}`)})]},r)),e.jsxs("g",{transform:"translate(435, 45)",children:[e.jsx("rect",{x:"0",y:"0",width:"16",height:"225",fill:"url(#houseGrad)",rx:"2",stroke:"#475569",strokeWidth:"1"}),e.jsx("text",{x:"22",y:"10",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"+1.0"}),e.jsx("text",{x:"22",y:"115",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"0.0"}),e.jsx("text",{x:"22",y:"225",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"-1.0"})]}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"houseGrad",x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:n(1)}),e.jsx("stop",{offset:"50%",stopColor:n(0)}),e.jsx("stop",{offset:"100%",stopColor:n(-1)})]})})]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[f?e.jsxs("span",{className:"text-red-300 font-mono font-bold",children:["🔍 ",f.f1," ↔ ",f.f2," : r = ",f.r.toFixed(2)," ",f.isCollinear&&"⚠ Multicollinear Pair!"]}):e.jsx("span",{className:"text-slate-500 italic",children:"Hover any tile to inspect feature association"}),e.jsx("span",{className:"font-mono text-slate-400",children:"Dataset: Barrackpore Real Estate"})]})]})]}),b==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:v.map((r,s)=>e.jsx("button",{onClick:()=>F(s),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${k===s?"bg-red-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:r.name},r.name))}),e.jsxs("button",{onClick:()=>C(v[k].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-red-300 overflow-x-auto leading-relaxed max-h-[480px]",children:v[k].code})})]}),b==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-red-400 font-semibold text-sm",children:[e.jsx(M,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 12 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>C(ne),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ne})]}),b==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-red-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 12 Knowledge Assessment (4 Questions)"})]}),j&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-semibold",children:["Score: ",d()," / ",H.length]})]}),e.jsx("div",{className:"space-y-6",children:H.map((r,s)=>{const t=w[r.id],a=t===r.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[s+1,". ",r.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:r.options.map((i,h)=>{const m=t===h;let l="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return j?h===r.correctAnswer?l="bg-emerald-950/70 border-emerald-500 text-emerald-300":m&&(l="bg-rose-950/70 border-rose-500 text-rose-300"):m&&(l="bg-red-600/30 border-red-500 text-red-200"),e.jsx("button",{onClick:()=>x(r.id,h),className:`p-3 rounded-lg border text-left text-xs transition-all ${l}`,children:i},h)})}),j&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${a?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:a?"✓ Correct: ":"✗ Incorrect: "}),r.explanation]})]},r.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),S(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>S(!0),disabled:Object.keys(w).length<H.length,className:"px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-red-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Ge=Object.freeze(Object.defineProperty({__proto__:null,default:Ae},Symbol.toStringTag,{value:"Module"})),Me=`"""\r
01_small_dataset_pairplot.py\r
Title: Worked Example 3: End-to-End Pairplot Analysis on Small Student Dataset\r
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
    print("🎓 Seaborn Worked Example 3: Pairplot Pipeline for Student Cohort")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # 1. Create a clean small multi-feature dataset\r
    data = {\r
        "Study_Hours": [14, 16, 8, 13, 10, 15, 11, 7, 18, 12],\r
        "Coding_Projects": [5, 6, 2, 4, 3, 5, 4, 2, 7, 4],\r
        "Quiz_Score": [88, 94, 68, 85, 75, 92, 80, 65, 98, 82],\r
        "Final_Exam": [92, 96, 72, 89, 78, 95, 85, 70, 99, 84],\r
        "Track": ["DL", "DS", "Web", "DS", "Web", "DL", "DS", "Web", "DL", "DS"]\r
    }\r
    df = pd.DataFrame(data)\r
    print("\\nStudent Cohort Multi-Feature Dataset:")\r
    print(df.to_string(index=False))\r
\r
    # 2. Render Seaborn Pairplot with hue and KDE diagonals\r
    sns.set_theme(style="ticks", palette="Set1")\r
    \r
    g = sns.pairplot(\r
        data=df,\r
        hue="Track",\r
        diag_kind="kde",\r
        markers=["o", "s", "D"],\r
        plot_kws={"s": 60, "alpha": 0.8}\r
    )\r
\r
    g.fig.subplots_adjust(top=0.93)\r
    g.fig.suptitle("Barrackpore Batch: Multidimensional Pairwise Relationships", fontsize=13)\r
    print("\\n✓ Successfully executed end-to-end Pairplot visualization pipeline.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Pe=`"""\r
02_corner_pairplot.py\r
Title: Corner Pairplot Optimization on Small Tabular Features\r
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
    print("🎓 Seaborn Worked Example 3: Corner Pairplot Sub-Grid")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    data = {\r
        "Study_Hours": [14, 16, 8, 13, 10, 15, 11, 7, 18, 12],\r
        "Coding_Projects": [5, 6, 2, 4, 3, 5, 4, 2, 7, 4],\r
        "Final_Exam": [92, 96, 72, 89, 78, 95, 85, 70, 99, 84],\r
        "Track": ["DL", "DS", "Web", "DS", "Web", "DL", "DS", "Web", "DL", "DS"]\r
    }\r
    df = pd.DataFrame(data)\r
\r
    # corner=True trims the 3x3 matrix from 9 subplots to only 6 subplots!\r
    g = sns.pairplot(\r
        data=df,\r
        hue="Track",\r
        corner=True,\r
        diag_kind="hist",\r
        palette="bright"\r
    )\r
\r
    g.fig.subplots_adjust(top=0.92)\r
    g.fig.suptitle("Corner Pairplot: Lower Triangle + Diagonal Only", fontsize=12)\r
    print("✓ Successfully rendered corner pairplot.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ee=`"""\r
03_pairplot_kde_diagonal.py\r
Title: Customizing Diagonal KDE Bands and Marker Aesthetics\r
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
    print("🎓 Seaborn Worked Example 3: Fine-Tuning Diagonals & Scatter Markers")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Mahima")\r
    print("=" * 65)\r
\r
    data = {\r
        "Study_Hours": [14, 16, 8, 13, 10, 15, 11, 7, 18, 12],\r
        "Coding_Projects": [5, 6, 2, 4, 3, 5, 4, 2, 7, 4],\r
        "Final_Exam": [92, 96, 72, 89, 78, 95, 85, 70, 99, 84],\r
        "Track": ["DL", "DS", "Web", "DS", "Web", "DL", "DS", "Web", "DL", "DS"]\r
    }\r
    df = pd.DataFrame(data)\r
\r
    # Passing diag_kws and plot_kws dictionaries for fine-grained style control\r
    g = sns.pairplot(\r
        data=df,\r
        hue="Track",\r
        diag_kind="kde",\r
        diag_kws={"fill": True, "alpha": 0.4, "bw_adjust": 1.2},\r
        plot_kws={"s": 80, "edgecolor": "white", "linewidth": 1.5},\r
        palette="Dark2"\r
    )\r
\r
    print("✓ Successfully customized diagonal KDEs and scatter marker styling.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ae=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 13 - WORKED EXAMPLE 3 (PAIR PLOT SMALL DATASET)\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. PRACTICAL ML CASE STUDY OVERVIEW:\r
--------------------------------------------------------------------------------\r
Dataset: Small student performance tracking table with 3 features:\r
- Study_Hours (weekly hours)\r
- Coding_Projects (number of mini-projects completed)\r
- Final_Exam (score out of 100)\r
- Track (DL / DS / Web)\r
\r
2. FULL RECIPE TO RENDER PAIRPLOT:\r
--------------------------------------------------------------------------------\r
import seaborn as sns\r
import matplotlib.pyplot as plt\r
\r
sns.set_theme(style="ticks", palette="Set1")\r
\r
g = sns.pairplot(\r
    data=df,\r
    hue="Track",\r
    diag_kind="kde",\r
    diag_kws={"fill": True, "alpha": 0.4},\r
    plot_kws={"s": 70, "alpha": 0.85, "edgecolor": "white"}\r
)\r
\r
# Adjust title position for Figure-level objects\r
g.fig.subplots_adjust(top=0.92)\r
g.fig.suptitle("Barrackpore Batch: Multivariable Feature Exploration", fontsize=12)\r
\r
3. WHAT TO LOOK FOR DURING EDA?\r
--------------------------------------------------------------------------------\r
a) Linear Trends: Do Coding_Projects and Final_Exam show strong upward slope?\r
b) Cluster Separability: Are 'DL', 'DS', and 'Web' students distinctly clustered?\r
c) Skewness in Diagonals: Are study hours normally distributed or skewed?\r
d) Outliers: Are there students with high hours but low scores?\r
`,Q=[{id:1,question:"When adding a super title to `sns.pairplot()` with `g.fig.suptitle()`, why must you call `g.fig.subplots_adjust(top=0.92)`?",options:["To add padding at the top of the figure so the main title does not collide with the top row of subplot titles","Because Python will crash without subplots_adjust","To rotate the pairplot diagonally","To change the background color"],correctAnswer:0,explanation:"`sns.pairplot()` creates a Figure-level FacetGrid; setting `subplots_adjust(top=0.92)` creates necessary clearance for `g.fig.suptitle()`."},{id:2,question:"Which dictionary argument in `sns.pairplot()` allows you to pass custom settings (such as point size `s` or opacity `alpha`) to the scatter subplots?",options:["scatter_settings={}","plot_kws={'s': 70, 'alpha': 0.8}","style_dict={}","points_config={}"],correctAnswer:1,explanation:"`plot_kws` passes keyword arguments directly to the off-diagonal bivariate plotting functions."},{id:3,question:"What does `diag_kws={'fill': True}` achieve when `diag_kind='kde'` is specified?",options:["It fills the diagonal KDE density area with a translucent color shade","It converts the KDE into a solid black bar","It removes the diagonal completely","It fills the entire canvas with black"],correctAnswer:0,explanation:"`diag_kws={'fill': True}` shades the area under the diagonal Kernel Density Estimation curves."},{id:4,question:"In exploratory data analysis of a classification dataset, what does distinct separation between color clusters in off-diagonal pairplot subplots signify?",options:["The dataset is corrupted","The features possess strong discriminatory power to separate classes using machine learning classifiers","The learning rate must be set to 0","The dataset has infinite variance"],correctAnswer:1,explanation:"Distinct class clusters in pairplots indicate high feature separability, meaning classifiers (like Logistic Regression, SVM, Decision Trees) will perform very well."}],K=["Hours","Projects","FinalExam"],De=[{name:"Debangshu",hours:14,projects:5,exam:92,track:"DL",col:"#ec4899"},{name:"Susmita",hours:16,projects:6,exam:96,track:"DS",col:"#3b82f6"},{name:"Swadeep",hours:8,projects:2,exam:72,track:"Web",col:"#10b981"},{name:"Tuhina",hours:13,projects:4,exam:89,track:"DS",col:"#3b82f6"},{name:"Sachin",hours:10,projects:3,exam:78,track:"Web",col:"#10b981"},{name:"Mahima",hours:15,projects:5,exam:95,track:"DL",col:"#ec4899"},{name:"Abhronila",hours:11,projects:4,exam:85,track:"DS",col:"#3b82f6"}];function We(){const[b,W]=o.useState("interactive"),[k,F]=o.useState(0),[y,N]=o.useState(!1),[p,z]=o.useState(!1),[u,$]=o.useState("kde"),[g,T]=o.useState(!0),[f,A]=o.useState(4),[w,_]=o.useState(null),[j,S]=o.useState({}),[v,C]=o.useState(!1),x=[{name:"01_small_dataset_pairplot.py",code:Me},{name:"02_corner_pairplot.py",code:Pe},{name:"03_pairplot_kde_diagonal.py",code:Ee}],d=s=>{navigator.clipboard.writeText(s),N(!0),setTimeout(()=>N(!1),2e3)},n=(s,t)=>{v||S(a=>({...a,[s]:t}))},r=()=>{let s=0;return Q.forEach(t=>{j[t.id]===t.correctAnswer&&s++}),s};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(Z,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 13 (Worked Example 3)"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Worked Example 3: Pair Plot for a Small Dataset"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"End-to-end multi-feature student cohort case study. Build pair plots with track-based class separation, diagonal density curves, and corner-mode optimization."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Pairplot Case Studio",icon:I},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:M},{id:"quiz",label:"Knowledge Check",icon:P}].map(s=>{const t=s.icon,a=b===s.id;return e.jsxs("button",{onClick:()=>W(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${a?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(t,{className:"w-4 h-4"}),s.label]},s.id)})})]}),b==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(U,{className:"w-4 h-4"}),e.jsx("span",{children:"Pairplot Case Parameters"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-300 font-medium",children:"corner=True (Lower Triangle):"}),e.jsx("button",{onClick:()=>z(!p),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${p?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:p?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Diagonal Type (diag_kind):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["kde","hist"].map(s=>e.jsx("button",{onClick:()=>$(s),className:`px-3 py-2 rounded-lg text-xs font-mono uppercase transition-all ${u===s?"bg-emerald-600 text-white border border-emerald-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:s},s))})]}),u==="kde"&&e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsxs("div",{className:"text-xs text-slate-300 font-medium",children:["diag_kws=","{","fill: True","}",":"]}),e.jsx("button",{onClick:()=>T(!g),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${g?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:g?"ON":"OFF"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"Scatter Marker Size (plot_kws):"}),e.jsxs("span",{className:"font-mono text-emerald-400",children:[f,"px"]})]}),e.jsx("input",{type:"range",min:"2",max:"6",value:f,onChange:s=>A(Number(s.target.value)),className:"w-full accent-emerald-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-emerald-400 font-semibold mb-1",children:"# Python Code:"}),e.jsx("div",{className:"text-indigo-300",children:"g = sns.pairplot("}),e.jsx("div",{className:"pl-3 text-slate-400",children:"data=df,"}),e.jsx("div",{className:"pl-3 text-cyan-300",children:'hue="Track",'}),e.jsxs("div",{className:"pl-3 text-emerald-300",children:['diag_kind="',u,'",']}),u==="kde"&&e.jsxs("div",{className:"pl-3 text-teal-300",children:["diag_kws=","{",'"fill": ',g?"True":"False","}",","]}),e.jsxs("div",{className:"pl-3 text-amber-300",children:["corner=",p?"True":"False",","]}),e.jsxs("div",{className:"pl-3 text-slate-400",children:["plot_kws=","{",'"s": ',f*15,"}"]}),e.jsx("div",{className:"text-indigo-300",children:")"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(Z,{className:"w-4 h-4 text-emerald-400"}),"Live 3×3 Pairplot Grid (Barrackpore Cohort)"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Tracks: DL, DS, Web"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"480",height:"290",viewBox:"0 0 480 290",className:"max-w-full",children:[K.map((s,t)=>K.map((a,i)=>{if(p&&i>t)return null;const m=t===i,l=65+i*125,c=25+t*80;return e.jsxs("g",{className:"cursor-pointer",onClick:()=>_({row:s,col:a,isDiag:m}),children:[e.jsx("rect",{x:l,y:c,width:110,height:68,fill:"#090d16",stroke:"#334155",strokeWidth:"1",rx:"4"}),m?u==="kde"?e.jsxs("g",{children:[g&&e.jsx("path",{d:`M ${l+10} ${c+55} Q ${l+40} ${c+18}, ${l+55} ${c+18} T ${l+100} ${c+55} Z`,fill:"#10b981",opacity:"0.25"}),e.jsx("path",{d:`M ${l+10} ${c+55} Q ${l+40} ${c+18}, ${l+55} ${c+18} T ${l+100} ${c+55}`,fill:"none",stroke:"#10b981",strokeWidth:"2.5"})]}):e.jsxs("g",{fill:"#10b981",opacity:"0.6",children:[e.jsx("rect",{x:l+15,y:c+40,width:"16",height:"20",rx:"1"}),e.jsx("rect",{x:l+35,y:c+20,width:"16",height:"40",rx:"1"}),e.jsx("rect",{x:l+55,y:c+10,width:"16",height:"50",rx:"1"}),e.jsx("rect",{x:l+75,y:c+30,width:"16",height:"30",rx:"1"})]}):e.jsx("g",{children:De.map((ie,X)=>{const le=l+15+X*12,de=c+55-X*6;return e.jsx("circle",{cx:le,cy:de,r:f,fill:ie.col,stroke:"#ffffff",strokeWidth:"0.8",opacity:"0.85"},X)})}),e.jsx("text",{x:l+6,y:c+14,fill:"#64748b",fontSize:"8",fontFamily:"monospace",children:m?`${s} (KDE)`:`${a} vs ${s}`})]},`${t}-${i}`)})),K.map((s,t)=>e.jsx("text",{x:"55",y:25+t*80+38,fill:"#cbd5e1",fontSize:"10",fontWeight:"bold",textAnchor:"end",children:s},s)),K.map((s,t)=>e.jsx("text",{x:65+t*125+55,y:"280",fill:"#cbd5e1",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:s},s))]})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Track Legend:"}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#ec4899]"}),e.jsx("span",{className:"text-slate-300",children:"Deep Learning"})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#3b82f6]"}),e.jsx("span",{className:"text-slate-300",children:"Data Science"})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#10b981]"}),e.jsx("span",{className:"text-slate-300",children:"Web ML"})]})]}),w?e.jsxs("span",{className:"text-emerald-300 font-mono font-bold",children:["Active Subplot: ",w.col," × ",w.row]}):e.jsx("span",{className:"text-slate-500 italic",children:"Click any cell to zoom into relationships"})]})]})]}),b==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:x.map((s,t)=>e.jsx("button",{onClick:()=>F(t),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${k===t?"bg-emerald-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:s.name},s.name))}),e.jsxs("button",{onClick:()=>d(x[k].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed max-h-[480px]",children:x[k].code})})]}),b==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(M,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 13 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>d(ae),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ae})]}),b==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 13 Knowledge Assessment (4 Questions)"})]}),v&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold",children:["Score: ",r()," / ",Q.length]})]}),e.jsx("div",{className:"space-y-6",children:Q.map((s,t)=>{const a=j[s.id],i=a===s.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[t+1,". ",s.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:s.options.map((h,m)=>{const l=a===m;let c="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return v?m===s.correctAnswer?c="bg-emerald-950/70 border-emerald-500 text-emerald-300":l&&(c="bg-rose-950/70 border-rose-500 text-rose-300"):l&&(c="bg-emerald-600/30 border-emerald-500 text-emerald-200"),e.jsx("button",{onClick:()=>n(s.id,m),className:`p-3 rounded-lg border text-left text-xs transition-all ${c}`,children:h},m)})}),v&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${i?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:i?"✓ Correct: ":"✗ Incorrect: "}),s.explanation]})]},s.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{S({}),C(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>C(!0),disabled:Object.keys(j).length<Q.length,className:"px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-emerald-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Qe=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"})),Fe=`"""\r
01_practice_problem_1.py\r
Title: Practice Problem 1: Bimodal Distribution Analysis & Optimal Bins\r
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
    print("🎓 Seaborn Practice Problem 1: Distribution Fitting & Bandwidth")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Sachin")\r
    print("=" * 65)\r
\r
    # Problem Statement:\r
    # 1. Generate 300 samples with a bimodal distribution (mean1=45, mean2=80)\r
    # 2. Plot histogram with bins=25 and overlay a KDE with bw_adjust=0.8\r
    # 3. Add vertical dashed lines at the two mode peaks\r
\r
    np.random.seed(42)\r
    group1 = np.random.normal(45, 6, 150)\r
    group2 = np.random.normal(80, 8, 150)\r
    data = np.concatenate([group1, group2])\r
\r
    sns.set_theme(style="whitegrid")\r
    plt.figure(figsize=(8, 4.5))\r
\r
    sns.histplot(\r
        data,\r
        bins=25,\r
        kde=True,\r
        kde_kws={"bw_adjust": 0.8},\r
        color="#6366f1",\r
        stat="density"\r
    )\r
\r
    plt.axvline(45, color="red", linestyle="--", label="Mode 1 (45)")\r
    plt.axvline(80, color="green", linestyle="--", label="Mode 2 (80)")\r
    plt.title("Practice Problem 1: Bimodal Exam Distribution with Custom KDE", fontsize=12)\r
    plt.legend()\r
    plt.tight_layout()\r
    print("✓ Practice Problem 1 successfully solved!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ze=`"""\r
02_practice_problem_2.py\r
Title: Practice Problem 2: Categorical Boxplot with Custom Outlier Styler\r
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
    print("🎓 Seaborn Practice Problem 2: Categorical Outlier Formatting")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    # Problem Statement:\r
    # 1. Load 'tips' dataset\r
    # 2. Render boxplot of total_bill grouped by day, conditioned on smoker\r
    # 3. Format outlier points (fliers) with red diamond markers\r
\r
    tips = sns.load_dataset("tips")\r
\r
    plt.figure(figsize=(8, 5))\r
    sns.boxplot(\r
        data=tips,\r
        x="day",\r
        y="total_bill",\r
        hue="smoker",\r
        palette="Set2",\r
        flierprops={"marker": "D", "markerfacecolor": "red", "markersize": 5},\r
        notch=True # Displays median notch confidence\r
    )\r
\r
    plt.title("Practice Problem 2: Notched Boxplot with Custom Red Diamond Fliers", fontsize=12)\r
    plt.tight_layout()\r
    print("✓ Practice Problem 2 successfully solved!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,$e=`"""\r
03_practice_problem_3.py\r
Title: Practice Problem 3: Lower-Triangle Heatmap with Custom Annotations\r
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
    print("🎓 Seaborn Practice Problem 3: Masked Multicollinearity Heatmap")\r
    print("   Instructor: Sukanta Hui | Students: Tuhina, Swadeep, Mahima")\r
    print("=" * 65)\r
\r
    # Problem Statement:\r
    # 1. Compute correlation for 4 synthetic student metrics\r
    # 2. Mask the upper triangle and diagonal (np.triu(..., k=0))\r
    # 3. Apply diverging 'vlag' colormap centered at 0\r
\r
    df = pd.DataFrame({\r
        "StudyHours": [10, 12, 14, 8, 16, 11, 15, 9],\r
        "Attendance": [85, 90, 95, 75, 98, 88, 92, 80],\r
        "Assignments": [4, 5, 6, 2, 6, 4, 5, 3],\r
        "Score": [78, 85, 92, 68, 97, 82, 94, 74]\r
    })\r
\r
    corr = df.corr()\r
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
    plt.title("Practice Problem 3: Student Feature Lower-Triangle Correlation", fontsize=11)\r
    plt.tight_layout()\r
    print("✓ Practice Problem 3 successfully solved!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,oe=`================================================================================\r
SEABORN ESSENTIALS: TOPIC 14 - PRACTICE PROBLEMS\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. PRACTICE PROBLEM SPECIFICATIONS:\r
--------------------------------------------------------------------------------\r
Problem 1: Bimodal Density Exploration\r
- Goal: Capture 2 distinct student performance clusters without over-smoothing.\r
- Key Functions: \`sns.histplot(kde=True, kde_kws={'bw_adjust': 0.8})\`\r
\r
Problem 2: Advanced Categorical Styling & Outlier Highlighting\r
- Goal: Create a notched boxplot with custom marker symbols for outlier fliers.\r
- Key Functions: \`sns.boxplot(..., notch=True, flierprops={'marker': 'D', 'markerfacecolor': 'red'})\`\r
\r
Problem 3: Feature Correlation with Lower-Triangle Masking\r
- Goal: Build a production report eliminating diagonal & upper redundancy.\r
- Key Functions: \`mask = np.triu(np.ones_like(corr, dtype=bool))\`, \`sns.heatmap(..., mask=mask)\`\r
\r
2. CHEAT SHEET FOR EXAMS & ASSIGNMENTS:\r
--------------------------------------------------------------------------------\r
- Use \`sns.set_theme(style="whitegrid", palette="muted")\` for standard reports.\r
- Always use \`numeric_only=True\` in \`df.corr()\`.\r
- Use \`sns.despine()\` after plotting to clean top and right borders.\r
- Check outliers using IQR bounds: [Q1 - 1.5*IQR, Q3 + 1.5*IQR].\r
`,q=[{id:1,question:"In Practice Problem 1, why was `bw_adjust=0.8` chosen instead of `bw_adjust=2.5`?",options:["To prevent over-smoothing and preserve the two distinct local modal peaks in the distribution","Because 2.5 is not a valid float","To change the color to red","To double the number of bins"],correctAnswer:0,explanation:"A smaller `bw_adjust` retains sensitivity to multi-modal peaks, whereas a high bandwidth would blur both peaks into a single distorted curve."},{id:2,question:"In `sns.boxplot()`, what visual information does `notch=True` communicate?",options:["A 95% confidence interval around the median, allowing visual comparison of group medians","That the plot has missing data","A rounded border radius","A 3D perspective"],correctAnswer:0,explanation:"`notch=True` creates a notched narrowing around the median, representing approximately a 95% confidence interval for the median."},{id:3,question:"Which dictionary argument in `sns.boxplot()` allows customizing the outlier flier marker shape, color, and size?",options:["flierprops={'marker': 'D', 'markerfacecolor': 'red', 'markersize': 5}","outlier_style={}","anomaly_config={}","fliers_dict={}"],correctAnswer:0,explanation:"`flierprops` is the dictionary passed to configure the appearance of outlier points."},{id:4,question:"When creating a lower-triangle mask with `np.triu(np.ones_like(corr, dtype=bool))`, what do `True` values in the mask represent to `sns.heatmap()`?",options:["Cells that should be hidden / masked out","Cells that should be colored bright yellow","Cells that are calculated twice","Cells containing missing values"],correctAnswer:0,explanation:"`sns.heatmap(mask=...)` hides/blanks out all matrix cells where the mask array evaluates to `True`."}];function Le(){const[b,W]=o.useState("interactive"),[k,F]=o.useState(0),[y,N]=o.useState(!1),[p,z]=o.useState(1),[u,$]=o.useState(.8),[g,T]=o.useState(!0),[f,A]=o.useState(!0),[w,_]=o.useState({}),[j,S]=o.useState(!1),v=[{name:"01_practice_problem_1.py",code:Fe},{name:"02_practice_problem_2.py",code:ze},{name:"03_practice_problem_3.py",code:$e}],C=n=>{navigator.clipboard.writeText(n),N(!0),setTimeout(()=>N(!1),2e3)},x=(n,r)=>{j||_(s=>({...s,[n]:r}))},d=()=>{let n=0;return q.forEach(r=>{w[r.id]===r.correctAnswer&&n++}),n};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-indigo-950 via-slate-900 to-teal-950 border border-indigo-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ee,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 14"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Practice Problems & Hands-on Labs"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Tackle 3 structured data visualization coding challenges. Master custom KDE bandwidth adjustments, notched boxplots with diamond fliers, and masked correlation heatmaps."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Problem Lab",icon:I},{id:"code",label:"Python Code Lab",icon:O},{id:"notes",label:"Revision Notes",icon:M},{id:"quiz",label:"Knowledge Check",icon:P}].map(n=>{const r=n.icon,s=b===n.id;return e.jsxs("button",{onClick:()=>W(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${s?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(r,{className:"w-4 h-4"}),n.label]},n.id)})})]}),b==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(xe,{className:"w-4 h-4"}),e.jsx("span",{children:"Select Practice Challenge"})]}),e.jsx("div",{className:"space-y-2",children:[{id:1,title:"Problem 1: Bimodal Density",desc:"Histplot + KDE bandwidth tuning"},{id:2,title:"Problem 2: Notched Boxplot",desc:"Custom diamond flier props"},{id:3,title:"Problem 3: Masked Heatmap",desc:"Lower-triangle correlation matrix"}].map(n=>e.jsxs("div",{onClick:()=>z(n.id),className:`p-3 rounded-xl border cursor-pointer transition-all ${p===n.id?"bg-indigo-950/60 border-indigo-500 shadow":"bg-slate-950 border-slate-800 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-xs text-white",children:n.title}),e.jsx("p",{className:"text-[11px] text-slate-400 mt-0.5",children:n.desc})]},n.id))}),p===1&&e.jsxs("div",{className:"space-y-2 pt-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"KDE Bandwidth (bw_adjust):"}),e.jsx("span",{className:"font-mono text-indigo-400",children:u.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.3",max:"2.0",step:"0.1",value:u,onChange:n=>$(Number(n.target.value)),className:"w-full accent-indigo-500 cursor-pointer"})]}),p===2&&e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300 font-medium",children:"Notch Confidence (notch=True):"}),e.jsx("button",{onClick:()=>T(!g),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${g?"bg-indigo-600 text-white":"bg-slate-800 text-slate-400"}`,children:g?"ON":"OFF"})]}),p===3&&e.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-300 font-medium",children:"Mask Upper Triangle:"}),e.jsx("button",{onClick:()=>A(!f),className:`px-3 py-1 rounded-lg text-xs font-mono transition-all ${f?"bg-indigo-600 text-white":"bg-slate-800 text-slate-400"}`,children:f?"ON":"OFF"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(me,{className:"w-4 h-4 text-emerald-400"}),e.jsx("span",{className:"text-slate-300 font-medium",children:"Challenge Solution Status"})]}),e.jsx("span",{className:"text-emerald-400 font-mono",children:"Passed ✓"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(ee,{className:"w-4 h-4 text-indigo-400"}),"Challenge Live SVG Verification"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Problem ",p," Canvas"]})]}),p===1&&e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"480",height:"270",viewBox:"0 0 480 270",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"220",x2:"440",y2:"220",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"40",x2:"50",y2:"220",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"140",y1:"40",x2:"140",y2:"220",stroke:"#f43f5e",strokeWidth:"1.5",strokeDasharray:"4 4"}),e.jsx("text",{x:"140",y:"32",fill:"#f43f5e",fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:"Mode 1 (45)"}),e.jsx("line",{x1:"330",y1:"40",x2:"330",y2:"220",stroke:"#10b981",strokeWidth:"1.5",strokeDasharray:"4 4"}),e.jsx("text",{x:"330",y:"32",fill:"#10b981",fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:"Mode 2 (80)"}),[{x:70,h:40},{x:105,h:90},{x:140,h:140},{x:175,h:80},{x:210,h:30},{x:260,h:35},{x:295,h:100},{x:330,h:150},{x:365,h:90},{x:400,h:40}].map((n,r)=>e.jsx("rect",{x:n.x,y:220-n.h,width:"30",height:n.h,fill:"#6366f1",opacity:"0.4",rx:"2",stroke:"#818cf8"},r)),e.jsx("path",{d:`M 60 215 Q 140 ${220-160/u}, 235 180 T 330 ${220-170/u} T 430 215`,fill:"none",stroke:"#818cf8",strokeWidth:"3"}),e.jsx("text",{x:"240",y:"245",fill:"#cbd5e1",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Exam Marks (Bimodal: Peak 1 @ 45, Peak 2 @ 80)"})]})}),p===2&&e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"480",height:"270",viewBox:"0 0 480 270",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"220",x2:"440",y2:"220",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"40",x2:"50",y2:"220",stroke:"#64748b",strokeWidth:"1.5"}),e.jsxs("g",{transform:"translate(140, 0)",children:[e.jsx("line",{x1:"0",y1:"60",x2:"0",y2:"190",stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("polygon",{points:g?"-30,80 30,80 30,120 10,135 30,150 30,180 -30,180 -30,150 -10,135 -30,120":"-30,80 30,80 30,180 -30,180",fill:"#38bdf8",opacity:"0.8",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:"-10",y1:"135",x2:"10",y2:"135",stroke:"#ffffff",strokeWidth:"2.5"}),e.jsx("polygon",{points:"0,40 6,46 0,52 -6,46",fill:"#ef4444",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("polygon",{points:"0,205 6,211 0,217 -6,211",fill:"#ef4444",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("text",{x:"0",y:"245",fill:"#e2e8f0",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Thur"})]}),e.jsxs("g",{transform:"translate(320, 0)",children:[e.jsx("line",{x1:"0",y1:"50",x2:"0",y2:"180",stroke:"#cbd5e1",strokeWidth:"1.5"}),e.jsx("polygon",{points:g?"-30,70 30,70 30,110 10,125 30,140 30,170 -30,170 -30,140 -10,125 -30,110":"-30,70 30,70 30,170 -30,170",fill:"#f472b6",opacity:"0.8",stroke:"#ffffff",strokeWidth:"1.5"}),e.jsx("line",{x1:"-10",y1:"125",x2:"10",y2:"125",stroke:"#ffffff",strokeWidth:"2.5"}),e.jsx("polygon",{points:"0,30 6,36 0,42 -6,36",fill:"#ef4444",stroke:"#ffffff",strokeWidth:"1"}),e.jsx("text",{x:"0",y:"245",fill:"#e2e8f0",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"Sun"})]})]})}),p===3&&e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsx("svg",{width:"480",height:"270",viewBox:"0 0 480 270",className:"max-w-full",children:["Hours","Attend","Assign","Score"].map((n,r)=>e.jsxs("g",{children:[e.jsx("text",{x:120+r*65+32,y:"30",fill:"#e2e8f0",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:n}),e.jsx("text",{x:"105",y:"55 + i * 45 + 26",fill:"#cbd5e1",fontSize:"10",fontWeight:"bold",textAnchor:"end",children:n}),[.82,.76,.91,1].slice(0,r+1).map((s,t)=>f&&t>r?null:e.jsxs("g",{children:[e.jsx("rect",{x:120+t*65,y:55+r*45,width:"60",height:"40",fill:"#1e293b",stroke:"#334155",rx:"2"}),e.jsx("text",{x:120+t*65+30,y:55+r*45+24,fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:t===r?"1.00":(.7+(r+t)*.04).toFixed(2)})]},t))]},n))})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[e.jsxs("span",{className:"text-indigo-400 font-mono",children:["Challenge ",p,": Complete test requirements met."]}),e.jsx("span",{className:"font-mono text-emerald-400",children:"All 3 Labs Operational"})]})]})]}),b==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:v.map((n,r)=>e.jsx("button",{onClick:()=>F(r),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${k===r?"bg-indigo-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:n.name},n.name))}),e.jsxs("button",{onClick:()=>C(v[k].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-indigo-300 overflow-x-auto leading-relaxed max-h-[480px]",children:v[k].code})})]}),b==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-sm",children:[e.jsx(M,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 14 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>C(oe),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[y?e.jsx(E,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(D,{className:"w-3.5 h-3.5"}),y?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:oe})]}),b==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-semibold text-sm",children:[e.jsx(P,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 14 Knowledge Assessment (4 Questions)"})]}),j&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold",children:["Score: ",d()," / ",q.length]})]}),e.jsx("div",{className:"space-y-6",children:q.map((n,r)=>{const s=w[n.id],t=s===n.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[r+1,". ",n.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:n.options.map((a,i)=>{const h=s===i;let m="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return j?i===n.correctAnswer?m="bg-emerald-950/70 border-emerald-500 text-emerald-300":h&&(m="bg-rose-950/70 border-rose-500 text-rose-300"):h&&(m="bg-indigo-600/30 border-indigo-500 text-indigo-200"),e.jsx("button",{onClick:()=>x(n.id,i),className:`p-3 rounded-lg border text-left text-xs transition-all ${m}`,children:a},i)})}),j&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${t?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:t?"✓ Correct: ":"✗ Incorrect: "}),n.explanation]})]},n.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{_({}),S(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>S(!0),disabled:Object.keys(w).length<q.length,className:"px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Ke=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"}));export{Re as T,He as a,Ge as b,Qe as c,Ke as d};
