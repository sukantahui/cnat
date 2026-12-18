import{b as i,j as e}from"./vendor-react-core-ChRuzK86.js";import{S as me,g as Y,i as Z,l as H,u as W,bb as de,cr as ve,y as te,R as _e,p as M,C as q,K as J,f as we,aC as Se,ao as se,e as ke,ag as Ce,cq as Te,j as Ae,cl as Ee,aU as Re,co as Le}from"./vendor-icons-DglONwLN.js";const Me=`"""\r
Topic 5: StandardScaler and MinMaxScaler\r
Script 1: Deep Dive into StandardScaler (Z-score Normalization)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.preprocessing import StandardScaler\r
\r
# Data representing student study hours and scores\r
X_train = np.array([\r
    [10.0, 45.0],\r
    [25.0, 75.0],\r
    [15.0, 55.0],\r
    [30.0, 85.0],\r
    [20.0, 65.0]\r
])\r
\r
feature_names = ['study_hours', 'score']\r
print("--- Training Data (Raw) ---")\r
print(pd.DataFrame(X_train, columns=feature_names))\r
\r
# Initialize StandardScaler\r
scaler = StandardScaler()\r
\r
# Fit and transform training set\r
X_train_scaled = scaler.fit_transform(X_train)\r
\r
print("\\n--- Learned Parameters of StandardScaler ---")\r
print("Mean (mean_):", scaler.mean_)\r
print("Variance (var_):", scaler.var_)\r
print("Standard Deviation (scale_):", scaler.scale_)\r
print("Number of samples seen (n_samples_seen_):", scaler.n_samples_seen_)\r
\r
print("\\n--- Transformed Training Data (Z-Scores) ---")\r
print(pd.DataFrame(X_train_scaled, columns=feature_names).round(4))\r
print("Transformed Mean (should be ~0):", np.round(X_train_scaled.mean(axis=0), 6))\r
print("Transformed Std Dev (should be ~1):", np.round(X_train_scaled.std(axis=0), 6))\r
\r
# Transform unseen test samples using ALREADY LEARNED parameters\r
X_test = np.array([[12.0, 50.0]])\r
X_test_scaled = scaler.transform(X_test)\r
print("\\n--- Unseen Test Data Scaling ---")\r
print("Raw test point:", X_test)\r
print("Scaled test point:", np.round(X_test_scaled, 4))\r
`,Oe=`"""\r
Topic 5: StandardScaler and MinMaxScaler\r
Script 2: Deep Dive into MinMaxScaler (Bound Range Scaling)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.preprocessing import MinMaxScaler\r
\r
# Student metrics\r
X_train = np.array([\r
    [10.0, 45.0],\r
    [25.0, 75.0],\r
    [15.0, 55.0],\r
    [30.0, 85.0],\r
    [20.0, 65.0]\r
])\r
\r
feature_names = ['study_hours', 'score']\r
\r
# 1. Scaling to default [0, 1] range\r
minmax_01 = MinMaxScaler(feature_range=(0, 1))\r
X_scaled_01 = minmax_01.fit_transform(X_train)\r
\r
print("--- MinMaxScaler (feature_range=(0, 1)) ---")\r
print(pd.DataFrame(X_scaled_01, columns=feature_names))\r
print("Learned Minimums (data_min_):", minmax_01.data_min_)\r
print("Learned Maximums (data_max_):", minmax_01.data_max_)\r
print("Learned Data Range (data_range_):", minmax_01.data_range_)\r
\r
# 2. Scaling to custom range [-1, 1] (common for neural networks / tanh activations)\r
minmax_custom = MinMaxScaler(feature_range=(-1, 1))\r
X_scaled_custom = minmax_custom.fit_transform(X_train)\r
\r
print("\\n--- MinMaxScaler (feature_range=(-1, 1)) ---")\r
print(pd.DataFrame(X_scaled_custom, columns=feature_names))\r
\r
# Behavior with out-of-bounds test points\r
X_out_of_bounds = np.array([[35.0, 95.0], [5.0, 30.0]])\r
X_out_scaled = minmax_01.transform(X_out_of_bounds)\r
print("\\n--- Test points outside training bounds [0, 1] ---")\r
print("Raw out-of-bound samples:\\n", X_out_of_bounds)\r
print("Scaled out-of-bound (can exceed 1 or go below 0):\\n", X_out_scaled)\r
`,Ie=`"""\r
Topic 5: StandardScaler and MinMaxScaler\r
Script 3: Inverting Scaled Predictions & Side-by-Side Comparison\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.preprocessing import StandardScaler, MinMaxScaler\r
\r
# Original target prices / scores\r
y_raw = np.array([[50000], [120000], [75000], [250000], [90000]])\r
\r
# Fit StandardScaler on target variable\r
y_scaler = StandardScaler()\r
y_scaled = y_scaler.fit_transform(y_raw)\r
\r
print("Original Target:\\n", y_raw.flatten())\r
print("Standard Scaled Target:\\n", np.round(y_scaled.flatten(), 4))\r
\r
# Suppose an ML model predicts scaled values:\r
model_predictions_scaled = np.array([[0.5], [-0.8], [1.2]])\r
\r
# Invert back to real rupee prices\r
real_world_predictions = y_scaler.inverse_transform(model_predictions_scaled)\r
\r
print("\\n--- Inverted Predictions back to Real Domain ---")\r
for scaled, real in zip(model_predictions_scaled.flatten(), real_world_predictions.flatten()):\r
    print(f"Model Scaled Output: {scaled:+.2f}  ==>  Real Price: ₹{real:,.2f}")\r
\r
# Side-by-side comparison under an extreme outlier\r
data_with_outlier = np.array([[10], [12], [14], [11], [100]])\r
std_out = StandardScaler().fit_transform(data_with_outlier)\r
minmax_out = MinMaxScaler().fit_transform(data_with_outlier)\r
\r
print("\\n--- Impact of Outlier (100 in [10, 12, 14, 11, 100]) ---")\r
print(f"StandardScaler output: {np.round(std_out.flatten(), 2)}")\r
print(f"MinMaxScaler output:   {np.round(minmax_out.flatten(), 2)}")\r
`,xe=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 5 - STANDARDSCALER VS MINMAXSCALER\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. MATHEMATICAL COMPARISON\r
--------------------------------------------------------------------------------\r
A. StandardScaler (Standardization / Z-score Normalization):\r
   Formula:\r
     z = (x - μ) / σ\r
   Where:\r
     - μ = mean of feature = (1/N) * Σ x_i\r
     - σ = standard deviation = sqrt((1/N) * Σ (x_i - μ)^2)\r
   Result:\r
     - Output centered at Mean = 0.\r
     - Output scaled to Standard Deviation = 1.\r
     - Output is NOT bounded to [0, 1]; unbounded in theory (-∞ to +∞).\r
\r
B. MinMaxScaler (Min-Max Normalization / Rescaling):\r
   Formula:\r
     x_scaled = (x - min) / (max - min) * (max_bound - min_bound) + min_bound\r
   Default (feature_range=(0, 1)):\r
     x_scaled = (x - min) / (max - min)\r
   Result:\r
     - Compresses all training data strictly between [0, 1] (or custom min/max).\r
     - Does NOT force mean to 0 or std dev to 1.\r
