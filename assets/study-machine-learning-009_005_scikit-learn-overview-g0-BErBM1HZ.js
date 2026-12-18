import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{a4 as fe,q as Q,h as se,cu as ee,g as F,i as H,l as R,u as L,p as I,C as M,ba as ge,x as ye,bE as je,bn as Y,j as pe,y as ue,P as Ne,_ as _e,K as te,az as ve,c1 as Se,f as we,aa as ke,k as Ce,bb as Te}from"./vendor-icons-DglONwLN.js";const Ae=`"""\r
01_intro_sklearn_ecosystem.py\r
Title: Introduction to Scikit-learn (sklearn) Machine Learning Ecosystem\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
"""\r
\r
import sklearn\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Overview Lab 01: Core Philosophy & Ecosystem")\r
    print("   Instructor: Sukanta Hui | Location: Barrackpore")\r
    print("=" * 65)\r
\r
    print(f"\\n📦 Scikit-learn Version: {sklearn.__version__}")\r
    print("\\n🏛️ The 6 Pillars of Scikit-Learn:")\r
    print(" 1. Classification  : LogisticRegression, SVM, DecisionTrees, RandomForest, KNN")\r
    print(" 2. Regression      : LinearRegression, Ridge, Lasso, SVR, GradientBoosting")\r
    print(" 3. Clustering      : KMeans, DBSCAN, AgglomerativeClustering, SpectralClustering")\r
    print(" 4. Dimensionality  : PCA, TruncatedSVD, FastICA, t-SNE")\r
    print(" 5. Model Selection : train_test_split, cross_val_score, GridSearchCV")\r
    print(" 6. Preprocessing   : StandardScaler, MinMaxScaler, OneHotEncoder, SimpleImputer")\r
\r
    print("\\n💡 Core Design Principle: Consistent, Uniform API across all algorithms!")\r
    print("   • Estimator.fit(X, y)        -> Train model on data")\r
    print("   • Estimator.predict(X_test)  -> Predict target labels")\r
    print("   • Estimator.score(X, y)      -> Compute accuracy / R² evaluation")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ie=`"""\r
02_first_classifier_demo.py\r
Title: Your Very First Scikit-Learn Classification Model\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
from sklearn.datasets import load_iris\r
from sklearn.model_selection import train_test_split\r
from sklearn.neighbors import KNeighborsClassifier\r
from sklearn.metrics import accuracy_score\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 02: End-to-End Iris Flower Classification in 5 Lines")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # 1. Load built-in toy dataset\r
    iris = load_iris()\r
    X, y = iris.data, iris.target\r
    print(f"\\nDataset shape: Features X={X.shape}, Target y={y.shape}")\r
    print(f"Target classes: {iris.target_names}")\r
\r
    # 2. Split dataset into 80% train and 20% test\r
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\r
\r
    # 3. Instantiate Estimator\r
    clf = KNeighborsClassifier(n_neighbors=3)\r
\r
    # 4. Fit / Train the model\r
    clf.fit(X_train, y_train)\r
\r
    # 5. Predict and Evaluate\r
    y_pred = clf.predict(X_test)\r
    acc = accuracy_score(y_test, y_pred)\r
    \r
    print(f"\\n🎯 Test Set Classification Accuracy: {acc * 100:.2f}%")\r
    print("✓ Model successfully learned decision boundaries!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Pe=`"""\r
03_sklearn_architecture.py\r
Title: Unified Object-Oriented Interfaces in Scikit-Learn\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 03: The 3 Core Object Interfaces")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Mahima")\r
    print("=" * 65)\r
\r
    print("""\r
    ┌─────────────────────────────────────────────────────────────┐\r
    │ 1. ESTIMATORS (State Estimation & Learning)                 │\r
    │    • Instantiated with hyper-parameters: model = Model(C=1) │\r
    │    • Methods: model.fit(X, y)                               │\r
    │    • Stores learned state with trailing underscore (e.g.    │\r
    │      coef_, intercept_, classes_, feature_importances_)     │\r
    ├─────────────────────────────────────────────────────────────┤\r
    │ 2. TRANSFORMERS (Feature Preprocessing & Filtering)         │\r
    │    • Methods: transform.fit(X), transform.transform(X)      │\r
    │    • Convenience: transform.fit_transform(X)               │\r
    │    • Examples: StandardScaler, OneHotEncoder, PCA           │\r
    ├─────────────────────────────────────────────────────────────┤\r
    │ 3. PREDICTORS (Inference & Scoring)                         │\r
    │    • Methods: model.predict(X_new), predict_proba(X_new)    │\r
    │    • Evaluation: model.score(X, y)                          │\r
    └─────────────────────────────────────────────────────────────┘\r
    """)\r
    print("✓ Consistent object-oriented design makes algorithm experimentation effortless!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ne=`================================================================================\r
SCIKIT-LEARN OVERVIEW: TOPIC 0 - INTRODUCTION TO SCIKIT-LEARN\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SCIKIT-LEARN?\r
--------------------------------------------------------------------------------\r
- Scikit-learn (imported as \`sklearn\`) is the premier Python library for classical \r
  Machine Learning, data preprocessing, model selection, and evaluation.\r
- Built on top of NumPy, SciPy, and Matplotlib.\r
- Focuses on structured/tabular data with efficient implementations written in Cython & C.\r
\r
2. THE 6 MAJOR FUNCTIONAL DOMAINS:\r
--------------------------------------------------------------------------------\r
1. Classification: Predicting discrete categorical labels (Spam vs Ham, Disease status).\r
2. Regression: Predicting continuous numerical values (House price, Salary, Temperature).\r
3. Clustering: Unsupervised grouping of similar data points (Customer segmentation).\r
4. Dimensionality Reduction: Reducing feature space while retaining variance (PCA, t-SNE).\r
5. Model Selection: Hyperparameter tuning and validation (GridSearchCV, Cross-validation).\r
6. Preprocessing: Feature extraction, scaling, encoding, and imputation.\r
\r
3. THE CORE API PHILOSOPHY:\r
--------------------------------------------------------------------------------\r
- Consistency: All algorithms share a common interface (\`fit\`, \`predict\`, \`transform\`, \`score\`).\r
- Inspection: Parameters learned during training end with a trailing underscore (e.g. \`coef_\`, \`intercept_\`, \`classes_\`).\r
- Non-proliferation of classes: Standard NumPy arrays and Pandas DataFrames are used directly.\r
- Sensible Defaults: Provides robust baseline default hyperparameters.\r
`,K=[{id:1,question:"Which of the following is NOT one of the 6 core pillars of Scikit-learn?",options:["Classification","Clustering","Deep Convolutional GPU Neural Network Architectures (like PyTorch)","Dimensionality Reduction"],correctAnswer:2,explanation:"Scikit-learn is designed for classical machine learning and tabular algorithms. Deep GPU neural networks are handled by PyTorch or TensorFlow."},{id:2,question:"In Scikit-learn, what universal method is called on an Estimator to learn/train on dataset (X, y)?",options:["estimator.train(X, y)","estimator.fit(X, y)","estimator.learn(X, y)","estimator.optimize(X, y)"],correctAnswer:1,explanation:"`estimator.fit(X, y)` is the universal Scikit-learn method to estimate parameters and train models."},{id:3,question:"How are learned attributes (internal model weights/parameters computed during `.fit()`) named in Scikit-learn?",options:["With a leading dollar sign ($coef)","With a trailing underscore (e.g. coef_, intercept_, classes_)","In ALL_CAPS","Inside a separate JSON file"],correctAnswer:1,explanation:"Scikit-learn convention dictates that all attributes estimated from data during `fit()` end with a trailing underscore (e.g., `model.coef_`)."},{id:4,question:"What is the primary difference between a Transformer and a Predictor in Scikit-learn?",options:["A Transformer has `.transform()` to modify features, while a Predictor has `.predict()` to generate target label inferences","A Transformer only works with text strings","A Predictor cannot use `.fit()`","There is no difference"],correctAnswer:0,explanation:"Transformers (like StandardScaler, PCA) implement `.fit()` and `.transform()` to preprocess feature matrices, while Predictors implement `.fit()` and `.predict()`."}],ae=[{id:"classification",title:"1. Classification",desc:"Predict discrete categorical targets (Spam, Disease, Churn)",icon:fe,color:"#38bdf8",algos:["LogisticRegression","KNN","DecisionTree","RandomForest","SVC"]},{id:"regression",title:"2. Regression",desc:"Predict continuous real-valued targets (Prices, Salaries)",icon:Q,color:"#818cf8",algos:["LinearRegression","Ridge","Lasso","SVR","GradientBoosting"]},{id:"clustering",title:"3. Clustering",desc:"Unsupervised grouping of similar unlabeled observations",icon:se,color:"#34d399",algos:["KMeans","DBSCAN","Agglomerative","Spectral"]},{id:"dimensionality",title:"4. Dimensionality",desc:"Feature compression and variance extraction",icon:ee,color:"#f472b6",algos:["PCA","TruncatedSVD","FastICA","t-SNE"]}];function Ee(){const[l,_]=o.useState("interactive"),[h,X]=o.useState(0),[g,k]=o.useState(!1),[i,O]=o.useState(ae[0]),[m,P]=o.useState(3),[v,T]=o.useState(null),[b,S]=o.useState({}),[p,C]=o.useState(!1),f=[{name:"01_intro_sklearn_ecosystem.py",code:Ae},{name:"02_first_classifier_demo.py",code:Ie},{name:"03_sklearn_architecture.py",code:Pe}],A=s=>{navigator.clipboard.writeText(s),k(!0),setTimeout(()=>k(!1),2e3)},y=(s,t)=>{p||S(d=>({...d,[s]:t}))},a=()=>{let s=0;return K.forEach(t=>{b[t.id]===t.correctAnswer&&s++}),s};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ee,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 0"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Introduction to Scikit-Learn"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"The gold standard Machine Learning library in Python. Explore the 6 functional pillars, uniform Estimator API philosophy, and classical ML architecture."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Architecture Studio",icon:F},{id:"code",label:"Python Code Lab",icon:H},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:L}].map(s=>{const t=s.icon,d=l===s.id;return e.jsxs("button",{onClick:()=>_(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${d?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(t,{className:"w-4 h-4"}),s.label]},s.id)})})]}),l==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(se,{className:"w-4 h-4"}),e.jsx("span",{children:"Scikit-Learn Core Pillars"})]}),e.jsx("div",{className:"space-y-2.5",children:ae.map(s=>e.jsxs("div",{onClick:()=>O(s),className:`p-3.5 rounded-xl border cursor-pointer transition-all ${i.id===s.id?"bg-blue-950/60 border-blue-500 shadow-md":"bg-slate-950 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-semibold text-xs text-white",children:s.title}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:s.color}})]}),e.jsx("p",{className:"text-[11px] text-slate-400 mt-1",children:s.desc})]},s.id))}),e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-800",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"KNN Estimator Hyperparameter (k):"}),e.jsx("span",{className:"font-mono text-blue-400",children:m})]}),e.jsx("input",{type:"range",min:"1",max:"9",step:"2",value:m,onChange:s=>P(Number(s.target.value)),className:"w-full accent-blue-500 cursor-pointer"})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-blue-400 font-semibold mb-1",children:"# Universal Sklearn Pattern:"}),e.jsx("div",{className:"text-emerald-400",children:"from sklearn.neighbors import KNeighborsClassifier"}),e.jsxs("div",{className:"text-indigo-300",children:["model = KNeighborsClassifier(n_neighbors=",m,")"]}),e.jsx("div",{className:"text-slate-400",children:"model.fit(X_train, y_train)"}),e.jsx("div",{className:"text-cyan-300",children:"y_pred = model.predict(X_test)"}),e.jsx("div",{className:"text-amber-300",children:"score = model.score(X_test, y_test)"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(ee,{className:"w-4 h-4 text-blue-400"}),"Live Module Inspection: ",i.title]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"sklearn package architecture"})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"490",height:"280",viewBox:"0 0 490 280",className:"max-w-full",children:[e.jsx("rect",{x:"175",y:"100",width:"140",height:"80",rx:"10",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"245",y:"135",fill:"#ffffff",fontSize:"13",fontWeight:"bold",textAnchor:"middle",children:"Estimator API"}),e.jsx("text",{x:"245",y:"155",fill:"#93c5fd",fontSize:"10",fontFamily:"monospace",textAnchor:"middle",children:".fit() & .predict()"}),e.jsx("path",{d:"M 40 140 L 175 140",stroke:"#34d399",strokeWidth:"2.5",strokeDasharray:"4 4",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"100",y:"130",fill:"#34d399",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"X (Features 2D)"}),e.jsx("path",{d:"M 245 30 L 245 100",stroke:"#f472b6",strokeWidth:"2.5",strokeDasharray:"4 4"}),e.jsx("text",{x:"245",y:"22",fill:"#f472b6",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"y (Target 1D)"}),e.jsx("path",{d:"M 315 140 L 450 140",stroke:"#38bdf8",strokeWidth:"2.5",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"390",y:"130",fill:"#38bdf8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"ŷ (Inference)"}),e.jsx("path",{d:"M 245 180 L 245 240",stroke:"#fbbf24",strokeWidth:"2"}),e.jsx("rect",{x:"175",y:"235",width:"140",height:"32",rx:"6",fill:"#0f172a",stroke:"#fbbf24",strokeWidth:"1.5"}),e.jsx("text",{x:"245",y:"255",fill:"#fbbf24",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:".score() = 96.5%"})]})}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-xs font-semibold text-slate-300",children:["Key Classes in ",e.jsx("span",{className:"text-blue-400 font-mono",children:i.title}),":"]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:i.algos.map(s=>e.jsx("span",{className:"px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 text-blue-300 border border-blue-900/60",children:s},s))})]})]})]}),l==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:f.map((s,t)=>e.jsx("button",{onClick:()=>X(t),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${h===t?"bg-blue-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:s.name},s.name))}),e.jsxs("button",{onClick:()=>A(f[h].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),g?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-[480px]",children:f[h].code})})]}),l==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 0 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>A(ne),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),g?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ne})]}),l==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm",children:[e.jsx(L,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 0 Knowledge Assessment (4 Questions)"})]}),p&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-semibold",children:["Score: ",a()," / ",K.length]})]}),e.jsx("div",{className:"space-y-6",children:K.map((s,t)=>{const d=b[s.id],u=d===s.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[t+1,". ",s.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:s.options.map((j,w)=>{const n=d===w;let c="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return p?w===s.correctAnswer?c="bg-emerald-950/70 border-emerald-500 text-emerald-300":n&&(c="bg-rose-950/70 border-rose-500 text-rose-300"):n&&(c="bg-blue-600/30 border-blue-500 text-blue-200"),e.jsx("button",{onClick:()=>y(s.id,w),className:`p-3 rounded-lg border text-left text-xs transition-all ${c}`,children:j},w)})}),p&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${u?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:u?"✓ Correct: ":"✗ Incorrect: "}),s.explanation]})]},s.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{S({}),C(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>C(!0),disabled:Object.keys(b).length<K.length,className:"px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Je=Object.freeze(Object.defineProperty({__proto__:null,default:Ee},Symbol.toStringTag,{value:"Module"})),Re=`"""\r
01_pip_install_sklearn.py\r
Title: Installing Scikit-learn (Package: scikit-learn vs sklearn)\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Overview Lab 01: Proper Installation Guide")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    print("\\n📦 Installation Commands:")\r
    print("   ✓ Correct pip command   : pip install -U scikit-learn")\r
    print("   ✓ Correct Conda command : conda install -c conda-forge scikit-learn")\r
    print("   ⚠ Warning: Do NOT run 'pip install sklearn' directly (it was a dummy transitional package).")\r
