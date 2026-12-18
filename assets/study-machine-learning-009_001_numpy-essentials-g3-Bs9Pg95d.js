import{b as h,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as T}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{T as k,P as M,F as C}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const H=`"""\r
01_vstack_hstack_dstack_mechanics.py\r
====================================\r
Topic: Array Stacking Mechanics: np.vstack, np.hstack, np.dstack\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("ARRAY STACKING MECHANICS (vstack, hstack, dstack)")\r
    print("=" * 70)\r
\r
    # Consider test scores from two batches in Barrackpore\r
    # Batch A: Debangshu, Susmita (2 students, 3 subjects)\r
    batch_a = np.array([\r
        [85, 90, 88],\r
        [92, 95, 91]\r
    ])\r
\r
    # Batch B: Swadeep, Tuhina (2 students, 3 subjects)\r
    batch_b = np.array([\r
        [65, 70, 72],\r
        [88, 85, 94]\r
    ])\r
\r
    print("Batch A (2x3):\\n", batch_a)\r
    print("Batch B (2x3):\\n", batch_b)\r
\r
    # 1. np.vstack (Vertical Stacking -> Adds rows along Axis 0)\r
    # Merging two batches of students (2x3) + (2x3) => (4x3)\r
    v_stacked = np.vstack((batch_a, batch_b))\r
    print("\\n1. np.vstack((batch_a, batch_b)):")\r
    print(f"   Shape: {v_stacked.shape} (Appended rows)")\r
    print(v_stacked)\r
\r
    # 2. np.hstack (Horizontal Stacking -> Adds columns along Axis 1)\r
    # Extra subject scores (e.g. Project 1, Project 2) for the SAME students\r
    batch_projects = np.array([\r
        [100, 95],\r
        [98, 99]\r
    ])\r
    h_stacked = np.hstack((batch_a, batch_projects))\r
    print("\\n2. np.hstack((batch_a, batch_projects)):")\r
    print(f"   Shape: {h_stacked.shape} (Appended feature columns)")\r
    print(h_stacked)\r
\r
    # 3. 1D Vector Stacking Nuances\r
    vec1 = np.array([1, 2, 3])\r
    vec2 = np.array([4, 5, 6])\r
    print("\\n3. Stacking 1D Vectors:")\r
    print("   np.vstack((vec1, vec2)):\\n", np.vstack((vec1, vec2)))  # (2, 3)\r
    print("   np.hstack((vec1, vec2)):\\n", np.hstack((vec1, vec2)))  # (6,)\r
\r
    # 4. np.dstack (Depth-wise Stacking -> 3D Image Channels)\r
    # Stacking Red, Green, Blue channel 2D grids (2x3) => (2, 3, 3)\r
    channel_r = np.array([[255, 0, 0], [0, 255, 0]])\r
    channel_g = np.array([[0, 255, 0], [255, 0, 0]])\r
    channel_b = np.array([[0, 0, 255], [0, 0, 255]])\r
\r
    rgb_image = np.dstack((channel_r, channel_g, channel_b))\r
    print("\\n4. np.dstack((R, G, B)) for Computer Vision:")\r
    print(f"   Shape: {rgb_image.shape} (Height x Width x Channels)")\r
\r
if __name__ == "__main__":\r
    main()\r
`,q=`"""\r
02_concatenate_and_stack_new_axis.py\r
====================================\r
Topic: np.concatenate vs np.stack, column_stack, and New Dimension Creation\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("np.concatenate VS np.stack & NEW AXIS CREATION")\r
    print("=" * 70)\r
\r
    # 1. np.concatenate: Joins existing arrays along an EXISTING axis\r
    # Array shapes: (2, 3) and (2, 3)\r
    a = np.array([[10, 20, 30], [40, 50, 60]])\r
    b = np.array([[70, 80, 90], [15, 25, 35]])\r
\r
    concat_ax0 = np.concatenate((a, b), axis=0)  # shape (4, 3)\r
    concat_ax1 = np.concatenate((a, b), axis=1)  # shape (2, 6)\r
\r
    print("Array a (2x3):\\n", a)\r
    print("Array b (2x3):\\n", b)\r
    print(f"\\n1. np.concatenate(axis=0) Shape: {concat_ax0.shape}\\n", concat_ax0)\r
    print(f"\\n2. np.concatenate(axis=1) Shape: {concat_ax1.shape}\\n", concat_ax1)\r
\r
    # 2. np.stack: Joins arrays along a NEW axis (increases dimensionality)\r
    # (2, 3) and (2, 3) stacked along axis=0 => (2, 2, 3) (e.g. 2 batches of 2 students x 3 scores)\r
    stack_ax0 = np.stack((a, b), axis=0)  # Shape: (2, 2, 3)\r
    stack_ax1 = np.stack((a, b), axis=1)  # Shape: (2, 2, 3)\r
    stack_ax2 = np.stack((a, b), axis=2)  # Shape: (2, 3, 2)\r
\r
    print(f"\\n3. np.stack(axis=0) Shape: {stack_ax0.shape} (Added new 0-th dimension)")\r
    print(f"4. np.stack(axis=2) Shape: {stack_ax2.shape} (Added new 2-nd dimension)")\r
\r
    # 3. np.column_stack for 1D arrays\r
    # 1D feature vectors mapped directly to columns of a design matrix\r
    ages = np.array([21, 22, 20, 23])\r
    scores = np.array([85, 92, 65, 88])\r
    attendance = np.array([95, 98, 80, 92])\r
\r
    feature_matrix = np.column_stack((ages, scores, attendance))\r
    print("\\n5. np.column_stack 1D arrays into 2D Feature Matrix:")\r
    print(f"   Shape: {feature_matrix.shape} (N=4 students, D=3 features)")\r
    print(feature_matrix)\r
\r
if __name__ == "__main__":\r
    main()\r
`,U=`"""\r
03_vsplit_hsplit_array_split.py\r
===============================\r
Topic: Array Splitting: np.vsplit, np.hsplit, np.split, np.array_split\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("ARRAY SPLITTING (vsplit, hsplit, array_split)")\r
    print("=" * 70)\r
\r
    # Master dataset matrix: 6 students, 4 features\r
    dataset = np.array([\r
        [85, 90, 88, 1],  # Debangshu\r
        [92, 95, 91, 1],  # Susmita\r
        [65, 70, 72, 0],  # Swadeep\r
        [88, 85, 94, 1],  # Tuhina\r
        [78, 80, 82, 0],  # Sachin\r
        [95, 98, 96, 1]   # Mahima\r
    ])\r
    print(f"Master Dataset Shape: {dataset.shape} (6 samples, 4 columns)")\r
    print(dataset)\r
\r
    # 1. np.vsplit (Vertical Split -> Splits rows along Axis 0)\r
    # E.g., Train / Test split into 2 equal halves of 3 rows each\r
    train_split, test_split = np.vsplit(dataset, 2)\r
    print("\\n1. np.vsplit(dataset, 2) -> 2 Sub-arrays of Shape (3, 4):")\r
    print("   Train Split:\\n", train_split)\r
    print("   Test Split:\\n", test_split)\r
\r
    # 2. np.hsplit (Horizontal Split -> Splits columns along Axis 1)\r
    # E.g., Separating Features X (first 3 cols) and Target Label y (last col)\r
    # Using column indices [3] to split at index 3\r
    X, y = np.hsplit(dataset, [3])\r
    print("\\n2. np.hsplit(dataset, [3]) -> Features X vs Labels y:")\r
    print(f"   X shape: {X.shape} (Features):\\n", X)\r
    print(f"   y shape: {y.shape} (Target label):\\n", y)\r
\r
    # 3. np.array_split (Handles Unequal Splitting without error)\r
    # Try splitting 6 rows into 4 chunks (6 is not divisible by 4)\r
    # np.split would raise ValueError, but np.array_split gracefully handles it\r
    folds = np.array_split(dataset, 4)\r
    print("\\n3. np.array_split(dataset, 4) -> 4 Folds for Cross-Validation:")\r
    for i, fold in enumerate(folds):\r
        print(f"   Fold {i+1} shape: {fold.shape}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,V=`"""\r
04_ml_adding_bias_column_and_kfolds.py\r
======================================\r
Topic: ML Practical Workflows: Augmented Bias Column (Design Matrix) & K-Fold Splitter\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def add_bias_term(X: np.ndarray) -> np.ndarray:\r
    """Prepends a column of ones (bias term x_0 = 1) to feature matrix X."""\r
    N = X.shape[0]\r
    ones = np.ones((N, 1), dtype=X.dtype)\r
    # Using np.hstack to join (N, 1) and (N, D) => (N, D+1)\r
    return np.hstack((ones, X))\r
\r
def k_fold_cross_validation_splits(X: np.ndarray, y: np.ndarray, k: int = 3):\r
    """Generates train and validation folds using np.array_split and np.vstack."""\r
    N = len(X)\r
    indices = np.arange(N)\r
    # Split index array into k folds\r
    fold_indices = np.array_split(indices, k)\r
    \r
    splits = []\r
    for i in range(k):\r
        val_idx = fold_indices[i]\r
        # Train indices are all folds except fold i\r
        train_idx = np.hstack([fold_indices[j] for j in range(k) if j != i])\r
        \r
        X_train, y_train = X[train_idx], y[train_idx]\r
        X_val, y_val = X[val_idx], y[val_idx]\r
        splits.append((X_train, y_train, X_val, y_val))\r
    return splits\r
\r
def main():\r
    print("=" * 70)\r
    print("ML WORKFLOWS: BIAS COLUMN AUGMENTATION & K-FOLD SPLITTING")\r
    print("=" * 70)\r
\r
    # Raw features: 6 students, 2 features (Study Hours, Attendance Rate)\r
    X = np.array([\r
        [2.0, 75.0],\r
        [4.0, 85.0],\r
        [6.0, 90.0],\r
        [8.0, 95.0],\r
        [3.0, 80.0],\r
        [7.0, 92.0]\r
    ])\r
    y = np.array([55.0, 70.0, 85.0, 96.0, 62.0, 91.0])\r
\r
    print("1. Raw Features X shape:", X.shape)\r
\r
    # 1. Bias Column Augmentation\r
    X_augmented = add_bias_term(X)\r
    print("\\n2. Augmented Design Matrix [1 | X] shape:", X_augmented.shape)\r
    print("   Augmented Matrix Preview:\\n", X_augmented)\r
\r
    # 2. K-Fold Cross Validation Generation\r
    print("\\n3. Generating 3-Fold Cross-Validation Sets:")\r
    folds = k_fold_cross_validation_splits(X_augmented, y, k=3)\r
\r
    for fold_num, (X_tr, y_tr, X_va, y_va) in enumerate(folds, 1):\r
        print(f"\\n   --- Fold {fold_num} ---")\r
        print(f"   Train samples: {len(X_tr)} (Shapes: X_tr={X_tr.shape}, y_tr={y_tr.shape})")\r
        print(f"   Val samples  : {len(X_va)} (Shapes: X_va={X_va.shape}, y_va={y_va.shape})")\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`========================================================================\r
TOPIC 15 NOTE: STACKING AND SPLITTING ARRAYS (vstack, hstack, concatenate, split)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. STACKING FUNCTIONS & AXIS MECHANICS\r
---------------------------------------\r
- np.vstack (Vertical Stack):\r
  * Joins arrays along Axis 0 (row-wise).\r
  * 1D arrays are treated as row vectors of shape (1, N) and stacked vertically into a 2D matrix of shape (2, N).\r
  * Equivalent to np.concatenate(..., axis=0) for 2D arrays.\r
\r
- np.hstack (Horizontal Stack):\r
  * Joins arrays along Axis 1 (column-wise) for 2D arrays.\r
  * For 1D arrays, it concatenates them along the single existing axis into one longer 1D array.\r
  * Equivalent to np.concatenate(..., axis=1) for 2D arrays.\r
\r
- np.dstack (Depth Stack):\r
  * Stacks along the 3rd axis (Axis 2 / Depth).\r
  * Crucial for Computer Vision (e.g., combining R, G, B 2D matrix channels into (Height, Width, 3)).\r
\r
- np.stack vs np.concatenate:\r
  * np.concatenate joins arrays along an EXISTING dimension. Input shapes must match on all other axes. Output has SAME number of dimensions.\r
  * np.stack joins arrays along a NEW dimension. All input arrays must have the EXACT SAME shape. Output has ndim = input.ndim + 1.\r
\r
2. SPLITTING FUNCTIONS\r
-----------------------\r
- np.vsplit(arr, sections):\r
  * Splits array vertically (along Axis 0 / rows) into sub-arrays. Requires number of rows to be divisible by sections.\r
\r
- np.hsplit(arr, sections):\r
  * Splits array horizontally (along Axis 1 / columns) into sub-arrays. Used to isolate target labels: X, y = np.hsplit(dataset, [3]).\r
\r
- np.array_split(arr, sections):\r
  * Like np.split, but handles non-equal splits without raising ValueError. Essential for K-Fold Cross-Validation splits when dataset size is not divisible by K.\r
\r
3. MACHINE LEARNING APPLICATIONS\r
---------------------------------\r
- Appending Bias Column:\r
  Augmenting feature matrix X with a column of 1s:\r
  X_aug = np.hstack((np.ones((len(X), 1)), X))\r
  This allows Linear Regression to absorb the intercept term into weight vector θ: y = X_aug @ θ.\r
\r
- Feature Fusion:\r
  Concatenating text embeddings and tabular features horizontally: np.hstack((emb_features, tab_features)).\r
`,K=[{id:1,question:"Given two 1D NumPy arrays `a = np.array([1, 2, 3])` and `b = np.array([4, 5, 6])`, what are the resulting shapes of `np.vstack((a, b))` and `np.hstack((a, b))`?",options:["vstack gives (2, 3), while hstack gives (6,).","vstack gives (6,), while hstack gives (2, 3).","Both return 2D arrays of shape (2, 3).","Both return 1D arrays of shape (6,)."],correctAnswer:0,explanation:"For 1D arrays, np.vstack upgrades each array to shape (1, 3) and joins them row-wise to make shape (2, 3). In contrast, np.hstack concatenates them along the 1D axis, resulting in a single 1D array of shape (6,)."},{id:2,question:"What is the fundamental difference between `np.concatenate` and `np.stack`?",options:["np.concatenate only works on 1D arrays, whereas np.stack works on any dimension.","np.concatenate joins arrays along an EXISTING dimension, while np.stack creates a NEW dimension.","np.stack modifies arrays in-place, whereas np.concatenate creates a copy.","np.concatenate is for floating-point data, while np.stack is for integers."],correctAnswer:1,explanation:"np.concatenate joins arrays along an existing axis (ndim remains the same). np.stack joins equal-shaped arrays along a brand new axis, increasing the number of dimensions by 1 (e.g. two (2, 3) arrays stacked along axis=0 produce (2, 2, 3))."},{id:3,question:"If you have a dataset matrix of shape (10, 4) and you want to split it into 3 cross-validation folds, why should you use `np.array_split(data, 3)` instead of `np.split(data, 3)`?",options:["np.split raises a ValueError because 10 is not evenly divisible by 3, whereas np.array_split handles unequal chunks gracefully.","np.split shuffles the rows, which ruins cross validation.","np.array_split converts numerical data into pandas DataFrames.","There is no difference; both produce the same output."],correctAnswer:0,explanation:"np.split requires the array size to be evenly divisible by the number of sections. Since 10 % 3 != 0, np.split fails with ValueError. np.array_split allows unequal division (yielding shapes (4, 4), (3, 4), (3, 4))."},{id:4,question:"To add a bias term (column of 1s) to an existing feature matrix X of shape (N, D), which NumPy operation is standard?",options:["np.vstack((np.ones((1, D)), X))","np.hstack((np.ones((N, 1)), X))","np.dstack((np.ones(N), X))","np.split(X, [1])"],correctAnswer:1,explanation:"To prepend a column of 1s horizontally along the feature dimension (Axis 1), we create a column vector of ones with shape (N, 1) and combine it with X of shape (N, D) using np.hstack (or np.column_stack), giving shape (N, D+1)."},{id:5,question:"Given a 2D matrix representing an image dataset with shape (100, 5), how can you separate the first 4 feature columns (X) from the final target column (y) using `np.hsplit`?",options:["X, y = np.hsplit(data, [4])","X, y = np.vsplit(data, [4])","X, y = np.hsplit(data, 4)","X, y = np.split(data, axis=0)"],correctAnswer:0,explanation:"np.hsplit(data, [4]) splits horizontally along columns at column index 4. This produces two sub-arrays: data[:, :4] with shape (100, 4) and data[:, 4:] with shape (100, 1)."}],X=[{id:"part1",fileName:"01_vstack_hstack_dstack_mechanics.py",title:"1. vstack, hstack & dstack Mechanics",badge:"Stacking",code:H,summary:"Demonstrates vertical stacking (axis 0 rows), horizontal stacking (axis 1 cols), 1D vector edge cases, and 3D image depth stacking (dstack)."},{id:"part2",fileName:"02_concatenate_and_stack_new_axis.py",title:"2. concatenate vs stack & New Axis",badge:"concatenate vs stack",code:q,summary:"Contrasts joining along existing dimensions (np.concatenate) with creating brand-new higher dimensions (np.stack) and column_stack."},{id:"part3",fileName:"03_vsplit_hsplit_array_split.py",title:"3. vsplit, hsplit & array_split",badge:"Array Splitting",code:U,summary:"Performs row splits (vsplit), separates features and labels (hsplit), and handles non-divisible chunk counts safely with np.array_split."},{id:"part4",fileName:"04_ml_adding_bias_column_and_kfolds.py",title:"4. ML Bias Column & K-Fold Splitter",badge:"ML K-Fold & Bias",code:V,summary:"Prepends augmented bias column [1 | X] for linear regression and generates complete K-Fold Cross Validation train/validation partitions."}],j=[[85,90,88],[92,95,91]],R=[[65,70,72],[88,85,94]],O=[[100,95],[98,99]],Y=()=>{const[c,_]=h.useState("interactive_stacker"),[g,y]=h.useState("part1"),[t,N]=h.useState("vstack"),d=X.find(n=>n.id===g)||X[0],m=(()=>{switch(t){case"vstack":case"concat_ax0":return{title:"np.vstack((A, B)) / np.concatenate(axis=0)",shape:"(4, 3)",desc:"Vertical row concatenation along Axis 0 (4 students × 3 subjects)",rows:[...j,...R],tags:["A[0]","A[1]","B[0]","B[1]"]};case"hstack":case"concat_ax1":return{title:"np.hstack((A, Extra)) / np.concatenate(axis=1)",shape:"(2, 5)",desc:"Horizontal column concatenation along Axis 1 (2 students × 5 features)",rows:j.map((n,l)=>[...n,...O[l]]),tags:["A + Extra [0]","A + Extra [1]"]};case"bias_term":return{title:"Design Matrix: [1 | A] (np.hstack)",shape:"(2, 4)",desc:"Augmented feature matrix with prepended bias column (x_0 = 1)",rows:j.map(n=>[1,...n]),tags:["Student 1","Student 2"],highlightCol:0};case"vsplit":return{title:"np.vsplit(vstack_result, 2)",shape:"2 arrays of (2, 3)",desc:"Splits 4-row matrix vertically into Train (2 samples) and Test (2 samples)",splitGroups:[j,R],groupNames:["Split 1 (Train)","Split 2 (Test)"]};case"hsplit":return{title:"np.hsplit(A, [2]) -> Features X vs Target y",shape:"X: (2, 2), y: (2, 1)",desc:"Splits columns horizontally: First 2 cols as Features, 3rd col as Target label",splitGroups:[j.map(n=>[n[0],n[1]]),j.map(n=>[n[2]])],groupNames:["Features X (2x2)","Target y (2x1)"]};default:return null}})();return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-cyan-900/60 via-slate-900 to-emerald-900/60 border border-cyan-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-semibold rounded-full border border-cyan-500/40",children:"Topic 15 • Array Reshaping & Structuring"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/40",children:"Stacking & Splitting"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-cyan-200 via-teal-100 to-emerald-300 bg-clip-text text-transparent",children:"Stacking & Splitting Arrays in NumPy"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master horizontal and vertical concatenation (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"vstack"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"hstack"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"concatenate"}),"), new dimension injection with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"np.stack"}),", and dataset partitioning with ",e.jsx("code",{className:"text-rose-300 font-mono",children:"vsplit"}),", ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"hsplit"}),", and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"array_split"}),"."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"interactive_stacker",label:"Interactive Stacking & Splitting Simulator",icon:"🧱"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(n=>e.jsxs("button",{onClick:()=>_(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${c===n.id?"bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:n.icon}),n.label]},n.id))})]}),c==="interactive_stacker"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsx("h3",{className:"text-sm font-bold text-slate-300 uppercase tracking-wider mb-3",children:"Select Stacking / Splitting Transformation:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2",children:[{id:"vstack",label:"np.vstack",badge:"Row Stack (Axis 0)",color:"cyan"},{id:"hstack",label:"np.hstack",badge:"Col Stack (Axis 1)",color:"emerald"},{id:"bias_term",label:"Add Bias Term",badge:"Augment [1 | X]",color:"amber"},{id:"vsplit",label:"np.vsplit",badge:"Row Partition",color:"indigo"},{id:"hsplit",label:"np.hsplit",badge:"Feature / Label Split",color:"rose"}].map(n=>e.jsxs("button",{onClick:()=>N(n.id),className:`p-3 rounded-xl border text-left transition ${t===n.id?"bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"}`,children:[e.jsx("div",{className:"font-mono font-bold text-xs",children:n.label}),e.jsx("div",{className:"text-[10px] text-slate-400 mt-1",children:n.badge})]},n.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("h4",{className:"text-base font-bold text-cyan-300 flex items-center justify-between",children:[e.jsx("span",{children:"Input Arrays (Barrackpore Batch Records)"}),e.jsx("span",{className:"text-xs px-2 py-0.5 bg-slate-800 text-slate-400 font-mono rounded",children:"2D Arrays"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono text-cyan-400 mb-2 font-bold",children:[e.jsx("span",{children:"Array A: Batch 1 (Debangshu, Susmita)"}),e.jsx("span",{children:"Shape: (2, 3)"})]}),e.jsx("div",{className:"grid grid-cols-3 gap-2 text-center text-xs font-mono",children:j.map((n,l)=>n.map((i,o)=>e.jsx("div",{className:"p-2 bg-cyan-950/40 border border-cyan-800/60 rounded text-cyan-200",children:i},`${l}-${o}`)))})]}),t==="hstack"?e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono text-emerald-400 mb-2 font-bold",children:[e.jsx("span",{children:"Extra Features: Project 1 & Project 2"}),e.jsx("span",{children:"Shape: (2, 2)"})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2 text-center text-xs font-mono",children:O.map((n,l)=>n.map((i,o)=>e.jsx("div",{className:"p-2 bg-emerald-950/40 border border-emerald-800/60 rounded text-emerald-200",children:i},`${l}-${o}`)))})]}):e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono text-emerald-400 mb-2 font-bold",children:[e.jsx("span",{children:"Array B: Batch 2 (Swadeep, Tuhina)"}),e.jsx("span",{children:"Shape: (2, 3)"})]}),e.jsx("div",{className:"grid grid-cols-3 gap-2 text-center text-xs font-mono",children:R.map((n,l)=>n.map((i,o)=>e.jsx("div",{className:"p-2 bg-emerald-950/40 border border-emerald-800/60 rounded text-emerald-200",children:i},`${l}-${o}`)))})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h4",{className:"text-base font-bold text-emerald-300",children:m.title}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-300 font-mono font-bold rounded-lg border border-emerald-500/30",children:["Shape: ",m.shape]})]}),e.jsx("p",{className:"text-xs text-slate-400 mb-4",children:m.desc}),m.rows&&e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsx("table",{className:"w-full text-center text-xs font-mono",children:e.jsx("tbody",{children:m.rows.map((n,l)=>e.jsxs("tr",{className:"border-b border-slate-900",children:[e.jsx("td",{className:"p-2 text-slate-500 text-[11px] text-left",children:m.tags[l]}),n.map((i,o)=>e.jsx("td",{className:`p-2 border border-slate-800/80 rounded ${m.highlightCol===o?"bg-amber-500/30 border-amber-400 text-amber-200 font-bold":"bg-slate-900/60 text-slate-200"}`,children:i},o))]},l))})})}),m.splitGroups&&e.jsx("div",{className:"space-y-4",children:m.splitGroups.map((n,l)=>e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs font-mono text-teal-400 font-bold mb-2",children:m.groupNames[l]}),e.jsx("div",{className:"grid gap-1 text-center text-xs font-mono",style:{gridTemplateColumns:`repeat(${n[0].length}, minmax(0, 1fr))`},children:n.map((i,o)=>i.map((s,w)=>e.jsx("div",{className:"p-2 bg-slate-900 border border-slate-800 rounded text-slate-200",children:s},`${o}-${w}`)))})]},l))})]}),e.jsxs("div",{className:"mt-6 p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400",children:[e.jsx("span",{className:"text-cyan-400 font-semibold font-mono",children:"💡 Pro-Tip:"})," Concatenation and stacking create a ",e.jsx("strong",{children:"new contiguous memory block"})," (copying elements). In contrast, array splitting returns ",e.jsx("strong",{children:"views"})," of the underlying data whenever memory layout permits!"]})]})]})]}),c==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:X.map(n=>e.jsxs("button",{onClick:()=>y(n.id),className:`p-4 rounded-xl border text-left transition-all ${g===n.id?"bg-cyan-950/40 border-cyan-500 shadow-lg shadow-cyan-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:n.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:n.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:d.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:d.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"NumPy Structuring Suite"})]}),e.jsx(T,{fileModule:d.code,title:d.fileName})]})]}),c==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(k,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"When preparing data for machine learning models, you spend considerable time structuring arrays: stacking batches of images along new axes, prepending 1s to feature matrices for regression bias terms, and splitting datasets into training, validation, and test folds. Keep a clear mental model of Axis 0 (rows) vs Axis 1 (columns) to avoid dimension bugs."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(M,{content:$})]})]}),c==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(C,{questions:K})})]})},je=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),Z=`"""\r
01_rand_randn_randint_distributions.py\r
======================================\r
Topic: NumPy Random Distributions: rand, randn, randint, uniform, normal\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("NUMPY RANDOM DISTRIBUTIONS & SAMPLING")\r
    print("=" * 70)\r