\r
2. LEARNED ATTRIBUTES COMPARISON\r
--------------------------------------------------------------------------------\r
StandardScaler:\r
- \`mean_\`: Array of shape (n_features,) representing feature means.\r
- \`var_\`: Array of shape (n_features,) representing feature variances.\r
- \`scale_\`: Array of shape (n_features,) representing standard deviations.\r
- \`n_samples_seen_\`: Total number of samples processed during fitting.\r
\r
MinMaxScaler:\r
- \`data_min_\`: Minimum value observed per column in training data.\r
- \`data_max_\`: Maximum value observed per column in training data.\r
- \`data_range_\`: (data_max_ - data_min_) per column.\r
- \`scale_\`: Scale factor (max_bound - min_bound) / data_range_.\r
- \`min_\`: Per-feature adjustment for minimum bound.\r
\r
3. WHEN TO USE WHICH? DECISION MATRIX\r
--------------------------------------------------------------------------------\r
| Scenario / Requirement | Recommended Scaler | Reason |\r
|---|---|---|\r
| Gradient Descent (Linear/Logistic Regression, Neural Nets) | StandardScaler | Unbiased gradient steps; zero-centered inputs speed up convergence. |\r
| Distance-based (KNN, K-Means, SVM with RBF kernel) | StandardScaler / MinMaxScaler | Prevents features with huge units from dominating distance metrics. |\r
| Image Processing / Pixel intensities (0 - 255) | MinMaxScaler(0, 1) | Preserves zero pixels and maps bounded brightness to [0, 1]. |\r
| Neural Network with Tanh Activation | MinMaxScaler(-1, 1) | Matches tanh activation range [-1, 1]. |\r
| Severe Outliers present | RobustScaler (preferred) | Neither StandardScaler nor MinMaxScaler is robust to outliers. |\r
\r
4. INVERSE TRANSFORMATION (\`inverse_transform()\`)\r
--------------------------------------------------------------------------------\r
When you scale the target variable \`y\` before training a regression model:\r
- The model outputs predictions in the scaled space (e.g., \`y_pred_scaled = 0.45\`).\r
- To present real rupee/dollar amounts or exam marks to end users, call:\r
  \`real_predictions = scaler.inverse_transform(y_pred_scaled)\`\r
\r
5. CLASSROOM PRACTICAL RULES (Barrackpore Lab)\r
--------------------------------------------------------------------------------\r
- Never call \`.fit()\` on test data!\r
  * CORRECT:\r
    \`scaler.fit(X_train)\`\r
    \`X_train_scaled = scaler.transform(X_train)\`\r
    \`X_test_scaled = scaler.transform(X_test)\`\r
  * INCORRECT (Data Leakage):\r
    \`X_test_scaled = scaler.fit_transform(X_test)\`  <-- FORBIDDEN!\r
================================================================================\r
`,re=[{id:1,question:"What are the sample mean and standard deviation of a dataset transformed by `StandardScaler` (assuming population ddof=0 calculation)?",options:["Mean = 0, Standard Deviation = 1","Mean = 1, Standard Deviation = 0","Mean = 0.5, Standard Deviation = 0.5","Mean = Min value, Standard Deviation = Max value"],correctAnswer:0,explanation:"StandardScaler subtracts the sample mean and divides by standard deviation, guaranteeing that the transformed dataset has a mean of 0 and a standard deviation of 1."},{id:2,question:"What happens if an unseen test sample has a feature value greater than `data_max_` when transformed using an already fitted `MinMaxScaler(feature_range=(0, 1))` without clipping?",options:["MinMaxScaler raises an OutOfBoundsError exception","The transformed value will be strictly clamped to 1.0","The transformed value will exceed 1.0 proportionally according to the formula","The scaler automatically re-fits itself to include the new maximum"],correctAnswer:2,explanation:"By default, MinMaxScaler applies the linear formula `(x - min) / (max - min)`. If `x > max`, the resulting transformed value will be strictly greater than 1.0 (unless `clip=True` is enabled in modern scikit-learn versions)."},{id:3,question:"Which learned attribute of `StandardScaler` holds the standard deviation of each feature?",options:["scaler.std_","scaler.scale_","scaler.deviation_","scaler.sigma_"],correctAnswer:1,explanation:"In Scikit-learn's StandardScaler, the per-feature standard deviation (scaling factor) is stored in the `scale_` attribute, while the variance is in `var_` and the mean is in `mean_`."},{id:4,question:"If a regression model was trained on scaled target labels `y_scaled = scaler.fit_transform(y)`, how should the model's test predictions `y_pred` be converted back to real-world units?",options:["scaler.fit_transform(y_pred)","scaler.inverse_transform(y_pred)","scaler.transform(y_pred)","scaler.denormalize(y_pred)"],correctAnswer:1,explanation:"Calling `scaler.inverse_transform(y_pred)` inverts the mathematical transformation (multiplying by `scale_` and adding `mean_`), restoring values to their original physical units."}],ae=[{id:1,name:"Debangshu",x:10,y:45},{id:2,name:"Susmita",x:25,y:75},{id:3,name:"Swadeep",x:15,y:55},{id:4,name:"Tuhina",x:30,y:85},{id:5,name:"Sachin",x:20,y:65}];function De(){const[d,j]=i.useState("interactive"),[N,G]=i.useState(0),[O,I]=i.useState(!1),[o,$]=i.useState("standard"),[x,K]=i.useState(0),[h,Q]=i.useState(1),[y,U]=i.useState(22),[b,z]=i.useState(70),[u,P]=i.useState({}),[f,X]=i.useState(!1),S=[{name:"01_standard_scaler_deepdive.py",code:Me},{name:"02_minmax_scaler_deepdive.py",code:Oe},{name:"03_inverse_transform_and_comparison.py",code:Ie}],D=s=>{navigator.clipboard.writeText(s),I(!0),setTimeout(()=>I(!1),2e3)},L=(s,l)=>{f||P(_=>({..._,[s]:l}))},n=()=>{let s=0;return re.forEach(l=>{u[l.id]===l.correctAnswer&&s++}),s},c=ae.map(s=>s.x),g=ae.map(s=>s.y),w=c.reduce((s,l)=>s+l,0)/c.length,k=g.reduce((s,l)=>s+l,0)/g.length,E=Math.sqrt(c.map(s=>Math.pow(s-w,2)).reduce((s,l)=>s+l,0)/c.length),a=Math.sqrt(g.map(s=>Math.pow(s-k,2)).reduce((s,l)=>s+l,0)/g.length),t=Math.min(...c),m=Math.max(...c),v=Math.min(...g),T=Math.max(...g),A=(s,l)=>{if(o==="standard"){const _=(s-w)/(E||1),F=(l-k)/(a||1);return{sx:_,sy:F}}else{const _=(s-t)/(m-t||1)*(h-x)+x,F=(l-v)/(T-v||1)*(h-x)+x;return{sx:_,sy:F}}},R=ae.map(s=>{const{sx:l,sy:_}=A(s.x,s.y);return{...s,sx:l,sy:_}}),C=A(y,b);let r=0,p=0;return o==="standard"?(r=C.sx*E+w,p=C.sy*a+k):(r=(C.sx-x)/(h-x||1)*(m-t)+t,p=(C.sy-x)/(h-x||1)*(T-v)+v),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400 border border-emerald-500/30",children:e.jsx(me,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:"Topic 5 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"StandardScaler & MinMaxScaler"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"StandardScaler vs. MinMaxScaler Deep Dive"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Master the mathematical mechanics of Z-score standardization and Min-Max bound scaling. Examine learned parameters (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"mean_"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"scale_"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"data_min_"}),"), test data projection, and exact inverse transformations."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>j("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="interactive"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Y,{className:"w-4 h-4"}),"Scaler Transformation Studio"]}),e.jsxs("button",{onClick:()=>j("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="code"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Z,{className:"w-4 h-4"}),"Python Code Lab (",S.length,")"]}),e.jsxs("button",{onClick:()=>j("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="notes"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>j("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="quiz"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Knowledge Check"]})]}),d==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("button",{onClick:()=>$("standard"),className:`p-4 rounded-xl border text-left transition-all flex items-start justify-between ${o==="standard"?"bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"StandardScaler"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono",children:"μ=0, σ=1"})]}),e.jsxs("div",{className:"text-xs text-slate-400 mt-1",children:["Z-score standardization: ",e.jsx("code",{className:"text-emerald-300",children:"z = (x - mean) / std"}),". Ideal for Gradient Descent & Gaussian assumptions."]})]}),e.jsx(de,{className:"w-5 h-5 text-emerald-400 shrink-0"})]}),e.jsxs("button",{onClick:()=>$("minmax"),className:`p-4 rounded-xl border text-left transition-all flex items-start justify-between ${o==="minmax"?"bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"MinMaxScaler"}),e.jsxs("span",{className:"text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono",children:["[",x,", ",h,"]"]})]}),e.jsxs("div",{className:"text-xs text-slate-400 mt-1",children:["Linear range bound: ",e.jsx("code",{className:"text-emerald-300",children:"(x - min) / (max - min)"}),". Ideal for image pixel scales & KNN distances."]})]}),e.jsx(ve,{className:"w-5 h-5 text-emerald-400 shrink-0"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(te,{className:"w-4 h-4 text-emerald-400"}),"Learned Parameters (Fitted on 5 Students)"]}),o==="standard"?e.jsxs("div",{className:"space-y-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"text-slate-400 mb-1 flex justify-between",children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:"scaler.mean_"}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Feature Means"})]}),e.jsxs("div",{className:"text-slate-200",children:["Hours: ",e.jsx("strong",{className:"text-emerald-400",children:w.toFixed(2)})," | Score:"," ",e.jsx("strong",{className:"text-emerald-400",children:k.toFixed(2)})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"text-slate-400 mb-1 flex justify-between",children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:"scaler.scale_"}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Standard Deviations (σ)"})]}),e.jsxs("div",{className:"text-slate-200",children:["Hours: ",e.jsx("strong",{className:"text-emerald-400",children:E.toFixed(2)})," | Score:"," ",e.jsx("strong",{className:"text-emerald-400",children:a.toFixed(2)})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"text-slate-400 mb-1 flex justify-between",children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:"scaler.var_"}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Feature Variances (σ²)"})]}),e.jsxs("div",{className:"text-slate-200",children:["Hours: ",e.jsx("strong",{className:"text-emerald-400",children:(E*E).toFixed(2)})," | Score:"," ",e.jsx("strong",{className:"text-emerald-400",children:(a*a).toFixed(2)})]})]})]}):e.jsxs("div",{className:"space-y-3 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"text-slate-400 mb-1 flex justify-between",children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:"scaler.data_min_"}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Column Minimums"})]}),e.jsxs("div",{className:"text-slate-200",children:["Hours: ",e.jsx("strong",{className:"text-emerald-400",children:t})," | Score:"," ",e.jsx("strong",{className:"text-emerald-400",children:v})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"text-slate-400 mb-1 flex justify-between",children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:"scaler.data_max_"}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Column Maximums"})]}),e.jsxs("div",{className:"text-slate-200",children:["Hours: ",e.jsx("strong",{className:"text-emerald-400",children:m})," | Score:"," ",e.jsx("strong",{className:"text-emerald-400",children:T})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-slate-300 font-semibold text-xs font-sans",children:["Custom feature_range: [",x,", ",h,"]"]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>{K(0),Q(1)},className:`px-2.5 py-1 rounded text-xs ${x===0&&h===1?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:"[0, 1] Default"}),e.jsx("button",{onClick:()=>{K(-1),Q(1)},className:`px-2.5 py-1 rounded text-xs ${x===-1&&h===1?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:"[-1, 1] Tanh Range"})]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-3",children:[e.jsx(_e,{className:"w-4 h-4 text-emerald-400"}),"Unseen Test Sample & Inverse Transform"]}),e.jsxs("div",{className:"space-y-3 mb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"New Sample Study Hours:"}),e.jsxs("span",{className:"font-mono text-emerald-300",children:[y," hrs"]})]}),e.jsx("input",{type:"range",min:"5",max:"40",value:y,onChange:s=>U(Number(s.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"New Sample Score:"}),e.jsxs("span",{className:"font-mono text-emerald-300",children:[b," pts"]})]}),e.jsx("input",{type:"range",min:"30",max:"100",value:b,onChange:s=>z(Number(s.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-xs space-y-1.5",children:[e.jsx("div",{className:"text-slate-400",children:"1. transform(X_test):"}),e.jsxs("div",{className:"text-emerald-300 font-bold",children:["scaled = [",C.sx.toFixed(3),", ",C.sy.toFixed(3),"]"]}),e.jsx("div",{className:"text-slate-400 pt-1 border-t border-slate-900",children:"2. inverse_transform(scaled):"}),e.jsxs("div",{className:"text-slate-200",children:["recovered = [",r.toFixed(1),", ",p.toFixed(1),"] (Matches Original Input!)"]})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(me,{className:"w-4 h-4 text-emerald-400"}),"Training Set Transformation Table"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Active: ",o==="standard"?"StandardScaler":"MinMaxScaler"]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5",children:"Student"}),e.jsx("th",{className:"p-2.5",children:"Raw (Hrs, Score)"}),e.jsx("th",{className:"p-2.5 text-emerald-400",children:"Scaled Hours"}),e.jsx("th",{className:"p-2.5 text-emerald-400",children:"Scaled Score"}),e.jsx("th",{className:"p-2.5 text-slate-400",children:"Calculated Z / Ratio"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:R.map(s=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:"p-2.5 font-sans font-medium text-slate-200",children:s.name}),e.jsxs("td",{className:"p-2.5 text-slate-400",children:["(",s.x,", ",s.y,")"]}),e.jsx("td",{className:"p-2.5 text-emerald-300 font-bold bg-emerald-500/5",children:s.sx.toFixed(3)}),e.jsx("td",{className:"p-2.5 text-emerald-300 font-bold bg-emerald-500/5",children:s.sy.toFixed(3)}),e.jsx("td",{className:"p-2.5 text-[11px] text-slate-400 truncate",children:o==="standard"?`(${s.x} - ${w.toFixed(1)}) / ${E.toFixed(1)}`:`(${s.x} - ${t}) / ${m-t}`})]},s.id))})]})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h4",{className:"text-xs font-semibold uppercase tracking-wider text-slate-300",children:"2D Feature Space Representation"}),e.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"● Training Points (Cyan) | ◆ Test Sample (Gold)"})]}),e.jsx("div",{className:"bg-slate-950 rounded-lg p-4 border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"-3 -3 6 6",className:"w-full max-w-[340px] h-[220px]",children:[e.jsx("line",{x1:"-3",y1:"0",x2:"3",y2:"0",stroke:"#334155",strokeWidth:"0.04"}),e.jsx("line",{x1:"0",y1:"-3",x2:"0",y2:"3",stroke:"#334155",strokeWidth:"0.04"}),R.map(s=>{const l=o==="standard"?s.sx:(s.sx-(h+x)/2)*2,_=-(o==="standard"?s.sy:(s.sy-(h+x)/2)*2);return e.jsxs("g",{children:[e.jsx("circle",{cx:l,cy:_,r:"0.16",fill:"#06b6d4"}),e.jsx("text",{x:l+.2,y:_,fill:"#94a3b8",fontSize:"0.25",fontFamily:"monospace",children:s.name})]},s.id)}),(()=>{const s=o==="standard"?C.sx:(C.sx-(h+x)/2)*2,l=-(o==="standard"?C.sy:(C.sy-(h+x)/2)*2);return e.jsxs("g",{children:[e.jsx("polygon",{points:`${s},${l-.22} ${s+.22},${l} ${s},${l+.22} ${s-.22},${l}`,fill:"#f59e0b"}),e.jsxs("text",{x:s+.25,y:l+.08,fill:"#fde68a",fontSize:"0.28",fontWeight:"bold",fontFamily:"monospace",children:["Test (",y,"h, ",b,"pts)"]})]})})()]})}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-2 text-center",children:"Origin (0, 0) represents the feature centroid. Notice how distance metrics (Euclidean) become unbiased across dimensions."})]})]})]})]}),d==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:S.map((s,l)=>e.jsx("button",{onClick:()=>G(l),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${N===l?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:s.name},l))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:S[N].name}),e.jsx("button",{onClick:()=>D(S[N].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors",children:O?e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:S[N].code})]})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(H,{className:"w-5 h-5 text-emerald-400"}),"Classroom Revision Notes: StandardScaler vs MinMaxScaler"]}),e.jsxs("button",{onClick:()=>D(xe),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400",children:[O?e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:xe})]}),d==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(W,{className:"w-5 h-5 text-emerald-400"}),"Topic 5 Quiz: Scaler Concepts & Transformations"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your mastery of Z-scores, Min-Max normalization, and inverse transforms."})]}),f&&e.jsxs("div",{className:"px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-emerald-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[n()," / ",re.length]})]})]}),e.jsx("div",{className:"space-y-6",children:re.map((s,l)=>{u[s.id];const _=u[s.id]===s.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono mt-0.5",children:["Q",l+1]}),e.jsx("span",{children:s.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:s.options.map((F,B)=>{const ce=u[s.id]===B;let ee="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return f?B===s.correctAnswer?ee="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":ce&&!_&&(ee="bg-rose-500/20 border-rose-500/50 text-rose-200"):ce&&(ee="bg-emerald-500/20 border-emerald-500/50 text-emerald-200"),e.jsxs("button",{onClick:()=>L(s.id,B),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${ee}`,children:[e.jsx("span",{children:F}),f&&B===s.correctAnswer&&e.jsx(M,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},B)})}),f&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-emerald-300 block mb-1",children:"Explanation:"}),s.explanation]})]},s.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:f?e.jsxs("button",{onClick:()=>{P({}),X(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(J,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>X(!0),disabled:Object.keys(u).length===0,className:"px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-emerald-600/20",children:"Submit Answers"})})]})})]})]})}const rt=Object.freeze(Object.defineProperty({__proto__:null,default:De},Symbol.toStringTag,{value:"Module"})),$e=`"""\r
Topic 6: LabelEncoder and OneHotEncoder\r
Script 1: LabelEncoder for 1D Target Labels\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.preprocessing import LabelEncoder\r
\r
# Student exam result classifications\r
raw_grades = ['Pass', 'Distinction', 'Fail', 'Pass', 'Distinction', 'Pass']\r
\r
# Instantiate LabelEncoder\r
le = LabelEncoder()\r
\r
# Fit on unique classes and transform into integer labels (0 to K-1)\r
encoded_grades = le.fit_transform(raw_grades)\r
\r
print("--- Raw Categorical Target ---")\r
print(raw_grades)\r
\r
print("\\n--- Learned Classes (Alphabetically sorted) ---")\r
print("Classes (le.classes_):", le.classes_)\r
\r
print("\\n--- Integer Encoded Output ---")\r
print(encoded_grades)\r
\r
# Decode integers back to text\r
recovered_grades = le.inverse_transform([0, 1, 2, 0])\r
print("\\n--- Inverted back from [0, 1, 2, 0] ---")\r
print(recovered_grades)\r
\r
# WARNING: LabelEncoder is designed ONLY for 1D target vectors (y), NOT 2D feature matrices (X)!\r
`,Pe=`"""\r
Topic 6: LabelEncoder and OneHotEncoder\r
Script 2: OneHotEncoder for 2D Categorical Features\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.preprocessing import OneHotEncoder\r
\r
# Multi-column categorical student records\r
df_students = pd.DataFrame({\r
    'City': ['Barrackpore', 'Kolkata', 'Shyamnagar', 'Barrackpore'],\r
    'Department': ['CS', 'Math', 'CS', 'Physics']\r
})\r
\r
print("--- Raw Categorical Features (X) ---")\r
print(df_students)\r
\r
# 1. Standard OneHotEncoder with sparse_output=False for dense numpy array\r
ohe = OneHotEncoder(sparse_output=False, handle_unknown='ignore')\r
encoded_matrix = ohe.fit_transform(df_students)\r
\r
# Feature names after one-hot expansion\r
feature_names = ohe.get_feature_names_out(['City', 'Department'])\r
df_encoded = pd.DataFrame(encoded_matrix, columns=feature_names)\r
\r
print("\\n--- One-Hot Encoded Matrix ---")\r
print(df_encoded)\r
\r
# 2. Handling unseen / novel categories during inference\r
unseen_student = pd.DataFrame({\r
    'City': ['Naihati'],      # 'Naihati' was never seen in training\r
    'Department': ['CS']\r
})\r
\r
unseen_encoded = ohe.transform(unseen_student)\r
print("\\n--- Transforming Unseen Category ('Naihati') with handle_unknown='ignore' ---")\r
print(pd.DataFrame(unseen_encoded, columns=feature_names))\r
print("Notice how all City columns are zero for 'Naihati' instead of throwing an error!")\r
`,ze=`"""\r
Topic 6: LabelEncoder and OneHotEncoder\r
Script 3: OrdinalEncoder vs OneHotEncoder & ColumnTransformer Workflow\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.preprocessing import OrdinalEncoder, OneHotEncoder, StandardScaler\r
from sklearn.compose import ColumnTransformer\r
\r
# Mixed data: Numerical, Ordinal categorical, Nominal categorical\r
data = pd.DataFrame({\r
    'Student': ['Debangshu', 'Susmita', 'Swadeep', 'Tuhina'],\r
    'Experience_Level': ['Beginner', 'Advanced', 'Intermediate', 'Intermediate'], # Ordinal\r
    'City': ['Barrackpore', 'Kolkata', 'Kolkata', 'Barrackpore'],                # Nominal\r
    'Attendance_Pct': [75.0, 95.0, 80.0, 88.0]                                   # Numeric\r
})\r
\r
print("--- Multi-Type Input Dataset ---")\r
print(data)\r
\r
# Specify explicit hierarchy for OrdinalEncoder\r
ordinal_levels = [['Beginner', 'Intermediate', 'Advanced']]\r
\r
# Build a unified ColumnTransformer\r
preprocessor = ColumnTransformer(\r
    transformers=[\r
        ('ord', OrdinalEncoder(categories=ordinal_levels), ['Experience_Level']),\r
        ('cat', OneHotEncoder(drop='first'), ['City']),\r
        ('num', StandardScaler(), ['Attendance_Pct'])\r
    ],\r
    remainder='drop'\r
)\r
\r
processed_array = preprocessor.fit_transform(data)\r
\r
print("\\n--- ColumnTransformer Processed Array ---")\r
print(processed_array)\r
print("Output Columns: ['Experience_Level(0-2)', 'City_Kolkata(0/1)', 'Attendance_Pct(std)']")\r
`,pe=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 6 - LABELENCODER VS ONEHOTENCODER\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. THE FUNDAMENTAL DISTINCTION: TARGET (y) VS FEATURES (X)\r
--------------------------------------------------------------------------------\r
A common mistake among beginner ML practitioners is using LabelEncoder across input feature columns \`X\`.\r
Scikit-learn documentation is unequivocal:\r
- \`LabelEncoder\`: STRICTLY designed for encoding 1D target vector \`y\` (e.g. ['Cat', 'Dog', 'Bird'] -> [0, 1, 2]).\r
- \`OrdinalEncoder\`: Designed for 2D ordinal feature columns \`X\` where an inherent ranking exists (e.g. ['Low', 'Medium', 'High']).\r
- \`OneHotEncoder\`: Designed for 2D nominal feature columns \`X\` where NO mathematical order exists (e.g. ['Barrackpore', 'Kolkata', 'Delhi']).\r
\r
2. ONE-HOT ENCODING (DUMMY ENCODING)\r
--------------------------------------------------------------------------------\r
For a nominal category with $K$ unique levels, OneHotEncoder creates $K$ binary binary (0 or 1) indicator columns.\r
- Why NOT use integer encoding for nominal features?\r
  * If "Barrackpore"=0, "Kolkata"=1, "Delhi"=2, linear models will incorrectly assume:\r
    "Delhi" (2) = 2 * "Kolkata" (1), imposing an artificial arithmetic magnitude.\r
  * Distance calculations (KNN / Euclidean) will be severely distorted.\r
\r
Key Hyperparameters of \`OneHotEncoder\`:\r
- \`sparse_output=False\` (or \`sparse=False\` in older sklearn): Returns a dense numpy array instead of a scipy csr_matrix.\r
- \`drop='first'\`: Drops the first category column per feature to prevent multicollinearity (Dummy Variable Trap in Linear Regression).\r
- \`handle_unknown='ignore'\`: In inference time, if an unseen category appears in test data, it outputs all zeros instead of raising a ValueError.\r
- \`min_frequency\`: Groups infrequent categories into an 'infrequent_sklearn' bin.\r
\r
3. ORDINAL ENCODING\r
--------------------------------------------------------------------------------\r
- When categories possess a natural human hierarchy:\r
  * Education: ['High School', 'Bachelors', 'Masters', 'PhD'] -> [0, 1, 2, 3]\r
  * Customer Tier: ['Bronze', 'Silver', 'Gold', 'Platinum'] -> [0, 1, 2, 3]\r
- Always supply \`categories=[['Bronze', 'Silver', 'Gold', 'Platinum']]\` explicitly to preserve the true semantic hierarchy, otherwise sklearn sorts them alphabetically!\r
\r
4. ENCODER COMPARISON CHEAT SHEET\r
--------------------------------------------------------------------------------\r
| Encoder | Target vs Features | Input Shape | Preserves Order? | Number of New Columns |\r
|---|---|---|---|---|\r
| LabelEncoder | 1D Target (\`y\`) | (n_samples,) | Alphabetical (arbitrary) | 0 (Replaces in place) |\r
| OrdinalEncoder | 2D Features (\`X\`) | (n_samples, n_features) | Custom / Specified list | 0 (Replaces in place) |\r
| OneHotEncoder | 2D Features (\`X\`) | (n_samples, n_features) | None (Independent flags) | +K columns per feature |\r
\r
5. CLASSROOM TIP (Sukanta Hui to Barrackpore Batch)\r
--------------------------------------------------------------------------------\r
"Never feed \`LabelEncoder\` into \`ColumnTransformer\` or use it on input features \`X\`.\r
If you want to preprocess input columns, always choose \`OneHotEncoder\` or \`OrdinalEncoder\`."\r
================================================================================\r
`,ne=[{id:1,question:"According to Scikit-learn design guidelines, what is the intended use case for `LabelEncoder`?",options:["Encoding 2D input feature matrices (X) with nominal values","Encoding 1D target vectors (y) for classification labels","Hashing high-cardinality text documents into dense embeddings","Generating dummy binary matrices for linear models"],correctAnswer:1,explanation:"LabelEncoder is explicitly designed to transform 1-dimensional target labels `y` into integer classes (0 to n_classes-1). For input features `X`, `OrdinalEncoder` or `OneHotEncoder` should be used."},{id:2,question:"Why is nominal categorical data (e.g. City: ['Kolkata', 'Delhi', 'Mumbai']) typically encoded using `OneHotEncoder` rather than integer encoding?",options:["Because integer encoding introduces an artificial numerical ordering/magnitude that biases linear and distance-based algorithms","Because Python integers consume more RAM than sparse matrices","Because Decision Trees cannot split on numerical integers","Because OneHotEncoder automatically normalizes the variance to 1"],correctAnswer:0,explanation:"Integer encoding creates an artificial magnitude (e.g. Mumbai=2 > Kolkata=0), implying arithmetic relationships that do not exist. OneHotEncoder creates independent binary columns, eliminating this bias."},{id:3,question:"What parameter in `OneHotEncoder` prevents throwing an exception when an unseen category appears during inference/test time?",options:["ignore_nan=True","handle_unknown='ignore'","allow_novel=True","drop_unseen=True"],correctAnswer:1,explanation:"`handle_unknown='ignore'` instructs OneHotEncoder to set all one-hot encoded columns to 0 when transforming a category that was not present in the training data, avoiding runtime errors."},{id:4,question:"Why is `drop='first'` frequently configured in `OneHotEncoder` when training Linear Regression models?",options:["To speed up execution by dropping 50% of the dataset","To prevent multicollinearity (the dummy variable trap) caused by linearly dependent binary columns","To ensure all matrix rows sum to 1","To automatically remove target outliers"],correctAnswer:1,explanation:"Dropping one dummy column removes linear dependency among the one-hot columns (since the sum of all K dummy columns is 1), preventing multicollinearity issues in linear models."}],Xe=[{student:"Debangshu",city:"Barrackpore",tier:"Beginner",result:"Pass"},{student:"Susmita",city:"Kolkata",tier:"Advanced",result:"Distinction"},{student:"Swadeep",city:"Barrackpore",tier:"Intermediate",result:"Pass"},{student:"Tuhina",city:"Shyamnagar",tier:"Intermediate",result:"Distinction"},{student:"Sachin",city:"Kolkata",tier:"Beginner",result:"Fail"}],he=["Barrackpore","Kolkata","Shyamnagar"],ue=["Beginner","Intermediate","Advanced"],be=["Distinction","Fail","Pass"];function Fe(){const[d,j]=i.useState("interactive"),[N,G]=i.useState(0),[O,I]=i.useState(!1),[o,$]=i.useState("onehot"),[x,K]=i.useState(!1),[h,Q]=i.useState("Naihati"),[y,U]=i.useState(!0),[b,z]=i.useState({}),[u,P]=i.useState(!1),f=[{name:"01_label_encoder_demo.py",code:$e},{name:"02_one_hot_encoder_demo.py",code:Pe},{name:"03_ordinal_encoder_and_column_transformer.py",code:ze}],X=n=>{navigator.clipboard.writeText(n),I(!0),setTimeout(()=>I(!1),2e3)},S=(n,c)=>{u||z(g=>({...g,[n]:c}))},D=()=>{let n=0;return ne.forEach(c=>{b[c.id]===c.correctAnswer&&n++}),n},L=x?he.slice(1):he;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-violet-500/20 rounded-xl text-violet-400 border border-violet-500/30",children:e.jsx(we,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20",children:"Topic 6 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"LabelEncoder & OneHotEncoder"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Categorical Encoding: Target (y) vs Features (X)"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Demystify the critical architectural difference between encoding 1D target labels (",e.jsx("code",{className:"text-violet-300 font-mono",children:"LabelEncoder"}),") and 2D feature matrices (",e.jsx("code",{className:"text-violet-300 font-mono",children:"OneHotEncoder"})," / ",e.jsx("code",{className:"text-violet-300 font-mono",children:"OrdinalEncoder"}),")."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>j("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="interactive"?"border-violet-400 text-violet-400 bg-violet-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Y,{className:"w-4 h-4"}),"Interactive Encoding Studio"]}),e.jsxs("button",{onClick:()=>j("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="code"?"border-violet-400 text-violet-400 bg-violet-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Z,{className:"w-4 h-4"}),"Python Code Lab (",f.length,")"]}),e.jsxs("button",{onClick:()=>j("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="notes"?"border-violet-400 text-violet-400 bg-violet-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>j("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="quiz"?"border-violet-400 text-violet-400 bg-violet-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Knowledge Check"]})]}),d==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:[e.jsxs("button",{onClick:()=>$("onehot"),className:`p-4 rounded-xl border text-left transition-all ${o==="onehot"?"bg-violet-500/15 border-violet-500/60 shadow-lg shadow-violet-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"OneHotEncoder"}),e.jsx("span",{className:"text-[10px] bg-violet-500/20 text-violet-300 px-1.5 py-0.5 rounded font-mono",children:"Features (X)"})]}),e.jsx("div",{className:"text-xs text-slate-400",children:"Creates binary columns for nominal data (e.g. City). Avoids false mathematical ordinality."})]}),e.jsxs("button",{onClick:()=>$("ordinal"),className:`p-4 rounded-xl border text-left transition-all ${o==="ordinal"?"bg-violet-500/15 border-violet-500/60 shadow-lg shadow-violet-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"OrdinalEncoder"}),e.jsx("span",{className:"text-[10px] bg-sky-500/20 text-sky-300 px-1.5 py-0.5 rounded font-mono",children:"Features (X)"})]}),e.jsx("div",{className:"text-xs text-slate-400",children:"Encodes ranked categories (Beginner=0, Intermediate=1, Advanced=2) preserving hierarchy."})]}),e.jsxs("button",{onClick:()=>$("label"),className:`p-4 rounded-xl border text-left transition-all ${o==="label"?"bg-violet-500/15 border-violet-500/60 shadow-lg shadow-violet-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"LabelEncoder"}),e.jsx("span",{className:"text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono",children:"Target (y) Only"})]}),e.jsx("div",{className:"text-xs text-slate-400",children:"Strictly for 1D classification targets (e.g. Distinction=0, Fail=1, Pass=2)."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(te,{className:"w-4 h-4 text-violet-400"}),"Encoder Settings & Parameters"]}),o==="onehot"&&e.jsxs("div",{className:"space-y-4 text-xs",children:[e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-slate-200",children:"drop='first'"}),e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Drops first dummy column to avoid multicollinearity"})]}),e.jsx("input",{type:"checkbox",checked:x,onChange:n=>K(n.target.checked),className:"w-4 h-4 rounded text-violet-600 bg-slate-900 border-slate-700"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("div",{className:"font-semibold text-slate-200",children:"handle_unknown='ignore'"}),e.jsx("div",{className:"text-slate-400 text-[11px]",children:"Simulate unseen category during test time:"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-slate-400 font-mono",children:"Unseen City:"}),e.jsx("span",{className:"px-2 py-0.5 bg-amber-500/20 text-amber-300 font-mono rounded",children:h})]}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded font-mono text-[11px] text-violet-300",children:["Output: [",L.map(()=>"0").join(", "),"] (all zeros, no crash!)"]})]})]}),o==="ordinal"&&e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-400",children:"Explicit Category Ordering:"}),ue.map((n,c)=>e.jsxs("div",{className:"flex justify-between items-center py-1 border-b border-slate-900 last:border-0",children:[e.jsx("span",{className:"text-sky-300 font-semibold",children:n}),e.jsxs("span",{className:"text-slate-400",children:["Mapped Integer: ",e.jsx("strong",{className:"text-white",children:c})]})]},n))]}),o==="label"&&e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-400",children:"Alphabetical Target Mapping (le.classes_):"}),be.map((n,c)=>e.jsxs("div",{className:"flex justify-between items-center py-1 border-b border-slate-900 last:border-0",children:[e.jsx("span",{className:"text-amber-300 font-semibold",children:n}),e.jsxs("span",{className:"text-slate-400",children:["Class Label: ",e.jsx("strong",{className:"text-white",children:c})]})]},n)),e.jsx("div",{className:"text-[11px] text-rose-400 pt-2 border-t border-slate-900 font-sans",children:"⚠️ DO NOT apply LabelEncoder to multi-column feature matrix X!"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-violet-950/40 to-slate-900 border border-violet-500/20 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Barrackpore Lab Rule:"}),"Use ",e.jsx("code",{className:"text-violet-300 font-mono",children:"OneHotEncoder"})," or ",e.jsx("code",{className:"text-violet-300 font-mono",children:"OrdinalEncoder"})," inside a ",e.jsx("code",{className:"text-violet-300 font-mono",children:"ColumnTransformer"})," for input columns. Reserve ",e.jsx("code",{className:"text-violet-300 font-mono",children:"LabelEncoder"})," solely for classification targets (",e.jsx("code",{className:"text-violet-300 font-mono",children:"y"}),")."]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(Se,{className:"w-4 h-4 text-violet-400"}),"Live Encoded Output Representation"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:o.toUpperCase()})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5",children:"Student"}),o==="onehot"&&e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"p-2.5",children:"Raw City"}),L.map(n=>e.jsxs("th",{className:"p-2.5 text-violet-400",children:["City_",n]},n))]}),o==="ordinal"&&e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"p-2.5",children:"Raw Tier"}),e.jsx("th",{className:"p-2.5 text-sky-400",children:"Ordinal Encoded (0-2)"})]}),o==="label"&&e.jsxs(e.Fragment,{children:[e.jsx("th",{className:"p-2.5",children:"Raw Target (y)"}),e.jsx("th",{className:"p-2.5 text-amber-400",children:"Encoded Target (0-2)"})]})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:Xe.map((n,c)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:"p-2.5 font-sans font-medium text-slate-200",children:n.student}),o==="onehot"&&e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"p-2.5 text-slate-400",children:n.city}),L.map(g=>e.jsx("td",{className:`p-2.5 font-bold ${n.city===g?"text-emerald-400 bg-emerald-500/10":"text-slate-500"}`,children:n.city===g?1:0},g))]}),o==="ordinal"&&e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"p-2.5 text-slate-400",children:n.tier}),e.jsx("td",{className:"p-2.5 text-sky-300 font-bold bg-sky-500/5",children:ue.indexOf(n.tier)})]}),o==="label"&&e.jsxs(e.Fragment,{children:[e.jsx("td",{className:"p-2.5 text-slate-400",children:n.result}),e.jsx("td",{className:"p-2.5 text-amber-300 font-bold bg-amber-500/5",children:be.indexOf(n.result)})]})]},c))})]})})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between text-xs",children:[e.jsxs("div",{className:"text-slate-400",children:["Input Matrix Shape: ",e.jsx("span",{className:"text-slate-200 font-mono",children:"5 x 1"})]}),e.jsxs("div",{className:"text-slate-400",children:["Encoded Shape:"," ",e.jsx("span",{className:"text-violet-300 font-mono font-bold",children:o==="onehot"?`5 x ${L.length}`:"5 x 1"})]})]})]})]})]}),d==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:f.map((n,c)=>e.jsx("button",{onClick:()=>G(c),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${N===c?"bg-violet-600 text-white shadow-md shadow-violet-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:n.name},c))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:f[N].name}),e.jsx("button",{onClick:()=>X(f[N].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-violet-400 transition-colors",children:O?e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:f[N].code})]})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(H,{className:"w-5 h-5 text-violet-400"}),"Classroom Revision Notes: LabelEncoder vs OneHotEncoder"]}),e.jsxs("button",{onClick:()=>X(pe),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-violet-400",children:[O?e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:pe})]}),d==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(W,{className:"w-5 h-5 text-violet-400"}),"Topic 6 Quiz: Categorical Encoders"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Verify your understanding of dummy columns, ordinal hierarchy, and target label encoding."})]}),u&&e.jsxs("div",{className:"px-4 py-2 bg-violet-500/20 border border-violet-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-violet-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[D()," / ",ne.length]})]})]}),e.jsx("div",{className:"space-y-6",children:ne.map((n,c)=>{b[n.id];const g=b[n.id]===n.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-mono mt-0.5",children:["Q",c+1]}),e.jsx("span",{children:n.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:n.options.map((w,k)=>{const E=b[n.id]===k;let a="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return u?k===n.correctAnswer?a="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":E&&!g&&(a="bg-rose-500/20 border-rose-500/50 text-rose-200"):E&&(a="bg-violet-500/20 border-violet-500/50 text-violet-200"),e.jsxs("button",{onClick:()=>S(n.id,k),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${a}`,children:[e.jsx("span",{children:w}),u&&k===n.correctAnswer&&e.jsx(M,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},k)})}),u&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-violet-300 block mb-1",children:"Explanation:"}),n.explanation]})]},n.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:u?e.jsxs("button",{onClick:()=>{z({}),P(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(J,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>P(!0),disabled:Object.keys(b).length===0,className:"px-6 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-violet-600/20",children:"Submit Answers"})})]})})]})]})}const at=Object.freeze(Object.defineProperty({__proto__:null,default:Fe},Symbol.toStringTag,{value:"Module"})),Be=`"""\r
Topic 7: train_test_split()\r
Script 1: Basic Dataset Splitting and Reproducibility\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.model_selection import train_test_split\r
\r
# Synthetic dataset: 10 student samples (X = study hours, y = exam score)\r
X = np.array([[2], [4], [6], [8], [10], [12], [14], [16], [18], [20]])\r
y = np.array([25, 38, 48, 62, 70, 78, 85, 90, 94, 98])\r
\r
# 80/20 train/test split with deterministic random_state\r
X_train, X_test, y_train, y_test = train_test_split(\r
    X, y,\r
    test_size=0.2,       # 20% testing (2 samples), 80% training (8 samples)\r
    random_state=42,     # Guarantees identical random shuffle across runs\r
    shuffle=True         # Default is True\r
)\r
\r
print(f"Total Samples: {len(X)}")\r
print(f"Training Set ({len(X_train)} samples):")\r
print("X_train:\\n", X_train.flatten())\r
print("y_train:\\n", y_train)\r
\r
print(f"\\nTesting Set ({len(X_test)} samples):")\r
print("X_test:\\n", X_test.flatten())\r
print("y_test:\\n", y_test)\r
`,Ke=`"""\r
Topic 7: train_test_split()\r
Script 2: Stratified Split for Imbalanced Classification\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.model_selection import train_test_split\r
\r
# Highly imbalanced dataset: 90% Class 0 (Normal), 10% Class 1 (Fraud / Rare)\r
np.random.seed(42)\r
n_samples = 100\r
X = np.random.randn(n_samples, 2)\r
# 90 zeros, 10 ones\r
y = np.array([0] * 90 + [1] * 10)\r
\r
print(f"Overall Class Distribution: Class 0 = {np.sum(y == 0)}%, Class 1 = {np.sum(y == 1)}%")\r
\r
# 1. Non-stratified split (Standard random sampling)\r
X_train_rand, X_test_rand, y_train_rand, y_test_rand = train_test_split(\r
    X, y, test_size=0.2, random_state=123\r
)\r
print("\\n--- Non-Stratified Split ---")\r
print(f"Train Class 1 count: {np.sum(y_train_rand == 1)} / {len(y_train_rand)} ({np.mean(y_train_rand == 1)*100:.1f}%)")\r
print(f"Test Class 1 count:  {np.sum(y_test_rand == 1)} / {len(y_test_rand)} ({np.mean(y_test_rand == 1)*100:.1f}%)")\r
\r
# 2. Stratified split (Preserves exact class proportions)\r
X_train_strat, X_test_strat, y_train_strat, y_test_strat = train_test_split(\r
    X, y, test_size=0.2, random_state=123, stratify=y\r
)\r
print("\\n--- Stratified Split (stratify=y) ---")\r
print(f"Train Class 1 count: {np.sum(y_train_strat == 1)} / {len(y_train_strat)} ({np.mean(y_train_strat == 1)*100:.1f}%)")\r
print(f"Test Class 1 count:  {np.sum(y_test_strat == 1)} / {len(y_test_strat)} ({np.mean(y_test_strat == 1)*100:.1f}%)")\r
print("Notice how both Train and Test maintain exactly 10% positive instances!")\r
`,He=`"""\r
Topic 7: train_test_split()\r
Script 3: 3-Way Split: Train, Validation, and Test\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.model_selection import train_test_split\r
\r
# 1000 simulated samples\r
X = np.random.randn(1000, 5)\r
y = np.random.randint(0, 2, size=1000)\r
\r
# Goal: 70% Train, 15% Validation, 15% Test\r
# Step 1: Split off 15% Test set first\r
X_train_val, X_test, y_train_val, y_test = train_test_split(\r
    X, y, test_size=0.15, random_state=42, stratify=y\r
)\r
\r
# Step 2: From remaining 85%, calculate fraction for 15% validation: 0.15 / 0.85 ≈ 0.1765\r
val_fraction = 0.15 / (1.0 - 0.15)\r
X_train, X_val, y_train, y_val = train_test_split(\r
    X_train_val, y_train_val, test_size=val_fraction, random_state=42, stratify=y_train_val\r
)\r
\r
print(f"Total Dataset:     {len(X)} samples (100%)")\r
print(f"Training Set:      {len(X_train)} samples ({len(X_train)/len(X)*100:.1f}%)")\r
print(f"Validation Set:    {len(X_val)} samples ({len(X_val)/len(X)*100:.1f}%)")\r
print(f"Testing Set:       {len(X_test)} samples ({len(X_test)/len(X)*100:.1f}%)")\r
`,fe=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 7 - TRAIN_TEST_SPLIT()\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHY DATA SPLITTING IS MANDATORY\r
--------------------------------------------------------------------------------\r
Evaluating a model on the same data it trained on yields "optimism bias" (overfitting).\r
A model might achieve 100% training accuracy through rote memorization, yet fail completely on unseen production queries.\r
The solution: Partition the dataset into disjoint subsets:\r
- Training Set: Used by \`.fit()\` to optimize weights/coefficients.\r
- Validation Set: Used to tune hyperparameters and prevent overfitting.\r
- Test Set: Held out as an unbiased final benchmark of generalization error.\r
\r
2. KEY PARAMETERS OF \`train_test_split(*arrays, ...)\`\r
--------------------------------------------------------------------------------\r
A. \`test_size\` and \`train_size\`:\r
   - Float (e.g., 0.2): Represents proportion (20%).\r
   - Int (e.g., 200): Represents exact count of rows.\r
   - If both are omitted, \`test_size\` defaults to 0.25 (25%).\r
\r
B. \`random_state\`:\r
   - An integer seed (e.g., \`random_state=42\`) that initializes the pseudo-random number generator.\r
   - Ensures exact reproducibility across different machines, colleagues, and re-runs.\r
\r
C. \`shuffle=True\` (Default):\r
   - Shuffles the dataset before partitioning.\r
   - Set \`shuffle=False\` for time-series / sequential data where temporal order must be preserved.\r
\r
D. \`stratify=y\`:\r
   - Ensures the train and test subsets contain the EXACT same proportion of class labels as the original dataset.\r
   - Crucial for imbalanced classification tasks (e.g. Fraud detection, Medical diagnoses).\r
\r
3. SPLIT RATIO GUIDELINES\r
--------------------------------------------------------------------------------\r
- Small Datasets (< 1,000 rows): 70/30 or 80/20 train/test split.\r
- Medium Datasets (10,000 to 100,000 rows): 80/10/10 train/val/test split.\r
- Big Data (> 1,000,000 rows): 98/1/1 split (1% test set still has 10,000 samples for statistically confident evaluation).\r
\r
4. COMMON PITFALLS (BARRACKPORE CLASSROOM INSIGHTS)\r
--------------------------------------------------------------------------------\r
- Pitfall: Preprocessing (StandardScaler / Imputer) BEFORE calling \`train_test_split()\`.\r
  * Solution: ALWAYS split first! Fit the scaler on \`X_train\` only, then transform \`X_test\`.\r
- Pitfall: Forgetting \`stratify=y\` on rare diseases or fraud detection.\r
  * Without stratification, a test fold may end up with 0 positive fraud cases by chance!\r
================================================================================\r
`,ie=[{id:1,question:"What is the primary objective of using `stratify=y` inside `train_test_split()`?",options:["To automatically sort the feature columns alphabetically","To guarantee that the train and test subsets contain identical proportions of each class label as the original dataset","To normalize numerical features to have 0 mean and unit variance","To perform k-fold cross-validation instead of a single split"],correctAnswer:1,explanation:"`stratify=y` forces the random split to maintain the exact class label distribution across both training and testing partitions, preventing imbalanced class starvation in smaller folds."},{id:2,question:"If neither `test_size` nor `train_size` is explicitly passed to `train_test_split()`, what is the default test size fraction?",options:["0.10 (10%)","0.20 (20%)","0.25 (25%)","0.50 (50%)"],correctAnswer:2,explanation:"In Scikit-learn, if unspecified, `test_size` defaults to 0.25 (25% for test, 75% for train)."},{id:3,question:"Why should `shuffle=False` be explicitly passed to `train_test_split()` when working with Time Series or financial stock price data?",options:["Because shuffling time series data leaks future timestamps into past training windows (Look-ahead bias)","Because time series data arrays cannot be stored in RAM if shuffled","Because Scikit-learn will raise a NotFittedError","Because pandas DataFrames do not support random indexing"],correctAnswer:0,explanation:"In time-series forecasting, temporal ordering must be preserved. Shuffling causes data from the future to leak into the training partition, creating unrealistic and overly optimistic model performance."},{id:4,question:"What is the purpose of setting `random_state=42`?",options:["It limits the execution time to 42 milliseconds","It guarantees deterministic, identical data partitioning across different runs and machines for reproducibility","It restricts the number of CPU threads to 42","It ensures exactly 42 samples are allocated to the test set"],correctAnswer:1,explanation:"`random_state` seeds the internal pseudo-random number generator, ensuring that anyone running the script gets the exact same train/test split."}],V=[{id:1,name:"Debangshu",score:45,label:"Pass"},{id:2,name:"Susmita",score:92,label:"Distinction"},{id:3,name:"Swadeep",score:38,label:"Pass"},{id:4,name:"Tuhina",score:78,label:"Distinction"},{id:5,name:"Sachin",score:62,label:"Pass"},{id:6,name:"Mahima",score:84,label:"Distinction"},{id:7,name:"Abhronila",score:55,label:"Pass"},{id:8,name:"Rohan",score:40,label:"Pass"},{id:9,name:"Priya",score:88,label:"Distinction"},{id:10,name:"Sneha",score:60,label:"Pass"},{id:11,name:"Ayan",score:52,label:"Pass"},{id:12,name:"Sourav",score:48,label:"Pass"}];function We(){const[d,j]=i.useState("interactive"),[N,G]=i.useState(0),[O,I]=i.useState(!1),[o,$]=i.useState(.25),[x,K]=i.useState(!0),[h,Q]=i.useState(42),[y,U]=i.useState({}),[b,z]=i.useState(!1),u=[{name:"01_train_test_split_basics.py",code:Be},{name:"02_stratified_split_for_imbalanced_classes.py",code:Ke},{name:"03_train_val_test_three_way_split.py",code:He}],P=a=>{navigator.clipboard.writeText(a),I(!0),setTimeout(()=>I(!1),2e3)},f=(a,t)=>{b||U(m=>({...m,[a]:t}))},X=()=>{let a=0;return ie.forEach(t=>{y[t.id]===t.correctAnswer&&a++}),a},S=V.length,D=Math.round(S*o),L=S-D;let n=[],c=[];if(x){const a=V.filter(l=>l.label==="Distinction"),t=V.filter(l=>l.label==="Pass"),m=Math.round(a.length*o),v=D-m,T=(l,_)=>[...l].sort((F,B)=>F.id*_%7-B.id*_%7),A=T(a,h),R=T(t,h),C=A.slice(0,m),r=A.slice(m),p=R.slice(0,v),s=R.slice(v);c=[...C,...p],n=[...r,...s]}else{const t=((m,v)=>[...m].sort((T,A)=>T.id*v%11-A.id*v%11))(V,h);c=t.slice(0,D),n=t.slice(D)}const g=a=>a.length?a.filter(m=>m.label==="Distinction").length/a.length*100:0,w=g(V),k=g(n),E=g(c);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-rose-500/20 rounded-xl text-rose-400 border border-rose-500/30",children:e.jsx(se,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20",children:"Topic 7 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.model_selection.train_test_split"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Dataset Partitioning & Stratification"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Master the art of unbiased evaluation. Learn how ",e.jsx("code",{className:"text-rose-300 font-mono",children:"train_test_split()"}),", random seeding (",e.jsx("code",{className:"text-rose-300 font-mono",children:"random_state"}),"), and stratification (",e.jsx("code",{className:"text-rose-300 font-mono",children:"stratify=y"}),") safeguard against data leakage and class imbalance starvation."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>j("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="interactive"?"border-rose-400 text-rose-400 bg-rose-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Y,{className:"w-4 h-4"}),"Split Simulator & Stratifier"]}),e.jsxs("button",{onClick:()=>j("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="code"?"border-rose-400 text-rose-400 bg-rose-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Z,{className:"w-4 h-4"}),"Python Code Lab (",u.length,")"]}),e.jsxs("button",{onClick:()=>j("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="notes"?"border-rose-400 text-rose-400 bg-rose-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>j("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="quiz"?"border-rose-400 text-rose-400 bg-rose-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Knowledge Check"]})]}),d==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 items-center",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-2",children:[e.jsxs("span",{className:"font-semibold flex items-center gap-1.5",children:[e.jsx(se,{className:"w-3.5 h-3.5 text-rose-400"}),"test_size: ",Math.round(o*100),"%"]}),e.jsxs("span",{className:"font-mono text-rose-300",children:["Train: ",L," | Test: ",D]})]}),e.jsx("input",{type:"range",min:"0.10",max:"0.50",step:"0.05",value:o,onChange:a=>$(Number(a.target.value)),className:"w-full accent-rose-500 cursor-pointer"})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"text-xs font-semibold text-slate-200 flex items-center gap-1.5",children:[e.jsx(ke,{className:"w-3.5 h-3.5 text-emerald-400"}),"stratify=y"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Preserves exact class proportions"})]}),e.jsx("input",{type:"checkbox",checked:x,onChange:a=>K(a.target.checked),className:"w-4 h-4 rounded text-rose-500 bg-slate-900 border-slate-700"})]}),e.jsx("div",{className:"flex items-center gap-3",children:e.jsxs("button",{onClick:()=>Q(a=>(a*17+5)%999),className:"w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 border border-slate-700",children:[e.jsx(Ce,{className:"w-3.5 h-3.5 text-rose-400"}),"Shuffle Seed (random_state=",h,")"]})})]})}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-2",children:[e.jsx(Te,{className:"w-4 h-4 text-rose-400"}),"Class Proportions Across Partitions (Distinction vs Pass)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between text-slate-400 mb-1",children:[e.jsx("span",{children:"1. Overall Pool (12 samples)"}),e.jsxs("span",{className:"text-white font-bold",children:[w.toFixed(1),"% Distinction"]})]}),e.jsxs("div",{className:"w-full bg-slate-800 h-2.5 rounded-full overflow-hidden flex",children:[e.jsx("div",{style:{width:`${w}%`},className:"bg-amber-400 h-full"}),e.jsx("div",{style:{width:`${100-w}%`},className:"bg-sky-500 h-full"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between text-slate-400 mb-1",children:[e.jsxs("span",{children:["2. X_train (",n.length," samples)"]}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[k.toFixed(1),"% Distinction"]})]}),e.jsxs("div",{className:"w-full bg-slate-800 h-2.5 rounded-full overflow-hidden flex",children:[e.jsx("div",{style:{width:`${k}%`},className:"bg-amber-400 h-full"}),e.jsx("div",{style:{width:`${100-k}%`},className:"bg-sky-500 h-full"})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between text-slate-400 mb-1",children:[e.jsxs("span",{children:["3. X_test (",c.length," samples)"]}),e.jsxs("span",{className:`font-bold ${x?"text-emerald-400":"text-rose-400"}`,children:[E.toFixed(1),"% Distinction"]})]}),e.jsxs("div",{className:"w-full bg-slate-800 h-2.5 rounded-full overflow-hidden flex",children:[e.jsx("div",{style:{width:`${E}%`},className:"bg-amber-400 h-full"}),e.jsx("div",{style:{width:`${100-E}%`},className:"bg-sky-500 h-full"})]})]})]}),!x&&Math.abs(k-E)>5&&e.jsx("div",{className:"mt-3 text-xs text-rose-300 font-sans flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Imbalance Alert: Without stratification, test set class distribution deviates from training set!"})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsxs("h3",{className:"font-semibold text-emerald-300 text-sm flex items-center gap-2",children:[e.jsx(Ae,{className:"w-4 h-4"}),"X_train, y_train (",n.length," Students)"]}),e.jsxs("span",{className:"text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono",children:[Math.round(n.length/S*100),"% of data"]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:n.map(a=>e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded border border-slate-800/80 flex items-center justify-between text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-slate-200",children:a.name}),e.jsxs("div",{className:"text-[11px] text-slate-400 font-mono",children:["Score: ",a.score]})]}),e.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded font-mono font-medium ${a.label==="Distinction"?"bg-amber-500/20 text-amber-300":"bg-sky-500/20 text-sky-300"}`,children:a.label})]},a.id))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsxs("h3",{className:"font-semibold text-rose-300 text-sm flex items-center gap-2",children:[e.jsx(se,{className:"w-4 h-4"}),"X_test, y_test (",c.length," Students)"]}),e.jsxs("span",{className:"text-xs bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded font-mono",children:[Math.round(c.length/S*100),"% of data"]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:c.map(a=>e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded border border-slate-800/80 flex items-center justify-between text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-slate-200",children:a.name}),e.jsxs("div",{className:"text-[11px] text-slate-400 font-mono",children:["Score: ",a.score]})]}),e.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded font-mono font-medium ${a.label==="Distinction"?"bg-amber-500/20 text-amber-300":"bg-sky-500/20 text-sky-300"}`,children:a.label})]},a.id))})]})]})]}),d==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:u.map((a,t)=>e.jsx("button",{onClick:()=>G(t),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${N===t?"bg-rose-600 text-white shadow-md shadow-rose-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:a.name},t))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:u[N].name}),e.jsx("button",{onClick:()=>P(u[N].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors",children:O?e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:u[N].code})]})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(H,{className:"w-5 h-5 text-rose-400"}),"Classroom Revision Notes: train_test_split()"]}),e.jsxs("button",{onClick:()=>P(fe),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400",children:[O?e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:fe})]}),d==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(W,{className:"w-5 h-5 text-rose-400"}),"Topic 7 Quiz: Data Partitioning & Splitting"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate your knowledge of random seeds, stratification, and dataset ratios."})]}),b&&e.jsxs("div",{className:"px-4 py-2 bg-rose-500/20 border border-rose-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-rose-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[X()," / ",ie.length]})]})]}),e.jsx("div",{className:"space-y-6",children:ie.map((a,t)=>{y[a.id];const m=y[a.id]===a.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono mt-0.5",children:["Q",t+1]}),e.jsx("span",{children:a.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:a.options.map((v,T)=>{const A=y[a.id]===T;let R="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return b?T===a.correctAnswer?R="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":A&&!m&&(R="bg-rose-500/20 border-rose-500/50 text-rose-200"):A&&(R="bg-rose-500/20 border-rose-500/50 text-rose-200"),e.jsxs("button",{onClick:()=>f(a.id,T),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${R}`,children:[e.jsx("span",{children:v}),b&&T===a.correctAnswer&&e.jsx(M,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},T)})}),b&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-rose-300 block mb-1",children:"Explanation:"}),a.explanation]})]},a.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:b?e.jsxs("button",{onClick:()=>{U({}),z(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(J,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>z(!0),disabled:Object.keys(y).length===0,className:"px-6 py-2.5 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-rose-600/20",children:"Submit Answers"})})]})})]})]})}const nt=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"})),qe=`"""\r
Topic 8: Linear Models\r
Script 1: LinearRegression - Predicting Continuous Exam Scores\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.linear_model import LinearRegression\r
from sklearn.metrics import mean_squared_error, r2_score\r
\r
# Training data: Study Hours -> Exam Score\r
X_train = np.array([[2.0], [4.0], [6.0], [8.0], [10.0], [12.0]])\r
y_train = np.array([28.0, 42.0, 56.0, 71.0, 84.0, 96.0])\r
\r
# Initialize and fit LinearRegression estimator\r
reg = LinearRegression(fit_intercept=True)\r
reg.fit(X_train, y_train)\r
\r
# Inspect learned parameters\r
slope = reg.coef_[0]\r
intercept = reg.intercept_\r
\r
print("--- LinearRegression Model Learned ---")\r
print(f"Regression Equation: y = {slope:.2f} * x + {intercept:.2f}")\r
print(f"Learned Weight (coef_):      {reg.coef_}")\r
print(f"Learned Bias (intercept_):  {reg.intercept_:.4f}")\r
\r
# Make predictions on training data and evaluate\r
y_pred = reg.predict(X_train)\r
mse = mean_squared_error(y_train, y_pred)\r
r2 = r2_score(y_train, y_pred)\r
\r
print(f"\\nModel Performance on Training Set:")\r
print(f"Mean Squared Error (MSE): {mse:.2f}")\r
print(f"R-squared Score (R2):     {r2:.4f}")\r
\r
# Predict for a new student studying 7.5 hours\r
X_new = np.array([[7.5]])\r
pred_score = reg.predict(X_new)[0]\r
print(f"\\nPredicted score for 7.5 hours study: {pred_score:.2f} marks")\r
`,Ge=`"""\r
Topic 8: Linear Models\r
Script 2: LogisticRegression - Binary Classification & Sigmoid Probabilities\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.linear_model import LogisticRegression\r
from sklearn.metrics import accuracy_score, confusion_matrix\r
\r
# Features: [Study Hours, Attendance Rate %] -> Target: 0 (Fail) / 1 (Pass)\r
X = np.array([\r
    [2.0, 50.0],\r
    [4.0, 60.0],\r
    [6.0, 65.0],\r
    [8.0, 80.0],\r
    [10.0, 85.0],\r
    [12.0, 95.0]\r
])\r
y = np.array([0, 0, 0, 1, 1, 1])\r
\r
# Instantiate LogisticRegression\r
clf = LogisticRegression(random_state=42)\r
clf.fit(X, y)\r
\r
print("--- Logistic Regression (Binary Classifier) ---")\r
print("Classes learned (classes_):", clf.classes_)\r
print("Weights / Coefficients (coef_):", clf.coef_)\r
print("Bias / Intercept (intercept_):", clf.intercept_)\r
\r
# Predict discrete class labels & continuous probability distributions\r
y_pred = clf.predict(X)\r
y_prob = clf.predict_proba(X)\r
\r
print("\\n--- Predictions & Sigmoid Probabilities ---")\r
for i in range(len(X)):\r
    p_fail, p_pass = y_prob[i]\r
    print(f"Sample {i+1} ({X[i][0]}h, {X[i][1]}%): P(Fail)={p_fail:.3f}, P(Pass)={p_pass:.3f} => Pred={y_pred[i]} (Actual={y[i]})")\r
\r
print(f"\\nTraining Accuracy: {accuracy_score(y, y_pred) * 100:.1f}%")\r
`,Qe=`"""\r
Topic 8: Linear Models\r
Script 3: Ridge vs Lasso vs ElasticNet (Regularized Linear Models)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet\r
\r
# Highly collinear / multi-feature toy data\r
np.random.seed(42)\r
X = np.random.randn(20, 5)\r
# True target depends strongly only on feature 0 and feature 2\r
y = 3.5 * X[:, 0] - 2.0 * X[:, 2] + np.random.randn(20) * 0.1\r
\r
# 1. Standard OLS LinearRegression\r
ols = LinearRegression().fit(X, y)\r
\r
# 2. Ridge Regression (L2 penalty: shrinks weights smoothly towards 0)\r
ridge = Ridge(alpha=1.0).fit(X, y)\r
\r
# 3. Lasso Regression (L1 penalty: creates exact sparsity by zeroing irrelevant weights)\r
lasso = Lasso(alpha=0.2).fit(X, y)\r
\r
# 4. ElasticNet (Combines L1 and L2 penalties)\r
elastic = ElasticNet(alpha=0.2, l1_ratio=0.5).fit(X, y)\r
\r
print("--- Comparison of Learned Coefficients (coef_) ---")\r
print(f"OLS:        {np.round(ols.coef_, 3)}")\r
print(f"Ridge (L2): {np.round(ridge.coef_, 3)}")\r
print(f"Lasso (L1): {np.round(lasso.coef_, 3)}  <-- Notice zeroed coefficients!")\r
print(f"ElasticNet: {np.round(elastic.coef_, 3)}")\r
`,ge=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 8 - LINEAR MODELS (LINEAR & LOGISTIC)\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. LINEAR REGRESSION (CONTINUOUS TARGETS)\r
--------------------------------------------------------------------------------\r
- Objective: Fits a linear equation minimizing the Residual Sum of Squares (RSS / Ordinary Least Squares):\r
    y_pred = w_1*x_1 + w_2*x_2 + ... + w_n*x_n + b\r
- Key Learned Attributes:\r
  * \`model.coef_\`: Slopes / feature weights ($w_i$).\r
  * \`model.intercept_\`: Y-axis bias ($b$).\r
- Evaluation Metrics:\r
  * Mean Squared Error ($MSE = (1/N) \\sum (y_i - \\hat{y}_i)^2$)\r
  * R-squared ($R^2$): Proportion of variance explained by the model (1.0 is perfect).\r
\r
2. LOGISTIC REGRESSION (CATEGORICAL TARGETS)\r
--------------------------------------------------------------------------------\r
- Despite its name, LogisticRegression is a CLASSIFIER, not a regressor.\r
- Objective: Passes linear combination $z = w^T x + b$ through the Sigmoid activation function:\r
    P(y=1|x) = \\sigma(z) = 1 / (1 + e^(-z))\r
- Key Methods:\r
  * \`predict(X)\`: Returns hard binary class label (0 or 1, default threshold 0.5).\r
  * \`predict_proba(X)\`: Returns probability matrix of shape (n_samples, n_classes).\r
  * \`decision_function(X)\`: Returns signed distance $z$ to the decision boundary hyperplane.\r
- Key Hyperparameters:\r
  * \`C\`: Inverse of regularization strength ($C = 1/\\lambda$). Smaller C -> stronger regularization.\r
  * \`penalty\`: 'l2' (default), 'l1', 'elasticnet', or None.\r
  * \`solver\`: 'lbfgs' (default), 'liblinear' (small datasets), 'saga' (large datasets / elasticnet).\r
\r
3. REGULARIZED LINEAR MODELS: RIDGE VS LASSO\r
--------------------------------------------------------------------------------\r
A. Ridge Regression ($L_2$ Regularization):\r
   - Loss = OLS Loss + $\\alpha \\sum w_j^2$\r
   - Shrinks weights toward zero; prevents overfitting when features are correlated.\r
   - Does NOT zero out weights completely.\r
\r
B. Lasso Regression ($L_1$ Regularization):\r
   - Loss = OLS Loss + $\\alpha \\sum |w_j|$\r
   - Performs automatic feature selection by forcing non-essential weights strictly to 0.\r
\r
4. BARRACKPORE CLASSROOM RULES\r
--------------------------------------------------------------------------------\r
- Standardize features (\`StandardScaler\`) BEFORE running Logistic Regression with regularization or Ridge/Lasso!\r
  Without scaling, features with large units face disproportionate penalty damping.\r
================================================================================\r
`,le=[{id:1,question:"Despite containing 'Regression' in its name, what kind of machine learning problem does `LogisticRegression` solve?",options:["Continuous numerical value estimation","Classification (discrete categorical class labels)","Unsupervised dimensionality reduction","Hierarchical agglomerative clustering"],correctAnswer:1,explanation:"LogisticRegression is a classification algorithm that models the probability of discrete categorical classes by wrapping linear outputs into the sigmoid/softmax function."},{id:2,question:"What mathematical function is used in binary Logistic Regression to transform linear scores into bounded probabilities in [0, 1]?",options:["Rectified Linear Unit (ReLU)","Sigmoid / Logistic function: 1 / (1 + e^-z)","Hyperbolic Tangent (Tanh)","Softplus function"],correctAnswer:1,explanation:"The sigmoid (logistic) function maps any real-valued number $z$ into the open interval $(0, 1)$, interpreting the result as the posterior probability $P(y=1|X)$."},{id:3,question:"What is the key practical difference between Ridge ($L_2$) and Lasso ($L_1$) regression regarding learned coefficients?",options:["Ridge forces uninformative coefficients to exactly zero, whereas Lasso does not","Lasso can force unimportant feature coefficients to exactly zero (performing automatic feature selection), whereas Ridge only shrinks them","Ridge only works on binary classification problems","Lasso requires GPU hardware acceleration"],correctAnswer:1,explanation:"Lasso ($L_1$) regularization applies a sharp diamond constraint that zeroes out insignificant coefficients completely, providing built-in feature selection. Ridge ($L_2$) shrinks coefficients smoothly but keeps them non-zero."},{id:4,question:"In Scikit-learn's `LogisticRegression`, what does a smaller value of the hyperparameter `C` signify?",options:["Weaker regularization (higher model complexity)","Stronger regularization (simpler model, stronger penalty on large weights)","Faster learning rate","Fewer maximum iterations"],correctAnswer:1,explanation:"`C` is the inverse of regularization strength ($C = 1 / \\lambda$). Therefore, smaller $C$ values enforce stronger regularization, heavily penalizing large weights and preventing overfitting."}],ye=[{x:2,y:28},{x:4,y:42},{x:6,y:56},{x:8,y:71},{x:10,y:84},{x:12,y:96}],Ue=[{hours:2,passed:0},{hours:4,passed:0},{hours:5,passed:0},{hours:7,passed:1},{hours:9,passed:1},{hours:11,passed:1}];function Ve(){const[d,j]=i.useState("interactive"),[N,G]=i.useState(0),[O,I]=i.useState(!1),[o,$]=i.useState("linear"),[x,K]=i.useState(6.8),[h,Q]=i.useState(15),[y,U]=i.useState(7.5),[b,z]=i.useState(1.2),[u,P]=i.useState(-7.2),[f,X]=i.useState(.5),[S,D]=i.useState(6),[L,n]=i.useState({}),[c,g]=i.useState(!1),w=[{name:"01_linear_regression_workflow.py",code:qe},{name:"02_logistic_regression_workflow.py",code:Ge},{name:"03_regularized_linear_models.py",code:Qe}],k=r=>{navigator.clipboard.writeText(r),I(!0),setTimeout(()=>I(!1),2e3)},E=(r,p)=>{c||n(s=>({...s,[r]:p}))},a=()=>{let r=0;return le.forEach(p=>{L[p.id]===p.correctAnswer&&r++}),r},t=ye.map(r=>({...r,pred:x*r.x+h})),m=t.reduce((r,p)=>r+Math.pow(p.y-p.pred,2),0)/t.length,v=x*y+h,T=r=>1/(1+Math.exp(-r)),A=b*S+u,R=T(A),C=R>=f?1:0;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-cyan-500/20 rounded-xl text-cyan-400 border border-cyan-500/30",children:e.jsx(Ee,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20",children:"Topic 8 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.linear_model"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Linear Models: LinearRegression & LogisticRegression"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Master the foundational linear family in Scikit-learn. Contrast continuous Least Squares curve fitting with Sigmoid probability classification, decision thresholds, and regularized variants (Ridge & Lasso)."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>j("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="interactive"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Y,{className:"w-4 h-4"}),"Linear Studio"]}),e.jsxs("button",{onClick:()=>j("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="code"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Z,{className:"w-4 h-4"}),"Python Code Lab (",w.length,")"]}),e.jsxs("button",{onClick:()=>j("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="notes"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>j("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="quiz"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Knowledge Check"]})]}),d==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("button",{onClick:()=>$("linear"),className:`p-4 rounded-xl border text-left transition-all ${o==="linear"?"bg-cyan-500/15 border-cyan-500/60 shadow-lg shadow-cyan-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"LinearRegression"}),e.jsx("span",{className:"text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded font-mono",children:"Regressor (Continuous y)"})]}),e.jsx("div",{className:"text-xs text-slate-400",children:"Fits hyperplane minimizing Ordinary Least Squares (MSE). Outputs unbounded numbers."})]}),e.jsxs("button",{onClick:()=>$("logistic"),className:`p-4 rounded-xl border text-left transition-all ${o==="logistic"?"bg-cyan-500/15 border-cyan-500/60 shadow-lg shadow-cyan-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"font-semibold text-slate-200 font-mono text-sm",children:"LogisticRegression"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono",children:"Classifier (Discrete Class)"})]}),e.jsxs("div",{className:"text-xs text-slate-400",children:["Applies Sigmoid curve ",e.jsx("code",{className:"text-cyan-300",children:"1/(1+e^-z)"})," to output calibrated probabilities."]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsx("div",{className:"lg:col-span-5 space-y-4",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(te,{className:"w-4 h-4 text-cyan-400"}),o==="linear"?"Linear Hyperplane Tuning":"Logistic Sigmoid Parameters"]}),o==="linear"?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Slope (model.coef_[0]):"}),e.jsx("span",{className:"font-mono text-cyan-300 font-bold",children:x.toFixed(2)})]}),e.jsx("input",{type:"range",min:"3.0",max:"12.0",step:"0.1",value:x,onChange:r=>K(Number(r.target.value)),className:"w-full accent-cyan-400 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Intercept (model.intercept_):"}),e.jsx("span",{className:"font-mono text-cyan-300 font-bold",children:h.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.0",max:"30.0",step:"0.5",value:h,onChange:r=>Q(Number(r.target.value)),className:"w-full accent-cyan-400 cursor-pointer"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-xs space-y-1",children:[e.jsx("div",{className:"text-slate-400",children:"Learned Equation:"}),e.jsxs("div",{className:"text-cyan-300 font-bold",children:["y_pred = ",x.toFixed(2)," * x + ",h.toFixed(2)]}),e.jsxs("div",{className:"text-slate-400 pt-1 border-t border-slate-900 flex justify-between",children:[e.jsx("span",{children:"Mean Squared Error:"}),e.jsx("span",{className:"text-amber-400 font-bold",children:m.toFixed(2)})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300",children:[e.jsx("span",{children:"Predict for Study Hours:"}),e.jsxs("span",{className:"font-mono text-emerald-300 font-bold",children:[y," hrs"]})]}),e.jsx("input",{type:"range",min:"1",max:"14",step:"0.5",value:y,onChange:r=>U(Number(r.target.value)),className:"w-full accent-emerald-400 cursor-pointer"}),e.jsxs("div",{className:"text-xs font-mono text-slate-200",children:["Predicted Score: ",e.jsxs("strong",{className:"text-emerald-400 font-bold",children:[v.toFixed(2)," pts"]})]})]})]}):e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Weight (coef_[0]):"}),e.jsx("span",{className:"font-mono text-cyan-300 font-bold",children:b.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.2",max:"3.0",step:"0.1",value:b,onChange:r=>z(Number(r.target.value)),className:"w-full accent-cyan-400 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Bias (intercept_):"}),e.jsx("span",{className:"font-mono text-cyan-300 font-bold",children:u.toFixed(2)})]}),e.jsx("input",{type:"range",min:"-15.0",max:"0.0",step:"0.5",value:u,onChange:r=>P(Number(r.target.value)),className:"w-full accent-cyan-400 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Decision Threshold:"}),e.jsx("span",{className:"font-mono text-amber-300 font-bold",children:f.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.1",max:"0.9",step:"0.05",value:f,onChange:r=>X(Number(r.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2 font-mono text-xs",children:[e.jsxs("div",{className:"flex justify-between text-slate-300 font-sans",children:[e.jsx("span",{children:"Evaluate Hours:"}),e.jsxs("span",{className:"font-mono text-emerald-300 font-bold",children:[S," hrs"]})]}),e.jsx("input",{type:"range",min:"1",max:"12",step:"0.5",value:S,onChange:r=>D(Number(r.target.value)),className:"w-full accent-emerald-400 cursor-pointer"}),e.jsxs("div",{className:"text-slate-400",children:["1. z = (",b," * ",S,") + (",u,") ="," ",e.jsx("span",{className:"text-cyan-300 font-bold",children:A.toFixed(2)})]}),e.jsxs("div",{className:"text-slate-400",children:["2. P(Pass) = σ(z) ="," ",e.jsxs("span",{className:"text-emerald-300 font-bold",children:[(R*100).toFixed(1),"%"]})]}),e.jsxs("div",{className:"text-slate-200 pt-1 border-t border-slate-900",children:["3. Prediction:"," ",e.jsx("span",{className:`font-bold px-1.5 py-0.5 rounded ${C===1?"bg-emerald-500/20 text-emerald-300":"bg-rose-500/20 text-rose-300"}`,children:C===1?"Class 1 (Pass)":"Class 0 (Fail)"})]})]})]})]})}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(de,{className:"w-4 h-4 text-cyan-400"}),o==="linear"?"Least Squares Regression Line":"Sigmoid Probability Curve"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:o==="linear"?"y = wx + b":"P = 1 / (1 + e^-z)"})]}),e.jsx("div",{className:"bg-slate-950 rounded-lg p-4 border border-slate-800 flex items-center justify-center",children:o==="linear"?e.jsxs("svg",{viewBox:"0 0 400 240",className:"w-full h-[220px]",children:[e.jsx("line",{x1:"40",y1:"20",x2:"40",y2:"200",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("line",{x1:"40",y1:"200",x2:"380",y2:"200",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"380",y:"215",fill:"#94a3b8",fontSize:"10",textAnchor:"end",children:"Hours (x)"}),e.jsx("text",{x:"35",y:"15",fill:"#94a3b8",fontSize:"10",textAnchor:"end",children:"Score (y)"}),(()=>{const p=200-(x*0+h)/100*180,s=360,l=200-(x*14+h)/100*180;return e.jsx("line",{x1:40,y1:p,x2:s,y2:l,stroke:"#06b6d4",strokeWidth:"2.5",strokeDasharray:"0"})})(),ye.map((r,p)=>{const s=40+r.x/14*320,l=200-r.y/100*180;return e.jsx("circle",{cx:s,cy:l,r:"4.5",fill:"#38bdf8"},p)}),(()=>{const r=40+y/14*320,p=200-v/100*180;return e.jsxs("g",{children:[e.jsx("circle",{cx:r,cy:p,r:"6",fill:"#f59e0b",stroke:"#fff",strokeWidth:"1.5"}),e.jsxs("text",{x:r+8,y:p+4,fill:"#fde68a",fontSize:"10",fontFamily:"monospace",children:["(",y,"h, ",v.toFixed(1),")"]})]})})()]}):e.jsxs("svg",{viewBox:"0 0 400 240",className:"w-full h-[220px]",children:[e.jsx("line",{x1:"40",y1:"20",x2:"40",y2:"200",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("line",{x1:"40",y1:"200",x2:"380",y2:"200",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"380",y:"215",fill:"#94a3b8",fontSize:"10",textAnchor:"end",children:"Hours (x)"}),e.jsx("text",{x:"35",y:"15",fill:"#94a3b8",fontSize:"10",textAnchor:"end",children:"P(Pass)"}),(()=>{const r=200-f*180;return e.jsxs("g",{children:[e.jsx("line",{x1:"40",y1:r,x2:"380",y2:r,stroke:"#f59e0b",strokeWidth:"1",strokeDasharray:"4 4"}),e.jsxs("text",{x:"375",y:r-4,fill:"#f59e0b",fontSize:"9",textAnchor:"end",fontFamily:"monospace",children:["Threshold = ",f]})]})})(),(()=>{const r=[];for(let p=0;p<=14;p+=.5){const s=b*p+u,l=T(s),_=40+p/14*320,F=200-l*180;r.push(`${_},${F}`)}return e.jsx("polyline",{fill:"none",stroke:"#10b981",strokeWidth:"2.5",points:r.join(" ")})})(),Ue.map((r,p)=>{const s=40+r.hours/14*320,l=200-r.passed*180;return e.jsx("circle",{cx:s,cy:l,r:"5",fill:r.passed===1?"#34d399":"#f43f5e"},p)}),(()=>{const r=40+S/14*320,p=200-R*180;return e.jsxs("g",{children:[e.jsx("circle",{cx:r,cy:p,r:"6",fill:"#f59e0b",stroke:"#fff",strokeWidth:"1.5"}),e.jsxs("text",{x:r+8,y:p+4,fill:"#fde68a",fontSize:"10",fontFamily:"monospace",children:["P = ",(R*100).toFixed(0),"%"]})]})})()]})})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Key Takeaway:"}),"Use ",e.jsx("strong",{className:"text-cyan-300",children:"LinearRegression"})," when the target is an infinite continuous scale (e.g., salaries, house pricing). Use ",e.jsx("strong",{className:"text-emerald-300",children:"LogisticRegression"})," when the target is a discrete decision (e.g., Pass/Fail, Fraud/Legit), utilizing its probabilistic sigmoid curve."]})]})]})]}),d==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:w.map((r,p)=>e.jsx("button",{onClick:()=>G(p),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${N===p?"bg-cyan-600 text-white shadow-md shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:r.name},p))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:w[N].name}),e.jsx("button",{onClick:()=>k(w[N].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors",children:O?e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:w[N].code})]})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(H,{className:"w-5 h-5 text-cyan-400"}),"Classroom Revision Notes: Linear Models"]}),e.jsxs("button",{onClick:()=>k(ge),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400",children:[O?e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:ge})]}),d==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(W,{className:"w-5 h-5 text-cyan-400"}),"Topic 8 Quiz: Linear & Logistic Models"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Check your comprehension of OLS, sigmoid transformations, and Ridge/Lasso regularization."})]}),c&&e.jsxs("div",{className:"px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-cyan-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[a()," / ",le.length]})]})]}),e.jsx("div",{className:"space-y-6",children:le.map((r,p)=>{L[r.id];const s=L[r.id]===r.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono mt-0.5",children:["Q",p+1]}),e.jsx("span",{children:r.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:r.options.map((l,_)=>{const F=L[r.id]===_;let B="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return c?_===r.correctAnswer?B="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":F&&!s&&(B="bg-rose-500/20 border-rose-500/50 text-rose-200"):F&&(B="bg-cyan-500/20 border-cyan-500/50 text-cyan-200"),e.jsxs("button",{onClick:()=>E(r.id,_),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${B}`,children:[e.jsx("span",{children:l}),c&&_===r.correctAnswer&&e.jsx(M,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},_)})}),c&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-cyan-300 block mb-1",children:"Explanation:"}),r.explanation]})]},r.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:c?e.jsxs("button",{onClick:()=>{n({}),g(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(J,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>g(!0),disabled:Object.keys(L).length===0,className:"px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-cyan-600/20",children:"Submit Answers"})})]})})]})]})}const it=Object.freeze(Object.defineProperty({__proto__:null,default:Ve},Symbol.toStringTag,{value:"Module"})),Ye=`"""\r
Topic 9: KNeighborsClassifier\r
Script 1: KNN Classification Basics and Neighbor Inspection\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.neighbors import KNeighborsClassifier\r
\r
# Feature matrix: [Attendance Rate %, Test Score]\r
X_train = np.array([\r
    [50, 45],\r
    [55, 50],\r
    [65, 55],\r
    [70, 75],\r
    [85, 80],\r
    [90, 85],\r
    [95, 90]\r
])\r
# Labels: 0 (Academic Alert) / 1 (Good Standing)\r
y_train = np.array([0, 0, 0, 1, 1, 1, 1])\r
\r
# Initialize KNN Classifier with K=3 neighbors\r
knn = KNeighborsClassifier(n_neighbors=3, metric='minkowski', p=2)\r
knn.fit(X_train, y_train)\r
\r
# Query a new student: [Attendance: 68%, Score: 60]\r
X_new = np.array([[68, 60]])\r
\r
# Predict class and probability\r
pred_class = knn.predict(X_new)\r
pred_prob = knn.predict_proba(X_new)\r
\r
# Find exact 3 nearest neighbors and distances\r
distances, indices = knn.kneighbors(X_new)\r
\r
print("--- KNN Classification (K=3) ---")\r
print(f"Query Sample: {X_new[0]}")\r
print(f"Predicted Class: {pred_class[0]} ({'Good Standing' if pred_class[0]==1 else 'Academic Alert'})")\r
print(f"Class Probabilities: P(0)={pred_prob[0][0]:.2f}, P(1)={pred_prob[0][1]:.2f}")\r
\r
print("\\n--- 3 Nearest Neighbors Identified ---")\r
for rank, (dist, idx) in enumerate(zip(distances[0], indices[0]), 1):\r
    neighbor_pt = X_train[idx]\r
    neighbor_label = y_train[idx]\r
    print(f"Rank {rank}: Sample #{idx} at {neighbor_pt}, Class={neighbor_label}, Distance={dist:.3f}")\r