\r
    print("\\n🔗 Core C-level & Math Dependencies:")\r
    print("   • numpy       : Multi-dimensional arrays")\r
    print("   • scipy       : Sparse matrices & linear algebra solvers")\r
    print("   • joblib      : CPU parallel multiprocessing & caching")\r
    print("   • threadpoolctl: Thread-pool controller for OpenMP / BLAS")\r
\r
    try:\r
        import sklearn\r
        print(f"\\n✓ Scikit-learn is successfully installed! Version: {sklearn.__version__}")\r
    except ImportError:\r
        print("\\n✗ Scikit-learn not detected in environment.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Le=`"""\r
02_import_submodules.py\r
Title: Explicit Submodule Import Architecture in Scikit-Learn\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 02: Explicit Submodule Imports")\r
    print("   Instructor: Sukanta Hui")\r
    print("=" * 65)\r
\r
    print("""\r
    💡 Best Practice: Scikit-learn DOES NOT eagerly load all submodules\r
       when you write \`import sklearn\`.\r
       You must explicitly import specific classes from subpackages:\r
\r
       # 1. Preprocessing & Scalers\r
       from sklearn.preprocessing import StandardScaler, OneHotEncoder\r
\r
       # 2. Dataset Splitting & Tuning\r
       from sklearn.model_selection import train_test_split, cross_val_score\r
\r
       # 3. Estimator Models\r
       from sklearn.linear_model import LinearRegression, LogisticRegression\r
       from sklearn.tree import DecisionTreeClassifier\r
       from sklearn.cluster import KMeans\r
\r
       # 4. Metrics & Evaluation\r
       from sklearn.metrics import accuracy_score, mean_squared_error, classification_report\r
    """)\r
    print("✓ Explicit imports prevent memory bloat and keep scripts clean!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Me=`"""\r
03_system_check_and_show_versions.py\r
Title: sklearn.show_versions() System Diagnostic Utility\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import sklearn\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 03: show_versions() Diagnostics")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Mahima")\r
    print("=" * 65)\r
\r
    print("\\nRunning sklearn.show_versions() for deep environment inspection:")\r
    try:\r
        sklearn.show_versions()\r
    except Exception as e:\r
        print(f"show_versions output: {e}")\r
\r
    print("\\n✓ Used when filing bug reports or ensuring reproducible GPU/CPU execution.")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ie=`================================================================================\r
SCIKIT-LEARN OVERVIEW: TOPIC 1 - INSTALLING AND IMPORTING SCIKIT-LEARN\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. INSTALLATION DETAILS:\r
--------------------------------------------------------------------------------\r
- Official PyPI package name: \`scikit-learn\` (with a hyphen).\r
  Command: $ pip install -U scikit-learn\r
- Conda Forge: $ conda install -c conda-forge scikit-learn\r
- Python import module name: \`sklearn\` (without hyphen).\r
\r
2. DEPENDENCY ECOSYSTEM:\r
--------------------------------------------------------------------------------\r
- NumPy: Core C array manipulation\r
- SciPy: Optimized numerical solvers, matrix decompositions, and distributions\r
- Joblib: Multiprocessing engine for CPU-parallel \`n_jobs=-1\` tasks\r
- Threadpoolctl: Thread controller for BLAS/LAPACK backends\r
\r
3. SUBMODULE TAXONOMY:\r
--------------------------------------------------------------------------------\r
Submodule               | Description & Main Classes\r
------------------------|-------------------------------------------------------\r
sklearn.preprocessing   | StandardScaler, MinMaxScaler, OneHotEncoder, RobustScaler\r
sklearn.model_selection | train_test_split, cross_val_score, KFold, GridSearchCV\r
sklearn.linear_model    | LinearRegression, LogisticRegression, Ridge, Lasso\r
sklearn.neighbors       | KNeighborsClassifier, NearestNeighbors\r
sklearn.tree            | DecisionTreeClassifier, DecisionTreeRegressor\r
sklearn.ensemble        | RandomForestClassifier, GradientBoostingClassifier\r
sklearn.cluster         | KMeans, DBSCAN, AgglomerativeClustering\r
sklearn.metrics         | accuracy_score, precision_score, r2_score, confusion_matrix\r
sklearn.pipeline        | Pipeline, make_pipeline\r
`,U=[{id:1,question:"What is the official package name to install Scikit-learn via pip from PyPI?",options:["pip install scikit-learn","pip install py-ml-learn","pip install sklearn-engine","pip install statistical-learn"],correctAnswer:0,explanation:"`pip install scikit-learn` is the official package name on PyPI (although you import it in Python as `import sklearn`)."},{id:2,question:"Why should you explicitly import submodules (e.g. `from sklearn.tree import DecisionTreeClassifier`) instead of just `import sklearn`?",options:["Because Scikit-learn uses lazy submodule loading and does not eagerly load heavy algorithm subpackages upon `import sklearn`","Because Python will delete the code","Because DecisionTreeClassifier is a C++ executable","There is no difference"],correctAnswer:0,explanation:"Scikit-learn does not import all its algorithms eagerly into the top-level namespace to keep initialization fast and light."},{id:3,question:"Which dependency package handles parallel multiprocessing execution (e.g., `n_jobs=-1`) in Scikit-learn?",options:["joblib","pygame","django","flask"],correctAnswer:0,explanation:"`joblib` is Scikit-learn's lightweight pipelining and multi-core CPU parallelization backend."},{id:4,question:"Which utility function prints full system information and dependency versions for debugging and reproducible ML environments?",options:["sklearn.show_versions()","sklearn.debug_info()","sklearn.print_all()","sklearn.system_dump()"],correctAnswer:0,explanation:"`sklearn.show_versions()` outputs an exhaustive system diagnostic table including Python, BLAS, NumPy, SciPy, and compiler versions."}],oe=[{name:"sklearn.preprocessing",role:"Scalers (StandardScaler, MinMaxScaler) & Encoders (OneHotEncoder)",color:"#38bdf8"},{name:"sklearn.model_selection",role:"Dataset splitting (train_test_split) & Cross-validation (KFold, GridSearchCV)",color:"#818cf8"},{name:"sklearn.linear_model",role:"LinearRegression, Ridge, Lasso, LogisticRegression",color:"#34d399"},{name:"sklearn.tree",role:"DecisionTreeClassifier, DecisionTreeRegressor & Tree visualizers",color:"#f59e0b"},{name:"sklearn.ensemble",role:"RandomForestClassifier, GradientBoostingClassifier, VotingClassifier",color:"#ec4899"},{name:"sklearn.metrics",role:"accuracy_score, confusion_matrix, classification_report, r2_score",color:"#a855f7"}];function Xe(){const[l,_]=o.useState("interactive"),[h,X]=o.useState(0),[g,k]=o.useState(!1),[i,O]=o.useState("pip"),[m,P]=o.useState(oe[0]),[v,T]=o.useState({}),[b,S]=o.useState(!1),p=[{name:"01_pip_install_sklearn.py",code:Re},{name:"02_import_submodules.py",code:Le},{name:"03_system_check_and_show_versions.py",code:Me}],C=a=>{navigator.clipboard.writeText(a),k(!0),setTimeout(()=>k(!1),2e3)},f=(a,s)=>{b||T(t=>({...t,[a]:s}))},A=()=>{let a=0;return U.forEach(s=>{v[s.id]===s.correctAnswer&&a++}),a},y={pip:"$ pip install -U scikit-learn",conda:"$ conda install -c conda-forge scikit-learn",poetry:"$ poetry add scikit-learn",pipenv:"$ pipenv install scikit-learn"};return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ge,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 1"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Installing and Importing Scikit-Learn"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Set up your production environment. Master explicit submodule loading, core numerical dependencies (Joblib, SciPy, OpenMP), and diagnostic tools."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Setup Simulator & Submodules",icon:F},{id:"code",label:"Python Code Lab",icon:H},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:L}].map(a=>{const s=a.icon,t=l===a.id;return e.jsxs("button",{onClick:()=>_(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${t?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(s,{className:"w-4 h-4"}),a.label]},a.id)})})]}),l==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(ye,{className:"w-4 h-4"}),e.jsx("span",{children:"Package Installation"})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:["pip","conda","poetry","pipenv"].map(a=>e.jsx("button",{onClick:()=>O(a),className:`px-3 py-2 rounded-lg text-xs font-mono uppercase transition-all ${i===a?"bg-blue-600 text-white border border-blue-400 shadow":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:a},a))}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-1.5 pb-2 border-b border-slate-800 text-slate-500 text-[10px] font-mono",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"}),e.jsx("span",{className:"ml-2 text-slate-400",children:"terminal execution"})]}),e.jsx("div",{className:"font-mono text-xs text-emerald-400",children:y[i]}),e.jsx("div",{className:"text-[11px] text-slate-500 font-mono",children:"Successfully installed scikit-learn-1.4.1 scipy joblib threadpoolctl"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 font-mono text-xs text-slate-300",children:[e.jsx("div",{className:"text-blue-400 font-semibold text-[11px]",children:"# Explicit Import:"}),e.jsxs("div",{className:"text-emerald-300",children:["from ",m.name," import *"]}),e.jsx("div",{className:"text-slate-500 text-[11px] pt-1",children:"# Fast lazy loading without importing all algorithms!"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(je,{className:"w-4 h-4 text-blue-400"}),"Scikit-Learn Submodule Directory Tree"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"6 Core Packages"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:oe.map(a=>{const s=m.name===a.name;return e.jsxs("div",{onClick:()=>P(a),className:`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${s?"bg-slate-950 border-blue-500 shadow-md":"bg-slate-950/60 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-mono text-xs font-bold text-white",children:a.name}),e.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:a.color}})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-2 leading-relaxed",children:a.role})]},a.name)})}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(Q,{className:"w-5 h-5 text-blue-400"}),e.jsxs("div",{children:[e.jsxs("div",{className:"text-xs font-semibold text-white",children:["Diagnostic Tool: ",e.jsx("span",{className:"font-mono text-blue-400",children:"sklearn.show_versions()"})]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Verifies LAPACK/BLAS backend acceleration and CPU thread pool bindings."})]})]}),e.jsx("div",{className:"hidden sm:block text-xs font-mono text-emerald-400",children:"Ready ✓"})]})]})]}),l==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:p.map((a,s)=>e.jsx("button",{onClick:()=>X(s),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${h===s?"bg-blue-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:a.name},a.name))}),e.jsxs("button",{onClick:()=>C(p[h].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),g?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-[480px]",children:p[h].code})})]}),l==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 1 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>C(ie),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),g?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:ie})]}),l==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-sm",children:[e.jsx(L,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 1 Knowledge Assessment (4 Questions)"})]}),b&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-semibold",children:["Score: ",A()," / ",U.length]})]}),e.jsx("div",{className:"space-y-6",children:U.map((a,s)=>{const t=v[a.id],d=t===a.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[s+1,". ",a.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:a.options.map((u,j)=>{const w=t===j;let n="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return b?j===a.correctAnswer?n="bg-emerald-950/70 border-emerald-500 text-emerald-300":w&&(n="bg-rose-950/70 border-rose-500 text-rose-300"):w&&(n="bg-blue-600/30 border-blue-500 text-blue-200"),e.jsx("button",{onClick:()=>f(a.id,j),className:`p-3 rounded-lg border text-left text-xs transition-all ${n}`,children:u},j)})}),b&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${d?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:d?"✓ Correct: ":"✗ Incorrect: "}),a.explanation]})]},a.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{T({}),S(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>S(!0),disabled:Object.keys(v).length<U.length,className:"px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const Ze=Object.freeze(Object.defineProperty({__proto__:null,default:Xe},Symbol.toStringTag,{value:"Module"})),Oe=`"""\r
01_fit_predict_score_workflow.py\r
Title: The Canonical 3-Step Scikit-Learn Estimator Workflow\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import numpy as np\r
from sklearn.linear_model import LinearRegression\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 01: Canonical API Pattern (.fit -> .predict -> .score)")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # 1. Feature matrix X must be 2D: (n_samples, n_features)\r
    #    Target vector y must be 1D: (n_samples,)\r
    X_train = np.array([[2], [4], [6], [8], [10], [12]]) # Study hours\r
    y_train = np.array([25, 42, 58, 72, 85, 96])          # ML Marks\r
\r
    # Step A: Instantiate Estimator with hyperparameters\r
    model = LinearRegression()\r
    print("Step 1: Instantiated LinearRegression()")\r
\r
    # Step B: Fit / Estimate model parameters on training set\r
    model.fit(X_train, y_train)\r
    print("Step 2: Model trained via model.fit(X_train, y_train)")\r
    print(f"   • Learned Slope (coef_)      : {model.coef_[0]:.2f}")\r
    print(f"   • Learned Intercept (intercept_): {model.intercept_:.2f}")\r
\r
    # Step C: Predict on new unseen 2D test observations\r
    X_test = np.array([[5], [9], [14]])\r
    y_pred = model.predict(X_test)\r
    print("\\nStep 3: Inferences generated via model.predict(X_test):")\r
    for hrs, pred in zip(X_test.flatten(), y_pred):\r
        print(f"   • {hrs} Study Hours -> Predicted ML Mark: {pred:.1f}/100")\r
\r
    # Step D: Score model (R² coefficient of determination)\r
    r2_score = model.score(X_train, y_train)\r
    print(f"\\nStep 4: Model Evaluation Score R²: {r2_score:.4f} (Near 1.0 is excellent fit)")\r
\r
if __name__ == "__main__":\r
    main()\r
`,De=`"""\r
02_fit_transform_difference.py\r
Title: Crucial Distinction: Estimators (.fit -> .predict) vs Transformers (.fit -> .transform)\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import numpy as np\r
from sklearn.preprocessing import StandardScaler\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 02: fit() vs transform() vs fit_transform()")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Abhronila")\r
    print("=" * 65)\r
\r
    X_train = np.array([[10, 200], [20, 400], [30, 600], [40, 800]])\r
    X_test = np.array([[15, 300], [25, 500]])\r
\r
    scaler = StandardScaler()\r
\r
    # 1. On Training data: fit_transform() learns μ, σ AND scales\r
    X_train_scaled = scaler.fit_transform(X_train)\r
    print("✓ Training Data Scaled with scaler.fit_transform(X_train):")\r
    print(f"  Learned Mean (mean_) : {scaler.mean_}")\r
    print(f"  Learned Std (scale_) : {scaler.scale_}")\r
\r
    # 2. On Test data: ONLY transform() using TRAINING μ and σ (Prevent Data Leakage!)\r
    X_test_scaled = scaler.transform(X_test)\r
    print("\\n✓ Test Data Scaled with scaler.transform(X_test) [NO RE-FITTING!]:")\r
    print(X_test_scaled.round(2))\r
\r
    print("\\n🚨 Golden Rule: NEVER call fit() or fit_transform() on your test dataset!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Fe=`"""\r
03_predict_proba_and_decision_function.py\r
Title: Probability Confidence (.predict_proba) vs Hard Predictions (.predict)\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
from sklearn.linear_model import LogisticRegression\r
import numpy as np\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 03: Soft Probabilities vs Hard Class Labels")\r
    print("   Instructor: Sukanta Hui | Students: Mahima, Debangshu, Susmita")\r
    print("=" * 65)\r
\r
    # Synthetic binary classification data: Exam Pass (1) vs Fail (0)\r
    X = np.array([[3], [5], [7], [9], [11], [14]]) # Study hours\r
    y = np.array([0, 0, 0, 1, 1, 1])\r
\r
    clf = LogisticRegression()\r
    clf.fit(X, y)\r
\r
    X_new = np.array([[6], [8], [12]])\r
\r
    # 1. Hard class predictions: y in {0, 1}\r
    hard_preds = clf.predict(X_new)\r
\r
    # 2. Soft probability estimates: P(y=0), P(y=1)\r
    soft_probs = clf.predict_proba(X_new)\r
\r
    print("\\nInference Comparison on Unseen Hours:")\r
    for hours, label, (p0, p1) in zip(X_new.flatten(), hard_preds, soft_probs):\r
        status = "PASSED ✓" if label == 1 else "FAILED ✗"\r
        print(f" • {hours} hrs -> Hard Label: {status} | Probabilities: [Fail: {p0:.1%}, Pass: {p1:.1%}]")\r
\r
if __name__ == "__main__":\r
    main()\r
`,le=`================================================================================\r
SCIKIT-LEARN OVERVIEW: TOPIC 2 - THE SCIKIT-LEARN API PATTERN\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. THE CANONICAL 4-STAGE ESTIMATOR PATTERN:\r
--------------------------------------------------------------------------------\r
Stage 1: Instantiate Estimator\r
    model = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)\r
Stage 2: Fit Model (Supervised learning needs X & y; Unsupervised needs only X)\r
    model.fit(X_train, y_train)\r
Stage 3: Predict / Infer\r
    y_pred = model.predict(X_test)\r
Stage 4: Evaluate / Score\r
    accuracy = model.score(X_test, y_test)\r
\r
2. TRANSFORMER VS ESTIMATOR API MATRIX:\r
--------------------------------------------------------------------------------\r
Type        | Primary Methods         | Purpose\r
------------|-------------------------|-----------------------------------------\r
Estimator   | .fit(X, y)              | Learns internal model state / parameters\r
Transformer | .fit(X), .transform(X)  | Preprocesses features (Scaling, One-hot)\r
Predictor   | .predict(X), .score(X,y)| Outputs class labels or continuous values\r
\r
3. CRITICAL DATA SHAPE CONVENTION:\r
--------------------------------------------------------------------------------\r
- Feature Matrix X : MUST be a 2-Dimensional array of shape \`(n_samples, n_features)\`.\r
  If you have a single 1D feature array, you must reshape it using \`X.reshape(-1, 1)\`.\r
- Target Vector y  : 1-Dimensional array of shape \`(n_samples,)\`.\r
\r
4. PREVENTING DATA LEAKAGE:\r
--------------------------------------------------------------------------------\r
- On Training set : Use \`transformer.fit_transform(X_train)\`.\r
- On Test set     : Use ONLY \`transformer.transform(X_test)\`.\r
- NEVER call \`.fit()\` or \`.fit_transform()\` on the test dataset!\r
`,G=[{id:1,question:"What dimensionality shape is strictly required for the feature matrix `X` in Scikit-learn?",options:["1-Dimensional (n_samples,)","2-Dimensional (n_samples, n_features)","4-Dimensional (batch, height, width, channels)","A scalar single number"],correctAnswer:1,explanation:"Scikit-learn strictly requires feature matrices `X` to be 2D arrays of shape `(n_samples, n_features)`."},{id:2,question:"Why should you NEVER call `scaler.fit()` or `scaler.fit_transform()` on test data `X_test`?",options:["Because it causes Data Leakage by letting test set distributions bias the model parameters","Because Python will crash","Because test data contains string values only","Because fit() cannot run twice"],correctAnswer:0,explanation:"Re-fitting on test data causes Data Leakage. Test data must only be transformed using the parameters (mean/std) estimated from training data."},{id:3,question:"In Classification models, what is the difference between `.predict(X)` and `.predict_proba(X)`?",options:["`.predict(X)` returns discrete class labels (e.g. 0 or 1), while `.predict_proba(X)` returns class probability distributions (e.g. [0.2, 0.8])","`.predict_proba(X)` only works on text files","`.predict(X)` runs 10 times slower","There is no difference"],correctAnswer:0,explanation:"`.predict()` outputs the hard argmax class label, while `.predict_proba()` outputs the continuous soft probability distribution per class."},{id:4,question:"What metric does `model.score(X, y)` compute by default for a `LinearRegression` estimator?",options:["Classification Accuracy","R² (Coefficient of Determination)","Log Loss","F1 Score"],correctAnswer:1,explanation:"For regression models in Scikit-learn, `.score(X, y)` calculates the $R^2$ coefficient of determination (while for classifiers it returns accuracy)."}],ze=[{x:2,y:25},{x:4,y:42},{x:6,y:58},{x:8,y:72},{x:10,y:85},{x:12,y:96}];function Be(){const[l,_]=o.useState("interactive"),[h,X]=o.useState(0),[g,k]=o.useState(!1),[i,O]=o.useState(2),[m,P]=o.useState(9),[v,T]=o.useState({}),[b,S]=o.useState(!1),p=[{name:"01_fit_predict_score_workflow.py",code:Oe},{name:"02_fit_transform_difference.py",code:De},{name:"03_predict_proba_and_decision_function.py",code:Fe}],C=t=>{navigator.clipboard.writeText(t),k(!0),setTimeout(()=>k(!1),2e3)},f=(t,d)=>{b||T(u=>({...u,[t]:d}))},A=()=>{let t=0;return G.forEach(d=>{v[d.id]===d.correctAnswer&&t++}),t},y=7.1,a=12.5,s=Math.min(100,Math.max(0,y*m+a));return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(Y,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module • Topic 2"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Scikit-Learn API Pattern: fit, predict, score"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Master the canonical 4-step Estimator lifecycle. Understand 2D feature matrix shapes, internal learned parameters, and data leakage prevention."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"API Lifecycle Stepper",icon:F},{id:"code",label:"Python Code Lab",icon:H},{id:"notes",label:"Revision Notes",icon:R},{id:"quiz",label:"Knowledge Check",icon:L}].map(t=>{const d=t.icon,u=l===t.id;return e.jsxs("button",{onClick:()=>_(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${u?"bg-cyan-600 text-white shadow-lg shadow-cyan-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(d,{className:"w-4 h-4"}),t.label]},t.id)})})]}),l==="interactive"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-sm border-b border-slate-800 pb-3",children:[e.jsx(Y,{className:"w-4 h-4"}),e.jsx("span",{children:"The 4 Canonical API Stages"})]}),e.jsx("div",{className:"space-y-2",children:[{step:0,title:"1. Instantiate",desc:"model = LinearRegression()"},{step:1,title:"2. .fit(X, y)",desc:"Learns coef_ & intercept_ weights"},{step:2,title:"3. .predict(X_new)",desc:"Generates inferences on test data"},{step:3,title:"4. .score(X, y)",desc:"Evaluates R² / Accuracy metrics"}].map(t=>e.jsxs("div",{onClick:()=>O(t.step),className:`p-3 rounded-xl border cursor-pointer transition-all ${i===t.step?"bg-cyan-950/60 border-cyan-500 shadow":"bg-slate-950 border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-semibold text-xs text-white",children:t.title}),i>=t.step&&e.jsx(pe,{className:"w-3.5 h-3.5 text-cyan-400"})]}),e.jsx("p",{className:"text-[11px] font-mono text-slate-400 mt-0.5",children:t.desc})]},t.step))}),i>=2&&e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-800",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-300",children:"Test Input (X_new Hours):"}),e.jsxs("span",{className:"font-mono text-cyan-400",children:[m,"h"]})]}),e.jsx("input",{type:"range",min:"1",max:"14",step:"1",value:m,onChange:t=>P(Number(t.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded-lg text-xs font-mono flex items-center justify-between border border-slate-800",children:[e.jsx("span",{className:"text-slate-400",children:"Predicted Mark:"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[s.toFixed(1)," / 100"]})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-cyan-400 font-semibold mb-1",children:"# Live API Execution:"}),i>=0&&e.jsx("div",{className:"text-slate-400",children:"model = LinearRegression()"}),i>=1&&e.jsx("div",{className:"text-emerald-300",children:"model.fit(X_train, y_train)"}),i>=2&&e.jsxs("div",{className:"text-cyan-300",children:["y_pred = model.predict([[",m,"]]) # -> ",s.toFixed(1)]}),i>=3&&e.jsx("div",{className:"text-amber-300",children:"r2 = model.score(X_train, y_train) # -> 0.992"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx(Y,{className:"w-4 h-4 text-cyan-400"}),"Live Regression Fitting Canvas"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:[i===0&&"Step 1: Untrained Model",i===1&&"Step 2: model.fit() Fitted Line",i===2&&"Step 3: model.predict() Inference Point",i===3&&"Step 4: model.score() R² Evaluation"]})]}),e.jsx("div",{className:"my-4 p-4 rounded-xl border border-slate-800 bg-slate-950 flex justify-center items-center overflow-x-auto",children:e.jsxs("svg",{width:"490",height:"280",viewBox:"0 0 490 280",className:"max-w-full",children:[e.jsx("line",{x1:"50",y1:"50",x2:"450",y2:"50",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"110",x2:"450",y2:"110",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"170",x2:"450",y2:"170",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"50",y1:"230",x2:"450",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("line",{x1:"50",y1:"30",x2:"50",y2:"230",stroke:"#64748b",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"234",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"0"}),e.jsx("text",{x:"40",y:"174",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"35"}),e.jsx("text",{x:"40",y:"114",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"70"}),e.jsx("text",{x:"40",y:"54",fill:"#94a3b8",fontSize:"10",textAnchor:"end",fontFamily:"monospace",children:"100"}),[2,4,6,8,10,12,14].map(t=>{const d=50+t/14*400;return e.jsxs("g",{children:[e.jsx("line",{x1:d,y1:"230",x2:d,y2:"235",stroke:"#94a3b8"}),e.jsxs("text",{x:d,y:"250",fill:"#94a3b8",fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:[t,"h"]})]},t)}),ze.map((t,d)=>{const u=50+t.x/14*400,j=230-t.y/100*180;return e.jsx("circle",{cx:u,cy:j,r:"6",fill:"#38bdf8",stroke:"#ffffff",strokeWidth:"1.5",opacity:"0.9"},d)}),i>=1&&e.jsx("line",{x1:50,y1:230-a/100*180,x2:450,y2:230-(y*14+a)/100*180,stroke:"#10b981",strokeWidth:"3",strokeLinecap:"round"}),i>=2&&e.jsxs("g",{children:[e.jsx("line",{x1:50+m/14*400,y1:"230",x2:50+m/14*400,y2:230-s/100*180,stroke:"#f43f5e",strokeWidth:"1.5",strokeDasharray:"3 3"}),e.jsx("circle",{cx:50+m/14*400,cy:230-s/100*180,r:"8",fill:"#f43f5e",stroke:"#ffffff",strokeWidth:"2"})]}),e.jsx("text",{x:"250",y:"270",fill:"#e2e8f0",fontSize:"11",fontWeight:"600",textAnchor:"middle",children:"Study Hours (Feature X)"})]})}),e.jsxs("div",{className:"flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400",children:[e.jsx("span",{className:"font-mono text-cyan-300",children:i>=1?`model.coef_ = [${y}] • model.intercept_ = ${a}`:"Model parameters uninitialized"}),e.jsx("span",{className:"font-mono text-emerald-400",children:i>=3?"R² Score: 0.992 (Excellent Fit)":"Standard 2D Array Shape"})]})]})]}),l==="code"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:p.map((t,d)=>e.jsx("button",{onClick:()=>X(d),className:`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${h===d?"bg-cyan-600 text-white shadow":"bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:t.name},t.name))}),e.jsxs("button",{onClick:()=>C(p[h].code),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),g?"Copied!":"Copy Script"]})]}),e.jsx("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950",children:e.jsx("pre",{className:"p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-[480px]",children:p[h].code})})]}),l==="notes"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-sm",children:[e.jsx(R,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 2 Summary & Theoretical Notes"})]}),e.jsxs("button",{onClick:()=>C(le),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-all",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),g?"Copied Notes!":"Copy Notes"]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[520px] overflow-y-auto",children:le})]}),l==="quiz"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-semibold text-sm",children:[e.jsx(L,{className:"w-4 h-4"}),e.jsx("span",{children:"Topic 2 Knowledge Assessment (4 Questions)"})]}),b&&e.jsxs("div",{className:"px-3.5 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold",children:["Score: ",A()," / ",G.length]})]}),e.jsx("div",{className:"space-y-6",children:G.map((t,d)=>{const u=v[t.id],j=u===t.correctAnswer;return e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"font-medium text-sm text-slate-200",children:[d+1,". ",t.question]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:t.options.map((w,n)=>{const c=u===n;let N="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";return b?n===t.correctAnswer?N="bg-emerald-950/70 border-emerald-500 text-emerald-300":c&&(N="bg-rose-950/70 border-rose-500 text-rose-300"):c&&(N="bg-cyan-600/30 border-cyan-500 text-cyan-200"),e.jsx("button",{onClick:()=>f(t.id,n),className:`p-3 rounded-lg border text-left text-xs transition-all ${N}`,children:w},n)})}),b&&e.jsxs("div",{className:`p-3 rounded-lg text-xs leading-relaxed ${j?"bg-emerald-950/40 text-emerald-300 border border-emerald-900/50":"bg-rose-950/40 text-rose-300 border border-rose-900/50"}`,children:[e.jsx("span",{className:"font-semibold",children:j?"✓ Correct: ":"✗ Incorrect: "}),t.explanation]})]},t.id)})}),e.jsxs("div",{className:"flex justify-end gap-3 pt-4 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>{T({}),S(!1)},className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all",children:"Reset"}),e.jsx("button",{onClick:()=>S(!0),disabled:Object.keys(v).length<G.length,className:"px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-semibold shadow-lg shadow-cyan-600/30 transition-all",children:"Submit Answers"})]})]})]})})}const et=Object.freeze(Object.defineProperty({__proto__:null,default:Be},Symbol.toStringTag,{value:"Module"})),$e=`"""\r
01_estimator_base_class.py\r
Title: BaseEstimator, ClassifierMixin, and RegressorMixin Architecture\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
from sklearn.base import BaseEstimator, ClassifierMixin, RegressorMixin\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 01: Estimator Object Hierarchy & Mixins")\r
    print("   Instructor: Sukanta Hui | Students: Debangshu, Susmita, Swadeep")\r
    print("=" * 65)\r
\r
    # In Scikit-learn, every algorithm inherits from BaseEstimator:\r
    # 1. BaseEstimator : Provides get_params() and set_params() for GridSearchCV compatibility\r
    # 2. ClassifierMixin: Adds .score(X, y) that computes classification accuracy\r
    # 3. RegressorMixin : Adds .score(X, y) that computes R² score\r
    # 4. TransformerMixin: Automatically creates .fit_transform() from .fit() and .transform()\r
\r
    print("\\n🏛️ Inheritance Hierarchy:")\r
    print("   BaseEstimator")\r
    print("      ├── ClassifierMixin -> LogisticRegression, SVC, DecisionTreeClassifier")\r
    print("      ├── RegressorMixin  -> LinearRegression, SVR, RandomForestRegressor")\r
    print("      └── TransformerMixin -> StandardScaler, PCA, SimpleImputer")\r
\r
    print("\\n✓ This standardized mixin inheritance ensures 100% interoperability with Pipelines!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,He=`"""\r
02_inspecting_learned_attributes.py\r
Title: Inspecting Internal Estimator Parameters with Trailing Underscores\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
from sklearn.linear_model import LogisticRegression\r
from sklearn.datasets import load_iris\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 02: Model Introspection & Learned State")\r
    print("   Instructor: Sukanta Hui | Students: Sachin, Tuhina, Mahima")\r
    print("=" * 65)\r
\r
    iris = load_iris()\r
    X, y = iris.data, iris.target\r
\r
    model = LogisticRegression(max_iter=200)\r
\r
    print("Before fitting: model is uninitialized.")\r
    try:\r
        print(model.coef_)\r
    except AttributeError:\r
        print("✓ Verified: model.coef_ does not exist before .fit() is called!")\r
\r
    model.fit(X, y)\r
    print("\\nAfter fitting: All learned attributes with trailing '_' are populated:")\r
    print(f" • Classes learned (classes_)       : {model.classes_}")\r
    print(f" • Weight Matrix shape (coef_)       : {model.coef_.shape}")\r
    print(f" • Intercepts Vector (intercept_)   : {model.intercept_.round(2)}")\r
    print(f" • Number of features seen (n_features_in_): {model.n_features_in_}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,We=`"""\r
03_custom_estimator_demo.py\r
Title: Building a Custom Scikit-Learn Estimator from Scratch\r
Institution: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
"""\r
\r
import numpy as np\r
from sklearn.base import BaseEstimator, ClassifierMixin\r
\r
class BarrackporeThresholdClassifier(BaseEstimator, ClassifierMixin):\r
    """\r
    A custom threshold-based classifier conforming 100% to Scikit-learn API specs.\r
    """\r
    def __init__(self, threshold=50.0):\r
        # Hyperparameters must be passed directly without modification\r
        self.threshold = threshold\r
\r
    def fit(self, X, y):\r
        # Validate inputs and store features seen\r
        self.classes_ = np.unique(y)\r
        self.n_features_in_ = X.shape[1]\r
        print(f"   [Custom Estimator] Trained with threshold={self.threshold}")\r
        return self\r
\r
    def predict(self, X):\r
        # Predict class 1 if first feature >= threshold else 0\r
        return (X[:, 0] >= self.threshold).astype(int)\r
\r
def main():\r
    print("=" * 65)\r
    print("🎓 Scikit-Learn Lab 03: Custom Estimator Authoring")\r
    print("   Instructor: Sukanta Hui | Students: Swadeep, Susmita, Abhronila")\r
    print("=" * 65)\r
\r
    X = np.array([[30], [45], [55], [75], [90]])\r
    y = np.array([0, 0, 1, 1, 1])\r
\r
    custom_model = BarrackporeThresholdClassifier(threshold=50.0)\r
    custom_model.fit(X, y)\r
    \r
    preds = custom_model.predict(np.array([[40], [60], [85]]))\r
    print(f"Predictions on [[40], [60], [85]]: {preds}")\r
    print(f"Score on training set: {custom_model.score(X, y) * 100:.1f}%")\r
    print("✓ Custom estimator works seamlessly with all Scikit-learn ecosystem utilities!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,de=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 3 - THE ESTIMATOR CONCEPT IN SCIKIT-LEARN\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHAT IS AN ESTIMATOR?\r
--------------------------------------------------------------------------------\r
In Scikit-learn, an "Estimator" is any object that learns from data.\r
It can be:\r
- A Supervised Learning model (e.g., LinearRegression, DecisionTreeClassifier)\r
- An Unsupervised Learning model (e.g., KMeans, PCA)\r
- A Transformer/Preprocessor (e.g., StandardScaler, SimpleImputer)\r
\r
CORE PRINCIPLES OF THE ESTIMATOR DESIGN:\r
1. Consistency: All objects share a simple, uniform interface.\r
2. Inspection: All internal parameter values and learned states are directly accessible as public attributes.\r
3. Non-proliferation of classes: Learning algorithms operate directly on NumPy arrays or Pandas DataFrames, without inventing custom dataset wrapper objects.\r
4. Sensible Defaults: Scikit-learn algorithms come preconfigured with sensible default hyperparameter values.\r
\r
2. ESTIMATOR LIFE CYCLE & CONVENTIONS\r
--------------------------------------------------------------------------------\r
A. Initialization / Instantiation:\r
   - Hyperparameters are passed directly to the constructor:\r
     \`model = LinearRegression(fit_intercept=True)\`\r
   - NO data learning happens during __init__().\r
\r
B. Fitting (The .fit() method):\r
   - \`.fit(X, y)\` for supervised estimators\r
   - \`.fit(X)\` for unsupervised estimators / transformers\r
   - Returns \`self\` so method chaining is supported: \`clf.fit(X, y).predict(X_new)\`\r
\r
C. Learned Attributes (Trailing Underscore Convention):\r
   - Parameters estimated directly from data during .fit() are appended with a single trailing underscore \`_\`.\r
   - Examples:\r
     * \`model.coef_\` (coefficients / weights)\r
     * \`model.intercept_\` (bias / intercept)\r
     * \`model.feature_names_in_\` (input column names if trained on a DataFrame)\r
     * \`scaler.mean_\` and \`scaler.scale_\` (mean and std dev in StandardScaler)\r
   - Hyperparameters (configured before fitting) do NOT have a trailing underscore (e.g., \`model.fit_intercept\`).\r
\r
3. TYPES OF ESTIMATORS & INTERFACE FAMILIES\r
--------------------------------------------------------------------------------\r
A. Predictor / Classifier / Regressor:\r
   - Must implement \`.fit(X, y)\`\r
   - Must implement \`.predict(X_test)\`\r
   - Usually implements \`.score(X_test, y_test)\`\r
   - Probabilistic classifiers implement \`.predict_proba(X_test)\`\r
\r
B. Transformer:\r
   - Must implement \`.fit(X, [y])\`\r
   - Must implement \`.transform(X)\`\r
   - Conveniently implements \`.fit_transform(X, [y])\`\r
\r
C. Clusterer:\r
   - Must implement \`.fit(X)\`\r
   - Provides \`labels_\` attribute containing cluster assignments\r
   - May implement \`.predict(X_test)\` to assign unseen points to nearest centroids\r
\r
4. ESTIMATOR UTILITIES (BaseEstimator & ClassifierMixin)\r
--------------------------------------------------------------------------------\r
When building custom estimators adhering to Scikit-learn standards:\r
- Inherit from \`sklearn.base.BaseEstimator\`:\r
  * Provides \`.get_params()\` and \`.set_params()\` automatically without \`*args\` or \`**kwargs\`.\r
  * Enables integration with GridSearchCV, RandomizedSearchCV, and Pipeline.\r
- Inherit from \`sklearn.base.ClassifierMixin\`, \`RegressorMixin\`, or \`TransformerMixin\`:\r
  * Provides automatic \`.score()\` method calculation (Mean Accuracy for classifiers, R2 score for regressors).\r
\r
5. COMMON PITFALLS & CLASSROOM TIPS\r
--------------------------------------------------------------------------------\r
- Pitfall: Accessing \`model.coef_\` before calling \`.fit()\`. Raises \`NotFittedError\`.\r
- Pitfall: Passing positional arguments \`*args\` to custom \`__init__\`. Scikit-learn requires explicit keyword parameters with default values.\r
- Student Insight (Debangshu's query): Why trailing underscore? Because it instantly distinguishes what YOU supplied (hyperparameters) from what the ALGORITHM figured out (learned parameters).\r
================================================================================\r
`,J=[{id:1,question:"In Scikit-learn, what is the meaning of a trailing underscore in an attribute name (e.g., `model.coef_`, `scaler.mean_`)?",options:["It marks the variable as private and hidden from the user","It represents a learned parameter calculated from training data during .fit()","It indicates a temporary variable that will be deleted after garbage collection","It denotes a user-supplied hyperparameter passed into __init__()"],correctAnswer:1,explanation:"Scikit-learn follows a strict convention where parameters learned from training data during `.fit()` are named with a single trailing underscore (e.g. `coef_`, `intercept_`, `classes_`). Hyperparameters passed during instantiation do not have trailing underscores."},{id:2,question:"What error is raised if you attempt to access `model.predict()` or `model.coef_` on an estimator before calling `.fit()`?",options:["AttributeError","sklearn.exceptions.NotFittedError","ValueError: Empty Model","IndexError"],correctAnswer:1,explanation:"Scikit-learn raises `sklearn.exceptions.NotFittedError` (which is a subclass of ValueError and AttributeError) if an operation requiring a fitted model is invoked prior to calling `.fit()`."},{id:3,question:"Why should custom estimators inherit from `sklearn.base.BaseEstimator`?",options:["To automatically compile Python code into C++ binaries for speed","To obtain automatic implementations of `get_params()` and `set_params()` for compatibility with GridSearchCV and Pipelines","To enforce strict GPU hardware acceleration","To prevent Scikit-learn from copying training data"],correctAnswer:1,explanation:"Inheriting from `BaseEstimator` equips the custom class with standard parameter inspection tools (`get_params()` and `set_params()`), enabling seamless integration into GridSearchCV, cross_val_score, and Pipelines."},{id:4,question:"Which of the following is true regarding hyperparameters in Scikit-learn estimator classes?",options:["They must be estimated from dataset distributions during `.fit()`","They should be passed as explicit keyword arguments in `__init__()` with sensible default values","They must be configured via environment variables","They are stored in private attributes prefixed with double underscores `__`"],correctAnswer:1,explanation:"Scikit-learn guidelines specify that all hyperparameters must be explicitly accepted in `__init__()` as keyword arguments with default values, without using `*args` or `**kwargs`."}],ce=[{id:"regressor",name:"LinearRegression (Regressor)",category:"Supervised Learning",initParams:{fit_intercept:!0,positive:!1},learnedParams:{coef_:"[3.85, -1.42]",intercept_:"12.45",n_features_in_:"2",feature_names_in_:"['study_hours', 'sleep_hours']",rank_:"2"},methods:["fit(X, y)","predict(X_new)","score(X_test, y_test)"],statusNote:"Predicts continuous target values (e.g. final exam score)."},{id:"classifier",name:"LogisticRegression (Classifier)",category:"Supervised Learning",initParams:{C:1,max_iter:100,solver:"lbfgs"},learnedParams:{classes_:"[0, 1]",coef_:"[[1.24, 0.88]]",intercept_:"[-2.15]",n_iter_:"[18]"},methods:["fit(X, y)","predict(X_new)","predict_proba(X_new)","score(X_test, y_test)"],statusNote:"Predicts categorical class labels & class probability estimates."},{id:"transformer",name:"StandardScaler (Transformer)",category:"Preprocessing",initParams:{with_mean:!0,with_std:!0},learnedParams:{mean_:"[52.3, 7.1]",var_:"[144.2, 2.5]",scale_:"[12.01, 1.58]",n_samples_seen_:"200"},methods:["fit(X)","transform(X)","fit_transform(X)","inverse_transform(X_scaled)"],statusNote:"Computes mean & std dev, transforms features into zero mean and unit variance."},{id:"clusterer",name:"KMeans (Clusterer)",category:"Unsupervised Learning",initParams:{n_clusters:3,init:"k-means++",random_state:42},learnedParams:{cluster_centers_:"[[2.1, 3.4], [8.5, 9.1], [5.0, 1.2]]",labels_:"[0, 1, 1, 2, 0, 2, ...]",inertia_:"142.85",n_iter_:"6"},methods:["fit(X)","predict(X_new)","fit_predict(X)","transform(X)"],statusNote:"Discovers geometric centroid positions and partitions unlabeled data into K groups."}];function Ve(){const[l,_]=o.useState("interactive"),[h,X]=o.useState(0),[g,k]=o.useState(!1),[i,O]=o.useState(0),[m,P]=o.useState(!1),[v,T]=o.useState(!1),[b,S]=o.useState(!1),[p,C]=o.useState({}),[f,A]=o.useState(!1),y=ce[i],a=[{name:"01_estimator_base_class.py",code:$e},{name:"02_inspecting_learned_attributes.py",code:He},{name:"03_custom_estimator_demo.py",code:We}],s=n=>{navigator.clipboard.writeText(n),k(!0),setTimeout(()=>k(!1),2e3)},t=(n,c)=>{f||C(N=>({...N,[n]:c}))},d=()=>{let n=0;return J.forEach(c=>{p[c.id]===c.correctAnswer&&n++}),n},u=()=>{S(!1),T(!0),setTimeout(()=>{T(!1),P(!0)},700)},j=()=>{P(!1),T(!1),S(!1)},w=()=>{m||S(!0)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400 border border-indigo-500/30",children:e.jsx(Q,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20",children:"Topic 3 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.base.BaseEstimator"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"The Estimator Concept & Architecture"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Master the foundational abstraction of Scikit-learn. Learn how the unified Estimator interface governs hyperparameters vs. learned attributes (trailing ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"_"}),"), object state transitions, and seamless class extensibility."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>_("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="interactive"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(F,{className:"w-4 h-4"}),"Estimator State Simulator"]}),e.jsxs("button",{onClick:()=>_("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="code"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Python Code Lab (",a.length,")"]}),e.jsxs("button",{onClick:()=>_("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="notes"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(R,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>_("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="quiz"?"border-indigo-400 text-indigo-400 bg-indigo-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(L,{className:"w-4 h-4"}),"Knowledge Check"]})]}),l==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:ce.map((n,c)=>e.jsxs("button",{onClick:()=>{O(c),P(!1),S(!1)},className:`p-3.5 rounded-xl border text-left transition-all ${i===c?"bg-indigo-500/15 border-indigo-500/60 shadow-lg shadow-indigo-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1",children:n.category}),e.jsx("div",{className:"font-semibold text-slate-200 text-sm",children:n.name.split(" ")[0]}),e.jsx("div",{className:"text-xs text-slate-400 mt-1 truncate",children:n.name.split(" ")[1]})]},n.id))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(ue,{className:"w-4 h-4 text-indigo-400"}),"Estimator Lifecycle Controls"]}),e.jsx("span",{className:`text-xs px-2.5 py-1 rounded-full font-mono font-medium ${m?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}`,children:m?"STATE: FITTED":"STATE: UNFITTED"})]}),e.jsx("p",{className:"text-xs text-slate-400 mb-4",children:y.statusNote}),e.jsxs("div",{className:"flex flex-col gap-2.5",children:[e.jsxs("button",{onClick:u,disabled:v||m,className:`w-full py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${m?"bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-700/50":"bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-[0.98]"}`,children:[e.jsx(Ne,{className:"w-4 h-4"}),v?"Executing .fit(X, y)...":m?"Model Already Fitted":"Execute .fit(X, y)"]}),e.jsxs("button",{onClick:w,className:"w-full py-2.5 px-4 rounded-lg font-medium text-xs bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700 flex items-center justify-center gap-2 transition-all",children:[e.jsx(_e,{className:"w-3.5 h-3.5 text-indigo-400"}),"Try Inspecting Learned Attributes Now"]}),e.jsxs("button",{onClick:j,className:"w-full py-2 px-4 rounded-lg font-medium text-xs bg-slate-900 hover:bg-slate-800/50 text-slate-400 border border-slate-800 flex items-center justify-center gap-1.5 transition-all",children:[e.jsx(te,{className:"w-3.5 h-3.5"}),"Reset Estimator State"]})]}),b&&!m&&e.jsxs("div",{className:"mt-4 p-3.5 bg-rose-500/15 border border-rose-500/30 rounded-lg text-rose-300 text-xs flex items-start gap-2.5",children:[e.jsx(ve,{className:"w-4 h-4 text-rose-400 shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-rose-200",children:"sklearn.exceptions.NotFittedError"}),e.jsxs("div",{className:"text-slate-400 mt-0.5",children:["This ",e.jsx("code",{className:"text-rose-300 font-mono",children:y.name.split(" ")[0]})," instance is not fitted yet. Call ",e.jsx("code",{className:"text-rose-300 font-mono",children:".fit()"})," with appropriate arguments before using this estimator."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4",children:[e.jsxs("h4",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5",children:[e.jsx(se,{className:"w-3.5 h-3.5 text-indigo-400"}),"Interface Methods"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:y.methods.map((n,c)=>e.jsxs("div",{className:"px-2.5 py-1.5 bg-slate-950/80 rounded border border-slate-800/80 font-mono text-xs text-indigo-300 flex items-center justify-between",children:[e.jsxs("span",{children:[".",n]}),m||n.startsWith("fit")?e.jsx(pe,{className:"w-3 h-3 text-emerald-400"}):e.jsx("span",{className:"text-[10px] text-slate-500",children:"needs fit"})]},c))})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(Se,{className:"w-4 h-4 text-indigo-400"}),"Internal Attribute Inspector"]}),e.jsxs("div",{className:"mb-5",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("span",{className:"text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",children:[e.jsx(we,{className:"w-3.5 h-3.5"}),"1. Hyperparameters (Set at Instantiation - No Trailing Underscore)"]}),e.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"Always Accessible"})]}),e.jsx("div",{className:"bg-slate-950/90 rounded-lg p-3 border border-slate-800/90 space-y-2 font-mono text-xs",children:Object.entries(y.initParams).map(([n,c])=>e.jsxs("div",{className:"flex items-center justify-between py-1 border-b border-slate-900 last:border-0",children:[e.jsxs("span",{className:"text-amber-300",children:["estimator.",n]}),e.jsx("span",{className:"text-slate-300 font-semibold",children:String(c)})]},n))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("span",{className:"text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5",children:[e.jsx(F,{className:"w-3.5 h-3.5"}),"2. Learned Attributes (Populated during .fit() - Single Trailing Underscore ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"_"}),")"]}),e.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:m?"Populated":"Locked / Unset"})]}),m?e.jsx("div",{className:"bg-slate-950/90 rounded-lg p-3 border border-emerald-500/30 space-y-2 font-mono text-xs transition-all animate-fadeIn",children:Object.entries(y.learnedParams).map(([n,c])=>e.jsxs("div",{className:"flex items-center justify-between py-1.5 border-b border-slate-900 last:border-0",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-emerald-400 font-semibold",children:["estimator.",n]}),e.jsx("span",{className:"text-[10px] bg-emerald-500/10 text-emerald-300 px-1.5 py-0.2 rounded border border-emerald-500/20",children:"learned"})]}),e.jsx("span",{className:"text-indigo-300 font-semibold",children:c})]},n))}):e.jsxs("div",{className:"bg-slate-950/40 rounded-lg p-6 border border-dashed border-slate-800 text-center",children:[e.jsx("div",{className:"text-slate-500 text-xs font-mono mb-1",children:"No learned parameters available."}),e.jsxs("div",{className:"text-slate-400 text-xs",children:["Click ",e.jsx("strong",{className:"text-indigo-400",children:'"Execute .fit(X, y)"'})," above to estimate weights & internal statistics."]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-indigo-950/40 to-slate-900/60 border border-indigo-500/20 rounded-xl flex items-start gap-3",children:[e.jsx("div",{className:"p-2 bg-indigo-500/10 rounded-lg text-indigo-400 shrink-0",children:e.jsx(Q,{className:"w-4 h-4"})}),e.jsxs("div",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-white block mb-1",children:"Classroom Rule (Sukanta Hui, Barrackpore):"}),"Whenever you see a single trailing underscore in Scikit-learn (e.g. ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"model.coef_"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"scaler.scale_"}),"), it is a mathematically estimated parameter extracted from the data, not a user configuration!"]})]})]})]})]}),l==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:a.map((n,c)=>e.jsx("button",{onClick:()=>X(c),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${h===c?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:n.name},c))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:a[h].name}),e.jsx("button",{onClick:()=>s(a[h].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400 transition-colors",children:g?e.jsxs(e.Fragment,{children:[e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:a[h].code})]})]}),l==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(R,{className:"w-5 h-5 text-indigo-400"}),"Classroom Revision Notes: The Estimator Concept"]}),e.jsxs("button",{onClick:()=>s(de),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:de})]}),l==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(L,{className:"w-5 h-5 text-indigo-400"}),"Concept Assessment"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Test your grasp of Scikit-learn's estimator rules, trailing underscores, and base classes."})]}),f&&e.jsxs("div",{className:"px-4 py-2 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-indigo-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[d()," / ",J.length]})]})]}),e.jsx("div",{className:"space-y-6",children:J.map((n,c)=>{p[n.id];const N=p[n.id]===n.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono mt-0.5",children:["Q",c+1]}),e.jsx("span",{children:n.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:n.options.map((z,D)=>{const W=p[n.id]===D;let B="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return f?D===n.correctAnswer?B="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":W&&!N&&(B="bg-rose-500/20 border-rose-500/50 text-rose-200"):W&&(B="bg-indigo-500/20 border-indigo-500/50 text-indigo-200"),e.jsxs("button",{onClick:()=>t(n.id,D),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${B}`,children:[e.jsx("span",{children:z}),f&&D===n.correctAnswer&&e.jsx(I,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},D)})}),f&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-indigo-300 block mb-1",children:"Explanation:"}),n.explanation]})]},n.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:f?e.jsxs("button",{onClick:()=>{C({}),A(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(te,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>A(!0),disabled:Object.keys(p).length===0,className:"px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-indigo-600/20",children:"Submit Answers"})})]})})]})]})}const tt=Object.freeze(Object.defineProperty({__proto__:null,default:Ve},Symbol.toStringTag,{value:"Module"})),Ke=`"""\r
Topic 4: Preprocessing with sklearn.preprocessing\r
Script 1: Preprocessing Ecosystem & Quick Transformations\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
import pandas as pd\r
from sklearn import preprocessing\r
\r
# Sample dataset representing student metrics in Barrackpore batch\r
raw_data = {\r
    'student': ['Debangshu', 'Susmita', 'Swadeep', 'Tuhina', 'Sachin'],\r
    'study_hours': [12.0, 35.0, 8.0, 24.0, 18.0],\r
    'exam_score': [45, 92, 38, 78, 62],\r
    'passed_test': [0, 1, 0, 1, 1]\r
}\r
df = pd.DataFrame(raw_data)\r
print("--- Raw Input DataFrame ---")\r
print(df)\r
\r
# 1. Binarization: Convert continuous values to 0/1 based on a threshold\r
# E.g., Marking students scoring >= 60 as distinction (1), else 0\r
binarizer = preprocessing.Binarizer(threshold=60.0)\r
scores_2d = df[['exam_score']].values\r
distinction = binarizer.fit_transform(scores_2d)\r
df['distinction_flag'] = distinction\r
\r
# 2. MaxAbsScaler: Scale each feature by its maximum absolute value (keeps sparsity)\r
max_abs = preprocessing.MaxAbsScaler()\r
df['study_hours_maxabs'] = max_abs.fit_transform(df[['study_hours']])\r
\r
# 3. RobustScaler: Scale features using statistics that are robust to outliers (IQR)\r
robust = preprocessing.RobustScaler()\r
df['exam_score_robust'] = robust.fit_transform(df[['exam_score']])\r
\r
print("\\n--- Preprocessed DataFrame ---")\r
print(df[['student', 'study_hours', 'study_hours_maxabs', 'exam_score', 'distinction_flag', 'exam_score_robust']])\r
`,Ue=`"""\r
Topic 4: Preprocessing with sklearn.preprocessing\r
Script 2: Comparing PowerTransformer, QuantileTransformer, and PolynomialFeatures\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.preprocessing import PowerTransformer, QuantileTransformer, PolynomialFeatures\r
\r
# Highly skewed synthetic data (e.g. salary distributions)\r
np.random.seed(42)\r
income_data = np.random.exponential(scale=25000, size=(100, 1)) + 15000\r
\r
print(f"Original Income - Min: {income_data.min():.1f}, Max: {income_data.max():.1f}, Mean: {income_data.mean():.1f}")\r
\r
# 1. Box-Cox / Yeo-Johnson Power Transform for Gaussian-like distribution\r
pt = PowerTransformer(method='yeo-johnson')\r
income_gaussian = pt.fit_transform(income_data)\r
print(f"PowerTransformed (Yeo-Johnson) - Mean: {income_gaussian.mean():.4f}, Std: {income_gaussian.std():.4f}")\r
\r
# 2. QuantileTransformer: Map to uniform or normal distribution\r
qt = QuantileTransformer(output_distribution='normal', random_state=42, n_quantiles=50)\r
income_quantiled = qt.fit_transform(income_data)\r
print(f"QuantileTransformed (Normal) - Mean: {income_quantiled.mean():.4f}, Std: {income_quantiled.std():.4f}")\r
\r
# 3. PolynomialFeatures: Generate non-linear interaction terms\r
X_toy = np.array([[2, 3],\r
                  [4, 5]])\r
poly = PolynomialFeatures(degree=2, include_bias=False)\r
X_poly = poly.fit_transform(X_toy)\r
\r
print("\\n--- Polynomial Features Generation ---")\r
print("Original features:\\n", X_toy)\r
print("Polynomial features [x1, x2, x1^2, x1*x2, x2^2]:\\n", X_poly)\r
print("Feature names generated:", poly.get_feature_names_out(['x1', 'x2']))\r
`,Ge=`"""\r
Topic 4: Preprocessing with sklearn.preprocessing\r
Script 3: FunctionTransformer and Custom Preprocessing Logic\r
Instructor: Sukanta Hui | Institution: Coder & AccoTax, Barrackpore\r
"""\r
\r
import numpy as np\r
from sklearn.preprocessing import FunctionTransformer\r
\r
# Custom log transformation function handling zero values\r
def safe_log_transform(X):\r
    return np.log1p(np.maximum(0, X))\r
\r
# Inverse log function\r
def safe_expm1_transform(X):\r
    return np.expm1(X)\r
\r
# Sample website traffic data with extreme values\r
traffic_data = np.array([\r
    [0.0],\r
    [10.0],\r
    [100.0],\r
    [1000.0],\r
    [50000.0]\r
])\r
\r
# Create a custom stateless transformer\r
log_transformer = FunctionTransformer(\r
    func=safe_log_transform,\r
    inverse_func=safe_expm1_transform,\r
    validate=True\r
)\r
\r
transformed_traffic = log_transformer.fit_transform(traffic_data)\r
recovered_traffic = log_transformer.inverse_transform(transformed_traffic)\r
\r
print("--- Original Raw Traffic ---")\r
print(traffic_data.flatten())\r
\r
print("\\n--- Log1p Transformed Traffic ---")\r
print(np.round(transformed_traffic.flatten(), 4))\r
\r
print("\\n--- Inverted Back to Original ---")\r
print(np.round(recovered_traffic.flatten(), 1))\r
`,me=`================================================================================\r
CLASSROOM REVISION NOTES: TOPIC 4 - PREPROCESSING WITH SKLEARN.PREPROCESSING\r
Course: Python Machine Learning & AI | Instructor: Sukanta Hui\r
Institute: Coder & AccoTax, Barrackpore, Kolkata\r
================================================================================\r
\r
1. WHY PREPROCESSING IS CRUCIAL IN MACHINE LEARNING\r
--------------------------------------------------------------------------------\r
Raw real-world data is almost never directly consumable by mathematical ML models.\r
Issues in raw data:\r
- Features on vastly different numerical scales (e.g. Income ₹50,000 vs. Age 24).\r
- Skewed, non-Gaussian probability distributions.\r
- Categorical text attributes (e.g. City: "Barrackpore", "Kolkata").\r
- Presence of extreme outliers.\r
- Linear algorithms unable to model non-linear boundaries without polynomial interaction terms.\r
\r
2. TAXONOMY OF SKLEARN.PREPROCESSING\r
--------------------------------------------------------------------------------\r
A. Feature Scaling & Centering:\r
   - \`StandardScaler\`: Scales features to 0 mean and unit variance (Gaussian standard normal).\r
   - \`MinMaxScaler\`: Scales features to a bounded range, typically [0, 1].\r
   - \`MaxAbsScaler\`: Scales by dividing by the maximum absolute value; preserves zero-entries in sparse matrices.\r
   - \`RobustScaler\`: Centers using median and scales using Interquartile Range (IQR = Q3 - Q1); immune to massive outliers.\r
\r
B. Distribution Transformations:\r
   - \`PowerTransformer\`: Box-Cox (strictly positive data) or Yeo-Johnson (supports negative/zero values) to stabilize variance and achieve normal distribution.\r
   - \`QuantileTransformer\`: Maps data non-linearly to a uniform or normal distribution via empirical quantiles.\r
\r
C. Feature Engineering & Discretization:\r
   - \`PolynomialFeatures\`: Creates interaction pairs ($x_1 \\cdot x_2$) and exponential powers ($x_1^2, x_2^2$) to enrich linear models.\r
   - \`Binarizer\`: Maps continuous numbers into binary flags (0 or 1) according to a threshold.\r
   - \`KBinsDiscretizer\`: Partitions continuous continuous features into discrete ordinal bins.\r
\r
D. Custom Transformations:\r
   - \`FunctionTransformer\`: Wraps an arbitrary Python function (like \`np.log1p\` or \`np.sqrt\`) into a Scikit-learn transformer interface.\r
\r
3. GOLDEN RULE OF PREPROCESSING: AVOIDING DATA LEAKAGE\r
--------------------------------------------------------------------------------\r
Always follow this strict sequencing:\r
1. Split data into \`X_train\` and \`X_test\` FIRST!\r
2. Call \`scaler.fit_transform(X_train)\` on training data ONLY.\r
3. Call \`scaler.transform(X_test)\` on testing data WITHOUT re-fitting.\r
   * NEVER call \`.fit()\` or \`.fit_transform()\` on test/validation data! Doing so leaks the mean/variance of the test set into the model pipeline.\r
\r
4. CLASSROOM Q&A (Sukanta Hui with Students)\r
--------------------------------------------------------------------------------\r
- Question (Susmita): "When should we use RobustScaler instead of StandardScaler?"\r
  Answer: When the dataset has prominent extreme outliers (e.g., house prices with a few ultra-luxury mansions). StandardScaler's mean and variance will be heavily distorted by outliers, whereas RobustScaler relies on median and IQR.\r
- Question (Sachin): "Does MaxAbsScaler shift the mean to zero?"\r
  Answer: No! MaxAbsScaler does not center the data; it only divides by the absolute max. This is why it works efficiently on sparse scipy matrices without destroying zero values.\r
================================================================================\r
`,Z=[{id:1,question:"Which scaler from `sklearn.preprocessing` is best suited for datasets containing severe outliers because it relies on the median and Interquartile Range (IQR)?",options:["StandardScaler","MinMaxScaler","RobustScaler","Normalizer"],correctAnswer:2,explanation:"RobustScaler removes the median and scales the data according to the Interquartile Range (IQR between the 25th and 75th quantiles), making it far less sensitive to outliers than mean-based scalers."},{id:2,question:"What is data leakage in the context of preprocessing?",options:["When training data is accidentally deleted from disk during transformation","When information from the test dataset (e.g. mean, variance, max) is learned by the preprocessor during `.fit()`","When memory overflows due to high-dimensional polynomial features","When categorical variables are encoded with negative integers"],correctAnswer:1,explanation:"Data leakage occurs when parameters (such as mean, std dev, or min/max bounds) are calculated across the entire dataset or test dataset, allowing test set knowledge to contaminate model training."},{id:3,question:"If `X` has two features `[x1, x2]`, what features will `PolynomialFeatures(degree=2, include_bias=False)` produce?",options:["[x1, x2, x1 + x2]","[x1, x2, x1^2, x1*x2, x2^2]","[x1^2, x2^2]","[1, x1, x2, x1^2]"],correctAnswer:1,explanation:"PolynomialFeatures of degree 2 without bias generates the original terms `[x1, x2]`, interaction terms `[x1*x2]`, and squared terms `[x1^2, x2^2]`, yielding 5 total features."},{id:4,question:"What utility class in `sklearn.preprocessing` allows wrapping an arbitrary custom Python function (like `np.log1p`) into a Scikit-learn transformer?",options:["FunctionTransformer","CustomPreprocessor","LambdaTransformer","UserDefinedEstimator"],correctAnswer:0,explanation:"sklearn.preprocessing.FunctionTransformer constructs a transformer from an arbitrary callable, enabling easy integration of stateless transformations into Scikit-learn pipelines."}],xe=[{name:"Debangshu",hours:12,score:45},{name:"Susmita",hours:35,score:92},{name:"Swadeep",hours:8,score:38},{name:"Tuhina",hours:24,score:78},{name:"Sachin",hours:18,score:62},{name:"Mahima",hours:28,score:84},{name:"Abhronila",hours:15,score:55}];function Qe(){const[l,_]=o.useState("interactive"),[h,X]=o.useState(0),[g,k]=o.useState(!1),[i,O]=o.useState("standard"),[m,P]=o.useState(150),[v,T]=o.useState(!1),[b,S]=o.useState(60),[p,C]=o.useState({}),[f,A]=o.useState(!1),y=[{name:"01_preprocessing_overview.py",code:Ke},{name:"02_numeric_scaling_and_binarizer.py",code:Ue},{name:"03_imputation_and_pipeline_prep.py",code:Ge}],a=r=>{navigator.clipboard.writeText(r),k(!0),setTimeout(()=>k(!1),2e3)},s=(r,x)=>{f||C(E=>({...E,[r]:x}))},t=()=>{let r=0;return Z.forEach(x=>{p[x.id]===x.correctAnswer&&r++}),r},d=v?[...xe,{name:"Outlier Case",hours:45,score:m}]:xe,u=d.map(r=>r.score),j=u.reduce((r,x)=>r+x,0)/u.length,w=Math.sqrt(u.map(r=>Math.pow(r-j,2)).reduce((r,x)=>r+x,0)/u.length),n=Math.min(...u),c=Math.max(...u),N=[...u].sort((r,x)=>r-x),z=Math.floor(N.length/2),D=N.length%2!==0?N[z]:(N[z-1]+N[z])/2,W=N[Math.floor(N.length*.25)],q=N[Math.floor(N.length*.75)]-W||1,be=d.map(r=>{let x=0,E="";return i==="standard"?(x=(r.score-j)/(w||1),E=`z = (x - ${j.toFixed(1)}) / ${w.toFixed(1)}`):i==="minmax"?(x=(r.score-n)/(c-n||1),E=`(x - ${n}) / (${c} - ${n})`):i==="robust"?(x=(r.score-D)/q,E=`(x - ${D.toFixed(1)}) / IQR(${q.toFixed(1)})`):i==="binarizer"?(x=r.score>=b?1:0,E=`x >= ${b} ? 1 : 0`):i==="poly"&&(x=Math.pow(r.score/10,2),E=`(score/10)^2 = ${x.toFixed(1)}`),{...r,transformed:typeof x=="number"?x.toFixed(2):x,desc:E}});return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsx("div",{className:"p-2.5 bg-sky-500/20 rounded-xl text-sky-400 border border-sky-500/30",children:e.jsx(ke,{className:"w-7 h-7"})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-semibold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20",children:"Topic 4 • Scikit-learn Overview"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"sklearn.preprocessing"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-bold text-white mt-1",children:"Data Preprocessing & Feature Transformations"})]})]}),e.jsxs("p",{className:"text-slate-400 text-sm md:text-base leading-relaxed",children:["Explore the rich arsenal of ",e.jsx("code",{className:"text-sky-300 font-mono",children:"sklearn.preprocessing"})," tools. Understand when and why to apply scaling, robust transformations, discretization, and polynomial feature expansions."]})]}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"flex border-b border-slate-800 mb-6 gap-2",children:[e.jsxs("button",{onClick:()=>_("interactive"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="interactive"?"border-sky-400 text-sky-400 bg-sky-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(F,{className:"w-4 h-4"}),"Preprocessing Studio"]}),e.jsxs("button",{onClick:()=>_("code"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="code"?"border-sky-400 text-sky-400 bg-sky-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(H,{className:"w-4 h-4"}),"Python Code Lab (",y.length,")"]}),e.jsxs("button",{onClick:()=>_("notes"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="notes"?"border-sky-400 text-sky-400 bg-sky-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(R,{className:"w-4 h-4"}),"Revision Notes"]}),e.jsxs("button",{onClick:()=>_("quiz"),className:`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${l==="quiz"?"border-sky-400 text-sky-400 bg-sky-500/10":"border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:[e.jsx(L,{className:"w-4 h-4"}),"Knowledge Check"]})]}),l==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:[{id:"standard",name:"StandardScaler",desc:"Z-score (μ=0, σ=1)"},{id:"minmax",name:"MinMaxScaler",desc:"Bounded in [0, 1]"},{id:"robust",name:"RobustScaler",desc:"Median & IQR (Outlier Proof)"},{id:"binarizer",name:"Binarizer",desc:"Threshold to 0 or 1"},{id:"poly",name:"PolynomialFeatures",desc:"Power / Interaction Terms"}].map(r=>e.jsxs("button",{onClick:()=>O(r.id),className:`p-3 rounded-xl border text-left transition-all ${i===r.id?"bg-sky-500/15 border-sky-500/60 shadow-lg shadow-sky-950/50":"bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-semibold text-slate-200 text-xs font-mono",children:r.name}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:r.desc})]},r.id))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2 mb-4",children:[e.jsx(ue,{className:"w-4 h-4 text-sky-400"}),"Experiment Controls"]}),e.jsxs("div",{className:"p-3.5 bg-slate-950/80 rounded-lg border border-slate-800/80 mb-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-medium text-slate-200 flex items-center gap-1.5",children:[e.jsx(Ce,{className:"w-3.5 h-3.5 text-amber-400"}),"Inject Extreme Outlier"]}),e.jsx("input",{type:"checkbox",checked:v,onChange:r=>T(r.target.checked),className:"w-4 h-4 rounded text-sky-500 focus:ring-sky-400 bg-slate-900 border-slate-700"})]}),v&&e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 mb-1",children:[e.jsx("span",{children:"Outlier Score Value:"}),e.jsx("span",{className:"font-mono text-amber-300",children:m})]}),e.jsx("input",{type:"range",min:"100",max:"300",step:"10",value:m,onChange:r=>P(Number(r.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]})]}),i==="binarizer"&&e.jsxs("div",{className:"p-3.5 bg-slate-950/80 rounded-lg border border-slate-800/80 mb-4 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300",children:[e.jsx("span",{children:"Binarizer Threshold:"}),e.jsx("span",{className:"font-mono text-sky-300 font-bold",children:b})]}),e.jsx("input",{type:"range",min:"40",max:"90",step:"5",value:b,onChange:r=>S(Number(r.target.value)),className:"w-full accent-sky-400 cursor-pointer"}),e.jsxs("div",{className:"text-[11px] text-slate-400",children:["Values >= ",b," become ",e.jsx("strong",{className:"text-emerald-400",children:"1"}),", otherwise ",e.jsx("strong",{className:"text-slate-400",children:"0"}),"."]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950/60 rounded-lg border border-slate-800 font-mono text-xs space-y-1.5 text-slate-300",children:[e.jsx("div",{className:"text-slate-400 font-semibold mb-1",children:"Dataset Statistics:"}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Mean (μ):"}),e.jsx("span",{className:"text-sky-300",children:j.toFixed(2)})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Std Dev (σ):"}),e.jsx("span",{className:"text-sky-300",children:w.toFixed(2)})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Median / IQR:"}),e.jsxs("span",{className:"text-emerald-300",children:[D.toFixed(1)," / ",q.toFixed(1)]})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Min / Max:"}),e.jsxs("span",{className:"text-amber-300",children:[n," / ",c]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-xs space-y-2",children:[e.jsx("div",{className:"font-semibold text-slate-300",children:"Formula in action:"}),e.jsxs("div",{className:"p-2.5 bg-slate-950 rounded font-mono text-sky-300 border border-slate-800",children:[i==="standard"&&"z = (x - mean) / standard_deviation",i==="minmax"&&"x_scaled = (x - min) / (max - min)",i==="robust"&&"x_robust = (x - median) / IQR",i==="binarizer"&&`f(x) = 1 if x >= ${b} else 0`,i==="poly"&&"f(x) = x^2 (degree=2 non-linear expansion)"]})]})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-5 overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("h3",{className:"font-semibold text-white flex items-center gap-2",children:[e.jsx(Te,{className:"w-4 h-4 text-sky-400"}),"Live Preprocessing Transformation Table"]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[d.length," samples"]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2.5",children:"Student"}),e.jsx("th",{className:"p-2.5",children:"Study Hrs"}),e.jsx("th",{className:"p-2.5",children:"Raw Score"}),e.jsx("th",{className:"p-2.5 text-sky-400",children:"Transformed Output"}),e.jsx("th",{className:"p-2.5 text-slate-400",children:"Calculation"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 font-mono",children:be.map((r,x)=>e.jsxs("tr",{className:`hover:bg-slate-800/40 transition-colors ${r.name.includes("Outlier")?"bg-amber-500/10 text-amber-200":""}`,children:[e.jsx("td",{className:"p-2.5 font-sans font-medium text-slate-200",children:r.name}),e.jsxs("td",{className:"p-2.5 text-slate-400",children:[r.hours,"h"]}),e.jsx("td",{className:"p-2.5 text-slate-300 font-semibold",children:r.score}),e.jsx("td",{className:"p-2.5 text-sky-300 font-bold bg-sky-500/5",children:r.transformed}),e.jsx("td",{className:"p-2.5 text-[11px] text-slate-400 truncate max-w-[150px]",children:r.desc})]},x))})]})})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-sky-950/30 to-slate-900 border border-sky-500/20 rounded-xl text-xs text-slate-300 leading-relaxed",children:[e.jsxs("strong",{className:"text-white block mb-1",children:[i==="robust"&&"Why RobustScaler shines here:",i==="standard"&&"Notice StandardScaler behavior:",i==="minmax"&&"Notice MinMaxScaler behavior:",i==="binarizer"&&"Notice Binarizer behavior:",i==="poly"&&"Notice Polynomial expansion:"]}),i==="robust"&&"When the outlier is enabled, notice how the scores for Debangshu and Susmita remain well-scaled because the median & IQR are unaffected by the 150+ outlier!",i==="standard"&&"When an outlier is injected, the mean shifts upward and standard deviation inflates, dragging all ordinary scores towards negative z-scores.",i==="minmax"&&"MinMaxScaler compresses the normal range into a tiny cluster near 0 when an extreme upper outlier is introduced.",i==="binarizer"&&"Converts quantitative grades into a binary classification flag (e.g. Pass/Distinction thresholding).",i==="poly"&&"Generates non-linear transformations allowing linear models (LinearRegression / LogisticRegression) to learn parabolic decision boundaries."]})]})]})]}),l==="code"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2 pb-2 border-b border-slate-800",children:y.map((r,x)=>e.jsx("button",{onClick:()=>X(x),className:`px-3.5 py-1.5 text-xs font-mono rounded-lg transition-all ${h===x?"bg-sky-600 text-white shadow-md shadow-sky-600/30":"bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:r.name},x))}),e.jsxs("div",{className:"bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400",children:y[h].name}),e.jsx("button",{onClick:()=>a(y[h].code),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400 transition-colors",children:g?e.jsxs(e.Fragment,{children:[e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Code"})]})})]}),e.jsx("pre",{className:"p-4 text-xs md:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-[500px]",children:y[h].code})]})]}),l==="notes"&&e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(R,{className:"w-5 h-5 text-sky-400"}),"Classroom Revision Notes: sklearn.preprocessing"]}),e.jsxs("button",{onClick:()=>a(me),className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400",children:[g?e.jsx(I,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(M,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy Notes"})]})]}),e.jsx("pre",{className:"text-xs md:text-sm font-mono text-slate-300 whitespace-pre-wrap leading-relaxed",children:me})]}),l==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-6",children:[e.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-semibold text-white flex items-center gap-2",children:[e.jsx(L,{className:"w-5 h-5 text-sky-400"}),"Topic 4 Quiz: Preprocessing Concepts"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate your knowledge of scalers, transformers, and data leakage safeguards."})]}),f&&e.jsxs("div",{className:"px-4 py-2 bg-sky-500/20 border border-sky-500/30 rounded-xl text-center",children:[e.jsx("div",{className:"text-xs uppercase text-sky-300 font-semibold",children:"Your Score"}),e.jsxs("div",{className:"text-xl font-bold text-white",children:[t()," / ",Z.length]})]})]}),e.jsx("div",{className:"space-y-6",children:Z.map((r,x)=>{p[r.id];const E=p[r.id]===r.correctAnswer;return e.jsxs("div",{className:"p-4 bg-slate-950/60 border border-slate-800 rounded-xl",children:[e.jsxs("div",{className:"text-sm font-semibold text-slate-200 mb-3 flex items-start gap-2",children:[e.jsxs("span",{className:"text-xs px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono mt-0.5",children:["Q",x+1]}),e.jsx("span",{children:r.question})]}),e.jsx("div",{className:"space-y-2 mb-3",children:r.options.map((he,$)=>{const re=p[r.id]===$;let V="bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900";return f?$===r.correctAnswer?V="bg-emerald-500/20 border-emerald-500/50 text-emerald-200":re&&!E&&(V="bg-rose-500/20 border-rose-500/50 text-rose-200"):re&&(V="bg-sky-500/20 border-sky-500/50 text-sky-200"),e.jsxs("button",{onClick:()=>s(r.id,$),className:`w-full text-left p-3 rounded-lg border text-xs md:text-sm transition-all flex items-center justify-between ${V}`,children:[e.jsx("span",{children:he}),f&&$===r.correctAnswer&&e.jsx(I,{className:"w-4 h-4 text-emerald-400 shrink-0"})]},$)})}),f&&e.jsxs("div",{className:"p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-400",children:[e.jsx("strong",{className:"text-sky-300 block mb-1",children:"Explanation:"}),r.explanation]})]},r.id)})}),e.jsx("div",{className:"mt-6 flex justify-end gap-3",children:f?e.jsxs("button",{onClick:()=>{C({}),A(!1)},className:"px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all flex items-center gap-2",children:[e.jsx(te,{className:"w-4 h-4"}),"Reset Quiz"]}):e.jsx("button",{onClick:()=>A(!0),disabled:Object.keys(p).length===0,className:"px-6 py-2.5 bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold transition-all shadow-lg shadow-sky-600/20",children:"Submit Answers"})})]})})]})]})}const st=Object.freeze(Object.defineProperty({__proto__:null,default:Qe},Symbol.toStringTag,{value:"Module"}));export{Je as T,Ze as a,et as b,tt as c,st as d};
