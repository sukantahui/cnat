import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{cv as ce,g as W,i as Q,l as z,u as D,y as U,cr as de,aw as me,p as A,C as G,K as q,cu as xe,bb as V,o as pe,bx as ue,aQ as he,aC as be,c as fe,k as ge}from"./vendor-icons-DglONwLN.js";const ye=`"""\r
Topic 10: Tree Models\r
Script 1: DecisionTreeClassifier Basics (Gini vs Entropy)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.tree import DecisionTreeClassifier\r
from sklearn.metrics import accuracy_score\r
\r
# Dataset: [Attendance %, Project Done (0/1), Prior Quiz Score] -> Target: Pass Exam (0/1)\r
X = np.array([\r
    [45, 0, 30],\r
    [55, 0, 40],\r
    [65, 1, 50],\r
    [75, 1, 65],\r
    [85, 1, 80],\r
    [90, 0, 75],\r
    [95, 1, 90]\r
])\r
y = np.array([0, 0, 1, 1, 1, 0, 1])\r
\r
# Initialize DecisionTreeClassifier with Gini Impurity criterion\r
dt_gini = DecisionTreeClassifier(criterion='gini', max_depth=3, random_state=42)\r
dt_gini.fit(X, y)\r
\r
# Initialize DecisionTreeClassifier with Entropy (Information Gain)\r
dt_entropy = DecisionTreeClassifier(criterion='entropy', max_depth=3, random_state=42)\r
dt_entropy.fit(X, y)\r
\r
print("--- DecisionTreeClassifier (Gini) ---")\r
print("Tree Depth:", dt_gini.get_depth())\r
print("Number of Leaves:", dt_gini.get_n_leaves())\r
print("Learned Feature Importances:", dt_gini.feature_importances_)\r
print(f"Training Accuracy: {accuracy_score(y, dt_gini.predict(X))*100:.1f}%")\r
\r
# Prediction for new student: [Attendance: 70%, Project: 1, Quiz: 60]\r
student_new = np.array([[70, 1, 60]])\r
pred = dt_gini.predict(student_new)\r
print(f"\\nPrediction for student {student_new[0]}: {'Pass (1)' if pred[0]==1 else 'Fail (0)'}")\r
`,Ne=`"""\r
Topic 10: Tree Models\r
Script 2: Tree Pruning & Regularization Hyperparameters\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.datasets import make_moons\r
from sklearn.model_selection import train_test_split\r
from sklearn.tree import DecisionTreeClassifier\r
from sklearn.metrics import accuracy_score\r
\r
# Non-linear synthetic dataset\r
X, y = make_moons(n_samples=300, noise=0.25, random_state=42)\r
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)\r
\r
# 1. Unconstrained Decision Tree (Prone to extreme overfitting)\r
dt_unconstrained = DecisionTreeClassifier(random_state=42)\r
dt_unconstrained.fit(X_train, y_train)\r
\r
train_acc_un = accuracy_score(y_train, dt_unconstrained.predict(X_train))\r
test_acc_un = accuracy_score(y_test, dt_unconstrained.predict(X_test))\r
\r
print("--- 1. Unconstrained Tree (Overfitting) ---")\r
print(f"Depth: {dt_unconstrained.get_depth()} | Leaves: {dt_unconstrained.get_n_leaves()}")\r
print(f"Train Accuracy: {train_acc_un*100:.1f}% | Test Accuracy: {test_acc_un*100:.1f}%")\r
\r
# 2. Regularized Decision Tree (Constrained max_depth & min_samples_leaf)\r
dt_pruned = DecisionTreeClassifier(\r
    max_depth=4,\r
    min_samples_split=10,\r
    min_samples_leaf=5,\r
    random_state=42\r
)\r
dt_pruned.fit(X_train, y_train)\r
\r
train_acc_pr = accuracy_score(y_train, dt_pruned.predict(X_train))\r
test_acc_pr = accuracy_score(y_test, dt_pruned.predict(X_test))\r
\r
print("\\n--- 2. Pruned Tree (max_depth=4, min_samples_leaf=5) ---")\r
print(f"Depth: {dt_pruned.get_depth()} | Leaves: {dt_pruned.get_n_leaves()}")\r
print(f"Train Accuracy: {train_acc_pr*100:.1f}% | Test Accuracy: {test_acc_pr*100:.1f}%")\r
print("Notice how the pruned tree achieves higher generalization test accuracy!")\r
`,je=`"""\r
Topic 10: Tree Models\r
Script 3: Feature Importances & Text Tree Visualization\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import pandas as pd\r
from sklearn.tree import DecisionTreeClassifier, export_text\r
\r
# Real-estate / Loan Risk Dataset\r
df = pd.DataFrame({\r
    'Income_k': [30, 45, 60, 20, 80, 110, 35, 95],\r
    'Credit_Score': [580, 640, 710, 520, 780, 820, 610, 750],\r
    'Loan_Amount_k': [15, 20, 25, 10, 40, 50, 12, 35],\r
    'Default': [1, 0, 0, 1, 0, 0, 1, 0]\r
})\r
\r
feature_cols = ['Income_k', 'Credit_Score', 'Loan_Amount_k']\r
X = df[feature_cols]\r
y = df['Default']\r
\r
tree = DecisionTreeClassifier(max_depth=3, random_state=42)\r
tree.fit(X, y)\r
\r
# 1. Inspect Feature Importances (Gini importance / Mean Decrease Impurity)\r
importances = pd.Series(tree.feature_importances_, index=feature_cols).sort_values(ascending=False)\r
print("--- Normalized Feature Importances (Sum = 1.0) ---")\r
print(importances)\r
\r
# 2. Export human-readable ASCII decision tree rules\r
tree_text_rules = export_text(tree, feature_names=feature_cols)\r
print("\\n--- ASCII Decision Tree Rules ---")\r
print(tree_text_rules)\r
`,re=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 10 - DECISIONTREECLASSIFIER\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. HOW DECISION TREES WORK (RECURSIVE BINARY SPLITTING)\r
--------------------------------------------------------------------------------\r
A Decision Tree builds a flowchart-like binary tree structure by recursively partitioning the feature space into axis-aligned rectangular boxes.\r
At each node, the algorithm searches across ALL features and ALL possible threshold split values to find the split that maximizes Impurity Reduction (Information Gain).\r
\r
2. SPLITTING CRITERIA (GINI VS ENTROPY)\r
--------------------------------------------------------------------------------\r
A. Gini Impurity (Default):\r
   $Gini = 1 - \\sum_{k=1}^K p_k^2$\r
   - Measures the probability of misclassifying a randomly chosen element.\r
   - Faster computationally (no logarithms). Range: [0, 0.5] for binary classes.\r
\r
B. Entropy / Information Gain:\r
   $Entropy = - \\sum_{k=1}^K p_k \\log_2(p_k)$\r
   - Measures disorder / uncertainty in bits. Range: [0, 1.0] for binary classes.\r
   - Information Gain = Entropy(Parent) - Weighted_Average(Entropy(Children)).\r