\r
    # 1. Standard Uniform Distribution: np.random.rand(d0, d1, ...) or uniform(low, high, size)\r
    # Generates continuous float values in [0.0, 1.0)\r
    uniform_samples = np.random.rand(4, 3)\r
    print("1. Standard Uniform [0, 1) rand(4, 3):\\n", np.round(uniform_samples, 4))\r
\r
    # Scaled uniform distribution between [50.0, 100.0) for exam marks\r
    scaled_uniform = np.random.uniform(low=50.0, high=100.0, size=(4,))\r
    print("\\n   Custom Uniform [50, 100) Marks:\\n", np.round(scaled_uniform, 2))\r
\r
    # 2. Standard Normal (Gaussian) Distribution: np.random.randn(d0, d1, ...) or normal(mu, sigma, size)\r
    # Generates samples from N(mean=0, std=1) with bell-curve probability\r
    normal_samples = np.random.randn(5)\r
    print("\\n2. Standard Normal N(0, 1) randn(5):\\n", np.round(normal_samples, 4))\r
\r
    # Custom Gaussian: Mean student score = 75, Standard deviation = 8.5\r
    student_scores = np.random.normal(loc=75.0, scale=8.5, size=1000)\r
    print(f"\\n   Custom Normal N(75, 8.5^2) over 1000 samples:")\r
    print(f"   Empirical Mean : {np.mean(student_scores):.4f} (Expected ~75.0)")\r
    print(f"   Empirical Std  : {np.std(student_scores):.4f}  (Expected ~8.5)")\r
