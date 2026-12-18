import{b as n,j as e}from"./vendor-react-core-ChRuzK86.js";import{bb as ne,g as U,i as G,l as R,u as H,a4 as xe,p as B,C as O,S as re,j as ue,k as Q,az as he,br as be,w as ie,cc as fe,f as le,q as ge}from"./vendor-icons-DglONwLN.js";const ve=`"""\r
Topic 5: Z-Score Normalization with scipy.stats.zscore\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Mathematical Formula: Z = (X - \\mu) / \\sigma\r
# Converts any normal distribution into standard normal N(0, 1)\r
\r
# Dataset: Student heights (in cm) in Naihati classroom\r
heights = np.array([160, 165, 170, 172, 175, 178, 180, 185, 190])\r
\r
# Calculate z-scores using scipy.stats\r
z_scores = stats.zscore(heights)\r
\r
print("--- Standardizing Heights with Z-Score ---")\r
print(f"Original Mean: {np.mean(heights):.2f} cm, Std Dev: {np.std(heights):.2f} cm\\n")\r
for h, z in zip(heights, z_scores):\r
    print(f"Height: {h} cm  -->  Z-Score: {z:+.3f} standard deviations")\r
\r
print(f"\\nVerification:")\r
print(f"Mean of Z-Scores : {np.mean(z_scores):.4f} (approx 0.0)")\r
print(f"Std of Z-Scores  : {np.std(z_scores):.4f} (exact 1.0)")\r
`,ye=`"""\r
Topic 5: The Empirical 68-95-99.7 Rule Verification with SciPy\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
from scipy import stats\r
\r
# Standard normal distribution N(0, 1)\r
norm = stats.norm(0, 1)\r
\r
# Probability within 1 standard deviation: P(-1 <= Z <= +1)\r
p_1sigma = norm.cdf(1) - norm.cdf(-1)\r
\r
# Probability within 2 standard deviations: P(-2 <= Z <= +2)\r
p_2sigma = norm.cdf(2) - norm.cdf(-2)\r
\r
# Probability within 3 standard deviations: P(-3 <= Z <= +3)\r
p_3sigma = norm.cdf(3) - norm.cdf(-3)\r
\r
print("--- The Empirical Rule (68-95-99.7) in Gaussian Distributions ---")\r
print(f"Within ±1 Standard Deviation: {p_1sigma * 100:.3f}% (Expected ~68.27%)")\r
print(f"Within ±2 Standard Deviations: {p_2sigma * 100:.3f}% (Expected ~95.45%)")\r
print(f"Within ±3 Standard Deviations: {p_3sigma * 100:.3f}% (Expected ~99.73%)")\r
print(f"Extreme Outlier Probability (> 3 std): {(1 - p_3sigma) * 100:.3f}%")\r
`,je=`"""\r
Topic 5: Anomaly and Outlier Filtering Pipeline via Z-Score\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Sensor temperature dataset from Chandan Pukur smart server rack (°C)\r
temperatures = np.array([24.5, 25.1, 24.8, 25.0, 24.9, 85.0, 25.2, 24.7, -15.0, 25.3])\r
\r
# Calculate z-scores\r
z_scores = stats.zscore(temperatures)\r
\r
# Standard outlier threshold: |Z| > 2.5 or 3.0\r
threshold = 2.5\r
outlier_mask = np.abs(z_scores) > threshold\r
\r
clean_data = temperatures[~outlier_mask]\r
outliers = temperatures[outlier_mask]\r
\r
print(f"Raw Temperatures : {temperatures}")\r
print(f"Detected Outliers (|Z| > {threshold}): {outliers}")\r
print(f"Filtered Clean Data               : {clean_data}")\r
`,oe=`================================================================================\r
SCIPY OVERVIEW: TOPIC 5 - NORMAL DISTRIBUTION AND Z-SCORES\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS A Z-SCORE?\r
--------------------------------------------------------------------------------\r
- The standard score (Z-score) measures how many standard deviations ($\\sigma$) an \r
  individual data point ($x$) lies above or below the population mean ($\\mu$).\r
- Formula:\r
        Z = (x - \\mu) / \\sigma\r
- In SciPy:\r
        from scipy import stats\r
        z_array = stats.zscore(data)\r
\r
2. PROPERTIES OF Z-SCORE TRANSFORMED DATA:\r
--------------------------------------------------------------------------------\r
- Mean of Z-scores is ALWAYS 0.\r
- Standard deviation and variance of Z-scores is ALWAYS 1.\r
- Unitless: Allows fair comparison of variables on completely different units\r
  (e.g., comparing annual salary in ₹ Lakhs with age in years).\r
\r
3. THE EMPIRICAL RULE (68 - 95 - 99.7):\r
--------------------------------------------------------------------------------\r
- In any true Gaussian normal distribution:\r
  * 68.27% of observations fall within $\\mu \\pm 1\\sigma$ ($|Z| \\le 1$).\r
  * 95.45% of observations fall within $\\mu \\pm 2\\sigma$ ($|Z| \\le 2$).\r
  * 99.73% of observations fall within $\\mu \\pm 3\\sigma$ ($|Z| \\le 3$).\r
- Values with $|Z| > 3.0$ are statistically rare ($< 0.27\\%$) and typically \r
  classified as anomalies or data entry errors.\r
\r
4. DIFFERENCE WITH SCIKIT-LEARN STANDARDSCALER:\r
--------------------------------------------------------------------------------\r
- \`stats.zscore(X)\` computes z-scores directly on the given dataset array.\r
- \`sklearn.preprocessing.StandardScaler\` is an estimator that stores \`mean_\` and \`var_\`\r
  to apply the exact same transformation later on unseen test/production data.\r
`,J=[{question:"What is a Z-Score and what is its mathematical formula?",shortAnswer:"A Z-Score measures how many standard deviations an observation lies from the sample/population mean: $z = \\frac{x - \\mu}{\\sigma}$.",explanation:"Standardizing features into Z-Scores converts any raw measurement (e.g. salaries in INR, student exam marks, sensor temperatures) onto a dimensionless scale with mean $\\mu = 0$ and standard deviation $\\sigma = 1$. This prevents scale dominance in distance-based algorithms like KNN, PCA, and SVM.",hint:"Z = (value - mean) / standard_deviation.",level:"basic",codeExample:`from scipy import stats
import numpy as np

data = np.array([70, 80, 85, 90, 95])
z_scores = stats.zscore(data)
print('Computed Z-Scores:', z_scores)
print('Mean of Z:', np.mean(z_scores).round(4), '| Std of Z:', np.std(z_scores).round(4))`},{question:"What is the Empirical Rule (68-95-99.7 Rule) for Normal Distributions?",shortAnswer:"68.27% of data falls within $\\pm 1\\sigma$, 95.45% within $\\pm 2\\sigma$, and 99.73% within $\\pm 3\\sigma$.",explanation:`In a normal distribution:
- $\\mu \\pm 1\\sigma$ contains $\\approx 68.27\\%$ of all observations ($|z| \\le 1$).
- $\\mu \\pm 2\\sigma$ contains $\\approx 95.45\\%$ of all observations ($|z| \\le 2$).
- $\\mu \\pm 3\\sigma$ contains $\\approx 99.73\\%$ of all observations ($|z| \\le 3$).
Only $0.27\\%$ of legitimate Gaussian data lies outside $\\pm 3\\sigma$, making $|z| > 3$ the universal threshold for statistical outlier detection.`,hint:"1 sigma = 68%, 2 sigma = 95%, 3 sigma = 99.7%.",level:"basic",codeExample:`from scipy.stats import norm

# Probability within 1, 2, and 3 standard deviations:
p_1sigma = norm.cdf(1) - norm.cdf(-1) # ~0.6827
p_2sigma = norm.cdf(2) - norm.cdf(-2) # ~0.9545
p_3sigma = norm.cdf(3) - norm.cdf(-3) # ~0.9973
print(f'1-Sigma: {p_1sigma:.4f} | 2-Sigma: {p_2sigma:.4f} | 3-Sigma: {p_3sigma:.4f}')`},{question:"How does `scipy.stats.zscore()` handle multidimensional 2D feature matrices in ML?",shortAnswer:"By default, `stats.zscore(X, axis=0)` standardizes each feature column independently.",explanation:"In Machine Learning tabular datasets $X$ with shape $(N, D)$, setting `axis=0` calculates the mean and standard deviation along each column (feature), standardizing each column to mean=0 and variance=1 simultaneously without column loop overhead.",hint:"axis=0 standardizes down rows (per column feature).",level:"moderate",codeExample:`from scipy import stats
import numpy as np

# 2D feature matrix: [Study Hours, Exam Score]
X = np.array([
    [5.0, 72.0],
    [8.0, 88.0],
    [6.5, 78.0],
    [9.0, 95.0]
])
X_standardized = stats.zscore(X, axis=0)
print('Standardized Feature Matrix:\\n', X_standardized)`},{question:"How do you detect and filter outliers using Z-scores in NumPy and SciPy?",shortAnswer:"Filter rows where $|z| > 3.0$ (or custom threshold $\\theta$).",explanation:"Calculate Z-scores using `stats.zscore()`, take absolute values with `np.abs(z)`, and apply boolean indexing: `outliers = data[np.abs(z) > 3.0]`. For 2D matrices, `clean_X = X[(np.abs(z_scores) < 3.0).all(axis=1)]` filters any row containing an outlier in any feature column.",hint:"Use np.abs(z) > threshold and apply boolean indexing.",level:"moderate",codeExample:`from scipy import stats
import numpy as np

marks = np.array([45, 52, 58, 60, 62, 65, 70, 72, 75, 450]) # 450 is typo outlier
z = stats.zscore(marks)
outlier_mask = np.abs(z) > 2.5
clean_marks = marks[~outlier_mask]
print('Detected Outliers:', marks[outlier_mask])
print('Clean Dataset:', clean_marks)`},{question:"What is the key difference between Sample Z-score (`ddof=0` vs `ddof=1`) in SciPy?",shortAnswer:"`ddof=0` divides by $N$ (population variance); `ddof=1` divides by $N-1$ (unbiased sample variance).",explanation:"`scipy.stats.zscore(a, ddof=0)` uses population standard deviation (dividing by $N$, matching Scikit-Learn `StandardScaler`). Passing `ddof=1` uses sample standard deviation (dividing by $N-1$), which provides Bessel's correction for small sample batches.",hint:"Scikit-Learn StandardScaler uses ddof=0 (population std) by default.",level:"advanced",codeExample:`from scipy import stats
import numpy as np

data = np.array([10, 20, 30])
print('Z-score (ddof=0, Scikit-learn standard):', stats.zscore(data, ddof=0))
print('Z-score (ddof=1, sample unbiased):', stats.zscore(data, ddof=1))`},{question:"Why can Z-Score outlier filtering fail when extreme outliers exist in small datasets?",shortAnswer:"Extreme outliers artificially inflate the sample mean $\\mu$ and standard deviation $\\sigma$, masking their own Z-score (masking effect).",explanation:"Because standard deviation $\\sigma$ is calculated by squaring deviations, a massive outlier dramatically inflates $\\sigma$. In small datasets, this causes the outlier's own $z$-score to shrink below $3.0$, failing detection. In such cases, Modified Z-Score using Median Absolute Deviation (MAD) is preferred.",hint:"For severe outlier contamination, use Median Absolute Deviation (MAD) instead of mean/std.",level:"advanced",codeExample:`from scipy import stats
import numpy as np

# Severe outlier masking demo
data = np.array([10, 11, 12, 13, 14, 1000]) # 1000 inflates std
z = stats.zscore(data)
print('Z-score of 1000:', z[-1]) # Might only be ~2.2, failing |z| > 3 threshold!`},{question:"What is the Modified Z-score based on Median Absolute Deviation (MAD)?",shortAnswer:"$M_i = \\frac{0.6745 \\times (x_i - \\tilde{x})}{\\text{MAD}}$, where $\\tilde{x}$ is the median and $\\text{MAD} = \\text{median}(|x_i - \\tilde{x}|)$.",explanation:"Because median and MAD are robust non-parametric statistics (50% breakdown point), the Modified Z-Score is immune to extreme masking effects. Values with $|M_i| > 3.5$ are labeled as statistical outliers with mathematical rigor.",hint:"0.6745 is the consistency constant linking MAD to standard deviation for normal data.",level:"advanced",codeExample:`from scipy import stats
import numpy as np

data = np.array([10, 11, 12, 13, 14, 1000])
median = np.median(data)
mad = stats.median_abs_deviation(data)
mod_z = 0.6745 * (data - median) / mad
print('Modified Z-score of 1000:', mod_z[-1]) # > 400! Reliably detected!`},{question:"How do Z-Scores relate to Standard Normal cumulative percentiles in percentile ranking?",shortAnswer:"Passing a Z-Score to `scipy.stats.norm.cdf(z)` converts the score directly into its global percentile rank.",explanation:"If a student in Barrackpore scores $z = +2.0$ on a state-level exam, `norm.cdf(2.0) = 0.9772$, meaning the student outperformed $97.72\\%$ of all candidates assuming normal test score distribution.",hint:"norm.cdf(z) converts z-score to percentile (0 to 1).",level:"moderate",codeExample:`from scipy.stats import norm

z_student = 1.96
percentile = norm.cdf(z_student) * 100
print(f'Z = {z_student} corresponds to {percentile:.2f}th percentile')`}];function Ne(){const[x,V]=n.useState("interactive"),[S,W]=n.useState(0),[f,k]=n.useState(!1),[i,D]=n.useState(70),[l,X]=n.useState(10),[h,Z]=n.useState(85),[c,q]=n.useState({}),[y,P]=n.useState(!1),g=[{name:"01_zscore_computation_basics.py",code:ve},{name:"02_empirical_rule_68_95_99.py",code:ye},{name:"03_zscore_outlier_filtering.py",code:je}],F=a=>{navigator.clipboard.writeText(a),k(!0),setTimeout(()=>k(!1),2e3)},C=(a,m)=>{y||q(N=>({...N,[a]:m}))},o=()=>{let a=0;return J.forEach(m=>{c[m.id]===m.correctAnswer&&a++}),a},d=l>0?(h-i)/l:0,A=(a=>{const m=1/(1+.2316419*Math.abs(a)),$=.3989423*Math.exp(-a*a/2)*m*(.3193815+m*(-.3565638+m*(1.781478+m*(-1.821256+m*1.330274))));return a>0?1-$:$})(d)*100,u=500,v=160,K=a=>1/Math.sqrt(2*Math.PI)*Math.exp(-.5*a*a),T=[];for(let a=-3.5;a<=3.5;a+=.1){const m=(a+3.5)/7*u,N=v-K(a)/.42*(v-20);T.push(`${m},${N}`)}const j=Math.max(0,Math.min(u,(d+3.5)/7*u)),E=v-K(d)/.42*(v-20);return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ne,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 5"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Normal Distribution & Z-Scores"}),e.jsxs("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:["Master the fundamental standard score: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Z = (X - \\mu)/\\sigma"}),". Explore the 68-95-99.7 Empirical Rule, Gaussian standard curves, and robust outlier detection."]})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Z-Score & Bell Curve Studio",icon:U},{id:"code",label:"Python Code Lab",icon:G},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:H}].map(a=>{const m=a.icon,N=x===a.id;return e.jsxs("button",{onClick:()=>V(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${N?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(m,{className:"w-4 h-4"}),a.label]},a.id)})})]}),x==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(xe,{className:"w-4 h-4"}),e.jsx("span",{children:"Feature Normalizer Inputs"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsxs("span",{children:["Feature Mean (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"\\mu"}),"):"]}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:i})]}),e.jsx("input",{type:"range",min:"10",max:"200",value:i,onChange:a=>D(Number(a.target.value)),className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsxs("span",{children:["Standard Deviation (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"\\sigma"}),"):"]}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:l})]}),e.jsx("input",{type:"range",min:"1",max:"50",value:l,onChange:a=>X(Number(a.target.value)),className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsxs("span",{children:["Observation Value (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"X"}),"):"]}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:h})]}),e.jsx("input",{type:"range",min:i-4*l,max:i+4*l,value:h,onChange:a=>Z(Number(a.target.value)),className:"w-full accent-emerald-500"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 text-xs",children:[e.jsx("div",{className:"font-bold text-slate-200",children:"The Empirical Rule (68-95-99.7):"}),e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsxs("span",{children:["±1σ (",i-l," to ",i+l,"):"]}),e.jsx("span",{className:"font-mono text-emerald-400 font-semibold",children:"68.27%"})]}),e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsxs("span",{children:["±2σ (",i-2*l," to ",i+2*l,"):"]}),e.jsx("span",{className:"font-mono text-teal-400 font-semibold",children:"95.45%"})]}),e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsxs("span",{children:["±3σ (",i-3*l," to ",i+3*l,"):"]}),e.jsx("span",{className:"font-mono text-cyan-400 font-semibold",children:"99.73%"})]})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(ne,{className:"w-4 h-4"}),e.jsx("span",{children:"Standard Normal Curve N(0, 1)"})]}),e.jsxs("span",{className:"text-xs font-mono text-emerald-400 font-bold",children:["Z = ",d>0?`+${d.toFixed(2)}`:d.toFixed(2),"σ"]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col items-center",children:[e.jsxs("svg",{viewBox:`0 0 ${u} ${v}`,className:"w-full h-40 overflow-visible",children:[e.jsx("rect",{x:2.5/7*u,y:"0",width:2/7*u,height:v,fill:"rgba(16, 185, 129, 0.12)"}),e.jsx("rect",{x:1.5/7*u,y:"0",width:4/7*u,height:v,fill:"rgba(56, 189, 248, 0.06)"}),e.jsx("polyline",{fill:"none",stroke:"#10b981",strokeWidth:"2.5",points:T.join(" ")}),e.jsx("line",{x1:u/2,y1:"0",x2:u/2,y2:v,stroke:"#475569",strokeDasharray:"3 3"}),e.jsx("line",{x1:j,y1:"0",x2:j,y2:v,stroke:"#f43f5e",strokeWidth:"2"}),e.jsx("circle",{cx:j,cy:E,r:"5",fill:"#f43f5e"})]}),e.jsxs("div",{className:"w-full flex justify-between text-[10px] font-mono text-slate-500 mt-2 px-1",children:[e.jsx("span",{children:"-3σ"}),e.jsx("span",{children:"-2σ"}),e.jsx("span",{children:"-1σ"}),e.jsx("span",{className:"text-emerald-400 font-bold",children:"0 (Mean)"}),e.jsx("span",{children:"+1σ"}),e.jsx("span",{children:"+2σ"}),e.jsx("span",{children:"+3σ"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Calculated Z-Score"}),e.jsx("div",{className:"text-xl font-bold text-emerald-400 font-mono mt-0.5",children:d>0?`+${d.toFixed(2)}`:d.toFixed(2)}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Standard deviations from \\mu"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Percentile Rank"}),e.jsxs("div",{className:"text-xl font-bold text-teal-400 font-mono mt-0.5",children:[A.toFixed(2),"%"]}),e.jsxs("span",{className:"text-[10px] text-slate-500",children:["Greater than ",A.toFixed(1),"% of population"]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Outlier Status"}),e.jsx("div",{className:"text-sm font-bold font-mono mt-1",children:Math.abs(d)>3?e.jsx("span",{className:"text-rose-400",children:"🚨 Extreme Outlier (|Z| > 3)"}):Math.abs(d)>2?e.jsx("span",{className:"text-amber-400",children:"⚠️ Mild Outlier (|Z| > 2)"}):e.jsx("span",{className:"text-emerald-400",children:"✅ Normal Observation"})}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Threshold filter check"})]})]})]})]}),x==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:g.map((a,m)=>e.jsx("button",{onClick:()=>W(m),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${S===m?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800"}`,children:a.name},m))}),e.jsxs("button",{onClick:()=>F(g[S].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Code"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300",children:e.jsx("pre",{children:g[S].code})})]}),x==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Classroom Printable Notes"})]}),e.jsxs("button",{onClick:()=>F(oe),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Notes"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap",children:oe})]}),x==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(H,{className:"w-4 h-4"}),e.jsx("span",{children:"Concept Validation & Knowledge Check"})]}),y&&e.jsxs("div",{className:"px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-semibold",children:["Score: ",o()," / ",J.length]})]}),e.jsx("div",{className:"space-y-6",children:J.map((a,m)=>{const N=c[a.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white",children:[m+1,". ",a.question]}),e.jsx("div",{className:"grid grid-cols-1 gap-2",children:a.options.map(($,I)=>{let b="bg-slate-900 hover:bg-slate-800/80 border-slate-800 text-slate-300";return N===I&&(b="bg-emerald-950 border-emerald-500 text-white"),y&&(I===a.correctAnswer?b="bg-emerald-900/80 border-emerald-500 text-white font-semibold":N===I&&N!==a.correctAnswer&&(b="bg-rose-950 border-rose-500 text-rose-200")),e.jsx("button",{onClick:()=>C(a.id,I),className:`p-3 rounded-lg border text-left text-xs transition-all ${b}`,children:$},I)})}),y&&e.jsxs("div",{className:"mt-3 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-semibold text-emerald-400",children:"Explanation: "}),e.jsx("span",{children:a.explanation})]})]},a.id)})}),e.jsx("div",{className:"flex justify-end pt-4 border-t border-slate-800",children:e.jsx("button",{onClick:()=>P(!y),className:"px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/30",children:y?"Reset Quiz":"Submit Answers"})})]})]})})}const Be=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})),we=`"""\r
Topic 6: Hypothesis Testing Framework & Logic\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Scenario: An online learning platform in Barrackpore tests a new interactive AI tutorial.\r
# H0 (Null Hypothesis): The new AI platform does NOT change exam scores (\\mu_new = \\mu_traditional = 75).\r
# H1 (Alternative Hypothesis): The new AI platform significantly changes exam scores (\\mu_new != 75).\r
\r
# Sample scores of 15 students who studied with the new AI platform\r
scores = np.array([82, 79, 88, 85, 78, 92, 80, 84, 87, 81, 76, 89, 91, 83, 86])\r
\r
# 1-Sample Student's t-test comparing against benchmark 75\r
t_stat, p_val = stats.ttest_1samp(scores, popmean=75)\r
\r
print("--- Statistical Hypothesis Test ---")\r
print(f"Sample Mean Score : {np.mean(scores):.2f}")\r
print(f"t-Statistic       : {t_stat:.4f}")\r
print(f"p-Value           : {p_val:.6f}")\r
\r
alpha = 0.05\r
if p_val < alpha:\r
    print(f"\\nResult: p-value ({p_val:.4f}) < alpha ({alpha}) --> REJECT Null Hypothesis (H0).")\r
    print("Conclusion: Statistically significant evidence that AI tutorials improve scores!")\r
else:\r
    print(f"\\nResult: p-value ({p_val:.4f}) >= alpha ({alpha}) --> FAIL TO REJECT H0.")\r
`,Se=`"""\r
Topic 6: Significance Threshold (\\alpha) and p-Value Decisions\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
def interpret_p_value(p_val, alpha=0.05):\r
    """\r
    Standard statistical decision engine.\r
    p-value represents the probability of observing sample data at least as extreme\r
    as what was recorded, assuming H0 is true.\r
    """\r
    print(f"Observed p-value: {p_val:.5f} (Significance Level \\u03b1 = {alpha})")\r
    if p_val < 0.001:\r
        return "Strong evidence against H0 (p < 0.001) - Highly Statistically Significant"\r
    elif p_val < alpha:\r
        return f"Evidence against H0 (p < {alpha}) - Statistically Significant"\r
    elif p_val < 0.10:\r
        return "Marginal / weak evidence against H0 (trend observed, but inconclusive)"\r
    else:\r
        return "Insufficient evidence against H0 (fail to reject null)"\r
\r
print(interpret_p_value(0.0032, 0.05))\r
print(interpret_p_value(0.2410, 0.05))\r
`,_e=`"""\r
Topic 6: Type I Error (\\alpha) vs Type II Error (\\beta) Matrix\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
# Confusion matrix in hypothesis testing vs machine learning:\r
\r
print("=========================================================================")\r
print("HYPOTHESIS TESTING ERROR MATRIX")\r
print("=========================================================================")\r
print(f"{'Decision':<25} | {'H0 is Actually True':<25} | {'H0 is Actually False'}")\r
print("-" * 75)\r
print(f"{'Reject H0':<25} | {'Type I Error (\\u03b1)':<25} | {'Correct Decision (Power = 1-\\u03b2)'}")\r
print(f"{'':<25} | {'(False Positive)':<25} | {'(True Positive)'}")\r
print("-" * 75)\r
print(f"{'Fail to Reject H0':<25} | {'Correct Decision (1-\\u03b1)':<25} | {'Type II Error (\\u03b2)'}")\r
print(f"{'':<25} | {'(True Negative)':<25} | {'(False Negative)'}")\r
print("=========================================================================")\r
`,de=`================================================================================\r
SCIPY OVERVIEW: TOPIC 6 - HYPOTHESIS TESTING BASICS\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS STATISTICAL HYPOTHESIS TESTING?\r
--------------------------------------------------------------------------------\r
- A formal mathematical method to decide whether experimental evidence in sample data\r
  is genuinely real or simply due to random chance.\r
\r
2. CORE CONCEPTS:\r
--------------------------------------------------------------------------------\r
- Null Hypothesis (H0)        : Statement of no effect, no difference, or status quo.\r
- Alternative Hypothesis (H1) : Statement that an effect or significant difference exists.\r
- Significance Level (\\alpha) : Probability of committing Type I Error (standard = 0.05 or 5%).\r
- p-Value                     : Probability of obtaining test results at least as extreme\r
                                as observed, assuming H0 is true.\r
\r
3. THE DECISION RULE:\r
--------------------------------------------------------------------------------\r
- If p-value < \\alpha (e.g. 0.05) : Reject H0 (Result is statistically significant).\r
- If p-value \\ge \\alpha           : Fail to reject H0 (Insufficient evidence).\r
\r
4. ERROR TAXONOMY (RELATION TO ML):\r
--------------------------------------------------------------------------------\r
- Type I Error (\\alpha) : False Positive (Rejecting a true H0 - claiming a feature is\r
                          useful when it is actually random noise).\r
- Type II Error (\\beta) : False Negative (Failing to reject a false H0 - missing a true signal).\r
- Statistical Power (1-\\beta): Probability of correctly detecting an actual effect.\r
\r
5. HYPOTHESIS TESTING IN MACHINE LEARNING:\r
--------------------------------------------------------------------------------\r
- Feature Selection: ANOVA / F-tests to select features correlated with targets.\r
- A/B Testing: Evaluating if model update v2 significantly outperforms model v1.\r
- Algorithm Comparison: Paired t-tests on cross-validation folds.\r
`,ee=[{id:1,question:"What does the Null Hypothesis (H0) represent in hypothesis testing?",options:["The statement that a strong and undeniable correlation exists","The default assumption of no effect, no difference, or no relationship between variables","The hypothesis that the sample size is too small","The machine learning loss function"],correctAnswer:1,explanation:"The Null Hypothesis (H0) is the baseline proposition that there is no true difference or effect, and that any observed variance is purely random noise."},{id:2,question:"If a statistical test produces a p-value of 0.012 at a significance level $\\alpha = 0.05$, what is the correct conclusion?",options:["Accept H0 because p-value is greater than zero","Reject H0 because p-value (0.012) is less than the significance threshold alpha (0.05)","Retest with another library","Inconclusive because sample size is not specified"],correctAnswer:1,explanation:"Because $p < \\alpha$, we reject the null hypothesis and conclude that the observed effect is statistically significant at the 5% level."},{id:3,question:"What is a Type I error in statistical decision making?",options:["Rejecting the null hypothesis when it is actually true (False Positive)","Failing to reject the null hypothesis when it is false (False Negative)","Dividing by zero in NumPy","Fitting an overparameterized deep neural net"],correctAnswer:0,explanation:"A Type I error occurs when we incorrectly reject a true null hypothesis (detecting an effect that does not actually exist, like a false alarm)."}];function Ce(){const[x,V]=n.useState("interactive"),[S,W]=n.useState(0),[f,k]=n.useState(!1),[i,D]=n.useState(.05),[l,X]=n.useState(.024),[h,Z]=n.useState({}),[c,q]=n.useState(!1),y=[{name:"01_null_vs_alt_hypothesis.py",code:we},{name:"02_p_value_interpretation_alpha.py",code:Se},{name:"03_type1_type2_errors_demo.py",code:_e}],P=o=>{navigator.clipboard.writeText(o),k(!0),setTimeout(()=>k(!1),2e3)},g=(o,d)=>{c||Z(M=>({...M,[o]:d}))},F=()=>{let o=0;return ee.forEach(d=>{h[d.id]===d.correctAnswer&&o++}),o},C=l<i;return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(re,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 6"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Hypothesis Testing Basics"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Master statistical significance, the Null vs Alternative Hypothesis framework ($H_0$ vs $H_1$), p-value thresholds ($\\alpha$), Type I / II errors, and ML model A/B validation."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Hypothesis Decision Studio",icon:U},{id:"code",label:"Python Code Lab",icon:G},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:H}].map(o=>{const d=o.icon,M=x===o.id;return e.jsxs("button",{onClick:()=>V(o.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${M?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(d,{className:"w-4 h-4"}),o.label]},o.id)})})]}),x==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(re,{className:"w-4 h-4"}),e.jsx("span",{children:"Hypothesis Decision Engine Simulator"})]}),e.jsx("div",{className:"flex gap-2",children:[.01,.05,.1].map(o=>e.jsxs("button",{onClick:()=>D(o),className:`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${i===o?"bg-emerald-600 text-white":"bg-slate-950 text-slate-400 hover:text-white"}`,children:["α = ",o]},o))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Simulated p-value:"}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:l.toFixed(3)})]}),e.jsx("input",{type:"range",min:"0.001",max:"0.200",step:"0.001",value:l,onChange:o=>X(parseFloat(o.target.value)),className:"w-full accent-emerald-500"})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-1",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Null Hypothesis ($H_0$):"})," No difference between models / treatments."]}),e.jsxs("div",{children:[e.jsx("b",{children:"Significance Level ($\\alpha$):"})," Threshold for false alarm tolerance (",i*100,"%)."]})]})]}),e.jsxs("div",{className:`p-6 rounded-2xl border transition-all ${C?"bg-emerald-950/40 border-emerald-500":"bg-amber-950/40 border-amber-500"}`,children:[e.jsx("div",{className:"flex items-center gap-2 text-xs uppercase font-mono tracking-wider mb-2",children:C?e.jsxs("span",{className:"text-emerald-400 font-bold flex items-center gap-1.5",children:[e.jsx(ue,{className:"w-4 h-4"})," REJECT NULL HYPOTHESIS (H0)"]}):e.jsxs("span",{className:"text-amber-400 font-bold flex items-center gap-1.5",children:[e.jsx(Q,{className:"w-4 h-4"})," FAIL TO REJECT H0"]})}),e.jsx("div",{className:"text-sm font-semibold text-white",children:C?`Statistically Significant Result (p = ${l.toFixed(3)} < α = ${i})`:`Inconclusive / No Significant Effect (p = ${l.toFixed(3)} ≥ α = ${i})`}),e.jsx("p",{className:"text-xs text-slate-300 mt-2 leading-relaxed",children:C?"The probability of observing this data purely by random chance is under your threshold. You have sufficient evidence to accept the Alternative Hypothesis (H1).":"Observed variation could easily occur by random sampling noise. Retain the status quo or collect larger sample sizes."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(he,{className:"w-4 h-4"}),e.jsx("span",{children:"Hypothesis Error Matrix & Relation to ML"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 border border-rose-900/50 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-400 flex items-center gap-1.5",children:[e.jsx(Q,{className:"w-4 h-4"}),e.jsx("span",{children:"Type I Error ($\\alpha$ / False Positive)"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Rejecting a true Null Hypothesis. Example in ML: Deploying a new feature because an A/B test falsely indicated higher user engagement due to random noise."})]}),e.jsxs("div",{className:"bg-slate-950 border border-amber-900/50 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"font-bold text-amber-400 flex items-center gap-1.5",children:[e.jsx(Q,{className:"w-4 h-4"}),e.jsx("span",{children:"Type II Error ($\\beta$ / False Negative)"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Failing to reject a false Null Hypothesis. Example in ML: Discarding a genuinely superior neural net model because the evaluation test was underpowered."})]})]})]})]}),x==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:y.map((o,d)=>e.jsx("button",{onClick:()=>W(d),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${S===d?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800"}`,children:o.name},d))}),e.jsxs("button",{onClick:()=>P(y[S].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Code"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300",children:e.jsx("pre",{children:y[S].code})})]}),x==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Classroom Printable Notes"})]}),e.jsxs("button",{onClick:()=>P(de),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Notes"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap",children:de})]}),x==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(H,{className:"w-4 h-4"}),e.jsx("span",{children:"Concept Validation & Knowledge Check"})]}),c&&e.jsxs("div",{className:"px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-semibold",children:["Score: ",F()," / ",ee.length]})]}),e.jsx("div",{className:"space-y-6",children:ee.map((o,d)=>{const M=h[o.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white",children:[d+1,". ",o.question]}),e.jsx("div",{className:"grid grid-cols-1 gap-2",children:o.options.map((A,u)=>{let v="bg-slate-900 hover:bg-slate-800/80 border-slate-800 text-slate-300";return M===u&&(v="bg-emerald-950 border-emerald-500 text-white"),c&&(u===o.correctAnswer?v="bg-emerald-900/80 border-emerald-500 text-white font-semibold":M===u&&M!==o.correctAnswer&&(v="bg-rose-950 border-rose-500 text-rose-200")),e.jsx("button",{onClick:()=>g(o.id,u),className:`p-3 rounded-lg border text-left text-xs transition-all ${v}`,children:A},u)})}),c&&e.jsxs("div",{className:"mt-3 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-semibold text-emerald-400",children:"Explanation: "}),e.jsx("span",{children:o.explanation})]})]},o.id)})}),e.jsx("div",{className:"flex justify-end pt-4 border-t border-slate-800",children:e.jsx("button",{onClick:()=>q(!c),className:"px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/30",children:c?"Reset Quiz":"Submit Answers"})})]})]})})}const Oe=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})),Ae=`"""\r
Topic 7: One-Sample Student's t-Test via scipy.stats.ttest_1samp\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Problem Statement: An ICSE/ISC coaching center in Shyamnagar claims their students \r
# achieve an average of 80 marks in computer science.\r
# We sample 10 students:\r
sample_marks = np.array([82, 85, 88, 79, 84, 91, 87, 83, 86, 90])\r
claimed_mean = 80.0\r
\r
# Run 1-sample t-test\r
t_stat, p_val = stats.ttest_1samp(sample_marks, popmean=claimed_mean)\r
\r
print("--- 1-Sample Student's t-Test ---")\r
print(f"Sample Observations : {sample_marks}")\r
print(f"Sample Mean         : {np.mean(sample_marks):.2f}")\r
print(f"Hypothesized Mean   : {claimed_mean}")\r
print(f"t-statistic         : {t_stat:.4f}")\r
print(f"p-value (two-sided) : {p_val:.6f}")\r
\r
alpha = 0.05\r
if p_val < alpha:\r
    print(f"\\nConclusion: Reject H0 at alpha={alpha}. The true mean is significantly higher than {claimed_mean}!")\r
else:\r
    print(f"\\nConclusion: Fail to reject H0. No significant difference from {claimed_mean}.")\r
`,Te=`"""\r
Topic 7: Independent Two-Sample t-Test via scipy.stats.ttest_ind\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Comparing convergence iterations between two machine learning optimizers\r
# Optimizer A (Standard SGD):\r
group_a = np.array([45, 52, 48, 55, 50, 49, 53, 47, 51])\r
# Optimizer B (Adam Optimizer with momentum):\r
group_b = np.array([32, 35, 29, 38, 34, 30, 36, 31, 33])\r
\r
# Independent two-sample t-test (equal_var=False performs Welch's robust t-test)\r
t_stat, p_val = stats.ttest_ind(group_a, group_b, equal_var=False)\r
\r
print("--- Independent 2-Sample Welch's t-Test ---")\r
print(f"Group A Mean (SGD)  : {np.mean(group_a):.2f} epochs")\r
print(f"Group B Mean (Adam) : {np.mean(group_b):.2f} epochs")\r
print(f"t-statistic         : {t_stat:.4f}")\r
print(f"p-value             : {p_val:.8f}")\r
\r
if p_val < 0.01:\r
    print("\\nConclusion: Adam optimizer converges with significantly fewer epochs than SGD (p < 0.01)!")\r
`,$e=`"""\r
Topic 7: Paired t-Test (stats.ttest_rel) for Model Comparison Across K-Folds\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# 10-Fold Cross-Validation accuracy scores (%) for two models on the exact same folds\r
model_random_forest = np.array([88.2, 89.1, 87.5, 90.0, 88.8, 89.5, 87.9, 90.2, 88.4, 89.8])\r
model_decision_tree = np.array([82.1, 83.5, 81.9, 84.0, 82.5, 83.8, 81.2, 84.5, 82.0, 83.1])\r
\r
# Paired related samples t-test\r
t_stat, p_val = stats.ttest_rel(model_random_forest, model_decision_tree)\r
\r
print("--- 10-Fold Cross-Validation Paired t-Test ---")\r
print(f"Random Forest Mean Accuracy : {np.mean(model_random_forest):.2f}%")\r
print(f"Decision Tree Mean Accuracy : {np.mean(model_decision_tree):.2f}%")\r
print(f"Paired t-statistic          : {t_stat:.4f}")\r
print(f"p-value                     : {p_val:.10f}")\r
print("\\nConclusion: The ensemble Random Forest outperforms single Decision Tree with extreme statistical significance.")\r
`,ce=`================================================================================\r
SCIPY OVERVIEW: TOPIC 7 - SCIPY.STATS.TTEST_IND AND TTEST_1SAMP\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. THE THREE STUDENT'S T-TEST VARIANTS IN SCIPY:\r
--------------------------------------------------------------------------------\r
1. \`stats.ttest_1samp(a, popmean)\`:\r
   - Compares the sample mean of vector \`a\` against a known benchmark scalar \`popmean\`.\r
   - Null Hypothesis $H_0: \\mu = \\mu_0$.\r
\r
2. \`stats.ttest_ind(a, b, equal_var=False)\`:\r
   - Compares means between two independent, unrelated groups \`a\` and \`b\`.\r
   - Setting \`equal_var=False\` performs Welch's t-test (which does not assume equal\r
     population variances - standard industry recommendation).\r
   - Null Hypothesis $H_0: \\mu_A = \\mu_B$.\r
\r
3. \`stats.ttest_rel(a, b)\`:\r
   - Compares two paired, dependent measurements on the exact same subjects or folds\r
     (e.g., comparing Model A vs Model B on the exact same 10 CV test folds).\r
\r
2. PRACTICAL MACHINE LEARNING USE CASES:\r
--------------------------------------------------------------------------------\r
- Model Benchmark Validation: Determining if accuracy gain (+1.8%) from hyperparameter\r
  tuning is statistically real or a random fluke.\r
- A/B Testing Web Deployments: Testing conversion rate changes between UI designs.\r
- Feature Target Independence: Assessing whether binary classification target labels\r
  exhibit significantly different feature means.\r
`,te=[{id:1,question:"When should you use `scipy.stats.ttest_rel()` instead of `scipy.stats.ttest_ind()` in Machine Learning?",options:["When comparing two completely independent groups of users from different cities","When evaluating two different ML algorithms on the exact same cross-validation test folds (paired observations)","When the dataset is larger than 1,000,000 rows","When features are categorical strings"],correctAnswer:1,explanation:"`ttest_rel()` is for paired/related samples, such as evaluating two models tested on identical CV splits."},{id:2,question:"Why is `equal_var=False` recommended when running `scipy.stats.ttest_ind(a, b)`?",options:["It disables calculations to run faster","It performs Welch's t-test, which does not assume equal population variance and prevents inflated Type I error rates","It forces both datasets to have zero variance","It converts the test to a Chi-Square test"],correctAnswer:1,explanation:"Welch's t-test (`equal_var=False`) is robust and does not assume equal variances between the two groups."},{id:3,question:"What does `scipy.stats.ttest_1samp(sample, popmean=70)` test?",options:["Whether the sample mean differs significantly from the hypothesized population mean of 70","Whether the sample size is equal to 70","Whether all values in sample are greater than 70","Whether the standard deviation is 70"],correctAnswer:0,explanation:"`ttest_1samp` evaluates the null hypothesis that the true population mean equals the specified scalar `popmean`."}];function ke(){const[x,V]=n.useState("interactive"),[S,W]=n.useState(0),[f,k]=n.useState(!1),[i,D]=n.useState("2samp"),[l,X]=n.useState(75),[h,Z]=n.useState("88, 89, 87, 90, 88, 89, 87, 90, 88, 89"),[c,q]=n.useState("82, 83, 81, 84, 82, 83, 81, 84, 82, 83"),[y,P]=n.useState({}),[g,F]=n.useState(!1),C=[{name:"01_one_sample_ttest_1samp.py",code:Ae},{name:"02_independent_two_sample_ttest_ind.py",code:Te},{name:"03_paired_ttest_rel_model_eval.py",code:$e}],o=s=>{navigator.clipboard.writeText(s),k(!0),setTimeout(()=>k(!1),2e3)},d=(s,t)=>{g||P(p=>({...p,[s]:t}))},M=()=>{let s=0;return te.forEach(t=>{y[t.id]===t.correctAnswer&&s++}),s},A=s=>s.split(",").map(t=>parseFloat(t.trim())).filter(t=>!isNaN(t)),u=A(h),v=A(c),K=s=>s.length>0?s.reduce((t,p)=>t+p,0)/s.length:0,T=(s,t)=>s.length>1?s.reduce((p,w)=>p+Math.pow(w-t,2),0)/(s.length-1):0,j=K(u),E=T(u,j),a=u.length,m=K(v),N=T(v,m),$=v.length;let I=0,b=1;if(i==="1samp"&&a>1){const s=Math.sqrt(E/a);I=s>0?(j-l)/s:0,b=a-1}else if(i==="2samp"&&a>1&&$>1){const s=Math.sqrt(E/a+N/$);I=s>0?(j-m)/s:0;const t=Math.pow(E/a+N/$,2),p=Math.pow(E/a,2)/(a-1)+Math.pow(N/$,2)/($-1);b=p>0?t/p:1}const r=Math.min(1,2*(1-(s=>{const t=1/(1+.2316419*Math.abs(s)),w=.3989423*Math.exp(-s*s/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return s>0?1-w:w})(Math.abs(I))));return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(re,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 7"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"scipy.stats.ttest_ind & ttest_1samp"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Perform Student’s and Welch’s t-tests in Python. Compare sample means against target benchmarks and statistically validate ML model cross-validation benchmarks."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"t-Test Calculation Engine",icon:U},{id:"code",label:"Python Code Lab",icon:G},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:H}].map(s=>{const t=s.icon,p=x===s.id;return e.jsxs("button",{onClick:()=>V(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${p?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(t,{className:"w-4 h-4"}),s.label]},s.id)})})]}),x==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(be,{className:"w-4 h-4"}),e.jsx("span",{children:"Select Test Method"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>D("2samp"),className:`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${i==="2samp"?"bg-emerald-600 text-white":"bg-slate-950 text-slate-400"}`,children:"2-Sample Independent (ttest_ind)"}),e.jsx("button",{onClick:()=>D("1samp"),className:`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${i==="1samp"?"bg-emerald-600 text-white":"bg-slate-950 text-slate-400"}`,children:"1-Sample Benchmark (ttest_1samp)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:i==="2samp"?"Group A / Model 1 Scores (e.g. Random Forest %):":"Sample Measurements:"}),e.jsx("input",{type:"text",value:h,onChange:s=>Z(s.target.value),className:"w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["Mean: ",j.toFixed(2)," | n = ",a]})]}),i==="2samp"?e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Group B / Model 2 Scores (e.g. Decision Tree %):"}),e.jsx("input",{type:"text",value:c,onChange:s=>q(s.target.value),className:"w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-cyan-400 focus:outline-none focus:border-emerald-500"}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["Mean: ",m.toFixed(2)," | n = ",$]})]}):e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Hypothesized Population Mean (\\mu_0):"}),e.jsx("input",{type:"number",value:l,onChange:s=>X(Number(s.target.value)),className:"w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-cyan-400 focus:outline-none focus:border-emerald-500"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"t-Statistic"}),e.jsx("div",{className:"text-2xl font-bold text-emerald-400 font-mono",children:I.toFixed(4)}),e.jsxs("span",{className:"text-[11px] text-slate-500",children:["Degrees of freedom: ",b.toFixed(1)]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Two-Tailed p-Value"}),e.jsx("div",{className:"text-2xl font-bold text-teal-400 font-mono",children:r<1e-4?"< 0.0001":r.toFixed(4)}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Significance Level \\alpha = 0.05"})]}),e.jsxs("div",{className:`border rounded-2xl p-5 space-y-1 ${r<.05?"bg-emerald-950/40 border-emerald-500":"bg-amber-950/40 border-amber-500"}`,children:[e.jsx("span",{className:"text-xs font-bold font-mono",children:r<.05?"STATISTICALLY SIGNIFICANT":"NOT SIGNIFICANT"}),e.jsx("div",{className:"text-xs text-slate-300 leading-relaxed mt-1",children:r<.05?`Reject H0: The difference of ${Math.abs(j-(i==="2samp"?m:l)).toFixed(2)} is real and unlikely due to noise.`:"Fail to reject H0: Not enough statistical evidence to claim difference."})]})]})]}),x==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:C.map((s,t)=>e.jsx("button",{onClick:()=>W(t),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${S===t?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800"}`,children:s.name},t))}),e.jsxs("button",{onClick:()=>o(C[S].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Code"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300",children:e.jsx("pre",{children:C[S].code})})]}),x==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Classroom Printable Notes"})]}),e.jsxs("button",{onClick:()=>o(ce),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Notes"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap",children:ce})]}),x==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(H,{className:"w-4 h-4"}),e.jsx("span",{children:"Concept Validation & Knowledge Check"})]}),g&&e.jsxs("div",{className:"px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-semibold",children:["Score: ",M()," / ",te.length]})]}),e.jsx("div",{className:"space-y-6",children:te.map((s,t)=>{const p=y[s.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white",children:[t+1,". ",s.question]}),e.jsx("div",{className:"grid grid-cols-1 gap-2",children:s.options.map((w,z)=>{let L="bg-slate-900 hover:bg-slate-800/80 border-slate-800 text-slate-300";return p===z&&(L="bg-emerald-950 border-emerald-500 text-white"),g&&(z===s.correctAnswer?L="bg-emerald-900/80 border-emerald-500 text-white font-semibold":p===z&&p!==s.correctAnswer&&(L="bg-rose-950 border-rose-500 text-rose-200")),e.jsx("button",{onClick:()=>d(s.id,z),className:`p-3 rounded-lg border text-left text-xs transition-all ${L}`,children:w},z)})}),g&&e.jsxs("div",{className:"mt-3 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-semibold text-emerald-400",children:"Explanation: "}),e.jsx("span",{children:s.explanation})]})]},s.id)})}),e.jsx("div",{className:"flex justify-end pt-4 border-t border-slate-800",children:e.jsx("button",{onClick:()=>F(!g),className:"px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/30",children:g?"Reset Quiz":"Submit Answers"})})]})]})})}const Ve=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})),Me=`"""\r
Topic 8: Spatial Distance Metrics in scipy.spatial.distance\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy.spatial import distance\r
\r
# Two 2D feature points (e.g. house area and distance from Kolkata metro)\r
pt_a = np.array([2.0, 3.0])\r
pt_b = np.array([6.0, 7.0])\r
\r
# 1. Euclidean Distance (L2 norm) : \\sqrt{\\sum (u_i - v_i)^2}\r
d_euclid = distance.euclidean(pt_a, pt_b)\r
\r
# 2. Manhattan / Cityblock Distance (L1 norm) : \\sum |u_i - v_i|\r
d_manhattan = distance.cityblock(pt_a, pt_b)\r
\r
# 3. Chebyshev Distance (L_\\infty norm) : \\max |u_i - v_i|\r
d_chebyshev = distance.chebyshev(pt_a, pt_b)\r
\r
# 4. Cosine Distance : 1 - (u \\cdot v) / (||u|| ||v||)\r
d_cosine = distance.cosine(pt_a, pt_b)\r
\r
# 5. Minkowski Distance (generalized Lp norm, e.g. p=3)\r
d_minkowski = distance.minkowski(pt_a, pt_b, p=3)\r
\r
print("--- Distance Calculations between Point A and Point B ---")\r
print(f"Point A: {pt_a}, Point B: {pt_b}\\n")\r
print(f"1. Euclidean (L2) Distance  : {d_euclid:.4f}")\r
print(f"2. Manhattan (L1) Distance  : {d_manhattan:.4f}")\r
print(f"3. Chebyshev (L_inf)        : {d_chebyshev:.4f}")\r
print(f"4. Cosine Distance (1-cos)  : {d_cosine:.4f}")\r
print(f"5. Minkowski (p=3) Distance : {d_minkowski:.4f}")\r
`,Ie=`"""\r
Topic 8: Pairwise Distance Matrices via cdist and pdist\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy.spatial.distance import cdist, pdist, squareform\r
\r
# Matrix of 3 training points in 2D\r
X_train = np.array([\r
    [1.0, 2.0],\r
    [2.0, 4.0],\r
    [5.0, 8.0]\r
])\r
\r
# Matrix of 2 test points to classify via KNN\r
X_test = np.array([\r
    [1.5, 2.5],\r
    [4.0, 7.0]\r
])\r
\r
# cdist computes all pairwise distances between every row in X_test and every row in X_train\r
dist_matrix = cdist(X_test, X_train, metric='euclidean')\r
\r
print("--- Pairwise Cross-Distance Matrix (cdist) ---")\r
print("Shape (n_test, n_train):", dist_matrix.shape)\r
print("Distance Matrix (Rows = Test Points, Cols = Train Points):")\r
print(np.round(dist_matrix, 3))\r
\r
# pdist computes condensed pairwise distances between all pairs in X_train\r
condensed = pdist(X_train, metric='cityblock')\r
square_mat = squareform(condensed)\r
print("\\n--- Self Pairwise Manhattan Matrix (squareform(pdist)) ---")\r
print(square_mat)\r
`,Ee=`"""\r
Topic 8: Fast O(log N) Nearest Neighbor Lookups using scipy.spatial.KDTree\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy.spatial import KDTree\r
\r
# Simulate 1,000 spatial points in 2D coordinate space (e.g. store locations)\r
np.random.seed(42)\r
locations = np.random.uniform(0, 100, size=(1000, 2))\r
\r
# Build KDTree index structure\r
tree = KDTree(locations)\r
\r
# Query point: User's live GPS coordinates in Barrackpore\r
query_pt = np.array([45.2, 67.8])\r
\r
# Query nearest 3 neighbors (k=3)\r
distances, indices = tree.query(query_pt, k=3)\r
\r
print("--- KDTree O(log N) KNN Spatial Search ---")\r
print(f"User Location: {query_pt}\\n")\r
for i, (dist, idx) in enumerate(zip(distances, indices), 1):\r
    nearest_coords = locations[idx]\r
    print(f"Neighbor #{i}: Index {idx} at coordinates {nearest_coords.round(2)}, Distance: {dist:.3f}")\r
`,me=`================================================================================\r
SCIPY OVERVIEW: TOPIC 8 - SCIPY.SPATIAL: DISTANCE METRICS\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SCIPY.SPATIAL?\r
--------------------------------------------------------------------------------\r
- \`scipy.spatial\` and \`scipy.spatial.distance\` provide optimized algorithms\r
  for computing spatial geometric relationships, distances, and spatial index trees.\r
\r
2. CORE DISTANCE FORMULAS:\r
--------------------------------------------------------------------------------\r
1. Euclidean Distance (L2 norm):\r
   d(u, v) = \\sqrt{\\sum_{i=1}^n (u_i - v_i)^2}\r
   Function: \`distance.euclidean(u, v)\`\r
\r
2. Manhattan / Cityblock Distance (L1 norm):\r
   d(u, v) = \\sum_{i=1}^n |u_i - v_i|\r
   Function: \`distance.cityblock(u, v)\` (preferred for high-dimensional or grid data).\r
\r
3. Chebyshev Distance (L_\\infty norm):\r
   d(u, v) = \\max_i |u_i - v_i| (chessboard king moves).\r
   Function: \`distance.chebyshev(u, v)\`\r
\r
4. Cosine Distance:\r
   d(u, v) = 1 - \\frac{u \\cdot v}{||u||_2 ||v||_2}\r
   Function: \`distance.cosine(u, v)\` (essential for text embeddings & TF-IDF vectors).\r
\r
5. Minkowski Distance (L_p generalized norm):\r
   d(u, v) = \\left( \\sum_{i=1}^n |u_i - v_i|^p \\right)^{1/p}\r
   Function: \`distance.minkowski(u, v, p=p)\`\r
\r
3. BATCH MATRIX TOOLS:\r
--------------------------------------------------------------------------------\r
- \`cdist(XA, XB, metric='euclidean')\`: Computes distance between each pair of the two collections.\r
- \`pdist(X, metric='cityblock')\`      : Computes pairwise distances between observations in n-D space.\r
- \`KDTree(data)\`                      : Spatial binary partitioning tree for $O(\\log N)$ nearest-neighbor queries.\r
`,se=[{id:1,question:"Which distance metric is calculated as the sum of absolute coordinate differences: $\\sum |x_i - y_i|$?",options:["Euclidean distance (L2)","Manhattan / Cityblock distance (L1)","Cosine distance","Chebyshev distance"],correctAnswer:1,explanation:"Manhattan distance (implemented as `scipy.spatial.distance.cityblock`) sums the absolute differences along each dimension."},{id:2,question:"What function in `scipy.spatial.distance` computes cross-pairwise distances between two matrices XA (size M) and XB (size N)?",options:["distance.cdist(XA, XB)","distance.pdist(XA)","distance.cross(XA, XB)","distance.matrix_diff(XA, XB)"],correctAnswer:0,explanation:"`cdist(XA, XB)` generates an (M x N) matrix containing pairwise distances between all pairs of rows in XA and XB."},{id:3,question:"What is the primary advantage of building a `scipy.spatial.KDTree` over brute-force pairwise distance comparisons for KNN queries?",options:["KDTree eliminates all memory usage","KDTree reduces nearest-neighbor search complexity from $O(N)$ to $O(\\log N)$ by partitioning spatial search space","KDTree only works with 1D data","KDTree converts coordinates to text strings"],correctAnswer:1,explanation:"A KDTree organizes spatial coordinates in a k-dimensional binary search tree, enabling sub-linear $O(\\log N)$ nearest neighbor queries."}];function ze(){const[x,V]=n.useState("interactive"),[S,W]=n.useState(0),[f,k]=n.useState(!1),[i,D]=n.useState(2),[l,X]=n.useState(3),[h,Z]=n.useState(8),[c,q]=n.useState(9),[y,P]=n.useState({}),[g,F]=n.useState(!1),C=[{name:"01_distance_metrics_overview.py",code:Me},{name:"02_pairwise_distances_cdist_pdist.py",code:Ie},{name:"03_kdtree_fast_nearest_neighbors.py",code:Ee}],o=r=>{navigator.clipboard.writeText(r),k(!0),setTimeout(()=>k(!1),2e3)},d=(r,s)=>{g||P(t=>({...t,[r]:s}))},M=()=>{let r=0;return se.forEach(s=>{y[s.id]===s.correctAnswer&&r++}),r},A=Math.abs(h-i),u=Math.abs(c-l),v=Math.sqrt(A*A+u*u),K=A+u,T=Math.max(A,u),j=i*h+l*c,E=Math.sqrt(i*i+l*l),a=Math.sqrt(h*h+c*c),m=E>0&&a>0?1-j/(E*a):0,N=25,$=25,I=275,b=r=>$+r*N,_=r=>I-r*N;return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ie,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 8"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"scipy.spatial: Distance Metrics"}),e.jsxs("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:["Master geometric and vector distances in Machine Learning. Compare Euclidean ($L_2$), Manhattan ($L_1$), Chebyshev, and Cosine distance, alongside batch ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"cdist()"})," and ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"KDTree"}),"."]})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Spatial Distance Explorer Studio",icon:U},{id:"code",label:"Python Code Lab",icon:G},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:H}].map(r=>{const s=r.icon,t=x===r.id;return e.jsxs("button",{onClick:()=>V(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${t?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(s,{className:"w-4 h-4"}),r.label]},r.id)})})]}),x==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(fe,{className:"w-4 h-4"}),e.jsx("span",{children:"Feature Coordinate Controls"})]}),e.jsxs("div",{className:"space-y-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-400",children:"Point A (u)"}),e.jsxs("span",{className:"font-mono text-emerald-300",children:["(",i,", ",l,")"]})]}),e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-400",children:["X-coord: ",i]}),e.jsx("input",{type:"range",min:"0",max:"10",value:i,onChange:r=>D(Number(r.target.value)),className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-400",children:["Y-coord: ",l]}),e.jsx("input",{type:"range",min:"0",max:"10",value:l,onChange:r=>X(Number(r.target.value)),className:"w-full accent-emerald-500"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-400",children:"Point B (v)"}),e.jsxs("span",{className:"font-mono text-cyan-300",children:["(",h,", ",c,")"]})]}),e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-400",children:["X-coord: ",h]}),e.jsx("input",{type:"range",min:"0",max:"10",value:h,onChange:r=>Z(Number(r.target.value)),className:"w-full accent-cyan-500"})]}),e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-400",children:["Y-coord: ",c]}),e.jsx("input",{type:"range",min:"0",max:"10",value:c,onChange:r=>q(Number(r.target.value)),className:"w-full accent-cyan-500"})]})]})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(ie,{className:"w-4 h-4"}),e.jsx("span",{children:"2D Coordinate Distance Canvas"})]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Δx = ",A,", Δy = ",u]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 300 300",className:"w-64 h-64 overflow-visible",children:[[0,2,4,6,8,10].map(r=>e.jsxs("g",{children:[e.jsx("line",{x1:b(r),y1:_(0),x2:b(r),y2:_(10),stroke:"#1e293b",strokeWidth:"1"}),e.jsx("line",{x1:b(0),y1:_(r),x2:b(10),y2:_(r),stroke:"#1e293b",strokeWidth:"1"})]},r)),e.jsx("polyline",{fill:"none",stroke:"#f59e0b",strokeWidth:"2",strokeDasharray:"4 4",points:`${b(i)},${_(l)} ${b(h)},${_(l)} ${b(h)},${_(c)}`}),e.jsx("line",{x1:b(i),y1:_(l),x2:b(h),y2:_(c),stroke:"#10b981",strokeWidth:"2.5"}),e.jsx("circle",{cx:b(i),cy:_(l),r:"6",fill:"#10b981"}),e.jsx("text",{x:b(i)-15,y:_(l)-8,fill:"#10b981",fontSize:"11",fontWeight:"bold",children:"A"}),e.jsx("circle",{cx:b(h),cy:_(c),r:"6",fill:"#38bdf8"}),e.jsx("text",{x:b(h)+8,y:_(c)+4,fill:"#38bdf8",fontSize:"11",fontWeight:"bold",children:"B"})]})}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Euclidean (L2)"}),e.jsx("div",{className:"text-lg font-bold text-emerald-400 font-mono mt-0.5",children:v.toFixed(3)}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Direct distance"})]}),e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Manhattan (L1)"}),e.jsx("div",{className:"text-lg font-bold text-amber-400 font-mono mt-0.5",children:K.toFixed(3)}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Grid step sum"})]}),e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Chebyshev (L∞)"}),e.jsx("div",{className:"text-lg font-bold text-teal-400 font-mono mt-0.5",children:T.toFixed(3)}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Max coordinate delta"})]}),e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-[11px] text-slate-400",children:"Cosine Distance"}),e.jsx("div",{className:"text-lg font-bold text-cyan-400 font-mono mt-0.5",children:m.toFixed(4)}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"1 - Cosine similarity"})]})]})]})]}),x==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:C.map((r,s)=>e.jsx("button",{onClick:()=>W(s),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${S===s?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800"}`,children:r.name},s))}),e.jsxs("button",{onClick:()=>o(C[S].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Code"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300",children:e.jsx("pre",{children:C[S].code})})]}),x==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Classroom Printable Notes"})]}),e.jsxs("button",{onClick:()=>o(me),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Notes"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap",children:me})]}),x==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(H,{className:"w-4 h-4"}),e.jsx("span",{children:"Concept Validation & Knowledge Check"})]}),g&&e.jsxs("div",{className:"px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-semibold",children:["Score: ",M()," / ",se.length]})]}),e.jsx("div",{className:"space-y-6",children:se.map((r,s)=>{const t=y[r.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white",children:[s+1,". ",r.question]}),e.jsx("div",{className:"grid grid-cols-1 gap-2",children:r.options.map((p,w)=>{let z="bg-slate-900 hover:bg-slate-800/80 border-slate-800 text-slate-300";return t===w&&(z="bg-emerald-950 border-emerald-500 text-white"),g&&(w===r.correctAnswer?z="bg-emerald-900/80 border-emerald-500 text-white font-semibold":t===w&&t!==r.correctAnswer&&(z="bg-rose-950 border-rose-500 text-rose-200")),e.jsx("button",{onClick:()=>d(r.id,w),className:`p-3 rounded-lg border text-left text-xs transition-all ${z}`,children:p},w)})}),g&&e.jsxs("div",{className:"mt-3 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-semibold text-emerald-400",children:"Explanation: "}),e.jsx("span",{children:r.explanation})]})]},r.id)})}),e.jsx("div",{className:"flex justify-end pt-4 border-t border-slate-800",children:e.jsx("button",{onClick:()=>F(!g),className:"px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/30",children:g?"Reset Quiz":"Submit Answers"})})]})]})})}const We=Object.freeze(Object.defineProperty({__proto__:null,default:ze},Symbol.toStringTag,{value:"Module"})),De=`"""\r
Topic 9: Matrix Inverses and Solving Linear Systems via scipy.linalg\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import linalg\r
\r
# System of Linear Equations:\r
# 3x + 2y = 18\r
# 1x + 4y = 16\r
\r
A = np.array([[3.0, 2.0], [1.0, 4.0]])\r
b = np.array([18.0, 16.0])\r
\r
# 1. Solving Ax = b directly via LAPACK solve (preferred over inv(A) @ b)\r
x = linalg.solve(A, b)\r
\r
# 2. Matrix Inversion: A^{-1}\r
A_inv = linalg.inv(A)\r
\r
print("--- System of Linear Equations ---")\r
print(f"Matrix A:\\n{A}")\r
print(f"Vector b: {b}\\n")\r
print(f"Exact Solution x: {x}  (x = {x[0]:.2f}, y = {x[1]:.2f})")\r
print(f"\\nMatrix Inverse A^(-1):\\n{A_inv}")\r
\r
# Verification: A @ A_inv = Identity matrix I\r
I = A @ A_inv\r
print(f"\\nVerification A @ A_inv:\\n{np.round(I, 4)}")\r
`,Pe=`"""\r
Topic 9: Determinants, Eigenvalues, and Eigenvectors (PCA Foundation)\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import linalg\r
\r
# Covariance / Transformation Matrix:\r
M = np.array([\r
    [4.0, 2.0],\r
    [1.0, 3.0]\r
])\r
\r
# 1. Determinant (Scaling factor of area/volume)\r
det_val = linalg.det(M)\r
print(f"Matrix M:\\n{M}")\r
print(f"Determinant det(M): {det_val:.4f}")\r
\r
# 2. Eigenvalues (\\lambda) and Eigenvectors (v): M v = \\lambda v\r
eigenvalues, eigenvectors = linalg.eig(M)\r
\r
print("\\n--- Eigen Decomposition (Foundational for PCA) ---")\r
print("Eigenvalues (Variance magnitude along principal axes):")\r
for i, val in enumerate(eigenvalues.real, 1):\r
    print(f" \\u03bb_{i} = {val:.4f}")\r