\r
3. ESSENTIAL REGULARIZATION HYPERPARAMETERS (CONTROLLING OVERFITTING)\r
--------------------------------------------------------------------------------\r
Without constraints, a tree will grow until every single training leaf is 100% pure ($Gini=0$), leading to severe overfitting.\r
Key pruning controls:\r
- \`max_depth\`: Limits maximum tree depth (e.g. \`max_depth=3\` or \`4\`).\r
- \`min_samples_split\`: Minimum number of samples required to split an internal node (e.g. \`min_samples_split=10\`).\r
- \`min_samples_leaf\`: Minimum number of samples required to be at a leaf node (e.g. \`min_samples_leaf=5\`).\r
- \`max_features\`: Maximum number of features to evaluate per split.\r
- \`ccp_alpha\`: Cost-complexity pruning parameter for minimal cost-complexity pruning.\r
\r
4. FEATURE IMPORTANCE (\`tree.feature_importances_\`)\r
--------------------------------------------------------------------------------\r
- Represents the total normalized reduction of the criterion (Gini or Entropy) brought by each feature.\r
- All feature importances sum to 1.0.\r
- Values near 0 indicate uninformative features that were rarely or never chosen for splits.\r
\r
5. ADVANTAGES & LIMITATIONS\r
--------------------------------------------------------------------------------\r
Advantages:\r
- White-box interpretability (human understandable rules).\r
- Completely scale invariant! No need for \`StandardScaler\` or \`MinMaxScaler\`.\r
- Handles both numerical and categorical variables seamlessly.\r
\r
Limitations:\r
- High variance (small changes in data can yield completely different tree structures).\r
- Susceptible to overfitting (mitigated by pruning or Random Forests).\r
================================================================================\r
`,Y=[{id:1,question:"Why do Decision Trees NOT require feature scaling (such as StandardScaler or MinMaxScaler)?",options:["Because Decision Trees convert all numbers into floating point decimals internally","Because tree splits evaluate one feature at a time based solely on ordering thresholds ($x_i \\le \\theta$), unaffected by monotonic scale shifts","Because Scikit-learn automatically normalizes features inside .fit() without telling the user","Because Decision Trees only accept categorical integer inputs"],correctAnswer:1,explanation:"Decision trees partition feature space using axis-aligned orthogonal splits based purely on rank order ($x \\le threshold$). Multiplying or shifting a feature does not alter its threshold ordering."},{id:2,question:"What is the consequence of leaving `max_depth=None` and `min_samples_split=2` on a complex or noisy dataset?",options:["The tree will underfit and produce a single root node","The tree will grow until all leaf nodes are pure, resulting in high variance and severe overfitting","The tree will automatically convert into a Logistic Regression model","An InfiniteLoopError will be raised"],correctAnswer:1,explanation:"Unconstrained decision trees recursively split until every training leaf contains 100% pure samples or fewer than min_samples_split, memorizing training noise and overfitting heavily."},{id:3,question:"What mathematical property is always true for `tree.feature_importances_` in Scikit-learn?",options:["They range from -1.0 to +1.0 and sum to 0.0","They are all non-negative and sum exactly to 1.0","They equal the p-values from a two-tailed t-test","They match the correlation coefficients with the target"],correctAnswer:1,explanation:"Scikit-learn normalizes feature importances (calculated as Mean Decrease Impurity / Gini decrease) so that each feature importance is non-negative and their total sum across all features equals 1.0."},{id:4,question:"Which splitting criterion in `DecisionTreeClassifier` is computationally faster because it avoids logarithmic calculations?",options:["criterion='entropy'","criterion='log_loss'","criterion='gini'","criterion='poisson'"],correctAnswer:2,explanation:"Gini impurity calculates $1 - \\sum p_k^2$, requiring only basic arithmetic squares, whereas Entropy/log_loss computes $- \\sum p_k \\log_2(p_k)$, which involves slower logarithmic computations."}];function ve(){const[i,f]=o.useState("interactive"),[g,L]=o.useState(0),[T,E]=o.useState(!1),[c,F]=o.useState(2),[b,B]=o.useState("gini"),[u,C]=o.useState(72),[d,_]=o.useState(1),[p,M]=o.useState(65),[h,$]=o.useState({}),[j,k]=o.useState(!1),w=[{name:"01_decision_tree_classifier_basics.py",code:ye},{name:"02_tree_pruning_and_hyperparameters.py",code:Ne},{name:"03_feature_importance_and_tree_export.py",code:je}],R=n=>{navigator.clipboard.writeText(n),E(!0),setTimeout(()=>E(!1),2e3)},s=(n,a)=>{j||$(v=>({...v,[n]:a}))},l=()=>{let n=0;return Y.forEach(a=>{h[a.id]===a.correctAnswer&&n++}),n},y=u<=60;let x=0,m=["root"];y?(m.push("leaf_fail_root"),x=0):(m.push("node_project"),c===1?x=1:d===0?(m.push("node_quiz"),c===2?x=0:p<=55?(m.push("leaf_quiz_fail"),x=0):(m.push("leaf_quiz_pass"),x=1)):(m.push("leaf_project_pass"),x=1));const S=[{name:"Attendance %",value:.58},{name:"Project Done",value:.28},{name:"Prior Quiz Score",value:.14}];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400 border border-emerald-500/30",children:e.jsx(ce,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:"Topic 10 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.tree.DecisionTreeClassifier"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Decision Trees & Recursive Binary Splitting"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Master the transparent white-box model of machine learning. Learn how Gini impurity, information entropy, depth regularization, and feature importances drive decision logic."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>f("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="interactive"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Tree Architecture Studio"]}),e.jsxs("button",{onClick:()=>f("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="code"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Q,{className:"w-4 h-4"}),"Python Code Lab (",w.length,")"]}),e.jsxs("button",{onClick:()=>f("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="notes"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>f("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="quiz"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(D,{className:"w-4 h-4"}),"Knowledge Check"]})]}),i==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(U,{className:"w-4 h-4 text-emerald-400"}),"Tree Hyperparameters"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-2",children:[e.jsx("span",{children:"max_depth:"}),e.jsx("span",{className:"font-mono text-emerald-300 font-bold",children:c})]}),e.jsx("div",{className:"flex gap-2",children:[1,2,3].map(n=>e.jsxs("button",{onClick:()=>F(n),className:`flex-1 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${c===n?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-800 text-slate-400 hover:text-slate-200"}`,children:["Depth ",n]},n))})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-xs text-slate-300 mb-2",children:"criterion:"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("button",{onClick:()=>B("gini"),className:`py-2 px-3 rounded-lg text-xs font-medium border text-left ${b==="gini"?"bg-emerald-500/15 border-emerald-500/60 text-emerald-200":"bg-slate-950 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"font-semibold",children:"'gini'"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Fast arithmetic"})]}),e.jsxs("button",{onClick:()=>B("entropy"),className:`py-2 px-3 rounded-lg text-xs font-medium border text-left ${b==="entropy"?"bg-emerald-500/15 border-emerald-500/60 text-emerald-200":"bg-slate-950 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"font-semibold",children:"'entropy'"}),e.jsx("div",{className:"text-[10px] text-slate-500",children:"Information Gain"})]})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-3 mb-4",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-200",children:"Query Student Features (Inference)"}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Attendance %:"}),e.jsxs("span",{className:"font-mono text-emerald-300 font-bold",children:[u,"%"]})]}),e.jsx("input",{type:"range",min:"30",max:"100",value:u,onChange:n=>C(Number(n.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Project Completed:"}),e.jsx("span",{className:"font-mono text-emerald-300 font-bold",children:d===1?"Yes (1)":"No (0)"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>_(1),className:`flex-1 py-1 text-xs rounded ${d===1?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:"Yes (1)"}),e.jsx("button",{onClick:()=>_(0),className:`flex-1 py-1 text-xs rounded ${d===0?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400"}`,children:"No (0)"})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Prior Quiz Marks:"}),e.jsx("span",{className:"font-mono text-emerald-300 font-bold",children:p})]}),e.jsx("input",{type:"range",min:"20",max:"100",value:p,onChange:n=>M(Number(n.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Tree Prediction:"}),e.jsx("span",{className:`text-xs px-2.5 py-1 rounded-full font-bold font-mono ${x===1?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-rose-500/20 text-rose-300 border border-rose-500/30"}`,children:x===1?"Class 1: Pass Exam":"Class 0: Fail Exam"})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4",children:[e.jsxs("h4",{className:"text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5",children:[e.jsx(de,{className:"w-3.5 h-3.5 text-emerald-400"}),"feature_importances_ (Sum = 1.0)"]}),e.jsx("div",{className:"space-y-2 font-mono text-xs",children:S.map(n=>e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-slate-300 mb-1",children:[e.jsx("span",{children:n.name}),e.jsxs("span",{className:"text-emerald-300 font-bold",children:[(n.value*100).toFixed(0),"%"]})]}),e.jsx("div",{className:"w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{style:{width:`${n.value*100}%`},className:"bg-emerald-500 h-full rounded-full"})})]},n.name))})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(me,{className:"w-4 h-4 text-emerald-400"}),"Live Hierarchical Decision Tree"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Glow indicates active traversal path"})]}),e.jsxs("div",{className:"bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsx("div",{className:"flex justify-center",children:e.jsxs("div",{className:`p-3 rounded-lg border text-center transition-all ${m.includes("root")?"bg-emerald-500/20 border-emerald-400 shadow-lg shadow-emerald-500/20 text-emerald-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"text-xs font-mono font-bold",children:"Attendance <= 60%"}),e.jsxs("div",{className:"text-[10px] text-slate-400 mt-0.5",children:[b==="gini"?"gini = 0.489":"entropy = 0.985"," | samples = 7"]})]})}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 mb-1",children:"True (<= 60%)"}),e.jsxs("div",{className:`p-2.5 rounded-lg border text-center w-full max-w-[170px] ${m.includes("leaf_fail_root")?"bg-rose-500/20 border-rose-400 shadow-md shadow-rose-500/20 text-rose-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"text-xs font-bold font-mono",children:"Class 0: Fail"}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:"Pure Leaf (gini=0.0)"})]})]}),e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:"text-[11px] font-mono text-emerald-400 mb-1",children:"False (> 60%)"}),e.jsxs("div",{className:`p-2.5 rounded-lg border text-center w-full max-w-[170px] ${m.includes("node_project")?"bg-emerald-500/20 border-emerald-400 shadow-md shadow-emerald-500/20 text-emerald-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"text-xs font-bold font-mono",children:c>=2?"Project == 0 ?":"Class 1: Pass"}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:c>=2?"samples = 5":"Depth Limit Reached"})]})]})]}),c>=2&&e.jsxs("div",{className:"grid grid-cols-2 gap-4 pt-2 border-t border-slate-900",children:[e.jsx("div",{}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("div",{className:`p-2 rounded border text-center text-xs font-mono ${m.includes("node_quiz")||m.includes("leaf_quiz_fail")?"bg-rose-500/20 border-rose-400 text-rose-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"text-[11px] font-bold",children:"Quiz <= 55 ?"}),e.jsx("div",{className:"text-[9px] text-slate-500",children:"Fail / Review"})]}),e.jsxs("div",{className:`p-2 rounded border text-center text-xs font-mono ${m.includes("leaf_project_pass")?"bg-emerald-500/20 border-emerald-400 text-emerald-200":"bg-slate-900 border-slate-800 text-slate-400"}`,children:[e.jsx("div",{className:"text-[11px] font-bold",children:"Class 1: Pass"}),e.jsx("div",{className:"text-[9px] text-slate-500",children:"Pure Leaf"})]})]})]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Scale Invariance Note (Barrackpore Lab):"}),"Notice how the thresholds (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Attendance <= 60"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Quiz <= 55"}),") depend purely on relative order, NOT magnitude. This is why Decision Trees work flawlessly without StandardScaler or MinMaxScaler!"]})]})]})}),i==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:w.map((n,a)=>e.jsx("button",{onClick:()=>L(a),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${g===a?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:n.name},a))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:w[g].name}),e.jsx("button",{onClick:()=>R(w[g].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors",children:T?e.jsxs(e.Fragment,{children:[e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:w[g].code})]})]}),i==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(z,{className:"w-5 h-5 text-emerald-400"}),"Classroom Revision Notes: DecisionTreeClassifier"]}),e.jsxs("button",{onClick:()=>R(re),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400",children:[T?e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:re})]}),i==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(D,{className:"w-5 h-5 text-emerald-400"}),"Topic 10 Quiz: Decision Trees"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Verify your understanding of recursive splits, pruning hyperparameters, and feature importance."})]}),j&&e.jsxs("div",{className:"px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-emerald-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[l()," / ",Y.length]})]})]}),e.jsx("div",{className:"space-y-6",children:Y.map((n,a)=>{h[n.id];const v=h[n.id]===n.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono mt-0.5",children:["Q",a+1]}),e.jsx("span",{children:n.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:n.options.map((P,t)=>{const r=h[n.id]===t;let N="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return j?t===n.correctAnswer?N="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":r&&!v&&(N="bg-rose-500/20 border-rose-500/50 text-rose-200"):r&&(N="bg-emerald-500/20 border-emerald-500/50 text-emerald-200"),e.jsxs("button",{onClick:()=>s(n.id,t),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${N}`,children:[e.jsx("span",{children:P}),j&&t===n.correctAnswer&&e.jsx(A,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},t)})}),j&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-emerald-300 block mb-1",children:"Explanation:"}),n.explanation]})]},n.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:j?e.jsxs("button",{onClick:()=>{$({}),k(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(q,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>k(!0),disabled:Object.keys(h).length===0,className:"px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-emerald-600/20",children:"Submit Answers"})})]})})]})]})}const Ke=Object.freeze(Object.defineProperty({__proto__:null,default:ve},Symbol.toStringTag,{value:"Module"})),_e=`"""\r
Topic 11: Naive Bayes\r
Script 1: GaussianNB for Continuous Feature Classification\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.naive_bayes import GaussianNB\r
from sklearn.metrics import accuracy_score\r
\r
# Features: [Height (cm), Weight (kg)] -> Target: 0 (Class A / Athlete) / 1 (Class B / General)\r
X_train = np.array([\r
    [175.0, 70.0],\r
    [180.0, 78.0],\r
    [185.0, 82.0],\r
    [190.0, 88.0],\r
    [155.0, 50.0],\r
    [160.0, 54.0],\r
    [165.0, 60.0],\r
    [170.0, 62.0]\r
])\r
y_train = np.array([0, 0, 0, 0, 1, 1, 1, 1])\r
\r
# Initialize and fit Gaussian Naive Bayes\r
gnb = GaussianNB()\r
gnb.fit(X_train, y_train)\r
\r
print("--- GaussianNB Learned Parameters ---")\r
print("Class Priors (class_prior_):", gnb.class_prior_)\r
print("Per-class Feature Means (theta_):\\n", gnb.theta_)\r
print("Per-class Feature Variances (var_):\\n", gnb.var_)\r
\r
# Predict on new query: [Height: 182cm, Weight: 76kg]\r
X_new = np.array([[182.0, 76.0]])\r
pred_class = gnb.predict(X_new)[0]\r
pred_prob = gnb.predict_proba(X_new)[0]\r
\r
print(f"\\nQuery: Height=182cm, Weight=76kg")\r
print(f"Predicted Class: {pred_class} ({'Athlete' if pred_class==0 else 'General'})")\r
print(f"Posterior Probabilities: P(Athlete)={pred_prob[0]*100:.2f}%, P(General)={pred_prob[1]*100:.2f}%")\r
`,we=`"""\r
Topic 11: Naive Bayes\r
Script 2: Comparing GaussianNB, MultinomialNB, and BernoulliNB\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.naive_bayes import GaussianNB, MultinomialNB, BernoulliNB\r
\r
# 1. GaussianNB: Continuous numerical features (assumes Gaussian normal distribution)\r
X_continuous = np.array([[1.5, 3.2], [2.1, 4.0], [5.8, 8.9], [6.2, 9.4]])\r
y_cont = np.array([0, 0, 1, 1])\r
gnb = GaussianNB().fit(X_continuous, y_cont)\r
print("1. GaussianNB fitted successfully on continuous measurements.")\r
\r
# 2. MultinomialNB: Discrete integer counts (e.g. Word count frequencies in text classification)\r
# [Count of 'free', Count of 'money', Count of 'python']\r
X_counts = np.array([\r
    [5, 4, 0], # Spam\r
    [4, 3, 0], # Spam\r
    [0, 0, 8], # Ham\r
    [1, 0, 6]  # Ham\r
])\r
y_text = np.array([1, 1, 0, 0])\r
mnb = MultinomialNB(alpha=1.0) # Laplace smoothing\r
mnb.fit(X_counts, y_text)\r
print("2. MultinomialNB fitted successfully on discrete word counts.")\r
\r
# 3. BernoulliNB: Binary boolean features (Word presence/absence: 1 if word exists, 0 otherwise)\r
X_binary = np.array([\r
    [1, 1, 0],\r
    [1, 1, 0],\r
    [0, 0, 1],\r
    [0, 0, 1]\r
])\r
bnb = BernoulliNB().fit(X_binary, y_text)\r
print("3. BernoulliNB fitted successfully on binary indicator features.")\r
`,Se=`"""\r
Topic 11: Naive Bayes\r
Script 3: Custom Class Priors & Incremental Partial Fitting\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.naive_bayes import GaussianNB\r
\r
# Incremental batch learning with partial_fit()\r
# Useful when datasets exceed available RAM (Out-of-core learning)\r
gnb = GaussianNB()\r
\r
# Batch 1\r
X_batch1 = np.array([[1.0, 2.0], [2.0, 1.0], [8.0, 9.0]])\r
y_batch1 = np.array([0, 0, 1])\r
classes = np.array([0, 1])\r
\r
# Initial partial fit requires passing all possible class labels\r
gnb.partial_fit(X_batch1, y_batch1, classes=classes)\r
print(f"Batch 1 processed. Samples seen: {gnb.class_count_}")\r
\r
# Batch 2\r
X_batch2 = np.array([[1.5, 2.5], [9.0, 8.5], [7.5, 8.0]])\r
y_batch2 = np.array([0, 1, 1])\r
gnb.partial_fit(X_batch2, y_batch2)\r
\r
print(f"Batch 2 processed. Total samples seen: {gnb.class_count_}")\r
print(f"Updated means (theta_):\\n{gnb.theta_}")\r
print(f"Updated class priors: {gnb.class_prior_}")\r
`,ae=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 11 - GAUSSIANNAIVEBAYES (GAUSSIANNB)\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. THEORETICAL FOUNDATION: BAYES' THEOREM\r
--------------------------------------------------------------------------------\r
Bayes' Rule calculates the posterior probability of class $C_k$ given feature vector $X = (x_1, x_2, ..., x_n)$:\r
    $P(C_k | X) = \\frac{P(X | C_k) \\cdot P(C_k)}{P(X)}$\r