\r
    # 3. Discrete Uniform Integers: np.random.randint(low, high, size)\r
    # Note: 'low' is inclusive, 'high' is EXCLUSIVE!\r
    dice_rolls = np.random.randint(low=1, high=7, size=(3, 4))\r
    print("\\n3. Discrete Integers randint(1, 7, size=(3, 4)) [Dice Rolls]:\\n", dice_rolls)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Q=`"""\r
02_random_seed_and_generator_reproducibility.py\r
===============================================\r
Topic: Random Seeds, Reproducibility, Legacy np.random vs Modern default_rng (PCG64)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("REPRODUCIBILITY: LEGACY np.random.seed VS MODERN default_rng")\r
    print("=" * 70)\r
\r
    # 1. Why Reproducibility Matters in ML:\r
    # Train-test splits, weight initializations, and k-fold shuffles MUST be reproducible\r
    # so that Debangshu and Susmita get identical benchmark results on the same code.\r
\r
    # 2. Legacy Method: np.random.seed(seed) (Global State - Not Thread Safe)\r
    np.random.seed(42)\r
    sample_legacy_1 = np.random.rand(3)\r
    \r
    np.random.seed(42)  # Resetting global seed produces identical numbers\r
    sample_legacy_2 = np.random.rand(3)\r
    \r
    print("1. Legacy np.random.seed(42):")\r
    print("   Run 1:", np.round(sample_legacy_1, 4))\r
    print("   Run 2:", np.round(sample_legacy_2, 4))\r
    assert np.all(sample_legacy_1 == sample_legacy_2)\r
\r
    # 3. Modern Recommended Method (NumPy 1.17+): np.random.default_rng(seed)\r
    # Uses PCG64 bit-generator. Isolated generator instance, fast, statistically superior.\r
    rng = np.random.default_rng(seed=2026)\r
\r
    val_uniform = rng.random((2, 3))           # Uniform [0, 1)\r
    val_integers = rng.integers(1, 100, size=5) # Discrete integers [1, 100)\r
    val_normal = rng.normal(loc=0, scale=1, size=(2, 2)) # Gaussian\r
\r
    print("\\n2. Modern np.random.default_rng(seed=2026):")\r
    print("   rng.random((2, 3)):\\n", np.round(val_uniform, 4))\r
    print("   rng.integers(1, 100, size=5):\\n", val_integers)\r
    print("   rng.normal(0, 1, size=(2, 2)):\\n", np.round(val_normal, 4))\r
\r
if __name__ == "__main__":\r
    main()\r
`,J=`"""\r
03_choice_and_permutation_sampling.py\r
=====================================\r
Topic: Discrete Sampling: choice, replacement, weighted probabilities, and shuffling\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("SAMPLING: CHOICE, WEIGHTED PROBABILITIES & PERMUTATIONS")\r
    print("=" * 70)\r
\r
    rng = np.random.default_rng(seed=42)\r
    students = np.array(["Debangshu", "Susmita", "Swadeep", "Tuhina", "Sachin", "Mahima"])\r
\r
    # 1. Random Choice with & without replacement\r
    # Without replacement (Sampling for 3 distinct presentation leaders)\r
    leaders = rng.choice(students, size=3, replace=False)\r
    print("1. Sampling without replacement (Distinct winners):", leaders)\r
\r
    # With replacement (Bootstrapping 6 samples from existing pool)\r
    bootstrap_sample = rng.choice(students, size=6, replace=True)\r
    print("2. Bootstrap sampling with replacement:", bootstrap_sample)\r
\r
    # 2. Weighted Random Choice (Simulating Class Imbalance in ML)\r
    # E.g. Fraud detection: 95% Normal (0), 5% Fraud (1)\r
    classes = np.array(["Normal_0", "Fraud_1"])\r
    imbalanced_batch = rng.choice(classes, size=10, p=[0.95, 0.05])\r
    print("\\n3. Weighted Sampling (p=[0.95, 0.05]):", imbalanced_batch)\r
\r
    # 3. Permutation vs In-place Shuffle\r
    indices = np.arange(6)\r
    \r
    # rng.permutation returns a NEW shuffled copy\r
    shuffled_copy = rng.permutation(indices)\r
    print("\\n4. rng.permutation (Returns copy):")\r
    print("   Original :", indices)\r
    print("   Shuffled :", shuffled_copy)\r
\r
    # rng.shuffle modifies the array IN-PLACE\r
    arr_to_mutate = np.copy(students)\r
    rng.shuffle(arr_to_mutate)\r
    print("\\n5. rng.shuffle (Mutates in-place):")\r
    print("   Mutated Array:", arr_to_mutate)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=`"""\r
04_ml_synthetic_dataset_and_weight_init.py\r
==========================================\r
Topic: ML Applications: Synthetic Dataset Generation & Neural Network Weight Initialization\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def generate_synthetic_regression(N: int = 100, noise_std: float = 1.5, seed: int = 42):\r
    """Generates synthetic data: y = 3.5*x1 - 2.0*x2 + 10.0 + Gaussian Noise."""\r
    rng = np.random.default_rng(seed=seed)\r
    \r
    # 2 input features: x1 (Study hours ~ Uniform[1, 10]), x2 (Absences ~ Uniform[0, 5])\r
    X = np.empty((N, 2))\r
    X[:, 0] = rng.uniform(1.0, 10.0, size=N)\r
    X[:, 1] = rng.uniform(0.0, 5.0, size=N)\r
    \r
    # True weights: w1 = 3.5, w2 = -2.0, bias = 10.0\r
    true_weights = np.array([3.5, -2.0])\r
    true_bias = 10.0\r
    \r
    # Gaussian noise epsilon ~ N(0, noise_std^2)\r
    noise = rng.normal(loc=0.0, scale=noise_std, size=N)\r
    \r
    y = (X @ true_weights) + true_bias + noise\r
    return X, y\r
\r
def xavier_glorot_weight_init(d_in: int, d_out: int, seed: int = 42) -> np.ndarray:\r
    """Xavier / Glorot Normal initialization for Neural Network Layers."""\r
    rng = np.random.default_rng(seed=seed)\r
    # std = sqrt(2 / (d_in + d_out))\r
    std = np.sqrt(2.0 / (d_in + d_out))\r
    W = rng.normal(loc=0.0, scale=std, size=(d_in, d_out))\r
    return W\r
\r
def main():\r
    print("=" * 70)\r
    print("ML WORKFLOWS: SYNTHETIC DATASET GENERATION & WEIGHT INIT")\r
    print("=" * 70)\r
\r
    # 1. Generating synthetic regression dataset\r
    X, y = generate_synthetic_regression(N=5, noise_std=0.5, seed=42)\r
    print("1. Synthetic Regression Dataset (5 samples):")\r
    print("   Features X (Hours, Absences):\\n", np.round(X, 2))\r
    print("   Labels y (Exam Marks)        :\\n", np.round(y, 2))\r
\r
    # 2. Xavier / Glorot Weight Initialization for Deep Learning\r
    # Suppose Input layer has 128 units, Hidden layer has 64 units\r
    d_in, d_out = 128, 64\r
    W = xavier_glorot_weight_init(d_in, d_out)\r
    \r
    print(f"\\n2. Xavier Weight Initialization (Shape: {W.shape}):")\r
    print(f"   Theoretical Std : {np.sqrt(2.0 / (d_in + d_out)):.4f}")\r
    print(f"   Sample Mean     : {np.mean(W):.4f} (Close to 0.0)")\r
    print(f"   Sample Std      : {np.std(W):.4f}")\r
    print("   Weight Matrix Preview (Top 2x3):\\n", np.round(W[:2, :3], 4))\r
\r
if __name__ == "__main__":\r
    main()\r
`,ne=`========================================================================\r
TOPIC 16 NOTE: NUMPY RANDOM MODULE BASICS (np.random & default_rng)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. CORE RANDOM SAMPLING FUNCTIONS\r
----------------------------------\r
- Continuous Uniform:\r
  * np.random.rand(d0, d1, ...): Uniform in interval [0.0, 1.0).\r
  * np.random.uniform(low, high, size): Custom uniform interval [low, high).\r
\r
- Standard Normal (Gaussian):\r
  * np.random.randn(d0, d1, ...): Gaussian with mean=0, std=1.\r
  * np.random.normal(loc, scale, size): Gaussian with specified mean (loc) and standard deviation (scale).\r
\r
- Discrete Integers:\r
  * np.random.randint(low, high, size): Discrete random integers in range [low, high) (inclusive low, exclusive high).\r
\r
- Discrete Sampling:\r
  * np.random.choice(a, size, replace=True/False, p=probabilities): Samples elements with or without replacement and custom weighting.\r
  * np.random.permutation(x): Returns a newly shuffled copy.\r
  * np.random.shuffle(x): In-place in-memory shuffle of array x.\r
\r
2. REPRODUCIBILITY & THE MODERN GENERATOR API\r
----------------------------------------------\r
- Legacy API: \`np.random.seed(42)\`\r
  Sets a single global state in C. Not thread-safe, uses older Mersenne Twister algorithm (MT19937).\r
- Modern API (NumPy 1.17+): \`rng = np.random.default_rng(seed=42)\`\r
  Creates an isolated \`Generator\` instance powered by PCG64 (Permuted Congruential Generator).\r
  Faster, thread-safe, and provides cleaner method names (e.g. \`rng.integers\`, \`rng.random\`, \`rng.normal\`).\r
\r
3. MACHINE LEARNING APPLICATIONS\r
---------------------------------\r
- Synthetic Data Generation:\r
  Creating controlled feature distributions with known ground truth equations plus additive Gaussian noise (epsilon ~ N(0, sigma^2)) to test regression and classification algorithms.\r
\r
- Neural Network Weight Initialization:\r
  * Too small weights -> Vanishing gradients.\r
  * Too large weights -> Exploding gradients and saturated activations.\r
  * Xavier/Glorot Initialization: std = sqrt(2 / (d_in + d_out)).\r
  * He/Kaiming Initialization: std = sqrt(2 / d_in) for ReLU activation functions.\r
\r
- Mini-batch Stochastic Gradient Descent (SGD):\r
  Shuffling training indices across epochs: \`rng.permutation(len(X_train))\`.\r
`,ae=[{id:1,question:"What is the key difference in distribution and return values between `np.random.rand(5)` and `np.random.randn(5)`?",options:["`rand` generates uniform float numbers in [0, 1), whereas `randn` generates standard normal Gaussian numbers with mean=0 and std=1.","`rand` generates integers, while `randn` generates float numbers.","`rand` generates numbers with mean=0, while `randn` generates numbers in [0, 1).","Both functions generate identical Gaussian numbers."],correctAnswer:0,explanation:"`np.random.rand` samples from the continuous Uniform distribution in [0, 1). The 'n' in `randn` stands for Normal (Gaussian) distribution N(0, 1), which can produce positive or negative numbers centered around 0."},{id:2,question:"Why is `rng = np.random.default_rng(seed=42)` preferred over legacy `np.random.seed(42)` in modern ML code?",options:["default_rng produces truly non-deterministic hardware quantum numbers.","default_rng uses the modern, faster, statistically superior PCG64 generator and provides an isolated instance rather than mutating global state.","np.random.seed is deprecated and no longer available in Python 3.","default_rng runs exclusively on GPU CUDA cores."],correctAnswer:1,explanation:"Introduced in NumPy 1.17, default_rng initializes an isolated Generator instance using the PCG64 bit generator. It prevents unintended side-effects across libraries and multi-threading that occurred with the global seed."},{id:3,question:"What will `np.random.randint(1, 10, size=5)` generate?",options:["5 random integers from 1 up to 10 inclusive.","5 random integers from 1 up to 9 inclusive (10 is excluded).","5 floating-point numbers between 1 and 10.","An array of 10 numbers randomly chosen 5 times."],correctAnswer:1,explanation:"Like Python's range(), `randint(low, high)` in NumPy includes `low` but excludes `high` (half-open interval [low, high))."},{id:4,question:"When initializing neural network weights with Xavier (Glorot) normal initialization for layer with input dimension d_in and output dimension d_out, what standard deviation sigma is used?",options:["sigma = sqrt(2 / (d_in + d_out))","sigma = (d_in + d_out) / 2","sigma = 1.0 / (d_in * d_out)","sigma = 0.01"],correctAnswer:0,explanation:"Xavier / Glorot initialization scales weights with standard deviation sigma = sqrt(2 / (d_in + d_out)) to ensure signal variance remains constant across forward activations and backward gradients."},{id:5,question:"What is the difference between `rng.permutation(arr)` and `rng.shuffle(arr)`?",options:["permutation operates in-place, while shuffle returns a copy.","permutation returns a shuffled copy of the array, whereas shuffle modifies the original array in-place.","permutation only works on strings, while shuffle works on numbers.","There is no difference; they are aliases of each other."],correctAnswer:1,explanation:"`rng.permutation` returns a new shuffled array without altering the input array. `rng.shuffle` modifies the elements of the original array in place and returns None."}],P=[{id:"part1",fileName:"01_rand_randn_randint_distributions.py",title:"1. Core Random Distributions",badge:"Distributions",code:Z,summary:"Explores continuous uniform (rand, uniform), Gaussian bell-curve (randn, normal), and discrete integers (randint)."},{id:"part2",fileName:"02_random_seed_and_generator_reproducibility.py",title:"2. Seed & Modern default_rng (PCG64)",badge:"Reproducibility",code:Q,summary:"Contrasts legacy global np.random.seed(42) with modern isolated generator instances (default_rng) for reproducible ML experiments."},{id:"part3",fileName:"03_choice_and_permutation_sampling.py",title:"3. Choice, Replacement & Shuffling",badge:"Discrete Sampling",code:J,summary:"Demonstrates sampling with and without replacement, weighted class probabilities, and permutation vs in-place shuffle."},{id:"part4",fileName:"04_ml_synthetic_dataset_and_weight_init.py",title:"4. ML Synthetic Data & Xavier Init",badge:"ML Data & Weights",code:ee,summary:"Synthesizes regression datasets with ground-truth weights plus Gaussian noise and calculates Xavier/Glorot weight matrices."}],re=()=>{const[c,_]=h.useState("distribution_sandbox"),[g,y]=h.useState("part1"),[t,N]=h.useState("normal"),[d,b]=h.useState(500),[m,n]=h.useState(42),l=P.find(r=>r.id===g)||P[0],i=h.useMemo(()=>{let r=m+12345;const p=()=>{r|=0,r=r+1831565813|0;let x=Math.imul(r^r>>>15,1|r);return x=x+Math.imul(x^x>>>7,61|x)^x,(x>>>0)/4294967296},u=[];if(t==="uniform")for(let x=0;x<d;x++)u.push(parseFloat((p()*100).toFixed(2)));else if(t==="normal")for(let x=0;x<d;x+=2){const v=Math.max(1e-15,p()),L=p(),G=Math.sqrt(-2*Math.log(v))*Math.cos(2*Math.PI*L),W=Math.sqrt(-2*Math.log(v))*Math.sin(2*Math.PI*L);u.push(parseFloat((70+G*10).toFixed(2))),u.length<d&&u.push(parseFloat((70+W*10).toFixed(2)))}else if(t==="integers")for(let x=0;x<d;x++)u.push(Math.floor(p()*6)+1);return u},[t,d,m]),o=(i.reduce((r,p)=>r+p,0)/i.length).toFixed(2),s=i.reduce((r,p)=>r+Math.pow(p-Number(o),2),0)/i.length,w=Math.sqrt(s).toFixed(2),S=Math.min(...i),a=Math.max(...i),f=t==="integers"?6:10,A=h.useMemo(()=>{if(t==="integers"){const r=[0,0,0,0,0,0];return i.forEach(p=>r[p-1]++),r.map((p,u)=>({label:`Die ${u+1}`,count:p,percent:(p/i.length*100).toFixed(1)}))}else{const p=(a-S||1)/f,u=new Array(f).fill(0);return i.forEach(x=>{let v=Math.floor((x-S)/p);v>=f&&(v=f-1),u[v]++}),u.map((x,v)=>({label:`${(S+v*p).toFixed(0)} - ${(S+(v+1)*p).toFixed(0)}`,count:x,percent:(x/i.length*100).toFixed(1)}))}},[i,t,f,S,a]),I=Math.max(...A.map(r=>r.count))||1;return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-violet-900/60 via-slate-900 to-indigo-900/60 border border-violet-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-violet-500/20 text-violet-300 text-xs font-semibold rounded-full border border-violet-500/40",children:"Topic 16 • Probability & Sampling"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"np.random & default_rng"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-violet-200 via-indigo-100 to-purple-300 bg-clip-text text-transparent",children:"NumPy Random Module Basics"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master statistical sampling across Uniform, Gaussian Normal, and Discrete distributions, understand modern ",e.jsx("code",{className:"text-violet-300 font-mono",children:"default_rng(seed)"})," reproducibility, and explore real-world ML dataset generation and weight initialization."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"distribution_sandbox",label:"Live Distribution Sandbox",icon:"📊"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(r=>e.jsxs("button",{onClick:()=>_(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${c===r.id?"bg-violet-500 text-slate-950 shadow-lg shadow-violet-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:r.icon}),r.label]},r.id))})]}),c==="distribution_sandbox"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"text-xs font-bold text-violet-300 uppercase tracking-wider block mb-2",children:"1. Distribution Function"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"normal",label:"Normal (randn)",sub:"Bell Curve"},{id:"uniform",label:"Uniform (rand)",sub:"Flat [0, 100)"},{id:"integers",label:"Dice (randint)",sub:"Discrete [1..6]"}].map(r=>e.jsxs("button",{onClick:()=>N(r.id),className:`p-2.5 rounded-xl border text-center transition ${t===r.id?"bg-violet-500/20 border-violet-400 text-violet-200 font-bold shadow-md shadow-violet-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-mono",children:r.label}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-0.5",children:r.sub})]},r.id))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-2",children:[e.jsx("label",{className:"text-xs font-bold text-indigo-300 uppercase tracking-wider",children:"2. Sample Size (N)"}),e.jsxs("span",{className:"text-xs font-mono text-indigo-400 font-bold",children:[d," samples"]})]}),e.jsx("input",{type:"range",min:"50",max:"2000",step:"50",value:d,onChange:r=>b(Number(r.target.value)),className:"w-full accent-indigo-500 h-2 bg-slate-800 rounded-lg cursor-pointer"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono mt-1",children:[e.jsx("span",{children:"50"}),e.jsx("span",{children:"1000"}),e.jsx("span",{children:"2000"})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-2",children:[e.jsx("label",{className:"text-xs font-bold text-purple-300 uppercase tracking-wider",children:"3. Random Seed (PRNG)"}),e.jsx("button",{onClick:()=>n(r=>r+1),className:"text-xs px-2.5 py-1 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30 hover:bg-purple-500/30 transition",children:"🎲 Re-Roll Seed"})]}),e.jsxs("div",{className:"p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between font-mono text-xs text-purple-300",children:[e.jsxs("span",{children:["default_rng(seed=",m,")"]}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Deterministic"})]})]})]})}),e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-2xl",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Empirical Mean (μ)"}),e.jsx("span",{className:"text-xl font-bold font-mono text-violet-300",children:o}),e.jsxs("span",{className:"text-[10px] text-slate-500 block mt-0.5",children:["Expected: ",t==="normal"?"70.0":t==="uniform"?"50.0":"3.5"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-2xl",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Empirical Std (σ)"}),e.jsx("span",{className:"text-xl font-bold font-mono text-indigo-300",children:w}),e.jsxs("span",{className:"text-[10px] text-slate-500 block mt-0.5",children:["Expected: ",t==="normal"?"10.0":t==="uniform"?"28.87":"1.71"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-2xl",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Min Sample"}),e.jsx("span",{className:"text-xl font-bold font-mono text-emerald-300",children:S})]}),e.jsxs("div",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-2xl",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Max Sample"}),e.jsx("span",{className:"text-xl font-bold font-mono text-amber-300",children:a})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-slate-200",children:"Empirical Frequency Distribution (Histogram)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Displays binned sample distribution matching theoretical probability density."})]}),e.jsxs("span",{className:"text-xs font-mono text-violet-400 px-3 py-1 bg-violet-500/10 rounded-full border border-violet-500/20",children:[A.length," Frequency Bins"]})]}),e.jsx("div",{className:"space-y-3",children:A.map((r,p)=>e.jsxs("div",{className:"flex items-center gap-3 text-xs font-mono",children:[e.jsx("span",{className:"w-24 text-right text-slate-400 truncate",children:r.label}),e.jsx("div",{className:"flex-1 bg-slate-950 rounded-lg h-6 p-0.5 overflow-hidden border border-slate-800/80",children:e.jsx("div",{className:"bg-gradient-to-r from-violet-600 to-indigo-500 h-full rounded-md transition-all duration-300 flex items-center justify-end pr-2",style:{width:`${r.count/I*100}%`},children:r.count>0&&e.jsx("span",{className:"text-[10px] text-white font-bold",children:r.count})})}),e.jsxs("span",{className:"w-12 text-slate-400 text-right",children:[r.percent,"%"]})]},p))})]})]}),c==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:P.map(r=>e.jsxs("button",{onClick:()=>y(r.id),className:`p-4 rounded-xl border text-left transition-all ${g===r.id?"bg-violet-950/40 border-violet-500 shadow-lg shadow-violet-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30",children:r.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:r.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:r.summary})]},r.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-violet-300",children:l.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:l.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"NumPy Probability Suite"})]}),e.jsx(T,{fileModule:l.code,title:l.fileName})]})]}),c==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(k,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Randomness is the catalyst that enables machine learning models to break symmetry. Without randomized weight initialization, all neurons in a layer would compute the exact same gradient and learn identical representations! Always seed your random number generators with default_rng(seed) to guarantee that your research experiments are 100% reproducible."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-violet-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(M,{content:ne})]})]}),c==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(C,{questions:ae})})]})},Ae=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})),te=`"""\r
01_sensor_data_pipeline_creation.py\r
===================================\r
Worked Example 1: Ingesting & Structuring IoT Sensor Stream into 3D Batch Tensors\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 1: IOT SENSOR DATA INGESTION & 3D RESHAPING")\r
    print("=" * 70)\r