\r
print("\\nEigenvectors (Columns represent orthogonal principal directions):")\r
print(np.round(eigenvectors.real, 4))\r
`,Fe=`"""\r
Topic 9: LU and Singular Value Decomposition (SVD)\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import linalg\r
\r
# Feature dataset matrix with 4 samples and 2 features\r
X = np.array([\r
    [2.5, 2.4],\r
    [0.5, 0.7],\r
    [2.2, 2.9],\r
    [1.9, 2.2]\r
])\r
\r
# Singular Value Decomposition: X = U \\Sigma V^T\r
# Core mathematical backbone of PCA, Latent Semantic Analysis, and Matrix Factorization\r
U, s, Vt = linalg.svd(X)\r
\r
print("--- Singular Value Decomposition (SVD) ---")\r
print("Input Matrix X shape:", X.shape)\r
print("\\n1. Left Singular Matrix U (Sample space projection):")\r
print(np.round(U, 3))\r
\r
print("\\n2. Singular Values \\u03a3 (Eigen-energy of features):")\r
print(np.round(s, 3))\r
\r
print("\\n3. Right Singular Matrix V^T (Principal Component directions):")\r
print(np.round(Vt, 3))\r
`,pe=`================================================================================\r
SCIPY OVERVIEW: TOPIC 9 - SCIPY.LINALG: BASIC LINEAR ALGEBRA\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SCIPY.LINALG?\r
--------------------------------------------------------------------------------\r
- Contains the full suite of LAPACK (Linear Algebra Package) and BLAS (Basic Linear\r
  Algebra Subprograms) routines compiled in Fortran and C.\r
- Always preferred over \`numpy.linalg\` in scientific and ML workflows.\r
\r
2. CORE MATRIX ROUTINES:\r
--------------------------------------------------------------------------------\r
1. \`linalg.solve(A, b)\`:\r
   - Solves $A x = b$ in $O(N^3/3)$ using LU factorization.\r
   - Numerically superior and ~2x faster than calculating \`linalg.inv(A) @ b\`.\r
\r
2. \`linalg.inv(A)\`:\r
   - Computes explicit inverse $A^{-1}$ such that $A A^{-1} = I$.\r
   - Matrix must be square and non-singular ($\\det(A) \\ne 0$).\r
\r
3. \`linalg.det(A)\`:\r
   - Determinant of square matrix $A$.\r
\r
4. \`linalg.eig(A)\`:\r
   - Computes eigenvalues $\\lambda$ and eigenvectors $v$ such that $A v = \\lambda v$.\r
   - Foundation for Principal Component Analysis (PCA) and Spectral Clustering.\r
\r
5. \`linalg.svd(A)\`:\r
   - Singular Value Decomposition: factorizes any matrix into $A = U \\Sigma V^T$.\r
   - Backbone of dimensionality reduction, recommender systems, and pseudoinverse.\r
\r
6. \`linalg.lu(A)\`:\r
   - LU Decomposition $P L U = A$ (Lower and Upper triangular matrices).\r
`,ae=[{id:1,question:"Why is `scipy.linalg.solve(A, b)` preferred over `scipy.linalg.inv(A) @ b` when solving linear systems?",options:["`solve()` does not require NumPy","`solve()` uses LU factorization directly, avoiding explicit matrix inversion, making it ~2x faster and significantly more numerically stable","`inv()` only works on integer values","There is no difference"],correctAnswer:1,explanation:"Direct solving via LU/Cholesky decomposition avoids computing matrix inverses explicitly, preventing floating-point truncation errors and reducing compute time."},{id:2,question:"Which linear algebra decomposition in `scipy.linalg` factorizes a matrix into $U \\Sigma V^T$ and forms the foundation of PCA and TruncatedSVD?",options:["linalg.svd()","linalg.det()","linalg.inv()","linalg.norm()"],correctAnswer:0,explanation:"`linalg.svd()` computes the Singular Value Decomposition $U \\Sigma V^T$, which decomposes data into orthogonal principal singular directions."},{id:3,question:"What is required for a square matrix $A$ to be invertible via `scipy.linalg.inv(A)`?",options:["All entries must be positive","The determinant must be non-zero (\\det(A) != 0), meaning columns/rows are linearly independent","Matrix dimensions must be prime numbers","The trace must be equal to 1"],correctAnswer:1,explanation:"A matrix is invertible (non-singular) if and only if its determinant is non-zero."}];function Le(){const[x,V]=n.useState("interactive"),[S,W]=n.useState(0),[f,k]=n.useState(!1),[i,D]=n.useState(3),[l,X]=n.useState(2),[h,Z]=n.useState(1),[c,q]=n.useState(4),[y,P]=n.useState(18),[g,F]=n.useState(16),[C,o]=n.useState({}),[d,M]=n.useState(!1),A=[{name:"01_matrix_inverse_and_solve.py",code:De},{name:"02_determinant_and_eigenvalues.py",code:Pe},{name:"03_lu_and_svd_decomposition.py",code:Fe}],u=t=>{navigator.clipboard.writeText(t),k(!0),setTimeout(()=>k(!1),2e3)},v=(t,p)=>{d||o(w=>({...w,[t]:p}))},K=()=>{let t=0;return ae.forEach(p=>{C[p.id]===p.correctAnswer&&t++}),t},T=i*c-l*h,j=Math.abs(T)<1e-4,E=j?0:c/T,a=j?0:-l/T,m=j?0:-h/T,N=j?0:i/T,$=j?0:E*y+a*g,I=j?0:m*y+N*g,b=i+c,_=b*b-4*T,r=_>=0?(b+Math.sqrt(_))/2:null,s=_>=0?(b-Math.sqrt(_))/2:null;return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(le,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 9"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"scipy.linalg: Basic Linear Algebra"}),e.jsxs("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:["Master hardware-accelerated LAPACK and BLAS matrix operations in Python: matrix inverses (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"inv()"}),"), system solvers (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"solve()"}),"), determinants (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"det()"}),"), and eigenvalues (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"eig()"}),")."]})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Matrix Solver & Decompositions",icon:U},{id:"code",label:"Python Code Lab",icon:G},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:H}].map(t=>{const p=t.icon,w=x===t.id;return e.jsxs("button",{onClick:()=>V(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${w?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(p,{className:"w-4 h-4"}),t.label]},t.id)})})]}),x==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(le,{className:"w-4 h-4"}),e.jsx("span",{children:"Matrix A & Vector b (Ax = b)"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300 mb-2 block",children:"Matrix A (2×2):"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("input",{type:"number",value:i,onChange:t=>D(Number(t.target.value)),className:"bg-slate-950 border border-slate-800 rounded-lg p-2 text-center text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-500"}),e.jsx("input",{type:"number",value:l,onChange:t=>X(Number(t.target.value)),className:"bg-slate-950 border border-slate-800 rounded-lg p-2 text-center text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-500"}),e.jsx("input",{type:"number",value:h,onChange:t=>Z(Number(t.target.value)),className:"bg-slate-950 border border-slate-800 rounded-lg p-2 text-center text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-500"}),e.jsx("input",{type:"number",value:c,onChange:t=>q(Number(t.target.value)),className:"bg-slate-950 border border-slate-800 rounded-lg p-2 text-center text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-500"})]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300 mb-2 block",children:"Vector b (RHS):"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx("input",{type:"number",value:y,onChange:t=>P(Number(t.target.value)),className:"bg-slate-950 border border-slate-800 rounded-lg p-2 text-center text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500"}),e.jsx("input",{type:"number",value:g,onChange:t=>F(Number(t.target.value)),className:"bg-slate-950 border border-slate-800 rounded-lg p-2 text-center text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500"})]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1 font-mono text-xs text-slate-300",children:[e.jsx("div",{className:"text-[10px] uppercase font-bold text-slate-500",children:"System Equations:"}),e.jsxs("div",{children:[i,"x₁ + ",l,"x₂ = ",y]}),e.jsxs("div",{children:[h,"x₁ + ",c,"x₂ = ",g]})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(ge,{className:"w-4 h-4"}),e.jsx("span",{children:"Calculated Linear Algebra Properties"})]}),j?e.jsxs("span",{className:"text-xs font-mono text-rose-400 font-bold flex items-center gap-1",children:[e.jsx(Q,{className:"w-3.5 h-3.5"})," Singular Matrix (det = 0)"]}):e.jsx("span",{className:"text-xs font-mono text-emerald-400 font-bold",children:"Non-Singular (Invertible)"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Exact Solution via linalg.solve(A, b)"}),j?e.jsx("div",{className:"text-sm font-bold text-rose-400 font-mono",children:"No unique solution (Singular)"}):e.jsxs("div",{className:"text-lg font-bold text-emerald-400 font-mono",children:["x₁ = ",$.toFixed(3),", x₂ = ",I.toFixed(3)]}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Computed via direct LAPACK LU decomposition"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Determinant: linalg.det(A)"}),e.jsxs("div",{className:"text-lg font-bold text-cyan-400 font-mono",children:["det(A) = ",T.toFixed(3)]}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Area scaling factor"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Matrix Inverse: linalg.inv(A)"}),j?e.jsx("div",{className:"text-xs text-rose-400",children:"Undefined (Division by zero det)"}):e.jsxs("div",{className:"font-mono text-xs text-teal-300 bg-slate-900 p-2 rounded border border-slate-800",children:["[[",E.toFixed(2),", ",a.toFixed(2),"], [",m.toFixed(2),", ",N.toFixed(2),"]]"]}),e.jsxs("span",{className:"text-[10px] text-slate-500",children:["A @ A^",-1," = I"]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Eigenvalues: linalg.eig(A)"}),r!==null?e.jsxs("div",{className:"text-sm font-bold text-amber-400 font-mono",children:["λ₁ = ",r.toFixed(3),", λ₂ = ",s.toFixed(3)]}):e.jsx("div",{className:"text-xs text-amber-400 font-mono",children:"Complex Conjugate Roots"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Variance axes for PCA"})]})]})]})]}),x==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:A.map((t,p)=>e.jsx("button",{onClick:()=>W(p),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${S===p?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800"}`,children:t.name},p))}),e.jsxs("button",{onClick:()=>u(A[S].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Code"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300",children:e.jsx("pre",{children:A[S].code})})]}),x==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Classroom Printable Notes"})]}),e.jsxs("button",{onClick:()=>u(pe),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition-colors",children:[f?e.jsx(B,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:f?"Copied!":"Copy Notes"})]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap",children:pe})]}),x==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-sm",children:[e.jsx(H,{className:"w-4 h-4"}),e.jsx("span",{children:"Concept Validation & Knowledge Check"})]}),d&&e.jsxs("div",{className:"px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-semibold",children:["Score: ",K()," / ",ae.length]})]}),e.jsx("div",{className:"space-y-6",children:ae.map((t,p)=>{const w=C[t.id];return e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-semibold text-white",children:[p+1,". ",t.question]}),e.jsx("div",{className:"grid grid-cols-1 gap-2",children:t.options.map((z,L)=>{let Y="bg-slate-900 hover:bg-slate-800/80 border-slate-800 text-slate-300";return w===L&&(Y="bg-emerald-950 border-emerald-500 text-white"),d&&(L===t.correctAnswer?Y="bg-emerald-900/80 border-emerald-500 text-white font-semibold":w===L&&w!==t.correctAnswer&&(Y="bg-rose-950 border-rose-500 text-rose-200")),e.jsx("button",{onClick:()=>v(t.id,L),className:`p-3 rounded-lg border text-left text-xs transition-all ${Y}`,children:z},L)})}),d&&e.jsxs("div",{className:"mt-3 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-semibold text-emerald-400",children:"Explanation: "}),e.jsx("span",{children:t.explanation})]})]},t.id)})}),e.jsx("div",{className:"flex justify-end pt-4 border-t border-slate-800",children:e.jsx("button",{onClick:()=>M(!d),className:"px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/30",children:d?"Reset Quiz":"Submit Answers"})})]})]})})}const Xe=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"}));export{Be as T,Oe as a,Ve as b,We as c,Xe as d};
