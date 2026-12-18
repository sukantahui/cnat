import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{aj as ae,g as K,i as z,l as P,u as I,y as H,h as ie,p as S,C as L,K as X,bn as oe,cw as le,A as de,ac as ce,z as U,e as me,cx as pe,cy as xe}from"./vendor-icons-DglONwLN.js";const ue=`"""\r
Topic 15: Cross-Validation\r
Script 1: 5-Fold cross_val_score() Basics\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.datasets import load_iris\r
from sklearn.linear_model import LogisticRegression\r
from sklearn.model_selection import cross_val_score\r
\r
# Load iris dataset\r
X, y = load_iris(return_X_y=True)\r
\r
# Initialize estimator\r
model = LogisticRegression(max_iter=200, random_state=42)\r
\r
# Perform 5-fold cross validation\r
# Returns an array of scores of the estimator for each run of the cross-validation\r
cv_scores = cross_val_score(model, X, y, cv=5, scoring='accuracy')\r
\r
print("--- 5-Fold Cross-Validation Scores ---")\r
for fold_idx, score in enumerate(cv_scores, 1):\r
    print(f"Fold #{fold_idx}: Accuracy = {score:.4f} ({score*100:.2f}%)")\r
\r
mean_acc = np.mean(cv_scores)\r
std_acc = np.std(cv_scores)\r
\r
print("\\n--- Summary Performance ---")\r
print(f"Mean Accuracy:       {mean_acc:.4f} ({mean_acc*100:.2f}%)")\r
print(f"Standard Deviation:  ±{std_acc:.4f} (±{std_acc*100:.2f}%)")\r
print(f"95% Confidence Band: [{mean_acc - 2*std_acc:.4f}, {mean_acc + 2*std_acc:.4f}]")\r
`,he=`"""\r
Topic 15: Cross-Validation\r
Script 2: StratifiedKFold & cross_validate() with Multiple Metrics\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.datasets import make_classification\r
from sklearn.tree import DecisionTreeClassifier\r
from sklearn.model_selection import StratifiedKFold, cross_validate\r
\r
# Imbalanced classification dataset\r
X, y = make_classification(n_samples=200, n_classes=2, weights=[0.85, 0.15], random_state=42)\r
\r
# Define custom cross-validation splitter with explicit shuffling\r
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\r
\r
clf = DecisionTreeClassifier(max_depth=3, random_state=42)\r
\r
# cross_validate allows evaluating multiple metrics simultaneously and inspecting fit/score times\r
scoring_metrics = ['accuracy', 'precision', 'recall', 'f1']\r
cv_results = cross_validate(\r
    clf, X, y,\r
    cv=skf,\r
    scoring=scoring_metrics,\r
    return_train_score=True\r
)\r
\r
df_results = pd.DataFrame({\r
    'Fit Time (s)': cv_results['fit_time'],\r
    'Train Acc': cv_results['train_accuracy'],\r
    'Test Acc': cv_results['test_accuracy'],\r
    'Test Precision': cv_results['test_precision'],\r
    'Test Recall': cv_results['test_recall'],\r
    'Test F1': cv_results['test_f1']\r
})\r
\r
print("--- 5-Fold Stratified cross_validate() Results ---")\r
print(df_results.round(4))\r
print("\\nMean Test F1-Score:", np.round(df_results['Test F1'].mean(), 4))\r
`,be=`"""\r
Topic 15: Cross-Validation\r
Script 3: Generating Out-of-Fold Predictions via cross_val_predict()\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.datasets import load_iris\r
from sklearn.neighbors import KNeighborsClassifier\r
from sklearn.model_selection import cross_val_predict\r
from sklearn.metrics import confusion_matrix, classification_report\r
\r
X, y = load_iris(return_X_y=True)\r
\r
knn = KNeighborsClassifier(n_neighbors=5)\r
\r
# cross_val_predict generates out-of-fold predictions for every sample in the dataset\r
# Each point is predicted by a model trained on the other (K-1) folds!\r
y_oof_pred = cross_val_predict(knn, X, y, cv=5)\r
\r
print("--- Out-of-Fold Confusion Matrix ---")\r
cm = confusion_matrix(y, y_oof_pred)\r
print(cm)\r
\r
print("\\n--- Out-of-Fold Classification Report ---")\r
print(classification_report(y, y_oof_pred, target_names=['Setosa', 'Versicolor', 'Virginica']))\r
`,J=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 15 - CROSS-VALIDATION (CROSS_VAL_SCORE)\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHY CROSS-VALIDATION IS SUPERIOR TO A SINGLE TRAIN/TEST SPLIT\r
--------------------------------------------------------------------------------\r
A single \`train_test_split()\` suffers from "split variance":\r
Depending on random seed luck, your test set might happen to include all easy or all hard samples.\r
Cross-Validation solves this by ensuring EVERY single sample is used for testing exactly once.\r
\r
K-FOLD WORKFLOW:\r
1. Divide dataset into $K$ equal-sized chunks ("folds").\r
2. Train model on $K-1$ folds; test on the held-out $1$ fold.\r
3. Repeat $K$ times (each fold serves as test set once).\r
4. Compute mean and standard deviation: $\\mu \\pm \\sigma$.\r
\r
2. \`cross_val_score()\` VS \`cross_validate()\` VS \`cross_val_predict()\`\r
--------------------------------------------------------------------------------\r
A. \`cross_val_score(estimator, X, y, cv=5, scoring='accuracy')\`:\r
   - Returns a 1D NumPy array of scores across the $K$ folds.\r
   - Quickest, standard evaluation tool.\r
\r
B. \`cross_validate(estimator, X, y, cv=5, scoring=['accuracy', 'f1'], return_train_score=True)\`:\r
   - Returns a Python dictionary containing fit times, score times, and multiple evaluation metrics for both train and test splits.\r
\r
C. \`cross_val_predict(estimator, X, y, cv=5)\`:\r
   - Returns predicted target values $\\hat{y}$ for every sample, generated cleanly out-of-fold.\r
   - Ideal for computing global confusion matrices and out-of-fold error analysis.\r
\r
3. SPECIALIZED SPLITTERS IN \`sklearn.model_selection\`\r
--------------------------------------------------------------------------------\r
- \`KFold(n_splits=5, shuffle=True, random_state=42)\`: Standard K-Fold for regression.\r
- \`StratifiedKFold(...)\`: Guarantees equal class balance in every fold (automatically used by \`cross_val_score\` for classifiers).\r
- \`TimeSeriesSplit(n_splits=5)\`: Rolling forward-chaining splits for time series data.\r
\r
4. BARRACKPORE LAB RULES (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
- Never report accuracy as a single naked number (e.g. "88%"); always report mean and standard deviation: "88.4% ± 2.1% across 5 folds".\r
- When using Pipelines, cross-validation automatically re-fits the scaler on the $K-1$ training folds during every fold iteration, completely eliminating data leakage!\r
================================================================================\r
`,V=[{id:1,question:"What does `cross_val_score(estimator, X, y, cv=5)` return?",options:["The best fitted estimator instance after 5 iterations","A 1-dimensional NumPy array containing the 5 evaluation scores (one per test fold)","A single float scalar representing the average accuracy","A dictionary containing execution logs"],correctAnswer:1,explanation:"`cross_val_score()` returns an array of float scores representing the performance metric calculated on each of the K validation folds."},{id:2,question:"How does `cross_validate()` differ from `cross_val_score()`?",options:["cross_validate() supports evaluating multiple scoring metrics simultaneously and returns fit/score timing metrics","cross_validate() only works for unsupervised clustering","cross_validate() trains deep neural networks on GPUs","cross_val_score() does not support StratifiedKFold"],correctAnswer:0,explanation:"`cross_validate` provides a richer dictionary output containing `fit_time`, `score_time`, `test_score` for multiple metrics, and optionally `train_score`."},{id:3,question:"Why does Scikit-learn's `cross_val_score` automatically use `StratifiedKFold` when passed a classification estimator?",options:["To speed up matrix multiplication","To ensure that each of the K folds contains approximately the same percentage of samples of each target class as the complete dataset","To normalize features before training","To reduce tree depth"],correctAnswer:1,explanation:"For classifiers, maintaining representative class proportions across each test fold is essential to prevent class starvation in imbalanced datasets."},{id:4,question:"What is the key advantage of using `cross_val_predict()`?",options:["It makes test predictions twice as fast","It generates clean, out-of-fold predictions for every sample in the dataset, which can be passed to confusion_matrix() or used in stacking ensembles","It trains on 100% of the data without holding any folds out","It exports models to ONNX format"],correctAnswer:1,explanation:"`cross_val_predict` returns out-of-fold predictions where each sample is evaluated by an estimator that was not trained on that sample, making it ideal for constructing global confusion matrices and stacking features."}],Z={3:[.86,.92,.88],5:[.88,.94,.9,.86,.92],10:[.85,.9,.95,.88,.92,.87,.93,.89,.91,.9]};function ge(){const[a,h]=l.useState("interactive"),[b,F]=l.useState(0),[w,k]=l.useState(!1),[c,T]=l.useState(5),[f,A]=l.useState(0),[g,R]=l.useState({}),[x,E]=l.useState(!1),u=[{name:"01_cross_val_score_basics.py",code:ue},{name:"02_stratified_kfold_and_cross_validate.py",code:he},{name:"03_cross_val_predict_and_scoring_metrics.py",code:be}],C=r=>{navigator.clipboard.writeText(r),k(!0),setTimeout(()=>k(!1),2e3)},m=(r,s)=>{x||R(d=>({...d,[r]:s}))},i=()=>{let r=0;return V.forEach(s=>{g[s.id]===s.correctAnswer&&r++}),r},o=Z[c]||Z[5],v=o.reduce((r,s)=>r+s,0)/o.length,_=Math.sqrt(o.map(r=>Math.pow(r-v,2)).reduce((r,s)=>r+s,0)/o.length);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400 border border-indigo-500/30",children:e.jsx(ae,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20",children:"Topic 15 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.model_selection.cross_val_score"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"K-Fold Cross-Validation & Generalization Bounds"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Eliminate single-split evaluation bias. Learn how K-Fold and Stratified K-Fold partitioning guarantee that every sample serves as a test point, generating reliable confidence intervals (",e.jsx("code",{className:"text-indigo-300 font-mono",children:"μ ± 2σ"}),")."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>h("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="interactive"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(K,{className:"w-4 h-4"}),"K-Fold Visual Studio"]}),e.jsxs("button",{onClick:()=>h("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="code"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Python Code Lab (",u.length,")"]}),e.jsxs("button",{onClick:()=>h("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="notes"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(P,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>h("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="quiz"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(I,{className:"w-4 h-4"}),"Knowledge Check"]})]}),a==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsx("div",{className:"lg:col-span-5 space-y-4",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(H,{className:"w-4 h-4 text-indigo-400"}),"Cross-Validation Configuration"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-2",children:[e.jsx("span",{children:"Number of Folds (cv = K):"}),e.jsxs("span",{className:"font-mono text-indigo-300 font-bold text-sm",children:["K = ",c]})]}),e.jsx("div",{className:"flex gap-2",children:[3,5,10].map(r=>e.jsxs("button",{onClick:()=>{T(r),A(0)},className:`flex-1 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${c===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20":"bg-slate-800 text-slate-400 hover:text-slate-200"}`,children:[r,"-Fold CV"]},r))})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2.5 font-mono text-xs",children:[e.jsxs("div",{className:"flex justify-between text-slate-400 font-sans",children:[e.jsx("span",{children:"Mean Accuracy (μ):"}),e.jsxs("span",{className:"text-emerald-400 font-bold text-sm",children:[(v*100).toFixed(2),"%"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-400 font-sans",children:[e.jsx("span",{children:"Standard Deviation (σ):"}),e.jsxs("span",{className:"text-indigo-300 font-bold",children:["±",(_*100).toFixed(2),"%"]})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-900 flex justify-between text-slate-300 font-sans",children:[e.jsx("span",{children:"95% Confidence Range:"}),e.jsxs("span",{className:"text-slate-200 font-mono",children:["[",((v-2*_)*100).toFixed(1),"%, ",((v+2*_)*100).toFixed(1),"%]"]})]})]}),e.jsxs("div",{className:"mt-4 space-y-1.5 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-400 font-semibold font-sans mb-1",children:"Fold Score Breakdown:"}),o.map((r,s)=>e.jsxs("div",{onClick:()=>A(s),className:`p-2 rounded border cursor-pointer transition-all flex items-center justify-between ${f===s?"bg-indigo-500/20 border-indigo-500/50 text-indigo-200":"bg-slate-950 border-slate-800/80 text-slate-400 hover:bg-slate-900"}`,children:[e.jsxs("span",{className:"font-semibold",children:["Fold #",s+1]}),e.jsxs("span",{className:"text-emerald-300 font-bold",children:[(r*100).toFixed(1),"%"]})]},s))]})]})}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(ie,{className:"w-4 h-4 text-indigo-400"}),"K-Fold Iteration Architecture"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["● Train (",c-1,"/",c,") | ◆ Validation (1/",c,")"]})]}),e.jsx("div",{className:"space-y-3",children:Array.from({length:c}).map((r,s)=>e.jsxs("div",{onClick:()=>A(s),className:`p-3 rounded-lg border transition-all cursor-pointer ${f===s?"bg-slate-950 border-indigo-500/60 shadow-md shadow-indigo-950/50":"bg-slate-950/60 border-slate-800/80 hover:bg-slate-950"}`,children:[e.jsxs("div",{className:"flex justify-between text-xs mb-2",children:[e.jsxs("span",{className:"font-semibold text-slate-200 flex items-center gap-1.5 font-mono",children:["Iteration #",s+1]}),e.jsxs("span",{className:"text-emerald-400 font-mono font-bold",children:["Score: ",(o[s]*100).toFixed(1),"%"]})]}),e.jsx("div",{className:"flex gap-1.5",children:Array.from({length:c}).map((d,j)=>{const t=j===s;return e.jsx("div",{className:`flex-1 py-2 rounded text-center text-[10px] font-mono font-bold transition-all ${t?"bg-amber-500 text-slate-950 shadow-sm":"bg-emerald-600/20 text-emerald-300 border border-emerald-500/30"}`,children:t?"VAL":"TRAIN"},j)})})]},s))}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-4 text-center",children:["Every partition is used for testing exactly once across the ",c," iterations."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Why Standard Deviation Matters (Barrackpore Lab):"}),"If Model A scores 85% ± 1% and Model B scores 87% ± 12%, Model A is preferred in production because of its rock-solid stability and low variance across different customer cohorts!"]})]})]})}),a==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:u.map((r,s)=>e.jsx("button",{onClick:()=>F(s),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${b===s?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:r.name},s))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:u[b].name}),e.jsx("button",{onClick:()=>C(u[b].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400 transition-colors",children:w?e.jsxs(e.Fragment,{children:[e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:u[b].code})]})]}),a==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(P,{className:"w-5 h-5 text-indigo-400"}),"Classroom Revision Notes: Cross-Validation"]}),e.jsxs("button",{onClick:()=>C(J),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400",children:[w?e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:J})]}),a==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(I,{className:"w-5 h-5 text-indigo-400"}),"Topic 15 Quiz: Cross-Validation"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your understanding of K-Fold splits, stratification, and variance estimation."})]}),x&&e.jsxs("div",{className:"px-4 py-2 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-indigo-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[i()," / ",V.length]})]})]}),e.jsx("div",{className:"space-y-6",children:V.map((r,s)=>{g[r.id];const d=g[r.id]===r.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono mt-0.5",children:["Q",s+1]}),e.jsx("span",{children:r.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:r.options.map((j,t)=>{const p=g[r.id]===t;let N="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return x?t===r.correctAnswer?N="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":p&&!d&&(N="bg-rose-500/20 border-rose-500/50 text-rose-200"):p&&(N="bg-indigo-500/20 border-indigo-500/50 text-indigo-200"),e.jsxs("button",{onClick:()=>m(r.id,t),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${N}`,children:[e.jsx("span",{children:j}),x&&t===r.correctAnswer&&e.jsx(S,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},t)})}),x&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-indigo-300 block mb-1",children:"Explanation:"}),r.explanation]})]},r.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:x?e.jsxs("button",{onClick:()=>{R({}),E(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(X,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>E(!0),disabled:Object.keys(g).length===0,className:"px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-indigo-600/20",children:"Submit Answers"})})]})})]})]})}const $e=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),fe=`"""\r
Topic 16: Scikit-learn Pipeline\r
Script 1: Basic Pipeline Construction & Execution\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.pipeline import Pipeline, make_pipeline\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.linear_model import LogisticRegression\r
from sklearn.metrics import accuracy_score\r
\r
# Toy training data\r
X_train = np.array([[20, 30000], [25, 45000], [45, 120000], [52, 140000]])\r
y_train = np.array([0, 0, 1, 1])\r
\r
# 1. Explicit named Pipeline\r
pipe_explicit = Pipeline([\r
    ('scaler', StandardScaler()),\r
    ('classifier', LogisticRegression(random_state=42))\r
])\r
\r
# Fit entire pipeline with a single .fit() call\r
pipe_explicit.fit(X_train, y_train)\r
\r
# 2. Inspect named pipeline steps\r
print("--- Pipeline Named Steps ---")\r
print("Pipeline Steps:", pipe_explicit.named_steps.keys())\r
print("Learned Scaler Mean:", pipe_explicit.named_steps['scaler'].mean_)\r
print("Learned Model Coef:", pipe_explicit.named_steps['classifier'].coef_)\r
\r
# 3. Predict seamlessly (transforms X_test automatically before predicting!)\r
X_test = np.array([[22, 35000], [48, 130000]])\r
y_pred = pipe_explicit.predict(X_test)\r
y_prob = pipe_explicit.predict_proba(X_test)\r
\r
print("\\n--- Predictions on Unseen Test Samples ---")\r
for x, pred, prob in zip(X_test, y_pred, y_prob):\r
    print(f"Input {x} -> Predicted Class: {pred} (Prob = {prob[pred]*100:.1f}%)")\r