`,Ze=`"""\r
Topic 9: KNeighborsClassifier\r
Script 2: Finding Optimal K (Elbow Method on Error Rate)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.datasets import make_classification\r
from sklearn.model_selection import train_test_split\r
from sklearn.neighbors import KNeighborsClassifier\r
from sklearn.metrics import accuracy_score\r
\r
# Generate synthetic 2-class dataset\r
X, y = make_classification(\r
    n_samples=200, n_features=2, n_informative=2, n_redundant=0,\r
    n_clusters_per_class=1, random_state=42\r
)\r
\r
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)\r
\r
error_rates = []\r
k_values = range(1, 20, 2) # Odd numbers to prevent ties\r
\r
print("--- Testing Different K Values ---")\r
for k in k_values:\r
    model = KNeighborsClassifier(n_neighbors=k, weights='uniform')\r
    model.fit(X_train, y_train)\r
    y_pred = model.predict(X_test)\r
    err = 1.0 - accuracy_score(y_test, y_pred)\r
    error_rates.append(err)\r
    print(f"K = {k:2d} | Test Error Rate = {err:.4f} | Accuracy = {(1-err)*100:.1f}%")\r
\r
best_k = list(k_values)[np.argmin(error_rates)]\r
print(f"\\nOptimal K identified: K = {best_k} (Lowest Error: {min(error_rates):.4f})")\r
`,Je=`"""\r
Topic 9: KNeighborsClassifier\r
Script 3: Impact of Feature Scaling on KNN Distance\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.neighbors import KNeighborsClassifier\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.pipeline import make_pipeline\r
\r
# Features: [Age (years 20-60), Annual Income (INR 25,000 - 150,000)]\r
X = np.array([\r
    [22, 28000],\r
    [25, 32000],\r
    [45, 110000],\r
    [50, 130000]\r
])\r
y = np.array([0, 0, 1, 1])\r
\r
# Query point: Age 48, Income 30,000 (Low income senior)\r
query = np.array([[48, 30000]])\r
\r
# 1. Unscaled KNN\r
knn_raw = KNeighborsClassifier(n_neighbors=1)\r
knn_raw.fit(X, y)\r
pred_raw = knn_raw.predict(query)[0]\r
_, idx_raw = knn_raw.kneighbors(query)\r
\r
print("--- 1. KNN Without Scaling ---")\r
print(f"Nearest neighbor chosen: Sample #{idx_raw[0][0]} ({X[idx_raw[0][0]]})")\r
print(f"Predicted Class: {pred_raw}")\r
print("Problem: Income dominates the Euclidean distance entirely (differences of ₹10,000s dwarfs age difference of 25 years)!")\r
\r
# 2. Scaled KNN Pipeline\r
knn_scaled_pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=1))\r
knn_scaled_pipe.fit(X, y)\r
pred_scaled = knn_scaled_pipe.predict(query)[0]\r
\r
print("\\n--- 2. KNN With StandardScaler Pipeline ---")\r
print(f"Predicted Class with Scaling: {pred_scaled}")\r
print("Result: Both Age and Income contribute equally to distance!")\r
`,je=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 9 - KNEIGHBORSCLASSIFIER\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHAT IS K-NEAREST NEIGHBORS (KNN)?\r
--------------------------------------------------------------------------------\r
KNN is an instance-based, non-parametric, "lazy learning" algorithm:\r
- "Lazy" because it performs NO heavy computation during \`.fit(X, y)\` — it simply memorizes the training data points in memory (or creates a BallTree / KDTree).\r
- During \`.predict(X_new)\`, it computes the distance between $X_{new}$ and every stored training sample, identifies the $K$ closest points, and performs majority voting.\r
\r
2. DISTANCE METRICS (THE GEOMETRIC HEART OF KNN)\r
--------------------------------------------------------------------------------\r
A. Euclidean Distance ($p=2$, default):\r
   $d(p, q) = \\sqrt{\\sum (p_i - q_i)^2}$\r
   - Straight-line geometric distance.\r
\r
B. Manhattan Distance ($p=1$):\r
   $d(p, q) = \\sum |p_i - q_i|$\r
   - Grid / city-block distance.\r
\r
C. Minkowski Distance (Generalization):\r
   $d(p, q) = (\\sum |p_i - q_i|^p)^{1/p}$\r
   - Parameter \`p=1\` -> Manhattan, \`p=2\` -> Euclidean.\r
\r
3. KEY HYPERPARAMETERS\r
--------------------------------------------------------------------------------\r
- \`n_neighbors\` ($K$):\r
  * Small $K$ (e.g., $K=1$): Highly complex, irregular decision boundary; sensitive to noise and prone to overfitting.\r
  * Large $K$ (e.g., $K=50$): Very smooth boundary; risk of underfitting.\r
  * Rule of thumb: Choose an ODD number for binary classification to prevent voting ties.\r
- \`weights\`:\r
  * \`'uniform'\`: All $K$ neighbors cast equal votes.\r
  * \`'distance'\`: Closer neighbors get higher weight ($w_i = 1 / d_i$).\r
- \`metric\`: \`'minkowski'\`, \`'euclidean'\`, \`'manhattan'\`, or \`'cosine'\`.\r
- \`algorithm\`: \`'auto'\`, \`'ball_tree'\`, \`'kd_tree'\`, \`'brute'\`.\r
\r
4. WHY FEATURE SCALING (StandardScaler) IS ABSOLUTELY ESSENTIAL\r
--------------------------------------------------------------------------------\r
Because KNN relies on Euclidean distance $\\sqrt{\\Delta x_1^2 + \\Delta x_2^2}$:\r
If Feature 1 is Age (range 20 to 60) and Feature 2 is Salary (range 20,000 to 200,000):\r
A difference of ₹5,000 in salary creates $5000^2 = 25,000,000$ in squared distance, completely drowning out any Age difference ($40^2 = 1,600$).\r
ALWAYS standardize features before running KNN!\r
\r
5. BARRACKPORE LAB SUMMARY (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
"KNN has zero training time, but high query prediction time and large RAM consumption for millions of rows. It is intuitive, powerful, and requires careful feature scaling."\r
================================================================================\r
`,oe=[{id:1,question:"Why is K-Nearest Neighbors often classified as a 'Lazy Learner'?",options:["Because it takes days to complete the .fit() step","Because it does not derive an explicit mathematical model during .fit(), postponing computation until .predict() is called","Because it only runs on single-threaded CPUs","Because it randomly skips rows in the dataset"],correctAnswer:1,explanation:"KNN is a lazy learning algorithm because it merely stores training instances during the fit phase; all distance calculations and majority voting occur at prediction time."},{id:2,question:"What is the primary risk of selecting an extremely small value of K (e.g., K = 1) in `KNeighborsClassifier`?",options:["Severe underfitting and overly smooth boundaries","High sensitivity to noise and individual outliers leading to severe overfitting","Division by zero errors in the distance calculation","Memory leak during model initialization"],correctAnswer:1,explanation:"At K=1, the classifier is influenced by every single noisy or mislabeled sample, resulting in jagged, hyper-complex decision boundaries and high variance (overfitting)."},{id:3,question:"Why is feature scaling (e.g. `StandardScaler`) critical before fitting a KNN model?",options:["Because unscaled features with large absolute numerical values will overwhelmingly dominate the Euclidean distance calculation","Because KNN only accepts float numbers between 0 and 1","Because Scikit-learn throws a ValueError if features are unscaled","Because scaling speeds up GPU matrix multiplication"],correctAnswer:0,explanation:"KNN measures geometric distance. Features with large numerical spans (e.g. Salary in thousands) produce massive squared differences that completely overshadow features with small spans (e.g. Age or GPA)."},{id:4,question:"In `KNeighborsClassifier`, which parameter controls whether closer neighbors have higher voting influence than distant ones?",options:["metric='euclidean'","weights='distance'","algorithm='ball_tree'","leaf_size=30"],correctAnswer:1,explanation:"Setting `weights='distance'` weights votes by the inverse of their distance to the query point, giving closer neighbors significantly more voting authority than farther ones."}],Ne=[{id:1,name:"Debangshu",x:20,y:30,label:0},{id:2,name:"Susmita",x:35,y:45,label:0},{id:3,name:"Swadeep",x:25,y:55,label:0},{id:4,name:"Tuhina",x:45,y:35,label:0},{id:5,name:"Sachin",x:70,y:75,label:1},{id:6,name:"Mahima",x:80,y:85,label:1},{id:7,name:"Abhronila",x:65,y:90,label:1},{id:8,name:"Rohan",x:85,y:65,label:1},{id:9,name:"Priya",x:50,y:60,label:0},{id:10,name:"Sneha",x:60,y:50,label:1}];function et(){const[d,j]=i.useState("interactive"),[N,G]=i.useState(0),[O,I]=i.useState(!1),[o,$]=i.useState(3),[x,K]=i.useState("uniform"),[h,Q]=i.useState(55),[y,U]=i.useState(58),[b,z]=i.useState({}),[u,P]=i.useState(!1),f=[{name:"01_knn_classification_basics.py",code:Ye},{name:"02_finding_optimal_k_and_distance_metrics.py",code:Ze},{name:"03_scaling_impact_on_knn.py",code:Je}],X=t=>{navigator.clipboard.writeText(t),I(!0),setTimeout(()=>I(!1),2e3)},S=(t,m)=>{u||z(v=>({...v,[t]:m}))},D=()=>{let t=0;return oe.forEach(m=>{b[m.id]===m.correctAnswer&&t++}),t},L=Ne.map(t=>{const m=Math.sqrt(Math.pow(t.x-h,2)+Math.pow(t.y-y,2));return{...t,dist:m}});L.sort((t,m)=>t.dist-m.dist);const n=L.slice(0,o);let c=0,g=0;n.forEach(t=>{const m=x==="distance"?1/(t.dist||.001):1;t.label===0?c+=m:g+=m});const w=c+g,k=w>0?c/w*100:50,E=w>0?g/w*100:50,a=g>=c?1:0;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-amber-500/20 rounded-xl text-amber-400 border border-amber-500/30",children:e.jsx(Re,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20",children:"Topic 9 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.neighbors.KNeighborsClassifier"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"K-Nearest Neighbors (KNN) Classification"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Explore instance-based lazy learning in 2D space. Interactively adjust ",e.jsx("code",{className:"text-amber-300 font-mono",children:"n_neighbors (K)"}),", query point coordinates, distance weighting, and visualize voting dynamics in real time."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>j("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="interactive"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Y,{className:"w-4 h-4"}),"KNN Live Studio"]}),e.jsxs("button",{onClick:()=>j("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="code"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Z,{className:"w-4 h-4"}),"Python Code Lab (",f.length,")"]}),e.jsxs("button",{onClick:()=>j("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="notes"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>j("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${d==="quiz"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Knowledge Check"]})]}),d==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(te,{className:"w-4 h-4 text-amber-400"}),"KNN Hyperparameters & Query"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-2",children:[e.jsx("span",{children:"n_neighbors (K):"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold text-sm",children:["K = ",o]})]}),e.jsx("div",{className:"flex gap-2",children:[1,3,5,7,9].map(t=>e.jsx("button",{onClick:()=>$(t),className:`flex-1 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${o===t?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"bg-slate-800 text-slate-400 hover:text-slate-200"}`,children:t},t))})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-xs text-slate-300 mb-2",children:"weights:"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("button",{onClick:()=>K("uniform"),className:`py-2 px-3 rounded-lg text-xs font-medium border text-left ${x==="uniform"?"bg-amber-500/15 border-amber-500/60 text-amber-200":"bg-slate-950 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"font-semibold",children:"'uniform'"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Equal vote per neighbor"})]}),e.jsxs("button",{onClick:()=>K("distance"),className:`py-2 px-3 rounded-lg text-xs font-medium border text-left ${x==="distance"?"bg-amber-500/15 border-amber-500/60 text-amber-200":"bg-slate-950 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"font-semibold",children:"'distance'"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Weight = 1 / distance"})]})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-3 mb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-semibold text-slate-200",children:[e.jsx(Le,{className:"w-3.5 h-3.5 text-amber-400"}),"Query Sample Position (X_new)"]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Feature X (Attendance %):"}),e.jsx("span",{className:"font-mono text-amber-300 font-bold",children:h})]}),e.jsx("input",{type:"range",min:"10",max:"90",value:h,onChange:t=>Q(Number(t.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Feature Y (Exam Marks):"}),e.jsx("span",{className:"font-mono text-amber-300 font-bold",children:y})]}),e.jsx("input",{type:"range",min:"20",max:"90",value:y,onChange:t=>U(Number(t.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Predicted Class:"}),e.jsx("span",{className:`text-xs px-2.5 py-1 rounded-full font-bold font-mono ${a===1?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-sky-500/20 text-sky-300 border border-sky-500/30"}`,children:a===1?"Class 1 (Good Standing)":"Class 0 (Academic Alert)"})]}),e.jsxs("div",{className:"space-y-1.5 font-mono text-xs",children:[e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsx("span",{children:"P(Class 0 / Blue):"}),e.jsxs("span",{className:"text-sky-400 font-bold",children:[k.toFixed(1),"%"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsx("span",{children:"P(Class 1 / Emerald):"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[E.toFixed(1),"%"]})]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4",children:[e.jsxs("h4",{className:"text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2",children:["Top ",o," Nearest Neighbors"]}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:n.map((t,m)=>e.jsxs("div",{className:"p-2 bg-slate-950 rounded border border-slate-800/80 flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-slate-500 text-[10px]",children:["#",m+1]}),e.jsx("span",{className:"text-slate-200 font-sans font-medium",children:t.name}),e.jsxs("span",{className:`text-[10px] px-1.5 py-0.2 rounded ${t.label===1?"bg-emerald-500/20 text-emerald-300":"bg-sky-500/20 text-sky-300"}`,children:["C",t.label]})]}),e.jsxs("span",{className:"text-amber-300 font-semibold",children:["d = ",t.dist.toFixed(2)]})]},t.id))})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(de,{className:"w-4 h-4 text-amber-400"}),"2D Geometric Distance Canvas"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"● Class 0 (Sky) | ● Class 1 (Emerald) | ★ Query (Amber)"})]}),e.jsx("div",{className:"bg-slate-950 rounded-lg p-4 border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 100 100",className:"w-full h-[320px]",children:[e.jsx("line",{x1:"10",y1:"10",x2:"10",y2:"90",stroke:"#1e293b",strokeWidth:"0.5"}),e.jsx("line",{x1:"10",y1:"90",x2:"90",y2:"90",stroke:"#1e293b",strokeWidth:"0.5"}),n.map(t=>e.jsx("line",{x1:h,y1:100-y,x2:t.x,y2:100-t.y,stroke:"#f59e0b",strokeWidth:"0.8",strokeDasharray:"1.5 1.5"},t.id)),Ne.map(t=>{const m=n.some(v=>v.id===t.id);return e.jsxs("g",{children:[e.jsx("circle",{cx:t.x,cy:100-t.y,r:m?2.5:1.8,fill:t.label===1?"#10b981":"#0284c7",stroke:m?"#f59e0b":"none",strokeWidth:m?.8:0}),e.jsx("text",{x:t.x+2,y:100-t.y+1,fill:"#94a3b8",fontSize:"2.5",fontFamily:"monospace",children:t.name})]},t.id)}),e.jsxs("g",{children:[e.jsx("circle",{cx:h,cy:100-y,r:"3",fill:"#f59e0b",stroke:"#fff",strokeWidth:"0.8"}),e.jsxs("text",{x:h+3,y:100-y+1,fill:"#fde68a",fontSize:"3.2",fontWeight:"bold",fontFamily:"monospace",children:["Query (",h,", ",y,")"]})]})]})}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-2 text-center",children:["Dashed gold lines highlight the ",o," nearest neighbors participating in the classification vote."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Pedagogical Insight:"}),"Notice how moving the query point closer to the cluster of Susmita & Debangshu immediately flips the majority vote to Class 0, while moving near Sachin & Mahima flips the prediction to Class 1. No parametric equation is learned; decisions are made on-the-fly geometrically!"]})]})]})}),d==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:f.map((t,m)=>e.jsx("button",{onClick:()=>G(m),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${N===m?"bg-amber-600 text-white shadow-md shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},m))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:f[N].name}),e.jsx("button",{onClick:()=>X(f[N].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors",children:O?e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:f[N].code})]})]}),d==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(H,{className:"w-5 h-5 text-amber-400"}),"Classroom Revision Notes: KNeighborsClassifier"]}),e.jsxs("button",{onClick:()=>X(je),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400",children:[O?e.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:je})]}),d==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(W,{className:"w-5 h-5 text-amber-400"}),"Topic 9 Quiz: KNN Algorithm"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your understanding of lazy learners, distance weighting, and scaling requirements."})]}),u&&e.jsxs("div",{className:"px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-amber-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[D()," / ",oe.length]})]})]}),e.jsx("div",{className:"space-y-6",children:oe.map((t,m)=>{b[t.id];const v=b[t.id]===t.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono mt-0.5",children:["Q",m+1]}),e.jsx("span",{children:t.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:t.options.map((T,A)=>{const R=b[t.id]===A;let C="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return u?A===t.correctAnswer?C="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":R&&!v&&(C="bg-rose-500/20 border-rose-500/50 text-rose-200"):R&&(C="bg-amber-500/20 border-amber-500/50 text-amber-200"),e.jsxs("button",{onClick:()=>S(t.id,A),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${C}`,children:[e.jsx("span",{children:T}),u&&A===t.correctAnswer&&e.jsx(M,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},A)})}),u&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-amber-300 block mb-1",children:"Explanation:"}),t.explanation]})]},t.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:u?e.jsxs("button",{onClick:()=>{z({}),P(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(J,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>P(!0),disabled:Object.keys(b).length===0,className:"px-6 py-2.5 bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-amber-600/20",children:"Submit Answers"})})]})})]})]})}const lt=Object.freeze(Object.defineProperty({__proto__:null,default:et},Symbol.toStringTag,{value:"Module"}));export{rt as T,at as a,nt as b,it as c,lt as d};