\r
    # Problem Statement:\r
    # A Barrackpore weather station records 3 sensors: [Temperature, Humidity, AQI]\r
    # every hour (24 hours/day) for 7 days.\r
    # The sensor telemetry arrives as a continuous 1D raw stream of 7 * 24 * 3 = 504 float values.\r
    \r
    total_days = 7\r
    hours_per_day = 24\r
    num_sensors = 3\r
    total_readings = total_days * hours_per_day * num_sensors  # 504\r
\r
    # 1. Simulate Raw 1D Stream Ingestion using np.linspace & arange\r
    raw_stream = np.linspace(start=10.0, stop=95.0, num=total_readings)\r
    print(f"1. Raw Ingested Stream: Shape {raw_stream.shape}, Total Elements: {raw_stream.size}")\r
    print("   First 6 raw readings:", np.round(raw_stream[:6], 2))\r
\r
    # 2. Reshape into 3D Structured Tensor (Days, Hours, Sensors)\r
    # Shape: (7, 24, 3)\r
    sensor_tensor = raw_stream.reshape((total_days, hours_per_day, num_sensors))\r
    print(f"\\n2. Structured 3D Sensor Tensor Shape: {sensor_tensor.shape}")\r
    print(f"   Dimensions (ndim): {sensor_tensor.ndim}")\r
    print(f"   Memory layout flags:\\n     C_CONTIGUOUS: {sensor_tensor.flags.c_contiguous}")\r
\r
    # 3. Querying Subsets:\r
    # Day 0, Hour 12 (Noon), All 3 Sensors\r
    day0_noon = sensor_tensor[0, 12, :]\r
    print(f"\\n3. Day 1 Noon Readings [Temp, Humidity, AQI]: {np.round(day0_noon, 2)}")\r
\r
    # Extract all 7 days for Sensor 0 (Temperature) across 24 hours -> (7, 24)\r
    all_temp_grid = sensor_tensor[:, :, 0]\r
    print(f"4. 7-Day Temperature Matrix Shape: {all_temp_grid.shape} (Days x Hours)")\r
\r
    # 4. Flattening back for downstream batch ML inference\r
    # Reshape to (N_samples=168 hours, 3 features)\r
    batch_features = sensor_tensor.reshape(-1, num_sensors)\r
    print(f"5. Downstream ML 2D Batch Shape: {batch_features.shape} (168 hourly samples, 3 features)")\r
    assert batch_features.shape == (168, 3)\r
\r
if __name__ == "__main__":\r
    main()\r
`,se=`"""\r
02_multidimensional_image_batch_reshape.py\r
==========================================\r
Worked Example 1: Computer Vision Batch Tensor Reshaping (MNIST / CIFAR-10)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 1: COMPUTER VISION IMAGE BATCH RESHAPING")\r
    print("=" * 70)\r
\r
    # Problem:\r
    # 100 grayscale handwritten digits (MNIST-style) loaded from flat binary CSV file.\r
    # Each image has 28 x 28 = 784 pixel values.\r
    # Total flat vector size: 100 * 784 = 78,400 floats.\r
    num_images = 100\r
    height = 28\r
    width = 28\r
    channels = 1\r
\r
    # 1. Ingest flat pixel array\r
    raw_pixels = np.random.randint(0, 256, size=num_images * height * width, dtype=np.uint8)\r
    print(f"1. Raw Flat Pixels Array: Shape {raw_pixels.shape}, Size: {raw_pixels.size} bytes")\r
\r
    # 2. Reshape for Convolutional Neural Network (CNN)\r
    # Shape: (Batch_Size, Height, Width, Channels) => (100, 28, 28, 1)\r
    cnn_batch = raw_pixels.reshape((num_images, height, width, channels))\r
    print(f"\\n2. CNN Input Tensor Shape: {cnn_batch.shape}")\r
    print(f"   Image 0 shape: {cnn_batch[0].shape}")\r
\r
    # 3. Reshape for Multi-Layer Perceptron (Dense / Fully-Connected Classifier)\r
    # Shape: (Batch_Size, 784)\r
    dense_batch = cnn_batch.reshape(num_images, -1)\r
    print(f"\\n3. Flattened Dense Input Shape: {dense_batch.shape} (N=100, Features=784)")\r
\r
    # 4. Transpose Channel Ordering (NHWC -> NCHW for PyTorch compatibility)\r
    # (100, 28, 28, 1) -> (100, 1, 28, 28)\r
    nchw_batch = np.transpose(cnn_batch, (0, 3, 1, 2))\r
    print(f"\\n4. PyTorch NCHW Format Shape: {nchw_batch.shape}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,ie=`"""\r
03_c_vs_fortran_order_transformations.py\r
========================================\r
Worked Example 1: Memory Strides, C-Contiguous vs Fortran Order in Reshaping\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 1: MEMORY CONTIGUITY & ORDERING IN RESHAPING")\r
    print("=" * 70)\r