\r
Where:\r
- $P(C_k | X)$: Posterior Probability (what we want to predict).\r
- $P(C_k)$: Prior Probability of class $C_k$ (prevalence in training data).\r
- $P(X | C_k)$: Likelihood of observing features $X$ given class $C_k$.\r
- $P(X)$: Marginal Evidence (normalization constant).\r
\r
2. THE "NAIVE" CONDITIONAL INDEPENDENCE ASSUMPTION\r
--------------------------------------------------------------------------------\r
The algorithm is called "naive" because it assumes that all features $x_1, x_2, ..., x_n$ are mutually conditionally independent given the class:\r
    $P(X | C_k) = P(x_1 | C_k) \\cdot P(x_2 | C_k) \\cdots P(x_n | C_k) = \\prod_{i=1}^n P(x_i | C_k)$\r
\r
Even though this independence assumption is rarely 100% true in real life, Naive Bayes performs remarkably well in practice, especially for high-dimensional text classification and spam filtering.\r
\r
3. GAUSSIAN NAIVE BAYES (GAUSSIANNB)\r
--------------------------------------------------------------------------------\r
For continuous numeric features, GaussianNB assumes feature values for class $C_k$ follow a 1D Normal (Gaussian) distribution:\r
    $P(x_i | C_k) = \\frac{1}{\\sqrt{2\\pi \\sigma_{ki}^2}} \\exp\\left( -\\frac{(x_i - \\mu_{ki})^2}{2\\sigma_{ki}^2} \\right)$\r