\r
# 4. Convenient shorthand: make_pipeline()\r
pipe_short = make_pipeline(StandardScaler(), LogisticRegression())\r
print("\\nmake_pipeline() created steps:", pipe_short.named_steps.keys())\r
`,ve=`"""\r
Topic 16: Scikit-learn Pipeline\r
Script 2: Full End-to-End Pipeline with ColumnTransformer\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.pipeline import Pipeline\r
from sklearn.compose import ColumnTransformer\r
from sklearn.impute import SimpleImputer\r
from sklearn.preprocessing import StandardScaler, OneHotEncoder\r
from sklearn.ensemble import RandomForestClassifier\r
\r
# Mixed raw student DataFrame with missing values\r
raw_df = pd.DataFrame({\r
    'study_hours': [10.0, None, 25.0, 30.0, 15.0, 20.0],\r
    'attendance_pct': [60.0, 75.0, None, 95.0, 70.0, 85.0],\r
    'city': ['Barrackpore', 'Kolkata', 'Barrackpore', 'Shyamnagar', 'Kolkata', 'Barrackpore'],\r
    'passed': [0, 1, 1, 1, 0, 1]\r
})\r
\r
X = raw_df[['study_hours', 'attendance_pct', 'city']]\r
y = raw_df['passed']\r
\r
# 1. Sub-pipeline for numeric features (Impute median -> StandardScale)\r
numeric_pipe = Pipeline([\r
    ('imputer', SimpleImputer(strategy='median')),\r
    ('scaler', StandardScaler())\r
])\r
\r
# 2. Sub-pipeline for categorical features (Impute most_frequent -> OneHotEncode)\r
categorical_pipe = Pipeline([\r
    ('imputer', SimpleImputer(strategy='most_frequent')),\r
    ('encoder', OneHotEncoder(handle_unknown='ignore'))\r
])\r
\r
# 3. Combine into ColumnTransformer\r
preprocessor = ColumnTransformer(\r
    transformers=[\r
        ('num', numeric_pipe, ['study_hours', 'attendance_pct']),\r
        ('cat', categorical_pipe, ['city'])\r
    ]\r
)\r
\r
# 4. Master Pipeline: Preprocessing + Model\r
full_pipeline = Pipeline([\r
    ('preprocessor', preprocessor),\r
    ('model', RandomForestClassifier(n_estimators=50, random_state=42))\r
])\r
\r
full_pipeline.fit(X, y)\r
print("--- Master Pipeline Fitted Successfully ---")\r
print("Steps in Master Pipeline:", [name for name, _ in full_pipeline.steps])\r
print("Training Score:", full_pipeline.score(X, y))\r
`,ye=`"""\r
Topic 16: Scikit-learn Pipeline\r
Script 3: Preventing Data Leakage in Cross-Validation & Hyperparameter Tuning\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
from sklearn.datasets import load_breast_cancer\r
from sklearn.pipeline import Pipeline\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.svm import SVC\r
from sklearn.model_selection import GridSearchCV, cross_val_score\r
\r
X, y = load_breast_cancer(return_X_y=True)\r
\r
# Encapsulate Scaler + SVM into Pipeline to prevent test leakage across CV folds\r
pipeline = Pipeline([\r
    ('scaler', StandardScaler()),\r
    ('svm', SVC())\r
])\r
\r
# Define parameter grid (use double underscore 'stepname__paramname' syntax)\r
param_grid = {\r
    'svm__C': [0.1, 1.0, 10.0],\r
    'svm__kernel': ['linear', 'rbf']\r
}\r
\r
grid = GridSearchCV(pipeline, param_grid, cv=5, scoring='accuracy')\r
grid.fit(X, y)\r
\r
print("--- GridSearchCV with Pipeline ---")\r
print("Best Parameters:", grid.best_params_)\r
print(f"Best 5-Fold Cross-Validated Accuracy: {grid.best_score_*100:.2f}%")\r
print(f"Best Estimator Pipeline: {grid.best_estimator_}")\r
`,ee=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 16 - SCIKIT-LEARN PIPELINES\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHAT IS A SCIKIT-LEARN PIPELINE?\r
--------------------------------------------------------------------------------\r
A \`Pipeline\` chains multiple sequential data transformation steps with a final machine learning estimator into a single composite object.\r
\r
CORE RULES OF A PIPELINE:\r
1. Every intermediate step (all except the last) MUST be a Transformer implementing \`.fit()\` and \`.transform()\`.\r
2. The final step can be an Estimator, Classifier, Regressor, Clusterer, or Transformer.\r
3. Calling \`pipe.fit(X, y)\` triggers \`.fit_transform()\` sequentially down the chain and \`.fit()\` on the final estimator.\r
4. Calling \`pipe.predict(X_new)\` automatically applies \`.transform()\` through all intermediate steps before calling \`.predict()\` on the final estimator.\r
\r
2. WHY USE PIPELINES? (THE 3 MAJOR BENEFITS)\r
--------------------------------------------------------------------------------\r
A. Elimination of Data Leakage:\r
   - When tuning models with \`cross_val_score()\` or \`GridSearchCV\`, preprocessing parameters (like mean and variance in \`StandardScaler\`) are re-fitted strictly on the training folds, never seeing the validation fold!\r
\r
B. Production Deployment & Clean Code:\r
   - Bundles all imputation, scaling, one-hot encoding, and model weights into one serialized pickle/joblib file.\r
   - Raw production JSON payloads can be passed straight to \`pipeline.predict()\`.\r
\r
C. Code Modularity & Readability:\r
   - Replaces dozens of fragmented preprocessing variables (\`X_train_imp_scaled_enc\`) with a single pipeline object.\r
\r
3. CONVENIENT SHORTHAND: \`make_pipeline()\`\r
--------------------------------------------------------------------------------\r
- Standard syntax:\r
  \`Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())])\`\r
- Shorthand syntax:\r
  \`make_pipeline(StandardScaler(), LogisticRegression())\`\r
  (Automatically assigns lowercase class names as step keys: \`'standardscaler'\`, \`'logisticregression'\`).\r
\r
4. ACCESSING INTERMEDIATE PARAMETERS & HYPERPARAMETER TUNING\r
--------------------------------------------------------------------------------\r
- Access step object: \`pipe.named_steps['scaler'].mean_\`\r
- Parameter naming convention for GridSearchCV / RandomizedSearchCV:\r
  Use double underscore \`<step_name>__<parameter_name>\`:\r
  \`param_grid = {'classifier__C': [0.1, 1, 10], 'scaler__with_mean': [True, False]}\`\r
\r
5. BARRACKPORE CLASSROOM MOTTO (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
"Never ship raw machine learning models to production without wrapping them in an end-to-end Scikit-learn Pipeline!"\r
================================================================================\r
`,W=[{id:1,question:"What requirement must all intermediate steps (all steps except the last) in a Scikit-learn `Pipeline` satisfy?",options:["They must be supervised classification algorithms","They must be Transformers implementing both `.fit()` and `.transform()` methods","They must have a .score() method","They must be compiled with Cython"],correctAnswer:1,explanation:"Every intermediate step in a Pipeline must be a transformer that can take input data, fit parameters, and transform it to pass along to the next step in the pipeline sequence."},{id:2,question:"What is the primary architectural reason to encapsulate preprocessing and model fitting inside a `Pipeline` during Cross-Validation?",options:["It reduces dataset memory footprint by 50%","It completely prevents data leakage by ensuring preprocessing statistics (e.g. mean, variance) are learned solely from the training folds and never from the validation fold","It forces the CPU to run multithreaded jobs","It automatically exports models to Docker containers"],correctAnswer:1,explanation:"If you scale or impute the whole dataset before cross-validation, test fold statistics leak into training. A Pipeline guarantees that `.fit_transform()` is rerun strictly on each training fold independently."},{id:3,question:"When tuning hyperparameters of a pipeline step named `'clf'` inside `GridSearchCV`, what syntax is used to specify parameters (e.g. parameter `C`)?",options:["'clf.C': [0.1, 1, 10]","'clf__C': [0.1, 1, 10]","'clf->C': [0.1, 1, 10]","'C_of_clf': [0.1, 1, 10]"],correctAnswer:1,explanation:"Scikit-learn uses the double underscore convention `<step_name>__<parameter_name>` (e.g. `'clf__C'` or `'scaler__with_mean'`) to route hyperparameter candidates directly to specific pipeline steps."},{id:4,question:"How does `make_pipeline()` differ from `Pipeline()` constructor?",options:["make_pipeline() requires you to explicitly name every step","make_pipeline() automatically generates step names based on the lowercased class names of the provided transformer/estimator instances","make_pipeline() only works for regression problems","make_pipeline() runs faster on GPUs"],correctAnswer:1,explanation:"`make_pipeline` is a convenient wrapper that constructs a Pipeline automatically naming each step with its lowercased class name (e.g. `StandardScaler` becomes `'standardscaler'`)."}],M=[{step:0,name:"1. Raw Input Payload",type:"Input Data",desc:"Uncleaned raw query with missing values and mixed types.",dataState:"{ study_hours: null, score: 75, city: 'Barrackpore' }",details:"Raw request payload arriving at production API endpoint."},{step:1,name:"2. SimpleImputer(strategy='median')",type:"Transformer",desc:"Replaces missing values (null) with learned training median (18.5).",dataState:"{ study_hours: 18.5, score: 75, city: 'Barrackpore' }",details:"Missing null replaced without throwing runtime exceptions."},{step:2,name:"3. StandardScaler()",type:"Transformer",desc:"Normalizes numeric values to Z-scores using learned μ and σ.",dataState:"{ study_hours_z: 0.42, score_z: 0.85, city: 'Barrackpore' }",details:"Numeric features standardized to zero mean and unit variance."},{step:3,name:"4. OneHotEncoder()",type:"Transformer",desc:"Expands nominal text into binary indicator columns.",dataState:"[ 0.42, 0.85, 1, 0, 0 ] (Dense 1x5 Feature Vector)",details:"Converted into purely numeric dense array ready for model tensors."},{step:4,name:"5. LogisticRegression()",type:"Estimator / Classifier",desc:"Evaluates dot product w·x + b and computes sigmoid probability.",dataState:"P(Pass) = 87.4% ==> Predicted Class: 1 (Pass Exam)",details:"Final inference output returned to client!"}];function _e(){const[a,h]=l.useState("interactive"),[b,F]=l.useState(0),[w,k]=l.useState(!1),[c,T]=l.useState(0),[f,A]=l.useState({}),[g,R]=l.useState(!1),x=[{name:"01_pipeline_basics.py",code:fe},{name:"02_pipeline_with_column_transformer.py",code:ve},{name:"03_pipeline_in_gridsearch_and_cv.py",code:ye}],E=i=>{navigator.clipboard.writeText(i),k(!0),setTimeout(()=>k(!1),2e3)},u=(i,o)=>{g||A(v=>({...v,[i]:o}))},C=()=>{let i=0;return W.forEach(o=>{f[o.id]===o.correctAnswer&&i++}),i},m=M[c];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-cyan-500/20 rounded-xl text-cyan-400 border border-cyan-500/30",children:e.jsx(oe,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20",children:"Topic 16 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.pipeline.Pipeline"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Scikit-learn Pipelines & End-to-End Orchestration"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Master the professional engineering workflow of Scikit-learn. Chain transformers and estimators into robust, leak-free pipelines ready for cross-validation, grid search, and production serving."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>h("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="interactive"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(K,{className:"w-4 h-4"}),"Pipeline Flow Studio"]}),e.jsxs("button",{onClick:()=>h("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="code"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Python Code Lab (",x.length,")"]}),e.jsxs("button",{onClick:()=>h("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="notes"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(P,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>h("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="quiz"?"border-cyan-400 text-cyan-400 bg-cyan-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(I,{className:"w-4 h-4"}),"Knowledge Check"]})]}),a==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:M.map((i,o)=>e.jsxs("button",{onClick:()=>T(o),className:`p-3 rounded-xl border text-left transition-all ${c===o?"bg-cyan-500/15 border-cyan-500/60 shadow-lg shadow-cyan-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"text-[10px] font-mono text-cyan-400 uppercase font-bold mb-1",children:i.type}),e.jsx("div",{className:"text-xs font-semibold text-slate-200 truncate",children:i.name})]},i.step))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("span",{className:"text-xs font-mono bg-cyan-500/20 text-cyan-300 px-2.5 py-1 rounded-full font-semibold",children:["Step ",m.step+1," of ",M.length]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:m.type})]}),e.jsx("h3",{className:"text-base font-bold text-white mb-2",children:m.name}),e.jsx("p",{className:"text-xs text-slate-400 mb-4 leading-relaxed",children:m.desc}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-400 font-sans font-semibold",children:"Data Representation State:"}),e.jsx("div",{className:"text-cyan-300 font-bold break-all bg-slate-900/80 p-2.5 rounded border border-slate-800/80",children:m.dataState})]}),e.jsxs("div",{className:"mt-4 flex gap-2",children:[e.jsx("button",{onClick:()=>T(i=>Math.max(0,i-1)),disabled:c===0,className:"flex-1 py-2 px-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-lg text-xs font-semibold transition-all",children:"Previous Step"}),e.jsx("button",{onClick:()=>T(i=>Math.min(M.length-1,i+1)),disabled:c===M.length-1,className:"flex-1 py-2 px-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-lg text-xs font-semibold transition-all shadow-md shadow-cyan-600/20",children:"Next Step"})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/80 border border-slate-800 rounded-xl font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-slate-400 font-sans font-semibold mb-2",children:"Equivalent Scikit-learn Code:"}),e.jsx("div",{className:"text-purple-300",children:"pipeline = Pipeline(["}),e.jsx("div",{className:"pl-4 text-slate-300",children:"('imputer', SimpleImputer(strategy='median')),"}),e.jsx("div",{className:"pl-4 text-slate-300",children:"('scaler', StandardScaler()),"}),e.jsx("div",{className:"pl-4 text-slate-300",children:"('encoder', OneHotEncoder()),"}),e.jsx("div",{className:"pl-4 text-emerald-400",children:"('clf', LogisticRegression())"}),e.jsx("div",{className:"text-purple-300",children:"])"}),e.jsx("div",{className:"text-cyan-300 pt-2",children:"pipeline.fit(X_train, y_train)"})]})]}),e.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(le,{className:"w-4 h-4 text-cyan-400"}),"Sequential Transformation Flow"]}),e.jsx("div",{className:"space-y-3",children:M.map((i,o)=>{const v=c===o,_=c>o;return e.jsxs("div",{onClick:()=>T(o),className:`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${v?"bg-cyan-500/20 border-cyan-500/60 shadow-md shadow-cyan-950/50 text-cyan-200":_?"bg-slate-950 border-emerald-500/30 text-slate-300":"bg-slate-950/40 border-slate-800/80 text-slate-500"}`,children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold ${v?"bg-cyan-500 text-slate-950":_?"bg-emerald-500/20 text-emerald-400":"bg-slate-800 text-slate-500"}`,children:_?"✓":o+1}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold",children:i.name}),e.jsx("div",{className:"text-[10px] text-slate-400",children:i.details})]})]}),o<M.length-1&&e.jsx(de,{className:"w-3.5 h-3.5 text-slate-600 shrink-0"})]},i.step)})})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Leakage Prevention Rule (Barrackpore Lab):"}),"When ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"cross_val_score(pipeline, X, y)"})," runs, it executes ",e.jsx("code",{className:"text-cyan-300 font-mono",children:".fit_transform()"})," only on the 4 training folds, guaranteeing that the validation fold remains completely untouched!"]})]})]})]}),a==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:x.map((i,o)=>e.jsx("button",{onClick:()=>F(o),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${b===o?"bg-cyan-600 text-white shadow-md shadow-cyan-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:i.name},o))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:x[b].name}),e.jsx("button",{onClick:()=>E(x[b].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors",children:w?e.jsxs(e.Fragment,{children:[e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:x[b].code})]})]}),a==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(P,{className:"w-5 h-5 text-cyan-400"}),"Classroom Revision Notes: Scikit-learn Pipeline"]}),e.jsxs("button",{onClick:()=>E(ee),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400",children:[w?e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:ee})]}),a==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(I,{className:"w-5 h-5 text-cyan-400"}),"Topic 16 Quiz: Scikit-learn Pipeline"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate your knowledge of Pipeline chaining, data leakage safeguards, and parameter routing."})]}),g&&e.jsxs("div",{className:"px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-cyan-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[C()," / ",W.length]})]})]}),e.jsx("div",{className:"space-y-6",children:W.map((i,o)=>{f[i.id];const v=f[i.id]===i.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono mt-0.5",children:["Q",o+1]}),e.jsx("span",{children:i.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:i.options.map((_,r)=>{const s=f[i.id]===r;let d="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return g?r===i.correctAnswer?d="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":s&&!v&&(d="bg-rose-500/20 border-rose-500/50 text-rose-200"):s&&(d="bg-cyan-500/20 border-cyan-500/50 text-cyan-200"),e.jsxs("button",{onClick:()=>u(i.id,r),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${d}`,children:[e.jsx("span",{children:_}),g&&r===i.correctAnswer&&e.jsx(S,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},r)})}),g&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-cyan-300 block mb-1",children:"Explanation:"}),i.explanation]})]},i.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:g?e.jsxs("button",{onClick:()=>{A({}),R(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(X,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>R(!0),disabled:Object.keys(f).length===0,className:"px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-cyan-600/20",children:"Submit Answers"})})]})})]})]})}const Be=Object.freeze(Object.defineProperty({__proto__:null,default:_e},Symbol.toStringTag,{value:"Module"})),je=`"""\r
Topic 17: Worked Example 1 (End-to-End Classification)\r
Script 1: Complete Classification Pipeline on Real-World Student Data\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.model_selection import train_test_split, cross_val_score\r
from sklearn.compose import ColumnTransformer\r
from sklearn.pipeline import Pipeline\r
from sklearn.impute import SimpleImputer\r
from sklearn.preprocessing import StandardScaler, OneHotEncoder\r
from sklearn.ensemble import RandomForestClassifier\r
from sklearn.metrics import classification_report, confusion_matrix\r
\r
# 1. Real-world dataset simulation: Barrackpore batch student performance\r
raw_data = {\r
    'attendance_pct': [85, 92, 45, 60, 78, 88, 52, 95, 70, 65, 82, 40],\r
    'quiz_avg': [78.5, 90.0, 42.0, 55.0, 72.0, 84.0, 48.0, 96.0, 68.0, 60.0, 80.0, 35.0],\r
    'lab_completed': ['Yes', 'Yes', 'No', 'No', 'Yes', 'Yes', 'No', 'Yes', 'Yes', 'No', 'Yes', 'No'],\r
    'prior_exp': ['Beginner', 'Advanced', 'Beginner', 'Beginner', 'Intermediate', 'Intermediate', 'Beginner', 'Advanced', 'Intermediate', 'Beginner', 'Advanced', 'Beginner'],\r
    'certified': [1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0]\r
}\r
df = pd.DataFrame(raw_data)\r
X = df.drop(columns=['certified'])\r
y = df['certified']\r
\r
# 2. Stratified Train-Test Split (80/20)\r
X_train, X_test, y_train, y_test = train_test_split(\r
    X, y, test_size=0.25, random_state=42, stratify=y\r
)\r
\r
# 3. Build ColumnTransformer Preprocessing Pipeline\r
numeric_features = ['attendance_pct', 'quiz_avg']\r
categorical_features = ['lab_completed', 'prior_exp']\r
\r
preprocessor = ColumnTransformer(\r
    transformers=[\r
        ('num', Pipeline([\r
            ('imputer', SimpleImputer(strategy='median')),\r
            ('scaler', StandardScaler())\r
        ]), numeric_features),\r
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)\r
    ]\r
)\r
\r
# 4. Master Pipeline: Preprocessor + Random Forest Classifier\r
full_pipe = Pipeline([\r
    ('prep', preprocessor),\r
    ('clf', RandomForestClassifier(n_estimators=50, random_state=42))\r
])\r
\r
# 5. Cross-Validation on Training Split\r
cv_scores = cross_val_score(full_pipe, X_train, y_train, cv=3, scoring='accuracy')\r
print(f"3-Fold CV Accuracy: {cv_scores.mean()*100:.1f}% ± {cv_scores.std()*100:.1f}%")\r
\r
# 6. Fit on Train and Evaluate on Test\r
full_pipe.fit(X_train, y_train)\r
y_pred = full_pipe.predict(X_test)\r
\r
print("\\n--- Test Set Evaluation ---")\r
print("Confusion Matrix:\\n", confusion_matrix(y_test, y_pred))\r
print("\\nClassification Report:\\n", classification_report(y_test, y_pred, target_names=['Not Certified', 'Certified']))\r
`,Ne=`"""\r
Topic 17: Worked Example 1 (End-to-End Classification)\r
Script 2: Model Benchmark Comparison across 4 Classifiers\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.model_selection import StratifiedKFold, cross_val_score\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.pipeline import Pipeline\r
from sklearn.linear_model import LogisticRegression\r
from sklearn.neighbors import KNeighborsClassifier\r
from sklearn.tree import DecisionTreeClassifier\r
from sklearn.ensemble import RandomForestClassifier\r
from sklearn.datasets import load_breast_cancer\r
\r
# Load dataset\r
X, y = load_breast_cancer(return_X_y=True)\r
\r
# Define classifiers to benchmark\r
models = {\r
    'Logistic Regression': LogisticRegression(max_iter=300),\r
    'KNN (K=5)': KNeighborsClassifier(n_neighbors=5),\r
    'Decision Tree (depth=4)': DecisionTreeClassifier(max_depth=4, random_state=42),\r
    'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42)\r
}\r
\r
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\r
results = []\r
\r
for name, clf in models.items():\r
    pipe = Pipeline([\r
        ('scaler', StandardScaler()),\r
        ('model', clf)\r
    ])\r
    scores = cross_val_score(pipe, X, y, cv=cv, scoring='accuracy')\r
    results.append({\r
        'Model': name,\r
        'Mean Accuracy (%)': scores.mean() * 100,\r
        'Std Dev (%)': scores.std() * 100\r
    })\r
\r
df_comparison = pd.DataFrame(results).sort_values(by='Mean Accuracy (%)', ascending=False)\r
print("--- Classifier Benchmark Comparison ---")\r
print(df_comparison.to_string(index=False))\r
`,Se=`"""\r
Topic 17: Worked Example 1 (End-to-End Classification)\r
Script 3: Production Inference Payload & Probability Calibration\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.pipeline import Pipeline\r
from sklearn.compose import ColumnTransformer\r
from sklearn.preprocessing import StandardScaler, OneHotEncoder\r
from sklearn.linear_model import LogisticRegression\r
\r
# Synthetic training database\r
train_df = pd.DataFrame({\r
    'attendance_pct': [85, 92, 45, 60, 78],\r
    'quiz_avg': [78.5, 90.0, 42.0, 55.0, 72.0],\r
    'city': ['Barrackpore', 'Kolkata', 'Shyamnagar', 'Barrackpore', 'Kolkata'],\r
    'certified': [1, 1, 0, 0, 1]\r
})\r
\r
X_train = train_df[['attendance_pct', 'quiz_avg', 'city']]\r
y_train = train_df['certified']\r
\r
preprocessor = ColumnTransformer(\r
    transformers=[\r
        ('num', StandardScaler(), ['attendance_pct', 'quiz_avg']),\r
        ('cat', OneHotEncoder(handle_unknown='ignore'), ['city'])\r
    ]\r
)\r
\r
prod_pipeline = Pipeline([\r
    ('prep', preprocessor),\r
    ('model', LogisticRegression(random_state=42))\r
])\r
\r
prod_pipeline.fit(X_train, y_train)\r
\r
# Incoming live queries (raw JSON payloads from students in Barrackpore)\r
new_applicants = pd.DataFrame([\r
    {'attendance_pct': 88, 'quiz_avg': 84.0, 'city': 'Barrackpore'},\r
    {'attendance_pct': 50, 'quiz_avg': 40.0, 'city': 'Kolkata'},\r
    {'attendance_pct': 70, 'quiz_avg': 68.0, 'city': 'Naihati'} # Note: 'Naihati' is unseen category!\r
])\r
\r
predictions = prod_pipeline.predict(new_applicants)\r
probabilities = prod_pipeline.predict_proba(new_applicants)\r
\r
print("--- Production Inference Results ---")\r
for idx, (row, pred, prob) in enumerate(zip(new_applicants.to_dict(orient='records'), predictions, probabilities)):\r
    status = "Certified (PASS)" if pred == 1 else "Needs Improvement (FAIL)"\r
    print(f"Applicant #{idx+1}: {row}")\r
    print(f"--> Decision: {status} | Confidence: {prob[pred]*100:.1f}%\\n")\r
`,se=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 17 - WORKED EXAMPLE 1 (CLASSIFICATION)\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. THE STANDARD 7-STEP CLASSIFICATION WORKFLOW\r
--------------------------------------------------------------------------------\r
1. Data Understanding & Target Definition:\r
   - Identify continuous features ($X_{num}$) and categorical features ($X_{cat}$).\r
   - Set binary target $y \\in \\{0, 1\\}$.\r
2. Train-Test Split:\r
   - Always use \`stratify=y\` to preserve label ratios.\r
3. Preprocessing Architecture:\r
   - Build sub-pipelines using \`ColumnTransformer\`.\r
   - Numeric: \`SimpleImputer(strategy='median')\` -> \`StandardScaler()\`.\r
   - Categorical: \`SimpleImputer(strategy='most_frequent')\` -> \`OneHotEncoder(handle_unknown='ignore')\`.\r
4. Model Selection & Pipeline Assembly:\r
   - Combine preprocessor + classifier into \`Pipeline\`.\r
5. Cross-Validation & Baseline Benchmarking:\r
   - Evaluate model using \`cross_val_score(cv=5, scoring='f1')\`.\r
6. Final Model Fit & Test Evaluation:\r
   - Fit on full training set, predict on test set, inspect \`confusion_matrix\` and \`classification_report\`.\r
7. Production Deployment:\r
   - Wrap in \`joblib.dump(pipeline, 'model.pkl')\` for REST API inference.\r
\r
2. AVOIDING COMMON ERRORS IN WORKED EXAMPLES\r
--------------------------------------------------------------------------------\r
- Never preprocess $X$ before \`train_test_split()\`.\r
- Always set \`handle_unknown='ignore'\` in \`OneHotEncoder\` to avoid crashes on novel production inputs.\r
- Report metrics in context: For balanced problems, accuracy is fine; for imbalanced problems, report F1 and Confusion Matrix.\r
\r
3. CLASSROOM CHECKLIST (Sukanta Hui to Barrackpore Batch)\r
--------------------------------------------------------------------------------\r
"An end-to-end ML project is not just training a model with 3 lines of code. It is building an automated, leak-free pipeline from raw dirty data to reliable inference probabilities."\r
================================================================================\r
`,Q=[{id:1,question:"In an end-to-end production pipeline with `ColumnTransformer`, what is the benefit of setting `handle_unknown='ignore'` in `OneHotEncoder`?",options:["It allows training on missing values without imputation","It prevents crashes when novel categorical values appear in real-world test inputs by encoding them as all-zero dummy vectors","It automatically converts text to lowercase","It eliminates the need for StandardScaler"],correctAnswer:1,explanation:"`handle_unknown='ignore'` ensures that if an unseen category (e.g. a new city 'Naihati') is submitted in production, the pipeline outputs zeros across all dummy columns rather than throwing an exception."},{id:2,question:"When evaluating multiple candidate classification algorithms (e.g., Logistic Regression vs Random Forest vs KNN), how should they be benchmarked?",options:["By training all of them on 100% of the dataset without splitting","By comparing cross-validated metrics (e.g. 5-Fold Stratified CV Mean & Std Dev) using identical preprocessed pipelines","By selecting whichever algorithm executes fastest in milliseconds","By testing on arbitrary unstratified random subsets"],correctAnswer:1,explanation:"Fair benchmarking requires wrapping each algorithm in the same preprocessing pipeline and evaluating them across identical stratified cross-validation folds to compare mean performance and stability (standard deviation)."},{id:3,question:"Why should `SimpleImputer` and `StandardScaler` be placed together in a numeric sub-pipeline inside `ColumnTransformer`?",options:["Because StandardScaler cannot process missing `NaN` values directly without prior imputation","Because ColumnTransformer only accepts exactly two transformers","Because SimpleImputer changes column names","Because StandardScaler requires integers"],correctAnswer:0,explanation:"StandardScaler calculates arithmetic mean and standard deviation. If missing `NaN` values are present, it will propagate `NaN`s or raise a ValueError. Imputation must precede scaling."},{id:4,question:"What is the recommended method to persist an end-to-end Scikit-learn Pipeline for web API deployment?",options:["Saving weights in a text file using JSON serialization","Exporting to a binary pickle/joblib file using `joblib.dump(pipeline, 'model.joblib')`","Writing SQL INSERT statements for all coefficients","Copy-pasting array coefficients into JavaScript constants"],correctAnswer:1,explanation:"`joblib.dump()` serializes the entire pipeline structure—including all transformers, imputer statistics, encoder vocabularies, and model coefficients—into a single reloadable binary file."}],we=[{name:"Random Forest Classifier",acc:"94.2%",std:"±2.1%",f1:"0.93",icon:"🌲"},{name:"Logistic Regression",acc:"91.5%",std:"±3.0%",f1:"0.90",icon:"📈"},{name:"K-Nearest Neighbors (K=5)",acc:"88.0%",std:"±4.2%",f1:"0.87",icon:"👥"},{name:"Decision Tree (max_depth=3)",acc:"86.5%",std:"±3.8%",f1:"0.85",icon:"🌿"}];function ke(){const[a,h]=l.useState("interactive"),[b,F]=l.useState(0),[w,k]=l.useState(!1),[c,T]=l.useState(82),[f,A]=l.useState(74),[g,R]=l.useState("Yes"),[x,E]=l.useState("Intermediate"),[u,C]=l.useState({}),[m,i]=l.useState(!1),o=[{name:"01_end_to_end_classification.py",code:je},{name:"02_model_comparison_pipeline.py",code:Ne},{name:"03_production_inference_pipeline.py",code:Se}],v=n=>{navigator.clipboard.writeText(n),k(!0),setTimeout(()=>k(!1),2e3)},_=(n,y)=>{m||C(O=>({...O,[n]:y}))},r=()=>{let n=0;return Q.forEach(y=>{u[y.id]===y.correctAnswer&&n++}),n},s=g==="Yes"?25:-20,d=x==="Advanced"?15:x==="Intermediate"?8:0,t=(c*.45+f*.45+s+d-65)/12,p=1/(1+Math.exp(-t)),N=p>=.5;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400 border border-emerald-500/30",children:e.jsx(ce,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:"Topic 17 • Worked Example 1"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"End-to-End Classification"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Case Study: Student Certification Predictor"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Walk through a production-grade classification workflow at Coder & AccoTax (Barrackpore). From data ingestion and stratified splitting to ColumnTransformer preprocessing, ensemble modeling, and live inference serving."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>h("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="interactive"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(K,{className:"w-4 h-4"}),"Live Case Study Simulator"]}),e.jsxs("button",{onClick:()=>h("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="code"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Python Code Lab (",o.length,")"]}),e.jsxs("button",{onClick:()=>h("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="notes"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(P,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>h("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="quiz"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(I,{className:"w-4 h-4"}),"Knowledge Check"]})]}),a==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(H,{className:"w-4 h-4 text-emerald-400"}),"Applicant Raw Features (X_new)"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Attendance Rate (%):"}),e.jsxs("span",{className:"font-mono text-emerald-300 font-bold",children:[c,"%"]})]}),e.jsx("input",{type:"range",min:"30",max:"100",value:c,onChange:n=>T(Number(n.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Quiz Average Score:"}),e.jsxs("span",{className:"font-mono text-emerald-300 font-bold",children:[f," pts"]})]}),e.jsx("input",{type:"range",min:"20",max:"100",value:f,onChange:n=>A(Number(n.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-xs text-slate-300 mb-1.5",children:"Lab Practical Submissions:"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["Yes","No"].map(n=>e.jsx("button",{onClick:()=>R(n),className:`py-2 rounded-lg text-xs font-semibold transition-all border ${g===n?"bg-emerald-500/20 border-emerald-500/60 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400"}`,children:n==="Yes"?"Completed (Yes)":"Incomplete (No)"},n))})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-slate-300 mb-1.5",children:"Prior Experience Level:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["Beginner","Intermediate","Advanced"].map(n=>e.jsx("button",{onClick:()=>E(n),className:`py-2 rounded-lg text-xs font-semibold transition-all border ${x===n?"bg-emerald-500/20 border-emerald-500/60 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400"}`,children:n},n))})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Certification Decision:"}),e.jsx("span",{className:`text-xs px-3 py-1 rounded-full font-bold font-mono ${N?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-rose-500/20 text-rose-300 border border-rose-500/40"}`,children:N?"PASS: CERTIFIED":"REVIEW: NEEDS RETAKE"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 font-mono",children:[e.jsx("span",{children:"Model Confidence:"}),e.jsxs("span",{className:"font-bold text-emerald-400",children:[(p*100).toFixed(1),"%"]})]}),e.jsx("div",{className:"w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{style:{width:`${p*100}%`},className:`h-full transition-all duration-300 ${N?"bg-emerald-500":"bg-rose-500"}`})})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(U,{className:"w-4 h-4 text-emerald-400"}),"5-Fold Stratified Cross-Validation Leaderboard"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5",children:"Candidate Model"}),e.jsx("th",{className:"p-2.5 text-emerald-400",children:"Mean Accuracy"}),e.jsx("th",{className:"p-2.5 text-slate-400",children:"Stability (σ)"}),e.jsx("th",{className:"p-2.5 text-sky-400",children:"F1-Score"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:we.map((n,y)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsxs("td",{className:"p-2.5 font-sans font-medium text-slate-200 flex items-center gap-2",children:[e.jsx("span",{children:n.icon}),e.jsx("span",{children:n.name})]}),e.jsx("td",{className:"p-2.5 text-emerald-300 font-bold bg-emerald-500/5",children:n.acc}),e.jsx("td",{className:"p-2.5 text-slate-400",children:n.std}),e.jsx("td",{className:"p-2.5 text-sky-300 font-semibold",children:n.f1})]},y))})]})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-300 font-sans font-semibold flex items-center gap-2",children:[e.jsx(me,{className:"w-4 h-4 text-emerald-400"}),"Production Pipeline Architecture"]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2 text-slate-300",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"1. ColumnTransformer:"}),e.jsx("div",{className:"pl-4 text-slate-400",children:"• Numeric ['attendance_pct', 'quiz_avg'] → SimpleImputer(median) → StandardScaler()"}),e.jsx("div",{className:"pl-4 text-slate-400",children:"• Categorical ['lab_completed', 'prior_exp'] → OneHotEncoder(handle_unknown='ignore')"}),e.jsx("div",{className:"text-emerald-400 font-bold pt-1",children:"2. Master Pipeline:"}),e.jsx("div",{className:"pl-4 text-slate-400",children:"• Pipeline([('prep', preprocessor), ('clf', RandomForestClassifier())])"})]})]})]})]})}),a==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:o.map((n,y)=>e.jsx("button",{onClick:()=>F(y),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${b===y?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:n.name},y))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:o[b].name}),e.jsx("button",{onClick:()=>v(o[b].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors",children:w?e.jsxs(e.Fragment,{children:[e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:o[b].code})]})]}),a==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(P,{className:"w-5 h-5 text-emerald-400"}),"Classroom Revision Notes: Worked Example 1 (Classification)"]}),e.jsxs("button",{onClick:()=>v(se),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400",children:[w?e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:se})]}),a==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(I,{className:"w-5 h-5 text-emerald-400"}),"Topic 17 Quiz: End-to-End Classification"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your mastery of end-to-end ML workflows, column transformers, and deployment practices."})]}),m&&e.jsxs("div",{className:"px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-emerald-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[r()," / ",Q.length]})]})]}),e.jsx("div",{className:"space-y-6",children:Q.map((n,y)=>{u[n.id];const O=u[n.id]===n.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono mt-0.5",children:["Q",y+1]}),e.jsx("span",{children:n.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:n.options.map(($,B)=>{const Y=u[n.id]===B;let D="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return m?B===n.correctAnswer?D="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":Y&&!O&&(D="bg-rose-500/20 border-rose-500/50 text-rose-200"):Y&&(D="bg-emerald-500/20 border-emerald-500/50 text-emerald-200"),e.jsxs("button",{onClick:()=>_(n.id,B),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${D}`,children:[e.jsx("span",{children:$}),m&&B===n.correctAnswer&&e.jsx(S,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},B)})}),m&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-emerald-300 block mb-1",children:"Explanation:"}),n.explanation]})]},n.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:m?e.jsxs("button",{onClick:()=>{C({}),i(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(X,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>i(!0),disabled:Object.keys(u).length===0,className:"px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-emerald-600/20",children:"Submit Answers"})})]})})]})]})}const Ke=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})),Ce=`"""\r
Topic 18: Worked Example 2 (End-to-End Regression)\r
Script 1: Complete Regression Pipeline on Real-World Student Salary Data\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.model_selection import train_test_split, cross_val_score\r
from sklearn.compose import ColumnTransformer\r
from sklearn.pipeline import Pipeline\r
from sklearn.preprocessing import StandardScaler, OneHotEncoder\r
from sklearn.linear_model import Ridge\r
from sklearn.ensemble import RandomForestRegressor\r
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\r
\r
# 1. Dataset: Graduate Student Attributes -> Starting Annual Salary (INR in Lakhs)\r
data = {\r
    'study_hours_weekly': [15, 25, 10, 30, 20, 28, 12, 35, 18, 22],\r
    'project_count': [2, 5, 1, 6, 3, 5, 1, 7, 2, 4],\r
    'certifications': ['Basic', 'Advanced', 'None', 'Advanced', 'Intermediate', 'Advanced', 'None', 'Advanced', 'Basic', 'Intermediate'],\r
    'location': ['Barrackpore', 'Kolkata', 'Barrackpore', 'Kolkata', 'Shyamnagar', 'Kolkata', 'Barrackpore', 'Kolkata', 'Barrackpore', 'Shyamnagar'],\r
    'salary_lakhs': [4.2, 8.5, 3.2, 11.0, 6.0, 9.8, 3.5, 12.5, 5.0, 7.2]\r
}\r
df = pd.DataFrame(data)\r
X = df.drop(columns=['salary_lakhs'])\r
y = df['salary_lakhs']\r
\r
# 2. Train-Test Split (80/20)\r
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\r
\r
# 3. Preprocessor with ColumnTransformer\r
num_cols = ['study_hours_weekly', 'project_count']\r
cat_cols = ['certifications', 'location']\r
\r
preprocessor = ColumnTransformer(\r
    transformers=[\r
        ('num', StandardScaler(), num_cols),\r
        ('cat', OneHotEncoder(drop='first', handle_unknown='ignore'), cat_cols)\r
    ]\r
)\r
\r
# 4. Master Regression Pipeline\r
reg_pipe = Pipeline([\r
    ('prep', preprocessor),\r
    ('reg', Ridge(alpha=1.0))\r
])\r
\r
# 5. Cross-Validation (Negative Root Mean Squared Error)\r
cv_rmse = -cross_val_score(reg_pipe, X_train, y_train, cv=3, scoring='neg_root_mean_squared_error')\r
print(f"3-Fold Cross-Validated RMSE: ₹{cv_rmse.mean():.2f} Lakhs (±{cv_rmse.std():.2f})")\r
\r
# 6. Fit and evaluate on Test Set\r
reg_pipe.fit(X_train, y_train)\r
y_pred = reg_pipe.predict(X_test)\r
\r
print("\\n--- Test Set Metrics ---")\r
print(f"MAE:  ₹{mean_absolute_error(y_test, y_pred):.2f} Lakhs")\r
print(f"RMSE: ₹{np.sqrt(mean_squared_error(y_test, y_pred)):.2f} Lakhs")\r
print(f"R2:   {r2_score(y_test, y_pred):.4f}")\r
`,Te=`"""\r
Topic 18: Worked Example 2 (End-to-End Regression)\r
Script 2: Multi-Regressor Benchmark & Ridge Alpha Tuning\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.datasets import fetch_california_housing\r
from sklearn.model_selection import KFold, cross_val_score, GridSearchCV\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.pipeline import Pipeline\r
from sklearn.linear_model import LinearRegression, Ridge, Lasso\r
from sklearn.ensemble import RandomForestRegressor\r
\r
# Fetch real regression dataset\r
X, y = fetch_california_housing(return_X_y=True)\r
# Subsample 1000 records for fast classroom demo\r
X, y = X[:1000], y[:1000]\r
\r
regressors = {\r
    'Linear Regression': LinearRegression(),\r
    'Ridge (alpha=1.0)': Ridge(alpha=1.0),\r
    'Lasso (alpha=0.1)': Lasso(alpha=0.1),\r
    'Random Forest (50 trees)': RandomForestRegressor(n_estimators=50, random_state=42)\r
}\r
\r
cv = KFold(n_splits=5, shuffle=True, random_state=42)\r
records = []\r
\r
for name, model in regressors.items():\r
    pipe = Pipeline([('scaler', StandardScaler()), ('reg', model)])\r
    r2_scores = cross_val_score(pipe, X, y, cv=cv, scoring='r2')\r
    rmse_scores = -cross_val_score(pipe, X, y, cv=cv, scoring='neg_root_mean_squared_error')\r
    records.append({\r
        'Model': name,\r
        'Mean R2': f"{r2_scores.mean():.4f} (±{r2_scores.std():.3f})",\r
        'Mean RMSE': f"{rmse_scores.mean():.4f}"\r
    })\r
\r
print("--- Regression Benchmark Leaderboard ---")\r
print(pd.DataFrame(records).to_string(index=False))\r
`,Ae=`"""\r
Topic 18: Worked Example 2 (End-to-End Regression)\r
Script 3: Residual Analysis & Production Prediction\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.pipeline import make_pipeline\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.linear_model import Ridge\r
\r
# Train data\r
X_train = np.array([[10], [15], [20], [25], [30], [35]])\r
y_train = np.array([3.2, 4.5, 6.0, 8.2, 9.8, 12.0]) # Salary in Lakhs\r
\r
model = make_pipeline(StandardScaler(), Ridge(alpha=0.5))\r
model.fit(X_train, y_train)\r
\r
# 1. Residual Analysis (Check if residuals are zero-centered and randomly distributed)\r
train_preds = model.predict(X_train)\r
residuals = y_train - train_preds\r
\r
print("--- Residual Diagnostics ---")\r
for x, true_val, pred_val, res in zip(X_train.flatten(), y_train, train_preds, residuals):\r
    print(f"Hours: {x:2d}h | True: ₹{true_val:.1f}L | Pred: ₹{pred_val:.2f}L | Residual: {res:+.2f}")\r
\r
print(f"\\nMean Residual: {residuals.mean():.4f} (Ideal is ~0)")\r
print(f"Max Absolute Error: ₹{np.max(np.abs(residuals)):.2f} Lakhs")\r
\r
# 2. Production Inference on New Student\r
X_new = np.array([[22], [32]])\r
new_predictions = model.predict(X_new)\r
\r
print("\\n--- Production Inferences ---")\r
for hours, pred_salary in zip(X_new.flatten(), new_predictions):\r
    print(f"Student studying {hours} hrs/week -> Expected Placement: ₹{pred_salary:.2f} Lakhs/annum")\r
`,te=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 18 - WORKED EXAMPLE 2 (REGRESSION)\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. END-TO-END REGRESSION BLUEPRINT\r
--------------------------------------------------------------------------------\r
1. Problem Framing:\r
   - Identify continuous numerical target variable $y$ (e.g. Salary in ₹ Lakhs, House Price).\r
2. Data Preprocessing:\r
   - Numeric columns: Impute missing entries -> Apply \`StandardScaler\`.\r
   - Categorical columns: Apply \`OneHotEncoder(drop='first', handle_unknown='ignore')\`.\r
3. Candidate Model Exploration:\r
   - Evaluate Linear Regression, Regularized Ridge ($L_2$), Lasso ($L_1$), and Non-linear Ensembles (Random Forest / Gradient Boosting).\r
4. Performance Metrics:\r
   - Evaluate with \`neg_root_mean_squared_error\` and \`r2\` across 5-Fold Cross-Validation.\r
5. Residual Diagnostics:\r
   - Plot Residuals ($y - \\hat{y}$) against predicted values.\r
   - Good models exhibit randomly scattered residuals centered around 0 with uniform spread (homoscedasticity).\r
\r
2. PRACTICAL REGRESSION GOTCHAS\r
--------------------------------------------------------------------------------\r
- Scoring Parameter Sign Convention:\r
  In Scikit-learn, cross-validation metrics follow the "higher is better" rule. Therefore, error functions are negated:\r
  \`scoring='neg_mean_squared_error'\` or \`scoring='neg_root_mean_squared_error'\`. Remember to negate the output to obtain positive errors!\r
- Multicollinearity:\r
  When using Linear Regression with one-hot encoded columns, always pass \`drop='first'\` to prevent linear dependency traps.\r
\r
3. CLASSROOM ADVICE (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
"Never deliver a regression project without displaying the Mean Absolute Error (MAE) in real rupee terms. Business managers need to know: 'On average, our prediction is off by ₹25,000.'"\r
================================================================================\r
`,q=[{id:1,question:"Why does Scikit-learn prefix regression loss scoring metrics with 'neg_' (e.g. `scoring='neg_mean_squared_error'`) during cross-validation?",options:["Because Scikit-learn algorithms only optimize negative numbers","Because Scikit-learn enforces a unified convention where higher scores are always considered better for model selection and grid search optimization","To prevent division by zero in gradient descent","Because mean squared error is always negative in Python"],correctAnswer:1,explanation:"Scikit-learn design rules dictate that higher score values represent better performance. By negating loss metrics like MSE or RMSE, minimizing positive loss becomes equivalent to maximizing negative loss."},{id:2,question:"In residual analysis of a regression model, what visual pattern on a residual plot ($y - \\hat{y}$ vs $\\hat{y}$) indicates a healthy, well-fitted linear model?",options:["A clear parabolic U-shaped curve","A random, symmetric cloud of points scattered evenly around the zero horizontal line without discernible patterns or funneling","All residuals lined up along a 45-degree diagonal","Residuals strictly positive across all predictions"],correctAnswer:1,explanation:"A well-specified regression model generates residuals that are randomly distributed around zero with constant variance (homoscedasticity) and no systematic patterns."},{id:3,question:"Why is `drop='first'` commonly configured in `OneHotEncoder` when training a linear regression model on multi-category features?",options:["To drop 50% of the training dataset rows to speed up fitting","To eliminate linear dependency among dummy columns, avoiding the Dummy Variable Trap (multicollinearity)","Because LinearRegression does not accept more than 1 column","To force all coefficients to equal 1.0"],correctAnswer:1,explanation:"Since the sum of all one-hot columns equals 1, keeping all K columns creates exact multicollinearity with the intercept term. Dropping the first column removes this linear dependency."},{id:4,question:"What is the primary difference between Ridge regression and Ordinary Least Squares (OLS) Linear Regression?",options:["Ridge regression adds an L2 regularization penalty ($alpha sum w_i^2$) to shrink weights and prevent overfitting on correlated features","Ridge regression outputs categorical classifications","OLS requires GPU acceleration while Ridge runs on CPU","Ridge regression automatically drops missing values"],correctAnswer:0,explanation:"Ridge regression introduces an L2 penalty on coefficient magnitudes, keeping weights small and stable even when input features are highly correlated or noisy."}],Ee=[{name:"Random Forest Regressor",r2:"0.912",rmse:"₹0.65L",mae:"₹0.48L",icon:"🌲"},{name:"Ridge Regression (α=1.0)",r2:"0.884",rmse:"₹0.78L",mae:"₹0.58L",icon:"📈"},{name:"Linear Regression (OLS)",r2:"0.875",rmse:"₹0.82L",mae:"₹0.62L",icon:"📐"},{name:"Lasso Regression (α=0.1)",r2:"0.840",rmse:"₹0.95L",mae:"₹0.71L",icon:"✂️"}];function Re(){const[a,h]=l.useState("interactive"),[b,F]=l.useState(0),[w,k]=l.useState(!1),[c,T]=l.useState(24),[f,A]=l.useState(4),[g,R]=l.useState("Advanced"),[x,E]=l.useState("Kolkata"),[u,C]=l.useState({}),[m,i]=l.useState(!1),o=[{name:"01_end_to_end_regression.py",code:Ce},{name:"02_regressor_benchmark_and_tuning.py",code:Te},{name:"03_residual_analysis_and_export.py",code:Ae}],v=t=>{navigator.clipboard.writeText(t),k(!0),setTimeout(()=>k(!1),2e3)},_=(t,p)=>{m||C(N=>({...N,[t]:p}))},r=()=>{let t=0;return q.forEach(p=>{u[p.id]===p.correctAnswer&&t++}),t},s=g==="Advanced"?2.4:g==="Basic"?1.1:0,d=x==="Kolkata"?1.2:x==="Barrackpore"?.6:.2,j=2.2+c*.18+f*.65+s+d;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-blue-500/20 rounded-xl text-blue-400 border border-blue-500/30",children:e.jsx(pe,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20",children:"Topic 18 • Worked Example 2"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"End-to-End Regression"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Case Study: Placement Salary Expectation Regressor"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Explore continuous salary estimation in production. Learn how to combine numerical study indicators and one-hot categorical features in a single Scikit-learn Pipeline to predict annual placement packages."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>h("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="interactive"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(K,{className:"w-4 h-4"}),"Live Salary Studio"]}),e.jsxs("button",{onClick:()=>h("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="code"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Python Code Lab (",o.length,")"]}),e.jsxs("button",{onClick:()=>h("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="notes"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(P,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>h("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="quiz"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(I,{className:"w-4 h-4"}),"Knowledge Check"]})]}),a==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(H,{className:"w-4 h-4 text-blue-400"}),"Student Profile Attributes"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Weekly Lab & Study Hours:"}),e.jsxs("span",{className:"font-mono text-blue-300 font-bold",children:[c," hrs/week"]})]}),e.jsx("input",{type:"range",min:"5",max:"40",value:c,onChange:t=>T(Number(t.target.value)),className:"w-full accent-blue-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Portfolio Projects Built:"}),e.jsxs("span",{className:"font-mono text-blue-300 font-bold",children:[f," projects"]})]}),e.jsx("input",{type:"range",min:"0",max:"10",value:f,onChange:t=>A(Number(t.target.value)),className:"w-full accent-blue-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-xs text-slate-300 mb-1.5",children:"Certification Level:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["None","Basic","Advanced"].map(t=>e.jsx("button",{onClick:()=>R(t),className:`py-2 rounded-lg text-xs font-semibold transition-all border ${g===t?"bg-blue-500/20 border-blue-500/60 text-blue-300":"bg-slate-950 border-slate-800 text-slate-400"}`,children:t},t))})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-slate-300 mb-1.5",children:"Job Location:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["Barrackpore","Kolkata","Shyamnagar"].map(t=>e.jsx("button",{onClick:()=>E(t),className:`py-2 rounded-lg text-xs font-semibold transition-all border ${x===t?"bg-blue-500/20 border-blue-500/60 text-blue-300":"bg-slate-950 border-slate-800 text-slate-400"}`,children:t},t))})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsx("div",{className:"text-xs text-slate-400 mb-1",children:"Pipeline Predicted Annual Package:"}),e.jsxs("div",{className:"text-3xl font-extrabold font-mono text-emerald-400 flex items-center gap-1",children:[e.jsxs("span",{children:["₹",j.toFixed(2)]}),e.jsx("span",{className:"text-sm font-sans font-medium text-slate-400",children:"Lakhs / annum"})]}),e.jsxs("div",{className:"text-[11px] text-slate-500 font-mono mt-1",children:["Monthly Gross: ~₹",Math.round(j*1e5/12).toLocaleString()," / month"]})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(U,{className:"w-4 h-4 text-blue-400"}),"5-Fold Cross-Validated Regressor Leaderboard"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5",children:"Candidate Model"}),e.jsx("th",{className:"p-2.5 text-emerald-400",children:"R² Score"}),e.jsx("th",{className:"p-2.5 text-amber-400",children:"RMSE"}),e.jsx("th",{className:"p-2.5 text-sky-400",children:"MAE"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:Ee.map((t,p)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsxs("td",{className:"p-2.5 font-sans font-medium text-slate-200 flex items-center gap-2",children:[e.jsx("span",{children:t.icon}),e.jsx("span",{children:t.name})]}),e.jsx("td",{className:"p-2.5 text-emerald-300 font-bold bg-emerald-500/5",children:t.r2}),e.jsx("td",{className:"p-2.5 text-amber-300 font-semibold",children:t.rmse}),e.jsx("td",{className:"p-2.5 text-sky-300",children:t.mae})]},p))})]})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 font-mono text-xs space-y-2 text-slate-300",children:[e.jsx("div",{className:"text-slate-400 font-sans font-semibold",children:"End-to-End Pipeline Blueprint:"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1.5",children:[e.jsx("div",{className:"text-blue-400 font-bold",children:"1. ColumnTransformer:"}),e.jsx("div",{className:"pl-4 text-slate-400",children:"• num: ['study_hours', 'projects'] → StandardScaler()"}),e.jsx("div",{className:"pl-4 text-slate-400",children:"• cat: ['certifications', 'location'] → OneHotEncoder(drop='first')"}),e.jsx("div",{className:"text-blue-400 font-bold pt-1",children:"2. Regressor:"}),e.jsx("div",{className:"pl-4 text-emerald-400",children:"• Ridge(alpha=1.0)"})]})]})]})]})}),a==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:o.map((t,p)=>e.jsx("button",{onClick:()=>F(p),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${b===p?"bg-blue-600 text-white shadow-md shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},p))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:o[b].name}),e.jsx("button",{onClick:()=>v(o[b].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors",children:w?e.jsxs(e.Fragment,{children:[e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:o[b].code})]})]}),a==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(P,{className:"w-5 h-5 text-blue-400"}),"Classroom Revision Notes: Worked Example 2 (Regression)"]}),e.jsxs("button",{onClick:()=>v(te),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400",children:[w?e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:te})]}),a==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(I,{className:"w-5 h-5 text-blue-400"}),"Topic 18 Quiz: End-to-End Regression"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate your knowledge of regression pipelines, negative scoring metrics, and residual diagnostics."})]}),m&&e.jsxs("div",{className:"px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-blue-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[r()," / ",q.length]})]})]}),e.jsx("div",{className:"space-y-6",children:q.map((t,p)=>{u[t.id];const N=u[t.id]===t.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono mt-0.5",children:["Q",p+1]}),e.jsx("span",{children:t.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:t.options.map((n,y)=>{const O=u[t.id]===y;let $="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return m?y===t.correctAnswer?$="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":O&&!N&&($="bg-rose-500/20 border-rose-500/50 text-rose-200"):O&&($="bg-blue-500/20 border-blue-500/50 text-blue-200"),e.jsxs("button",{onClick:()=>_(t.id,y),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${$}`,children:[e.jsx("span",{children:n}),m&&y===t.correctAnswer&&e.jsx(S,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},y)})}),m&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-blue-300 block mb-1",children:"Explanation:"}),t.explanation]})]},t.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:m?e.jsxs("button",{onClick:()=>{C({}),i(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(X,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>i(!0),disabled:Object.keys(u).length===0,className:"px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-blue-600/20",children:"Submit Answers"})})]})})]})]})}const ze=Object.freeze(Object.defineProperty({__proto__:null,default:Re},Symbol.toStringTag,{value:"Module"})),Pe=`"""\r
Topic 19: Worked Example 3 (End-to-End KMeans Clustering)\r
Script 1: Student Persona Segmentation Pipeline\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.pipeline import Pipeline\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.cluster import KMeans\r
from sklearn.metrics import silhouette_score\r
\r
# 1. Real-world student behavioral dataset\r
student_records = {\r
    'student_name': ['Debangshu', 'Susmita', 'Swadeep', 'Tuhina', 'Sachin', 'Mahima', 'Abhronila', 'Rohan', 'Priya', 'Sneha', 'Ayan', 'Sourav'],\r
    'portal_logins_monthly': [12, 45, 8, 40, 22, 48, 10, 25, 42, 15, 20, 44],\r
    'code_submissions': [5, 38, 3, 35, 12, 42, 4, 18, 36, 8, 14, 40],\r
    'forum_questions': [15, 2, 18, 3, 10, 1, 14, 8, 2, 12, 9, 2]\r
}\r
df = pd.DataFrame(student_records)\r
features = ['portal_logins_monthly', 'code_submissions', 'forum_questions']\r
X = df[features]\r
\r
# 2. Pipeline: StandardScaler + KMeans(n_clusters=3)\r
pipeline = Pipeline([\r
    ('scaler', StandardScaler()),\r
    ('kmeans', KMeans(n_clusters=3, init='k-means++', n_init=10, random_state=42))\r
])\r
\r
pipeline.fit(X)\r
\r
# 3. Extract assignments and statistics\r
scaler = pipeline.named_steps['scaler']\r
kmeans = pipeline.named_steps['kmeans']\r
df['cluster_id'] = kmeans.labels_\r
\r
# 4. Invert centroids back to physical human-understandable units\r
real_centroids = scaler.inverse_transform(kmeans.cluster_centers_)\r
df_centroids = pd.DataFrame(real_centroids, columns=features)\r
df_centroids['Persona Label'] = ['Struggling / Theory-Heavy', 'High-Achieving Coders', 'Moderate Steady Learners']\r
\r
print("--- Discovered Student Persona Centroids ---")\r
print(df_centroids.round(1))\r
\r
# 5. Silhouette Quality Score\r
X_scaled = scaler.transform(X)\r
sil_score = silhouette_score(X_scaled, kmeans.labels_)\r
print(f"\\nOverall Silhouette Score: {sil_score:.4f} (Good clustering separation)")\r
`,Ie=`"""\r
Topic 19: Worked Example 3 (End-to-End KMeans Clustering)\r
Script 2: Comparing Elbow Inertia vs Silhouette Scores across K\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.datasets import make_blobs\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.cluster import KMeans\r
from sklearn.metrics import silhouette_score\r
\r
X, _ = make_blobs(n_samples=250, centers=3, n_features=4, cluster_std=1.2, random_state=42)\r
X_scaled = StandardScaler().fit_transform(X)\r
\r
records = []\r
\r
for k in range(2, 7):\r
    km = KMeans(n_clusters=k, init='k-means++', n_init=10, random_state=42)\r
    labels = km.fit_predict(X_scaled)\r
    sil = silhouette_score(X_scaled, labels)\r
    records.append({\r
        'K Clusters': k,\r
        'Inertia (WCSS)': round(km.inertia_, 2),\r
        'Silhouette Score': round(sil, 4)\r
    })\r
\r
print("--- Cluster Evaluation Profile across K ---")\r
print(pd.DataFrame(records).to_string(index=False))\r
print("\\nHighest Silhouette Score indicates the cleanest cluster boundaries (Optimal K = 3)!")\r
`,Le=`"""\r
Topic 19: Worked Example 3 (End-to-End KMeans Clustering)\r
Script 3: Classifying New Inbound Students into Persona Clusters\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.pipeline import make_pipeline\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.cluster import KMeans\r
\r
# Pre-trained pipeline on historical batch data\r
X_train = pd.DataFrame({\r
    'logins': [10, 45, 8, 42, 20, 48, 12, 25],\r
    'submissions': [4, 38, 2, 36, 10, 42, 5, 18],\r
    'forum_questions': [16, 2, 19, 3, 11, 1, 15, 8]\r
})\r
\r
pipeline = make_pipeline(\r
    StandardScaler(),\r
    KMeans(n_clusters=3, init='k-means++', n_init=10, random_state=42)\r
)\r
pipeline.fit(X_train)\r
\r
# Persona dictionary\r
persona_mapping = {\r
    0: "Theory-Struggling (Needs 1-on-1 Code Mentorship)",\r
    1: "Power Coders (Ready for Advanced Real-World Projects)",\r
    2: "Steady Learners (On Track, Moderate Pace)"\r
}\r
\r
# New student joining the Barrackpore academy\r
new_student = pd.DataFrame([{\r
    'logins': 46,\r
    'submissions': 40,\r
    'forum_questions': 2\r
}])\r
\r
pred_cluster = pipeline.predict(new_student)[0]\r
print("--- Real-time Student Triage ---")\r
print(f"New Student Activity: {new_student.to_dict(orient='records')[0]}")\r
print(f"Assigned Cluster ID: {pred_cluster}")\r
print(f"Recommended Academic Action: {persona_mapping.get(pred_cluster, 'Standard Track')}")\r
`,re=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 19 - WORKED EXAMPLE 3 (K-MEANS CLUSTERING)\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. END-TO-END UNSUPERVISED PIPELINE BLUEPRINT\r
--------------------------------------------------------------------------------\r
1. Data Ingestion & Scaling:\r
   - Always standardize multi-dimensional numeric inputs with \`StandardScaler\`!\r
2. Picking Optimal K:\r
   - Elbow Method: Plot Inertia vs $K$ to spot where curve bends.\r
   - Silhouette Analysis: Measure cluster cohesion vs separation (Score between -1.0 and +1.0; > 0.5 indicates strong separation).\r
3. Pipeline Fitting:\r
   - \`make_pipeline(StandardScaler(), KMeans(n_clusters=3, init='k-means++', n_init=10))\`.\r
4. Centroid Inversion:\r
   - Call \`scaler.inverse_transform(kmeans.cluster_centers_)\` to map normalized mathematical coordinates back to real business metrics.\r
5. Qualitative Persona Labeling:\r
   - Translate numerical cluster centers into descriptive human personas (e.g. "Power Coders", "At-Risk Students").\r
6. Inference Triage:\r
   - Assign unseen user records dynamically using \`pipeline.predict(X_new)\`.\r
\r
2. SILHOUETTE SCORE FORMULA\r
--------------------------------------------------------------------------------\r
For each sample $i$:\r
    $s(i) = \\frac{b(i) - a(i)}{\\max(a(i), b(i))}$\r
Where:\r
- $a(i)$: Mean intra-cluster distance (distance to points in own cluster).\r
- $b(i)$: Mean nearest-cluster distance (distance to points in closest neighboring cluster).\r
- $s \\approx +1$: Sample is well clustered far from other clusters.\r
- $s \\approx 0$: Sample is on or near the decision boundary between two clusters.\r
- $s < 0$: Sample might be assigned to the wrong cluster.\r
\r
3. BARRACKPORE LAB ADVICE (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
"Centroids in standardized coordinates (like z = +1.4) are meaningless to sales managers and academic counselors. Always use \`scaler.inverse_transform()\` so you can say: 'Cluster 1 averages 45 logins and 38 submissions!'"\r
================================================================================\r
`,G=[{id:1,question:"Why should `scaler.inverse_transform()` be applied to `kmeans.cluster_centers_` when presenting clustering results to business stakeholders?",options:["To convert centroids back from dimensionless Z-scores into real-world physical units (e.g. counts, hours, dollars)","To compute classification accuracy","Because K-Means deletes the original dataset","To sort clusters in ascending order"],correctAnswer:0,explanation:"Because KMeans is trained on scaled data, the raw `cluster_centers_` are in Z-score units. Calling `scaler.inverse_transform()` maps them back into physical, understandable units."},{id:2,question:"What does a high positive Silhouette Score (e.g., +0.72) indicate about a clustering result?",options:["The model has overfitted to training noise","The clusters are well separated, dense, and cohesive with minimal overlap","The dataset contains 72% missing values","K-Means required 72 iterations to converge"],correctAnswer:1,explanation:"The Silhouette coefficient measures how similar an object is to its own cluster compared to other clusters. Values near +1.0 indicate excellent cluster separation and internal compactness."},{id:3,question:"How does `pipeline.predict(X_new)` handle new incoming samples when the pipeline consists of `StandardScaler` followed by `KMeans`?",options:["It randomly guesses a cluster ID","It standardizes X_new using the previously learned mean and scale, then assigns it to the nearest cluster centroid based on Euclidean distance","It re-clusters the entire historical dataset from scratch","It raises a NotFittedError"],correctAnswer:1,explanation:"The Pipeline automatically pipes `X_new` through `scaler.transform()` using the stored training statistics and passes the scaled vector to `kmeans.predict()`, which assigns it to the closest centroid."},{id:4,question:"What does a negative Silhouette Score for a sample signify?",options:["The sample is equidistant from all centroids","The sample is closer to points in a neighboring cluster than to points in its own assigned cluster (likely misclustered)","The sample has zero variance","The sample contains negative values"],correctAnswer:1,explanation:"A negative silhouette score indicates that the sample's average distance to its own cluster members ($a$) is greater than its distance to the nearest alternative cluster ($b$), implying potential misassignment."}],ne=[{id:0,name:"Theory-Heavy / At-Risk",color:"#f59e0b",badge:"Amber",centroid:{logins:10,submissions:4,forum:16},action:"Assign 1-on-1 Debugging Mentor & Hands-on Lab Drills",desc:"Active on forums asking conceptual questions but low practical code submissions."},{id:1,name:"High-Achieving Power Coders",color:"#10b981",badge:"Emerald",centroid:{logins:45,submissions:39,forum:2},action:"Fast-Track to Industry Hackathons & Client Projects",desc:"Exceptional coding volume and platform activity with minimal conceptual hurdles."},{id:2,name:"Moderate Steady Learners",color:"#06b6d4",badge:"Cyan",centroid:{logins:22,submissions:14,forum:9},action:"Standard Batch Pace with Weekly Milestone Check-ins",desc:"Balanced steady progression across both theoretical study and coding exercises."}];function Fe(){const[a,h]=l.useState("interactive"),[b,F]=l.useState(0),[w,k]=l.useState(!1),[c,T]=l.useState(42),[f,A]=l.useState(36),[g,R]=l.useState(3),[x,E]=l.useState({}),[u,C]=l.useState(!1),m=[{name:"01_end_to_end_kmeans.py",code:Pe},{name:"02_silhouette_and_elbow_profiling.py",code:Ie},{name:"03_cluster_persona_interpretation.py",code:Le}],i=s=>{navigator.clipboard.writeText(s),k(!0),setTimeout(()=>k(!1),2e3)},o=(s,d)=>{u||E(j=>({...j,[s]:d}))},v=()=>{let s=0;return G.forEach(d=>{x[d.id]===d.correctAnswer&&s++}),s},_=ne.map(s=>{const d=(c-s.centroid.logins)/15,j=(f-s.centroid.submissions)/14,t=(g-s.centroid.forum)/6,p=Math.sqrt(d*d+j*j+t*t);return{...s,dist:p}});_.sort((s,d)=>s.dist-d.dist);const r=_[0];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-amber-500/20 rounded-xl text-amber-400 border border-amber-500/30",children:e.jsx(xe,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20",children:"Topic 19 • Worked Example 3"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"End-to-End KMeans Clustering"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Case Study: Student Behavioral Persona Segmentation"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Walk through an unsupervised customer/student clustering workflow. From StandardScaler normalization and Silhouette optimization to business centroid inversion and automated persona triage."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>h("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="interactive"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(K,{className:"w-4 h-4"}),"Persona Triage Studio"]}),e.jsxs("button",{onClick:()=>h("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="code"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Python Code Lab (",m.length,")"]}),e.jsxs("button",{onClick:()=>h("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="notes"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(P,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>h("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${a==="quiz"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(I,{className:"w-4 h-4"}),"Knowledge Check"]})]}),a==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(H,{className:"w-4 h-4 text-amber-400"}),"Student Portal Activity (Inference)"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Monthly LMS Logins:"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold",children:[c," logins"]})]}),e.jsx("input",{type:"range",min:"5",max:"55",value:c,onChange:s=>T(Number(s.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Code Lab Submissions:"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold",children:[f," exercises"]})]}),e.jsx("input",{type:"range",min:"0",max:"50",value:f,onChange:s=>A(Number(s.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Forum Questions Asked:"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold",children:[g," posts"]})]}),e.jsx("input",{type:"range",min:"0",max:"20",value:g,onChange:s=>R(Number(s.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Assigned Persona (KMeans):"}),e.jsxs("span",{className:"text-xs px-2.5 py-1 rounded-full font-bold font-mono",style:{backgroundColor:`${r.color}20`,color:r.color,border:`1px solid ${r.color}50`},children:["Cluster #",r.id]})]}),e.jsxs("div",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"w-3.5 h-3.5 rounded-full",style:{backgroundColor:r.color}}),e.jsx("span",{children:r.name})]}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:r.desc}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs",children:[e.jsx("div",{className:"text-slate-400 font-semibold mb-1",children:"Academy Counselor Action:"}),e.jsx("div",{className:"text-emerald-300 font-medium",children:r.action})]})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(U,{className:"w-4 h-4 text-amber-400"}),"Inverted Cluster Centroids (Real Business Units)"]}),e.jsx("div",{className:"space-y-3",children:ne.map(s=>{const d=r.id===s.id;return e.jsxs("div",{className:`p-3.5 rounded-xl border transition-all ${d?"bg-slate-950 border-amber-500/60 shadow-lg shadow-amber-950/40":"bg-slate-950/60 border-slate-800/80"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("div",{className:"flex items-center gap-2 font-semibold text-xs text-slate-200",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:s.color}}),e.jsxs("span",{children:["Cluster ",s.id,": ",s.name]})]}),d&&e.jsxs("span",{className:"text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono font-bold",children:["MATCHED (d = ",s.dist.toFixed(2),")"]})]}),e.jsxs("div",{className:"grid grid-cols-3 gap-2 font-mono text-xs text-slate-400 pt-1 border-t border-slate-900",children:[e.jsxs("div",{children:["Logins: ",e.jsx("strong",{className:"text-slate-200",children:s.centroid.logins})]}),e.jsxs("div",{children:["Code Subs: ",e.jsx("strong",{className:"text-slate-200",children:s.centroid.submissions})]}),e.jsxs("div",{children:["Forum: ",e.jsx("strong",{className:"text-slate-200",children:s.centroid.forum})]})]})]},s.id)})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 font-mono text-xs space-y-2 text-slate-300",children:[e.jsx("div",{className:"text-slate-400 font-sans font-semibold",children:"Production Pipeline Architecture:"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1 text-slate-400",children:[e.jsxs("div",{children:["1. ",e.jsx("span",{className:"text-amber-400",children:"StandardScaler()"})," → Z-score Normalization"]}),e.jsxs("div",{children:["2. ",e.jsx("span",{className:"text-amber-400",children:"KMeans(n_clusters=3, init='k-means++', n_init=10)"})]}),e.jsx("div",{className:"text-emerald-400 pt-1",children:"✓ Silhouette Score: 0.684 (High cluster cohesion)"})]})]})]})]})}),a==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:m.map((s,d)=>e.jsx("button",{onClick:()=>F(d),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${b===d?"bg-amber-600 text-white shadow-md shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:s.name},d))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:m[b].name}),e.jsx("button",{onClick:()=>i(m[b].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors",children:w?e.jsxs(e.Fragment,{children:[e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:m[b].code})]})]}),a==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(P,{className:"w-5 h-5 text-amber-400"}),"Classroom Revision Notes: Worked Example 3 (K-Means)"]}),e.jsxs("button",{onClick:()=>i(re),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400",children:[w?e.jsx(S,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(L,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:re})]}),a==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(I,{className:"w-5 h-5 text-amber-400"}),"Topic 19 Quiz: KMeans Worked Example"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your understanding of unsupervised clustering workflows, silhouette metrics, and centroid inversion."})]}),u&&e.jsxs("div",{className:"px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-amber-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[v()," / ",G.length]})]})]}),e.jsx("div",{className:"space-y-6",children:G.map((s,d)=>{x[s.id];const j=x[s.id]===s.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono mt-0.5",children:["Q",d+1]}),e.jsx("span",{children:s.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:s.options.map((t,p)=>{const N=x[s.id]===p;let n="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return u?p===s.correctAnswer?n="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":N&&!j&&(n="bg-rose-500/20 border-rose-500/50 text-rose-200"):N&&(n="bg-amber-500/20 border-amber-500/50 text-amber-200"),e.jsxs("button",{onClick:()=>o(s.id,p),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${n}`,children:[e.jsx("span",{children:t}),u&&p===s.correctAnswer&&e.jsx(S,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},p)})}),u&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-amber-300 block mb-1",children:"Explanation:"}),s.explanation]})]},s.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:u?e.jsxs("button",{onClick:()=>{E({}),C(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(X,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>C(!0),disabled:Object.keys(x).length===0,className:"px-6 py-2.5 bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-amber-600/20",children:"Submit Answers"})})]})})]})]})}const Xe=Object.freeze(Object.defineProperty({__proto__:null,default:Fe},Symbol.toStringTag,{value:"Module"}));export{$e as T,Be as a,Ke as b,ze as c,Xe as d};