\r
    # 1. Base 1D Array of student IDs\r
    arr_1d = np.arange(1, 13)\r
    print("Base 1D Array (1 to 12):\\n", arr_1d)\r
\r
    # 2. Reshaping with default C-Order (Row-Major: fills row 0, then row 1...)\r
    c_reshaped = arr_1d.reshape((3, 4), order='C')\r
    print("\\n1. C-Order Reshape (3x4):\\n", c_reshaped)\r
    print("   Row 0:", c_reshaped[0])\r
    print("   Row 1:", c_reshaped[1])\r
\r
    # 3. Reshaping with Fortran-Order (Column-Major: fills col 0, then col 1...)\r
    f_reshaped = arr_1d.reshape((3, 4), order='F')\r
    print("\\n2. Fortran-Order Reshape (3x4):\\n", f_reshaped)\r
    print("   Col 0:", f_reshaped[:, 0])\r
    print("   Col 1:", f_reshaped[:, 1])\r
\r
    # 4. Memory Strides Inspection\r
    print("\\n3. Memory Strides Analysis (bytes to jump per axis):")\r
    print(f"   C-Order strides: {c_reshaped.strides} -> (jump 16 bytes for next row, 4 for next col)")\r
    print(f"   F-Order strides: {f_reshaped.strides} -> (jump 4 bytes for next row, 12 for next col)")\r
\r
    # 5. Shared Memory (Views)\r
    c_reshaped[0, 0] = 999\r
    print("\\n4. Modifying c_reshaped[0, 0] = 999:")\r
    print("   Base 1D array is modified (Shared View!):", arr_1d[:3])\r
    assert arr_1d[0] == 999\r
\r
if __name__ == "__main__":\r
    main()\r
`,oe=`========================================================================\r
TOPIC 17 NOTE: WORKED EXAMPLE 1 - CREATING & RESHAPING ARRAYS\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. CASE STUDY 1: MULTI-CHANNEL IOT SENSOR STREAM\r
-------------------------------------------------\r
- Context:\r
  Barrackpore environmental monitor collects 3 real-time metrics (Temperature °C, Relative Humidity %, AQI) every hour for 7 days.\r
- Data Volume:\r
  7 Days * 24 Hours/Day * 3 Features = 504 contiguous telemetry readings.\r