\r
Learned Attributes:\r
- \`gnb.theta_\`: Array of shape (n_classes, n_features) holding class-conditional means ($\\mu_{ki}$).\r
- \`gnb.var_\`: Array of shape (n_classes, n_features) holding class-conditional variances ($\\sigma_{ki}^2$).\r
- \`gnb.class_prior_\`: Array of shape (n_classes,) holding probability priors $P(C_k)$.\r
\r
4. NAIVE BAYES VARIANTS FAMILY\r
--------------------------------------------------------------------------------\r
| Model Variant | Input Feature Type | Primary Real-World Application |\r
|---|---|---|\r
| \`GaussianNB\` | Continuous real numbers (Float) | Sensor data, physical measurements, medical stats |\r
| \`MultinomialNB\` | Discrete integer word counts | Text classification, TF-IDF / Bag-of-Words |\r
| \`BernoulliNB\` | Binary flags (0 or 1, Yes/No) | Short document classification, presence/absence |\r
| \`CategoricalNB\` | Categorical integer codes | Tabular survey data with nominal columns |\r
\r
5. KEY ADVANTAGES\r
--------------------------------------------------------------------------------\r
- Ultra-fast training ($O(N \\cdot D)$) and prediction.\r
- Requires very little training data compared to deep neural nets.\r
- Supports incremental batch updates via \`.partial_fit()\`, making it ideal for streaming and out-of-core pipelines.\r
================================================================================\r
`,Z=[{id:1,question:"Why is the Naive Bayes algorithm referred to as 'naive'?",options:["Because it does not utilize any mathematical equations","Because it naively assumes that all input features are conditionally independent given the class label","Because it requires all training samples to have equal target values","Because it ignores training data and makes random guesses"],correctAnswer:1,explanation:"Naive Bayes makes the strong (often simplistic/naive) assumption that each feature is statistically independent of every other feature given the class label, allowing joint likelihoods to be computed simply as the product of individual marginal likelihoods."},{id:2,question:"Which parameters does `GaussianNB` learn and store from the training data for each class and feature?",options:["Linear regression slope and bias","The class-conditional Mean (`theta_`) and Variance (`var_`) of the Gaussian distribution","K-means cluster centroids","Decision tree split thresholds"],correctAnswer:1,explanation:"For each class and feature, GaussianNB estimates the normal distribution parameters: the mean (`theta_`) and the variance (`var_`), along with class prior probabilities (`class_prior_`)."},{id:3,question:"Which Naive Bayes classifier is specifically intended for discrete word count vectors (e.g. TF-IDF or Bag-of-Words in spam filtering)?",options:["GaussianNB","MultinomialNB","BernoulliNB","ContinuousNB"],correctAnswer:1,explanation:"MultinomialNB is designed for multinomially distributed data, making it standard for word count frequencies and document term frequency representations."},{id:4,question:"What method in `GaussianNB` enables streaming / out-of-core online learning without loading the entire dataset into memory at once?",options:[".fit_stream()",".partial_fit()",".online_train()",".step_update()"],correctAnswer:1,explanation:"`partial_fit(X_batch, y_batch, classes=...)` incrementally updates the running count, mean, and variance arrays across successive batches of data without retraining from scratch."}];function Ce(){const[i,f]=o.useState("interactive"),[g,L]=o.useState(0),[T,E]=o.useState(!1),[c,F]=o.useState(172),[b,B]=o.useState(.5),u=182,C=6,d=162,_=7,[p,M]=o.useState({}),[h,$]=o.useState(!1),j=[{name:"01_gaussian_nb_basics.py",code:_e},{name:"02_naive_bayes_variants_comparison.py",code:we},{name:"03_inspecting_nb_parameters_and_priors.py",code:Se}],k=t=>{navigator.clipboard.writeText(t),E(!0),setTimeout(()=>E(!1),2e3)},w=(t,r)=>{h||M(N=>({...N,[t]:r}))},R=()=>{let t=0;return Z.forEach(r=>{p[r.id]===r.correctAnswer&&t++}),t},s=(t,r,N)=>{const O=1/(N*Math.sqrt(2*Math.PI)),I=-.5*Math.pow((t-r)/N,2);return O*Math.exp(I)},l=s(c,u,C),y=s(c,d,_),x=1-b,m=l*b,S=y*x,n=m+S||1e-5,a=m/n*100,v=S/n*100,P=a>=50?"Athlete (Class 0)":"General (Class 1)";return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-purple-500/20 rounded-xl text-purple-400 border border-purple-500/30",children:e.jsx(xe,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20",children:"Topic 11 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.naive_bayes.GaussianNB"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Gaussian Naive Bayes & Probabilistic Inference"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Explore probabilistic classification driven by Bayes' Theorem and Gaussian normal likelihoods. Observe how class priors (",e.jsx("code",{className:"text-purple-300 font-mono",children:"class_prior_"}),") and continuous distribution curves (",e.jsx("code",{className:"text-purple-300 font-mono",children:"theta_"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"var_"}),") shape posterior probabilities."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>f("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="interactive"?"border-purple-400 text-purple-400 bg-purple-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Gaussian Likelihood Studio"]}),e.jsxs("button",{onClick:()=>f("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="code"?"border-purple-400 text-purple-400 bg-purple-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Q,{className:"w-4 h-4"}),"Python Code Lab (",j.length,")"]}),e.jsxs("button",{onClick:()=>f("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="notes"?"border-purple-400 text-purple-400 bg-purple-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>f("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="quiz"?"border-purple-400 text-purple-400 bg-purple-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(D,{className:"w-4 h-4"}),"Knowledge Check"]})]}),i==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(U,{className:"w-4 h-4 text-purple-400"}),"Inference Query & Class Priors"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Query Height (x):"}),e.jsxs("span",{className:"font-mono text-purple-300 font-bold",children:[c," cm"]})]}),e.jsx("input",{type:"range",min:"145",max:"200",value:c,onChange:t=>F(Number(t.target.value)),className:"w-full accent-purple-400 cursor-pointer"})]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-1",children:[e.jsx("span",{children:"Prior P(Athlete):"}),e.jsxs("span",{className:"font-mono text-emerald-300 font-bold",children:[(b*100).toFixed(0),"% (General: ",(x*100).toFixed(0),"%)"]})]}),e.jsx("input",{type:"range",min:"0.1",max:"0.9",step:"0.05",value:b,onChange:t=>B(Number(t.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2.5 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-400 font-semibold font-sans",children:"Bayes Step-by-Step Breakdown:"}),e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"1. P(x | Athlete) Likelihood:"}),e.jsx("span",{className:"text-emerald-400",children:l.toFixed(4)})]}),e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"2. P(x | General) Likelihood:"}),e.jsx("span",{className:"text-sky-400",children:y.toFixed(4)})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-900 flex justify-between text-slate-200",children:[e.jsx("span",{className:"font-sans font-bold",children:"Posterior P(Athlete | x):"}),e.jsxs("span",{className:"text-emerald-300 font-bold text-sm",children:[a.toFixed(1),"%"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-200",children:[e.jsx("span",{className:"font-sans font-bold",children:"Posterior P(General | x):"}),e.jsxs("span",{className:"text-sky-300 font-bold text-sm",children:[v.toFixed(1),"%"]})]})]}),e.jsxs("div",{className:"mt-4 p-3.5 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Final Classification:"}),e.jsx("span",{className:"text-xs px-2.5 py-1 rounded-full font-bold font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30",children:P})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-400 font-semibold font-sans",children:"Learned Class Gaussians:"}),e.jsx("div",{className:"p-2.5 bg-slate-950 rounded border border-slate-800/80 text-emerald-300",children:e.jsxs("div",{children:["Athlete: μ = ",u,"cm, σ = ",C,"cm (var = ",C*C,")"]})}),e.jsx("div",{className:"p-2.5 bg-slate-950 rounded border border-slate-800/80 text-sky-300",children:e.jsxs("div",{children:["General: μ = ",d,"cm, σ = ",_,"cm (var = ",_*_,")"]})})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(V,{className:"w-4 h-4 text-purple-400"}),"Class Gaussian Likelihood Curves"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"● General (Sky) | ● Athlete (Emerald)"})]}),e.jsx("div",{className:"bg-slate-950 rounded-lg p-4 border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"140 0 70 200",className:"w-full h-[300px]",children:[e.jsx("line",{x1:"140",y1:"180",x2:"210",y2:"180",stroke:"#334155",strokeWidth:"0.8"}),[150,160,170,180,190,200].map(t=>e.jsxs("g",{children:[e.jsx("line",{x1:t,y1:"178",x2:t,y2:"182",stroke:"#64748b",strokeWidth:"0.6"}),e.jsx("text",{x:t,y:"192",fill:"#94a3b8",fontSize:"3.5",textAnchor:"middle",fontFamily:"monospace",children:t})]},t)),(()=>{const t=[];for(let r=140;r<=210;r+=1){const N=180-s(r,d,_)*2600;t.push(`${r},${N}`)}return e.jsx("polyline",{fill:"none",stroke:"#0284c7",strokeWidth:"1.5",points:t.join(" ")})})(),(()=>{const t=[];for(let r=140;r<=210;r+=1){const N=180-s(r,u,C)*2600;t.push(`${r},${N}`)}return e.jsx("polyline",{fill:"none",stroke:"#10b981",strokeWidth:"1.5",points:t.join(" ")})})(),(()=>{const t=180-l*2600,r=180-y*2600;return e.jsxs("g",{children:[e.jsx("line",{x1:c,y1:"20",x2:c,y2:"180",stroke:"#c084fc",strokeWidth:"1",strokeDasharray:"2 2"}),e.jsx("circle",{cx:c,cy:t,r:"1.8",fill:"#10b981"}),e.jsx("circle",{cx:c,cy:r,r:"1.8",fill:"#0284c7"}),e.jsxs("text",{x:c,y:"15",fill:"#e9d5ff",fontSize:"3.8",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:["x = ",c,"cm"]})]})})()]})}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-2 text-center",children:"The vertical purple line samples the Gaussian probability densities $P(x|General)$ and $P(x|Athlete)$ to form the joint evidence."})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Bayes Theorem in Action:"}),"Even if $x=172\\text",cm,"$ produces a slightly higher likelihood under the Athlete curve, shifting the Prior $P(Athlete)$ down to 20% will overturn the decision to General. Prior belief matters!"]})]})]})}),i==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:j.map((t,r)=>e.jsx("button",{onClick:()=>L(r),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${g===r?"bg-purple-600 text-white shadow-md shadow-purple-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},r))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:j[g].name}),e.jsx("button",{onClick:()=>k(j[g].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-purple-400 transition-colors",children:T?e.jsxs(e.Fragment,{children:[e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:j[g].code})]})]}),i==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(z,{className:"w-5 h-5 text-purple-400"}),"Classroom Revision Notes: GaussianNB"]}),e.jsxs("button",{onClick:()=>k(ae),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-purple-400",children:[T?e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:ae})]}),i==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(D,{className:"w-5 h-5 text-purple-400"}),"Topic 11 Quiz: Naive Bayes"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate your knowledge of Bayes' theorem, Gaussian parameters, and Naive Bayes variants."})]}),h&&e.jsxs("div",{className:"px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-purple-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[R()," / ",Z.length]})]})]}),e.jsx("div",{className:"space-y-6",children:Z.map((t,r)=>{p[t.id];const N=p[t.id]===t.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono mt-0.5",children:["Q",r+1]}),e.jsx("span",{children:t.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:t.options.map((O,I)=>{const H=p[t.id]===I;let K="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return h?I===t.correctAnswer?K="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":H&&!N&&(K="bg-rose-500/20 border-rose-500/50 text-rose-200"):H&&(K="bg-purple-500/20 border-purple-500/50 text-purple-200"),e.jsxs("button",{onClick:()=>w(t.id,I),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${K}`,children:[e.jsx("span",{children:O}),h&&I===t.correctAnswer&&e.jsx(A,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},I)})}),h&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-purple-300 block mb-1",children:"Explanation:"}),t.explanation]})]},t.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:h?e.jsxs("button",{onClick:()=>{M({}),$(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(q,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>$(!0),disabled:Object.keys(p).length===0,className:"px-6 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-purple-600/20",children:"Submit Answers"})})]})})]})]})}const qe=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})),ke=`"""\r
Topic 12: Clustering\r
Script 1: KMeans Clustering Basics & Centroid Inspection\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.cluster import KMeans\r
\r
# 2D Customer / Student data: [Monthly Spend / Study Hours, Engagement Score]\r
X = np.array([\r
    [10.0, 20.0],\r
    [12.0, 24.0],\r
    [15.0, 18.0],\r
    [80.0, 85.0],\r
    [85.0, 90.0],\r
    [90.0, 78.0],\r
    [50.0, 50.0],\r
    [52.0, 48.0],\r
    [48.0, 54.0]\r
])\r
\r
# Instantiate KMeans with K=3 clusters and k-means++ initialization\r
kmeans = KMeans(n_clusters=3, init='k-means++', n_init=10, random_state=42)\r
cluster_labels = kmeans.fit_predict(X)\r
\r
print("--- KMeans Clustering Output ---")\r
print("Cluster Assignments (labels_):", kmeans.labels_)\r
print("Cluster Centroids (cluster_centers_):\\n", np.round(kmeans.cluster_centers_, 2))\r
print(f"Inertia (Within-Cluster Sum of Squares): {kmeans.inertia_:.2f}")\r
print(f"Iterations to converge: {kmeans.n_iter_}")\r
\r
# Assign new unseen test points to nearest centroid\r
X_new = np.array([[11.0, 22.0], [88.0, 82.0]])\r
new_preds = kmeans.predict(X_new)\r
print("\\n--- Predictions for New Samples ---")\r
for pt, c in zip(X_new, new_preds):\r
    print(f"Sample {pt} -> Assigned to Cluster {c}")\r
`,Ae=`"""\r
Topic 12: Clustering\r
Script 2: Finding Optimal K via the Elbow Method (Inertia Analysis)\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.datasets import make_blobs\r
from sklearn.cluster import KMeans\r
\r
# Generate synthetic dataset with 4 natural clusters\r
X, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.60, random_state=42)\r
\r
inertias = []\r
k_range = range(1, 9)\r
\r
print("--- Calculating Inertia across K = 1 to 8 ---")\r
for k in k_range:\r
    km = KMeans(n_clusters=k, init='k-means++', n_init=10, random_state=42)\r
    km.fit(X)\r
    inertias.append(km.inertia_)\r
    print(f"K = {k} | Inertia (WCSS) = {km.inertia_:10.2f}")\r
\r
# Calculate rate of inertia drop\r
print("\\n--- Inertia Drops (Look for the Elbow bend) ---")\r
for i in range(1, len(inertias)):\r
    drop = inertias[i-1] - inertias[i]\r
    print(f"From K={i} to K={i+1}: Inertia Drop = {drop:10.2f}")\r
print("Notice how the steep drop slows dramatically after K=4 (the true cluster count)!")\r
`,Te=`"""\r
Topic 12: Clustering\r
Script 3: Feature Scaling & k-means++ vs Random Centroid Initialization\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.cluster import KMeans\r
from sklearn.preprocessing import StandardScaler\r
from sklearn.pipeline import make_pipeline\r
\r
# Features with vast scale mismatch: [Age in years (20-60), Annual Income in INR (20,000-200,000)]\r
np.random.seed(42)\r
ages = np.random.randint(20, 60, size=(100, 1))\r
income = np.random.randint(20000, 200000, size=(100, 1))\r
X_unscaled = np.hstack([ages, income])\r
\r
# 1. Unscaled KMeans (Income will completely dominate centroid locations)\r
km_unscaled = KMeans(n_clusters=3, random_state=42, n_init=10).fit(X_unscaled)\r
print("--- 1. Unscaled Centroids (Income completely dominates) ---")\r
print(np.round(km_unscaled.cluster_centers_, 1))\r
\r
# 2. Scaled KMeans with StandardScaler Pipeline\r
pipe = make_pipeline(StandardScaler(), KMeans(n_clusters=3, random_state=42, n_init=10))\r
pipe.fit(X_unscaled)\r
\r
scaler_step = pipe.named_steps['standardscaler']\r
km_step = pipe.named_steps['kmeans']\r
\r
print("\\n--- 2. Scaled Centroids (Transformed back to real units) ---")\r
real_centers = scaler_step.inverse_transform(km_step.cluster_centers_)\r
print("Ages & Incomes properly balanced:\\n", np.round(real_centers, 1))\r
`,ne=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 12 - K-MEANS CLUSTERING\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHAT IS K-MEANS CLUSTERING?\r
--------------------------------------------------------------------------------\r
K-Means is an unsupervised clustering algorithm that partitions $N$ unlabeled samples into $K$ distinct, non-overlapping subgroups (clusters).\r
Each cluster is defined by its geometric centroid (mean of points in that cluster).\r
\r
THE 4-STEP CONVERGENCE LOOP:\r
1. Initialization: Choose $K$ initial centroid positions.\r
2. Assignment Step: Assign each sample $x_i$ to its nearest centroid based on squared Euclidean distance.\r
3. Update Step: Recompute centroid coordinates as the arithmetic mean of all points assigned to that cluster.\r
4. Repeat Steps 2 & 3 until centroids stabilize (no changes) or \`max_iter\` is reached.\r
\r
2. INERTIA / WITHIN-CLUSTER SUM OF SQUARES (WCSS)\r
--------------------------------------------------------------------------------\r
Formula:\r
    $\\text{Inertia} = \\sum_{j=1}^K \\sum_{x_i \\in C_j} ||x_i - \\mu_j||^2$\r
- Inertia measures the tightness / compactness of clusters (lower is tighter).\r
- Accessible via the learned attribute: \`kmeans.inertia_\`.\r
- As $K$ increases, Inertia always decreases (if $K=N$, Inertia = 0).\r
\r
3. THE ELBOW METHOD (FINDING OPTIMAL K)\r
--------------------------------------------------------------------------------\r
Plot Inertia vs. $K$ ($K=1, 2, 3, ..., 10$).\r
- Look for the sharp "elbow bend" where the rate of decrease abruptly flattens.\r
- The elbow point represents the optimal trade-off between compactness and model complexity.\r
\r
4. KEY HYPERPARAMETERS & ATTRIBUTES\r
--------------------------------------------------------------------------------\r
Hyperparameters:\r
- \`n_clusters\`: Number of clusters $K$ (e.g. 3, 5).\r
- \`init='k-means++'\` (Default): Smart initialization algorithm that spaces out starting centroids far apart to avoid sub-optimal local minima.\r
- \`n_init=10\`: Number of independent runs with different centroid seeds; returns the best run with the lowest Inertia.\r
- \`max_iter=300\`: Maximum iterations per run.\r
\r
Learned Attributes:\r
- \`cluster_centers_\`: Array of shape (n_clusters, n_features) holding final centroid coordinates.\r
- \`labels_\`: Integer cluster assignments (0 to K-1) for each training sample.\r
- \`inertia_\`: Final sum of squared distances to closest centroids.\r
- \`n_iter_\`: Number of iterations taken to converge.\r
\r
5. BARRACKPORE LAB WARNING (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
"K-Means is distance-based! Always run \`StandardScaler\` first. Without scaling, a feature with values in thousands (like Salary) will completely overpower features with smaller ranges (like Age)!"\r
================================================================================\r
`,J=[{id:1,question:"What does the `inertia_` attribute measure in Scikit-learn's `KMeans` algorithm?",options:["The elapsed training execution time in milliseconds","The Within-Cluster Sum of Squares (sum of squared distances between each sample and its assigned centroid)","The number of CPU threads utilized during convergence","The classification accuracy compared to ground truth labels"],correctAnswer:1,explanation:"`inertia_` is the Within-Cluster Sum of Squares (WCSS), quantifying how internally coherent and tightly grouped the clusters are. Lower inertia indicates tighter clusters."},{id:2,question:"What is the primary advantage of the default `init='k-means++'` over purely random centroid initialization?",options:["It speeds up execution by skipping the distance calculation step","It selects initial centroids that are distant from each other with high probability, significantly reducing convergence to bad local minima","It automatically estimates the optimal number of clusters K","It allows K-Means to cluster non-numeric string data"],correctAnswer:1,explanation:"`k-means++` smartly seeds initial cluster centers proportional to their squared distance from existing centers, ensuring well-spread starting positions and preventing poor local optima."},{id:3,question:"How is the optimal number of clusters K identified using the Elbow Method?",options:["By selecting the K value where inertia reaches exactly 0.0","By identifying the inflection point on the Inertia vs K plot where the rate of decrease abruptly decelerates/flattens","By choosing the maximum possible K value supported by RAM","By finding where the silhouette score becomes negative"],correctAnswer:1,explanation:"The elbow point on an Inertia vs. K curve marks the point of diminishing returns, where adding further clusters yields only marginal reductions in within-cluster variance."},{id:4,question:"Which learned attribute in `KMeans` stores the coordinates of the cluster centroids?",options:["kmeans.centroids_","kmeans.cluster_centers_","kmeans.means_","kmeans.centers_"],correctAnswer:1,explanation:"In Scikit-learn, the final centroid coordinates for all K clusters are stored in the `cluster_centers_` attribute as a 2D numpy array of shape (n_clusters, n_features)."}],Ee=[{id:1,name:"Debangshu",x:15,y:25},{id:2,name:"Susmita",x:18,y:30},{id:3,name:"Swadeep",x:22,y:20},{id:4,name:"Tuhina",x:75,y:80},{id:5,name:"Sachin",x:82,y:88},{id:6,name:"Mahima",x:88,y:75},{id:7,name:"Abhronila",x:48,y:52},{id:8,name:"Rohan",x:55,y:48},{id:9,name:"Priya",x:50,y:58}],X=["#06b6d4","#10b981","#f59e0b","#ec4899","#8b5cf6"],ee=[{k:1,inertia:18450},{k:2,inertia:7800},{k:3,inertia:1420},{k:4,inertia:920},{k:5,inertia:650},{k:6,inertia:480}];function Me(){const[i,f]=o.useState("interactive"),[g,L]=o.useState(0),[T,E]=o.useState(!1),[c,F]=o.useState(3),[b,B]=o.useState(2),[u,C]=o.useState({}),[d,_]=o.useState(!1),p=[{name:"01_kmeans_clustering_basics.py",code:ke},{name:"02_elbow_method_and_inertia.py",code:Ae},{name:"03_kmeans_init_and_scaling_effects.py",code:Te}],M=s=>{navigator.clipboard.writeText(s),E(!0),setTimeout(()=>E(!1),2e3)},h=(s,l)=>{d||C(y=>({...y,[s]:l}))},$=()=>{let s=0;return J.forEach(l=>{u[l.id]===l.correctAnswer&&s++}),s},k=(s=>s===1?[{x:50,y:53}]:s===2?[{x:25,y:35},{x:75,y:75}]:s===3?[{x:18.3,y:25},{x:51,y:52.7},{x:81.7,y:81}]:s===4?[{x:18.3,y:25},{x:51,y:52.7},{x:75,y:80},{x:85,y:82}]:[{x:15,y:25},{x:20,y:25},{x:51,y:52},{x:75,y:80},{x:88,y:75}])(c),w=Ee.map(s=>{let l=0,y=1/0;return k.forEach((x,m)=>{const S=Math.sqrt(Math.pow(s.x-x.x,2)+Math.pow(s.y-x.y,2));S<y&&(y=S,l=m)}),{...s,cluster:l,dist:y}}),R=ee.find(s=>s.k===c)?.inertia||1200;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-amber-500/20 rounded-xl text-amber-400 border border-amber-500/30",children:e.jsx(pe,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20",children:"Topic 12 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.cluster.KMeans"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"K-Means Clustering & The Elbow Method"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Master unsupervised cluster discovery in Scikit-learn. Understand centroid initialization (",e.jsx("code",{className:"text-amber-300 font-mono",children:"k-means++"}),"), Within-Cluster Sum of Squares (",e.jsx("code",{className:"text-amber-300 font-mono",children:"inertia_"}),"), and identifying optimal cluster counts via the Elbow curve."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>f("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="interactive"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Cluster & Elbow Studio"]}),e.jsxs("button",{onClick:()=>f("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="code"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Q,{className:"w-4 h-4"}),"Python Code Lab (",p.length,")"]}),e.jsxs("button",{onClick:()=>f("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="notes"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>f("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="quiz"?"border-amber-400 text-amber-400 bg-amber-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(D,{className:"w-4 h-4"}),"Knowledge Check"]})]}),i==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(U,{className:"w-4 h-4 text-amber-400"}),"KMeans Hyperparameters"]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300 mb-2",children:[e.jsx("span",{children:"Number of Clusters (n_clusters):"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold text-sm",children:["K = ",c]})]}),e.jsx("div",{className:"flex gap-2",children:[1,2,3,4,5].map(s=>e.jsx("button",{onClick:()=>F(s),className:`flex-1 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${c===s?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"bg-slate-800 text-slate-400 hover:text-slate-200"}`,children:s},s))})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2 font-mono text-xs",children:[e.jsxs("div",{className:"flex justify-between text-slate-400 font-sans",children:[e.jsx("span",{children:"Model Inertia (inertia_):"}),e.jsx("span",{className:"text-amber-400 font-bold text-sm",children:R.toLocaleString()})]}),e.jsx("div",{className:"text-[11px] text-slate-400 font-sans",children:"Within-Cluster Sum of Squares. Notice how K=3 reaches the natural inflection plateau!"})]}),e.jsxs("div",{className:"mt-4",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-300 mb-2",children:"Centroid Coordinates (cluster_centers_):"}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:k.map((s,l)=>e.jsxs("div",{className:"p-2 bg-slate-950 rounded border border-slate-800 flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-3 h-3 rounded-full",style:{backgroundColor:X[l]}}),e.jsxs("span",{className:"text-slate-300 font-semibold",children:["Centroid #",l]})]}),e.jsxs("span",{className:"text-slate-200",children:["(",s.x.toFixed(1),", ",s.y.toFixed(1),")"]})]},l))})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h4",{className:"text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5",children:[e.jsx(ue,{className:"w-3.5 h-3.5 text-amber-400"}),"Elbow Curve (Inertia vs K)"]}),e.jsx("div",{className:"bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 200 120",className:"w-full h-[140px]",children:[e.jsx("line",{x1:"25",y1:"10",x2:"25",y2:"100",stroke:"#334155",strokeWidth:"0.8"}),e.jsx("line",{x1:"25",y1:"100",x2:"190",y2:"100",stroke:"#334155",strokeWidth:"0.8"}),(()=>{const s=ee.map(l=>{const y=25+(l.k-1)/5*160,x=100-l.inertia/19e3*85;return`${y},${x}`});return e.jsx("polyline",{fill:"none",stroke:"#f59e0b",strokeWidth:"2",points:s.join(" ")})})(),ee.map(s=>{const l=25+(s.k-1)/5*160,y=100-s.inertia/19e3*85,x=s.k===c,m=s.k===3;return e.jsxs("g",{children:[e.jsx("circle",{cx:l,cy:y,r:x?4.5:2.5,fill:x?"#10b981":m?"#ec4899":"#f59e0b",stroke:x?"#fff":"none",strokeWidth:1}),e.jsxs("text",{x:l,y:"112",fill:"#94a3b8",fontSize:"6",textAnchor:"middle",fontFamily:"monospace",children:["K=",s.k]})]},s.k)})]})}),e.jsxs("div",{className:"text-[10px] text-slate-400 mt-2 text-center",children:["The sharp elbow bend occurs at ",e.jsx("strong",{className:"text-pink-400 font-mono",children:"K = 3"}),"."]})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(V,{className:"w-4 h-4 text-amber-400"}),"2D Cluster Space & Centroid Voronoi Partitions"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"◆ Centroids | ● Student Samples"})]}),e.jsx("div",{className:"bg-slate-950 rounded-lg p-4 border border-slate-800 flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 100 100",className:"w-full h-[320px]",children:[e.jsx("line",{x1:"5",y1:"5",x2:"5",y2:"95",stroke:"#1e293b",strokeWidth:"0.5"}),e.jsx("line",{x1:"5",y1:"95",x2:"95",y2:"95",stroke:"#1e293b",strokeWidth:"0.5"}),w.map(s=>{const l=k[s.cluster];return e.jsx("line",{x1:s.x,y1:100-s.y,x2:l.x,y2:100-l.y,stroke:X[s.cluster],strokeWidth:"0.5",strokeDasharray:"1.5 1.5",strokeOpacity:"0.7"},s.id)}),w.map(s=>e.jsxs("g",{children:[e.jsx("circle",{cx:s.x,cy:100-s.y,r:"2.2",fill:X[s.cluster]}),e.jsx("text",{x:s.x+2,y:100-s.y+1,fill:"#94a3b8",fontSize:"2.4",fontFamily:"monospace",children:s.name})]},s.id)),k.map((s,l)=>e.jsxs("g",{children:[e.jsx("polygon",{points:`${s.x},${100-s.y-3} ${s.x+3},${100-s.y} ${s.x},${100-s.y+3} ${s.x-3},${100-s.y}`,fill:X[l],stroke:"#fff",strokeWidth:"0.8"}),e.jsxs("text",{x:s.x,y:100-s.y-4,fill:"#fff",fontSize:"3",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:["C",l]})]},l))]})}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-2 text-center",children:["Diamonds represent mathematically optimized cluster centroids (",e.jsx("code",{className:"text-amber-300 font-mono",children:"cluster_centers_"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Unsupervised Discovery:"}),"K-Means never received any target labels (",e.jsx("code",{className:"text-amber-300 font-mono",children:"y"}),")! It uncovered the 3 student clusters (Foundational, Moderate, Advanced) purely through spatial proximity and coordinate variance minimization."]})]})]})}),i==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:p.map((s,l)=>e.jsx("button",{onClick:()=>L(l),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${g===l?"bg-amber-600 text-white shadow-md shadow-amber-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:s.name},l))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:p[g].name}),e.jsx("button",{onClick:()=>M(p[g].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors",children:T?e.jsxs(e.Fragment,{children:[e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:p[g].code})]})]}),i==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(z,{className:"w-5 h-5 text-amber-400"}),"Classroom Revision Notes: KMeans Clustering"]}),e.jsxs("button",{onClick:()=>M(ne),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400",children:[T?e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:ne})]}),i==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(D,{className:"w-5 h-5 text-amber-400"}),"Topic 12 Quiz: K-Means Clustering"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your mastery of WCSS inertia, k-means++ seeding, and elbow curve analysis."})]}),d&&e.jsxs("div",{className:"px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-amber-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[$()," / ",J.length]})]})]}),e.jsx("div",{className:"space-y-6",children:J.map((s,l)=>{u[s.id];const y=u[s.id]===s.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono mt-0.5",children:["Q",l+1]}),e.jsx("span",{children:s.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:s.options.map((x,m)=>{const S=u[s.id]===m;let n="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return d?m===s.correctAnswer?n="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":S&&!y&&(n="bg-rose-500/20 border-rose-500/50 text-rose-200"):S&&(n="bg-amber-500/20 border-amber-500/50 text-amber-200"),e.jsxs("button",{onClick:()=>h(s.id,m),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${n}`,children:[e.jsx("span",{children:x}),d&&m===s.correctAnswer&&e.jsx(A,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},m)})}),d&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-amber-300 block mb-1",children:"Explanation:"}),s.explanation]})]},s.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:d?e.jsxs("button",{onClick:()=>{C({}),_(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(q,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>_(!0),disabled:Object.keys(u).length===0,className:"px-6 py-2.5 bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-amber-600/20",children:"Submit Answers"})})]})})]})]})}const He=Object.freeze(Object.defineProperty({__proto__:null,default:Me},Symbol.toStringTag,{value:"Module"})),$e=`"""\r
Topic 13: Model Evaluation (Classification)\r
Script 1: Accuracy, Precision, Recall, and F1-Score in Scikit-learn\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.metrics import (\r
    accuracy_score,\r
    precision_score,\r
    recall_score,\r
    f1_score,\r
    classification_report\r
)\r
\r
# Ground truth test labels vs Model predictions\r
# 1 = Disease/Fraud Positive, 0 = Healthy/Normal Negative\r
y_true = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])\r
y_pred = np.array([1, 1, 0, 1, 0, 0, 1, 0, 0, 0])\r
\r
# 1. Basic scalar metrics\r
acc = accuracy_score(y_true, y_pred)\r
prec = precision_score(y_true, y_pred)\r
rec = recall_score(y_true, y_pred)\r
f1 = f1_score(y_true, y_pred)\r
\r
print("--- Core Classification Metrics ---")\r
print(f"Accuracy:  {acc:.4f} ({acc*100:.1f}%)")\r
print(f"Precision: {prec:.4f} (TP / (TP + FP) = 3 / (3 + 1))")\r
print(f"Recall:    {rec:.4f} (TP / (TP + FN) = 3 / (3 + 1))")\r
print(f"F1-Score:  {f1:.4f} (Harmonic mean of Precision & Recall)")\r
\r
# 2. Comprehensive text report\r
print("\\n--- Detailed classification_report() ---")\r
print(classification_report(y_true, y_pred, target_names=['Class 0 (Normal)', 'Class 1 (Disease)']))\r
`,Pe=`"""\r
Topic 13: Model Evaluation (Classification)\r
Script 2: Confusion Matrix Calculation and Structure\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn.metrics import confusion_matrix\r
\r
# True targets vs Predictions\r
y_true = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])\r
y_pred = np.array([1, 1, 0, 1, 0, 0, 1, 0, 0, 0])\r
\r
# Compute 2x2 confusion matrix\r
cm = confusion_matrix(y_true, y_pred)\r
\r
print("--- Raw 2x2 Confusion Matrix Array ---")\r
print(cm)\r
\r
# Unpack 2x2 confusion matrix components\r
tn, fp, fn, tp = cm.ravel()\r
\r
print("\\n--- Confusion Matrix Elements Breakdown ---")\r
print(f"True Negatives (TN):  {tn} (Correctly classified as 0)")\r
print(f"False Positives (FP): {fp} (Type I Error: Predicted 1, actually 0)")\r
print(f"False Negatives (FN): {fn} (Type II Error: Missed positive, actually 1)")\r
print(f"True Positives (TP):  {tp} (Correctly classified as 1)")\r
\r
# Format into neat Pandas DataFrame with readable labels\r
cm_df = pd.DataFrame(\r
    cm,\r
    index=['Actual: Negative (0)', 'Actual: Positive (1)'],\r
    columns=['Predicted: Negative (0)', 'Predicted: Positive (1)']\r
)\r
print("\\n--- Formatted Matrix ---")\r
print(cm_df)\r
`,Ie=`"""\r
Topic 13: Model Evaluation (Classification)\r
Script 3: Multi-class Evaluation & Macro vs Weighted Averaging\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.metrics import classification_report, f1_score\r
\r
# 3-Class problem: 0 = Distinction, 1 = First Class, 2 = Pass\r
# Notice severe class imbalance: Class 0 is rare (2 samples), Class 2 is common (10 samples)\r
y_true = np.array([0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2])\r
y_pred = np.array([0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2])\r
\r
target_names = ['Distinction (0)', 'First Class (1)', 'Pass (2)']\r
\r
print("--- Multi-Class Classification Report ---")\r
print(classification_report(y_true, y_pred, target_names=target_names))\r
\r
# Compare Averaging Methods:\r
# Macro: Unweighted arithmetic mean across classes (treats small classes equally)\r
# Weighted: Calculates metrics for each label, and finds their average weighted by support (sample count)\r
f1_macro = f1_score(y_true, y_pred, average='macro')\r
f1_weighted = f1_score(y_true, y_pred, average='weighted')\r
\r
print("--- F1-Score Averaging Comparison ---")\r
print(f"F1 (Macro average):    {f1_macro:.4f} (Heavily penalizes poor performance on rare classes)")\r
print(f"F1 (Weighted average): {f1_weighted:.4f} (Dominated by large majority classes)")\r
`,ie=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 13 - CLASSIFICATION MODEL EVALUATION\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. THE 2x2 CONFUSION MATRIX\r
--------------------------------------------------------------------------------\r
A contingency table summarizing the alignment between ground truth and predicted labels:\r
\r
                      PREDICTED NEGATIVE (0)    PREDICTED POSITIVE (1)\r
ACTUAL NEGATIVE (0):  True Negative (TN)        False Positive (FP - Type I Error)\r
ACTUAL POSITIVE (1):  False Negative (FN - Type II) True Positive (TP)\r
\r
2. CORE CLASSIFICATION METRICS & FORMULAS\r
--------------------------------------------------------------------------------\r
A. Accuracy:\r
   $\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}$\r
   - Misleading in imbalanced datasets! (e.g. 99% accuracy by predicting all negative on rare disease).\r
\r
B. Precision (Positive Predictive Value):\r
   $\\text{Precision} = \\frac{TP}{TP + FP}$\r
   - Question answered: "Out of all instances predicted as Positive, how many were actually Positive?"\r
   - High Precision priority: Spam detection (don't mark important emails as spam).\r
\r
C. Recall / Sensitivity (True Positive Rate):\r
   $\\text{Recall} = \\frac{TP}{TP + FN}$\r
   - Question answered: "Out of all actual Positive instances, how many did the model catch?"\r
   - High Recall priority: Cancer detection / Fraud detection (don't miss any diseased patients!).\r
\r
D. F1-Score:\r
   $F1 = 2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}} = \\frac{2 \\cdot TP}{2 \\cdot TP + FP + FN}$\r
   - Harmonic mean balancing Precision and Recall.\r
\r
3. MACRO VS WEIGHTED AVERAGING IN MULTI-CLASS REPORTS\r
--------------------------------------------------------------------------------\r
- \`macro avg\`: Computes the metric for each class independently and takes the simple arithmetic average. Gives EQUAL weight to rare classes!\r
- \`weighted avg\`: Computes the metric for each class and weights each score by its \`support\` (number of true instances). Majority classes dominate.\r
\r
4. BARRACKPORE CLASSROOM RULES (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
- Never evaluate imbalanced medical or fraud models on \`accuracy_score\` alone!\r
- Always inspect \`confusion_matrix(y_true, y_pred)\` and \`classification_report(y_true, y_pred)\`.\r
================================================================================\r
`,te=[{id:1,question:"Why is `accuracy_score` often dangerously misleading on highly imbalanced datasets (e.g., 99% healthy patients, 1% cancer patients)?",options:["Because Python roundoff errors zero out accuracy values","Because a naive model that predicts 'Healthy' for 100% of cases achieves 99% accuracy while catching 0% of cancer cases","Because Scikit-learn throws an error if accuracy exceeds 95%","Because accuracy cannot be computed for binary outcomes"],correctAnswer:1,explanation:"In severely imbalanced scenarios, a dummy baseline model that always predicts the majority class achieves high raw accuracy despite failing completely on the minority target of interest."},{id:2,question:"In a medical tumor diagnosis scenario where missing a malignant cancer case (False Negative) has catastrophic consequences, which metric should be maximized?",options:["Precision","Recall (Sensitivity)","Specificity","Accuracy"],correctAnswer:1,explanation:"Recall measures $TP / (TP + FN)$. Maximizing Recall minimizes False Negatives ($FN$), ensuring as few cancer cases as possible slip through undetected."},{id:3,question:"What is the mathematical formulation of the F1-Score?",options:["Arithmetic mean: (Precision + Recall) / 2","Harmonic mean: 2 * (Precision * Recall) / (Precision + Recall)","Geometric mean: sqrt(Precision * Recall)","Absolute difference: |Precision - Recall|"],correctAnswer:1,explanation:"The F1-score is the harmonic mean of Precision and Recall, which penalizes extreme imbalances between the two metrics much more heavily than a simple arithmetic average."},{id:4,question:"In `classification_report`, how does `macro avg` differ from `weighted avg`?",options:["Macro average takes the simple unweighted arithmetic mean across all classes (treating rare classes with equal importance), whereas weighted average weights each class by its support","Macro average only includes binary classes, whereas weighted includes multiclass","Weighted average only computes Precision, while macro computes Recall","Macro average ignores True Positives"],correctAnswer:0,explanation:"`macro avg` treats all classes equally regardless of sample counts, making it great for detecting poor performance on minority classes. `weighted avg` weights each class by its frequency (support)."}],Re=[{id:"medical",name:"Medical Cancer Screening (High Recall Priority)",desc:"Crucial to catch every tumor; False Negatives are catastrophic.",tp:45,fp:15,fn:2,tn:138},{id:"spam",name:"Email Spam Filter (High Precision Priority)",desc:"Crucial to avoid filtering legitimate emails; False Positives are catastrophic.",tp:80,fp:2,fn:18,tn:200},{id:"imbalanced",name:"Severe Fraud Imbalance (Accuracy Trap)",desc:"99% Legit, 1% Fraud. Shows why raw accuracy is deceptive.",tp:2,fp:1,fn:8,tn:989},{id:"balanced",name:"Standard Balanced Student Evaluation",desc:"Even distribution of Pass and Fail instances.",tp:45,fp:5,fn:5,tn:45}];function Fe(){const[i,f]=o.useState("interactive"),[g,L]=o.useState(0),[T,E]=o.useState(!1),[c,F]=o.useState(45),[b,B]=o.useState(15),[u,C]=o.useState(2),[d,_]=o.useState(138),[p,M]=o.useState({}),[h,$]=o.useState(!1),j=[{name:"01_classification_metrics_basics.py",code:$e},{name:"02_confusion_matrix_and_display.py",code:Pe},{name:"03_precision_recall_f1_tradeoff.py",code:Ie}],k=a=>{navigator.clipboard.writeText(a),E(!0),setTimeout(()=>E(!1),2e3)},w=(a,v)=>{h||M(P=>({...P,[a]:v}))},R=()=>{let a=0;return te.forEach(v=>{p[v.id]===v.correctAnswer&&a++}),a},s=a=>{F(a.tp),B(a.fp),C(a.fn),_(a.tn)},l=c+b+u+d||1,y=(c+d)/l,x=c+b>0?c/(c+b):0,m=c+u>0?c/(c+u):0,S=d+b>0?d/(d+b):0,n=x+m>0?2*x*m/(x+m):0;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400 border border-emerald-500/30",children:e.jsx(he,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:"Topic 13 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.metrics"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Model Evaluation: Confusion Matrix & Classification Metrics"})]})]}),e.jsx("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:"Master the complete taxonomy of classification performance. Move beyond deceptive accuracy to evaluate Precision, Recall, F1-Score, Type I vs Type II errors, and macro vs weighted averages."})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>f("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="interactive"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Metrics & Matrix Studio"]}),e.jsxs("button",{onClick:()=>f("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="code"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Q,{className:"w-4 h-4"}),"Python Code Lab (",j.length,")"]}),e.jsxs("button",{onClick:()=>f("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="notes"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>f("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="quiz"?"border-emerald-400 text-emerald-400 bg-emerald-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(D,{className:"w-4 h-4"}),"Knowledge Check"]})]}),i==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:Re.map(a=>e.jsxs("button",{onClick:()=>s(a),className:"p-3.5 rounded-xl border bg-slate-900/60 border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 text-left transition-all",children:[e.jsx("div",{className:"font-semibold text-slate-200 text-xs",children:a.name}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:a.desc})]},a.id))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsx("div",{className:"lg:col-span-6 space-y-4",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(be,{className:"w-4 h-4 text-emerald-400"}),"Interactive 2x2 Confusion Matrix"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Total: ",l," samples"]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 mb-4",children:[e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"True Negative (TN)"}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:d})]}),e.jsx("div",{className:"text-[10px] text-slate-400",children:"Actual: 0, Pred: 0"}),e.jsx("input",{type:"range",min:"0",max:"200",value:d,onChange:a=>_(Number(a.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-amber-500/30 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"False Positive (FP)"}),e.jsx("span",{className:"font-mono text-amber-400 font-bold",children:b})]}),e.jsx("div",{className:"text-[10px] text-slate-400",children:"Type I Error: Actual 0, Pred 1"}),e.jsx("input",{type:"range",min:"0",max:"100",value:b,onChange:a=>B(Number(a.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-rose-500/30 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"font-bold text-rose-300",children:"False Negative (FN)"}),e.jsx("span",{className:"font-mono text-rose-400 font-bold",children:u})]}),e.jsx("div",{className:"text-[10px] text-slate-400",children:"Type II Error: Actual 1, Pred 0"}),e.jsx("input",{type:"range",min:"0",max:"100",value:u,onChange:a=>C(Number(a.target.value)),className:"w-full accent-rose-400 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"True Positive (TP)"}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:c})]}),e.jsx("div",{className:"text-[10px] text-slate-400",children:"Actual: 1, Pred 1"}),e.jsx("input",{type:"range",min:"0",max:"200",value:c,onChange:a=>F(Number(a.target.value)),className:"w-full accent-emerald-400 cursor-pointer"})]})]})]})}),e.jsx("div",{className:"lg:col-span-6 space-y-4",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(V,{className:"w-4 h-4 text-emerald-400"}),"Live Computed Metric Indicators"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 mb-4",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"text-xs text-slate-400 flex justify-between",children:[e.jsx("span",{children:"Accuracy"}),e.jsxs("span",{className:"font-mono text-emerald-400 font-bold",children:[(y*100).toFixed(1),"%"]})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono",children:"(TP+TN) / Total"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"text-xs text-slate-400 flex justify-between",children:[e.jsx("span",{children:"Precision"}),e.jsxs("span",{className:"font-mono text-sky-400 font-bold",children:[(x*100).toFixed(1),"%"]})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono",children:"TP / (TP + FP)"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"text-xs text-slate-400 flex justify-between",children:[e.jsx("span",{children:"Recall (Sensitivity)"}),e.jsxs("span",{className:"font-mono text-pink-400 font-bold",children:[(m*100).toFixed(1),"%"]})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono",children:"TP / (TP + FN)"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"text-xs text-slate-400 flex justify-between",children:[e.jsx("span",{children:"F1-Score"}),e.jsxs("span",{className:"font-mono text-amber-400 font-bold",children:[(n*100).toFixed(1),"%"]})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono",children:"2 * (P*R) / (P+R)"})]})]}),e.jsxs("div",{className:"bg-slate-950 rounded-lg p-3 border border-slate-800 font-mono text-xs text-slate-300",children:[e.jsx("div",{className:"text-slate-400 mb-2 font-semibold",children:"sklearn.metrics.classification_report Output:"}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between border-b border-slate-900 pb-1 text-slate-500",children:[e.jsx("span",{children:"Class"}),e.jsx("span",{children:"Precision"}),e.jsx("span",{children:"Recall"}),e.jsx("span",{children:"F1-score"}),e.jsx("span",{children:"Support"})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-200",children:"Class 0 (Neg)"}),e.jsx("span",{children:S.toFixed(2)}),e.jsx("span",{children:(d/(d+b||1)).toFixed(2)}),e.jsx("span",{children:(2*S*(d/(d+b||1))/(S+d/(d+b||1)||1)).toFixed(2)}),e.jsx("span",{children:d+b})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-200",children:"Class 1 (Pos)"}),e.jsx("span",{children:x.toFixed(2)}),e.jsx("span",{children:m.toFixed(2)}),e.jsx("span",{children:n.toFixed(2)}),e.jsx("span",{children:c+u})]})]})]})]})})]})]}),i==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:j.map((a,v)=>e.jsx("button",{onClick:()=>L(v),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${g===v?"bg-emerald-600 text-white shadow-md shadow-emerald-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:a.name},v))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:j[g].name}),e.jsx("button",{onClick:()=>k(j[g].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors",children:T?e.jsxs(e.Fragment,{children:[e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:j[g].code})]})]}),i==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(z,{className:"w-5 h-5 text-emerald-400"}),"Classroom Revision Notes: Classification Evaluation"]}),e.jsxs("button",{onClick:()=>k(ie),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400",children:[T?e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:ie})]}),i==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(D,{className:"w-5 h-5 text-emerald-400"}),"Topic 13 Quiz: Classification Metrics"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate your knowledge of Confusion Matrices, Precision, Recall, and F1-Scores."})]}),h&&e.jsxs("div",{className:"px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-emerald-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[R()," / ",te.length]})]})]}),e.jsx("div",{className:"space-y-6",children:te.map((a,v)=>{p[a.id];const P=p[a.id]===a.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono mt-0.5",children:["Q",v+1]}),e.jsx("span",{children:a.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:a.options.map((t,r)=>{const N=p[a.id]===r;let O="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return h?r===a.correctAnswer?O="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":N&&!P&&(O="bg-rose-500/20 border-rose-500/50 text-rose-200"):N&&(O="bg-emerald-500/20 border-emerald-500/50 text-emerald-200"),e.jsxs("button",{onClick:()=>w(a.id,r),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${O}`,children:[e.jsx("span",{children:t}),h&&r===a.correctAnswer&&e.jsx(A,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},r)})}),h&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-emerald-300 block mb-1",children:"Explanation:"}),a.explanation]})]},a.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:h?e.jsxs("button",{onClick:()=>{M({}),$(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(q,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>$(!0),disabled:Object.keys(p).length===0,className:"px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-emerald-600/20",children:"Submit Answers"})})]})})]})]})}const We=Object.freeze(Object.defineProperty({__proto__:null,default:Fe},Symbol.toStringTag,{value:"Module"})),Be=`"""\r
Topic 14: Regression Metrics\r
Script 1: Computing MAE, MSE, RMSE, and R2 in Scikit-learn\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.metrics import (\r
    mean_absolute_error,\r
    mean_squared_error,\r
    r2_score,\r
    mean_absolute_percentage_error\r
)\r
\r
# True student exam scores vs Model predicted scores\r
y_true = np.array([50.0, 75.0, 90.0, 40.0, 60.0])\r
y_pred = np.array([52.0, 70.0, 95.0, 35.0, 64.0])\r
\r
# 1. Mean Absolute Error (MAE)\r
mae = mean_absolute_error(y_true, y_pred)\r
\r
# 2. Mean Squared Error (MSE)\r
mse = mean_squared_error(y_true, y_pred)\r
\r
# 3. Root Mean Squared Error (RMSE)\r
rmse = np.sqrt(mse) # or mean_squared_error(y_true, y_pred, squared=False) in older sklearn\r
\r
# 4. R-squared (R2 Score)\r
r2 = r2_score(y_true, y_pred)\r
\r
# 5. MAPE (Mean Absolute Percentage Error)\r
mape = mean_absolute_percentage_error(y_true, y_pred)\r
\r
print("--- Regression Metrics Evaluation ---")\r
print(f"Mean Absolute Error (MAE):           {mae:.2f} marks (Average deviation)")\r
print(f"Mean Squared Error (MSE):            {mse:.2f} marks^2 (Penalizes larger errors)")\r
print(f"Root Mean Squared Error (RMSE):      {rmse:.2f} marks (Original physical unit)")\r
print(f"R-squared Score (R2):                {r2:.4f} ({r2*100:.1f}% variance explained)")\r
print(f"Mean Absolute Percentage Error (MAPE): {mape*100:.2f}%")\r
`,Oe=`"""\r
Topic 14: Regression Metrics\r
Script 2: Demystifying R2 Score & How R2 Can Be Negative\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.metrics import r2_score\r
\r
y_true = np.array([10.0, 20.0, 30.0, 40.0, 50.0])\r
y_mean = np.mean(y_true) # 30.0\r
\r
# 1. Baseline Model: Predicts mean value (y_mean) for everything\r
y_pred_baseline = np.full_like(y_true, y_mean)\r
r2_baseline = r2_score(y_true, y_pred_baseline)\r
print("1. Baseline Mean Predictor:")\r
print(f"R2 Score = {r2_baseline:.4f} (By definition, predicting the mean yields R2 = 0.0)")\r
\r
# 2. Good Model: Close to true values\r
y_pred_good = np.array([11.0, 19.0, 31.0, 39.0, 51.0])\r
r2_good = r2_score(y_true, y_pred_good)\r
print("\\n2. Good Model:")\r
print(f"R2 Score = {r2_good:.4f} (Explains {r2_good*100:.1f}% of target variance)")\r
\r
# 3. Terribly Pathological Model: Worse than predicting the mean!\r
y_pred_terrible = np.array([100.0, -50.0, 200.0, -100.0, 300.0])\r
r2_terrible = r2_score(y_true, y_pred_terrible)\r
print("\\n3. Terribly Overfitted / Broken Model:")\r
print(f"R2 Score = {r2_terrible:.4f} (Negative! Worse than a horizontal mean line)")\r
`,ze=`"""\r
Topic 14: Regression Metrics\r
Script 3: Outlier Sensitivity: MAE vs MSE & Huber Loss\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.metrics import mean_absolute_error, mean_squared_error\r
\r
# Normal dataset predictions\r
y_true_clean = np.array([10, 20, 30, 40, 50])\r
y_pred_clean = np.array([12, 19, 31, 38, 52])\r
\r
mae_clean = mean_absolute_error(y_true_clean, y_pred_clean)\r
mse_clean = mean_squared_error(y_true_clean, y_pred_clean)\r
\r
print("--- Clean Dataset (Residuals ≈ ±2) ---")\r
print(f"MAE: {mae_clean:.2f} | MSE: {mse_clean:.2f} | RMSE: {np.sqrt(mse_clean):.2f}")\r
\r
# Single extreme prediction outlier (e.g. predicting 150 instead of 50)\r
y_pred_outlier = np.array([12, 19, 31, 38, 150]) # residual on last point is 100!\r
\r
mae_outlier = mean_absolute_error(y_true_clean, y_pred_outlier)\r
mse_outlier = mean_squared_error(y_true_clean, y_pred_outlier)\r
\r
print("\\n--- Dataset with Single Outlier Error (100 error on 1 sample) ---")\r
print(f"MAE: {mae_outlier:.2f} (Increased by {(mae_outlier/mae_clean):.1f}x)")\r
print(f"MSE: {mse_outlier:.2f} (Exploded by {(mse_outlier/mse_clean):.1f}x because 100^2 = 10,000!)")\r
print(f"RMSE: {np.sqrt(mse_outlier):.2f}")\r
`,le=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 14 - REGRESSION METRICS\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. MEAN ABSOLUTE ERROR (MAE)\r
--------------------------------------------------------------------------------\r
Formula:\r
    $\\text{MAE} = \\frac{1}{N} \\sum_{i=1}^N |y_i - \\hat{y}_i|$\r
