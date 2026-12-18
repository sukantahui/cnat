import{b as p,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as M}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T,P as I,F as L}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{cq as G,w as se,f as te,a as ae,h as ie,bb as Q,g as F,i as D,l as z,u as E,bn as ne,ba as re,x as oe,k as le,bo as ce,q as de,A as me,d as pe,c as ue,y as xe,cz as he}from"./vendor-icons-DglONwLN.js";const ye=`"""\r
Topic 0: Introduction to SciPy Ecosystem\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import scipy\r
import numpy as np\r
\r
# Display SciPy version and core configuration\r
print("--- SciPy Scientific Computing Stack ---")\r
print(f"SciPy Version : {scipy.__version__}")\r
print(f"NumPy Version : {np.__version__}")\r
\r
# Exploring core subpackages in SciPy\r
subpackages = {\r
    "scipy.stats": "Statistical functions and probability distributions",\r
    "scipy.spatial": "Spatial data structures and distance metrics",\r
    "scipy.linalg": "Advanced linear algebra with LAPACK/BLAS wrappers",\r
    "scipy.optimize": "Numerical optimization and root-finding routines",\r
    "scipy.integrate": "Numerical integration and differential equations",\r
    "scipy.signal": "Signal processing and filter designs",\r
    "scipy.ndimage": "Multi-dimensional image processing",\r
    "scipy.special": "Mathematical special functions (Gamma, Bessel, Error function)"\r
}\r
\r
print("\\n--- SciPy Functional Domains ---")\r
for module, desc in subpackages.items():\r
    print(f" • {module:<18}: {desc}")\r
`,be=`"""\r
Topic 0: Subpackage Quick Overview\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
from scipy import stats, spatial, linalg, optimize\r
import numpy as np\r
\r
# 1. scipy.stats example\r
data = [12, 15, 12, 18, 22, 25, 12, 30]\r
mean_val = np.mean(data)\r
mode_val = stats.mode(data, keepdims=False)\r
print(f"Data: {data}")\r
print(f"Mean: {mean_val:.2f}, Mode: {mode_val.mode} (count: {mode_val.count})")\r
\r
# 2. scipy.spatial distance\r
pt_a = np.array([1, 2])\r
pt_b = np.array([4, 6])\r
euc_dist = spatial.distance.euclidean(pt_a, pt_b)\r
print(f"Euclidean distance between {pt_a} and {pt_b}: {euc_dist:.4f}")\r
\r
# 3. scipy.linalg determinant\r
matrix_a = np.array([[2, 3], [1, 4]])\r
det_val = linalg.det(matrix_a)\r
print(f"Determinant of matrix:\\n{matrix_a}\\nDet = {det_val:.2f}")\r
\r
# 4. scipy.optimize 1D quadratic minimum: f(x) = (x - 3)^2 + 5\r
res = optimize.minimize_scalar(lambda x: (x - 3)**2 + 5)\r
print(f"Optimal x: {res.x:.4f}, Minimum value: {res.fun:.4f}")\r
`,fe=`"""\r
Topic 0: SciPy Architecture & Underlying Fortran/C Wrappers\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import scipy\r
import numpy as np\r
\r
# SciPy builds directly on top of NumPy ndarrays, adding highly optimized \r
# LAPACK, BLAS, and FFTPACK routines written in C and Fortran.\r
\r
print("--- SciPy Array Interoperability ---")\r
arr = np.array([2.5, 3.8, 1.9, 4.2, 5.1])\r
print("NumPy Array Object:", type(arr))\r
\r
# All SciPy functions consume standard NumPy arrays and return numpy arrays or namedtuples\r
from scipy import stats\r
z_scores = stats.zscore(arr)\r
print("Computed Z-Scores with scipy.stats.zscore:")\r
print(z_scores)\r
print("Result Type:", type(z_scores))\r
`,ge=`================================================================================\r
SCIPY OVERVIEW: TOPIC 0 - INTRODUCTION TO SCIPY\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SCIPY?\r
--------------------------------------------------------------------------------\r
- SciPy (pronounced "Sigh Pie") is the fundamental open-source Python library\r
  for scientific computing, advanced mathematics, signal processing, and machine\r
  learning foundations.\r
- Created by Travis Oliphant, Pearu Peterson, and Eric Jones (2001).\r
- Built on top of NumPy, utilizing optimized compiled libraries (LAPACK, BLAS,\r
  ARPACK, FFTPACK) written in C/Fortran for maximum execution speed.\r
\r
2. CORE SCIPY SUBPACKAGES & ROLES IN MACHINE LEARNING:\r
--------------------------------------------------------------------------------\r
1. scipy.stats    : Descriptive statistics, continuous/discrete distributions,\r
                    hypothesis testing (t-test, ANOVA, chi-square), z-scores.\r
2. scipy.spatial  : Distance metrics (Euclidean, Manhattan, Cosine, Minkowski),\r
                    KD-trees, Voronoi diagrams, Delaunay triangulation.\r
3. scipy.linalg   : Advanced matrix operations, LU/QR/SVD decomposition, eigenvalue\r
                    problems, matrix inverses, and system of linear equations.\r
4. scipy.optimize : Function minimization, loss curve optimization (BFGS, Nelder-Mead),\r
                    curve fitting (\`curve_fit\`), root finding.\r
5. scipy.integrate: Numerical calculus, definite integrals, ordinary differential\r
                    equations (ODEs).\r
6. scipy.signal   : Signal filtering, Fourier analysis, convolution, spectrograms.\r
7. scipy.ndimage  : Multidimensional image filters, morphology, segmentation.\r
8. scipy.special  : Mathematical special functions (Gamma, Beta, Bessel, Error).\r
\r
3. SCIPY VS NUMPY RELATIONSHIP:\r
--------------------------------------------------------------------------------\r
- NumPy provides the basic N-dimensional array object (\`ndarray\`) and basic element-wise\r
  arithmetic operations.\r
- SciPy provides high-level scientific and mathematical algorithms that operate on\r
  those NumPy ndarrays.\r
- Machine learning libraries like Scikit-Learn rely internally on SciPy for distance\r
  computations, sparse matrix operations (\`scipy.sparse\`), and numerical optimization.\r
`,ve=[{question:"What is SciPy and how does it relate to NumPy?",shortAnswer:"SciPy builds directly on top of NumPy arrays to provide high-level scientific and engineering algorithms.",explanation:"While NumPy provides the fundamental N-dimensional array object and basic vectorized mathematical operations, SciPy extends NumPy by implementing advanced numerical routines including numerical integration, optimization, probability distributions, hypothesis testing, signal processing, and spatial algorithms wrapped over compiled C/Fortran routines.",hint:"NumPy provides the data structure (ndarray); SciPy provides the advanced scientific algorithms.",level:"basic",codeExample:`import numpy as np
import scipy.stats as stats

# NumPy creates the array, SciPy performs advanced statistical analysis
data = np.array([12.5, 14.2, 13.8, 15.1, 14.9])
res = stats.describe(data)
print(res.mean, res.variance, res.skewness)`},{question:"Why can't we just use pure Python or NumPy for all statistical and scientific computing?",shortAnswer:"NumPy only provides elementary math; pure Python is too slow and lacks robust numerical solvers for complex calculus, optimization, and distributions.",explanation:"Pure Python loops carry massive bytecode interpretation overhead. NumPy solves basic elementwise arithmetic and basic linear algebra, but does not provide complete probability distribution models (PDF, CDF, PPF), nonlinear loss optimizers, sparse graph algorithms, or advanced statistical tests with exact p-values.",hint:"SciPy wraps decades of validated C, C++, and Fortran numerical algorithms (like BLAS, LAPACK, QUADPACK, MINPACK).",level:"basic",codeExample:`import scipy.optimize as opt

# Minimizing a nonlinear loss function: f(x) = x^2 + 10*sin(x)
result = opt.minimize_scalar(lambda x: x**2 + 10*np.sin(x))
print('Optimal x:', result.x)`},{question:"What are the primary subpackages of SciPy relevant to Machine Learning?",shortAnswer:"scipy.stats, scipy.spatial, scipy.linalg, scipy.optimize, and scipy.sparse.",explanation:"1) `scipy.stats`: Probability distributions, z-scores, skewness/kurtosis, t-tests, ANOVA.\n2) `scipy.spatial`: Distance metrics (cdist, pdist) and KDTree for fast KNN search.\n3) `scipy.linalg`: Matrix factorizations (SVD, LU, Cholesky, Schur) and fast BLAS/LAPACK solvers.\n4) `scipy.optimize`: Loss function minimization (BFGS, Nelder-Mead) and curve fitting.\n5) `scipy.sparse`: Memory-efficient matrices for text/TF-IDF and high-dimensional graphs.",hint:"Remember the 5 pillars: stats, spatial, linalg, optimize, sparse.",level:"basic",codeExample:`from scipy import stats, spatial, linalg, optimize, sparse

# Quick import check
print(stats.__file__)
print(spatial.__file__)`},{question:"How does SciPy achieve near-native C/Fortran execution speeds?",shortAnswer:"By wrapping low-level compiled numerical libraries (BLAS, LAPACK, FFTPACK, FITPACK) via Cython and C-extensions.",explanation:"SciPy acts as a high-level, pythonic interface over battle-tested Fortran and C numerical libraries (such as ATLAS, OpenBLAS, LAPACK, and Intel MKL). When you invoke a SciPy routine, the data buffer from the NumPy array is passed directly by memory pointer to the compiled library without copying, avoiding Python runtime overhead.",hint:"Zero-copy memory pointers allow C code to read NumPy array buffers directly.",level:"moderate",codeExample:`import scipy.linalg as la

# Check BLAS/LAPACK backend linked to SciPy
print(la.blas.find_best_blas_type())
print(la.__file__)`},{question:"How is scipy.stats utilized in feature engineering and preprocessing?",shortAnswer:"For standardizing features (z-score), handling skewness (Box-Cox, Yeo-Johnson), and detecting anomalous outliers.",explanation:"Before feeding data into machine learning estimators, features often violate normality assumptions. `scipy.stats.zscore` computes standardized deviations, `scipy.stats.boxcox` transforms skewed non-normal distributions into Gaussian shapes, and `scipy.stats.trim_mean` calculates outlier-robust centers.",hint:"Box-Cox and z-scores stabilize variance and align data with Gaussian assumptions.",level:"moderate",codeExample:`from scipy import stats
import numpy as np

data = np.array([10, 12, 14, 15, 18, 22, 150])
# Compute z-scores to identify outliers (|z| > 3)
z_scores = stats.zscore(data)
outliers = data[np.abs(z_scores) > 2.5]
print('Outliers detected:', outliers)`},{question:"What is the difference between scipy.spatial.distance.pdist and scipy.spatial.distance.cdist?",shortAnswer:"pdist computes pairwise distances between observations within a single dataset; cdist computes distances between two distinct collections.",explanation:"`pdist(X)` computes the pairwise distance between all pairs of rows in matrix X, returning a condensed 1D array of shape (N*(N-1)/2,). `cdist(XA, XB)` computes the cross-distance matrix between rows in XA and rows in XB, returning a 2D matrix of shape (M, N). In KNN classification, `cdist(X_test, X_train)` calculates query-to-training distances instantly.",hint:"pdist = Pairwise within one array; cdist = Cross-distance between two different arrays.",level:"advanced",codeExample:`from scipy.spatial.distance import cdist
import numpy as np

train_points = np.array([[1, 2], [3, 4], [5, 6]])
test_query = np.array([[2, 3]])
# Compute distance from test query to all training points
dists = cdist(test_query, train_points, metric='euclidean')
print('Distances to training samples:', dists)`},{question:"How does Scikit-Learn rely internally on SciPy?",shortAnswer:"Scikit-Learn uses SciPy for sparse matrix representations (scipy.sparse), KD-Trees for KNN, loss optimization, and linear algebra.",explanation:"Scikit-Learn does not reinvent scientific algorithms. For example, text vectorizers (`TfidfVectorizer`, `CountVectorizer`) output `scipy.sparse.csr_matrix` instances. Nearest neighbors algorithms utilize `scipy.spatial.KDTree` and `cKDTree`. Ridge regression and SVD decomposition use `scipy.linalg` solvers.",hint:"Scikit-Learn builds ML abstractions on top of SciPy's numerical foundation.",level:"moderate",codeExample:`from scipy.sparse import csr_matrix
# Many scikit-learn models natively accept and return CSR sparse matrices
row = np.array([0, 0, 1, 2])
col = np.array([0, 2, 2, 0])
data = np.array([1, 2, 3, 4])
sparse_mat = csr_matrix((data, (row, col)), shape=(3, 3))
print(sparse_mat.toarray())`},{question:"What is the memory and architectural structure of SciPy distributions in scipy.stats?",shortAnswer:"scipy.stats distributions are frozen or continuous/discrete object classes providing unified methods: .pdf(), .cdf(), .ppf(), and .rvs().",explanation:"All continuous random variables inherit from `scipy.stats.rv_continuous`, and discrete variables inherit from `scipy.stats.rv_discrete`. They expose a standard API: `.pdf(x)` (probability density), `.cdf(x)` (cumulative density), `.ppf(q)` (percent point function / inverse CDF), and `.rvs(size)` (random variate sampling).",hint:"Remember the 4 core methods: pdf (density), cdf (cumulative probability), ppf (quantile lookup), rvs (sampling).",level:"advanced",codeExample:`from scipy.stats import norm

# Standard normal distribution N(mu=0, sigma=1)
prob_less_than_1 = norm.cdf(1.0)  # ~0.8413
quantile_95 = norm.ppf(0.95)       # ~1.6448
samples = norm.rvs(size=5, random_state=42)
print('CDF(1.0):', prob_less_than_1, '| 95th percentile:', quantile_95)`}],U=[{id:"stats",name:"scipy.stats",title:"Statistical Distributions & Hypothesis Testing",desc:"Probability distributions (Normal, Student-t, Poisson), descriptive stats (z-score, skew, kurtosis), and hypothesis testing.",icon:G,color:"#38bdf8",methods:["stats.norm","stats.ttest_ind","stats.zscore","stats.describe","stats.mode"],mlUse:"Feature standardization, p-value hypothesis testing, distribution fitting, outlier detection."},{id:"spatial",name:"scipy.spatial",title:"Spatial Data & Distance Metrics",desc:"Distance algorithms (Euclidean, Cityblock, Cosine, Minkowski), KDTree for rapid KNN spatial search, and Delaunay triangulation.",icon:se,color:"#818cf8",methods:["distance.euclidean","distance.cityblock","distance.cosine","KDTree","Voronoi"],mlUse:"K-Nearest Neighbors indexing, embedding similarity metrics, clustering centroid matching."},{id:"linalg",name:"scipy.linalg",title:"Advanced Linear Algebra & Decompositions",desc:"Fast BLAS/LAPACK solvers, matrix inverses, eigenvalues, eigenvectors, SVD, LU, and Cholesky matrix factorizations.",icon:te,color:"#34d399",methods:["linalg.inv","linalg.solve","linalg.det","linalg.eig","linalg.svd"],mlUse:"PCA dimensionality reduction, ordinary least squares linear regression, matrix inversion."},{id:"optimize",name:"scipy.optimize",title:"Numerical Optimization & Curve Fitting",desc:"Loss minimization algorithms (BFGS, Nelder-Mead, L-BFGS-B), non-linear least squares curve fitting, and root finding.",icon:ae,color:"#f59e0b",methods:["optimize.minimize","optimize.curve_fit","optimize.root","optimize.least_squares"],mlUse:"Custom cost function optimization, logistic sigmoid parameter fitting, hyperparameter search."},{id:"sparse",name:"scipy.sparse",title:"Sparse Matrices & Compressed Storage",desc:"Compressed Sparse Row (CSR), CSC, and COO matrix representations to store high-dimensional sparse datasets with 99% RAM savings.",icon:ie,color:"#ec4899",methods:["sparse.csr_matrix","sparse.csc_matrix","sparse.eye","sparse.vstack","sparse.linalg.svds"],mlUse:"TF-IDF text feature matrices, graph adjacency matrices, recommendation collaborative filtering."}],B=[{id:"part1",fileName:"01_intro_scipy_ecosystem.py",title:"1. SciPy Ecosystem & Architecture",badge:"Ecosystem Overview",code:ye,summary:"Demonstrates how SciPy sits on top of NumPy, passing raw contiguous memory buffers directly into C/Fortran solvers."},{id:"part2",fileName:"02_subpackage_overview.py",title:"2. Core Subpackages & Essential Modules",badge:"Subpackage Tour",code:be,summary:"Walks through scipy.stats, scipy.spatial, scipy.linalg, and scipy.optimize with concrete ML examples."},{id:"part3",fileName:"03_scipy_architecture.py",title:"3. Compiled C/BLAS Acceleration Check",badge:"Low-Level Performance",code:fe,summary:"Inspects underlying BLAS/LAPACK linking, confirming hardware SIMD acceleration across numerical routines."}];function we(){const[o,f]=p.useState("interactive"),[u,g]=p.useState("part1"),[i,y]=p.useState(U[0]),c=B.find(r=>r.id===u)||B[0];return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(Q,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 0"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Introduction to SciPy"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"The cornerstone of scientific Python. Explore SciPy’s high-performance compiled mathematical subpackages powering classical statistics, spatial metrics, linear algebra, and machine learning optimization."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Ecosystem Studio",icon:F},{id:"code",label:"Python Code Lab",icon:D},{id:"notes",label:"Revision Notes",icon:z},{id:"quiz",label:"Practice & FAQs",icon:E}].map(r=>{const l=r.icon,n=o===r.id;return e.jsxs("button",{onClick:()=>f(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${n?"bg-emerald-600 text-white shadow-lg shadow-emerald-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(l,{className:"w-4 h-4"}),e.jsx("span",{children:r.label})]},r.id)})})]}),o==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(ne,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Scientific Python Software Stack"})]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Layered Architecture"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold",children:"Layer 4: ML Frameworks"}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"Scikit-Learn, PyTorch"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Estimators, Neural Nets, Model Selection pipelines."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold",children:"Layer 3: Scientific Algorithms"}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"SciPy"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Stats distributions, KDTree spatial search, numerical optimizers."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold",children:"Layer 2: N-D Array Engine"}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"NumPy & Pandas"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Fast contiguous ndarrays, vectorized SIMD math, tabular frames."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 space-y-1.5",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold",children:"Layer 1: Compiled Kernels"}),e.jsx("h4",{className:"text-sm font-bold text-white",children:"C / Fortran / BLAS"}),e.jsx("p",{className:"text-xs text-slate-300",children:"LAPACK, OpenBLAS, MKL hardware vectorized primitives."})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-slate-300 uppercase tracking-wider",children:"Select SciPy Subpackage"}),e.jsx("div",{className:"space-y-2",children:U.map(r=>{const l=r.icon,n=i.id===r.id;return e.jsxs("button",{onClick:()=>y(r),className:`w-full p-3.5 rounded-xl border text-left transition-all duration-150 flex items-start gap-3 ${n?"bg-slate-850 border-emerald-500/80 shadow-md shadow-emerald-950/50":"bg-slate-900/70 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"p-2 rounded-lg shrink-0 mt-0.5",style:{backgroundColor:`${r.color}20`,color:r.color},children:e.jsx(l,{className:"w-4 h-4"})}),e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-white block",children:r.name}),e.jsx("span",{className:"text-[11px] text-slate-400 block line-clamp-1",children:r.title})]})]},r.id)})})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 rounded-xl",style:{backgroundColor:`${i.color}20`,color:i.color},children:e.jsx(i.icon,{className:"w-6 h-6"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:i.name}),e.jsx("p",{className:"text-xs text-slate-400",children:i.title})]})]}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"High-Performance C/Fortran"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Functional Description"}),e.jsx("p",{className:"text-sm text-slate-200 leading-relaxed",children:i.desc})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5",children:"Core Functions & Classes"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:i.methods.map((r,l)=>e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300",children:r},l))})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("h4",{className:"text-xs font-semibold text-indigo-400 uppercase tracking-wider",children:"🎯 Machine Learning Application"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:i.mlUse})]})]})]})]})]}),o==="code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:B.map(r=>e.jsxs("button",{onClick:()=>g(r.id),className:`p-3.5 rounded-xl border text-left transition-all ${u===r.id?"bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-950/40 scale-[1.02]":"bg-slate-900/80 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsx("span",{className:`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${u===r.id?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:r.badge}),e.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:".py"})]}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:r.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-1 mt-1",children:r.summary})]},r.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-emerald-300",children:c.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:c.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"SciPy Demonstration Lab"})]}),e.jsx(M,{fileModule:c.code,title:c.fileName})]})]}),o==="notes"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx(T,{note:"Mastering SciPy is the bridge between pure mathematical theory and scalable machine learning engineering. While NumPy stores your matrices, SciPy gives you the statistical inference, probability calculus, and numerical solvers required to understand how algorithms converge under the hood. — Sukanta Hui, Barrackpore ML Lab"}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{content:ge,title:"Introduction to SciPy — Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 0 Study Note",downloadFileName:"scipy_intro_note.txt"})})]}),o==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsx(L,{title:"Introduction to SciPy — Domain FAQs",subtitle:"Master essential scientific Python architecture, subpackage roles, and ML integration patterns",questions:ve})})]})})}const Ye=Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})),Ne=`"""\r
Topic 1: Installing and Importing SciPy\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
# Installation Commands:\r
# 1. Standard pip:\r
#    pip install scipy\r
# 2. Upgrade existing installation:\r
#    pip install -U scipy\r
# 3. Conda environment:\r
#    conda install -c conda-forge scipy\r
# 4. Poetry environment:\r
#    poetry add scipy\r
\r
import scipy\r
import numpy as np\r
\r
print(f"Successfully loaded SciPy: version {scipy.__version__}")\r
print(f"SciPy installation path: {scipy.__file__}")\r
`,Se=`"""\r
Topic 1: Explicit Submodule Importing in SciPy\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
# IMPORTANT: Unlike some libraries, SciPy does NOT automatically load all \r
# subpackages when you do \`import scipy\`. You MUST explicitly import submodules!\r
\r
# Correct & Idiomatic Imports:\r
from scipy import stats\r
from scipy import spatial\r
from scipy import linalg\r
from scipy import optimize\r
\r
print("--- Subpackages Explicitly Imported ---")\r
print("scipy.stats:", stats)\r
print("scipy.spatial:", spatial)\r
print("scipy.linalg:", linalg)\r
print("scipy.optimize:", optimize)\r
\r
# Example: Using stats directly\r
norm_dist = stats.norm(loc=0, scale=1)\r
print(f"Normal distribution mean: {norm_dist.mean()}, std: {norm_dist.std()}")\r
`,je=`"""\r
Topic 1: System Diagnostic and Linear Algebra Backend Check\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import scipy\r
import numpy as np\r
import sys\r
\r
print("--- System Diagnostic Environment ---")\r
print(f"Python Version : {sys.version.split()[0]}")\r
print(f"NumPy Version  : {np.__version__}")\r
print(f"SciPy Version  : {scipy.__version__}")\r
\r
# Checking BLAS / LAPACK configurations in SciPy\r
try:\r
    from scipy.linalg import blas, lapack\r
    print(f"BLAS prefix    : {blas.find_best_blas_type()[0]}")\r
    print("BLAS / LAPACK hardware acceleration is active.")\r
except Exception as e:\r
    print("Diagnostics note:", e)\r
`,Pe=`================================================================================\r
SCIPY OVERVIEW: TOPIC 1 - INSTALLING AND IMPORTING SCIPY\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. INSTALLATION METHODS:\r
--------------------------------------------------------------------------------\r
- Standard Pip:\r
    pip install -U scipy\r
- Anaconda / Conda Forge:\r
    conda install -c conda-forge scipy\r
- Poetry / Pipenv:\r
    poetry add scipy\r
\r
2. THE EXPLICIT IMPORT RULE (CRITICAL GOTCHA):\r
--------------------------------------------------------------------------------\r
- In Python, running \`import scipy\` does NOT automatically populate submodules into\r
  the namespace.\r
- Doing \`scipy.stats.norm\` after just \`import scipy\` will raise an AttributeError!\r
- Always import subpackages explicitly:\r
    from scipy import stats\r
    from scipy import spatial\r
    from scipy import linalg\r
    from scipy import optimize\r
\r
3. HARDWARE ACCELERATION & BACKENDS:\r
--------------------------------------------------------------------------------\r
- SciPy automatically links against OpenBLAS, MKL, or Apple Accelerate.\r
- Inspect version info:\r
    import scipy\r
    print(scipy.__version__)\r
- Inspecting configurations:\r
    scipy.show_config()\r
`,_e=[{question:"Why does `import scipy` alone NOT automatically import submodules like `scipy.stats` or `scipy.optimize`?",shortAnswer:"SciPy uses lazy/explicit submodule loading to prevent loading hundreds of megabytes of compiled C/Fortran libraries into RAM on startup.",explanation:"SciPy is composed of dozens of heavy compiled extensions. If `import scipy` automatically imported all subpackages, initial import time would be sluggish and consume excessive memory. Therefore, SciPy follows Python PEP recommendations requiring explicit submodule imports such as `import scipy.stats as stats` or `from scipy import spatial`.",hint:"Explicit submodule imports prevent memory bloat and keep startup fast.",level:"basic",codeExample:`import scipy
# This will raise AttributeError: module 'scipy' has no attribute 'stats'
# print(scipy.stats.describe([1, 2, 3]))

# Correct standard practice:
import scipy.stats as stats
print(stats.describe([1, 2, 3]))`},{question:"What is the recommended installation command for SciPy on production systems?",shortAnswer:"`pip install scipy` or `conda install scipy`.",explanation:"For standard Python virtual environments, `pip install scipy` downloads pre-compiled binary wheels including optimized BLAS and LAPACK shared libraries. In Conda environments, `conda install -c conda-forge scipy` links against Intel MKL or OpenBLAS automatically.",hint:"Always install inside an activated virtual environment (venv or conda).",level:"basic",codeExample:`# In terminal:
pip install --upgrade pip
pip install scipy numpy pandas matplotlib

# In Python sanity verification:
import scipy
print(scipy.__version__)
print(scipy.__file__)`},{question:"How do you check which underlying BLAS and LAPACK linear algebra acceleration engines SciPy is linked against?",shortAnswer:"Using `scipy.show_config()` or `scipy.__config__.show()`.",explanation:"`scipy.show_config()` inspects the active compilation flags and prints the detected acceleration libraries (such as OpenBLAS, Intel MKL, Accelerate, or ATLAS) and compiler info. This verifies whether your hardware vectorization (AVX-512, NEON) is active.",hint:"show_config() prints detailed build-time and runtime hardware linking information.",level:"moderate",codeExample:`import scipy
scipy.show_config()

import scipy.linalg as la
print('Active BLAS wrapper:', la.blas.find_best_blas_type())`},{question:"Why should `from scipy import *` NEVER be used in production ML pipelines?",shortAnswer:"It causes severe namespace pollution and silently overwrites Python built-ins and NumPy functions.",explanation:"Wildcard imports pollute the global namespace with thousands of identifiers. Many function names clash with Python built-ins or NumPy (e.g., `any`, `all`, `sum`, `round`), creating unpredictable, silent numerical bugs and breaking static analysis tools like flake8 and mypy.",hint:"Always use explicit namespace aliases like `import scipy.stats as stats` or `import scipy.linalg as la`.",level:"basic",codeExample:`# BAD PRACTICE:
# from scipy import *

# PRODUCTION STANDARD:
import scipy.stats as stats
import scipy.spatial.distance as dist
import scipy.linalg as la`},{question:"How does SciPy handle system dependencies across Linux, Windows, and macOS?",shortAnswer:"Modern SciPy distributes self-contained binary wheels via PyPI that bundle all required compiled C/Fortran runtimes.",explanation:"Historically, users had to compile Fortran and C compilers (gfortran, gcc) manually. Today, official wheels on PyPI (manylinux, win_amd64, macosx_arm64) bundle OpenBLAS and gfortran runtime DLLs/shared objects directly, allowing seamless installation without external compilers.",hint:"Wheel binaries (.whl) eliminate the need for local Fortran/C compilers.",level:"moderate",codeExample:`import platform
import scipy

print('OS:', platform.system())
print('SciPy Version:', scipy.__version__)
print('Python Version:', platform.python_version())`},{question:"What is the standard naming convention for importing SciPy submodules in data science?",shortAnswer:"`import scipy.stats as stats`, `import scipy.linalg as la`, `import scipy.optimize as opt`, `import scipy.spatial as spatial`.",explanation:"The data science community follows standard canonical aliases to maintain clear, readable code across teams: `stats` for statistics, `la` or `linalg` for linear algebra, `opt` for optimization, `distance` for spatial distance metrics, and `sparse` for sparse matrices.",hint:"Canonical aliases make your code immediately readable by other ML engineers.",level:"basic",codeExample:`import scipy.stats as stats
import scipy.optimize as opt
import scipy.linalg as la
import scipy.spatial.distance as pdist
import scipy.sparse as sp`},{question:"What should you do if you encounter `ModuleNotFoundError: No module named 'scipy'` in a Jupyter notebook?",shortAnswer:"Verify that Jupyter is using the specific virtual environment kernel where SciPy was installed.",explanation:"Often Jupyter Notebook runs on a global base Python kernel while SciPy was installed in a custom virtual environment. Running `!python -m pip install scipy` inside the notebook or registering the venv with `python -m ipykernel install --user --name=myenv` resolves the environment mismatch.",hint:"Check sys.executable to confirm the kernel matches your active environment.",level:"moderate",codeExample:`import sys
print('Jupyter running on Python interpreter at:', sys.executable)
# In notebook cell:
# !{sys.executable} -m pip install scipy`},{question:"How can you programmatically verify that all required SciPy subpackages are functional in an automated CI/CD pipeline?",shortAnswer:"By writing a unit smoke-test that imports each core subpackage and executes a minimal numerical routine.",explanation:"A CI/CD sanity test imports `stats`, `spatial`, `linalg`, and `optimize`, runs a sample `stats.norm.cdf(0)`, `la.inv([[1, 2], [3, 4]])`, and `cdist([[0]], [[1]])`, asserting valid numerical output before deploying container images to production.",hint:"Smoke tests ensure dynamic C-extensions load properly inside Docker containers.",level:"advanced",codeExample:`import scipy.stats as stats
import scipy.linalg as la
import scipy.spatial.distance as dist

# Smoke test assertion:
assert abs(stats.norm.cdf(0) - 0.5) < 1e-6
assert la.inv([[1, 0], [0, 1]]).shape == (2, 2)
assert dist.euclidean([0, 0], [3, 4]) == 5.0
print('All SciPy subpackage smoke tests PASSED!')`}],W=[{name:"scipy.stats",alias:"import scipy.stats as stats",role:"Probability distributions, hypothesis tests, descriptive metrics",color:"#38bdf8"},{name:"scipy.spatial",alias:"import scipy.spatial.distance as pdist",role:"KD-Tree, spatial distances (Euclidean, Manhattan, Cosine)",color:"#818cf8"},{name:"scipy.linalg",alias:"import scipy.linalg as la",role:"Direct LAPACK/BLAS wrappers, matrix inversion, eigenvalue solver",color:"#34d399"},{name:"scipy.optimize",alias:"import scipy.optimize as opt",role:"Minimization routines, BFGS, least-squares curve fitting",color:"#f59e0b"},{name:"scipy.sparse",alias:"import scipy.sparse as sp",role:"Memory-efficient matrices (CSR, CSC, COO) for high-dimensional ML",color:"#ec4899"},{name:"scipy.integrate",alias:"import scipy.integrate as integrate",role:"Definite numerical integrals, quad, ODE solvers",color:"#a855f7"}],$=[{id:"part1",fileName:"01_pip_install_scipy.py",title:"1. Installation & Environment Verification",badge:"Install & Setup",code:Ne,summary:"Standard pip and conda installation verification, version checking, and path location."},{id:"part2",fileName:"02_import_submodules.py",title:"2. Explicit Submodule Import Conventions",badge:"Namespaces & Imports",code:Se,summary:"Demonstrates why explicit subpackage imports are mandatory and contrasts with dangerous wildcard imports."},{id:"part3",fileName:"03_system_check_and_versions.py",title:"3. BLAS & Hardware Acceleration Sanity",badge:"System Configuration",code:je,summary:"Inspects show_config() and checks compiler flags and OpenBLAS/MKL acceleration linkage."}];function ke(){const[o,f]=p.useState("interactive"),[u,g]=p.useState("part1"),[i,y]=p.useState("pip"),[c,r]=p.useState(W[0]),l=$.find(n=>n.id===u)||$[0];return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 border border-sky-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(re,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 1"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"Installation & Submodule Architecture"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Mastering the installation pipelines, explicit submodule importing standards, lazy-loading conventions, and hardware BLAS/LAPACK linking in SciPy."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Setup Studio",icon:F},{id:"code",label:"Python Code Lab",icon:D},{id:"notes",label:"Revision Notes",icon:z},{id:"quiz",label:"Practice & FAQs",icon:E}].map(n=>{const d=n.icon,s=o===n.id;return e.jsxs("button",{onClick:()=>f(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${s?"bg-sky-600 text-white shadow-lg shadow-sky-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(d,{className:"w-4 h-4"}),e.jsx("span",{children:n.label})]},n.id)})})]}),o==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(oe,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Package Manager Terminal Command Builder"})]}),e.jsx("div",{className:"flex gap-2",children:["pip","conda","poetry","docker"].map(n=>e.jsx("button",{onClick:()=>y(n),className:`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition ${i===n?"bg-sky-500/20 text-sky-300 border border-sky-500/40":"bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"}`,children:n},n))})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# Run in your activated virtual environment terminal:"}),e.jsx("div",{className:"text-emerald-400 font-bold text-sm bg-slate-900 p-3 rounded-lg border border-slate-800 flex items-center justify-between",children:e.jsxs("span",{children:[i==="pip"&&"$ pip install --upgrade pip && pip install scipy numpy pandas",i==="conda"&&"$ conda install -c conda-forge scipy numpy pandas",i==="poetry"&&"$ poetry add scipy numpy pandas",i==="docker"&&"$ RUN pip install --no-cache-dir scipy numpy pandas"]})}),e.jsx("p",{className:"text-slate-400 text-[11px]",children:"💡 All binary wheels are pre-compiled with OpenBLAS / LAPACK runtime acceleration for instant installation."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-slate-300 uppercase tracking-wider",children:"Select Submodule"}),e.jsx("div",{className:"space-y-2",children:W.map(n=>{const d=c.name===n.name;return e.jsxs("button",{onClick:()=>r(n),className:`w-full p-3 rounded-xl border text-left transition-all ${d?"bg-slate-850 border-sky-500 text-white shadow-md shadow-sky-950/40":"bg-slate-900/70 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-mono text-xs font-bold text-sky-300",children:n.name}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400",children:"Subpackage"})]}),e.jsx("p",{className:"text-[11px] text-slate-400 mt-1 line-clamp-1",children:n.role})]},n.name)})})]}),e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:c.name}),e.jsx("p",{className:"text-xs text-slate-400",children:c.role})]}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold bg-sky-500/10 text-sky-300 border border-sky-500/30",children:"Production Canonical Alias"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-semibold uppercase tracking-wider block",children:"Recommended Python Import Syntax:"}),e.jsx("code",{className:"text-emerald-400 font-mono text-sm font-bold block bg-slate-900 p-2.5 rounded-lg border border-slate-800",children:c.alias})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2 font-bold text-amber-300",children:[e.jsx(le,{className:"w-4 h-4 text-amber-400"}),e.jsx("span",{children:"Why Lazy Loading Matters:"})]}),e.jsxs("p",{children:["SciPy intentionally does not import subpackages upon ",e.jsx("code",{children:"import scipy"}),". Subpackages must be imported explicitly (e.g. ",e.jsx("code",{children:"import scipy.stats as stats"}),") to prevent loading hundreds of megabytes of compiled C/Fortran libraries on application startup."]})]})]})]})]}),o==="code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:$.map(n=>e.jsxs("button",{onClick:()=>g(n.id),className:`p-3.5 rounded-xl border text-left transition-all ${u===n.id?"bg-sky-950/40 border-sky-500 shadow-md shadow-sky-950/40 scale-[1.02]":"bg-slate-900/80 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsx("span",{className:`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${u===n.id?"bg-sky-500/20 text-sky-300 border-sky-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:n.badge}),e.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:".py"})]}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:n.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-1 mt-1",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-sky-300",children:l.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:l.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Installation & Import Suite"})]}),e.jsx(M,{fileModule:l.code,title:l.fileName})]})]}),o==="notes"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx(T,{note:"A common pitfall for beginners is typing `import scipy` and expecting `scipy.stats` to be accessible. Always use explicit submodule imports. This ensures clean code, avoids namespace collisions, and keeps memory overhead minimal. — Sukanta Hui, Barrackpore ML Lab"}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{content:Pe,title:"Installation & Submodule Structure — Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 1 Study Note",downloadFileName:"scipy_install_and_submodules_note.txt"})})]}),o==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsx(L,{title:"Installation & Submodule Architecture — Domain FAQs",subtitle:"Master package managers, explicit namespace imports, lazy loading, and BLAS verification",questions:_e})})]})})}const Ze=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})),Ce=`"""\r
Topic 2: SciPy vs NumPy Functional Comparison\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import linalg, stats\r
\r
# NumPy: Focuses on core array storage and basic element-wise vector operations\r
data = np.array([10, 12, 23, 23, 16, 23, 21, 16])\r
print("--- NumPy Capabilities ---")\r
print(f"NumPy Mean   : {np.mean(data)}")\r
print(f"NumPy Std Dev: {np.std(data):.4f}")\r
\r
# SciPy: High-level scientific algorithms, complete distribution analysis & stats\r
print("\\n--- SciPy Extended Capabilities ---")\r
mode_res = stats.mode(data, keepdims=False)\r
skew_res = stats.skew(data)\r
kurt_res = stats.kurtosis(data)\r
\r
print(f"SciPy Mode    : {mode_res.mode} (count: {mode_res.count})")\r
print(f"SciPy Skewness: {skew_res:.4f}")\r
print(f"SciPy Kurtosis: {kurt_res:.4f}")\r
`,Ae=`"""\r
Topic 2: Linear Algebra Comparison: numpy.linalg vs scipy.linalg\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
import scipy.linalg as la\r
\r
# scipy.linalg always compiles with full LAPACK/BLAS acceleration and offers \r
# broader matrix decompositions (LU, Schur, Cholesky, QR, Hessenberg).\r
\r
A = np.array([[4, 3], [6, 3]], dtype=float)\r
\r
# 1. Solving linear system Ax = b\r
b = np.array([20, 36], dtype=float)\r
x = la.solve(A, b)\r
print(f"Matrix A:\\n{A}")\r
print(f"Vector b: {b}")\r
print(f"Solution x via scipy.linalg.solve: {x}")\r
\r
# 2. LU Decomposition: A = P * L * U\r
P, L, U = la.lu(A)\r
print("\\n--- LU Decomposition (scipy.linalg.lu) ---")\r
print("Permutation P:\\n", P)\r
print("Lower L:\\n", L)\r
print("Upper U:\\n", U)\r
`,Me=`"""\r
Topic 2: Memory Efficiency with scipy.sparse Matrices\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import sparse\r
\r
# High-dimensional NLP text data (TF-IDF, Bag of Words) contains mostly zeros.\r
# SciPy sparse matrices store only non-zero entries, saving gigabytes of RAM.\r
\r
# Create a 1000x1000 dense matrix with 99% zeros\r
dense_matrix = np.zeros((1000, 1000))\r
dense_matrix[10, 20] = 5.0\r
dense_matrix[500, 800] = 12.5\r
\r
# Convert to Compressed Sparse Row (CSR) matrix\r
csr_matrix = sparse.csr_matrix(dense_matrix)\r
\r
dense_bytes = dense_matrix.nbytes\r
sparse_bytes = csr_matrix.data.nbytes + csr_matrix.indices.nbytes + csr_matrix.indptr.nbytes\r
\r
print("--- Memory Comparison for 1000x1000 Matrix ---")\r
print(f"Dense NumPy Array Size   : {dense_bytes / 1024:.2f} KB")\r
print(f"SciPy CSR Sparse Matrix  : {sparse_bytes / 1024:.2f} KB")\r
print(f"Memory Savings Ratio     : {dense_bytes / sparse_bytes:.1f}x reduction")\r
`,Te="================================================================================\r\nSCIPY OVERVIEW: TOPIC 2 - SCIPY VS NUMPY\r\nClassroom Notes | Coder & AccoTax (Barrackpore)\r\nInstructor: Sukanta Hui\r\n================================================================================\r\n\r\n1. CORE ARCHITECTURAL ROLES:\r\n--------------------------------------------------------------------------------\r\n| Feature                | NumPy                                | SciPy                                   |\r\n|------------------------|--------------------------------------|-----------------------------------------|\r\n| Primary Data Structure | `np.ndarray`                         | Uses NumPy `ndarray`                    |\r\n| Functional Scope       | Fundamental array ops, indexing,    | High-level scientific algorithms,       |\r\n|                        | basic math, simple linear algebra   | distributions, spatial metrics, solvers |\r\n| Linear Algebra         | `numpy.linalg` (subset)              | `scipy.linalg` (full LAPACK/BLAS suite) |\r\n| Statistical Tools      | `mean`, `std`, `var`, `median`       | `zscore`, `skew`, `kurtosis`, `ttest`   |\r\n| Sparse Matrices        | No native support                    | `scipy.sparse` (CSR, CSC, COO, DOK)     |\r\n| Optimization Routines  | None                                 | `scipy.optimize` (BFGS, Nelder-Mead)    |\r\n\r\n2. WHEN TO USE NUMPY VS SCIPY:\r\n--------------------------------------------------------------------------------\r\n- Use NumPy when:\r\n  * Creating, indexing, reshaping, slicing, or broadcasting multi-dimensional arrays.\r\n  * Performing basic vector/matrix arithmetic (+, -, *, dot product).\r\n- Use SciPy when:\r\n  * Performing hypothesis testing, calculating p-values or z-scores (`scipy.stats`).\r\n  * Computing pairwise distances (Euclidean, Manhattan, Cosine) for ML (`scipy.spatial`).\r\n  * Solving systems of linear equations, LU/QR decomposition (`scipy.linalg`).\r\n  * Minimizing cost/loss functions or performing curve fitting (`scipy.optimize`).\r\n  * Handling high-dimensional sparse feature matrices in NLP / recommendation systems.\r\n",Ie=[{question:"What is the primary conceptual distinction between NumPy and SciPy?",shortAnswer:"NumPy provides basic array manipulation and element-wise arithmetic; SciPy provides full-fledged scientific routines and mathematical modeling.",explanation:"NumPy is designed as a foundational array library offering the N-dimensional `ndarray` object, broadcasting, and elementary math. SciPy takes those NumPy arrays as inputs to perform complex scientific tasks: calculating exact probability integrals, optimizing loss functions, computing sparse matrix multiplications, and executing advanced statistical hypothesis tests.",hint:"NumPy is the array container and basic math engine; SciPy is the scientific algorithms powerhouse.",level:"basic",codeExample:`import numpy as np
import scipy.linalg as la

# NumPy creates the matrix
A = np.array([[1, 2], [3, 4]])
# SciPy provides dedicated LAPACK solvers (LU, SVD, Cholesky)
P, L, U = la.lu(A)
print('LU Decomposition:', L, U)`},{question:"How does `scipy.linalg` differ from `numpy.linalg`?",shortAnswer:"scipy.linalg is always compiled with full BLAS/LAPACK support, contains more routines (LU, Schur, QZ), and is consistently faster.",explanation:"While `numpy.linalg` includes a minimal subset of basic matrix operations (and can sometimes be built without full external LAPACK), `scipy.linalg` is guaranteed to be linked to full LAPACK routines. It provides comprehensive decompositions (`lu`, `schur`, `hessenberg`, `cholesky`), matrix functions (`expm`, `logm`, `sqrtm`), and direct memory-efficient solvers.",hint:"In scientific Python and machine learning, always prefer scipy.linalg over numpy.linalg.",level:"moderate",codeExample:`import scipy.linalg as la
import numpy as np

A = np.array([[4, 12, -16], [12, 37, -43], [-16, -43, 98]])
# Cholesky decomposition for positive-definite covariance matrix
L = la.cholesky(A, lower=True)
print('Cholesky factor L:\\n', L)`},{question:"What are SciPy Sparse Matrices and why are they crucial in Machine Learning?",shortAnswer:"Sparse matrices only store non-zero elements in memory, preventing RAM overflow when handling millions of text or graph features.",explanation:"In NLP (TF-IDF, Bag of Words) or recommender systems (user-item ratings), 99% of matrix cells are zeros. A dense NumPy array of 100,000 documents by 50,000 words would consume ~40 GB of RAM. `scipy.sparse.csr_matrix` stores only non-zero values and their indices, shrinking memory consumption down to a few megabytes.",hint:"CSR (Compressed Sparse Row) saves memory and speeds up row-wise matrix multiplications.",level:"moderate",codeExample:`from scipy.sparse import csr_matrix
import numpy as np

# 10,000 x 10,000 matrix with only 3 non-zero entries
rows = np.array([0, 500, 9999])
cols = np.array([10, 4000, 8500])
data = np.array([1.5, 2.8, 9.1])

sparse_X = csr_matrix((data, (rows, cols)), shape=(10000, 10000))
print('Sparse RAM vs Dense RAM:', sparse_X.data.nbytes, 'bytes vs ~800 MB dense!')`},{question:"When should you use `scipy.optimize.minimize` over hand-written gradient descent?",shortAnswer:"When solving complex non-convex or constrained optimization problems that require advanced quasi-Newton algorithms (BFGS, L-BFGS-B).",explanation:"Hand-written gradient descent requires manual tuning of learning rates and can get trapped in plateaus or oscillate in ill-conditioned ravines. `scipy.optimize.minimize` implements second-order Quasi-Newton methods (like BFGS and L-BFGS-B) that approximate inverse Hessian matrices for rapid quadratic convergence.",hint:"BFGS adapts step sizes automatically using gradient curvature information.",level:"advanced",codeExample:`from scipy.optimize import minimize

# Rosenbrock function: f(x, y) = (1 - x)^2 + 100*(y - x^2)^2
def rosenbrock(x):
    return (1 - x[0])**2 + 100 * (x[1] - x[0]**2)**2

res = minimize(rosenbrock, [0.0, 0.0], method='BFGS')
print('Convergence status:', res.success)
print('Optimal parameters:', res.x)`},{question:"Can SciPy and NumPy functions be mixed freely in the same codebase?",shortAnswer:"Yes, seamlessly. SciPy functions accept NumPy ndarrays and return NumPy ndarrays.",explanation:"Because SciPy is designed from the ground up as an extension of NumPy, there is zero data conversion overhead. You create, slice, and filter data using NumPy arrays and pass them directly into SciPy functions, which return standard NumPy ndarrays or lightweight namedtuples.",hint:"No serialization or conversion is needed between NumPy and SciPy.",level:"basic",codeExample:`import numpy as np
import scipy.stats as stats

# NumPy array -> SciPy function -> NumPy array
x = np.linspace(-3, 3, 100)
pdf_values = stats.norm.pdf(x)
print(type(pdf_values))  # <class 'numpy.ndarray'>`},{question:"What is the difference between `scipy.sparse.csr_matrix` and `scipy.sparse.csc_matrix`?",shortAnswer:"CSR is optimized for fast row slicing and matrix-vector multiplication; CSC is optimized for fast column slicing and arithmetic.",explanation:"Compressed Sparse Row (CSR) indexes rows efficiently, making row-wise operations `mat[i, :]` and matrix products `X @ w` fast (ideal for ML training). Compressed Sparse Column (CSC) indexes columns efficiently, making column slicing `mat[:, j]` fast (ideal for feature selection).",hint:"CSR for row access and ML feature matrices; CSC for column slicing and linear solvers.",level:"advanced",codeExample:`from scipy.sparse import csr_matrix, csc_matrix
import numpy as np

data = np.array([[1, 0, 0], [0, 0, 2], [0, 3, 0]])
csr = csr_matrix(data)
csc = csc_matrix(data)

print('CSR Row Slicing:', csr[1, :].toarray())
print('CSC Col Slicing:', csc[:, 1].toarray())`},{question:"Why does `scipy.stats` provide better probability modeling than `numpy.random`?",shortAnswer:"`numpy.random` only generates random samples; `scipy.stats` provides complete mathematical distribution objects (PDF, CDF, PPF, moments, fit).",explanation:"NumPy's random module generates pseudo-random variates. In contrast, `scipy.stats` provides rigorous statistical distribution objects with analytical functions: exact probability density (`.pdf`), cumulative distribution (`.cdf`), inverse CDF quantiles (`.ppf`), theoretical skewness/kurtosis (`.stats()`), and maximum likelihood estimation (`.fit()`).",hint:"NumPy draws samples; SciPy calculates exact analytical probabilities and fits distributions.",level:"moderate",codeExample:`from scipy.stats import norm

# Fitting sample data to find optimal mean and std deviation
data = [1.2, 1.9, 2.1, 2.0, 1.8, 2.2]
mu_fit, sigma_fit = norm.fit(data)
print(f'Fitted Normal params: mu={mu_fit:.3f}, sigma={sigma_fit:.3f}')`},{question:"How does SciPy handle numerical stability issues like log-sum-exp or catastrophic cancellation?",shortAnswer:"SciPy subpackages provide dedicated stable functions like `scipy.special.logsumexp` and `scipy.special.expit`.",explanation:"In Machine Learning (e.g. Softmax classification and Logistic Regression), computing `log(sum(exp(x)))` directly on large logits triggers floating-point overflow (`inf`). `scipy.special.logsumexp` shifts numbers by their maximum (`max(x)`) under the hood, guaranteeing numerical precision without underflow or overflow.",hint:"Use scipy.special functions for numerically safe log-probabilities and sigmoids.",level:"advanced",codeExample:`from scipy.special import logsumexp, expit
import numpy as np

# Large logits that would overflow standard np.exp
logits = np.array([1000, 1001, 1002])
log_prob = logsumexp(logits)
print('Numerically stable Log-Sum-Exp:', log_prob)
# Stable sigmoid function:
print('Sigmoid(100):', expit(100))`}],Le=[{feature:"Core Scope",numpy:"N-dimensional array object, slicing, indexing, basic element-wise math.",scipy:"Full scientific stack: numerical calculus, probability distributions, optimization, signal processing.",badge:"Scope"},{feature:"Linear Algebra",numpy:"numpy.linalg (basic solvers, may omit full LAPACK on some builds).",scipy:"scipy.linalg (always compiled with full BLAS/LAPACK; includes LU, SVD, Schur, Cholesky, matrix functions).",badge:"Linear Algebra"},{feature:"Statistics & Probability",numpy:"Basic sample stats (mean, std, median) and raw pseudo-random numbers.",scipy:"scipy.stats (80+ continuous/discrete distributions with PDF, CDF, PPF, moments, hypothesis tests, z-score).",badge:"Statistics"},{feature:"Memory & Sparse Data",numpy:"Dense contiguous memory allocations only (every cell stored in RAM).",scipy:"scipy.sparse (CSR, CSC, COO, DOK, BSR matrices for high-dimensional 99% sparse ML data).",badge:"Memory Efficiency"},{feature:"Optimization & Solvers",numpy:"None (requires writing manual gradient descent loops).",scipy:"scipy.optimize (BFGS, Nelder-Mead, L-BFGS-B, curve_fit, least_squares, root finding).",badge:"Optimization"}],O=[{id:"part1",fileName:"01_scipy_vs_numpy_comparison.py",title:"1. Functional Comparison & Seamless Interop",badge:"NumPy vs SciPy",code:Ce,summary:"Demonstrates zero-copy data passing between NumPy arrays and SciPy scientific routines."},{id:"part2",fileName:"02_linear_algebra_speedup.py",title:"2. scipy.linalg vs numpy.linalg Speedup",badge:"BLAS Benchmark",code:Ae,summary:"Benchmarks matrix inversions, eigenvalues, and LU decompositions using full LAPACK acceleration."},{id:"part3",fileName:"03_sparse_matrices_demo.py",title:"3. SciPy Sparse Matrices (CSR vs Dense RAM)",badge:"Sparse Storage",code:Me,summary:"Constructs a 10,000x10,000 matrix with 99.9% zeros, showing 99% RAM savings with Compressed Sparse Row (CSR)."}];function Fe(){const[o,f]=p.useState("interactive"),[u,g]=p.useState("part1"),[i,y]=p.useState(5e3),[c,r]=p.useState(20),l=O.find(s=>s.id===u)||O[0],n=(i*i*8/(1024*1024)).toFixed(2),d=((c*12+(i+1)*4)/1024).toFixed(2);return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-violet-950 via-slate-900 to-indigo-950 border border-violet-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-violet-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(ce,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 2"})]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:"SciPy vs NumPy: What SciPy Adds"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"Understanding the complementary synergy between NumPy’s core array engine and SciPy’s compiled scientific algorithms, sparse matrix storage, and advanced LAPACK solvers."})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Architecture Studio",icon:F},{id:"code",label:"Python Code Lab",icon:D},{id:"notes",label:"Revision Notes",icon:z},{id:"quiz",label:"Practice & FAQs",icon:E}].map(s=>{const x=s.icon,N=o===s.id;return e.jsxs("button",{onClick:()=>f(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${N?"bg-violet-600 text-white shadow-lg shadow-violet-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(x,{className:"w-4 h-4"}),e.jsx("span",{children:s.label})]},s.id)})})]}),o==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(de,{className:"w-5 h-5 text-violet-400"}),e.jsx("span",{children:"NumPy vs SciPy Architectural Comparison"})]}),e.jsx("span",{className:"text-xs text-violet-300 font-mono",children:"Side-by-Side Analysis"})]}),e.jsx("div",{className:"space-y-3",children:Le.map((s,x)=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800/90 grid grid-cols-1 md:grid-cols-12 gap-3 items-center",children:[e.jsxs("div",{className:"md:col-span-3",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider text-violet-400 font-bold block mb-1",children:s.badge}),e.jsx("h4",{className:"text-sm font-bold text-white",children:s.feature})]}),e.jsxs("div",{className:"md:col-span-4 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1",children:[e.jsx("span",{className:"text-cyan-400 font-semibold font-mono block",children:"NumPy (Foundation)"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:s.numpy})]}),e.jsx("div",{className:"hidden md:flex md:col-span-1 justify-center text-violet-400",children:e.jsx(me,{className:"w-4 h-4"})}),e.jsxs("div",{className:"md:col-span-4 p-3 rounded-lg bg-violet-950/20 border border-violet-800/40 text-xs space-y-1",children:[e.jsx("span",{className:"text-violet-300 font-semibold font-mono block",children:"SciPy (Scientific Stack)"}),e.jsx("p",{className:"text-slate-200 leading-relaxed",children:s.scipy})]})]},x))})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(pe,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"SciPy Sparse Matrix (CSR) vs Dense RAM Calculator"})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono",children:"Memory Optimization Simulator"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4 bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Matrix Dimensions (N × N):"}),e.jsxs("span",{className:"text-emerald-400 font-mono font-bold",children:[i," × ",i]})]}),e.jsx("input",{type:"range",min:"1000",max:"20000",step:"1000",value:i,onChange:s=>y(parseInt(s.target.value)),className:"w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Non-Zero Entries Count:"}),e.jsx("span",{className:"text-emerald-400 font-mono font-bold",children:c})]}),e.jsx("input",{type:"range",min:"5",max:"500",step:"5",value:c,onChange:s=>r(parseInt(s.target.value)),className:"w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase font-mono font-bold text-rose-400 block mb-1",children:"Dense NumPy ndarray"}),e.jsxs("p",{className:"text-2xl font-black text-rose-300",children:[n," MB"]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400 mt-2",children:["Stores all ",i*i," float64 cells in RAM."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase font-mono font-bold text-emerald-400 block mb-1",children:"SciPy scipy.sparse.csr_matrix"}),e.jsxs("p",{className:"text-2xl font-black text-emerald-300",children:[d," KB"]})]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 font-semibold mt-2",children:["~",((1-d/1024/n)*100).toFixed(1),"% Memory Saved!"]})]})]})]})]})]}),o==="code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:O.map(s=>e.jsxs("button",{onClick:()=>g(s.id),className:`p-3.5 rounded-xl border text-left transition-all ${u===s.id?"bg-violet-950/40 border-violet-500 shadow-md shadow-violet-950/40 scale-[1.02]":"bg-slate-900/80 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsx("span",{className:`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${u===s.id?"bg-violet-500/20 text-violet-300 border-violet-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:s.badge}),e.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:".py"})]}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:s.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-1 mt-1",children:s.summary})]},s.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-violet-300",children:l.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:l.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"NumPy vs SciPy Suite"})]}),e.jsx(M,{fileModule:l.code,title:l.fileName})]})]}),o==="notes"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx(T,{note:"Remember the distinction: NumPy is your storage container and basic arithmetic engine. SciPy is your scientific mathematics department. Whenever you need sparse representations, eigenvalue decompositions, or probability density calculations, turn directly to SciPy. — Sukanta Hui, Barrackpore ML Lab"}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{content:Te,title:"SciPy vs NumPy — Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 2 Study Note",downloadFileName:"scipy_vs_numpy_note.txt"})})]}),o==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsx(L,{title:"SciPy vs NumPy — Domain FAQs",subtitle:"Master the differences between ndarrays, compiled LAPACK routines, and sparse matrix representations",questions:Ie})})]})})}const Je=Object.freeze(Object.defineProperty({__proto__:null,default:Fe},Symbol.toStringTag,{value:"Module"})),De=`"""\r
Topic 3: Comprehensive Summary with scipy.stats.describe\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Dataset: Student machine learning test scores in Barrackpore batch\r
scores = np.array([78, 85, 92, 88, 75, 60, 95, 89, 90, 82, 88, 94])\r
\r
# stats.describe calculates nobs, minmax, mean, variance, skewness, and kurtosis in one pass\r
summary = stats.describe(scores)\r
\r
print("--- Descriptive Statistics via scipy.stats.describe ---")\r
print(f"Sample Size (nobs) : {summary.nobs}")\r
print(f"Min & Max Range    : Min = {summary.minmax[0]}, Max = {summary.minmax[1]}")\r
print(f"Sample Mean        : {summary.mean:.2f}")\r
print(f"Sample Variance    : {summary.variance:.2f} (Std Dev: {np.sqrt(summary.variance):.2f})")\r
print(f"Skewness           : {summary.skewness:.4f} (Asymmetry measure)")\r
print(f"Kurtosis (Fisher)  : {summary.kurtosis:.4f} (Tailedness relative to normal)")\r
`,ze=`"""\r
Topic 3: Robust Statistics: Trimmed & Geometric Means, Mode, and IQR\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Dataset containing extreme outliers (e.g. salary dataset in INR Lakhs)\r
salaries = np.array([3.5, 4.0, 4.2, 4.5, 4.8, 5.0, 5.2, 5.5, 6.0, 50.0]) # 50 is an extreme outlier\r
\r
# 1. Standard Arithmetic Mean vs 10% Trimmed Mean (drops 10% from both ends)\r
arith_mean = np.mean(salaries)\r
trim_mean = stats.trim_mean(salaries, proportiontocut=0.10)\r
\r
print(f"Salaries Dataset: {salaries}")\r
print(f"Standard Mean  : ₹{arith_mean:.2f} Lakhs (heavily distorted by 50.0)")\r
print(f"10% Trimmed Mean: ₹{trim_mean:.2f} Lakhs (robust against outliers)")\r
\r
# 2. Geometric Mean (used for compound growth rates and normalized metrics)\r
g_mean = stats.gmean([1.05, 1.10, 1.08, 1.12])\r
print(f"Geometric Mean Growth Rate: {g_mean:.4f}")\r
\r
# 3. Interquartile Range (IQR = Q3 - Q1)\r
iqr_val = stats.iqr(salaries)\r
print(f"Interquartile Range (IQR) : {iqr_val:.2f}")\r
`,Ee=`"""\r
Topic 3: Skewness and Kurtosis Diagnostic in ML Features\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# Generate simulated right-skewed feature (e.g. e-commerce purchase values)\r
np.random.seed(42)\r
right_skewed = np.random.exponential(scale=2.0, size=1000)\r
\r
skew_val = stats.skew(right_skewed)\r
kurt_val = stats.kurtosis(right_skewed) # Fisher kurtosis (normal = 0.0)\r
\r
print("--- Distribution Shape Diagnostics ---")\r
print(f"Skewness: {skew_val:.3f}")\r
if skew_val > 0.5:\r
    print("Interpretation: Positively (right) skewed. Consider log-transform (np.log1p) before linear models.")\r
elif skew_val < -0.5:\r
    print("Interpretation: Negatively (left) skewed.")\r
else:\r
    print("Interpretation: Approximately symmetric.")\r
\r
print(f"\\nKurtosis (Fisher's definition): {kurt_val:.3f}")\r
if kurt_val > 0:\r
    print("Interpretation: Leptokurtic (heavier tails, more outliers than normal distribution).")\r
elif kurt_val < 0:\r
    print("Interpretation: Platykurtic (lighter tails, fewer outliers).")\r
else:\r
    print("Interpretation: Mesokurtic (matches normal bell curve).")\r
`,Re=`================================================================================\r
SCIPY OVERVIEW: TOPIC 3 - SCIPY.STATS: DESCRIPTIVE STATISTICS\r
Classroom Notes | Coder & AccoTax (Barrackpore)\r
Instructor: Sukanta Hui\r
================================================================================\r
\r
1. WHAT IS SCIPY.STATS DESCRIPTIVE SUITE?\r
--------------------------------------------------------------------------------\r
- Goes far beyond standard mean/median by computing higher-order statistical moments,\r
  robust central tendencies, and shape characteristics of ML features.\r
\r
2. CORE DESCRIPTIVE FUNCTIONS:\r
--------------------------------------------------------------------------------\r
- \`stats.describe(a)\`     : Computes sample size, minmax range, mean, variance,\r
                            skewness, and kurtosis in a single optimized pass.\r
- \`stats.trim_mean(a, p)\` : Robust mean after trimming \`p\` proportion of extremes\r
                            from both tails (e.g., handles salary/price outliers).\r
- \`stats.gmean(a)\`        : Geometric mean (multiplicative datasets, ratios, growth).\r
- \`stats.hmean(a)\`        : Harmonic mean (rates, speeds, F1-score formula foundation).\r
- \`stats.mode(a)\`         : Returns the most frequent value and its count.\r
- \`stats.iqr(a)\`          : Interquartile Range (Q3 - Q1), basis of box plots.\r
- \`stats.skew(a)\`         : 3rd standardized moment. Measure of distribution asymmetry:\r
                            * Skew > 0: Right (positive) tail is longer.\r
                            * Skew < 0: Left (negative) tail is longer.\r
- \`stats.kurtosis(a)\`     : 4th standardized moment (Fisher's definition by default,\r
                            where Normal = 0.0). Measure of tail weight and outlier propensity.\r
\r
3. WHY THIS MATTERS FOR MACHINE LEARNING:\r
--------------------------------------------------------------------------------\r
- Linear and Logistic Regression assume normality of residuals and low collinearity/skew.\r
- Detecting high positive skewness (\`skew > 0.75\`) signals the data engineer to apply\r
  Box-Cox, Yeo-Johnson, or Logarithmic transformation before model fitting.\r
`,qe=[{question:"What does `scipy.stats.describe()` return and why is it preferred over running separate functions?",shortAnswer:"It returns a namedtuple with `nobs`, `minmax`, `mean`, `variance`, `skewness`, and `kurtosis` in a single pass.",explanation:"`stats.describe(array)` calculates all primary summary statistics simultaneously in an optimized single-pass C execution. Instead of calling mean(), var(), skew(), and kurtosis() independently (which traverses the array multiple times), `describe()` provides complete descriptive metrics instantly.",hint:"Single-pass execution reduces memory reads and computes moments simultaneously.",level:"basic",codeExample:`from scipy import stats
import numpy as np

data = np.array([78, 85, 92, 88, 75, 60, 95, 89, 90, 82])
res = stats.describe(data)
print('Observations:', res.nobs)
print('Min/Max:', res.minmax)
print('Mean:', res.mean)
print('Variance:', res.variance)
print('Skewness:', res.skewness)
print('Kurtosis:', res.kurtosis)`},{question:"How does `scipy.stats.trim_mean()` help in robust machine learning data preprocessing?",shortAnswer:"It discards extreme percentiles from both tails before computing the mean, preventing outlier distortion.",explanation:"Standard arithmetic mean is highly sensitive to extreme measurement errors or heavy tails. `stats.trim_mean(data, proportiontocut=0.10)` trims the lowest 10% and highest 10% of values, yielding a robust measure of central tendency without discarding the entire dataset.",hint:"trim_mean combines the robustness of the median with the statistical efficiency of the mean.",level:"moderate",codeExample:`from scipy import stats
import numpy as np

# Dataset with severe outlier:
salaries = np.array([3.5, 4.0, 4.2, 4.5, 4.8, 5.0, 5.2, 5.5, 6.0, 50.0])
print('Standard Mean:', np.mean(salaries))            # ~9.27 (heavily distorted)
print('10% Trimmed Mean:', stats.trim_mean(salaries, 0.1)) # ~4.90 (realistic)`},{question:"What is the interpretation of Skewness and how is it calculated in `scipy.stats.skew`?",shortAnswer:"Skewness measures distribution asymmetry. Positive (>0) means right-tailed; Negative (<0) means left-tailed; Zero (=0) means symmetric.",explanation:"Skewness is the standardized 3rd central moment: $E[((X-\\mu)/\\sigma)^3]$. If skewness > 0, the right tail is prolonged (e.g. household income or house prices). If skewness < 0, the left tail is prolonged. Machine learning models (like Linear Regression) often perform better when skewed features are normalized using log or Box-Cox transformations.",hint:"Tail points to the right = Positive Skew; Tail points to the left = Negative Skew.",level:"moderate",codeExample:`from scipy import stats
import numpy as np

right_skewed = np.array([1, 2, 2, 3, 3, 3, 4, 5, 12, 25])
print('Skewness:', stats.skew(right_skewed))  # > 0 (Positive Skew)`},{question:"What is Kurtosis and how does SciPy's Fisher definition differ from Pearson's definition?",shortAnswer:"Kurtosis measures tail heaviness / outlier propensity. SciPy uses Fisher's definition where Normal Distribution equals 0.0.",explanation:"Kurtosis represents the standardized 4th central moment: $E[((X-\\mu)/\\sigma)^4]$. Pearson's kurtosis for a standard normal distribution is 3.0. SciPy's `scipy.stats.kurtosis` defaults to `fisher=True`, subtracting 3.0 (Excess Kurtosis) so that standard normal = 0.0. Leptokurtic (>0) indicates heavy tails/outliers; Platykurtic (<0) indicates light tails.",hint:"Excess Kurtosis = Pearson Kurtosis - 3. Normal distribution is 0.",level:"advanced",codeExample:`from scipy import stats
import numpy as np

# Standard normal random variates
normal_data = stats.norm.rvs(size=10000, random_state=42)
print('Fisher Kurtosis (Normal):', stats.kurtosis(normal_data, fisher=True)) # ~0.0
print('Pearson Kurtosis (Normal):', stats.kurtosis(normal_data, fisher=False)) # ~3.0`},{question:"When should Geometric Mean (`scipy.stats.gmean`) and Harmonic Mean (`scipy.stats.hmean`) be used?",shortAnswer:"Geometric mean is used for multiplicative growth rates / ratios; Harmonic mean is used for rates, speeds, and F1-score evaluation.",explanation:"Arithmetic mean distorts compound percentage growth and rates. `stats.gmean` computes $(x_1 \\cdot x_2 \\dots x_n)^{1/n}$ (essential for portfolio investment returns and multiplicative metrics). `stats.hmean` computes $\\frac{n}{\\sum 1/x_i}$, which powers harmonic metrics in ML like the F1-Score (harmonic mean of precision and recall).",hint:"F1-Score in classification is the harmonic mean (hmean) of Precision and Recall.",level:"moderate",codeExample:`from scipy import stats

precision = 0.90
recall = 0.40
# F1-Score using harmonic mean
f1 = stats.hmean([precision, recall])
print('F1 Score via hmean:', f1)`},{question:"How does `scipy.stats.mode()` handle multimodal datasets in recent SciPy versions?",shortAnswer:"It returns a ModeResult namedtuple containing the smallest modal value and its count.",explanation:"`stats.mode(array, keepdims=False)` returns the most frequently occurring value in the array. When multiple values share the highest frequency, it returns the smallest value and its frequency count. Specifying `axis` allows multidimensional mode reduction across feature columns.",hint:"ModeResult provides .mode and .count attributes.",level:"basic",codeExample:`from scipy import stats
import numpy as np

scores = np.array([80, 85, 85, 90, 90, 70])
res = stats.mode(scores, keepdims=False)
print('Mode:', res.mode, '| Count:', res.count)`},{question:"How is `scipy.stats.iqr()` calculated and used for outlier detection?",shortAnswer:"IQR is the Interquartile Range ($Q_3 - Q_1$). Outliers lie outside $[Q_1 - 1.5 \\times \\text{IQR}, Q_3 + 1.5 \\times \\text{IQR}]$.",explanation:"`stats.iqr(data)` computes the spread of the middle 50% of data ($75^{\\text{th}} - 25^{\\text{th}}$ percentile). It forms the basis of Tukey's boxplot fence filter, providing a non-parametric outlier detection boundary immune to extreme skewed anomalies.",hint:"Tukey fences: Lower = Q1 - 1.5*IQR, Upper = Q3 + 1.5*IQR.",level:"moderate",codeExample:`from scipy import stats
import numpy as np

data = np.array([10, 12, 14, 15, 16, 18, 19, 21, 100])
iqr_val = stats.iqr(data)
q75, q25 = np.percentile(data, [75, 25])
lower_fence = q25 - 1.5 * iqr_val
upper_fence = q75 + 1.5 * iqr_val
outliers = data[(data < lower_fence) | (data > upper_fence)]
print('IQR:', iqr_val, '| Detected Outliers:', outliers)`},{question:"What is the function `scipy.stats.sem()` and how is it used in statistical confidence intervals?",shortAnswer:"SEM computes the Standard Error of the Mean: $\\text{SEM} = \\frac{s}{\\sqrt{n}}$.",explanation:"While standard deviation ($s$) measures the variability of individual observations in the sample, `stats.sem(data)` measures the precision of the sample mean as an estimate of the true population mean. It is directly used to construct 95% margin-of-error confidence intervals.",hint:"SEM decreases as sample size n increases: s / sqrt(n).",level:"advanced",codeExample:`from scipy import stats
import numpy as np

sample = np.array([102, 105, 98, 103, 101, 99, 104])
sem = stats.sem(sample)
mean = np.mean(sample)
ci_95 = (mean - 1.96 * sem, mean + 1.96 * sem)
print(f'Sample Mean: {mean:.2f} | 95% CI: [{ci_95[0]:.2f}, {ci_95[1]:.2f}]')`}],V=[{name:"Barrackpore Exam Scores",values:[78,85,92,88,75,60,95,89,90,82,88,94]},{name:"Salaries with Outlier (₹ Lakhs)",values:[3.5,4,4.2,4.5,4.8,5,5.2,5.5,6,50]},{name:"Symmetric Normal Feature",values:[10,12,14,15,15,16,16,17,18,20]},{name:"Heavy Tailed Metric",values:[2,3,5,8,12,20,35,70,150]}],K=[{id:"part1",fileName:"01_descriptive_stats_describe.py",title:"1. Single-Pass describe() Metrics",badge:"Summary NamedTuple",code:De,summary:"Demonstrates stats.describe() calculating nobs, minmax, mean, variance, skewness, and kurtosis in one C pass."},{id:"part2",fileName:"02_trimmed_and_geometric_means.py",title:"2. Trimmed, Geometric & Harmonic Means",badge:"Central Tendency",code:ze,summary:"Compares outlier-robust stats.trim_mean, growth-rate stats.gmean, and classification F1-metric stats.hmean."},{id:"part3",fileName:"03_skewness_and_kurtosis.py",title:"3. Skewness & Fisher Kurtosis Deep Dive",badge:"Shape & Tails",code:Ee,summary:"Visualizes positive vs negative skewness and explains Fisher's excess kurtosis where Normal = 0.0."}];function Be(){const[o,f]=p.useState("interactive"),[u,g]=p.useState("part1"),[i,y]=p.useState(V[0].values.join(", ")),[c,r]=p.useState(10),l=K.find(a=>a.id===u)||K[0],d=i.split(",").map(a=>parseFloat(a.trim())).filter(a=>!isNaN(a)).sort((a,m)=>a-m),s=d.length,x=s>0?d.reduce((a,m)=>a+m,0)/s:0;s>0&&(s%2===0?(d[s/2-1]+d[s/2])/2:d[Math.floor(s/2)]);const N=Math.floor(s*(c/100)),P=s>2*N?d.slice(N,s-N):d,R=P.length>0?P.reduce((a,m)=>a+m,0)/P.length:0,_=s>1?d.reduce((a,m)=>a+Math.pow(m-x,2),0)/(s-1):0,v=Math.sqrt(_),S=s>0?d.reduce((a,m)=>a+Math.pow(m-x,3),0)/s:0,k=s>0?d.reduce((a,m)=>a+Math.pow(m-x,2),0)/s:0,C=k>0?S/Math.pow(k,1.5):0,j=s>0?d.reduce((a,m)=>a+Math.pow(m-x,4),0)/s:0,h=k>0?j/Math.pow(k,2)-3:0;return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 border border-teal-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-teal-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(G,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 3"})]}),e.jsxs("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:["Descriptive Statistics with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"scipy.stats"})]}),e.jsxs("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:["Computing single-pass moments with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"stats.describe()"}),", robust trimmed/harmonic means, skewness asymmetry, and Fisher’s excess kurtosis for exploratory ML pipelines."]})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Moments Calculator",icon:F},{id:"code",label:"Python Code Lab",icon:D},{id:"notes",label:"Revision Notes",icon:z},{id:"quiz",label:"Practice & FAQs",icon:E}].map(a=>{const m=a.icon,t=o===a.id;return e.jsxs("button",{onClick:()=>f(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${t?"bg-teal-600 text-white shadow-lg shadow-teal-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(m,{className:"w-4 h-4"}),e.jsx("span",{children:a.label})]},a.id)})})]}),o==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(ue,{className:"w-5 h-5 text-teal-400"}),e.jsx("span",{children:"Live SciPy Stats Moments Calculator"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:V.map((a,m)=>e.jsx("button",{onClick:()=>y(a.values.join(", ")),className:"px-2.5 py-1 rounded-lg text-xs bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition",children:a.name},m))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs text-slate-400 font-semibold uppercase tracking-wider block",children:"Comma-Separated Data Array:"}),e.jsx("input",{type:"text",value:i,onChange:a=>y(a.target.value),className:"w-full p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-sm text-teal-300 focus:outline-none focus:border-teal-500 transition"})]}),e.jsxs("div",{className:"flex items-center gap-4 bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx(xe,{className:"w-4 h-4 text-teal-400 shrink-0"}),e.jsxs("div",{className:"flex-1 space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Trim Percentage (Trimmed Mean):"}),e.jsxs("span",{className:"text-teal-400 font-mono font-bold",children:[c,"% per tail"]})]}),e.jsx("input",{type:"range",min:"0",max:"40",step:"5",value:c,onChange:a=>r(parseInt(a.target.value)),className:"w-full accent-teal-500 bg-slate-800 rounded-lg cursor-pointer"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase text-slate-500 font-bold block",children:"Sample Size (nobs)"}),e.jsx("p",{className:"text-xl font-bold text-white font-mono",children:s}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Total points"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase text-teal-400 font-bold block",children:"Arithmetic Mean"}),e.jsx("p",{className:"text-xl font-bold text-teal-300 font-mono",children:x.toFixed(2)}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"1st moment"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("span",{className:"text-[10px] font-mono uppercase text-sky-400 font-bold block",children:["Trimmed Mean (",c,"%)"]}),e.jsx("p",{className:"text-xl font-bold text-sky-300 font-mono",children:R.toFixed(2)}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"stats.trim_mean"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase text-emerald-400 font-bold block",children:"Variance / Std"}),e.jsx("p",{className:"text-xl font-bold text-emerald-300 font-mono",children:v.toFixed(2)}),e.jsxs("span",{className:"text-[10px] text-slate-400",children:["Var: ",_.toFixed(2)]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase text-amber-400 font-bold block",children:"Skewness (Asymmetry)"}),e.jsx("p",{className:"text-xl font-bold text-amber-300 font-mono",children:C.toFixed(3)}),e.jsx("span",{className:"text-[10px] text-slate-400",children:C>.5?"Right Skewed":C<-.5?"Left Skewed":"Symmetric"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] font-mono uppercase text-purple-400 font-bold block",children:"Fisher Kurtosis"}),e.jsx("p",{className:"text-xl font-bold text-purple-300 font-mono",children:h.toFixed(3)}),e.jsx("span",{className:"text-[10px] text-slate-400",children:h>0?"Leptokurtic (Tails)":"Platykurtic"})]})]})]}),o==="code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:K.map(a=>e.jsxs("button",{onClick:()=>g(a.id),className:`p-3.5 rounded-xl border text-left transition-all ${u===a.id?"bg-teal-950/40 border-teal-500 shadow-md shadow-teal-950/40 scale-[1.02]":"bg-slate-900/80 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsx("span",{className:`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${u===a.id?"bg-teal-500/20 text-teal-300 border-teal-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:a.badge}),e.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:".py"})]}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:a.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-1 mt-1",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-teal-300",children:l.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:l.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Descriptive Stats Suite"})]}),e.jsx(M,{fileModule:l.code,title:l.fileName})]})]}),o==="notes"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx(T,{note:"Always check skewness and kurtosis before applying parametric models like Linear Regression or PCA. High skewness (>1.0) means you must apply a log or Box-Cox transform. And when dealing with real-world financial or salary data with outliers, use `stats.trim_mean` instead of standard `np.mean`. — Sukanta Hui, Barrackpore ML Lab"}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{content:Re,title:"Descriptive Statistics with scipy.stats — Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 3 Study Note",downloadFileName:"scipy_descriptive_stats_note.txt"})})]}),o==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsx(L,{title:"Descriptive Statistics with scipy.stats — Domain FAQs",subtitle:"Master single-pass describe() routines, trimmed/geometric means, skewness, and Fisher kurtosis",questions:qe})})]})})}const es=Object.freeze(Object.defineProperty({__proto__:null,default:Be},Symbol.toStringTag,{value:"Module"})),$e=`"""\r
Topic 4: Continuous Probability Distributions in scipy.stats\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
import numpy as np\r
from scipy import stats\r
\r
# 1. Standard Normal Distribution (loc=mean, scale=standard deviation)\r
normal_dist = stats.norm(loc=100, scale=15) # e.g. IQ scores distribution\r
\r
# Probability Density Function (PDF) at mean\r
pdf_at_mean = normal_dist.pdf(100)\r
print(f"Normal Distribution: mean=100, std=15")\r
print(f"PDF value at x=100: {pdf_at_mean:.4f}")\r
\r
# Cumulative Distribution Function (CDF): P(X <= 115) -> 1 standard deviation\r
p_under_115 = normal_dist.cdf(115)\r
print(f"Probability P(X <= 115): {p_under_115 * 100:.2f}% (approx 84.13%)")\r
\r
# Percent Point Function (PPF / Inverse CDF / Quantile): Find score at 95th percentile\r
p95_score = normal_dist.ppf(0.95)\r
print(f"95th Percentile Cutoff Score: {p95_score:.2f}")\r
\r
# Random Variates Simulation (RVS)\r
samples = normal_dist.rvs(size=5, random_state=42)\r
print(f"5 Random Sample Observations: {np.round(samples, 1)}")\r
`,Oe=`"""\r
Topic 4: Discrete Probability Distributions: Binomial & Poisson\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
from scipy import stats\r
\r
# 1. Binomial Distribution: Probability of k successes in n trials with p success rate\r
# Example: 10 customer website visits in Shyamnagar, 30% conversion probability (p=0.30)\r
n_trials = 10\r
p_success = 0.30\r
binom_dist = stats.binom(n=n_trials, p=p_success)\r
\r
# Probability Mass Function (PMF): P(X = 3 conversions)\r
p_exactly_3 = binom_dist.pmf(3)\r
print("--- Binomial Distribution (n=10, p=0.30) ---")\r
print(f"P(Exactly 3 conversions) : {p_exactly_3 * 100:.2f}%")\r
print(f"P(At most 3 conversions) : {binom_dist.cdf(3) * 100:.2f}%")\r
\r
# 2. Poisson Distribution: Rate of events occurring in fixed time interval (mu = lambda)\r
# Example: Server receiving on average 5 API requests per second\r
poisson_dist = stats.poisson(mu=5)\r
print("\\n--- Poisson Distribution (mu=5 requests/sec) ---")\r
print(f"P(Exactly 5 requests)    : {poisson_dist.pmf(5) * 100:.2f}%")\r
print(f"P(More than 8 requests)  : {(1 - poisson_dist.cdf(8)) * 100:.2f}% (Surge alert)")\r
`,Ke=`"""\r
Topic 4: The Universal Distribution API Architecture\r
Module: 009_006_scipy-overview\r
Coder & AccoTax • Barrackpore\r
"""\r
\r
from scipy import stats\r
\r
# Every continuous distribution in scipy.stats (norm, uniform, expon, t, chi2) \r
# shares the identical, uniform object-oriented API:\r
\r
# Methods:\r
# .pdf(x) : Probability Density Function\r
# .pmf(k) : Probability Mass Function (discrete)\r
# .cdf(x) : Cumulative Distribution Function P(X <= x)\r
# .sf(x)  : Survival Function 1 - CDF = P(X > x)\r
# .ppf(q) : Percent Point Function (Quantiles)\r
# .rvs()  : Random Variates Sampling\r
# .fit(data): Maximum Likelihood Parameter Estimation\r
\r
# Example: Fitting a Student-t distribution to sample data\r
data_sample = [1.2, 0.9, -0.4, 1.8, 2.1, -1.1, 0.3, 0.8, -0.2]\r
df_est, loc_est, scale_est = stats.t.fit(data_sample)\r
print("--- Maximum Likelihood Estimation via .fit() ---")\r
print(f"Fitted Degrees of Freedom : {df_est:.2f}")\r
print(f"Fitted Location (Center)  : {loc_est:.2f}")\r
print(f"Fitted Scale (Spread)     : {scale_est:.2f}")\r
`,He="================================================================================\r\nSCIPY OVERVIEW: TOPIC 4 - SCIPY.STATS: PROBABILITY DISTRIBUTIONS\r\nClassroom Notes | Coder & AccoTax (Barrackpore)\r\nInstructor: Sukanta Hui\r\n================================================================================\r\n\r\n1. CONTINUOUS VS DISCRETE DISTRIBUTIONS:\r\n--------------------------------------------------------------------------------\r\n- Continuous (infinite measurable values):\r\n  * `stats.norm(loc, scale)`     : Gaussian/Normal (weights, errors, heights).\r\n  * `stats.uniform(loc, scale)`  : Flat rectangular distribution.\r\n  * `stats.expon(scale)`         : Exponential waiting times / survival.\r\n  * `stats.t(df, loc, scale)`    : Student's t distribution (small samples).\r\n  * `stats.chi2(df)`             : Chi-square goodness-of-fit.\r\n- Discrete (countable occurrences):\r\n  * `stats.binom(n, p)`          : Number of successes in n Bernoulli trials.\r\n  * `stats.poisson(mu)`          : Count of independent events in interval.\r\n  * `stats.bernoulli(p)`         : Single binary outcome (0 or 1).\r\n\r\n2. THE UNIVERSAL 6-METHOD API:\r\n--------------------------------------------------------------------------------\r\n1. `dist.pdf(x)` / `dist.pmf(k)` : Height of density or exact probability mass.\r\n2. `dist.cdf(x)`                 : Cumulative probability $P(X \\le x)$.\r\n3. `dist.sf(x)`                  : Survival function $P(X > x) = 1 - CDF(x)$.\r\n4. `dist.ppf(q)`                 : Percent Point Function / Quantiles (Inverse CDF).\r\n5. `dist.rvs(size)`              : Generate random pseudo-sample numbers.\r\n6. `dist.fit(data)`              : Fits distribution parameters to empirical data.\r\n\r\n3. ROLE IN MACHINE LEARNING:\r\n--------------------------------------------------------------------------------\r\n- Generative Classifiers: Naive Bayes estimates Gaussian feature probabilities.\r\n- Hyperparameter Tuning: `scipy.stats.uniform` and `loguniform` define search spaces\r\n  in RandomizedSearchCV.\r\n- Anomaly Detection: Fitting distribution and evaluating PDF thresholds.\r\n",Ue=[{question:"What are the 4 core unified methods exposed by all probability distributions in `scipy.stats`?",shortAnswer:"`.pdf()` / `.pmf()`, `.cdf()`, `.ppf()`, and `.rvs()`.",explanation:"SciPy distribution classes implement a unified object-oriented API:\n1) `.pdf(x)` (Continuous) or `.pmf(k)` (Discrete): Probability Density/Mass Function.\n2) `.cdf(x)`: Cumulative Distribution Function ($P(X \\le x)$).\n3) `.ppf(q)`: Percent Point Function (Inverse CDF / Quantile lookup for probability $q$).\n4) `.rvs(size)`: Random Variate Sampling.",hint:"PDF = height of curve; CDF = cumulative area under curve; PPF = x value for a given area; RVS = generate random numbers.",level:"basic",codeExample:`from scipy.stats import norm

# Standard normal N(0, 1)
print('PDF at x=0:', norm.pdf(0))       # ~0.3989 (peak height)
print('CDF at x=0:', norm.cdf(0))       # 0.5000 (50% area to the left)
print('PPF for 95%:', norm.ppf(0.95))   # ~1.6448 (95th percentile)
print('Random sample:', norm.rvs(size=3, random_state=42))`},{question:"What is the difference between a 'Frozen' distribution and passing shape/loc/scale parameters dynamically?",shortAnswer:"A frozen distribution locks parameters into a reusable object, avoiding passing loc/scale repeatedly.",explanation:"Dynamic invocation requires passing parameters every time: `norm.cdf(1.5, loc=10, scale=2)`. Freezing the distribution creates an instance with fixed parameters: `my_dist = norm(loc=10, scale=2)`, allowing clean repeated calls like `my_dist.cdf(1.5)`, `my_dist.pdf(10)`, and `my_dist.rvs(100)`.",hint:"Frozen distributions encapsulate state (loc and scale) into a persistent distribution object.",level:"moderate",codeExample:`from scipy.stats import norm

# Frozen normal distribution for student exam scores
exam_dist = norm(loc=75, scale=10)
print('Probability scoring <= 85:', exam_dist.cdf(85)) # ~0.8413
print('Score needed for top 5%:', exam_dist.ppf(0.95))  # ~91.45`},{question:"How do `loc` and `scale` parameters map to mean and standard deviation in continuous distributions?",shortAnswer:"`loc` shifts the distribution along the x-axis (mean/center); `scale` stretches/compresses the width (standard deviation/spread).",explanation:"In `scipy.stats`, all continuous distributions use standardized form $y = (x - \\text{loc}) / \\text{scale}$. For a Normal distribution, $\\text{loc} = \\mu$ (mean) and $\\text{scale} = \\sigma$ (standard deviation). For a Uniform distribution, $\\text{loc} = a$ and $\\text{scale} = b - a$. For Exponential, $\\text{scale} = 1/\\lambda$.",hint:"loc = location (center shift), scale = scale (spread multiplier).",level:"basic",codeExample:`from scipy.stats import norm, uniform

# Normal with mean 100, std 15
height_dist = norm(loc=100, scale=15)
# Uniform distribution spanning [10, 30]
unif_dist = uniform(loc=10, scale=20)  # [10, 10+20]`},{question:"What is the Binomial distribution in `scipy.stats.binom` and when is it used in ML?",shortAnswer:"It models the number of successes in $n$ independent Bernoulli trials with success probability $p$.",explanation:"`binom.pmf(k, n, p)` calculates the probability of obtaining exactly $k$ successes out of $n$ binary trials (e.g. ad clicks, email opens, binary classification false positive counts). In A/B testing and conversion rate optimization, binomial models evaluate significance of click-through rates.",hint:"Binomial parameters: n = number of trials, p = probability of success per trial.",level:"moderate",codeExample:`from scipy.stats import binom

# 100 email campaigns, each with 5% click probability
# Probability of getting exactly 8 clicks:
prob_8 = binom.pmf(k=8, n=100, p=0.05)
# Probability of getting 10 or more clicks (1 - CDF(9)):
prob_10_plus = binom.sf(k=9, n=100, p=0.05) # sf = Survival Function (1 - CDF)
print(f'P(k=8): {prob_8:.4f} | P(k>=10): {prob_10_plus:.4f}')`},{question:"What is the Poisson distribution in `scipy.stats.poisson` and how does it apply to count data?",shortAnswer:"It models the count of independent events occurring within a fixed interval given an average rate $\\mu$ (lambda).",explanation:"`poisson.pmf(k, mu)` calculates the probability of observing $k$ events in a fixed time window or spatial area (e.g. web server requests per second, machine failure events per month, call center arrivals). In ML, Poisson regression is applied to nonnegative integer count predictions.",hint:"Poisson has a single parameter mu (lambda), where Mean = Variance = mu.",level:"moderate",codeExample:`from scipy.stats import poisson

# Server receives average 20 requests/sec (mu=20)
# Probability of receiving exactly 25 requests in 1 sec:
prob_25 = poisson.pmf(25, mu=20)
# Probability of traffic surge (> 30 requests/sec):
prob_surge = poisson.sf(30, mu=20)
print(f'P(k=25): {prob_25:.4f} | P(surge): {prob_surge:.4f}')`},{question:"What is the Survival Function (`.sf()`) and Inverse Survival Function (`.isf()`) in SciPy?",shortAnswer:"`.sf(x)` computes right-tail probability $P(X > x) = 1 - \\text{CDF}(x)$; `.isf(q)` computes the inverse right-tail quantile.",explanation:"When calculating probabilities for extreme rare events in deep tails (e.g., $z = 8$), `1.0 - norm.cdf(8)` suffers from catastrophic floating-point cancellation yielding `0.0`. `norm.sf(8)` calculates the upper tail directly using specialized asymptotic expansions, retaining high numerical precision.",hint:"Always use .sf() instead of 1 - .cdf() when calculating p-values and extreme upper-tail probabilities.",level:"advanced",codeExample:`from scipy.stats import norm

# Extreme tail calculation
print('1 - CDF (cancellation risk):', 1.0 - norm.cdf(8.0))
print('Survival Function (accurate):', norm.sf(8.0)) # ~6.22e-16`},{question:"How does `scipy.stats.norm.fit()` compute maximum likelihood parameters from raw sample data?",shortAnswer:"It calculates the Maximum Likelihood Estimates (MLE) for mean (`loc`) and standard deviation (`scale`) directly from sample observations.",explanation:"`norm.fit(data)` fits a Gaussian curve to observed sample values by maximizing the log-likelihood function analytically: $\\hat{\\mu} = \\bar{x}$ and $\\hat{\\sigma} = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar{x})^2}$. For non-Gaussian distributions (like Gamma or Beta), SciPy runs numerical optimizers to find MLE parameters.",hint:"dist.fit(data) returns optimal shape, loc, and scale parameters.",level:"moderate",codeExample:`from scipy.stats import norm
import numpy as np

sample_data = np.array([48.2, 51.1, 49.8, 52.4, 47.9, 50.5])
mu_est, sigma_est = norm.fit(sample_data)
print(f'Estimated Gaussian: mu={mu_est:.2f}, sigma={sigma_est:.2f}')`},{question:"What is the Percent Point Function (`.ppf()`) used for in Machine Learning hypothesis testing and confidence intervals?",shortAnswer:"It determines critical z-scores, t-values, and threshold boundaries corresponding to given confidence levels (e.g. 95% or 99%).",explanation:"To determine the critical value for a two-tailed 95% confidence interval ($\\alpha = 0.05$), we need the 97.5th percentile ($1 - \\alpha/2$). `norm.ppf(0.975)` yields the famous critical value $1.95996 \\approx 1.96$. For a 99% interval, `norm.ppf(0.995)` yields $2.576$.",hint:"PPF is the mathematical inverse of the CDF: PPF(CDF(x)) = x.",level:"advanced",codeExample:`from scipy.stats import norm, t

# Critical z-score for 95% two-tailed confidence level
z_crit_95 = norm.ppf(0.975)
# Critical t-score with 15 degrees of freedom
t_crit_95 = t.ppf(0.975, df=15)
print('Z critical (95%):', z_crit_95) # ~1.960
print('T critical (df=15, 95%):', t_crit_95) # ~2.131`}],H=[{id:"part1",fileName:"01_continuous_distributions_norm.py",title:"1. Continuous Distributions: Normal (Gaussian)",badge:"Continuous rv_continuous",code:$e,summary:"Visualizes standard and parameterized normal distributions using norm.pdf(), norm.cdf(), and norm.ppf()."},{id:"part2",fileName:"02_discrete_distributions_binom_poisson.py",title:"2. Discrete Distributions: Binomial & Poisson",badge:"Discrete rv_discrete",code:Oe,summary:"Models binary conversion trials with binom.pmf() and server request counts with poisson.pmf()."},{id:"part3",fileName:"03_distribution_methods_pdf_cdf_ppf_rvs.py",title:"3. Unified Distribution Object Methods",badge:"API Architecture",code:Ke,summary:"Comprehensive guide to the 4 universal methods: .pdf(), .cdf(), .ppf(), and .rvs() with frozen objects."}];function We(){const[o,f]=p.useState("interactive"),[u,g]=p.useState("part1"),[i,y]=p.useState(0),[c,r]=p.useState(1),[l,n]=p.useState(1),d=H.find(t=>t.id===u)||H[0],s=(t,w,b)=>1/(b*Math.sqrt(2*Math.PI))*Math.exp(-.5*Math.pow((t-w)/b,2)),x=t=>{const w=.254829592,b=-.284496736,q=1.421413741,X=-1.453152027,Y=1.061405429,Z=.3275911,J=t<0?-1:1;t=Math.abs(t);const A=1/(1+Z*t),ee=1-((((Y*A+X)*A+q)*A+b)*A+w)*A*Math.exp(-t*t);return J*ee},N=(t,w,b)=>.5*(1+x((t-w)/(b*Math.sqrt(2)))),P=s(l,i,c),R=N(l,i,c),_=[],v=i-3.5*c,S=i+3.5*c,k=(S-v)/40;for(let t=v;t<=S;t+=k)_.push({x:t,y:s(t,i,c)});const C=Math.max(..._.map(t=>t.y),.01),j=500,h=160,a=_.map((t,w)=>{const b=(t.x-v)/(S-v)*j,q=h-t.y/C*(h-20)-10;return`${w===0?"M":"L"} ${b.toFixed(1)} ${q.toFixed(1)}`}).join(" "),m=Math.max(0,Math.min(j,(l-v)/(S-v)*j));return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute -right-8 -top-8 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-2",children:[e.jsx(he,{className:"w-4 h-4"}),e.jsx("span",{children:"Machine Learning Module 009_006 • Topic 4"})]}),e.jsxs("h1",{className:"text-2xl md:text-3xl font-extrabold text-white tracking-tight",children:["Probability Distributions in ",e.jsx("code",{className:"text-blue-300 font-mono",children:"scipy.stats"})]}),e.jsxs("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:["Continuous & discrete random variable architectures: Normal (Gaussian), Binomial, Poisson, and the unified ",e.jsx("code",{className:"text-blue-300 font-mono",children:".pdf()"}),", ",e.jsx("code",{className:"text-blue-300 font-mono",children:".cdf()"}),", ",e.jsx("code",{className:"text-blue-300 font-mono",children:".ppf()"}),", and ",e.jsx("code",{className:"text-blue-300 font-mono",children:".rvs()"})," API."]})]}),e.jsx("div",{className:"px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono",children:"Coder & AccoTax • Barrackpore"})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-800/80",children:[{id:"interactive",label:"Interactive Distribution Studio",icon:F},{id:"code",label:"Python Code Lab",icon:D},{id:"notes",label:"Revision Notes",icon:z},{id:"quiz",label:"Practice & FAQs",icon:E}].map(t=>{const w=t.icon,b=o===t.id;return e.jsxs("button",{onClick:()=>f(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 ${b?"bg-blue-600 text-white shadow-lg shadow-blue-600/30":"bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"}`,children:[e.jsx(w,{className:"w-4 h-4"}),e.jsx("span",{children:t.label})]},t.id)})})]}),o==="interactive"&&e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(Q,{className:"w-5 h-5 text-blue-400"}),e.jsx("span",{children:"Interactive Gaussian Curve Simulator: $\\mathcal{N}(\\mu, \\sigma^2)$"})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30 font-mono",children:"Live SciPy PDF / CDF Evaluator"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Mean ($\\mu$ / loc):"}),e.jsx("span",{className:"text-blue-400 font-mono font-bold",children:i})]}),e.jsx("input",{type:"range",min:"-10",max:"10",step:"0.5",value:i,onChange:t=>y(parseFloat(t.target.value)),className:"w-full accent-blue-500 bg-slate-800 rounded-lg cursor-pointer"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Std Dev ($\\sigma$ / scale):"}),e.jsx("span",{className:"text-blue-400 font-mono font-bold",children:c})]}),e.jsx("input",{type:"range",min:"0.5",max:"5.0",step:"0.1",value:c,onChange:t=>r(parseFloat(t.target.value)),className:"w-full accent-blue-500 bg-slate-800 rounded-lg cursor-pointer"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs",children:[e.jsx("span",{className:"text-slate-400",children:"Evaluation Point ($x$):"}),e.jsx("span",{className:"text-emerald-400 font-mono font-bold",children:l.toFixed(2)})]}),e.jsx("input",{type:"range",min:i-3*c,max:i+3*c,step:"0.1",value:l,onChange:t=>n(parseFloat(t.target.value)),className:"w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-500 font-mono",children:[e.jsxs("span",{children:["x = ",v.toFixed(1)]}),e.jsxs("span",{children:["$\\mu = ",i,"$"]}),e.jsxs("span",{children:["x = ",S.toFixed(1)]})]}),e.jsx("div",{className:"relative w-full overflow-hidden",children:e.jsxs("svg",{viewBox:`0 0 ${j} ${h}`,className:"w-full h-40",children:[e.jsx("line",{x1:"0",y1:h-10,x2:j,y2:h-10,stroke:"#334155",strokeWidth:"1"}),e.jsx("path",{d:a,fill:"none",stroke:"#38bdf8",strokeWidth:"3"}),e.jsx("line",{x1:m,y1:"0",x2:m,y2:h-10,stroke:"#10b981",strokeWidth:"2",strokeDasharray:"4 2"}),e.jsx("circle",{cx:m,cy:h-P/C*(h-20)-10,r:"5",fill:"#10b981"})]})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsxs("span",{className:"text-[10px] font-mono text-sky-400 font-bold uppercase block",children:["norm.pdf(x=",l.toFixed(2),")"]}),e.jsx("p",{className:"text-xl font-bold text-sky-300 font-mono",children:P.toFixed(4)}),e.jsx("p",{className:"text-[10px] text-slate-400",children:"Height of probability density curve"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsxs("span",{className:"text-[10px] font-mono text-emerald-400 font-bold uppercase block",children:["norm.cdf(x=",l.toFixed(2),")"]}),e.jsxs("p",{className:"text-xl font-bold text-emerald-300 font-mono",children:[(R*100).toFixed(2),"%"]}),e.jsx("p",{className:"text-[10px] text-slate-400",children:"Area under curve to the left ($P(X \\le x)$)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsxs("span",{className:"text-[10px] font-mono text-purple-400 font-bold uppercase block",children:["norm.sf(x=",l.toFixed(2),")"]}),e.jsxs("p",{className:"text-xl font-bold text-purple-300 font-mono",children:[((1-R)*100).toFixed(2),"%"]}),e.jsx("p",{className:"text-[10px] text-slate-400",children:"Right tail probability ($P(X > x)$)"})]})]})]})}),o==="code"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:H.map(t=>e.jsxs("button",{onClick:()=>g(t.id),className:`p-3.5 rounded-xl border text-left transition-all ${u===t.id?"bg-blue-950/40 border-blue-500 shadow-md shadow-blue-950/40 scale-[1.02]":"bg-slate-900/80 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsx("span",{className:`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${u===t.id?"bg-blue-500/20 text-blue-300 border-blue-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:t.badge}),e.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:".py"})]}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:t.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-1 mt-1",children:t.summary})]},t.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-blue-300",children:d.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:d.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Probability Distributions Suite"})]}),e.jsx(M,{fileModule:d.code,title:d.fileName})]})]}),o==="notes"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx(T,{note:"Remember the core 4: `.pdf()` for density, `.cdf()` for cumulative area, `.ppf()` for quantile cutoff lookups, and `.rvs()` for generating synthetic datasets. In ML classification and Bayesian modeling, mastering these methods is fundamental to understanding probability thresholds and priors. — Sukanta Hui, Barrackpore ML Lab"}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsx(I,{content:He,title:"Probability Distributions — Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 4 Study Note",downloadFileName:"scipy_distributions_note.txt"})})]}),o==="quiz"&&e.jsx("div",{className:"space-y-6",children:e.jsx(L,{title:"Probability Distributions — Domain FAQs",subtitle:"Master continuous/discrete distribution objects, PDF/CDF/PPF/RVS methods, and parameter freezing",questions:Ue})})]})})}const ss=Object.freeze(Object.defineProperty({__proto__:null,default:We},Symbol.toStringTag,{value:"Module"}));export{Ye as T,Ze as a,Je as b,es as c,ss as d};