- Tensor Structuring:\r
  \`stream = np.linspace(10, 95, 504)\`\r
  \`tensor_3d = stream.reshape((7, 24, 3))\`\r
  \`ml_batch_2d = tensor_3d.reshape(-1, 3)\` (168 hourly time steps, 3 features).\r
\r
2. CASE STUDY 2: COMPUTER VISION BATCH RESHAPING\r
-------------------------------------------------\r
- Grayscale MNIST pipeline:\r
  (N * 28 * 28) flat array -> \`(N, 28, 28, 1)\` for 2D ConvNet -> \`(N, 784)\` for Softmax Dense Classifier.\r
- Dimension transposition:\r
  TensorFlow / Keras standard: \`(Batch, Height, Width, Channels)\` (NHWC)\r
  PyTorch standard: \`(Batch, Channels, Height, Width)\` (NCHW)\r
  Convert with: \`np.transpose(img_batch, (0, 3, 1, 2))\`.\r
\r
3. MEMORY CONSTRAINTS & ORDERING\r
---------------------------------\r
- Total element count MUST match:\r
  Product of new dimensions (d_1 * d_2 * ... * d_k) MUST EQUAL total size N.\r
- Using \`-1\` wildcard:\r
  NumPy infers the unspecified dimension automatically: \`arr.reshape(7, -1)\` divides total size by 7.\r
- Memory Views vs Copies:\r
  Reshaping an array returns a zero-copy view with modified shape metadata and strides whenever data is contiguous.\r
`,le=[{id:1,question:"In Worked Example 1, a 1D stream of 504 sensor values is reshaped into (7, 24, 3). What does each dimension index represent?",options:["Axis 0: Days (7), Axis 1: Hours per day (24), Axis 2: Environmental sensors (3).","Axis 0: Sensors (7), Axis 1: Days (24), Axis 2: Hours (3).","Axis 0: Hours (7), Axis 1: Sensors (24), Axis 2: Days (3).","Axis 0: Batches (504), Axis 1: Sensors (1), Axis 2: None."],correctAnswer:0,explanation:"The shape (7, 24, 3) structures the array hierarchically: 7 outer days, 24 hourly time steps per day, and 3 specific sensor channels (Temperature, Humidity, AQI) per hour."},{id:2,question:"If an array has 504 elements, why does calling `arr.reshape(7, 25, 3)` raise a ValueError?",options:["Because 7 is a prime number.","Because 7 * 25 * 3 = 525, which exceeds the total element count of 504.","Because 3D reshaping is not supported for float arrays.","Because 25 is greater than 24."],correctAnswer:1,explanation:"Array reshaping requires the total number of elements to remain exactly invariant. The product of dimensions in the new shape must equal the original array size (504 != 525)."},{id:3,question:"How does the `-1` dimension argument behave in `tensor_3d.reshape(-1, 3)` for a tensor with 504 total elements?",options:["It deletes the first dimension.","It automatically calculates the missing dimension as 504 / 3 = 168, yielding shape (168, 3).","It reverses the rows of the array.","It fills missing elements with -1."],correctAnswer:1,explanation:"Passing -1 tells NumPy to deduce that dimension size based on the total elements in the array and the other specified dimensions (504 / 3 = 168)."},{id:4,question:"What is the difference between C-order (row-major) and Fortran-order (column-major) reshaping?",options:["C-order reads/writes along the last axis first (row-wise), while Fortran-order reads/writes along the first axis first (column-wise).","C-order is for integers and Fortran-order is for complex numbers.","C-order always creates copies, while Fortran-order creates views.","There is no difference in modern NumPy."],correctAnswer:0,explanation:"C-contiguous arrays increment memory addresses along the last dimension first (row by row), whereas Fortran-contiguous arrays increment along the first dimension first (column by column)."},{id:5,question:"To convert an image batch from TensorFlow format (100, 28, 28, 1) [NHWC] to PyTorch format (100, 1, 28, 28) [NCHW], which function must be used?",options:["np.reshape(batch, (100, 1, 28, 28))","np.transpose(batch, (0, 3, 1, 2))","np.vstack(batch)","np.split(batch, 1)"],correctAnswer:1,explanation:"`np.transpose(batch, (0, 3, 1, 2))` permutes the axes so that Axis 3 (channels) moves to Axis 1. Calling `reshape` directly would interleave spatial pixels incorrectly instead of transposing channel axes!"}],F=[{id:"part1",fileName:"01_sensor_data_pipeline_creation.py",title:"1. Sensor Stream 3D Ingestion Pipeline",badge:"IoT 3D Pipeline",code:te,summary:"Ingests 504 raw sensor values into (7 Days, 24 Hours, 3 Sensors), extracts sub-slices, and flattens for ML feature matrices."},{id:"part2",fileName:"02_multidimensional_image_batch_reshape.py",title:"2. Computer Vision Batch Reshaping",badge:"Vision Reshaping",code:se,summary:"Structures flat MNIST pixel streams into 4D CNN tensors (100, 28, 28, 1), flattens for Dense classifiers, and transposes to PyTorch NCHW."},{id:"part3",fileName:"03_c_vs_fortran_order_transformations.py",title:"3. Memory Strides & C vs Fortran Ordering",badge:"Memory Strides",code:ie,summary:"Examines row-major (C) vs column-major (Fortran) memory ordering, stride byte steps, and shared memory view mutations."}],de=()=>{const[c,_]=h.useState("worked_example_walkthrough"),[g,y]=h.useState("part1"),[t,N]=h.useState(0),[d,b]=h.useState(12),m=F.find(s=>s.id===g)||F[0],n=10+(t*24+d)*.168,l=parseFloat((n+12).toFixed(1)),i=parseFloat(Math.min(95,n+30).toFixed(1)),o=Math.round(50+n*1.5);return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-blue-900/60 via-slate-900 to-teal-900/60 border border-blue-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full border border-blue-500/40",children:"Topic 17 • Practical Case Study"}),e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Worked Example 1"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-200 via-teal-100 to-cyan-300 bg-clip-text text-transparent",children:"Worked Example 1: Creating & Reshaping Arrays"}),e.jsx("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:"End-to-end industrial walkthrough: Converting flattened IoT sensor data streams into multi-dimensional 3D tensors, slicing temporal intervals, and reformatting tensor shapes for ML inference."})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"worked_example_walkthrough",label:"Interactive Case Study Walkthrough",icon:"🛰️"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(s=>e.jsxs("button",{onClick:()=>_(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${c===s.id?"bg-blue-500 text-slate-950 shadow-lg shadow-blue-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:s.icon}),s.label]},s.id))})]}),c==="worked_example_walkthrough"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-blue-500/30 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-blue-300 mb-2",children:"📋 Problem Specification: Barrackpore Weather Station"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed mb-4",children:["A weather monitoring station captures 3 environmental metrics: ",e.jsx("strong",{children:"Temperature (°C)"}),", ",e.jsx("strong",{children:"Relative Humidity (%)"}),", and ",e.jsx("strong",{children:"AQI (Air Quality Index)"})," every hour for 7 full days. The raw hardware buffer yields a continuous 1D telemetry stream of ",e.jsx("code",{className:"text-teal-300 font-mono",children:"7 × 24 × 3 = 504"})," float values."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block",children:"1. Raw Telemetry Stream:"}),e.jsx("span",{className:"text-blue-300 font-bold text-sm",children:"Shape (504,)"}),e.jsx("span",{className:"text-slate-400 block text-[11px] mt-1",children:"1D Continuous Buffer"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block",children:"2. Structured Tensor:"}),e.jsx("span",{className:"text-teal-300 font-bold text-sm",children:"Shape (7, 24, 3)"}),e.jsx("span",{className:"text-slate-400 block text-[11px] mt-1",children:"(Days, Hours, Sensors)"})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block",children:"3. ML Model Batch:"}),e.jsx("span",{className:"text-amber-300 font-bold text-sm",children:"Shape (168, 3)"}),e.jsx("span",{className:"text-slate-400 block text-[11px] mt-1",children:"reshape(-1, 3)"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsx("h4",{className:"text-base font-bold text-slate-200",children:"🔍 Interactive Tensor Query: `tensor[day, hour, :]`"}),e.jsxs("div",{children:[e.jsxs("label",{className:"text-xs font-bold text-blue-300 block mb-2",children:["Select Day: Day ",t+1," (Index ",t,")"]}),e.jsx("div",{className:"grid grid-cols-7 gap-1.5",children:[0,1,2,3,4,5,6].map(s=>e.jsxs("button",{onClick:()=>N(s),className:`p-2 rounded-lg border text-xs font-mono font-bold transition ${t===s?"bg-blue-500 border-blue-400 text-slate-950 shadow-md shadow-blue-500/20":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["D",s+1]},s))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between items-center mb-2",children:[e.jsxs("label",{className:"text-xs font-bold text-teal-300",children:["Select Hour: ",d,":00 (",d>=12?"PM":"AM",")"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Index ",d]})]}),e.jsx("input",{type:"range",min:"0",max:"23",value:d,onChange:s=>b(Number(s.target.value)),className:"w-full accent-teal-500 h-2 bg-slate-800 rounded-lg cursor-pointer"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono mt-1",children:[e.jsx("span",{children:"00:00 (Midnight)"}),e.jsx("span",{children:"12:00 (Noon)"}),e.jsx("span",{children:"23:00 (11 PM)"})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300",children:[e.jsx("span",{className:"text-slate-500",children:"Python Query:"})," ",e.jsxs("span",{className:"text-teal-300 font-bold",children:["sensor_tensor[",t,", ",d,", :]"]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-emerald-300 mb-4",children:["📊 Extracted Telemetry for Day ",t+1," @ ",d,":00"]}),e.jsxs("div",{className:"grid grid-cols-3 gap-3",children:[e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-rose-900/40 text-center",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Temperature"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-rose-400",children:[l,"°C"]}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Sensor Index 0"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-cyan-900/40 text-center",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Humidity"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-cyan-400",children:[i,"%"]}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Sensor Index 1"})]}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-amber-900/40 text-center",children:[e.jsx("span",{className:"text-xs text-slate-400 block mb-1",children:"Air Quality (AQI)"}),e.jsx("span",{className:"text-2xl font-bold font-mono text-amber-400",children:o}),e.jsx("span",{className:"text-[10px] text-slate-500 block mt-1",children:"Sensor Index 2"})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-blue-950/30 border border-blue-900/60 rounded-xl text-xs text-slate-300",children:[e.jsx("span",{className:"text-blue-300 font-bold block mb-1",children:"💡 Reshaping Invariant:"}),"Original stream ",e.jsx("code",{className:"text-blue-200",children:"504"})," elements = ",e.jsx("code",{className:"text-blue-200",children:"7 × 24 × 3"}),". No data is duplicated or lost in memory; only dimension pointers and stride offsets are transformed!"]})]})]})]}),c==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:F.map(s=>e.jsxs("button",{onClick:()=>y(s.id),className:`p-4 rounded-xl border text-left transition-all ${g===s.id?"bg-blue-950/40 border-blue-500 shadow-lg shadow-blue-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30",children:s.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:s.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:s.summary})]},s.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-blue-300",children:m.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:m.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Worked Example 1 Suite"})]}),e.jsx(T,{fileModule:m.code,title:m.fileName})]})]}),c==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(k,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Reshaping is one of the most frequent operations you will perform when bridging raw real-world data pipelines (streams, audio waveforms, image batches) with machine learning architectures. Always verify the total product of shapes and double check whether you need a view (reshape) or a true axis permutation (transpose)."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-blue-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(M,{content:oe})]})]}),c==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(C,{questions:le})})]})},Te=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})),ce=`"""\r
01_feature_centering_mean_subtraction.py\r
========================================\r
Worked Example 2: Mean Centering Feature Matrices via NumPy Broadcasting\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 2: FEATURE MEAN CENTERING VIA BROADCASTING")\r
    print("=" * 70)\r
\r
    # Problem:\r
    # A dataset of 4 students across 3 exam subjects (Math, Science, English)\r
    # Shape: (4, 3)\r
    X = np.array([\r
        [85.0, 90.0, 88.0],  # Debangshu\r
        [92.0, 95.0, 91.0],  # Susmita\r
        [65.0, 70.0, 72.0],  # Swadeep\r
        [88.0, 85.0, 94.0]   # Tuhina\r
    ])\r
\r
    print("1. Raw Feature Matrix X (4 students x 3 subjects):\\n", X)\r
    print("   Shape of X:", X.shape)\r
\r
    # 1. Calculate per-feature column mean: axis=0\r
    # Shape: (3,)\r
    mean_vec = np.mean(X, axis=0)\r
    print(f"\\n2. Column Means Vector mu: {np.round(mean_vec, 2)}")\r
    print(f"   Shape of mu: {mean_vec.shape}")\r
\r
    # 2. Broadcasting Subtraction: X - mu\r
    # X shape:        (4, 3)\r
    # mu shape:          (3,) -> Broadcasts along rows to (4, 3)\r
    # Result shape:   (4, 3)\r
    X_centered = X - mean_vec\r
    print("\\n3. Centered Feature Matrix (X - mu):\\n", np.round(X_centered, 2))\r
\r
    # Verify that the column means of X_centered are 0.0\r
    centered_means = np.mean(X_centered, axis=0)\r
    print(f"\\n4. Verification: New Column Means: {np.round(centered_means, 4)}")\r
    assert np.allclose(centered_means, 0.0)\r
    print("   -> Success: All features now zero-centered!")\r
\r
if __name__ == "__main__":\r
    main()\r
`,me=`"""\r
02_per_sample_baseline_adjustment.py\r
====================================\r
Worked Example 2: Per-Sample Row-wise Broadcasting & (N, 1) Reshaping\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 2: ROW-WISE BROADCASTING & DIMENSION ALIGNMENT")\r
    print("=" * 70)\r
\r
    # 4 students, 3 subjects\r
    X = np.array([\r
        [85.0, 90.0, 88.0],  # Debangshu\r
        [92.0, 95.0, 91.0],  # Susmita\r
        [65.0, 70.0, 72.0],  # Swadeep\r
        [88.0, 85.0, 94.0]   # Tuhina\r
    ])\r
\r
    # Suppose we want to subtract each student's personal minimum score across subjects\r
    # to evaluate subject-specific outperformance.\r
    # Row minimums: axis=1\r
    min_scores_1d = np.min(X, axis=1)  # Shape: (4,)\r
    print("1. Per-student Min Scores (1D):", min_scores_1d, "Shape:", min_scores_1d.shape)\r
\r
    # Attempting X - min_scores_1d directly:\r
    # X shape:        (4, 3)\r
    # min shape:         (4,)\r
    # Right-aligned: (4, 3) vs ( , 4) -> 3 != 4 => Raises ValueError!\r
    print("\\nAttempting direct subtraction (X - min_scores_1d):")\r
    try:\r
        invalid_res = X - min_scores_1d\r
    except ValueError as e:\r
        print("  [ERROR CAUGHT]:", e)\r
\r
    # Correct Fix: Reshape min vector to (4, 1) using keepdims=True or np.newaxis\r
    min_scores_2d = min_scores_1d[:, np.newaxis]  # Shape: (4, 1)\r
    print("\\n2. Reshaped Min Scores (2D Column Vector):")\r
    print(min_scores_2d, "Shape:", min_scores_2d.shape)\r
\r
    # X shape:        (4, 3)\r
    # min_2d shape:   (4, 1) -> 1 expands to 3 along Axis 1!\r
    # Result:         (4, 3)\r
    X_relative = X - min_scores_2d\r
    print("\\n3. Relative Outperformance Matrix (X - min[:, np.newaxis]):\\n", X_relative)\r
\r
if __name__ == "__main__":\r
    main()\r
`,pe=`"""\r
03_batch_image_rgb_channel_normalization.py\r
===========================================\r
Worked Example 2: Computer Vision ImageNet Channel Broadcasting on 4D Batch\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 2: 4D COMPUTER VISION BROADCASTING")\r
    print("=" * 70)\r
\r
    # In Computer Vision transfer learning (ResNet, VGG), input image batches\r
    # are normalized by subtracting ImageNet RGB channel means.\r
    # ImageNet Mean: R=123.68, G=116.78, B=103.94\r
    # ImageNet Std : R=58.393,  G=57.12,  B=57.375\r
\r
    # Simulated batch: 8 images, 224 height, 224 width, 3 color channels\r
    # Shape: (8, 224, 224, 3)\r
    np.random.seed(42)\r
    image_batch = np.random.uniform(0, 255, size=(8, 224, 224, 3)).astype(np.float32)\r
    print(f"1. Input Image Batch Shape: {image_batch.shape} (N=8, H=224, W=224, C=3)")\r
\r
    # 1D Channel Constants\r
    rgb_means_1d = np.array([123.68, 116.78, 103.94], dtype=np.float32)\r
    rgb_stds_1d  = np.array([58.393,  57.12,  57.375], dtype=np.float32)\r
\r
    # Broadcasting Alignment:\r
    # Image Batch Shape: (8, 224, 224, 3)\r
    # RGB Means Shape  :             (3,) -> Aligns with trailing dimension C=3!\r
    # Broadcasting stretches (3,) across N=8, H=224, W=224 automatically without allocating extra memory!\r
    normalized_batch = (image_batch - rgb_means_1d) / rgb_stds_1d\r
    print(f"\\n2. Normalized Batch Shape: {normalized_batch.shape}")\r
    print(f"   Original Sample 0, Pixel (0, 0) RGB: {image_batch[0, 0, 0]}")\r
    print(f"   Normalized Sample 0, Pixel (0, 0) RGB: {np.round(normalized_batch[0, 0, 0], 3)}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,xe=`========================================================================\r
TOPIC 18 NOTE: WORKED EXAMPLE 2 - BROADCASTING ADDITION & ARITHMETIC\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. CASE STUDY 1: FEATURE CENTERING & COLUMNAR BROADCASTING\r
----------------------------------------------------------\r
- Goal:\r
  Transform raw feature matrix X (shape: N x D) into zero-centered matrix X_centered.\r
- Mathematical Definition:\r
  X_centered[i, j] = X[i, j] - mu_j  where mu_j = (1/N) * sum_i (X[i, j]).\r
- NumPy Broadcasting Alignment:\r
  * X has shape:        (N, D)\r
  * mu has shape:          (D,)\r
  * Trailing dimensions match (D == D). NumPy implicitly pads mu to (1, D) and replicates it across all N rows without physical memory copy.\r
\r
2. CASE STUDY 2: ROW-WISE BROADCASTING & DIMENSIONAL TRAPS\r
----------------------------------------------------------\r
- The (N,) Trap:\r
  Subtracting a row-wise metric (e.g. per-student minimum) of shape (N,) from (N, D):\r
  * (N, D) vs ( , N) -> D != N -> Fails with \`ValueError: operands could not be broadcast together\`.\r
- Solution:\r
  Add singleton column dimension: \`row_stat[:, np.newaxis]\` or \`keepdims=True\`, producing shape \`(N, 1)\`.\r
  * (N, D) vs (N, 1) -> 1 expands to D -> Success!\r
\r
3. CASE STUDY 3: HIGH-DIMENSIONAL COMPUTER VISION BROADCASTING\r
--------------------------------------------------------------\r
- Input: Image Batch tensor of shape (N, H, W, C) = (8, 224, 224, 3).\r
- Subtracting ImageNet Channel Means:\r
  Array of shape (3,) automatically aligns with trailing axis C=3.\r
  NumPy scales across (8, 224, 224) dimensions with zero memory overhead and maximum C-level SIMD vectorization speed.\r
`,he=[{id:1,question:"Given a 2D array X of shape (4, 3) and a 1D column-mean vector `mu` of shape (3,), how does NumPy execute `X - mu`?",options:["It raises a ValueError because the arrays have different dimensions (2D vs 1D).","It aligns the trailing dimension 3 == 3, prepends a singleton dimension to mu (1, 3), and broadcasts it across all 4 rows.","It flattens X to 12 elements and subtracts mu 4 times.","It modifies the array X in-place to save memory."],correctAnswer:1,explanation:"According to NumPy broadcasting rules, dimensions are aligned from right to left. The trailing dimension (3) matches, and the missing left dimension is padded with 1 (making shape (1, 3)), which then broadcasts across all 4 rows."},{id:2,question:"Why does subtracting a 1D row-mean vector of shape (4,) from a matrix of shape (4, 3) raise a ValueError?",options:["Because row means cannot be negative numbers.","Because from right to left, the trailing dimension 3 of (4, 3) does not match dimension 4 of (4,), violating broadcasting rule 2.","Because 4 is greater than 3.","Because NumPy requires both arrays to be converted to lists first."],correctAnswer:1,explanation:"When comparing (4, 3) with (4,), right-to-left alignment compares 3 with 4. Since neither is 1 and 3 != 4, broadcasting fails. To fix it, reshape the 1D vector to (4, 1)."},{id:3,question:"How can you safely reshape a 1D row vector `row_stats` of shape (N,) so it can broadcast row-wise against a matrix of shape (N, D)?",options:["row_stats.reshape(1, N)","row_stats[:, np.newaxis] or row_stats.reshape(-1, 1)","np.transpose(row_stats)","row_stats.flatten()"],correctAnswer:1,explanation:"`row_stats[:, np.newaxis]` or `.reshape(-1, 1)` transforms the 1D array of shape (N,) into a 2D column vector of shape (N, 1). The 1 expands along Axis 1 to match D."},{id:4,question:"When subtracting 3-element channel means `rgb_mean = np.array([123.68, 116.78, 103.94])` from an image batch `X` of shape (8, 224, 224, 3), how many total pixels are modified without memory replication?",options:["8 * 224 * 224 = 401,408 pixels (1,204,224 total channel values).","Only the first 3 pixels.","3 * 8 = 24 values.","None, broadcasting creates a full copy of the entire batch."],correctAnswer:0,explanation:"Broadcasting modifies all 8 * 224 * 224 * 3 = 1,204,224 floating-point values in C-speed vectorized loops without ever duplicating the 3-element mean vector in RAM!"},{id:5,question:"What will be the column-wise mean of any feature matrix X after computing `X_centered = X - np.mean(X, axis=0)`?",options:["1.0 for each column.","0.0 for each column (within floating-point precision).","Equal to the original standard deviation.","Undetermined until normalized by variance."],correctAnswer:1,explanation:"Subtracting the column mean shifts the distribution center to zero: sum(X_i - mu) = sum(X_i) - N*mu = N*mu - N*mu = 0."}],z=[{id:"part1",fileName:"01_feature_centering_mean_subtraction.py",title:"1. Feature Centering (Columnar Broadcasting)",badge:"Column Centering",code:ce,summary:"Demonstrates column mean subtraction X - mu where (3,) broadcasts across (4, 3) to yield zero-centered features."},{id:"part2",fileName:"02_per_sample_baseline_adjustment.py",title:"2. Per-Sample Row-wise Broadcasting",badge:"Row (N, 1) Alignment",code:me,summary:"Fixes broadcasting shape mismatches using np.newaxis / keepdims=True to subtract per-student min values (4, 1) from (4, 3)."},{id:"part3",fileName:"03_batch_image_rgb_channel_normalization.py",title:"3. 4D ImageNet RGB Channel Broadcasting",badge:"4D Vision Tensor",code:pe,summary:"Applies 1D RGB channel constants (3,) to 4D image batch tensors (8, 224, 224, 3) with zero memory duplication."}],D=[{name:"Debangshu",math:85,science:90,english:88},{name:"Susmita",math:92,science:95,english:91},{name:"Swadeep",math:65,science:70,english:72},{name:"Tuhina",math:88,science:85,english:94}],ue=()=>{const[c,_]=h.useState("broadcasting_simulator"),[g,y]=h.useState("part1"),[t,N]=h.useState("column_centering"),d=z.find(n=>n.id===g)||z[0],b={math:82.5,science:85,english:86.25},m=D.map(n=>Math.min(n.math,n.science,n.english));return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-emerald-900/60 via-slate-900 to-teal-900/60 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/40",children:"Topic 18 • Practical Case Study"}),e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Worked Example 2"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-emerald-200 via-teal-100 to-cyan-300 bg-clip-text text-transparent",children:"Worked Example 2: Broadcasting Addition & Centering"}),e.jsx("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:"Apply broadcasting principles to real-world machine learning preprocessing: zero-centering feature columns, per-sample baseline subtractions, and high-dimensional computer vision image normalization."})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"broadcasting_simulator",label:"Interactive Broadcasting Sandbox",icon:"📡"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(n=>e.jsxs("button",{onClick:()=>_(n.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${c===n.id?"bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:n.icon}),n.label]},n.id))})]}),c==="broadcasting_simulator"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsx("h3",{className:"text-xs font-bold text-emerald-300 uppercase tracking-wider mb-3",children:"Select Broadcasting Scenario:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"column_centering",title:"1. Column Mean Centering",desc:"X - mu (Shape: (4, 3) - (3,))"},{id:"row_baseline",title:"2. Row-Wise Min Subtraction",desc:"X - min[:, np.newaxis] (Shape: (4, 3) - (4, 1))"},{id:"scalar_boost",title:"3. Scalar Grace Score",desc:"X + 5.0 (Shape: (4, 3) + ())"}].map(n=>e.jsxs("button",{onClick:()=>N(n.id),className:`p-3.5 rounded-xl border text-left transition ${t===n.id?"bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-slate-200",children:n.title}),e.jsx("div",{className:"text-[11px] text-slate-400 font-mono mt-1",children:n.desc})]},n.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5",children:[e.jsxs("h4",{className:"text-base font-bold text-slate-200 flex items-center justify-between",children:[e.jsx("span",{children:"1. Original Feature Matrix X"}),e.jsx("span",{className:"text-xs px-2.5 py-0.5 bg-slate-800 text-slate-400 font-mono rounded",children:"Shape: (4, 3)"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-1.5 text-left",children:"Student"}),e.jsx("th",{className:"p-1.5 text-emerald-400",children:"Math"}),e.jsx("th",{className:"p-1.5 text-emerald-400",children:"Science"}),e.jsx("th",{className:"p-1.5 text-emerald-400",children:"English"})]})}),e.jsx("tbody",{children:D.map((n,l)=>e.jsxs("tr",{className:"border-b border-slate-900",children:[e.jsx("td",{className:"p-2 text-slate-400 font-sans text-left text-xs",children:n.name}),e.jsx("td",{className:"p-2 bg-slate-900/60 text-slate-200",children:n.math}),e.jsx("td",{className:"p-2 bg-slate-900/60 text-slate-200",children:n.science}),e.jsx("td",{className:"p-2 bg-slate-900/60 text-slate-200",children:n.english})]},l))})]})}),e.jsxs("div",{className:"p-4 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono text-cyan-400 mb-2 font-bold",children:[e.jsx("span",{children:"Broadcast Vector / Constant B"}),e.jsxs("span",{children:["Shape: ",t==="column_centering"?"(3,)":t==="row_baseline"?"(4, 1)":"()"]})]}),t==="column_centering"&&e.jsxs("div",{className:"grid grid-cols-3 gap-2 text-center text-xs font-mono",children:[e.jsxs("div",{className:"p-2 bg-cyan-950/40 border border-cyan-800/60 rounded text-cyan-300",children:["Math: ",b.math]}),e.jsxs("div",{className:"p-2 bg-cyan-950/40 border border-cyan-800/60 rounded text-cyan-300",children:["Sci: ",b.science]}),e.jsxs("div",{className:"p-2 bg-cyan-950/40 border border-cyan-800/60 rounded text-cyan-300",children:["Eng: ",b.english]})]}),t==="row_baseline"&&e.jsx("div",{className:"grid grid-cols-4 gap-2 text-center text-xs font-mono",children:D.map((n,l)=>e.jsxs("div",{className:"p-2 bg-cyan-950/40 border border-cyan-800/60 rounded text-cyan-300",children:[n.name,": ",m[l]]},l))}),t==="scalar_boost"&&e.jsx("div",{className:"p-2 bg-cyan-950/40 border border-cyan-800/60 rounded text-cyan-300 text-center font-mono text-xs",children:"Scalar Value = +5.0 Marks"})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-base font-bold text-emerald-300 mb-2",children:"2. Resulting Transformed Matrix"}),e.jsx("p",{className:"text-xs text-slate-400 mb-4 font-mono",children:t==="column_centering"?"X_centered = X - np.mean(X, axis=0)":t==="row_baseline"?"X_relative = X - np.min(X, axis=1)[:, np.newaxis]":"X_boosted = X + 5.0"}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-1.5 text-left",children:"Student"}),e.jsx("th",{className:"p-1.5 text-amber-400",children:"Math"}),e.jsx("th",{className:"p-1.5 text-amber-400",children:"Science"}),e.jsx("th",{className:"p-1.5 text-amber-400",children:"English"})]})}),e.jsx("tbody",{children:D.map((n,l)=>{let i=n.math,o=n.science,s=n.english;if(t==="column_centering")i=parseFloat((i-b.math).toFixed(2)),o=parseFloat((o-b.science).toFixed(2)),s=parseFloat((s-b.english).toFixed(2));else if(t==="row_baseline"){const w=m[l];i=i-w,o=o-w,s=s-w}else t==="scalar_boost"&&(i=i+5,o=o+5,s=s+5);return e.jsxs("tr",{className:"border-b border-slate-900",children:[e.jsx("td",{className:"p-2 text-slate-400 font-sans text-left text-xs",children:n.name}),e.jsx("td",{className:"p-2 bg-emerald-950/30 text-emerald-200 font-bold",children:i>0&&t==="column_centering"?`+${i}`:i}),e.jsx("td",{className:"p-2 bg-emerald-950/30 text-emerald-200 font-bold",children:o>0&&t==="column_centering"?`+${o}`:o}),e.jsx("td",{className:"p-2 bg-emerald-950/30 text-emerald-200 font-bold",children:s>0&&t==="column_centering"?`+${s}`:s})]},l)})})]})})]}),e.jsxs("div",{className:"mt-6 p-4 bg-emerald-950/30 border border-emerald-900/60 rounded-xl text-xs text-slate-300",children:[e.jsx("span",{className:"text-emerald-300 font-bold block mb-1",children:"⚡ Zero Memory Duplication:"}),"Broadcasting does not physically clone the vector into a 4x3 array in RAM. Instead, it strides across memory at pointer offset 0, executing blazing-fast SIMD operations!"]})]})]})]}),c==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:z.map(n=>e.jsxs("button",{onClick:()=>y(n.id),className:`p-4 rounded-xl border text-left transition-all ${g===n.id?"bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:n.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:n.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:n.summary})]},n.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300",children:d.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:d.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Worked Example 2 Suite"})]}),e.jsx(T,{fileModule:d.code,title:d.fileName})]})]}),c==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(k,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Broadcasting is the secret weapon of efficient NumPy and PyTorch code. Always align dimensions from right to left in your head. When subtracting per-row statistics like mins or medians, never forget to keep the singleton column dimension (N, 1) using keepdims=True or np.newaxis!"}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-emerald-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(M,{content:xe})]})]}),c==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(C,{questions:he})})]})},ke=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})),ge=`"""\r
01_min_max_scaling_manual_implementation.py\r
===========================================\r
Worked Example 3: Manual Min-Max Normalization into [0, 1] Range\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def min_max_scale(X: np.ndarray, feature_range=(0.0, 1.0)) -> np.ndarray:\r
    """Manually scales features to specified range: X_scaled = (X - X_min) / (X_max - X_min)."""\r
    # 1. Compute column-wise min and max: axis=0\r
    x_min = np.min(X, axis=0)  # Shape: (D,)\r
    x_max = np.max(X, axis=0)  # Shape: (D,)\r
    \r
    # 2. Prevent division by zero if all elements in a column are identical\r
    range_span = x_max - x_min\r
    range_span[range_span == 0.0] = 1.0\r
    \r
    # 3. Scale to [0, 1]\r
    x_std = (X - x_min) / range_span\r
    \r
    # 4. Scale to custom target range [min_target, max_target]\r
    low, high = feature_range\r
    x_scaled = x_std * (high - low) + low\r
    return x_scaled\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 3: MANUAL MIN-MAX SCALING PIPELINE")\r
    print("=" * 70)\r
\r
    # Dataset: 4 students with features [Age, Income_INR, Exam_Score]\r
    # Huge variance in feature scales: Age (~20), Income (~45,000), Exam (~85)\r
    X = np.array([\r
        [20.0, 25000.0, 85.0],  # Debangshu\r
        [22.0, 48000.0, 92.0],  # Susmita\r
        [19.0, 15000.0, 65.0],  # Swadeep\r
        [24.0, 60000.0, 88.0]   # Tuhina\r
    ])\r
\r
    print("1. Raw Features X:\\n", X)\r
    print("   Column Minima:", np.min(X, axis=0))\r
    print("   Column Maxima:", np.max(X, axis=0))\r
\r
    # Scale to [0, 1]\r
    X_scaled_0_1 = min_max_scale(X, feature_range=(0.0, 1.0))\r
    print("\\n2. Scaled to [0, 1] Range:\\n", np.round(X_scaled_0_1, 4))\r
    assert np.all(X_scaled_0_1 >= 0.0) and np.all(X_scaled_0_1 <= 1.0)\r
\r
    # Scale to [-1, 1] for neural network tanh inputs\r
    X_scaled_neg1_1 = min_max_scale(X, feature_range=(-1.0, 1.0))\r
    print("\\n3. Scaled to [-1, 1] Range:\\n", np.round(X_scaled_neg1_1, 4))\r
\r
if __name__ == "__main__":\r
    main()\r
`,be=`"""\r
02_zscore_standardization_manual_implementation.py\r
==================================================\r
Worked Example 3: Manual Z-Score Standardization (StandardScaler: mu=0, sigma=1)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
class ManualStandardScaler:\r
    """Production-grade manual implementation of sklearn StandardScaler using NumPy."""\r
    def __init__(self, eps: float = 1e-8):\r
        self.eps = eps\r
        self.mean_ = None\r
        self.std_ = None\r
\r
    def fit(self, X: np.ndarray):\r
        """Learns column-wise mean and standard deviation from training set."""\r
        self.mean_ = np.mean(X, axis=0)\r
        self.std_ = np.std(X, axis=0)\r
        return self\r
\r
    def transform(self, X: np.ndarray) -> np.ndarray:\r
        """Transforms data using stored training statistics: Z = (X - mu) / sigma."""\r
        if self.mean_ is None or self.std_ is None:\r
            raise ValueError("StandardScaler must be fit before transforming data!")\r
        # Epsilon stabilization prevents division by zero for constant columns\r
        return (X - self.mean_) / (self.std_ + self.eps)\r
\r
    def fit_transform(self, X: np.ndarray) -> np.ndarray:\r
        return self.fit(X).transform(X)\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 3: MANUAL Z-SCORE STANDARDIZATION")\r
    print("=" * 70)\r
\r
    # 4 students with features [Age, Income_INR, Exam_Score]\r
    X_train = np.array([\r
        [20.0, 25000.0, 85.0],  # Debangshu\r
        [22.0, 48000.0, 92.0],  # Susmita\r
        [19.0, 15000.0, 65.0],  # Swadeep\r
        [24.0, 60000.0, 88.0]   # Tuhina\r
    ])\r
\r
    scaler = ManualStandardScaler()\r
    X_scaled = scaler.fit_transform(X_train)\r
\r
    print("1. Learned Training Statistics:")\r
    print("   Mean Vector (mu)  :", np.round(scaler.mean_, 2))\r
    print("   Std Vector (sigma):", np.round(scaler.std_, 2))\r
\r
    print("\\n2. Z-Score Standardized Matrix Z:\\n", np.round(X_scaled, 4))\r
\r
    # Verify: Resulting columns have mean ≈ 0.0 and std ≈ 1.0\r
    print("\\n3. Verification of Standardized Matrix:")\r
    print("   Column Means:", np.round(np.mean(X_scaled, axis=0), 4))\r
    print("   Column Stds :", np.round(np.std(X_scaled, axis=0), 4))\r
    assert np.allclose(np.mean(X_scaled, axis=0), 0.0)\r
    assert np.allclose(np.std(X_scaled, axis=0), 1.0)\r
\r
if __name__ == "__main__":\r
    main()\r
`,fe=`"""\r
03_l2_vector_unit_norm_scaling.py\r
=================================\r
Worked Example 3: Sample-wise L2 Unit Vector Normalization (Cosine Similarity Prep)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def l2_normalize_rows(X: np.ndarray, eps: float = 1e-12) -> np.ndarray:\r
    """Normalizes each row vector to unit length ||x||_2 = 1.0."""\r
    # Compute L2 norm per row: axis=1 with keepdims=True to get (N, 1)\r
    # L2 norm = sqrt(sum(x_i^2))\r
    row_norms = np.linalg.norm(X, ord=2, axis=1, keepdims=True)\r
    # Avoid zero division\r
    row_norms = np.maximum(row_norms, eps)\r
    return X / row_norms\r
\r
def main():\r
    print("=" * 70)\r
    print("WORKED EXAMPLE 3: ROW-WISE L2 UNIT VECTOR NORMALIZATION")\r
    print("=" * 70)\r
\r
    # Word / Document TF-IDF or Embedding Vectors for 3 students\r
    # Debangshu, Susmita, Swadeep text representations\r
    embeddings = np.array([\r
        [3.0, 4.0, 0.0],\r
        [1.0, 2.0, 2.0],\r
        [0.0, 5.0, 12.0]\r
    ])\r
\r
    print("1. Raw Embedding Vectors:\\n", embeddings)\r
    norms_before = np.linalg.norm(embeddings, axis=1)\r
    print("   Original Row Norms (Euclidean lengths):", np.round(norms_before, 4))\r
\r
    # Normalize rows\r
    unit_embeddings = l2_normalize_rows(embeddings)\r
    print("\\n2. L2 Unit Normalized Vectors:\\n", np.round(unit_embeddings, 4))\r
\r
    # Verify unit lengths: ||x||_2 == 1.0\r
    norms_after = np.linalg.norm(unit_embeddings, axis=1)\r
    print("\\n3. Normalized Row Norms:", np.round(norms_after, 4))\r
    assert np.allclose(norms_after, 1.0)\r
\r
    # Pairwise Cosine Similarity between Debangshu (row 0) & Susmita (row 1)\r
    # For unit vectors, cosine similarity is simply the dot product!\r
    cos_sim = np.dot(unit_embeddings[0], unit_embeddings[1])\r
    print(f"\\n4. Cosine Similarity (Debangshu vs Susmita): {cos_sim:.4f}")\r
\r
if __name__ == "__main__":\r
    main()\r
`,_e=`========================================================================\r
TOPIC 19 NOTE: WORKED EXAMPLE 3 - NORMALIZING A DATASET MANUALLY\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. MIN-MAX FEATURE SCALING (Normalization)\r
------------------------------------------\r
- Formula:\r
  X_scaled = (X - X_min) / (X_max - X_min)\r
- Target Range:\r
  Default is [0, 1]. Can be scaled to [a, b] via: X_scaled * (b - a) + a.\r
- Column-wise reductions:\r
  x_min = np.min(X, axis=0)\r
  x_max = np.max(X, axis=0)\r
- Best Used For:\r
  Algorithms requiring bounded ranges (e.g., Image pixel brightness [0, 1], K-Nearest Neighbors, Neural Networks). Sensitive to extreme outliers.\r
\r
2. Z-SCORE STANDARDIZATION (StandardScaler)\r
-------------------------------------------\r
- Formula:\r
  Z = (X - mu) / sigma\r
- Properties:\r
  Produces transformed distribution with Mean = 0.0 and Standard Deviation = 1.0.\r
- Numerical Stability:\r
  Add epsilon: (X - mu) / (sigma + 1e-8) to avoid DivisionByZero for constant features.\r
- Best Used For:\r
  Linear Regression, Logistic Regression, Support Vector Machines (SVM), Principal Component Analysis (PCA). Robust to moderate outliers.\r
\r
3. L2 SAMPLE VECTOR NORMALIZATION (Unit Norm)\r
---------------------------------------------\r
- Formula:\r
  x_unit = x / ||x||_2 = x / sqrt(sum(x_i^2))\r
- Row-wise reduction:\r
  norms = np.linalg.norm(X, ord=2, axis=1, keepdims=True)\r
- Best Used For:\r
  Text embeddings, TF-IDF vectors, Information Retrieval, and Cosine Similarity computations.\r
\r
4. ML BEST PRACTICES: AVOIDING DATA LEAKAGE\r
-------------------------------------------\r
- NEVER fit scalers on the entire dataset (Train + Test combined)!\r
- ALWAYS calculate mu, sigma, min, and max strictly on the TRAINING set.\r
- Apply those exact stored training constants to transform both Validation and Test sets.\r
`,ye=[{id:1,question:"In Min-Max feature scaling, what happens if a dataset feature column has identical values for every single sample (e.g. constant value = 5.0)?",options:["X_max - X_min evaluates to 0.0, causing a ZeroDivisionError / NaN in floating-point math unless stabilized.","NumPy automatically replaces all values with 1.0.","The array is converted into a 1D vector.","The mean of the column becomes infinity."],correctAnswer:0,explanation:"When X_max == X_min, the denominator (X_max - X_min) equals zero. Robust scalers replace zero spans with 1.0 to prevent NaN division errors."},{id:2,question:"What are the theoretical mean and standard deviation of any feature column standardized via Z-Score: `Z = (X - mu) / sigma`?",options:["Mean = 1.0, Std = 0.0","Mean = 0.0, Std = 1.0","Mean = 0.5, Std = 0.5","Mean = min(X), Std = max(X)"],correctAnswer:1,explanation:"Standardization (Z-score) shifts the distribution center to Mean = 0.0 and rescales variance such that Standard Deviation = 1.0."},{id:3,question:"Why must you NEVER compute `mu` and `sigma` across the combined Train + Test dataset before training a model?",options:["Because NumPy arrays cannot store more than 100 rows.","Because doing so causes 'Data Leakage', exposing future test set distribution information to the model during training.","Because Z-Score is only valid for odd numbers of samples.","Because it triples memory usage."],correctAnswer:1,explanation:"Fitting scalers on test data constitutes Data Leakage. Test sets must remain unseen until evaluation. Scaler parameters (mu, sigma) must be learned solely from training data."},{id:4,question:"When performing row-wise L2 normalization on an embedding matrix of shape (N, D), why is `keepdims=True` essential in `np.linalg.norm(X, axis=1, keepdims=True)`?",options:["To prevent NumPy from sorting the embeddings.","To preserve the 2D shape (N, 1), allowing seamless broadcasting against the (N, D) matrix during division.","To ensure that values remain integers.","To calculate the matrix determinant."],correctAnswer:1,explanation:"Without keepdims=True, the norm vector has shape (N,), which causes a shape mismatch when dividing against (N, D). With keepdims=True, the shape is (N, 1), which broadcasts correctly across all D columns."},{id:5,question:"Which scaling technique is preferred when features contain large outliers that would compress standard values into an extremely tight interval?",options:["Min-Max Normalization","Z-Score Standardization (or RobustScaler with median and IQR)","Multiplying all values by 100","Rounding all values to integers"],correctAnswer:1,explanation:"Min-Max scaling is highly sensitive to extreme outliers because X_min or X_max gets skewed. Z-Score standardization (or RobustScaler) is much more resilient because it standardizes around the central distribution."}],B=[{id:"part1",fileName:"01_min_max_scaling_manual_implementation.py",title:"1. Min-Max Scaling Implementation",badge:"Min-Max [0, 1]",code:ge,summary:"Manually implements (X - X_min) / (X_max - X_min) with zero-span protection and custom target scaling ranges."},{id:"part2",fileName:"02_zscore_standardization_manual_implementation.py",title:"2. Z-Score Standardization (StandardScaler)",badge:"Z-Score (μ=0, σ=1)",code:be,summary:"Builds a production-grade ManualStandardScaler class with fit and transform methods to prevent ML data leakage."},{id:"part3",fileName:"03_l2_vector_unit_norm_scaling.py",title:"3. L2 Unit Vector Normalization",badge:"L2 Norm (||x||=1)",code:fe,summary:"Performs sample-wise Euclidean unit length normalization for text embeddings and calculates pairwise Cosine Similarities."}],E=[{name:"Debangshu",age:20,income:25e3,score:85},{name:"Susmita",age:22,income:48e3,score:92},{name:"Swadeep",age:19,income:15e3,score:65},{name:"Tuhina",age:24,income:6e4,score:88}],Ne=()=>{const[c,_]=h.useState("interactive_scaler"),[g,y]=h.useState("part1"),[t,N]=h.useState("zscore"),d=B.find(a=>a.id===g)||B[0],b=E.map(a=>a.age),m=E.map(a=>a.income),n=E.map(a=>a.score),l=a=>{const f=Math.min(...a),A=Math.max(...a),I=a.reduce((p,u)=>p+u,0)/a.length,r=Math.sqrt(a.reduce((p,u)=>p+Math.pow(u-I,2),0)/a.length);return{min:f,max:A,mean:I,std:r}},i=l(b),o=l(m),s=l(n),S=E.map(a=>{if(t==="raw")return{name:a.name,age:a.age,income:a.income,score:a.score};if(t==="minmax")return{name:a.name,age:parseFloat(((a.age-i.min)/(i.max-i.min)).toFixed(3)),income:parseFloat(((a.income-o.min)/(o.max-o.min)).toFixed(3)),score:parseFloat(((a.score-s.min)/(s.max-s.min)).toFixed(3))};if(t==="zscore")return{name:a.name,age:parseFloat(((a.age-i.mean)/i.std).toFixed(3)),income:parseFloat(((a.income-o.mean)/o.std).toFixed(3)),score:parseFloat(((a.score-s.mean)/s.std).toFixed(3))};if(t==="l2norm"){const f=Math.sqrt(a.age*a.age+a.income*a.income+a.score*a.score);return{name:a.name,age:parseFloat((a.age/f).toFixed(6)),income:parseFloat((a.income/f).toFixed(6)),score:parseFloat((a.score/f).toFixed(6))}}return a});return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-amber-900/60 via-slate-900 to-orange-900/60 border border-amber-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/40",children:"Topic 19 • Practical Case Study"}),e.jsx("span",{className:"px-3 py-1 bg-orange-500/20 text-orange-300 text-xs font-semibold rounded-full border border-orange-500/40",children:"Worked Example 3"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-amber-200 via-orange-100 to-yellow-300 bg-clip-text text-transparent",children:"Worked Example 3: Normalizing a Dataset Manually"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Construct manual data preprocessing pipelines from scratch: Min-Max feature rescaling to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"[0, 1]"}),", Z-Score standardization (",e.jsx("code",{className:"text-orange-300 font-mono",children:"μ=0, σ=1"}),"), sample L2 vector normalization, and leakage prevention."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"interactive_scaler",label:"Interactive Dataset Scaler",icon:"📐"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(a=>e.jsxs("button",{onClick:()=>_(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${c===a.id?"bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:a.icon}),a.label]},a.id))})]}),c==="interactive_scaler"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsx("h3",{className:"text-xs font-bold text-amber-300 uppercase tracking-wider mb-3",children:"Select Normalization / Scaling Algorithm:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[{id:"raw",title:"Raw Features",formula:"Unnormalized X",color:"slate"},{id:"minmax",title:"Min-Max Scaler",formula:"(X - X_min) / (X_max - X_min)",color:"amber"},{id:"zscore",title:"Z-Score (StandardScaler)",formula:"(X - μ) / σ",color:"orange"},{id:"l2norm",title:"L2 Unit Norm",formula:"X / ||X||_2",color:"yellow"}].map(a=>e.jsxs("button",{onClick:()=>N(a.id),className:`p-3.5 rounded-xl border text-left transition ${t===a.id?"bg-amber-500/20 border-amber-400 text-amber-200 shadow-md shadow-amber-500/10":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"font-bold text-xs text-slate-200",children:a.title}),e.jsx("div",{className:"text-[10px] text-slate-400 font-mono mt-1 truncate",children:a.formula})]},a.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h4",{className:"text-base font-bold text-slate-200",children:["Feature Matrix Output: ",e.jsx("span",{className:"text-amber-300 font-mono",children:t.toUpperCase()})]}),e.jsx("span",{className:"text-xs px-2.5 py-1 bg-slate-800 text-slate-400 font-mono rounded",children:"4 Samples × 3 Features"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"p-2 text-left",children:"Student"}),e.jsx("th",{className:"p-2 text-amber-400 font-bold",children:"Age (Years)"}),e.jsx("th",{className:"p-2 text-orange-400 font-bold",children:"Income (INR)"}),e.jsx("th",{className:"p-2 text-yellow-400 font-bold",children:"Score (Marks)"})]})}),e.jsx("tbody",{children:S.map((a,f)=>e.jsxs("tr",{className:"border-b border-slate-900",children:[e.jsx("td",{className:"p-2.5 text-slate-400 font-sans text-left text-xs font-semibold",children:a.name}),e.jsx("td",{className:"p-2.5 bg-slate-900/60 text-slate-200",children:a.age}),e.jsx("td",{className:"p-2.5 bg-slate-900/60 text-slate-200",children:a.income}),e.jsx("td",{className:"p-2.5 bg-slate-900/60 text-slate-200",children:a.score})]},f))})]})}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400",children:[e.jsx("span",{className:"text-amber-400 font-semibold font-mono",children:"🔍 Mathematical Note:"})," Raw Income (~45,000 INR) completely dominates Age (~20) by a factor of 2000x! Scaling eliminates gradient explosion and ensures fair feature weighting during ML model optimization."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-base font-bold text-amber-300 mb-4",children:"Feature Column Statistics (Training Set)"}),e.jsxs("div",{className:"space-y-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-amber-400 font-bold block mb-1",children:"Feature: Age"}),e.jsxs("div",{className:"grid grid-cols-2 gap-1 text-[11px] text-slate-400",children:[e.jsxs("span",{children:["Min: ",i.min]}),e.jsxs("span",{children:["Max: ",i.max]}),e.jsxs("span",{children:["Mean (μ): ",i.mean.toFixed(2)]}),e.jsxs("span",{children:["Std (σ): ",i.std.toFixed(2)]})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-orange-400 font-bold block mb-1",children:"Feature: Income"}),e.jsxs("div",{className:"grid grid-cols-2 gap-1 text-[11px] text-slate-400",children:[e.jsxs("span",{children:["Min: ",o.min]}),e.jsxs("span",{children:["Max: ",o.max]}),e.jsxs("span",{children:["Mean (μ): ",o.mean.toFixed(2)]}),e.jsxs("span",{children:["Std (σ): ",o.std.toFixed(2)]})]})]}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-yellow-400 font-bold block mb-1",children:"Feature: Score"}),e.jsxs("div",{className:"grid grid-cols-2 gap-1 text-[11px] text-slate-400",children:[e.jsxs("span",{children:["Min: ",s.min]}),e.jsxs("span",{children:["Max: ",s.max]}),e.jsxs("span",{children:["Mean (μ): ",s.mean.toFixed(2)]}),e.jsxs("span",{children:["Std (σ): ",s.std.toFixed(2)]})]})]})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-amber-950/30 border border-amber-900/60 rounded-xl text-[11px] text-amber-200",children:["⚠️ Store ",e.jsx("code",{className:"text-white font-mono",children:"scaler.mean_"})," and ",e.jsx("code",{className:"text-white font-mono",children:"scaler.std_"})," to normalize incoming inference test queries identically!"]})]})]})]}),c==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:B.map(a=>e.jsxs("button",{onClick:()=>y(a.id),className:`p-4 rounded-xl border text-left transition-all ${g===a.id?"bg-amber-950/40 border-amber-500 shadow-lg shadow-amber-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30",children:a.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:a.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:a.summary})]},a.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:d.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:d.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"Worked Example 3 Suite"})]}),e.jsx(T,{fileModule:d.code,title:d.fileName})]})]}),c==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(k,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"Features with radically different scales (like Income in thousands vs Age in tens) cause gradient descent to bounce erratically and stretch Euclidean distance metrics in KNN or K-Means. Building your own robust StandardScaler in pure NumPy gives you deep intuition for how Scikit-Learn transformers work under the hood."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(M,{content:_e})]})]}),c==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(C,{questions:ye})})]})},Me=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"}));export{je as T,Ae as a,Te as b,ke as c,Me as d};