- Represents the average magnitude of absolute error residuals.\r
- Same physical unit as target variable $y$ (e.g. ₹ Rupees, °C Temperature).\r
- Robust to outliers (linear penalty).\r
\r
2. MEAN SQUARED ERROR (MSE) & ROOT MEAN SQUARED ERROR (RMSE)\r
--------------------------------------------------------------------------------\r
A. MSE:\r
    $\\text{MSE} = \\frac{1}{N} \\sum_{i=1}^N (y_i - \\hat{y}_i)^2$\r
- Heavily penalizes large errors because residuals are squared ($e_i^2$).\r
- Unit is squared (e.g. $\\text{INR}^2$), which is non-intuitive for non-technical stakeholders.\r
\r
B. RMSE:\r
    $\\text{RMSE} = \\sqrt{\\text{MSE}}$\r
- Brings unit back to the original physical target scale while preserving the heavy quadratic penalty on large outliers.\r
\r
3. R-SQUARED ($R^2$ - COEFFICIENT OF DETERMINATION)\r
--------------------------------------------------------------------------------\r
Formula:\r
    $R^2 = 1 - \\frac{\\text{SS}_{\\text{res}}}{\\text{SS}_{\\text{tot}}} = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}$\r
\r
Interpretation:\r
- $R^2 = 1.0$: Perfect predictions; model explains 100% of target variance.\r
- $R^2 = 0.0$: The model performs exactly as well as predicting the constant mean $\\bar{y}$.\r
- $R^2 < 0.0$ (Negative): The model performs WORSE than a constant horizontal mean baseline! (Common with severe overfitting on test data).\r
\r
4. METRICS COMPARISON CHEAT SHEET\r
--------------------------------------------------------------------------------\r
| Metric | Formula | Units | Outlier Penalty | Target Use Case |\r
|---|---|---|---|---|\r
| \`mean_absolute_error\` | $(1/N)\\sum \\|y-\\hat{y}\\|$ | Original ($y$) | Linear (Robust) | Business KPI reporting, noisy data |\r
| \`mean_squared_error\` | $(1/N)\\sum (y-\\hat{y})^2$ | Squared ($y^2$) | Quadratic (Severe) | Mathematical optimization, loss functions |\r
| \`root_mean_squared_error\` | $\\sqrt{\\text{MSE}}$ | Original ($y$) | Quadratic (Severe) | Scientific & engineering accuracy |\r
| \`r2_score\` | $1 - SS_{res}/SS_{tot}$ | Dimensionless | Proportional | Model comparison across different scales |\r
\r
5. BARRACKPORE LAB INSIGHT (Sukanta Hui)\r
--------------------------------------------------------------------------------\r
"If you want to know how many marks/rupees you are off on average, look at MAE. If large errors are dangerous (like rocket trajectory or medicine dosages), optimize RMSE!"\r
================================================================================\r
`,se=[{id:1,question:"What physical unit does Root Mean Squared Error (RMSE) have relative to target variable y?",options:["Dimensionless ratio in [0, 1]","The squared units of y (e.g. dollars squared)","The exact same physical unit as y (e.g. dollars or marks)","Logarithmic decibels"],correctAnswer:2,explanation:"Taking the square root of MSE restores the error metric back to the original physical scale of the target variable $y$, making it directly interpretable while retaining heavy quadratic penalty for large deviations."},{id:2,question:"What does a negative R-squared ($R^2 < 0$) score on a test dataset indicate?",options:["The model has achieved 100% negative correlation with the features","The model performs worse than a naive baseline that simply predicts the constant mean of the target variable","A bug in Python's floating point arithmetic","The dataset contains negative numbers"],correctAnswer:1,explanation:"Because $R^2 = 1 - (SS_{res} / SS_{tot})$, if the residual sum of squares exceeds the total variance from the mean, $R^2$ becomes negative, meaning the model is less accurate than a horizontal line through the dataset mean."},{id:3,question:"Why is Mean Absolute Error (MAE) considered more robust to extreme dataset outliers than Mean Squared Error (MSE)?",options:["Because MAE penalizes residuals linearly ($|e_i|$), whereas MSE squares errors ($e_i^2$), causing extreme outliers to dominate the loss","Because MAE automatically drops the top 5% highest errors","Because MAE is an unsupervised clustering algorithm","Because MAE relies on gradient descent"],correctAnswer:0,explanation:"MSE squares the residuals, meaning an error of 100 contributes $10,000$ to the sum, whereas MAE contributes only $100$. MAE's linear penalty prevents single outliers from exploding the total metric."},{id:4,question:"If a regression model achieves an $R^2$ of 0.85, what does this mathematically represent?",options:["85% of test samples were predicted with 0 error","85% of the total variance in the target variable is explained by the regression model","The model has an 85% probability of passing production tests","The average prediction error is 15%"],correctAnswer:1,explanation:"The coefficient of determination $R^2$ quantifies the proportion of the total target variance ($SS_{tot}$) that is successfully captured and explained by the regression model ($1 - SS_{res}/SS_{tot}$)."}],oe=[{id:1,name:"Debangshu",actual:50,pred:52},{id:2,name:"Susmita",actual:75,pred:70},{id:3,name:"Swadeep",actual:90,pred:95},{id:4,name:"Tuhina",actual:40,pred:35},{id:5,name:"Sachin",actual:60,pred:64}];function De(){const[i,f]=o.useState("interactive"),[g,L]=o.useState(0),[T,E]=o.useState(!1),[c,F]=o.useState(oe),[b,B]=o.useState(!1),[u,C]=o.useState(60),[d,_]=o.useState({}),[p,M]=o.useState(!1),h=[{name:"01_regression_metrics_basics.py",code:Be},{name:"02_r2_score_deepdive_and_negative_r2.py",code:Oe},{name:"03_outlier_impact_mae_vs_mse.py",code:ze}],$=t=>{navigator.clipboard.writeText(t),E(!0),setTimeout(()=>E(!1),2e3)},j=(t,r)=>{p||_(N=>({...N,[t]:r}))},k=()=>{let t=0;return se.forEach(r=>{d[r.id]===r.correctAnswer&&t++}),t},w=c.map(t=>b&&t.id===5?{...t,pred:t.actual+u}:t),R=w.map(t=>t.actual);w.map(t=>t.pred);const s=R.reduce((t,r)=>t+r,0)/R.length,l=w.map(t=>t.actual-t.pred),y=l.map(t=>Math.abs(t)),x=l.map(t=>Math.pow(t,2)),m=y.reduce((t,r)=>t+r,0)/y.length,S=x.reduce((t,r)=>t+r,0)/x.length,n=Math.sqrt(S),a=x.reduce((t,r)=>t+r,0),v=R.reduce((t,r)=>t+Math.pow(r-s,2),0),P=v!==0?1-a/v:0;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-blue-500/20 rounded-xl text-blue-400 border border-blue-500/30",children:e.jsx(fe,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20",children:"Topic 14 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.metrics"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Regression Metrics: MAE, MSE, RMSE & R² Score"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Master the mathematical nuances of regression error functions. Compare linear vs quadratic outlier sensitivity and understand why and when ",e.jsx("code",{className:"text-blue-300 font-mono",children:"r2_score"})," can plunge below zero."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>f("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="interactive"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(W,{className:"w-4 h-4"}),"Regression Metrics Studio"]}),e.jsxs("button",{onClick:()=>f("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="code"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(Q,{className:"w-4 h-4"}),"Python Code Lab (",h.length,")"]}),e.jsxs("button",{onClick:()=>f("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="notes"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(z,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>f("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${i==="quiz"?"border-blue-400 text-blue-400 bg-blue-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(D,{className:"w-4 h-4"}),"Knowledge Check"]})]}),i==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"p-4 bg-slate-900/90 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 mb-1",children:"Mean Absolute Error"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-emerald-400",children:[m.toFixed(2)," ",e.jsx("span",{className:"text-xs text-slate-500 font-sans",children:"marks"})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono mt-1",children:"(1/N) Σ |y - ŷ|"})]}),e.jsxs("div",{className:"p-4 bg-slate-900/90 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 mb-1",children:"Mean Squared Error"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-amber-400",children:[S.toFixed(2)," ",e.jsx("span",{className:"text-xs text-slate-500 font-sans",children:"marks²"})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono mt-1",children:"(1/N) Σ (y - ŷ)²"})]}),e.jsxs("div",{className:"p-4 bg-slate-900/90 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 mb-1",children:"Root Mean Squared Error"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-sky-400",children:[n.toFixed(2)," ",e.jsx("span",{className:"text-xs text-slate-500 font-sans",children:"marks"})]}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono mt-1",children:"√MSE"})]}),e.jsxs("div",{className:"p-4 bg-slate-900/90 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 mb-1",children:"R-squared (R² Score)"}),e.jsx("div",{className:`text-2xl font-bold font-mono ${P>=0?"text-emerald-400":"text-rose-400"}`,children:P.toFixed(3)}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono mt-1",children:"1 - (SS_res / SS_tot)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsx("div",{className:"lg:col-span-6 space-y-4",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(U,{className:"w-4 h-4 text-blue-400"}),"Residual Adjuster"]}),e.jsxs("button",{onClick:()=>F(oe),className:"text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1",children:[e.jsx(q,{className:"w-3.5 h-3.5"}),"Reset"]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-lg border border-slate-800 mb-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-200 flex items-center gap-1.5",children:[e.jsx(ge,{className:"w-3.5 h-3.5 text-amber-400"}),"Inject Massive Error Outlier on Sachin"]}),e.jsx("input",{type:"checkbox",checked:b,onChange:t=>B(t.target.checked),className:"w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700"})]}),b&&e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Outlier Error Offset:"}),e.jsxs("span",{className:"font-mono text-amber-300 font-bold",children:["+",u," marks"]})]}),e.jsx("input",{type:"range",min:"20",max:"100",value:u,onChange:t=>C(Number(t.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5",children:"Student"}),e.jsx("th",{className:"p-2.5",children:"Actual (y)"}),e.jsx("th",{className:"p-2.5",children:"Pred (ŷ)"}),e.jsx("th",{className:"p-2.5 text-emerald-400",children:"|y - ŷ|"}),e.jsx("th",{className:"p-2.5 text-amber-400",children:"(y - ŷ)²"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:w.map(t=>{const r=t.actual-t.pred;return e.jsxs("tr",{className:"hover:bg-slate-800/40",children:[e.jsx("td",{className:"p-2.5 font-sans font-medium text-slate-200",children:t.name}),e.jsx("td",{className:"p-2.5 text-slate-300",children:t.actual}),e.jsx("td",{className:"p-2.5 text-blue-300 font-bold",children:t.pred}),e.jsx("td",{className:"p-2.5 text-emerald-400",children:Math.abs(r)}),e.jsx("td",{className:"p-2.5 text-amber-400",children:Math.pow(r,2)})]},t.id)})})]})})]})}),e.jsx("div",{className:"lg:col-span-6 space-y-4",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-3",children:[e.jsx(V,{className:"w-4 h-4 text-blue-400"}),"Metrics Behavior Analysis"]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-400",children:"Total SS_res (Squared Error Sum):"}),e.jsx("span",{className:"font-mono text-amber-400 font-bold",children:a.toFixed(1)})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-400",children:"Total SS_tot (Variance from Mean):"}),e.jsx("span",{className:"font-mono text-sky-400 font-bold",children:v.toFixed(1)})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-900 flex justify-between items-center font-bold",children:[e.jsxs("span",{className:"text-slate-200",children:["R² = 1 - (",a.toFixed(0)," / ",v.toFixed(0),"):"]}),e.jsx("span",{className:`font-mono text-sm ${P>=0?"text-emerald-300":"text-rose-400"}`,children:P.toFixed(3)})]})]}),b&&e.jsxs("div",{className:"mt-4 p-3.5 bg-amber-500/15 border border-amber-500/30 rounded-lg text-xs text-amber-200 leading-relaxed",children:[e.jsx("strong",{className:"block mb-0.5",children:"⚠️ Outlier Effect Observed:"}),"Because the error on Sachin is squared (",u,"² = ",u*u,"), MSE and RMSE explode dramatically, while MAE increases only linearly. This demonstrates why MAE is robust against corrupt sensor spikes."]}),P<0&&e.jsxs("div",{className:"mt-4 p-3.5 bg-rose-500/15 border border-rose-500/30 rounded-lg text-xs text-rose-200 leading-relaxed",children:[e.jsx("strong",{className:"block mb-0.5",children:"🚨 Negative R² Warning:"}),"The model is performing worse than simply predicting the dataset mean (SS_res > SS_tot). In production, replacing this model with a dummy mean line would improve performance!"]})]})})]})]}),i==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:h.map((t,r)=>e.jsx("button",{onClick:()=>L(r),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${g===r?"bg-blue-600 text-white shadow-md shadow-blue-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},r))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:h[g].name}),e.jsx("button",{onClick:()=>$(h[g].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors",children:T?e.jsxs(e.Fragment,{children:[e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:h[g].code})]})]}),i==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(z,{className:"w-5 h-5 text-blue-400"}),"Classroom Revision Notes: Regression Metrics"]}),e.jsxs("button",{onClick:()=>$(le),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400",children:[T?e.jsx(A,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:le})]}),i==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(D,{className:"w-5 h-5 text-blue-400"}),"Topic 14 Quiz: Regression Metrics"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Assess your mastery of MAE, MSE, RMSE, and the R² coefficient of determination."})]}),p&&e.jsxs("div",{className:"px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-blue-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[k()," / ",se.length]})]})]}),e.jsx("div",{className:"space-y-6",children:se.map((t,r)=>{d[t.id];const N=d[t.id]===t.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono mt-0.5",children:["Q",r+1]}),e.jsx("span",{children:t.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:t.options.map((O,I)=>{const H=d[t.id]===I;let K="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return p?I===t.correctAnswer?K="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":H&&!N&&(K="bg-rose-500/20 border-rose-500/50 text-rose-200"):H&&(K="bg-blue-500/20 border-blue-500/50 text-blue-200"),e.jsxs("button",{onClick:()=>j(t.id,I),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${K}`,children:[e.jsx("span",{children:O}),p&&I===t.correctAnswer&&e.jsx(A,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},I)})}),p&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-blue-300 block mb-1",children:"Explanation:"}),t.explanation]})]},t.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:p?e.jsxs("button",{onClick:()=>{_({}),M(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(q,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>M(!0),disabled:Object.keys(d).length===0,className:"px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-blue-600/20",children:"Submit Answers"})})]})})]})]})}const Qe=Object.freeze(Object.defineProperty({__proto__:null,default:De},Symbol.toStringTag,{value:"Module"}));export{Ke as T,qe as a,He as b,We as c,Qe as d};
