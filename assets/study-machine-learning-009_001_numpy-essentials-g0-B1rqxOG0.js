import{b as d,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as P}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as S,P as A,T as k}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const D=`# 01_speed_benchmark_python_vs_numpy.py\r
# NumPy Essentials — Topic 0: Introduction to NumPy (Part 1)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Compares the execution speed of pure Python lists vs vectorized NumPy ndarrays:\r
  - Multiplies 1,000,000 numbers by 2\r
  - Measures execution time in milliseconds using time.perf_counter()\r
  - Explains why NumPy is 50x-100x faster (contiguous C buffers & SIMD)\r
"""\r
\r
import numpy as np\r
import time\r
\r
print("=" * 68)\r
print("  PART 1: Python List vs NumPy Array Speed Benchmark")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
N = 1_000_000\r
\r
# 1. Pure Python List with List Comprehension\r
py_list = list(range(N))\r
start = time.perf_counter()\r
py_result = [x * 2 for x in py_list]\r
py_time = (time.perf_counter() - start) * 1000.0\r
\r
print(f"\\n[1] Python List Comprehension (N={N:,} elements):")\r
print(f"    Execution Time : {py_time:.2f} ms")\r
\r
# 2. Vectorized NumPy Array\r
np_array = np.arange(N)\r
start = time.perf_counter()\r
np_result = np_array * 2\r
np_time = (time.perf_counter() - start) * 1000.0\r
\r
print(f"\\n[2] Vectorized NumPy Array (N={N:,} elements):")\r
print(f"    Execution Time : {np_time:.2f} ms")\r
\r
speedup = py_time / np_time if np_time > 0 else 0\r
print(f"\\n[3] Result: NumPy is {speedup:.1f}x FASTER than Python list!")\r
print("    -> Reason: Contiguous C-array memory and compiled CPU SIMD instructions.")\r
`,z=`# 02_numpy_dtypes_and_memory.py\r
# NumPy Essentials — Topic 0: Introduction to NumPy (Part 2)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Explores NumPy data types (dtypes), bit precision, and memory efficiency:\r
  - Integer types (int8, int16, int32, int64)\r
  - Floating point types (float16, float32, float64)\r
  - Boolean and string types\r
  - Inspecting itemsize and memory byte allocations\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 2: NumPy Data Types (dtypes) & Memory Footprint")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
# Common ML data types\r
dtypes_catalog = [\r
    ("np.int8",    np.int8,    "8-bit signed int   (-128 to 127)"),\r
    ("np.int32",   np.int32,   "32-bit signed int  (-2.1B to +2.1B)"),\r
    ("np.int64",   np.int64,   "64-bit signed int  (Large counts/IDs)"),\r
    ("np.float32", np.float32, "32-bit float       (Deep learning standard)"),\r
    ("np.float64", np.float64, "64-bit float       (Scientific default)"),\r
    ("np.bool_",   np.bool_,   "Boolean            (True / False)"),\r
]\r
\r
print("\\n[1] Data Types Catalog & Byte Sizes:")\r
for name, dt, desc in dtypes_catalog:\r
    sample_arr = np.array([1, 2, 3], dtype=dt)\r
    print(f"    {name:<12} | itemsize: {sample_arr.itemsize} byte(s) | {desc}")\r
\r
# Memory comparison: float64 vs float32 for 1,000,000 floats\r
N = 1_000_000\r
arr_f64 = np.ones(N, dtype=np.float64)\r
arr_f32 = np.ones(N, dtype=np.float32)\r
\r
print(f"\\n[2] Memory comparison for {N:,} neural network weights:")\r
print(f"    float64 array size : {arr_f64.nbytes / (1024 * 1024):.2f} MB")\r
print(f"    float32 array size : {arr_f32.nbytes / (1024 * 1024):.2f} MB (50% RAM savings!)")\r
`,B=`# 03_numpy_in_ml_pipeline.py\r
# NumPy Essentials — Topic 0: Introduction to NumPy (Part 3)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Demonstrates an end-to-end Machine Learning preprocessing pipeline using NumPy:\r
  1. Converting raw student scores into a NumPy array\r
  2. Performing Min-Max feature scaling: (X - min) / (max - min)\r
  3. Generating binary pass/fail target labels\r
  4. Formatting 2D feature matrix X and 1D label vector y for Scikit-learn\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 3: NumPy in the Machine Learning Pipeline")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
# 1. Raw student test scores in Barrackpore\r
marks_list = [72, 85, 61, 90, 45, 78, 66, 95, 53, 88]\r
print(f"\\n[1] Raw Marks List: {marks_list}")\r
\r
# Step 1: Convert to NumPy array\r
marks_arr = np.array(marks_list, dtype=np.float32)\r
print(f"    NumPy Array dtype : {marks_arr.dtype}")\r
print(f"    Array Shape       : {marks_arr.shape}")\r
\r
# Step 2: Min-Max Feature Scaling [0.0, 1.0]\r
min_val = marks_arr.min()\r
max_val = marks_arr.max()\r
normalized_features = (marks_arr - min_val) / (max_val - min_val)\r
print(f"\\n[2] Min-Max Scaled Features [0, 1]:\\n    {np.round(normalized_features, 3)}")\r
\r
# Step 3: Create binary classification target labels (Pass = 1 if score >= 60)\r
labels = (marks_arr >= 60).astype(np.int32)\r
print(f"\\n[3] Target Labels (1=Pass, 0=Fail):\\n    {labels}")\r
\r
# Step 4: Reshape into 2D Feature Matrix X (n_samples, n_features) and 1D target y\r
X = normalized_features.reshape(-1, 1) # Shape (10, 1)\r
y = labels                             # Shape (10,)\r
\r
print(f"\\n[4] Scikit-Learn Model Ready Inputs:")\r
print(f"    Feature Matrix X shape : {X.shape} (2D Matrix)")\r
print(f"    Target Vector y shape  : {y.shape} (1D Vector)")\r
`,R=`========================================================\r
NUMPY ESSENTIALS — TOPIC 0: INTRODUCTION TO NUMPY\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9\r
========================================================\r
\r
WHAT IS NUMPY?\r
--------------\r
NumPy (Numerical Python) is the foundational scientific computing\r
library for Python. It was created by Travis Oliphant in 2005 and\r
is the backbone of almost every data science and ML library today,\r
including Pandas, Scikit-learn, TensorFlow, and SciPy.\r
\r
NumPy provides:\r
  - A powerful N-dimensional array object (ndarray)\r
  - Mathematical functions that operate on entire arrays\r
  - Broadcasting for operations on differently-shaped arrays\r
  - Linear algebra, Fourier transforms, and random number tools\r
  - A C-language backend for near-hardware speed\r
\r
WHY DO WE NEED NUMPY?\r
---------------------\r
Python lists are flexible but SLOW for numerical computation:\r
  - Python list: stores objects, has overhead per element\r
  - NumPy ndarray: stores typed data in contiguous C memory\r
  - Speedup: NumPy is typically 10x to 100x faster than Python loops\r
\r
Example of speed difference:\r
  Pure Python: for i in range(1_000_000): x[i] * 2   → ~200ms\r
  NumPy:       arr * 2                                 → ~2ms\r
\r
WHERE IS NUMPY USED IN ML?\r
--------------------------\r
1. Feature matrices (X) are NumPy arrays\r
2. Target vectors (y) are NumPy arrays\r
3. Model weights and gradients are stored as NumPy arrays\r
4. All Scikit-learn models accept NumPy arrays as input\r
5. Pandas DataFrames are built on NumPy arrays internally\r
\r
NUMPY IN THE ML PIPELINE:\r
  Raw Data → Pandas DataFrame → .values → NumPy ndarray → Model\r
\r
CORE NUMPY MODULES:\r
  numpy           → main namespace (np.array, np.zeros, etc.)\r
  numpy.linalg    → linear algebra (matrix operations)\r
  numpy.random    → random number generation\r
  numpy.fft       → Fast Fourier Transform\r
  numpy.ma        → masked arrays for missing data\r
\r
REAL-WORLD APPLICATIONS:\r
  - Image data: a 28×28 grayscale image is a (28,28) NumPy array\r
  - Audio data: sound samples stored as 1D NumPy arrays\r
  - Sensor data: temperature readings as time-series NumPy arrays\r
  - NLP: word embeddings stored as (vocab_size, embedding_dim) arrays\r
  - Finance: stock price history as 1D or 2D NumPy arrays\r
\r
HISTORICAL NOTE:\r
  - 1995: Numeric (predecessor) created by Jim Hugunin\r
  - 2001: SciPy built on Numeric\r
  - 2005: NumPy created as unified successor by Travis Oliphant\r
  - 2006: NumPy 1.0 released\r
  - Today: NumPy is used by NASA, CERN, Google, and academic labs\r
\r
KEY VOCABULARY:\r
  ndarray   → N-dimensional array (the core object)\r
  axis      → a dimension of the array\r
  shape     → tuple describing the size of each axis\r
  dtype     → data type of elements (int32, float64, etc.)\r
  vectorize → performing operations on entire arrays at once\r
\r
TEACHER'S NOTE (Sukanta Hui, Barrackpore):\r
  "Think of NumPy as the language that computers speak when doing\r
   mathematics. Python gives us the convenience; NumPy gives us the\r
   speed. You cannot build serious ML models without understanding\r
   how NumPy arrays work."\r
\r
QUICK REVISION POINTS:\r
  □ NumPy = Numerical Python, created 2005\r
  □ Core object: ndarray (N-dimensional array)\r
  □ 10–100× faster than Python lists for math\r
  □ Backbone of Pandas, Scikit-learn, TensorFlow\r
  □ ML features (X) and targets (y) are NumPy arrays\r
  □ import numpy as np  (standard alias)\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,L=[{question:"What does NumPy stand for?",shortAnswer:"Numerical Python.",explanation:"NumPy stands for Numerical Python. It is an open-source library that provides support for large multi-dimensional arrays and matrices, along with a large collection of high-level mathematical functions to operate on them.",hint:"Think of the 'Num' as short for Numerical.",level:"basic",codeExample:"import numpy as np   # standard import alias"},{question:"Who created NumPy and in what year?",shortAnswer:"Travis Oliphant, in 2005.",explanation:"NumPy was created by Travis Oliphant in 2005 by combining the older Numeric and Numarray libraries into a single unified package. NumPy 1.0 was released in 2006.",hint:"It unified two earlier numerical libraries.",level:"basic",codeExample:"np.__version__   # check installed version"},{question:"What is the core object provided by NumPy?",shortAnswer:"The ndarray (N-dimensional array).",explanation:"The ndarray is NumPy's central data structure. It stores elements of the same data type in a contiguous block of C-level memory, enabling vectorized operations and near-hardware performance.",hint:"'nd' stands for N-dimensional.",level:"basic",codeExample:"arr = np.array([1, 2, 3])   # creates a 1-D ndarray"},{question:"What is the standard alias used when importing NumPy?",shortAnswer:"np",explanation:"By convention the entire Python data science community imports NumPy as 'np'. This saves typing and is expected by tutorials, documentation, and other libraries.",hint:"It is a two-letter abbreviation.",level:"basic",codeExample:"import numpy as np"},{question:"Why is a NumPy array faster than a Python list for numerical operations?",shortAnswer:"NumPy stores typed elements in contiguous C memory, avoiding Python object overhead.",explanation:"A Python list stores pointers to Python objects (each with type info, reference count, etc.). A NumPy ndarray stores raw numeric values in a contiguous C memory block, so the CPU can process them with SIMD instructions without Python interpreter overhead. This gives 10x–100x speedups.",hint:"Think about memory layout and the absence of Python object overhead.",level:"basic",codeExample:`np_arr = np.arange(1_000_000)
result = np_arr * 2   # vectorized, no Python loop`},{question:"What does 'dtype' mean in NumPy?",shortAnswer:"The data type of all elements in the array (e.g., float64, int32).",explanation:"Every NumPy array has a single dtype that describes the type and size of each element. Common dtypes include np.int32, np.int64, np.float32, np.float64, and np.bool_. Choosing the right dtype saves memory.",hint:"All elements in an ndarray share the same dtype.",level:"basic",codeExample:`arr = np.array([1.0, 2.5, 3.7])
print(arr.dtype)   # float64`},{question:"Name four major ML/data science libraries that depend on NumPy internally.",shortAnswer:"Pandas, Scikit-learn, TensorFlow, SciPy.",explanation:"NumPy is the foundational layer of the Python ML ecosystem. Pandas DataFrames are backed by NumPy arrays (.values). Scikit-learn requires NumPy arrays as input/output. TensorFlow/PyTorch tensors can be converted to/from NumPy arrays. SciPy is built entirely on top of NumPy.",hint:"Think of the libraries used throughout this course.",level:"basic",codeExample:`import pandas as pd
df = pd.DataFrame({'a': [1,2,3]})
print(type(df.values))   # <class 'numpy.ndarray'>`},{question:"What is vectorization in the context of NumPy?",shortAnswer:"Performing a mathematical operation on an entire array at once, without a Python for-loop.",explanation:"Vectorization means expressing operations as array-level expressions rather than element-by-element loops. NumPy translates these into optimized C/Fortran code, enabling massive performance gains.",hint:"Instead of looping, you write arr * 2.",level:"basic",codeExample:`# Vectorized — no loop needed
arr = np.array([10, 20, 30, 40])
result = arr * 2
print(result)   # [20 40 60 80]`},{question:"What is the difference between np.float32 and np.float64?",shortAnswer:"float32 uses 4 bytes (7 decimal digits of precision); float64 uses 8 bytes (15 decimal digits).",explanation:"np.float64 is the default floating-point dtype and provides double precision. np.float32 uses half the memory and is often used in deep learning to fit larger models on GPU. Using float32 introduces small rounding errors but is acceptable for most ML tasks.",hint:"The number in the dtype name is the number of bits.",level:"intermediate",codeExample:`a = np.array([1.1], dtype=np.float32)
b = np.array([1.1], dtype=np.float64)
print(a[0] - 1.1)   # small rounding error
print(b[0] - 1.1)   # effectively zero`},{question:"What is the shape of a feature matrix X for a dataset with 150 samples and 4 features?",shortAnswer:"(150, 4)",explanation:"In ML, the feature matrix X is always shaped (n_samples, n_features). For the Iris dataset, 150 samples each with 4 measurements (sepal length, sepal width, petal length, petal width) gives shape (150, 4). The target vector y has shape (150,).",hint:"Rows = samples, columns = features.",level:"intermediate",codeExample:`X = np.zeros((150, 4))   # 150 rows, 4 columns
y = np.zeros(150)        # 150 target values
print(X.shape)           # (150, 4)
print(y.shape)           # (150,)`},{question:"What sub-module of NumPy handles linear algebra operations like matrix inversion?",shortAnswer:"numpy.linalg",explanation:"numpy.linalg provides functions for linear algebra: np.linalg.inv() for matrix inversion, np.linalg.det() for determinant, np.linalg.eig() for eigenvalues, np.linalg.svd() for singular value decomposition, and np.dot() / @ for matrix multiplication.",hint:"linalg is short for linear algebra.",level:"intermediate",codeExample:`A = np.array([[2, 1], [5, 3]])
A_inv = np.linalg.inv(A)
print(A @ A_inv)   # identity matrix`},{question:"How do you convert a Python list to a NumPy array?",shortAnswer:"Use np.array(list).",explanation:"np.array() accepts any Python sequence (list, tuple, nested list) and converts it to an ndarray. The dtype is inferred automatically unless specified. For 2D arrays, pass a list of lists.",hint:"np.array() is the constructor.",level:"intermediate",codeExample:`py_list = [10, 20, 30, 40]
arr = np.array(py_list)
print(type(arr))   # <class 'numpy.ndarray'>
print(arr.dtype)   # int64`},{question:"What does np.issubdtype() do?",shortAnswer:"Checks whether a dtype belongs to a given abstract dtype category.",explanation:"np.issubdtype(dtype, np.integer) returns True if the dtype is any integer type. Similarly np.issubdtype(dtype, np.floating) checks for float types. This is useful when writing code that behaves differently for int vs float arrays.",hint:"It tests dtype membership in a category.",level:"intermediate",codeExample:`print(np.issubdtype(np.int32, np.integer))   # True
print(np.issubdtype(np.float64, np.floating)) # True
print(np.issubdtype(np.int32, np.floating))   # False`},{question:"What is SIMD and why does it matter for NumPy?",shortAnswer:"Single Instruction Multiple Data — CPU operations that process many numbers simultaneously, which NumPy exploits.",explanation:"Modern CPUs have SIMD units (SSE, AVX) that can apply the same instruction to multiple data elements in one clock cycle. Because NumPy stores data in contiguous memory with a fixed dtype, the CPU can use SIMD to multiply or add many elements at once — a major source of NumPy's speed advantage.",hint:"Think of it as parallel lanes on a highway for data.",level:"intermediate",codeExample:`# NumPy leverages CPU SIMD automatically
arr = np.ones(1_000_000, dtype=np.float32)
result = arr * 3.14   # SIMD processes 8 floats per cycle on AVX`},{question:"What is contiguous memory layout and why does NumPy use it?",shortAnswer:"Elements stored sequentially in RAM (no gaps), allowing cache-efficient access and SIMD vectorization.",explanation:"NumPy ndarrays store elements in contiguous blocks of RAM (either C-order row-major or Fortran-order column-major). Contiguous storage means the CPU cache prefetcher can load entire rows ahead of time, and SIMD instructions can operate on a burst of elements. Fragmented Python list memory prevents these optimizations.",hint:"Cache lines are 64 bytes — contiguous arrays fill them perfectly.",level:"advanced",codeExample:`arr = np.array([[1,2,3],[4,5,6]])
print(arr.flags['C_CONTIGUOUS'])   # True (row-major)
print(arr.strides)                 # (24, 8) → 8 bytes per int64`},{question:"What is the relationship between a Pandas DataFrame and NumPy?",shortAnswer:"A DataFrame is a labeled 2D table backed by NumPy arrays for each column.",explanation:"Internally, Pandas stores each column as a NumPy array (or a Pandas extension array). The .values property returns the underlying NumPy ndarray. This means you can always pass df.values or df['col'].values directly to NumPy or Scikit-learn functions.",hint:"df.values returns a NumPy array.",level:"advanced",codeExample:`import pandas as pd
df = pd.DataFrame({'marks': [72, 85, 61], 'age': [20, 21, 19]})
X = df.values          # NumPy ndarray shape (3, 2)
print(type(X))         # <class 'numpy.ndarray'>`},{question:"Why should you specify dtype explicitly when creating large NumPy arrays for ML?",shortAnswer:"To control memory usage and ensure numerical precision matches the algorithm's requirements.",explanation:"By default np.array() infers dtype (usually float64 or int64). For deep learning on GPUs, float32 halves memory usage and speeds up computation. For large label arrays, int8 or bool saves significant RAM. Explicit dtype prevents silent precision loss and out-of-memory errors.",hint:"float64 uses 8 bytes; float32 uses 4 bytes per element.",level:"advanced",codeExample:`# 1 million float64 values = 8 MB
# 1 million float32 values = 4 MB
large_f64 = np.ones(1_000_000, dtype=np.float64)
large_f32 = np.ones(1_000_000, dtype=np.float32)
print(large_f64.nbytes)   # 8000000
print(large_f32.nbytes)   # 4000000`},{question:"What is the difference between np.iinfo() and np.finfo()?",shortAnswer:"np.iinfo() gives integer type bounds; np.finfo() gives floating-point precision limits.",explanation:"np.iinfo(np.int8) returns the minimum (-128) and maximum (127) values for 8-bit integers. np.finfo(np.float32) returns the machine epsilon, precision, and range for 32-bit floats. These are essential when you need to know overflow limits or detect numerical instability.",hint:"i = integer info, f = float info.",level:"advanced",codeExample:`print(np.iinfo(np.int8).min, np.iinfo(np.int8).max)     # -128, 127
print(np.finfo(np.float32).eps)                             # ~1.19e-07`},{question:"How does NumPy's memory model enable zero-copy slicing (views)?",shortAnswer:"Slices point to the same memory block with adjusted offset and strides — no data is copied.",explanation:"When you slice a NumPy array (e.g., arr[2:5]), NumPy returns a view: a new ndarray object with the same data buffer but different offset and strides. Modifying the view modifies the original array. This is critical for performance in ML pipelines that work with sub-matrices of large datasets.",hint:"Use arr.base is not None to check if an array is a view.",level:"advanced",codeExample:`arr = np.arange(10)
view = arr[2:5]         # no copy
view[0] = 999
print(arr)              # [0 1 999 3 4 5 6 7 8 9]
print(view.base is arr) # True — same memory`},{question:"What is NumPy's role in the TensorFlow / PyTorch ecosystem?",shortAnswer:"TensorFlow tensors and PyTorch tensors can be converted to/from NumPy arrays via .numpy() and np.array().",explanation:"TensorFlow EagerTensors and PyTorch tensors can be converted to NumPy with .numpy(). Conversely, np.array(tensor) converts back. For CPU tensors, this is often a zero-copy operation via shared memory. This interoperability lets you mix NumPy preprocessing with deep learning frameworks.",hint:"tf.Tensor.numpy() and torch.Tensor.numpy().",level:"advanced",codeExample:`# TensorFlow example
import tensorflow as tf
t = tf.constant([1.0, 2.0, 3.0])
np_arr = t.numpy()         # zero-copy view on CPU
print(type(np_arr))        # <class 'numpy.ndarray'>`},{question:"What was the difference between Numeric and NumArray, and how did NumPy resolve them?",shortAnswer:"Numeric was fast but had poor large-array support; NumArray supported large arrays but was slow for small ones. NumPy unified both.",explanation:"Before NumPy, Python had two competing numerical array libraries: Numeric (fast, small arrays) and NumArray (better large-array handling, slower small arrays). Travis Oliphant created NumPy in 2005 to merge both, incorporating Numeric's speed with NumArray's flexible large-array support and adding many new features.",hint:"NumPy was a merger to end a fragmentation problem.",level:"advanced",codeExample:`# Historical note: both Numeric and NumArray are now obsolete.
# NumPy replaced them both.
import numpy as np
print('NumPy version:', np.__version__)`},{question:"Why is it important that all elements of a NumPy array share the same dtype?",shortAnswer:"Homogeneous dtype enables contiguous memory storage and vectorized operations; mixed types require Python object arrays which are slow.",explanation:"If all elements have the same dtype, the stride between elements is fixed and known at compile time, enabling SIMD operations. If you create a NumPy array with mixed types (e.g., int and string), NumPy falls back to dtype=object, storing Python object pointers — losing all performance benefits. Always ensure your feature arrays are numeric.",hint:"dtype=object arrays are basically Python lists with extra steps.",level:"advanced",codeExample:`# Mixed types → object array (slow!)
bad = np.array([1, 'two', 3.0])
print(bad.dtype)      # object

# Homogeneous float array (fast!)
good = np.array([1.0, 2.0, 3.0])
print(good.dtype)     # float64`},{question:"How does NumPy's nbytes attribute help in ML model optimization?",shortAnswer:"It reports the total bytes consumed by the array, helping you estimate GPU/RAM memory requirements.",explanation:"arr.nbytes = arr.itemsize × arr.size. Knowing the memory footprint is essential for: fitting datasets into GPU VRAM, batching data in training loops, choosing float32 vs float64, and profiling memory bottlenecks in production ML pipelines.",hint:"nbytes = itemsize × total number of elements.",level:"advanced",codeExample:`X = np.zeros((50000, 3072), dtype=np.float32)  # CIFAR-10 style
print(f'Dataset size: {X.nbytes / 1e6:.1f} MB')   # 614.4 MB`}],T=[{id:"part1",fileName:"01_speed_benchmark_python_vs_numpy.py",title:"1. Speed Benchmark: Python vs NumPy",badge:"50x-100x Speedup",code:D,summary:"Benchmarks 1,000,000 element multiplication to demonstrate C-speed and CPU SIMD acceleration over pure Python list comprehensions."},{id:"part2",fileName:"02_numpy_dtypes_and_memory.py",title:"2. Data Types & Memory Footprint",badge:"Memory & dtypes",code:z,summary:"Explores int8/32/64 and float32/64 precision, byte sizes, and shows how float32 saves 50% RAM in deep learning models."},{id:"part3",fileName:"03_numpy_in_ml_pipeline.py",title:"3. NumPy in the Machine Learning Pipeline",badge:"ML Data Prep",code:B,summary:"End-to-end ML data preparation: converting raw marks, Min-Max feature normalization, and formatting 2D matrix X and 1D label vector y."}],O=[{label:"Python list (1M elements)",time:"~195 ms",bar:100,color:"bg-rose-500"},{label:"NumPy array (1M elements)",time:"~2 ms",bar:1,color:"bg-emerald-500"}],W=[{name:"Pandas",color:"border-amber-500/60  text-amber-300",bg:"bg-amber-500/10"},{name:"Scikit-learn",color:"border-orange-500/60 text-orange-300",bg:"bg-orange-500/10"},{name:"TensorFlow",color:"border-cyan-500/60   text-cyan-300",bg:"bg-cyan-500/10"},{name:"SciPy",color:"border-purple-500/60 text-purple-300",bg:"bg-purple-500/10"},{name:"Matplotlib",color:"border-pink-500/60   text-pink-300",bg:"bg-pink-500/10"},{name:"PyTorch",color:"border-rose-500/60   text-rose-300",bg:"bg-rose-500/10"}],U=[{name:"np.int8",bytes:1,range:"−128 to 127",use:"Tiny integer labels"},{name:"np.int32",bytes:4,range:"−2.1B to 2.1B",use:"Index arrays"},{name:"np.int64",bytes:8,range:"Very large integer",use:"Default integers"},{name:"np.float32",bytes:4,range:"7 decimal digits",use:"Deep learning (GPU)"},{name:"np.float64",bytes:8,range:"15 decimal digits",use:"Default floats (ML)"},{name:"np.bool_",bytes:1,range:"True / False",use:"Boolean masks"}],E=[{step:"1",label:"Raw Data",detail:"CSV, database, sensors",color:"bg-slate-700"},{step:"2",label:"Pandas DataFrame",detail:"Labeled rows and columns",color:"bg-amber-600"},{step:"3",label:".values / np.array()",detail:"Convert to NumPy ndarray",color:"bg-blue-600"},{step:"4",label:"NumPy ndarray",detail:"Feature matrix X, target y",color:"bg-indigo-600"},{step:"5",label:"ML Model",detail:"Scikit-learn / TensorFlow input",color:"bg-emerald-600"}],q=()=>{const[r,g]=d.useState("why"),[x,N]=d.useState("part1"),m=T.find(t=>t.id===x)||T[0],v=[{id:"why",label:"Why NumPy?"},{id:"what",label:"What is ndarray?"},{id:"where",label:"Where is it used?"},{id:"dtypes",label:"Data Types"},{id:"pipeline",label:"ML Pipeline"}];return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-8 rounded-2xl border border-blue-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 0"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"Foundational"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Easy"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:"Introduction to NumPy"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"NumPy (Numerical Python) is the backbone of data science and machine learning in Python. Understand why it exists, what makes it dramatically faster than Python lists, and how it sits at the core of every ML pipeline you will ever build."}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:v.map(t=>e.jsx("button",{onClick:()=>g(t.id),className:`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${r===t.id?"bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"}`,children:t.label},t.id))})]})]}),r==="why"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Why Does NumPy Exist?"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"The problem with Python lists for numerical computing"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-3 hover:border-rose-500/50 transition-all duration-300",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase tracking-wider",children:"Python List — The Problem"}),e.jsxs("ul",{className:"space-y-2 text-sm text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Stores ",e.jsx("strong",{className:"text-white",children:"pointers to Python objects"}),", not raw numbers"]}),e.jsx("li",{children:"Each element has type info, reference count overhead"}),e.jsxs("li",{children:["Memory is ",e.jsx("strong",{className:"text-white",children:"fragmented"})," — elements scattered in RAM"]}),e.jsx("li",{children:"Cannot use CPU SIMD (parallel math) instructions"}),e.jsx("li",{children:"Every loop iteration goes through the Python interpreter"})]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-rose-300",children:["# Slow: Python loop over 1 million elements",e.jsx("br",{}),"result = [x * 2 for x in py_list]  # ~195 ms"]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3 hover:border-emerald-500/50 transition-all duration-300",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider",children:"NumPy Array — The Solution"}),e.jsxs("ul",{className:"space-y-2 text-sm text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Stores raw numbers in ",e.jsx("strong",{className:"text-white",children:"contiguous C memory"})]}),e.jsxs("li",{children:["All elements share the ",e.jsx("strong",{className:"text-white",children:"same dtype"})," (e.g., float64)"]}),e.jsx("li",{children:"CPU cache prefetcher loads data ahead of time"}),e.jsx("li",{children:"SIMD instructions process multiple elements per clock cycle"}),e.jsx("li",{children:"No Python interpreter overhead for math operations"})]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-emerald-300",children:["# Fast: vectorized NumPy operation",e.jsx("br",{}),"result = np_array * 2  # ~2 ms (100× faster!)"]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:"Speed Benchmark: 1,000,000 Element Multiplication"}),e.jsx("div",{className:"space-y-3",children:O.map(t=>e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300",children:[e.jsx("span",{children:t.label}),e.jsx("span",{className:"font-mono font-bold text-white",children:t.time})]}),e.jsx("div",{className:"h-5 bg-slate-800 rounded-full overflow-hidden",children:e.jsx("div",{className:`h-full ${t.color} rounded-full transition-all duration-700`,style:{width:`${t.bar}%`}})})]},t.label))}),e.jsxs("p",{className:"text-xs text-slate-400 italic",children:["NumPy is typically ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"10× to 100×"})," faster than equivalent Python loops — essential for ML training on large datasets."]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-slate-950 to-indigo-950/40 p-5 rounded-xl border border-indigo-800/30 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-300",children:"Brief History"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs",children:[{year:"1995",event:"Numeric created by Jim Hugunin"},{year:"2001",event:"SciPy built on Numeric"},{year:"2005",event:"NumPy created by Travis Oliphant"},{year:"2006",event:"NumPy 1.0 officially released"}].map(t=>e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("div",{className:"text-indigo-400 font-bold font-mono",children:t.year}),e.jsx("div",{className:"text-slate-300",children:t.event})]},t.year))})]})]}),r==="what"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"What is the ndarray?"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"The N-dimensional array — NumPy's core object"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 overflow-x-auto",children:[e.jsx("h3",{className:"text-sm font-bold text-white mb-4",children:"ndarray Memory Layout (1D, 2D, 3D)"}),e.jsxs("svg",{viewBox:"0 0 700 200",className:"w-full max-w-2xl mx-auto","aria-label":"ndarray memory layout diagram",children:[e.jsx("text",{x:"10",y:"25",fill:"#94a3b8",fontSize:"11",fontFamily:"monospace",children:"1D  shape=(5,)"}),[10,70,130,190,250].map((t,i)=>e.jsxs("g",{children:[e.jsx("rect",{x:t,y:32,width:52,height:30,rx:"4",fill:"#1e3a5f",stroke:"#3b82f6",strokeWidth:"1.5"}),e.jsx("text",{x:t+26,y:52,textAnchor:"middle",fill:"#93c5fd",fontSize:"12",fontFamily:"monospace",children:(i+1)*10})]},i)),e.jsx("text",{x:"310",y:"52",fill:"#64748b",fontSize:"10",fontFamily:"monospace",children:"← stride: 8 bytes →"}),e.jsx("text",{x:"10",y:"100",fill:"#94a3b8",fontSize:"11",fontFamily:"monospace",children:"2D  shape=(2,3)"}),[[0,1,2],[3,4,5]].map((t,i)=>t.map((f,o)=>e.jsxs("g",{children:[e.jsx("rect",{x:10+o*62,y:107+i*35,width:55,height:28,rx:"4",fill:i===0?"#1e3a5f":"#14304d",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsxs("text",{x:37+o*62,y:126+i*35,textAnchor:"middle",fill:"#a5b4fc",fontSize:"11",fontFamily:"monospace",children:["[",i,",",o,"]"]})]},`${i}${o}`))),e.jsx("text",{x:"210",y:"130",fill:"#64748b",fontSize:"10",fontFamily:"monospace",children:"axis=0 ↓   axis=1 →"}),e.jsx("text",{x:"430",y:"25",fill:"#94a3b8",fontSize:"11",fontFamily:"monospace",children:"3D  shape=(2,3,4)"}),e.jsx("rect",{x:"430",y:"35",width:"100",height:"70",rx:"4",fill:"#1a2744",stroke:"#22d3ee",strokeWidth:"1.5"}),e.jsx("rect",{x:"450",y:"25",width:"100",height:"70",rx:"4",fill:"#162035",stroke:"#22d3ee",strokeWidth:"1"}),e.jsx("line",{x1:"430",y1:"35",x2:"450",y2:"25",stroke:"#22d3ee",strokeWidth:"1"}),e.jsx("line",{x1:"530",y1:"35",x2:"550",y2:"25",stroke:"#22d3ee",strokeWidth:"1"}),e.jsx("line",{x1:"430",y1:"105",x2:"450",y2:"95",stroke:"#22d3ee",strokeWidth:"1"}),e.jsx("line",{x1:"530",y1:"105",x2:"550",y2:"95",stroke:"#22d3ee",strokeWidth:"1"}),e.jsx("text",{x:"475",y:"75",textAnchor:"middle",fill:"#67e8f9",fontSize:"10",fontFamily:"monospace",children:"depth"}),e.jsx("text",{x:"475",y:"88",textAnchor:"middle",fill:"#67e8f9",fontSize:"10",fontFamily:"monospace",children:"axis=0"}),e.jsx("text",{x:"590",y:"130",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:"e.g., video"}),e.jsx("text",{x:"590",y:"143",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:"frames ×"}),e.jsx("text",{x:"590",y:"156",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:"H × W"}),e.jsx("text",{x:"10",y:"190",fill:"#475569",fontSize:"10",fontFamily:"monospace",children:"Each dimension = one axis. shape describes sizes along each axis."})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:[{attr:".shape",desc:"Tuple of dimension sizes",eg:"(150, 4)"},{attr:".dtype",desc:"Data type of all elements",eg:"float64"},{attr:".ndim",desc:"Number of dimensions (axes)",eg:"2"},{attr:".size",desc:"Total number of elements",eg:"600"},{attr:".itemsize",desc:"Bytes per element",eg:"8"},{attr:".nbytes",desc:"Total memory in bytes",eg:"4800"}].map(t=>e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-indigo-700/50 transition-all duration-300 space-y-1",children:[e.jsxs("div",{className:"font-mono text-indigo-400 font-bold text-sm",children:["arr",t.attr]}),e.jsx("div",{className:"text-xs text-slate-300",children:t.desc}),e.jsxs("div",{className:"font-mono text-xs text-emerald-400",children:["→ ",t.eg]})]},t.attr))}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"text-sm font-bold text-white mb-3",children:"Key Vocabulary"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",children:[["axis","A single dimension of the array"],["shape","A tuple like (rows, cols) describing array size"],["dtype","Data type shared by all elements (float64, etc.)"],["stride","Bytes to skip to move one step along an axis"],["view","A slice that shares the original memory (no copy)"],["vectorize","Apply an operation to every element without a loop"]].map(([t,i])=>e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"text-cyan-400 font-mono font-bold shrink-0",children:t}),e.jsx("span",{className:"text-slate-300",children:i})]},t))})]})]}),r==="where"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Where is NumPy Used?"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"NumPy powers the entire Python scientific computing ecosystem"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"inline-flex items-center px-6 py-3 bg-blue-600/20 border-2 border-blue-500 rounded-xl text-blue-300 font-bold text-base",children:"🔢 NumPy (ndarray)"}),e.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"The Foundation"})]}),e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("div",{className:"w-0.5 h-8 bg-slate-700"})}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:W.map(t=>e.jsx("div",{className:`p-3 rounded-xl border ${t.color} ${t.bg} text-center text-sm font-semibold transition-all duration-300 hover:scale-105`,children:t.name},t.name))})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs border-collapse border border-slate-800 bg-slate-950 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-300 border-b border-slate-800 font-mono text-[11px] uppercase",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Domain"}),e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Data"}),e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Array Shape"}),e.jsx("th",{className:"p-3 text-left",children:"dtype"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:[["Computer Vision","MNIST digit image","(28, 28)","float32"],["Computer Vision","MNIST full dataset","(60000, 28, 28)","float32"],["Tabular ML","Iris features (X)","(150, 4)","float64"],["NLP","Word embedding matrix","(50000, 300)","float32"],["Audio","1 second of audio","(44100,)","float32"],["Time Series","Stock price history","(252,)","float64"],["ML (Sachin, BCA)","Student marks dataset","(100, 5)","float64"]].map(([t,i,f,o])=>e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-semibold text-white border-r border-slate-800",children:t}),e.jsx("td",{className:"p-3 border-r border-slate-800",children:i}),e.jsx("td",{className:"p-3 font-mono text-cyan-300 border-r border-slate-800",children:f}),e.jsx("td",{className:"p-3 font-mono text-amber-300",children:o})]},i))})]})}),e.jsxs("div",{className:"bg-gradient-to-r from-slate-950 to-indigo-950/40 p-5 rounded-xl border border-indigo-800/30 space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-indigo-300 uppercase tracking-wider",children:"📖 Classroom Story — Barrackpore Lab"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Sukanta Hui told his students — Sachin, Mahima, Susmita, Abhronila, Debangshu, Swadeep, and Tuhina — to imagine a school register with rows for students and columns for marks. “That register is a 2D NumPy array. Shape ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(50, 5)"})," means 50 students, 5 subjects. Every single ML model you will train starts with a NumPy array like this.”"]})]})]}),r==="dtypes"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"NumPy Data Types (dtypes)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Choosing the right dtype saves memory and prevents errors"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs border-collapse border border-slate-800 bg-slate-950 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-300 border-b border-slate-800 font-mono text-[11px] uppercase",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"dtype"}),e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Bytes"}),e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Range / Precision"}),e.jsx("th",{className:"p-3 text-left",children:"Typical ML Use"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800 text-slate-300",children:U.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"p-3 font-mono text-cyan-300 font-bold border-r border-slate-800",children:t.name}),e.jsx("td",{className:"p-3 border-r border-slate-800 text-center font-mono text-amber-300",children:t.bytes}),e.jsx("td",{className:"p-3 border-r border-slate-800",children:t.range}),e.jsx("td",{className:"p-3 text-emerald-300",children:t.use})]},t.name))})]})}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:"Memory Cost: 1 Million Elements"}),e.jsx("div",{className:"space-y-3",children:[{label:"int8  (1 byte each)",mb:"1 MB",w:"12.5%"},{label:"int32 (4 bytes each)",mb:"4 MB",w:"50%"},{label:"float32 (4 bytes each)",mb:"4 MB",w:"50%"},{label:"float64 (8 bytes each)",mb:"8 MB",w:"100%"}].map(t=>e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-300",children:[e.jsx("span",{className:"font-mono",children:t.label}),e.jsx("span",{className:"font-bold text-amber-300",children:t.mb})]}),e.jsx("div",{className:"h-4 bg-slate-800 rounded-full overflow-hidden",children:e.jsx("div",{className:"h-full bg-blue-600 rounded-full",style:{width:t.w}})})]},t.label))}),e.jsxs("p",{className:"text-xs text-slate-400",children:["💡 Using ",e.jsx("code",{className:"text-cyan-300",children:"float32"})," instead of ",e.jsx("code",{className:"text-cyan-300",children:"float64"})," halves memory usage — critical for fitting large models on GPU VRAM."]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-xs space-y-2",children:[e.jsx("div",{className:"text-slate-400 text-[11px] uppercase font-semibold mb-3",children:"dtype in practice"}),e.jsx("div",{className:"text-emerald-400",children:"# Inferred dtype (float64 by default)"}),e.jsx("div",{className:"text-slate-200",children:"arr = np.array([1.0, 2.5, 3.7])"}),e.jsx("div",{className:"text-slate-400",children:"print(arr.dtype)  # float64"}),e.jsx("div",{className:"mt-3 text-emerald-400",children:"# Explicit dtype for deep learning"}),e.jsx("div",{className:"text-slate-200",children:"arr32 = np.array([1.0, 2.5, 3.7], dtype=np.float32)"}),e.jsx("div",{className:"text-slate-400",children:"print(arr32.nbytes)  # 12  (vs 24 for float64)"}),e.jsx("div",{className:"mt-3 text-emerald-400",children:"# Boolean labels"}),e.jsx("div",{className:"text-slate-200",children:"labels = np.array([True, False, True], dtype=np.bool_)"}),e.jsx("div",{className:"text-slate-400",children:"print(labels.itemsize)  # 1 byte per element"})]})]}),r==="pipeline"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"05"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"NumPy in the ML Pipeline"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"From raw data to model input — NumPy is always in the middle"})]})]}),e.jsx("div",{className:"space-y-3",children:E.map((t,i)=>e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:`shrink-0 w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`,children:t.step}),e.jsxs("div",{className:"flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-300",children:[e.jsx("div",{className:"font-mono text-sm text-white font-bold",children:t.label}),e.jsx("div",{className:"text-xs text-slate-400 mt-0.5",children:t.detail})]}),i<E.length-1&&e.jsx("div",{className:"absolute ml-4 mt-9"})]},t.step))}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-xs space-y-1",children:[e.jsx("div",{className:"text-slate-400 text-[11px] uppercase font-semibold mb-3",children:"Complete pipeline code snippet"}),e.jsx("div",{className:"text-slate-500",children:"# Step 1: Load raw data using Pandas"}),e.jsx("div",{className:"text-slate-200",children:"import pandas as pd"}),e.jsx("div",{className:"text-slate-200",children:'df = pd.read_csv("student_marks.csv")'}),e.jsx("div",{className:"mt-2 text-slate-500",children:"# Step 2: Select features and target"}),e.jsx("div",{className:"text-slate-200",children:'X_df = df[["study_hours", "attendance", "prev_marks"]]'}),e.jsx("div",{className:"text-slate-200",children:'y_df = df["result"]'}),e.jsx("div",{className:"mt-2 text-slate-500",children:"# Step 3: Convert to NumPy arrays"}),e.jsxs("div",{className:"text-slate-200",children:["X = X_df.values   ",e.jsx("span",{className:"text-slate-500",children:"# shape (n_students, 3)"})]}),e.jsxs("div",{className:"text-slate-200",children:["y = y_df.values   ",e.jsx("span",{className:"text-slate-500",children:"# shape (n_students,)"})]}),e.jsx("div",{className:"mt-2 text-slate-500",children:"# Step 4: Feed to Scikit-learn model"}),e.jsx("div",{className:"text-slate-200",children:"from sklearn.linear_model import LogisticRegression"}),e.jsx("div",{className:"text-slate-200",children:"model = LogisticRegression()"}),e.jsxs("div",{className:"text-slate-200",children:["model.fit(X, y)   ",e.jsx("span",{className:"text-slate-500",children:"# X and y are NumPy arrays!"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[{icon:"📐",title:"Feature Matrix X",desc:"Always shape (n_samples, n_features) — rows=samples, cols=features",color:"border-blue-800"},{icon:"🎯",title:"Target Vector y",desc:"Always shape (n_samples,) — one label per sample",color:"border-emerald-800"},{icon:"🔄",title:".values",desc:"Convert any Pandas DataFrame column to a NumPy ndarray instantly",color:"border-purple-800"}].map(t=>e.jsxs("div",{className:`bg-slate-950 p-4 rounded-xl border ${t.color} space-y-2`,children:[e.jsx("div",{className:"text-2xl",children:t.icon}),e.jsx("div",{className:"font-bold text-white text-sm",children:t.title}),e.jsx("div",{className:"text-xs text-slate-400",children:t.desc})]},t.title))})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"⚠"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Common Pitfalls & Best Practices"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Mistakes beginners make with NumPy"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-rose-400",children:"❌ Pitfalls"}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Using Python loops"})," instead of vectorized operations defeats the purpose of NumPy."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Mixed-type arrays"})," (int + string) cause dtype=object — no SIMD speedup."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Forgetting that slices are views"})," — modifying a slice modifies the original array."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Defaulting to float64"})," for large deep learning arrays wastes 2× GPU memory."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Confusing shape (5,) and shape (5,1)"})," — subtle bugs in matrix operations."]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400",children:"✔ Best Practices"}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Always specify dtype"})," explicitly when creating large arrays for ML."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Use arr.copy()"})," when you need an independent copy instead of a view."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Check .shape and .dtype"})," immediately after loading any dataset."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Use float32"})," for neural network weights to halve GPU memory usage."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Use np.issubdtype()"})," to write dtype-agnostic utility functions."]})]})]})]})]}),e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 to-indigo-950/40 p-6 rounded-2xl border border-indigo-800/30 space-y-3",children:[e.jsx("h2",{className:"text-lg font-bold text-indigo-300",children:"💡 Think About This…"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Mahima asked: ",e.jsx("em",{children:`"Why can't we just use Python lists for ML? They work perfectly fine."`})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Sukanta replied: ",e.jsx("em",{children:`"You can — for a dataset of 100 rows. But Tuhina's image recognition project will train on 60,000 images × 784 pixels = 47 million numbers. At 195ms per million elements with Python lists, that's over 9 seconds just for one multiplication step. NumPy does it in under 0.1 second. Training 100 epochs would take 15 minutes vs 10 seconds. NumPy isn't optional — it's mandatory."`})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (3 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect benchmarks, data type memory, or the ML pipeline"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:T.map(t=>e.jsxs("button",{onClick:()=>N(t.id),className:`p-3 rounded-xl border text-left transition-all ${x===t.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${x===t.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:t.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:t.title})]},t.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:m.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:m.summary})]})}),e.jsx(P,{fileModule:m.code,title:m.fileName})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(S,{title:"Introduction to NumPy — FAQs",questions:L})}),e.jsx("section",{className:"space-y-4",children:e.jsx(A,{content:R,title:"Introduction to NumPy — Quick Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 0 Study Note",downloadFileName:"numpy_intro_note.txt"})}),e.jsx("section",{children:e.jsx(k,{note:"NumPy is not just a library — it is the lingua franca of numerical computing in Python. Before you write a single line of machine learning code, make sure you are completely fluent in NumPy arrays: their shapes, dtypes, and vectorized operations. Every hour you spend mastering NumPy will save you ten hours of debugging in Scikit-learn and TensorFlow. — Sukanta Hui, Coder & AccoTax, Barrackpore"})})]})},Me=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),H=`"""\r
================================================================================\r
Topic 1 - Script 01: Verifying NumPy Installation and Hardware Acceleration\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Checking installed NumPy version (__version__)\r
- Inspecting installation path and file location\r
- Checking BLAS / LAPACK linear algebra acceleration backend (np.show_config())\r
================================================================================\r
"""\r
\r
import sys\r
\r
def verify_numpy():\r
    print("=" * 60)\r
    print("STEP 1: Importing NumPy and Inspecting Environment")\r
    print("=" * 60)\r
    \r
    try:\r
        import numpy as np\r
        print(f"[SUCCESS] NumPy imported successfully as 'np'!")\r
        print(f"NumPy Version      : {np.__version__}")\r
        print(f"Python Executable  : {sys.executable}")\r
        print(f"NumPy Module Path  : {np.__file__}")\r
    except ImportError as e:\r
        print(f"[ERROR] NumPy is not installed: {e}")\r
        print("Tip: Run 'pip install numpy' in your terminal.")\r
        return\r
\r
    print("\\n" + "=" * 60)\r
    print("STEP 2: Inspecting Linear Algebra Acceleration (BLAS / LAPACK)")\r
    print("=" * 60)\r
    print("NumPy links directly to optimized Fortran/C linear algebra libraries")\r
    print("such as OpenBLAS, MKL, or Apple Accelerate.")\r
    print("-" * 60)\r
    # np.show_config() prints the underlying acceleration libraries\r
    np.show_config()\r
\r
if __name__ == "__main__":\r
    verify_numpy()\r
`,V=`"""\r
================================================================================\r
Topic 1 - Script 02: Standard Import Conventions vs Namespace Pollution\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Standard convention: \`import numpy as np\`\r
- The dangers of \`from numpy import *\` (Namespace collision with built-in sum, min, max, all, any)\r
- Performance and readability implications in collaborative ML projects\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_import_best_practices():\r
    print("=" * 65)\r
    print("DEMO: The Universal Standard - 'import numpy as np'")\r
    print("=" * 65)\r
    \r
    # Standard usage\r
    arr = np.array([10, 20, 30, 40, 50])\r
    print("Array created with np.array():", arr)\r
    print("Calculated mean with np.mean():", np.mean(arr))\r
    \r
    print("\\n" + "=" * 65)\r
    print("WARNING: Why 'from numpy import *' Breaks Python Code")\r
    print("=" * 65)\r
    print("1. Python has built-in 'sum([1, 2, 3])'")\r
    print("2. NumPy has 'np.sum(arr)' which operates differently on ndarrays.")\r
    print("3. Wildcard import overrides Python's built-in sum(), min(), max(),")\r
    print("   leading to subtle type bugs when other developers read the code.")\r
    \r
    # Example comparison\r
    py_list = [1, 2, 3, 4]\r
    print("\\nBuilt-in sum(py_list):", sum(py_list), type(sum(py_list)))\r
    print("np.sum(arr):          ", np.sum(arr), type(np.sum(arr)))\r
    \r
    print("\\n[RULE OF THUMB IN BARRACKPORE LAB]:")\r
    print("Always use 'import numpy as np'. Never alias as 'num', 'np1', or use wildcard '*'.")\r
\r
if __name__ == "__main__":\r
    demonstrate_import_best_practices()\r
`,G=`"""\r
================================================================================\r
Topic 1 - Script 03: Machine Learning Stack Sanity & Compatibility Checker\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Checking seamless interoperability between NumPy and core ML stack (pandas, scipy, scikit-learn)\r
- Verifying memory buffer compatibility across libraries\r
- Running a rapid 1-second linear regression check using pure NumPy ndarrays\r
================================================================================\r
"""\r
\r
import sys\r
\r
def check_ml_stack():\r
    print("=" * 65)\r
    print("BARRACKPORE AI LAB: Full ML Stack Sanity Verification")\r
    print("=" * 65)\r
\r
    packages = ["numpy", "scipy", "pandas", "sklearn", "matplotlib"]\r
    \r
    for pkg in packages:\r
        try:\r
            mod = __import__(pkg)\r
            version = getattr(mod, "__version__", "installed")\r
            print(f"  [+] {pkg:<12} : {version}")\r
        except ImportError:\r
            print(f"  [-] {pkg:<12} : NOT INSTALLED")\r
\r
    print("\\n" + "=" * 65)\r
    print("RUNNING RAPID NUMPY ML SMOKE TEST:")\r
    print("=" * 65)\r
    \r
    import numpy as np\r
    \r
    # Generate synthetic training features X (5 students, 2 features: Study Hours, Attendance %)\r
    # and ground truth target y (Final Marks)\r
    np.random.seed(42)\r
    X = np.array([\r
        [2.5, 75.0],\r
        [4.0, 85.0],\r
        [6.5, 92.0],\r
        [1.5, 60.0],\r
        [8.0, 98.0]\r
    ])\r
    \r
    # Weights vector w (study_weight=5.0, attendance_weight=0.5)\r
    w = np.array([5.0, 0.5])\r
    bias = 20.0\r
    \r
    # Vectorized forward pass: y_pred = X @ w + b\r
    y_pred = np.dot(X, w) + bias\r
    \r
    print("Input Student Matrix X:\\n", X)\r
    print("\\nCalculated Predictions y_pred:\\n", y_pred)\r
    print("\\nSmoke test passed! NumPy linear algebra engine is fully operational.")\r
\r
if __name__ == "__main__":\r
    check_ml_stack()\r
`,X=`========================================================\r
NUMPY ESSENTIALS — TOPIC 1: INSTALLING AND IMPORTING NUMPY\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9\r
========================================================\r
\r
INSTALLATION\r
------------\r
NumPy is installed via pip (Python Package Installer) or conda.\r
\r
Using pip (recommended for most students):\r
  pip install numpy\r
\r
Using conda (Anaconda/Miniconda users):\r
  conda install numpy\r
\r
Verify installation:\r
  python -c "import numpy as np; print(np.__version__)"\r
\r
Common installation environments:\r
  - Local Python (pip install numpy)\r
  - Google Colab (pre-installed, just import)\r
  - Jupyter Notebook (pip install numpy from a cell: !pip install numpy)\r
  - Anaconda Navigator (comes pre-installed)\r
  - VS Code with Python extension\r
\r
STANDARD IMPORT\r
---------------\r
The universal convention for importing NumPy is:\r
\r
  import numpy as np\r
\r
Why "np"?\r
  - Used by every tutorial, textbook, and documentation worldwide\r
  - Saves typing (np.array vs numpy.array)\r
  - Expected by the Python data science community\r
  - Pandas, Scikit-learn, Matplotlib all use "np" in examples\r
\r
YOU SHOULD NEVER:\r
  import numpy            # too verbose\r
  from numpy import *     # pollutes namespace, causes conflicts\r
  import numpy as num     # non-standard, confuses readers\r
\r
VERIFYING YOUR INSTALLATION\r
----------------------------\r
After installing, always verify:\r
\r
  import numpy as np\r
  print(np.__version__)   # e.g., 1.26.4\r
  print(np.__file__)      # path to NumPy on your system\r
\r
CHECKING FOR GPU-OPTIMIZED NumPy\r
---------------------------------\r
Standard NumPy runs on CPU only. For GPU-accelerated computation:\r
  - CuPy: GPU NumPy replacement (requires NVIDIA GPU)\r
  - JAX: Google's accelerated NumPy\r
\r
For BCA studies, standard NumPy (CPU) is sufficient.\r
\r
NAMESPACE EXPLORATION\r
---------------------\r
After import, you can explore the NumPy namespace:\r
  dir(np)          → list all attributes and functions\r
  np.lookfor("sort") → search documentation for "sort"\r
  help(np.array)   → read full docstring\r
\r
COMMON IMPORT ERRORS\r
---------------------\r
Error: ModuleNotFoundError: No module named 'numpy'\r
Fix:   Run: pip install numpy\r
\r
Error: ImportError: numpy.core.multiarray failed to import\r
Fix:   Reinstall: pip install --upgrade numpy\r
\r
Error: AttributeError: module 'numpy' has no attribute 'bool'\r
Fix:   Use np.bool_ (underscore) — np.bool was removed in NumPy 1.24\r
\r
QUICK REVISION POINTS:\r
  □ pip install numpy  (one-time installation)\r
  □ import numpy as np  (every script, every time)\r
  □ np is the universal alias — never deviate\r
  □ Verify: print(np.__version__)\r
  □ Google Colab: NumPy is pre-installed\r
  □ Never use: from numpy import *\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,$=[{question:"What is the correct pip command to install NumPy?",shortAnswer:"pip install numpy",explanation:"The standard pip command installs NumPy from the Python Package Index (PyPI). For a specific version: pip install numpy==1.26.4. To upgrade: pip install --upgrade numpy.",hint:"pip is the Python package installer.",level:"basic",codeExample:`# Run in terminal (not in Python file):
# pip install numpy`},{question:"What is the standard alias used when importing NumPy?",shortAnswer:"np — as in: import numpy as np",explanation:"The alias 'np' is universally adopted across the entire Python data science community. Every tutorial, textbook, Scikit-learn documentation, and ML framework assumes you use 'np'. Using any other alias will confuse readers and collaborators.",hint:"Two letters. Used by everyone.",level:"basic",codeExample:`import numpy as np
arr = np.array([1, 2, 3])`},{question:"How do you verify that NumPy is installed correctly?",shortAnswer:"import numpy as np; print(np.__version__)",explanation:"After installation, import NumPy and print its __version__ attribute. If this runs without error and prints a version string (e.g., '1.26.4'), NumPy is correctly installed.",hint:"Use the dunder __version__ attribute.",level:"basic",codeExample:`import numpy as np
print(np.__version__)  # e.g., 1.26.4
print(np.__file__)     # installation path`},{question:"Why should you NEVER use 'from numpy import *'?",shortAnswer:"It imports hundreds of names into your namespace, causing conflicts and making code hard to read.",explanation:"NumPy has hundreds of public names (sum, max, min, etc.) that clash with Python builtins. Wildcard import pollutes the global namespace and makes it impossible to tell which 'sum' is being called — Python's or NumPy's. It also defeats IDE auto-complete.",hint:"Think about name clashes with Python's built-in sum(), max(), min().",level:"basic",codeExample:`# BAD — don't do this:
from numpy import *
result = sum([1, 2, 3])   # which sum? Python's or NumPy's?

# GOOD:
import numpy as np
result = np.sum([1, 2, 3])`},{question:"Is NumPy pre-installed in Google Colab?",shortAnswer:"Yes — Google Colab has NumPy pre-installed. Just use import numpy as np.",explanation:"Google Colab is a cloud Jupyter notebook environment with NumPy, Pandas, Matplotlib, Scikit-learn, and TensorFlow pre-installed. No pip install is needed. Simply import numpy as np to start using it.",hint:"Colab = cloud notebook with ML libraries pre-installed.",level:"basic",codeExample:`# In Google Colab — just run this, no installation needed:
import numpy as np
print(np.__version__)`},{question:"What error do you get if NumPy is not installed, and how do you fix it?",shortAnswer:"ModuleNotFoundError: No module named 'numpy'. Fix: run pip install numpy in the terminal.",explanation:"Python raises ModuleNotFoundError when the requested package is not installed in the active Python environment. Run 'pip install numpy' in the terminal (not inside a .py file). In Jupyter notebooks, use '!pip install numpy' with the ! prefix.",hint:"ModuleNotFoundError = package not installed.",level:"basic",codeExample:`# Fix in terminal:
# pip install numpy

# Fix in Jupyter/Colab cell:
# !pip install numpy`},{question:"What conda command installs NumPy in an Anaconda environment?",shortAnswer:"conda install numpy",explanation:"Conda is the package manager for Anaconda/Miniconda. It resolves dependencies differently from pip and is preferred in scientific computing environments. 'conda install numpy' installs the MKL-optimized version for faster linear algebra.",hint:"conda is the Anaconda package manager.",level:"basic",codeExample:`# In Anaconda Prompt or terminal:
# conda install numpy
# or for a specific version:
# conda install numpy=1.26.4`},{question:"What does np.__file__ tell you?",shortAnswer:"The filesystem path to the NumPy package installation directory.",explanation:"np.__file__ returns the absolute path to the NumPy package on your system (e.g., C:\\Python311\\Lib\\site-packages\\numpy\\__init__.py on Windows). This is useful for diagnosing environment issues when you have multiple Python installations.",hint:"__file__ is a standard Python module attribute showing the module's location.",level:"intermediate",codeExample:`import numpy as np
print(np.__file__)
# e.g., /usr/local/lib/python3.11/dist-packages/numpy/__init__.py`},{question:"What is the difference between pip and conda for installing NumPy?",shortAnswer:"pip installs from PyPI without dependency solving; conda installs from conda channels with full dependency resolution and MKL optimization.",explanation:"pip is Python's default package manager and installs from PyPI. conda is Anaconda's manager that handles non-Python dependencies (like C libraries) and can install MKL (Intel Math Kernel Library) optimized NumPy which is faster for linear algebra. In most ML environments, either works. Prefer conda if using Anaconda.",hint:"conda resolves non-Python binary dependencies; pip does not.",level:"intermediate",codeExample:`# pip: from PyPI
# pip install numpy

# conda: from conda-forge or defaults channel
# conda install -c conda-forge numpy`},{question:"How do you install NumPy inside a Jupyter Notebook cell?",shortAnswer:"Use !pip install numpy (with ! prefix to run a shell command).",explanation:"In Jupyter Notebook or JupyterLab, lines starting with ! are executed as shell commands. So !pip install numpy runs pip in the terminal from within the notebook. This is useful when you cannot access the terminal directly.",hint:"! prefix in Jupyter runs terminal (shell) commands.",level:"intermediate",codeExample:`# In a Jupyter Notebook cell:
!pip install numpy

# Then in the next cell:
import numpy as np
print(np.__version__)`},{question:"What attribute would you check to see how many public names NumPy exports?",shortAnswer:"len([a for a in dir(np) if not a.startswith('_')])",explanation:"dir(np) returns all attributes including private ones (starting with _). Filtering out names starting with _ gives the public API. NumPy exports several hundred public names including array creation, math, linalg, fft, random, and testing utilities.",hint:"dir() lists all attributes of any Python object.",level:"intermediate",codeExample:`import numpy as np
public_api = [a for a in dir(np) if not a.startswith('_')]
print(len(public_api))   # ~400+
print(public_api[:10])   # first 10 names`},{question:"What is the np.lookfor() function and when would you use it?",shortAnswer:"np.lookfor('keyword') searches NumPy's documentation for functions related to a keyword.",explanation:"np.lookfor() is a documentation search tool. For example, np.lookfor('sort') lists all NumPy functions related to sorting with brief descriptions. It is useful when you know what you want to do but don't know the exact function name.",hint:"Think of it as NumPy's built-in help search engine.",level:"intermediate",codeExample:`import numpy as np
np.lookfor('sort')     # finds np.sort, np.argsort, etc.
np.lookfor('random')   # finds all random-related functions`},{question:"What is ImportError: numpy.core.multiarray failed to import, and how do you fix it?",shortAnswer:"A corrupted or incompatible NumPy installation. Fix: pip install --upgrade numpy",explanation:"This error usually occurs when NumPy's C extension modules are missing or incompatible with the Python version. The fix is to reinstall: pip install --upgrade numpy, or in severe cases, uninstall and reinstall: pip uninstall numpy && pip install numpy.",hint:"multiarray is NumPy's core C extension — it must load successfully.",level:"advanced",codeExample:`# Fix steps:
# 1. pip install --upgrade numpy
# 2. If still fails:
#    pip uninstall numpy
#    pip install numpy`},{question:"Why was np.bool deprecated and removed in NumPy 1.24?",shortAnswer:"np.bool was an alias for Python's built-in bool, which was unnecessary and caused confusion. np.bool_ is the proper NumPy scalar type.",explanation:"In NumPy < 1.20, np.bool was allowed as an alias for Python's bool. This was deprecated in 1.20 and removed in 1.24 because it shadowed the built-in bool, creating confusion. The correct NumPy boolean type is np.bool_ (with underscore), which is a proper NumPy scalar dtype.",hint:"Use np.bool_ (with underscore) — the _ distinguishes it from Python's built-in bool.",level:"advanced",codeExample:`# Old (NumPy < 1.20) — now raises AttributeError:
# arr = np.array([True, False], dtype=np.bool)  # WRONG

# Correct:
arr = np.array([True, False], dtype=np.bool_)  # RIGHT
print(arr.dtype)   # bool`},{question:"What is MKL-optimized NumPy and how does it differ from standard NumPy?",shortAnswer:"MKL (Intel Math Kernel Library) optimized NumPy uses Intel's BLAS/LAPACK for 2x–5x faster linear algebra on Intel CPUs.",explanation:"Standard NumPy uses OpenBLAS for linear algebra. Anaconda ships with NumPy linked against Intel MKL, which is highly optimized for Intel CPUs and provides significant speedups for operations like matrix multiplication, SVD, and eigenvalue decomposition. Google Colab uses OpenBLAS. For ML training loops, the difference is usually minor.",hint:"MKL = Intel Math Kernel Library. Anaconda bundles it.",level:"advanced",codeExample:`# Check which BLAS NumPy is linked to:
import numpy as np
np.show_config()   # shows BLAS/LAPACK linkage details`}],C=[{id:"part1",fileName:"01_install_and_verification.py",title:"1. Install & BLAS Hardware Verification",badge:"Hardware & BLAS",code:H,summary:"Checks installed NumPy version, Python path, and prints underlying BLAS / LAPACK linear algebra acceleration configs."},{id:"part2",fileName:"02_import_conventions_and_namespaces.py",title:"2. Import Conventions vs Namespace Pollution",badge:"Namespaces",code:V,summary:"Demonstrates standard 'import numpy as np' and why 'from numpy import *' creates dangerous collisions with Python built-ins."},{id:"part3",fileName:"03_ml_environment_sanity_check.py",title:"3. ML Stack Sanity & Linear Model Test",badge:"ML Stack Test",code:G,summary:"Performs full environment verification across pandas/sklearn/scipy and runs an end-to-end vectorized matrix-dot product smoke test."}],K=[{env:"Local Python (pip)",cmd:"pip install numpy",note:"Standard installation"},{env:"Anaconda / Miniconda",cmd:"conda install numpy",note:"MKL-optimized version"},{env:"Google Colab",cmd:"Pre-installed",note:"Just import and use"},{env:"Jupyter Notebook",cmd:"!pip install numpy",note:"! prefix for shell"},{env:"VS Code + Python ext.",cmd:"pip install numpy",note:"Run in terminal"},{env:"Upgrade existing install",cmd:"pip install --upgrade numpy",note:"Get latest version"}],Y=[{error:"ModuleNotFoundError: No module named 'numpy'",cause:"NumPy not installed in current Python environment",fix:"pip install numpy",color:"border-rose-800"},{error:"numpy.core.multiarray failed to import",cause:"Corrupted or incompatible NumPy C extension",fix:"pip install --upgrade numpy",color:"border-amber-800"},{error:"AttributeError: module 'numpy' has no attribute 'bool'",cause:"np.bool was removed in NumPy 1.24",fix:"Use np.bool_ (with underscore)",color:"border-orange-800"}],Z=[{code:"import numpy as np",verdict:"✔ CORRECT",color:"text-emerald-400",bg:"bg-emerald-950/30 border-emerald-800"},{code:"import numpy",verdict:"✗ Verbose",color:"text-amber-400",bg:"bg-amber-950/30 border-amber-800"},{code:"from numpy import *",verdict:"✗ NEVER",color:"text-rose-400",bg:"bg-rose-950/30 border-rose-800"},{code:"import numpy as num",verdict:"✗ Non-standard",color:"text-rose-400",bg:"bg-rose-950/30 border-rose-800"}],Q=()=>{const[r,g]=d.useState("install"),[x,N]=d.useState("part1"),m=C.find(t=>t.id===x)||C[0],v=[{id:"install",label:"Installation"},{id:"import",label:"Import Convention"},{id:"verify",label:"Verification"},{id:"errors",label:"Common Errors"}];return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 1"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Easy"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Setup"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-bold text-white",children:"Installing and Importing NumPy"}),e.jsx("p",{className:"text-base text-slate-300 max-w-4xl",children:"Before writing a single line of ML code, you need NumPy installed and imported correctly. Learn the one-time installation, the universal import convention, how to verify your setup, and how to diagnose common installation errors."}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:v.map(t=>e.jsx("button",{onClick:()=>g(t.id),className:`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${r===t.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"}`,children:t.label},t.id))})]})]}),r==="install"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Installation by Environment"}),e.jsx("p",{className:"text-xs text-slate-400",children:"One-time setup — install NumPy before your first ML script"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs border-collapse border border-slate-800 bg-slate-950 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-300 border-b border-slate-800 font-mono text-[11px] uppercase",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Environment"}),e.jsx("th",{className:"p-3 border-r border-slate-800 text-left",children:"Command"}),e.jsx("th",{className:"p-3 text-left",children:"Note"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800",children:K.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsx("td",{className:"p-3 text-white font-semibold border-r border-slate-800",children:t.env}),e.jsx("td",{className:"p-3 font-mono text-cyan-300 border-r border-slate-800",children:t.cmd}),e.jsx("td",{className:"p-3 text-slate-400",children:t.note})]},t.env))})]})}),e.jsx("div",{className:"bg-slate-950 p-5 rounded-xl border border-indigo-800/30 space-y-3",children:e.jsxs("div",{className:"font-mono text-sm text-slate-300 space-y-1",children:[e.jsx("div",{className:"text-slate-500",children:"# Step 1: Open terminal / command prompt"}),e.jsx("div",{className:"text-emerald-400",children:"pip install numpy"}),e.jsx("div",{className:"mt-2 text-slate-500",children:"# Step 2: Verify installation"}),e.jsx("div",{className:"text-slate-200",children:'python -c "import numpy as np; print(np.__version__)"'}),e.jsx("div",{className:"mt-2 text-slate-500",children:"# Step 3: You are ready to code!"}),e.jsxs("div",{className:"text-slate-200",children:["import numpy as np  ",e.jsx("span",{className:"text-slate-500",children:"# always at top of your script"})]})]})})]}),r==="import"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"The Import Convention"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Why 'np' is sacred in the data science community"})]})]}),e.jsx("div",{className:"space-y-3",children:Z.map(t=>e.jsxs("div",{className:`p-4 rounded-xl border ${t.bg} flex items-center justify-between gap-4`,children:[e.jsx("code",{className:"font-mono text-sm text-white",children:t.code}),e.jsx("span",{className:`text-sm font-bold shrink-0 ${t.color}`,children:t.verdict})]},t.code))}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-white",children:'Why "np" is the only correct alias'}),e.jsxs("ul",{className:"space-y-2 text-sm text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Every NumPy tutorial, documentation page, and Stack Overflow answer uses ",e.jsx("code",{className:"text-cyan-300",children:"np"})]}),e.jsxs("li",{children:["Scikit-learn, Pandas, Matplotlib documentation all write ",e.jsx("code",{className:"text-cyan-300",children:"np.array()"})]}),e.jsxs("li",{children:["Saves typing — ",e.jsx("code",{className:"text-cyan-300",children:"np.zeros(5)"})," vs ",e.jsx("code",{className:"text-slate-500",children:"numpy.zeros(5)"})]}),e.jsxs("li",{children:["IDE auto-complete suggests ",e.jsx("code",{className:"text-cyan-300",children:"np."})," functions correctly"]}),e.jsxs("li",{children:["Code reviewers, professors, and colleagues expect ",e.jsx("code",{className:"text-cyan-300",children:"np"})]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-indigo-800/30 space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-3",children:"Standard ML Script Header (memorize this)"}),e.jsxs("div",{className:"font-mono text-xs space-y-1",children:[e.jsx("div",{className:"text-emerald-400",children:"import numpy as np"}),e.jsx("div",{className:"text-amber-400",children:"import pandas as pd"}),e.jsx("div",{className:"text-cyan-400",children:"import matplotlib.pyplot as plt"}),e.jsx("div",{className:"text-purple-400",children:"import seaborn as sns"}),e.jsx("div",{className:"text-blue-400",children:"from sklearn.model_selection import train_test_split"}),e.jsx("div",{className:"text-rose-400",children:"from sklearn.linear_model import LinearRegression"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-3",children:"All six libraries rely on NumPy arrays internally."})]})]}),r==="verify"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Verifying Your Installation"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Always verify before starting a new project"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[{check:"Version",code:"np.__version__",eg:"'1.26.4'",desc:"Current installed version"},{check:"File path",code:"np.__file__",eg:"'/usr/.../numpy/__init__.py'",desc:"Where NumPy is installed"},{check:"BLAS config",code:"np.show_config()",eg:"blas_opt...",desc:"Which BLAS is linked"},{check:"Namespace count",code:"len(dir(np))",eg:"~600+",desc:"Total attributes & functions"}].map(t=>e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-emerald-700/50 transition-all duration-300",children:[e.jsx("div",{className:"text-xs font-semibold text-emerald-400 uppercase",children:t.check}),e.jsx("div",{className:"font-mono text-sm text-white",children:t.code}),e.jsxs("div",{className:"font-mono text-xs text-slate-400",children:["→ ",t.eg]}),e.jsx("div",{className:"text-xs text-slate-400",children:t.desc})]},t.check))}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-xs space-y-1",children:[e.jsx("div",{className:"text-slate-400 text-[11px] uppercase font-semibold mb-2",children:"Complete verification script"}),e.jsx("div",{className:"text-slate-200",children:"import numpy as np"}),e.jsx("div",{className:"text-slate-200",children:'print("NumPy version  :", np.__version__)'}),e.jsx("div",{className:"text-slate-200",children:'print("Install path   :", np.__file__)'}),e.jsx("div",{className:"text-slate-200",children:"arr = np.array([1, 2, 3])"}),e.jsx("div",{className:"text-slate-200",children:'print("Test array     :", arr)'}),e.jsx("div",{className:"text-slate-200",children:'print("Test dtype     :", arr.dtype)'}),e.jsx("div",{className:"text-emerald-400",children:"# If no errors → NumPy is working correctly ✔"})]})]}),r==="errors"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Common Installation Errors"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Diagnose and fix the most frequent NumPy errors"})]})]}),e.jsx("div",{className:"space-y-4",children:Y.map(t=>e.jsxs("div",{className:`bg-slate-950 p-5 rounded-xl border ${t.color} space-y-3`,children:[e.jsx("div",{className:"font-mono text-sm text-rose-300 font-bold",children:t.error}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Cause: "}),e.jsx("span",{className:"text-slate-300",children:t.cause})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Fix: "}),e.jsx("code",{className:"text-emerald-400 font-mono",children:t.fix})]})]})]},t.error))})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:"⚠️ Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-rose-400",children:"❌ Common Mistakes"}),e.jsxs("ul",{className:"space-y-1.5 text-xs text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Using ",e.jsx("code",{className:"text-rose-300",children:"from numpy import *"})," — causes namespace pollution"]}),e.jsx("li",{children:"Forgetting to run pip in the right virtual environment"}),e.jsxs("li",{children:["Using ",e.jsx("code",{className:"text-rose-300",children:"np.bool"})," instead of ",e.jsx("code",{className:"text-emerald-300",children:"np.bool_"})," in NumPy ≥1.24"]}),e.jsx("li",{children:"Installing NumPy globally instead of in a virtual environment"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400",children:"✔ Best Practices"}),e.jsxs("ul",{className:"space-y-1.5 text-xs text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Always use ",e.jsx("code",{className:"text-emerald-300",children:"import numpy as np"})," — nothing else"]}),e.jsxs("li",{children:["Create a virtual environment per project: ",e.jsx("code",{className:"text-cyan-300",children:"python -m venv myenv"})]}),e.jsxs("li",{children:["Pin your version in requirements.txt: ",e.jsx("code",{className:"text-cyan-300",children:"numpy==1.26.4"})]}),e.jsxs("li",{children:["Verify with ",e.jsx("code",{className:"text-emerald-300",children:"print(np.__version__)"})," at the start of projects"]})]})]})]})]}),e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 to-indigo-950/40 p-6 rounded-2xl border border-indigo-800/30 space-y-3",children:[e.jsx("h2",{className:"text-lg font-bold text-indigo-300",children:"💡 Think About This…"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Swadeep asked: ",e.jsxs("em",{children:['"Why should I bother with ',e.jsx("code",{className:"text-cyan-300",children:"import numpy as np"}),"instead of just ",e.jsx("code",{className:"text-cyan-300",children:"import numpy"}),'?"']})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Sukanta replied: ",e.jsxs("em",{children:[`"You'll write `,e.jsx("code",{className:"text-cyan-300",children:"np.array()"}),",",e.jsx("code",{className:"text-cyan-300",children:"np.zeros()"}),", ",e.jsx("code",{className:"text-cyan-300",children:"np.mean()"}),`thousands of times in a single ML project. The alias saves you 4 characters every time. More importantly — every colleague, every textbook, every StackOverflow answer uses 'np'. Consistency is a professional standard, not just convenience."`]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (3 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect environment checks, import rules, or ML stack verification"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:C.map(t=>e.jsxs("button",{onClick:()=>N(t.id),className:`p-3 rounded-xl border text-left transition-all ${x===t.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${x===t.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:t.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:t.title})]},t.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:m.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:m.summary})]})}),e.jsx(P,{fileModule:m.code,title:m.fileName})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(S,{title:"Installing & Importing NumPy — FAQs",questions:$})}),e.jsx("section",{className:"space-y-4",children:e.jsx(A,{content:X,title:"Installing and Importing NumPy — Quick Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 1 Study Note",downloadFileName:"numpy_install_note.txt"})}),e.jsx("section",{children:e.jsx(k,{note:"The import statement 'import numpy as np' is non-negotiable. You will write it at the top of every single Python file in this course. Treat it like signing your name — it signals to every reader that this is a professional data science script. Skip it or change the alias and you immediately mark yourself as an amateur. — Sukanta Hui, Coder & AccoTax, Barrackpore"})})]})},Fe=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),J=`"""\r
================================================================================\r
Topic 2 - Script 01: ndarray Memory Layout, Pointers, and Byte Strides\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The internal structure of ndarray: Data Buffer + Metadata Header\r
- Memory address inspection via .ctypes.data\r
- Stride mechanics (bytes to step along each dimension)\r
- Row-major (C-order) vs Column-major (Fortran-order) layout\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_memory_and_strides():\r
    print("=" * 65)\r
    print("DEMO 1: Inspecting Continuous Memory Buffer & Address")\r
    print("=" * 65)\r
    \r
    # 2D Matrix of 32-bit integers (4 bytes each)\r
    arr = np.array([\r
        [10, 20, 30, 40],\r
        [50, 60, 70, 80],\r
        [90, 100, 110, 120]\r
    ], dtype=np.int32)\r
\r
    print("Array:\\n", arr)\r
    print("Data type (dtype) :", arr.dtype)\r
    print("Shape             :", arr.shape)\r
    print("Item size (bytes) :", arr.itemsize, "bytes per integer")\r
    print("Total array bytes :", arr.nbytes, "bytes")\r
    print("Memory address    :", hex(arr.ctypes.data))\r
    print("Strides           :", arr.strides)\r
    print(f"Explanation: To move 1 row down requires {arr.strides[0]} bytes (4 elements * 4 bytes).")\r
    print(f"             To move 1 column right requires {arr.strides[1]} bytes (1 element * 4 bytes).")\r
\r
    print("\\n" + "=" * 65)\r
    print("DEMO 2: Memory Flags & Contiguity")\r
    print("=" * 65)\r
    print("C_CONTIGUOUS (Row-major) :", arr.flags['C_CONTIGUOUS'])\r
    print("F_CONTIGUOUS (Col-major) :", arr.flags['F_CONTIGUOUS'])\r
    print("OWNDATA                  :", arr.flags['OWNDATA'])\r
\r
if __name__ == "__main__":\r
    demonstrate_memory_and_strides()\r
`,ee=`"""\r
================================================================================\r
Topic 2 - Script 02: Deep Dive into Core ndarray Attributes\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- .ndim    : Number of array dimensions (axes)\r
- .shape   : Tuple of integers indicating size along each axis\r
- .size    : Total count of elements across all axes\r
- .dtype   : Internal data representation\r
- .itemsize: Bytes per single element\r
- .nbytes  : Total memory consumed by array buffer (size * itemsize)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def inspect_ndarray_attributes():\r
    print("=" * 65)\r
    print("ATTRIBUTE INSPECTION ACROSS 1D, 2D, AND 3D TENSORS")\r
    print("=" * 65)\r
\r
    # 1D Vector (e.g. Student test scores)\r
    vec = np.array([85.5, 92.0, 78.0, 95.5], dtype=np.float64)\r
    \r
    # 2D Matrix (e.g. 3 Students with 4 exam subjects)\r
    mat = np.array([\r
        [80, 85, 90, 75],\r
        [70, 75, 80, 85],\r
        [95, 90, 92, 88]\r
    ], dtype=np.int64)\r
    \r
    # 3D Tensor (e.g. 2 Batches of 3 Students across 4 Exams)\r
    tensor = np.ones((2, 3, 4), dtype=np.float32)\r
\r
    arrays = [("1D Vector", vec), ("2D Matrix", mat), ("3D Tensor", tensor)]\r
    \r
    for name, a in arrays:\r
        print(f"\\n--- {name} ---")\r
        print(f"  Shape (.shape)       : {a.shape}")\r
        print(f"  Dimensions (.ndim)   : {a.ndim}")\r
        print(f"  Element Count (.size): {a.size}")\r
        print(f"  Data Type (.dtype)   : {a.dtype}")\r
        print(f"  Item Size (.itemsize): {a.itemsize} bytes")\r
        print(f"  Total Bytes (.nbytes): {a.nbytes} bytes")\r
\r
if __name__ == "__main__":\r
    inspect_ndarray_attributes()\r
`,te=`"""\r
================================================================================\r
Topic 2 - Script 03: Why ndarrays Outperform Python Lists (Pointer Chasing vs SIMD)\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Python List architecture: Array of 8-byte PyObject pointers scattered across heap\r
- ndarray architecture: Single contiguous C-style memory block\r
- CPU L1/L2 cache prefetching & SIMD vectorization benefits\r
================================================================================\r
"""\r
\r
import sys\r
import numpy as np\r
\r
def explain_memory_difference():\r
    print("=" * 65)\r
    print("MEMORY OVERHEAD: Python List vs NumPy ndarray")\r
    print("=" * 65)\r
\r
    n = 1000\r
    py_list = list(range(n))\r
    np_arr_64 = np.arange(n, dtype=np.int64)\r
    np_arr_32 = np.arange(n, dtype=np.int32)\r
    np_arr_8 = np.arange(n, dtype=np.int8)\r
\r
    # In Python, each integer object itself takes 28 bytes on 64-bit CPython,\r
    # plus 8 bytes per pointer in the list = ~36 bytes per integer!\r
    py_elem_size = sys.getsizeof(py_list[0])\r
    py_list_pointer_overhead = sys.getsizeof(py_list)\r
    total_py_mem = py_list_pointer_overhead + sum(sys.getsizeof(x) for x in py_list)\r
\r
    print(f"Elements: {n:,}")\r
    print("-" * 65)\r
    print(f"Python List (Pointers + PyObjects) : ~{total_py_mem:,} bytes (~{total_py_mem/1024:.1f} KB)")\r
    print(f"NumPy ndarray (int64 - 8 bytes/item): {np_arr_64.nbytes:,} bytes ({np_arr_64.nbytes/1024:.1f} KB)")\r
    print(f"NumPy ndarray (int32 - 4 bytes/item): {np_arr_32.nbytes:,} bytes ({np_arr_32.nbytes/1024:.1f} KB)")\r
    print(f"NumPy ndarray (int8  - 1 byte/item) : {np_arr_8.nbytes:,} bytes  ({np_arr_8.nbytes/1024:.2f} KB)")\r
    print("-" * 65)\r
    print("Conclusion: ndarray uses up to 36x less RAM and loads directly into CPU L1 cache!")\r
\r
if __name__ == "__main__":\r
    explain_memory_difference()\r
`,ne=`"""\r
================================================================================\r
Topic 2 - Script 04: Real-World ML Computer Vision & NLP Tensor Representation\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- 4D Computer Vision Image Batch: (Batch_Size, Channels, Height, Width)\r
- 3D NLP Sequence Batch: (Batch_Size, Sequence_Length, Embedding_Dim)\r
- Strides and memory footprints in production deep learning pipelines\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def simulate_ml_tensors():\r
    print("=" * 65)\r
    print("1. COMPUTER VISION: Batch of RGB Training Images")\r
    print("=" * 65)\r
    \r
    # 32 images, 3 color channels (RGB), 224 height, 224 width\r
    batch_size, channels, height, width = 32, 3, 224, 224\r
    \r
    # Simulated image batch in float32\r
    cv_batch = np.random.randn(batch_size, channels, height, width).astype(np.float32)\r
    \r
    print(f"CV Batch Shape   : {cv_batch.shape}")\r
    print(f"Total Pixels/Nums: {cv_batch.size:,}")\r
    print(f"Memory Size (MB) : {cv_batch.nbytes / (1024 * 1024):.2f} MB")\r
    print(f"Byte Strides     : {cv_batch.strides}")\r
    print(f"Stride to jump to next image: {cv_batch.strides[0]} bytes")\r
    \r
    print("\\n" + "=" * 65)\r
    print("2. NLP: Transformer Input Batch")\r
    print("=" * 65)\r
    # 16 sentences, 128 tokens per sentence, 768-dim embeddings (BERT base)\r
    nlp_batch = np.zeros((16, 128, 768), dtype=np.float32)\r
    print(f"NLP Batch Shape  : {nlp_batch.shape}")\r
    print(f"Total Floats     : {nlp_batch.size:,}")\r
    print(f"Memory Size (MB) : {nlp_batch.nbytes / (1024 * 1024):.2f} MB")\r
    print(f"Byte Strides     : {nlp_batch.strides}")\r
\r
if __name__ == "__main__":\r
    simulate_ml_tensors()\r
`,ae=`\uFEFF========================================================\r
NUMPY ESSENTIALS — TOPIC 2: ndarray CONCEPT\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9\r
========================================================\r
\r
WHAT IS AN ndarray?\r
-------------------\r
ndarray = N-dimensional array\r
  - The core data structure of NumPy\r
  - An N-dimensional grid of values, all of the SAME type\r
  - N can be 1 (vector), 2 (matrix), 3 (tensor), or higher\r
\r
Think of it as:\r
  1D ndarray → a single row of numbers (vector)\r
  2D ndarray → a table of numbers (matrix)\r
  3D ndarray → a stack of tables (like a video = frames × H × W)\r
  4D ndarray → a batch of 3D arrays (batch × frames × H × W)\r
\r
STRUCTURE OF AN ndarray:\r
------------------------\r
Every ndarray has the following attributes:\r
\r
  arr.shape    → Tuple of dimension sizes, e.g., (3, 4)\r
  arr.ndim     → Number of dimensions (axes), e.g., 2\r
  arr.size     → Total number of elements, e.g., 12\r
  arr.dtype    → Data type of elements, e.g., float64\r
  arr.itemsize → Bytes per element, e.g., 8\r
  arr.nbytes   → Total bytes = itemsize × size, e.g., 96\r
  arr.data     → Memory buffer (raw C pointer)\r
  arr.strides  → Bytes to step along each axis\r
\r
AXES IN NumPy:\r
--------------\r
An axis is a dimension of the array.\r
  - A 1D array has 1 axis (axis=0)\r
  - A 2D array has 2 axes (axis=0=rows, axis=1=columns)\r
  - A 3D array has 3 axes (depth, rows, columns)\r
\r
Operations like np.sum(arr, axis=0) reduce along that axis.\r
\r
MEMORY LAYOUT:\r
--------------\r
NumPy stores data in contiguous C-order (row-major) by default.\r
  - arr.flags['C_CONTIGUOUS'] = True → row-major\r
  - arr.flags['F_CONTIGUOUS'] = True → column-major (Fortran)\r
\r
Strides:\r
  strides = (bytes_per_row, bytes_per_element)\r
  For shape (3,4) float64: strides = (32, 8)\r
  Moving down one row = skip 32 bytes\r
  Moving right one col = skip 8 bytes\r
\r
VIEWS vs COPIES:\r
----------------\r
  view  → slice of the same memory (no data copied)\r
  copy  → independent array with its own memory\r
\r
  view = arr[0:3]      → same memory as arr\r
  copy = arr[0:3].copy() → new independent array\r
\r
HOW ndarray DIFFERS FROM Python list:\r
--------------------------------------\r
  Python list: stores references to Python objects\r
  ndarray:     stores raw numeric values in C memory\r
  Python list: can mix types ([1, "hello", 3.5])\r
  ndarray:     all elements MUST be the same dtype\r
\r
QUICK REVISION POINTS:\r
  □ ndarray = N-dimensional array, NumPy's core object\r
  □ All elements share the same dtype\r
  □ Key attributes: shape, ndim, size, dtype, nbytes\r
  □ axis = one dimension of the array\r
  □ C-order (row-major) memory layout by default\r
  □ Slices are views (no copy) — modifying view modifies original\r
  □ Use .copy() for an independent copy\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,se=[{question:"What does 'ndarray' stand for in NumPy?",shortAnswer:"N-Dimensional Array.",explanation:"An ndarray is the central data structure in NumPy. It represents a multidimensional, homogeneous grid of fixed-size elements (typically numbers) indexed by a tuple of non-negative integers.",hint:"N stands for any number of dimensions.",level:"basic",codeExample:`import numpy as np
arr = np.array([1, 2, 3])
print(type(arr))  # <class 'numpy.ndarray'>`},{question:"What does 'homogeneous' mean in the context of an ndarray?",shortAnswer:"All elements in the array must have the exact same data type (dtype).",explanation:"Unlike Python lists which can store mixed types (e.g. [1, 'text', 3.14]), every single element in a NumPy ndarray shares the same data type and byte size. This enables contiguous memory allocation and vectorized SIMD CPU operations.",hint:"Homogeneous = uniform type across all elements.",level:"basic",codeExample:`import numpy as np
# Python upcasts all integers to floats to maintain homogeneity
arr = np.array([1, 2, 3.5])
print(arr.dtype)  # float64
print(arr)        # array([1. , 2. , 3.5])`},{question:"What is the difference between arr.ndim, arr.shape, and arr.size?",shortAnswer:"ndim is number of axes; shape is dimension lengths tuple; size is total elements.",explanation:"arr.ndim gives the rank (number of dimensions). arr.shape gives a tuple showing the length along each dimension. arr.size gives the total count of elements, which equals the mathematical product of the dimensions in shape.",hint:"ndim = integer, shape = tuple, size = total count.",level:"basic",codeExample:`import numpy as np
arr = np.zeros((3, 4, 5))
print(arr.ndim)   # 3
print(arr.shape)  # (3, 4, 5)
print(arr.size)   # 60 (3 * 4 * 5)`},{question:"How is a 1D vector with shape (5,) fundamentally different from a 2D matrix with shape (1, 5) or (5, 1)?",shortAnswer:"(5,) has 1 axis (ndim=1), while (1, 5) and (5, 1) have 2 axes (ndim=2).",explanation:"A 1D array has only one indexing dimension arr[i]. A 2D array has rows and columns arr[i, j]. In machine learning (e.g., Scikit-learn), feature matrices MUST be 2D (samples, features), so passing a (5,) 1D array instead of (5, 1) or (1, 5) will throw a ValueError.",hint:"Check array.ndim and indexing dimensions.",level:"intermediate",codeExample:`import numpy as np
v_1d = np.array([1, 2, 3, 4, 5])       # shape: (5,), ndim: 1
row_2d = v_1d.reshape(1, 5)            # shape: (1, 5), ndim: 2
col_2d = v_1d.reshape(5, 1)            # shape: (5, 1), ndim: 2`},{question:"What is the relationship between arr.itemsize, arr.size, and arr.nbytes?",shortAnswer:"arr.nbytes = arr.size * arr.itemsize",explanation:"arr.itemsize is the number of bytes consumed by one element (e.g., 8 bytes for float64, 4 bytes for int32). arr.size is total elements. arr.nbytes calculates total RAM consumed by the raw array buffer.",hint:"Total bytes = number of items multiplied by bytes per item.",level:"basic",codeExample:`import numpy as np
arr = np.ones((100, 100), dtype=np.float64)
print(arr.itemsize)  # 8 bytes
print(arr.size)      # 10000 elements
print(arr.nbytes)    # 80000 bytes (80 KB)`},{question:"What are 'strides' in a NumPy ndarray?",shortAnswer:"The number of bytes to step in memory along each axis to advance to the next element.",explanation:"Because ndarray memory is a flat 1D contiguous block of bytes, NumPy uses strides to navigate multi-dimensional indexes. For a (3, 4) float64 array, strides is (32, 8) — jumping to the next row skips 32 bytes (4 elements * 8 bytes), jumping to next column skips 8 bytes.",hint:"Strides define the byte-step multiplier per dimension.",level:"advanced",codeExample:`import numpy as np
arr = np.arange(12, dtype=np.int64).reshape(3, 4)
print(arr.strides)  # (32, 8) -> 32 bytes per row, 8 bytes per col`},{question:"What is the difference between C-contiguous and Fortran-contiguous memory layout?",shortAnswer:"C-order is row-major (last axis contiguous); Fortran-order is column-major (first axis contiguous).",explanation:"In C-order (default in Python/NumPy), row elements sit consecutively in memory (moving across columns is 1 element step). In Fortran-order, column elements sit consecutively. Iterating along the contiguous axis maximizes CPU L1/L2 cache hits.",hint:"C = Row-major, Fortran = Column-major.",level:"intermediate",codeExample:`import numpy as np
arr_c = np.ones((2, 3), order='C')
arr_f = np.ones((2, 3), order='F')
print(arr_c.flags['C_CONTIGUOUS'])  # True
print(arr_f.flags['F_CONTIGUOUS'])  # True`},{question:"What is a 'View' in NumPy and how does it differ from a 'Copy'?",shortAnswer:"A view shares memory buffer with the original array; a copy allocates separate memory.",explanation:"When you create a view (e.g. through slicing arr[1:4]), no data is duplicated in RAM; NumPy just creates a new ndarray metadata wrapper pointing to the original memory. Modifying elements in a view changes the original array. A copy (arr.copy()) creates an entirely independent buffer.",hint:"Views share memory (mutating one mutates both); copies are completely independent.",level:"intermediate",codeExample:`import numpy as np
orig = np.array([10, 20, 30])
view_arr = orig[1:]
view_arr[0] = 999
print(orig)  # [ 10 999  30] -> modified!

copy_arr = orig.copy()
copy_arr[0] = 0
print(orig)  # [ 10 999  30] -> unchanged!`},{question:"How can you programmatically check whether an ndarray is a view or owns its memory?",shortAnswer:"Check arr.base or arr.flags['OWNDATA'].",explanation:"If arr.base is None (and arr.flags['OWNDATA'] is True), the array owns its memory buffer. If arr.base points to another ndarray, it is a view derived from that base array.",hint:"Check the .base attribute.",level:"intermediate",codeExample:`import numpy as np
a = np.array([1, 2, 3, 4])
b = a[1:3]
print(a.base)              # None (owns data)
print(b.base is a)         # True (view of a)
print(b.flags['OWNDATA'])  # False`},{question:"Why does array transposing (arr.T) in NumPy take virtually 0.000 ms even for massive matrices?",shortAnswer:"Transposing only swaps shape and strides metadata; it moves zero bytes of data.",explanation:"NumPy's strided architecture allows transposing by simply reversing the shape tuple and strides tuple. The underlying buffer in RAM is untouched. Thus, transpose is an O(1) instantaneous metadata operation.",hint:"Think about modifying strides instead of copying data.",level:"advanced",codeExample:`import numpy as np
arr = np.arange(1_000_000).reshape(1000, 1000)
t = arr.T
print(arr.strides)  # (8000, 8)
print(t.strides)    # (8, 8000) -> swapped strides instantly!`},{question:"What is the difference between ravel() and flatten()?",shortAnswer:"ravel() returns a view whenever possible (no copy); flatten() always allocates a new copy.",explanation:"Both collapse a multi-dimensional array into a 1D array. However, ravel() is memory-efficient because it returns a view of the original memory buffer if contiguous. flatten() always creates a brand new copy in memory.",hint:"ravel = view if possible, flatten = always deep copy.",level:"intermediate",codeExample:`import numpy as np
arr = np.array([[1, 2], [3, 4]])
r = arr.ravel()    # view
f = arr.flatten()  # copy
r[0] = 99
print(arr[0, 0])   # 99 (modified)
f[1] = 88
print(arr[0, 1])   # 2 (unaffected)`},{question:"Why does Python list memory consume significantly more RAM than a NumPy ndarray for integers?",shortAnswer:"Python stores boxed PyObject pointers (~28 bytes/int), while ndarray stores raw unboxed C integers (4 or 8 bytes).",explanation:"In a standard Python list, every element is a pointer to a heap-allocated PyObject containing reference count, type info, and value payload (~28 bytes per int on 64-bit OS), plus 8 bytes for the pointer. NumPy stores raw homogeneous binary numbers sequentially.",hint:"Python integers are full heap objects with metadata overhead.",level:"intermediate",codeExample:`import sys, numpy as np
py_list = [100] * 1000
np_arr = np.ones(1000, dtype=np.int32)
print('PyList approx:', sys.getsizeof(py_list) + 1000 * 28, 'bytes')
print('NumPy ndarray:', np_arr.nbytes, 'bytes (exactly 4 KB)')`},{question:"How does NumPy reduce operations along axis 0 vs axis 1 in a 2D array?",shortAnswer:"axis=0 collapses rows (computes per column); axis=1 collapses columns (computes per row).",explanation:"The axis parameter specifies the axis that is eliminated or collapsed. In a (rows, columns) matrix: axis=0 travels down rows, producing a 1D array of column results. axis=1 travels across columns, producing a 1D array of row results.",hint:"axis=0 eliminates row dimension, axis=1 eliminates column dimension.",level:"basic",codeExample:`import numpy as np
marks = np.array([[70, 80], [90, 60]]) # 2 students x 2 subjects
print(marks.mean(axis=0)) # [80., 70.] -> subject averages
print(marks.mean(axis=1)) # [75., 75.] -> student averages`},{question:"What happens when you pass a 3D tensor to NumPy? How is its shape interpreted in computer vision?",shortAnswer:"Shape is (Height, Width, Channels) for images, or (Batch, Height, Width) for grayscale batches.",explanation:"In image processing and deep learning, a single RGB color image is represented as a 3D ndarray: axis 0 is image height (pixels), axis 1 is image width (pixels), and axis 2 is color channels (Red, Green, Blue). A collection of images forms a 4D ndarray (Batch, Height, Width, Channels).",hint:"H x W x C = 3D ndarray.",level:"intermediate",codeExample:`import numpy as np
# 1080p RGB image tensor
img = np.zeros((1080, 1920, 3), dtype=np.uint8)
print(img.ndim)   # 3
print(img.shape)  # (1080, 1920, 3)`},{question:"What does the arr.data attribute represent?",shortAnswer:"A memoryview object pointing to the start of the contiguous C memory buffer.",explanation:"arr.data is the Python buffer interface pointer to the actual raw contiguous memory block where values are stored in binary form. It exposes low-level C memory directly to other libraries like OpenCV, C/C++ extensions, and PyTorch without copying.",hint:"arr.data is the raw memory pointer.",level:"advanced",codeExample:`import numpy as np
arr = np.array([1, 2, 3], dtype=np.int32)
print(arr.data)  # <memory at 0x...>
print(bytes(arr.data))  # raw byte representation`},{question:"What is type coercion (upcasting) in ndarray creation?",shortAnswer:"Automatic promotion of all elements to the lowest common denominator data type that fits all values.",explanation:"If you mix integers, floats, and strings in np.array([1, 2.5, 'Sachin']), NumPy coerces all items to the most general type (<U32 string), preventing mixed types. If you mix int and float, ints are upcast to floats.",hint:"All elements are converted to the highest required precision type.",level:"basic",codeExample:`import numpy as np
arr1 = np.array([1, 2, 3.14])        # becomes float64
arr2 = np.array([1, 2.5, 'Kolkata']) # becomes '<U32' Unicode string
print(arr1.dtype)  # float64
print(arr2.dtype)  # <U32`},{question:"Why is chained indexing arr[0][1] slower and more dangerous than multidimensional indexing arr[0, 1]?",shortAnswer:"arr[0][1] creates an intermediate temporary array object; arr[0, 1] indexes directly in C.",explanation:"arr[0][1] first creates a temporary 1D slice ndarray for row 0, then indexes element 1 of that temporary slice. arr[0, 1] passes both indices directly into NumPy's C indexing engine, calculating the byte offset in one stride step without creating temporary objects.",hint:"Always use comma notation arr[row, col] instead of double brackets arr[row][col].",level:"intermediate",codeExample:`import numpy as np
arr = np.zeros((100, 100))
# Fast and idiomatic:
val = arr[5, 10]
# Slower and non-idiomatic:
val = arr[5][10]`},{question:"What is the role of the WRITEABLE flag in ndarray flags?",shortAnswer:"Determines whether array elements can be modified in-place.",explanation:"arr.flags.writeable controls read-only state. You can set arr.flags.writeable = False to make an ndarray immutable, preventing accidental data modification during feature engineering or dataset sharing across functions.",hint:"Set writeable=False for read-only security.",level:"advanced",codeExample:`import numpy as np
arr = np.array([10, 20, 30])
arr.flags.writeable = False
# arr[0] = 99  # Throws: ValueError: assignment destination is read-only`},{question:"How does NumPy handle negative indexing in multi-dimensional ndarrays?",shortAnswer:"Negative numbers count backwards from the end along that specific axis (-1 is the last item).",explanation:"NumPy follows standard Python negative index semantics along every axis independently. arr[-1, :] extracts the last row; arr[:, -1] extracts the last column; arr[-2, -2] extracts the second-to-last row and column.",hint:"-1 means the last item along that axis.",level:"basic",codeExample:`import numpy as np
arr = np.array([[10, 20, 30], [40, 50, 60], [70, 80, 90]])
print(arr[-1, :])   # [70, 80, 90] (last row)
print(arr[:, -1])   # [30, 60, 90] (last column)
print(arr[-1, -1])  # 90`},{question:"What does the .astype() method do and does it create a view or a copy?",shortAnswer:"Converts the ndarray to a new dtype and ALWAYS returns a copy.",explanation:".astype(np.float32) casts all elements to the specified dtype. Because different dtypes require different byte widths (e.g. 8 bytes -> 4 bytes), a new contiguous buffer must be allocated in memory, making it a copy.",hint:"astype creates a new copy with the new data type.",level:"basic",codeExample:`import numpy as np
arr = np.array([1, 2, 3], dtype=np.int64)
floats = arr.astype(np.float32)
print(floats.dtype)  # float32
print(floats.base is arr)  # False (independent copy)`},{question:"How does reshape(-1) work in NumPy?",shortAnswer:"-1 tells NumPy to automatically calculate that dimension size from the array's total size.",explanation:"When reshaping, you can supply -1 for exactly one dimension. NumPy calculates: size / (product of known dimensions). For example, 12 elements reshaped with (-1, 2) automatically produces (6, 2).",hint:"-1 is an inferred dimension wildcard.",level:"intermediate",codeExample:`import numpy as np
arr = np.arange(20)
mat = arr.reshape(-1, 5)  # 20 / 5 = 4 rows -> shape (4, 5)
print(mat.shape)          # (4, 5)
col = arr.reshape(-1, 1)  # shape (20, 1) column vector`},{question:"Why do machine learning algorithms (like Gradient Descent) perform vector additions 100x faster on ndarray than Python loops?",shortAnswer:"SIMD vectorization, CPU cache locality, and bypassing Python interpreter overhead.",explanation:"When you execute a + b on ndarrays, NumPy calls optimized C/Fortran vector loops compiled with AVX/SSE SIMD instructions. The CPU loads multiple 64-bit numbers in one hardware register per cycle, while Python lists must fetch separate heap objects per iteration through bytecode interpretation.",hint:"Contiguous C memory + CPU SIMD registers = ultra-fast computation.",level:"intermediate",codeExample:`import numpy as np
a = np.ones(1_000_000)
b = np.ones(1_000_000)
c = a + b  # Vectorized C loop operating directly on raw RAM`},{question:"What is an ndarray's .shape when created from a scalar (0D array)?",shortAnswer:"An empty tuple () with ndim=0.",explanation:"A scalar wrapped in NumPy (np.array(42)) is a 0-dimensional array. It has ndim=0, shape=(), and size=1. You can access its scalar value with arr.item().",hint:"0D arrays have an empty shape tuple ().",level:"basic",codeExample:`import numpy as np
scalar = np.array(42)
print(scalar.ndim)   # 0
print(scalar.shape)  # ()
print(scalar.item()) # 42`},{question:"What is the risk of using np.asarray() vs np.array()?",shortAnswer:"np.asarray() returns the original array without copying if input is already an ndarray with matching dtype.",explanation:"np.array(arr) always creates a copy by default (or unless copy=False), while np.asarray(arr) reuses the existing ndarray if possible. If you mutate the result of np.asarray(), you may inadvertently mutate the caller's input data.",hint:"asarray avoids copies if input is already ndarray.",level:"advanced",codeExample:`import numpy as np
x = np.array([1, 2, 3])
y = np.asarray(x)
print(y is x)  # True! Same object in memory`},{question:"How does ndarray indexing with a boolean mask differ from slicing in terms of memory?",shortAnswer:"Boolean masking ALWAYS creates a copy; basic slicing creates a view.",explanation:"Basic slicing (arr[1:5]) uses uniform strides to produce a view without memory copying. Boolean masking (arr[arr > 0]) can select arbitrary, non-contiguous elements from memory, so NumPy must copy the selected items into a new contiguous buffer.",hint:"Fancy indexing and boolean indexing always return copies.",level:"advanced",codeExample:`import numpy as np
arr = np.array([10, 20, 30, 40])
mask = arr > 25
filtered = arr[mask]  # [30, 40] - Copy!
print(filtered.base is None)  # True (owns data, not a view)`}],M=[{id:"part1",fileName:"01_ndarray_memory_layout_and_strides.py",title:"1. Memory Layout, Pointers & Strides",badge:"RAM & Strides",code:J,summary:"Inspects raw C-contiguous memory addresses (.ctypes.data), row-major byte strides, and item byte offsets."},{id:"part2",fileName:"02_ndarray_attributes_deep_dive.py",title:"2. Core Attributes Deep Dive",badge:"Attributes",code:ee,summary:"Systematically compares .shape, .ndim, .size, .dtype, .itemsize, and .nbytes across 1D vectors, 2D matrices, and 3D tensors."},{id:"part3",fileName:"03_c_speed_vs_python_pointer_overhead.py",title:"3. Pointer Overhead vs SIMD Vectorization",badge:"C vs Python",code:te,summary:"Explains why Python lists of pointer objects take up to 36x more RAM than flat C-buffers loaded into CPU L1 cache."},{id:"part4",fileName:"04_real_world_ml_tensor_inspection.py",title:"4. Computer Vision & NLP ML Tensors",badge:"CV & NLP Tensors",code:ne,summary:"Simulates 4D RGB image batches (NCHW) and 3D Transformer sentence batches, calculating byte strides and total GPU footprint."}],re=[{attr:"arr.shape",type:"tuple",example:"(3, 4)",desc:"Lengths of each axis (rows, columns, depths, etc.)"},{attr:"arr.ndim",type:"int",example:"2",desc:"Number of array dimensions / axes (rank of tensor)"},{attr:"arr.size",type:"int",example:"12",desc:"Total count of elements (product of shape dimensions)"},{attr:"arr.dtype",type:"dtype",example:"float64",desc:"Data type of all elements (homogeneous across buffer)"},{attr:"arr.itemsize",type:"int",example:"8",desc:"Bytes consumed by a single element in RAM"},{attr:"arr.nbytes",type:"int",example:"96",desc:"Total RAM occupied by array data buffer (size × itemsize)"},{attr:"arr.strides",type:"tuple",example:"(32, 8)",desc:"Bytes to step in RAM along each axis to jump 1 index"},{attr:"arr.data",type:"memoryview",example:"<memory at 0x...>",desc:"Pointer to the start of the contiguous C memory buffer"},{attr:"arr.base",type:"ndarray / None",example:"None",desc:"Original array if this ndarray is a view, else None"}],ie=[{rank:"1D Array (Vector)",shape:"(5,)",ndim:1,analogy:"A single row / column list of features or target values",mlUse:"Target labels vector y, single sample features, bias vectors",color:"border-blue-500/50 bg-blue-950/20 text-blue-300",badge:"bg-blue-500/20 text-blue-300 border-blue-500/40"},{rank:"2D Array (Matrix)",shape:"(N_samples, N_features)",ndim:2,analogy:"A tabular dataset of rows and columns (e.g., student marks)",mlUse:"Feature matrix X for Linear Regression, Logistic Regression, KNN",color:"border-emerald-500/50 bg-emerald-950/20 text-emerald-300",badge:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40"},{rank:"3D Array (Tensor)",shape:"(Height, Width, Channels)",ndim:3,analogy:"A single RGB digital image or sequence of time-series steps",mlUse:"Computer vision image inputs, LSTM/RNN time-series windows",color:"border-purple-500/50 bg-purple-950/20 text-purple-300",badge:"bg-purple-500/20 text-purple-300 border-purple-500/40"},{rank:"4D Array (Batched Tensor)",shape:"(Batch, Height, Width, Channels)",ndim:4,analogy:"A batch of video frames or batch of images sent to GPU",mlUse:"CNN training batches (e.g. 32 RGB images of 224×224 pixels)",color:"border-amber-500/50 bg-amber-950/20 text-amber-300",badge:"bg-amber-500/20 text-amber-300 border-amber-500/40"}],oe=[{aspect:"Storage Model",pyList:"Array of 64-bit pointers pointing to scattered PyObject items on heap",npArray:"Single contiguous C memory buffer storing raw unboxed binary values",winner:"NumPy (Cache Locality)"},{aspect:"Memory Overhead",pyList:"~28 bytes per integer + 8 bytes pointer = ~36 bytes per number",npArray:"Exact binary size: 4 bytes (int32) or 8 bytes (int64/float64)",winner:"NumPy (4x-9x less RAM)"},{aspect:"Type Constraint",pyList:"Heterogeneous — can mix strings, floats, ints, dictionaries",npArray:"Strictly homogeneous — all items share identical dtype and itemsize",winner:"NumPy (Enables SIMD)"},{aspect:"Slicing Operation",pyList:"Always creates a shallow copy (allocates new pointer list in memory)",npArray:"Creates a zero-copy View sharing memory via stride calculations",winner:"NumPy (O(1) Instant)"},{aspect:"CPU Hardware Execution",pyList:"Interpreted Python loop with dynamic type check per iteration",npArray:"Direct vectorized C execution with SIMD AVX-512 register instructions",winner:"NumPy (50x-200x Faster)"}],le=()=>{const[r,g]=d.useState("overview"),[x,N]=d.useState(0),[m,v]=d.useState(null),[t,i]=d.useState("part1"),f=M.find(s=>s.id===t)||M[0],[o,j]=d.useState({original:[10,20,30,40,50],isViewMutated:!1}),h=()=>{j({original:[10,999,30,40,50],isViewMutated:!0})},_=()=>{j({original:[10,20,30,40,50],isViewMutated:!1})},w=[{id:"overview",label:"Overview & Memory Architecture"},{id:"anatomy",label:"ndarray Anatomy"},{id:"dimensions",label:"Dimensions (1D to 4D)"},{id:"memory",label:"Memory & Strides"},{id:"views",label:"Views vs Copies"},{id:"comparison",label:"Python List vs ndarray"}];return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 2"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Core Concept"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Data Structure"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:["The NumPy ",e.jsx("code",{className:"text-cyan-400 font-mono",children:"ndarray"})," Concept"]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:["The ",e.jsx("strong",{className:"text-white font-mono",children:"ndarray"})," (N-dimensional array) is the fundamental atomic data structure powering all of scientific Python, Machine Learning, and Deep Learning. Click the tabs below to explore its contiguous C memory blocks, multidimensional strides, and zero-copy views."]}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:w.map(s=>e.jsx("button",{onClick:()=>g(s.id),className:`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${r===s.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400 ring-2 ring-indigo-400/30":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"}`,children:s.label},s.id))})]})]}),r==="overview"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Conceptual Overview & Purpose"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Understanding ndarray from theory to production architecture"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400"}),e.jsx("h3",{className:"font-bold text-cyan-300 text-base",children:"What is an ndarray?"})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["An ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"ndarray"})," is a homogeneous multidimensional container of fixed-size items. Every element in the array shares the exact same numeric data type (e.g. ",e.jsx("code",{className:"text-amber-300",children:"np.float64"}),") and occupies contiguous memory in RAM."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Uniform element size and binary representation"}),e.jsxs("li",{children:["Indexed by tuples of integers e.g. ",e.jsx("code",{className:"text-slate-200",children:"arr[row, col]"})]}),e.jsx("li",{children:"Managed via Python metadata header wrapping raw C/C++ memory"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400"}),e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:"Why is it Needed in Machine Learning?"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Machine learning algorithms (such as Linear Regression and Neural Networks) execute billions of matrix multiplications, dot products, and loss computations. Python lists cannot be executed on CPU SIMD hardware because list items are scattered pointers across RAM."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Enables CPU vectorization and SIMD parallel operations"}),e.jsx("li",{children:"Drastically cuts RAM footprint (no pointer or boxing overhead)"}),e.jsx("li",{children:"Allows zero-copy reshape, transpose, and slice operations"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Visual Memory Architecture & Strides"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"How ndarray maps 2D logical matrices onto 1D physical RAM"})]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center",children:e.jsxs("svg",{className:"w-full max-w-3xl h-auto",viewBox:"0 0 800 420",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[e.jsx("rect",{width:"800",height:"420",rx:"16",fill:"#0B1120"}),e.jsx("circle",{cx:"200",cy:"150",r:"100",fill:"#3B82F6",fillOpacity:"0.05"}),e.jsx("circle",{cx:"600",cy:"280",r:"120",fill:"#10B981",fillOpacity:"0.05"}),e.jsxs("g",{transform:"translate(40, 40)",children:[e.jsx("text",{x:"0",y:"0",fill:"#93C5FD",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",children:"LOGICAL 2D MATRIX: shape = (3, 4) • dtype = float64"}),e.jsx("text",{x:"0",y:"20",fill:"#64748B",fontSize:"11",fontFamily:"sans-serif",children:"Indexed as arr[row, col]"}),e.jsx("path",{d:"M 50 40 L 260 40",stroke:"#38BDF8",strokeWidth:"2",strokeDasharray:"4 2"}),e.jsx("polygon",{points:"265,40 255,36 255,44",fill:"#38BDF8"}),e.jsx("text",{x:"110",y:"34",fill:"#38BDF8",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",children:"Axis 1 → (Columns)"}),e.jsx("path",{d:"M 30 60 L 30 190",stroke:"#A855F7",strokeWidth:"2",strokeDasharray:"4 2"}),e.jsx("polygon",{points:"30,195 26,185 34,185",fill:"#A855F7"}),e.jsx("text",{x:"10",y:"130",fill:"#A855F7",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",transform:"rotate(-90, 15, 130)",children:"Axis 0 ↓ (Rows)"}),[{r:0,c:0,val:"72",label:"arr[0,0]"},{r:0,c:1,val:"85",label:"arr[0,1]"},{r:0,c:2,val:"61",label:"arr[0,2]"},{r:0,c:3,val:"90",label:"arr[0,3]"},{r:1,c:0,val:"88",label:"arr[1,0]"},{r:1,c:1,val:"76",label:"arr[1,1]"},{r:1,c:2,val:"95",label:"arr[1,2]"},{r:1,c:3,val:"70",label:"arr[1,3]"},{r:2,c:0,val:"55",label:"arr[2,0]"},{r:2,c:1,val:"65",label:"arr[2,1]"},{r:2,c:2,val:"72",label:"arr[2,2]"},{r:2,c:3,val:"80",label:"arr[2,3]"}].map((s,c)=>{const a=50+s.c*56,l=50+s.r*50,y=s.r===0,b=s.r===1,n=y?"#1E293B":b?"#0F2942":"#1B2A38",p=y?"#38BDF8":b?"#10B981":"#F59E0B";return e.jsxs("g",{children:[e.jsx("rect",{x:a,y:l,width:"50",height:"44",rx:"6",fill:n,stroke:p,strokeWidth:"1.5",children:e.jsx("animate",{attributeName:"stroke-opacity",values:"0.4;1;0.4",dur:"3s",begin:`${c*.15}s`,repeatCount:"indefinite"})}),e.jsx("text",{x:a+25,y:l+22,fill:"#FFFFFF",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:s.val}),e.jsx("text",{x:a+25,y:l+36,fill:"#94A3B8",fontSize:"8",textAnchor:"middle",fontFamily:"monospace",children:s.label})]},c)})]}),e.jsxs("g",{transform:"translate(380, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"150",rx:"10",fill:"#1E1B4B",stroke:"#6366F1",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"28",fill:"#A5B4FC",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"NDARRAY METADATA HEADER"}),e.jsx("line",{x1:"20",y1:"38",x2:"360",y2:"38",stroke:"#4338CA",strokeWidth:"1"}),e.jsxs("text",{x:"25",y:"60",fill:"#E2E8F0",fontSize:"12",fontFamily:"monospace",children:["arr.data    → ",e.jsx("tspan",{fill:"#38BDF8",children:"0x7ffee4b1a0 (Pointer)"})]}),e.jsxs("text",{x:"25",y:"80",fill:"#E2E8F0",fontSize:"12",fontFamily:"monospace",children:["arr.shape   → ",e.jsx("tspan",{fill:"#4ADE80",children:"(3, 4)"})," [rows, cols]"]}),e.jsxs("text",{x:"25",y:"100",fill:"#E2E8F0",fontSize:"12",fontFamily:"monospace",children:["arr.strides → ",e.jsx("tspan",{fill:"#FBBF24",children:"(32, 8)"})," [bytes to jump]"]}),e.jsxs("text",{x:"25",y:"120",fill:"#E2E8F0",fontSize:"12",fontFamily:"monospace",children:["arr.dtype   → ",e.jsx("tspan",{fill:"#F472B6",children:"float64"})," (8 bytes/elem)"]}),e.jsxs("text",{x:"25",y:"140",fill:"#E2E8F0",fontSize:"12",fontFamily:"monospace",children:["arr.flags   → ",e.jsx("tspan",{fill:"#2DD4BF",children:"C_CONTIGUOUS, OWNDATA"})]})]}),e.jsx("path",{d:"M 400 200 L 400 240",stroke:"#6366F1",strokeWidth:"2",strokeDasharray:"3 3"}),e.jsx("polygon",{points:"400,245 396,237 404,237",fill:"#6366F1"}),e.jsx("text",{x:"410",y:"225",fill:"#A5B4FC",fontSize:"10",fontFamily:"monospace",children:"Points directly to flat buffer"}),e.jsxs("g",{transform:"translate(40, 255)",children:[e.jsx("text",{x:"0",y:"0",fill:"#34D399",fontSize:"14",fontWeight:"bold",fontFamily:"monospace",children:"PHYSICAL 1D C-CONTIGUOUS MEMORY (RAM): 12 Elements × 8 Bytes = 96 Bytes"}),e.jsx("text",{x:"0",y:"18",fill:"#64748B",fontSize:"11",fontFamily:"sans-serif",children:"Row 0 (blue) followed immediately in RAM by Row 1 (green) and Row 2 (amber)"}),[72,85,61,90,88,76,95,70,55,65,72,80].map((s,c)=>{const a=c*58,l=c<4,y=c>=4&&c<8,b=l?"#1E293B":y?"#0F2942":"#1B2A38",n=l?"#38BDF8":y?"#10B981":"#F59E0B";return e.jsxs("g",{children:[e.jsx("rect",{x:a,y:"30",width:"54",height:"50",rx:"6",fill:b,stroke:n,strokeWidth:"1.5"}),e.jsx("text",{x:a+27,y:"55",fill:"#FFFFFF",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:s}),e.jsxs("text",{x:a+27,y:"72",fill:"#94A3B8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:["+",c*8,"B"]})]},c)})]})]})}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("h3",{className:"font-bold text-white text-base",children:["Interactive Axis Inspector: ",e.jsxs("code",{className:"text-cyan-400",children:["np.sum(marks, axis=",x===null?"None":x,")"]})]}),e.jsx("div",{className:"flex gap-2",children:[{id:0,label:"Axis 0 (Collapse Rows ↓)"},{id:1,label:"Axis 1 (Collapse Cols →)"},{id:null,label:"axis=None (All Elements)"}].map(s=>e.jsx("button",{onClick:()=>N(s.id),className:`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${x===s.id?"bg-indigo-600 text-white shadow-md shadow-indigo-600/40":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:s.label},String(s.id)))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono bg-slate-900/80 p-4 rounded-lg border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Matrix Input:"}),e.jsx("pre",{className:"text-slate-300",children:`[[72, 85, 61, 90],  # Sachin (Barrackpore)
 [88, 76, 95, 70],  # Mahima (Shyamnagar)
 [55, 65, 72, 80]]  # Susmita (Ichapur)`})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Calculation & Result:"}),x===0&&e.jsxs("div",{className:"space-y-1 text-emerald-300",children:[e.jsx("p",{children:"Column-wise totals (Subject totals across all students):"}),e.jsx("p",{className:"text-sm font-bold text-white bg-slate-950 p-2 rounded border border-emerald-500/40",children:"np.sum(marks, axis=0) = [215, 226, 228, 240]"}),e.jsx("p",{className:"text-slate-400 text-[11px]",children:"Output shape: (4,) — reduced axis 0 from (3, 4)"})]}),x===1&&e.jsxs("div",{className:"space-y-1 text-cyan-300",children:[e.jsx("p",{children:"Row-wise totals (Total marks for each student):"}),e.jsx("p",{className:"text-sm font-bold text-white bg-slate-950 p-2 rounded border border-cyan-500/40",children:"np.sum(marks, axis=1) = [308, 329, 272]"}),e.jsx("p",{className:"text-slate-400 text-[11px]",children:"Output shape: (3,) — reduced axis 1 from (3, 4)"})]}),x===null&&e.jsxs("div",{className:"space-y-1 text-amber-300",children:[e.jsx("p",{children:"Grand total across the entire 2D matrix:"}),e.jsx("p",{className:"text-sm font-bold text-white bg-slate-950 p-2 rounded border border-amber-500/40",children:"np.sum(marks, axis=None) = 909"}),e.jsx("p",{className:"text-slate-400 text-[11px]",children:"Output: scalar float (all 12 elements summed)"})]})]})]})]})]})]}),r==="anatomy"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Anatomy of the ndarray Object"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Essential attributes inspected in every data science session"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/60 text-xs uppercase font-mono text-slate-400",children:[e.jsx("th",{className:"p-3",children:"Attribute"}),e.jsx("th",{className:"p-3",children:"Return Type"}),e.jsx("th",{className:"p-3",children:"Example Value"}),e.jsx("th",{className:"p-3",children:"Technical Description"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 font-mono text-xs sm:text-sm",children:re.map((s,c)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:s.attr}),e.jsx("td",{className:"p-3 text-purple-300",children:s.type}),e.jsx("td",{className:"p-3 text-amber-300",children:s.example}),e.jsx("td",{className:"p-3 font-sans text-xs sm:text-sm text-slate-300",children:s.desc})]},c))})]})})]}),r==="dimensions"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Dimensional Hierarchy (1D to 4D)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"From 1D vectors to 4D tensor batches used in Deep Learning"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:ie.map((s,c)=>e.jsxs("div",{className:`p-5 rounded-xl border ${s.color} space-y-3`,children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-white text-base",children:s.rank}),e.jsxs("span",{className:`px-2.5 py-0.5 text-xs font-mono font-bold rounded-full border ${s.badge}`,children:["ndim = ",s.ndim]})]}),e.jsxs("p",{className:"text-xs font-mono bg-slate-950 p-2 rounded border border-slate-800 text-slate-200",children:["shape = ",e.jsx("strong",{className:"text-white",children:s.shape})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("strong",{className:"text-slate-100",children:"Analogy:"})," ",s.analogy]}),e.jsxs("p",{className:"text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-200",children:"ML Application:"})," ",s.mlUse]})]},c))})]}),r==="memory"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"C-Order Memory Layout & Strides Math"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Why Transpose is an instantaneous O(1) operation"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:"C-Contiguous (Row-Major) vs Fortran (Col-Major)"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["In C-order (NumPy's default), items in the last axis (columns) are adjacent in RAM. Moving to the next column takes 1 itemsize step. Moving to the next row jumps by ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"N_cols × itemsize"})," bytes."]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{className:"text-slate-400",children:"# Check continuity flags"}),e.jsx("p",{children:"arr = np.array([[1, 2], [3, 4]], dtype=np.int32)"}),e.jsx("p",{className:"text-emerald-400",children:"arr.flags['C_CONTIGUOUS'] # True"}),e.jsx("p",{className:"text-rose-400",children:"arr.flags['F_CONTIGUOUS'] # False"}),e.jsx("p",{className:"text-cyan-400",children:"arr.strides # (8, 4) bytes"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-300 text-base",children:["Why Transpose ",e.jsx("code",{className:"text-white font-mono",children:"arr.T"})," is 0.000 ms"]}),e.jsx("p",{className:"text-sm text-slate-300",children:"When you transpose a 1,000,000 × 1,000,000 matrix in NumPy, zero bytes of numeric data are moved or copied. NumPy simply swaps the shape tuple and swaps the strides tuple!"}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{className:"text-slate-400",children:"# Original array shape (3, 4), strides (32, 8)"}),e.jsx("p",{children:"t = arr.T  # Transposed view"}),e.jsx("p",{className:"text-amber-400",children:"t.shape   # (4, 3) <-- swapped"}),e.jsx("p",{className:"text-purple-400",children:"t.strides # (8, 32) <-- swapped"}),e.jsx("p",{className:"text-emerald-400",children:"t.base is arr # True (zero copy view)"})]})]})]})]}),r==="views"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Views vs Copies Mechanics"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"The single most common source of data mutation bugs in Python ML"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-amber-900/40 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-amber-400 uppercase tracking-wider",children:"A. Array Slice = VIEW"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Basic slicing (",e.jsx("code",{className:"text-amber-300 font-mono",children:"arr[1:4]"}),") creates a lightweight metadata wrapper pointing to the ",e.jsx("strong",{children:"exact same RAM buffer"}),". Mutating an element inside a view modifies the original array!"]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"orig = np.array([10, 20, 30])"}),e.jsx("p",{children:"v = orig[1:]       # View"}),e.jsx("p",{children:"v[0] = 999         # Mutating view"}),e.jsx("p",{className:"text-rose-400",children:"print(orig) # [10, 999, 30] MUTATED!"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider",children:"B. Explicit Copy = .copy()"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Calling ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"arr[1:4].copy()"})," allocates a completely separate memory block in RAM. Changes made to the copy have zero effect on the parent array."]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"orig = np.array([10, 20, 30])"}),e.jsx("p",{children:"c = orig[1:].copy() # Independent Copy"}),e.jsx("p",{children:"c[0] = 999          # Mutating copy"}),e.jsx("p",{className:"text-emerald-400",children:"print(orig) # [10, 20, 30] SAFE!"})]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsx("h3",{className:"font-bold text-white text-sm sm:text-base",children:"Interactive View Mutation Sandbox:"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-4",children:[e.jsx("button",{onClick:h,className:"px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow-md",children:"Execute: view[0] = 999"}),e.jsx("button",{onClick:_,className:"px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-all cursor-pointer border border-slate-700",children:"Reset Array"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-900 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Original Array in Memory:"}),e.jsxs("span",{className:`text-base font-bold ${o.isViewMutated?"text-rose-400":"text-emerald-400"}`,children:["[",o.original.join(", "),"]"]}),o.isViewMutated&&e.jsx("span",{className:"block text-[11px] text-rose-300 mt-1",children:"⚠️ Notice: original[1] changed from 20 to 999 because view shared memory!"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"View Slice (orig[1:4]):"}),e.jsxs("span",{className:"text-base font-bold text-amber-300",children:["[",o.original.slice(1,4).join(", "),"]"]}),e.jsxs("span",{className:"block text-[11px] text-slate-400 mt-1",children:["view.base is orig: ",e.jsx("strong",{className:"text-cyan-300",children:"True"})]})]})]})]})]}),r==="comparison"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Python List vs NumPy ndarray Comparison"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Architectural differences in memory, speed, and execution"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/60 text-xs uppercase font-mono text-slate-400",children:[e.jsx("th",{className:"p-3",children:"Feature"}),e.jsx("th",{className:"p-3 text-rose-300",children:"Python Builtin List"}),e.jsx("th",{className:"p-3 text-emerald-300",children:"NumPy ndarray"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"Verdict"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 text-xs sm:text-sm",children:oe.map((s,c)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:"p-3 font-bold text-white font-mono",children:s.aspect}),e.jsx("td",{className:"p-3 text-slate-300",children:s.pyList}),e.jsx("td",{className:"p-3 text-slate-200",children:s.npArray}),e.jsx("td",{className:"p-3 font-semibold text-emerald-400",children:s.winner})]},c))})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect ndarray memory pointers, core attributes, or tensor representations"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:M.map(s=>e.jsxs("button",{onClick:()=>i(s.id),className:`p-3 rounded-xl border text-left transition-all ${t===s.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${t===s.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:s.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:s.title})]},s.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:f.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:f.summary})]})}),e.jsx(P,{fileModule:f.code,title:f.fileName})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Best Practices"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Avoid these beginner and intermediate ndarray traps"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 1: Unintended View Mutation"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Slicing an array and modifying it mutates the parent training set."}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# BAD:"})," sub = X[:, 0:2]; sub[0] = 0",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# GOOD:"})," sub = X[:, 0:2].copy(); sub[0] = 0"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 2: Shape (N,) vs (N, 1) in ML Models"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Passing a 1D vector of shape ",e.jsx("code",{className:"text-amber-300",children:"(N,)"})," as feature matrix X into Scikit-learn throws a ValueError."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# BAD:"})," model.fit(x_1d, y) # shape (100,)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# GOOD:"})," model.fit(x_1d.reshape(-1, 1), y) # shape (100, 1)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 3: Chained Indexing Performance Trap"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr[i][j]"})," creates an unnecessary intermediate 1D slice object per access."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# SLOW:"})," val = arr[5][10]",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# FAST (Idiomatic):"})," val = arr[5, 10]"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 4: Implicit String Upcasting"}),e.jsx("p",{className:"text-xs text-slate-300",children:"If a single string is accidentally added to a numeric list during array creation, NumPy converts the entire array to string dtype."}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# BAD:"}),' arr = np.array([1, 2, "3"]) # dtype <U21',e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# GOOD:"}),' arr = np.array([1, 2, "3"], dtype=np.float64)']})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Think About This... (Interactive Concept Checks)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Test your mental model of ndarray memory and dimensions"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{id:1,q:"If an array has shape (4, 5, 6), what is its arr.ndim and arr.size?",a:"ndim = 3 (number of dimensions in tuple). size = 4 × 5 × 6 = 120 total elements."},{id:2,q:"Why does arr.ravel() run faster and use less RAM than arr.flatten()?",a:"ravel() returns a zero-copy View if memory is contiguous. flatten() always allocates a brand new copy."},{id:3,q:"What are the strides for a (3, 4) array of float32 (4 bytes each)?",a:"strides = (16, 4). Each element is 4 bytes, so advancing 1 column = 4B, advancing 1 row (4 items) = 16B."}].map(s=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsx("p",{className:"text-xs font-semibold text-slate-200",children:s.q}),e.jsx("div",{children:m===s.id?e.jsx("div",{className:"p-2.5 rounded bg-indigo-950/40 border border-indigo-700/50 text-xs text-indigo-200 mt-2",children:s.a}):e.jsx("button",{onClick:()=>v(s.id),className:"w-full py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded transition-all cursor-pointer border border-slate-700",children:"Reveal Answer"})})]},s.id))})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(S,{title:"NumPy ndarray Concept — Frequently Asked Questions",questions:se})}),e.jsx("section",{className:"space-y-4",children:e.jsx(A,{content:ae,title:"NumPy ndarray Concept Quick Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 2 Note",downloadFileName:"numpy_ndarray_concept_note.txt"})}),e.jsx(k,{note:"Remember in our Barrackpore lab sessions: Sachin, Mahima, and Susmita often ask why a slice modified in one function alters the dataset in another. Slices are Views, not Copies! Always use .copy() when you intend to create an independent snapshot of your feature matrix before preprocessing. — Sukanta Hui"})]})},Ie=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})),de=`"""\r
================================================================================\r
Topic 3 - Script 01: Basic & Multi-Dimensional Array Creation from Sequences\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Creating 1D vectors from Python lists and tuples\r
- Creating 2D matrices from nested lists (e.g. Student Exam Marks)\r
- Creating 3D tensors from deeply nested sequences\r
- Inspecting dimensions (.ndim) and shapes (.shape)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_basic_creation():\r
    print("=" * 65)\r
    print("1. 1D VECTOR CREATION")\r
    print("=" * 65)\r
    # Python list of marks for Debangshu and Susmita\r
    marks_list = [88.5, 92.0, 79.5, 95.0, 84.0]\r
    vec = np.array(marks_list)\r
    print("Python List :", marks_list)\r
    print("NumPy Vector:", vec)\r
    print(f"Shape: {vec.shape}, ndim: {vec.ndim}, dtype: {vec.dtype}")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. 2D MATRIX CREATION (Tabular Student Dataset)")\r
    print("=" * 65)\r
    # 3 students x 3 exam scores (Math, Science, English)\r
    tabular_data = [\r
        [85, 90, 88],  # Debangshu\r
        [92, 94, 91],  # Susmita\r
        [78, 82, 80]   # Swadeep\r
    ]\r
    mat = np.array(tabular_data)\r
    print("2D Matrix:\\n", mat)\r
    print(f"Shape: {mat.shape} (rows, cols), ndim: {mat.ndim}")\r
\r
    print("\\n" + "=" * 65)\r
    print("3. 3D TENSOR CREATION (2 Batches of 2 Students x 2 Subjects)")\r
    print("=" * 65)\r
    nested_3d = [\r
        [[80, 85], [90, 95]],  # Batch 1 (Barrackpore Lab A)\r
        [[70, 75], [88, 92]]   # Batch 2 (Barrackpore Lab B)\r
    ]\r
    tensor = np.array(nested_3d)\r
    print("3D Tensor:\\n", tensor)\r
    print(f"Shape: {tensor.shape} (batches, students, subjects), ndim: {tensor.ndim}")\r
\r
if __name__ == "__main__":\r
    demonstrate_basic_creation()\r
`,ce=`"""\r
================================================================================\r
Topic 3 - Script 02: Explicit Data Types and Implicit Upcasting Hierarchy\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Setting dtype explicitly: dtype=np.float32, np.int8, np.bool_\r
- NumPy automatic type coercion rules: bool -> int -> float -> complex -> str\r
- The hidden string trap: Why adding "100" converts the whole numerical matrix to string\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_dtypes_and_upcasting():\r
    print("=" * 65)\r
    print("1. EXPLICIT DTYPE SPECIFICATION")\r
    print("=" * 65)\r
    \r
    # Explicit float32 (Standard for PyTorch / TensorFlow)\r
    f32_arr = np.array([1, 2, 3, 4], dtype=np.float32)\r
    print("float32 Array :", f32_arr)\r
    print("dtype         :", f32_arr.dtype, f"({f32_arr.itemsize} bytes per element)")\r
\r
    # Explicit int8 (Memory optimized labels: -128 to 127)\r
    labels = np.array([0, 1, 1, 0, 1], dtype=np.int8)\r
    print("\\nint8 Labels   :", labels)\r
    print("dtype         :", labels.dtype, f"({labels.itemsize} byte per element)")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. IMPLICIT UPCASTING (MIXED NUMERIC TYPES)")\r
    print("=" * 65)\r
    # Mixing integer and float -> automatically promotes all to float64\r
    mixed_num = np.array([10, 20.5, 30])\r
    print("Input: [10, 20.5, 30]")\r
    print("Result dtype:", mixed_num.dtype)\r
    print("Result Array:", mixed_num)\r
\r
    print("\\n" + "=" * 65)\r
    print("3. THE STRING TRAP: ACCIDENTAL UPCASTING")\r
    print("=" * 65)\r
    # If Sachin passes a single string by mistake:\r
    mixed_str = np.array([10, 20, "30"])\r
    print("Input: [10, 20, '30']")\r
    print("Result dtype:", mixed_str.dtype)\r
    print("Result Array:", mixed_str)\r
    print("WARNING: String arrays cannot undergo mathematical vectorization!")\r
\r
if __name__ == "__main__":\r
    demonstrate_dtypes_and_upcasting()\r
`,pe=`"""\r
================================================================================\r
Topic 3 - Script 03: The copy Parameter and Buffer Protocol\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The \`copy\` parameter in \`np.array(source, copy=True/False)\`\r
- Zero-copy view creation vs defensive copying\r
- \`np.asarray()\` as an efficient alternative that avoids unnecessary memory copies\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_copy_semantics():\r
    print("=" * 65)\r
    print("DEMO: np.array(arr, copy=True) vs np.asarray(arr)")\r
    print("=" * 65)\r
\r
    original = np.array([100, 200, 300, 400], dtype=np.int32)\r
    \r
    # Passing existing array with copy=True (Default behavior in many contexts)\r
    forced_copy = np.array(original, copy=True)\r
    \r
    # Passing existing array to np.asarray (Reuses buffer if dtype matches)\r
    reused_view = np.asarray(original)\r
\r
    print("Original memory address   :", hex(original.ctypes.data))\r
    print("Forced copy address       :", hex(forced_copy.ctypes.data), "(Different -> New Allocation)")\r
    print("asarray address           :", hex(reused_view.ctypes.data), "(Identical -> Zero-Copy)")\r
\r
    # Modifying original\r
    original[0] = 999\r
    print("\\nAfter mutating original[0] = 999:")\r
    print("Original Array :", original)\r
    print("Forced Copy    :", forced_copy, " (Unchanged!)")\r
    print("asarray View   :", reused_view, " (Mutated because it shares buffer!)")\r
\r
if __name__ == "__main__":\r
    demonstrate_copy_semantics()\r
`,me=`"""\r
================================================================================\r
Topic 3 - Script 04: The Ragged Nested Sequence Pitfall & ML Zero-Padding\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Why creating arrays from lists of uneven lengths is deprecated (ValueError / Object array)\r
- The Rectangular Matrix Requirement of ndarrays\r
- Standard ML Preprocessing Solution: Zero-Padding sequences to equal length\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ragged_and_padding():\r
    print("=" * 65)\r
    print("1. THE PITFALL: INHOMOGENEOUS (RAGGED) LISTS")\r
    print("=" * 65)\r
    \r
    # 3 sentences with different token counts: [3 tokens, 2 tokens, 4 tokens]\r
    ragged_tokens = [\r
        [101, 2045, 102],       # Len 3\r
        [101, 102],             # Len 2\r
        [101, 7592, 2023, 102]  # Len 4\r
    ]\r
    print("Uneven sequence inputs:", ragged_tokens)\r
    print("Passing uneven sequences to np.array() causes deprecation warnings or ValueError.")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. ML BEST PRACTICE: PADDING TO UNIFORM RECTANGULAR SHAPE")\r
    print("=" * 65)\r
    \r
    max_len = max(len(seq) for seq in ragged_tokens)\r
    pad_value = 0 # 0 is standard PAD token index\r
    \r
    padded_matrix = np.full((len(ragged_tokens), max_len), fill_value=pad_value, dtype=np.int32)\r
    for i, seq in enumerate(ragged_tokens):\r
        padded_matrix[i, :len(seq)] = seq\r
\r
    print(f"Padded Uniform Matrix (Shape {padded_matrix.shape}):\\n", padded_matrix)\r
    print("\\nNow this rectangular matrix can be passed directly to Neural Networks / Scikit-learn!")\r
\r
if __name__ == "__main__":\r
    demonstrate_ragged_and_padding()\r
`,xe=`\uFEFF========================================================\r
NUMPY ESSENTIALS — TOPIC 3: CREATING ARRAYS WITH np.array()\r
Coder & AccoTax | Sukanta Hui | Barrackpore\r
========================================================\r
\r
np.array() is the primary constructor for ndarrays.\r
It converts Python lists, tuples, or other sequences into ndarrays.\r
\r
SYNTAX:\r
  np.array(object, dtype=None, copy=True, order='K', ndmin=0)\r
\r
  object : Input data (list, tuple, nested list, another array)\r
  dtype  : Optional. Desired data type. Inferred if not given.\r
  copy   : If True (default), always copy the data.\r
  ndmin  : Minimum number of dimensions for the result.\r
\r
CREATING 1D, 2D, 3D ARRAYS:\r
  arr1d = np.array([1, 2, 3, 4, 5])\r
  arr2d = np.array([[1, 2, 3], [4, 5, 6]])\r
  arr3d = np.array([[[1,2],[3,4]], [[5,6],[7,8]]])\r
\r
EXPLICIT DTYPE:\r
  np.array([1, 2, 3], dtype=np.float32)   # forces float32\r
  np.array([1.1, 2.2], dtype=np.int32)    # truncates to int\r
\r
TYPE INFERENCE:\r
  np.array([1, 2, 3])     → dtype=int64\r
  np.array([1.0, 2.0])    → dtype=float64\r
  np.array([True, False]) → dtype=bool\r
  np.array([1, 'two'])    → dtype=object  (mixed! avoid)\r
\r
NESTED LISTS → 2D ARRAYS:\r
  marks = np.array([[72, 85, 61], [90, 45, 78]])\r
  # shape (2, 3) — 2 rows, 3 columns\r
\r
COMMON MISTAKES:\r
  np.array(1, 2, 3)       → TypeError (pass a list!)\r
  np.array([1, 2, "3"])   → dtype=object (mixed types)\r
\r
QUICK REVISION:\r
  □ np.array([...]) is the primary array constructor\r
  □ Always pass a list (or list-of-lists), not separate arguments\r
  □ Specify dtype= explicitly for large ML arrays\r
  □ Mixed types → dtype=object → slow!\r
  □ Nested lists → 2D array; nested further → 3D array\r
`,he=[{question:"What is the primary function of np.array() in NumPy?",shortAnswer:"It converts Python sequences (lists, tuples, nested iterables) into a homogeneous NumPy ndarray.",explanation:"np.array() is the core array constructor function. It parses the input sequence, deduces the number of dimensions, determines the common data type, allocates a contiguous C memory block, and returns an ndarray instance.",hint:"It converts Python iterables into ndarrays.",level:"basic",codeExample:`import numpy as np
arr = np.array([10, 20, 30])
print(type(arr))  # <class 'numpy.ndarray'>`},{question:"What is the full function signature of np.array()?",shortAnswer:"np.array(object, dtype=None, copy=True, order='K', subok=False, ndmin=0)",explanation:"The signature takes the input data object, optional explicit data type (dtype), whether to force a memory copy (copy), memory layout order ('C', 'F', 'A', 'K'), sub-class preservation flag (subok), and minimum dimensions (ndmin).",hint:"Key arguments are object, dtype, copy, order, and ndmin.",level:"intermediate",codeExample:`import numpy as np
arr = np.array([1, 2, 3], dtype=np.float32, copy=True, ndmin=2)`},{question:"What happens if you run np.array(1, 2, 3) without enclosing brackets?",shortAnswer:"It raises a TypeError because 2 and 3 are interpreted as dtype and copy parameters.",explanation:"np.array expects a single iterable object as its first argument. Calling np.array(1, 2, 3) passes 1 as the object, 2 as the dtype argument (which is invalid), and 3 as the copy flag, causing a TypeError.",hint:"Always enclose elements in square brackets [ ] or parentheses ( ).",level:"basic",codeExample:`# BAD — throws TypeError:
# np.array(1, 2, 3)

# GOOD:
arr = np.array([1, 2, 3])`},{question:"How does NumPy infer the dimensionality (ndim and shape) from nested Python lists?",shortAnswer:"By inspecting the depth and length of each nested list level.",explanation:"A single list [1, 2, 3] creates a 1D array of shape (3,). A list of lists [[1, 2], [3, 4]] has 2 levels of nesting, producing a 2D matrix of shape (2, 2). A list of lists of lists creates a 3D tensor of shape (P, M, N).",hint:"Depth of nesting = ndim; lengths of nested lists = shape tuple.",level:"basic",codeExample:`import numpy as np
mat = np.array([[10, 20, 30], [40, 50, 60]])
print(mat.ndim)   # 2
print(mat.shape)  # (2, 3)`},{question:"What happens when you create an array from a ragged nested list with uneven lengths?",shortAnswer:"NumPy raises a ValueError (or creates an array with dtype=object and a deprecation warning).",explanation:"In modern NumPy (v1.24+), passing ragged nested lists like [[1, 2], [3, 4, 5]] raises a ValueError: setting an array element with a sequence. Creating inhomogeneous object arrays is deprecated because it defeats SIMD memory layout.",hint:"Ragged lists cannot form a rectangular contiguous grid.",level:"intermediate",codeExample:`# In modern NumPy, nested sub-lists must all have identical lengths:
# arr = np.array([[1, 2], [3, 4, 5]])  # -> ValueError`},{question:"How does the explicit dtype parameter work in np.array([1, 2, 3], dtype=np.float32)?",shortAnswer:"It forces NumPy to store elements as the specified data type rather than inferring the default.",explanation:"Without dtype, Python integers default to int64 (or int32 on 32-bit systems). Setting dtype=np.float32 explicitly casts the integer inputs to 32-bit single-precision floating point numbers, cutting RAM consumption by 50%.",hint:"dtype overrides automatic type inference.",level:"basic",codeExample:`import numpy as np
arr = np.array([1, 2, 3], dtype=np.float32)
print(arr.dtype)     # float32
print(arr.itemsize)  # 4 bytes per number`},{question:"What is NumPy's automatic type coercion (upcasting) rule when mixing data types?",shortAnswer:"Elements are promoted to the lowest common supertype that preserves all values without data loss.",explanation:"The upcasting hierarchy follows: bool -> int -> float -> complex -> string / object. If you mix int and float, ints are upcast to float64. If you mix float and string, all elements become Unicode strings.",hint:"Numeric items upcast to float; strings force the entire array to string dtype.",level:"basic",codeExample:`import numpy as np
a = np.array([1, 2, 3.5])        # float64
b = np.array([1, 3.5, 'Kolkata']) # '<U32' Unicode string
print(a.dtype, b.dtype)`},{question:"What is the purpose of the ndmin parameter in np.array(data, ndmin=2)?",shortAnswer:"It specifies the minimum number of dimensions the returned array must have.",explanation:"If you pass a 1D vector [1, 2, 3] with ndmin=2, NumPy prepends dimensions of size 1 to ensure ndim >= 2, returning an array of shape (1, 3). This is essential for Scikit-learn which requires 2D feature matrices.",hint:"ndmin guarantees a minimum dimension count (e.g. at least 2D).",level:"intermediate",codeExample:`import numpy as np
v = [10, 20, 30]
arr2d = np.array(v, ndmin=2)
print(arr2d.shape)  # (1, 3) instead of (3,)`},{question:"What is the difference between copy=True and copy=False in np.array()?",shortAnswer:"copy=True always forces a new memory allocation; copy=False reuses existing ndarray memory if possible.",explanation:"When the input object is already a NumPy ndarray with the requested dtype and order, copy=False avoids copying and returns the same array. If copy=True (the default), a new independent memory buffer is always allocated.",hint:"copy=False enables zero-copy memory reuse when inputs are already ndarrays.",level:"intermediate",codeExample:`import numpy as np
x = np.array([1, 2, 3])
y = np.array(x, copy=False)
print(y is x)  # True (reused memory)`},{question:"What is the difference between np.array() and np.asarray()?",shortAnswer:"np.asarray() does not copy if input is already an ndarray matching dtype and order; np.array() copies by default.",explanation:"np.asarray(a) is equivalent to np.array(a, copy=False). It is preferred in utility functions and library code to prevent redundant memory copying when users pass data that is already an ndarray.",hint:"asarray is equivalent to np.array(..., copy=False).",level:"intermediate",codeExample:`import numpy as np
x = np.array([1.0, 2.0])
y = np.asarray(x)        # Zero copy
z = np.array(x)          # Allocates new copy
print(y is x)            # True
print(z is x)            # False`},{question:"What does the order parameter ('C' vs 'F') specify in np.array()?",shortAnswer:"Memory layout order: 'C' for row-major (C-style), 'F' for column-major (Fortran-style).",explanation:"order='C' stores rows consecutively in RAM (default in Python). order='F' stores columns consecutively in RAM (standard in MATLAB/R/Fortran). order='A' preserves Fortran order if input is Fortran, otherwise C.",hint:"C = row-major, F = column-major.",level:"advanced",codeExample:`import numpy as np
mat_c = np.array([[1, 2], [3, 4]], order='C')
mat_f = np.array([[1, 2], [3, 4]], order='F')
print(mat_c.flags['C_CONTIGUOUS'])  # True
print(mat_f.flags['F_CONTIGUOUS'])  # True`},{question:"How do you create a 3D array representing a 100x100 RGB color image using np.array()?",shortAnswer:"Pass a nested list with 3 levels: (Height, Width, Channels=3) with dtype=np.uint8.",explanation:"An RGB image is a 3D tensor of shape (H, W, 3). Each pixel consists of 3 channels [R, G, B] with integer values from 0 to 255, represented by np.uint8 (unsigned 8-bit integer, 1 byte per channel).",hint:"RGB image dimensions: Height × Width × 3 color channels.",level:"intermediate",codeExample:`import numpy as np
# 2x2 RGB image
pixels = np.array([
    [[255, 0, 0], [0, 255, 0]],
    [[0, 0, 255], [255, 255, 255]]
], dtype=np.uint8)
print(pixels.shape)  # (2, 2, 3)`},{question:"Can you create an ndarray from a Python tuple or range generator?",shortAnswer:"Yes, np.array() accepts any valid Python iterable including tuples and range() objects.",explanation:"np.array(range(10)) or np.array((1, 2, 3)) works seamlessly. For range generators, np.arange() is more direct and faster, but np.array() converts any general iterable successfully.",hint:"Any iterable sequence can be passed to np.array().",level:"basic",codeExample:`import numpy as np
arr_tuple = np.array((10, 20, 30))
arr_range = np.array(range(5))
print(arr_tuple)  # [10 20 30]
print(arr_range)  # [0 1 2 3 4]`},{question:"What happens when you pass float numbers to np.array([1.9, 2.7, 3.2], dtype=np.int32)?",shortAnswer:"The floats are truncated (not rounded) towards zero into integers: [1, 2, 3].",explanation:"When casting floating point values to integers in NumPy, truncation occurs — the fractional component is discarded. If rounding is desired, call np.round() before creating or casting the array.",hint:"Float to int conversion truncates decimal digits without rounding.",level:"intermediate",codeExample:`import numpy as np
arr = np.array([1.9, 2.7, 3.2], dtype=np.int32)
print(arr)  # array([1, 2, 3], dtype=int32)`},{question:"Why is np.float32 often preferred over np.float64 when training Deep Learning models?",shortAnswer:"float32 uses half the RAM (4 bytes vs 8 bytes) and runs significantly faster on modern GPUs/TPUs.",explanation:"Deep learning models require millions or billions of parameters. Using float32 halves GPU VRAM bandwidth requirements and matches tensor core precision hardware, while float64 is typically reserved for scientific precision calculations.",hint:"float32 consumes 4 bytes; float64 consumes 8 bytes.",level:"intermediate",codeExample:`import numpy as np
x32 = np.array([1.0, 2.0, 3.0], dtype=np.float32)
x64 = np.array([1.0, 2.0, 3.0], dtype=np.float64)
print(x32.nbytes, 'bytes vs', x64.nbytes, 'bytes')`},{question:"What is the subok parameter in np.array()?",shortAnswer:"If True, subclasses of ndarray (like np.matrix or masked arrays) are preserved; if False, returns base ndarray.",explanation:"subok stands for 'subclasses OK'. When subok=False (default), np.array() always converts subclasses back to a standard base ndarray. When subok=True, if the input is a subclass of ndarray, that subclass type is maintained.",hint:"subok controls subclass inheritance preservation.",level:"advanced",codeExample:`import numpy as np
mat = np.asmatrix([1, 2, 3])
arr_base = np.array(mat, subok=False)  # returns ndarray
arr_sub  = np.array(mat, subok=True)   # preserves matrix subclass
print(type(arr_base), type(arr_sub))`},{question:"How do you create an array of booleans from a list of integers using np.array()?",shortAnswer:"Pass dtype=np.bool_ (or dtype=bool). 0 becomes False, non-zero becomes True.",explanation:"NumPy follows standard truthiness rules when casting to boolean: integer 0 becomes False, and any non-zero integer (positive or negative) becomes True.",hint:"0 is False, all non-zero values become True.",level:"basic",codeExample:`import numpy as np
bools = np.array([0, 1, -5, 0, 100], dtype=np.bool_)
print(bools)  # [False  True  True False  True]`},{question:"Why is creating an ndarray with dtype=object generally discouraged in Machine Learning?",shortAnswer:"Object arrays store pointers to Python heap objects, losing contiguous C memory and SIMD speed benefits.",explanation:"An array with dtype=object behaves like a Python list wrapped in an ndarray container. It cannot be passed to CUDA GPU accelerators or compiled BLAS/LAPACK routines, resulting in slow interpreted loops.",hint:"Object arrays cannot use C vectorized SIMD instructions.",level:"intermediate",codeExample:`import numpy as np
# AVOID in ML pipelines:
bad_arr = np.array([1, 'two', [3, 4]], dtype=object)
print(bad_arr.dtype)  # object (slow!)`},{question:"How can you convert a Pandas Series or DataFrame to a NumPy ndarray?",shortAnswer:"Use np.array(df) or df.to_numpy() (recommended).",explanation:"Pandas DataFrames and Series are built on top of NumPy arrays. Calling np.array(df) or df.to_numpy() extracts the underlying 2D ndarray feature matrix for model training.",hint:"df.to_numpy() or np.array(df) converts tabular data to ndarray.",level:"basic",codeExample:`import pandas as pd, numpy as np
df = pd.DataFrame({'age': [21, 22], 'marks': [85, 90]})
X = np.array(df)  # or df.to_numpy()
print(type(X), X.shape)  # <class 'numpy.ndarray'> (2, 2)`},{question:"What is the return type of np.array(5)?",shortAnswer:"A 0-dimensional ndarray (scalar array) of shape () with ndim=0.",explanation:"Passing a single numeric scalar into np.array() produces a 0D array. It has ndim=0, shape=(), and size=1. You can extract the raw Python scalar using arr.item().",hint:"Scalars create 0-dimensional arrays with empty shape ().",level:"basic",codeExample:`import numpy as np
s = np.array(42)
print(s.shape)   # ()
print(s.ndim)    # 0
print(s.item())  # 42`},{question:"How do you specify endianness when defining dtype in np.array()?",shortAnswer:"Prefix with '<' for little-endian or '>' for big-endian (e.g., dtype='<i4').",explanation:"NumPy supports explicit byte ordering. '<i4' indicates a 32-bit signed integer in little-endian format (standard on x86/ARM Intel/AMD CPUs), while '>i4' indicates big-endian format.",hint:"< = little-endian, > = big-endian.",level:"advanced",codeExample:`import numpy as np
arr_le = np.array([1, 2, 3], dtype='<i4')  # little-endian int32
arr_be = np.array([1, 2, 3], dtype='>i4')  # big-endian int32
print(arr_le.dtype, arr_be.dtype)`},{question:"What happens if an integer in a list exceeds the capacity of the specified integer dtype?",shortAnswer:"Integer overflow occurs (values wrap around or raise an OverflowError depending on platform).",explanation:"For example, np.int8 can only represent values from -128 to 127. If you pass np.array([130], dtype=np.int8), the value wraps around modulo 256 to -126 (or raises an error in strict conversion modes).",hint:"Values exceeding dtype capacity wrap around due to binary overflow.",level:"intermediate",codeExample:`import numpy as np
arr = np.array([127, 128], dtype=np.int8)
print(arr)  # array([ 127, -128], dtype=int8) -> Wrapped around!`},{question:"How does np.array() handle nested sequences of tuples vs lists?",shortAnswer:"Tuples and lists are treated identically as dimension delimiters.",explanation:"np.array([(1, 2), (3, 4)]) produces the exact same 2D ndarray of shape (2, 2) as np.array([[1, 2], [3, 4]]). NumPy treats all Python sequences uniformly when constructing array dimensions.",hint:"Tuples and lists construct dimensions identically.",level:"basic",codeExample:`import numpy as np
a = np.array([(1, 2), (3, 4)])
b = np.array([[1, 2], [3, 4]])
print(np.array_equal(a, b))  # True`},{question:"What is the difference between passing a Python list of strings vs list of numbers to np.array()?",shortAnswer:"Numbers produce numeric dtypes (int64/float64); strings produce fixed-width Unicode dtypes (<U_len).",explanation:"When given strings ['Sachin', 'Mahima', 'Barrackpore'], NumPy calculates the maximum string length (e.g. 11 characters for 'Barrackpore') and assigns a fixed-width Unicode dtype like '<U11'. Every slot in RAM is allocated 11 Unicode characters (44 bytes).",hint:"String arrays have fixed-width memory allocations e.g. <U11.",level:"intermediate",codeExample:`import numpy as np
names = np.array(['Sachin', 'Mahima', 'Barrackpore'])
print(names.dtype)     # '<U11'
print(names.itemsize)  # 44 bytes (11 chars * 4 bytes/char)`},{question:"Why should you pass copy=False or use np.asarray() inside machine learning preprocessing functions?",shortAnswer:"To prevent allocating duplicate memory when callers already provide sanitized NumPy ndarrays.",explanation:"If a user passes a 10 GB feature matrix X into a scaling function, calling np.array(X, copy=True) duplicates 10 GB of RAM. Using np.asarray(X) checks if X is already an ndarray, reusing existing memory and eliminating memory leaks.",hint:"Avoid unnecessary RAM duplication in production ML pipelines.",level:"advanced",codeExample:`import numpy as np
def standardize_features(X):
    # Zero-copy if X is already ndarray
    X_arr = np.asarray(X, dtype=np.float64)
    return (X_arr - np.mean(X_arr, axis=0)) / np.std(X_arr, axis=0)`}],F=[{id:"part1",fileName:"01_basic_and_nested_array_creation.py",title:"1. 1D, 2D & 3D Sequence Instantiation",badge:"Basic & Nested",code:de,summary:"Creates 1D score vectors, 2D tabular student marks matrices, and 3D multi-batch lab tensors from nested lists and tuples."},{id:"part2",fileName:"02_explicit_dtypes_and_upcasting.py",title:"2. Explicit dtypes & Upcasting Traps",badge:"dtypes & Casting",code:ce,summary:"Demonstrates float32/int8 memory optimizations, implicit float promotion, and the dangerous accidental string upcasting trap."},{id:"part3",fileName:"03_copy_parameter_and_memory_buffers.py",title:"3. The copy Parameter & np.asarray()",badge:"copy vs asarray",code:pe,summary:"Compares defensive array copying (copy=True) with zero-copy buffer re-use via np.asarray() to avoid memory duplication."},{id:"part4",fileName:"04_ragged_nested_sequence_pitfall.py",title:"4. Ragged Sequences & ML Padding",badge:"ML Padding",code:me,summary:"Explains why inhomogeneous sequence creation is invalid and provides the standard constant-padding fix for ML inputs."}],ue=[{param:"object",type:"array_like",default:"Required",desc:"Input data sequence: list, tuple, nested list, generator, or existing array"},{param:"dtype",type:"data-type, optional",default:"None (Inferred)",desc:"Explicit desired data type (e.g., np.float32, np.int64, np.uint8, np.bool_)"},{param:"copy",type:"bool, optional",default:"True",desc:"If True, always copies data. If False, reuses memory when input is already an ndarray"},{param:"order",type:"{'K', 'A', 'C', 'F'}",default:"'K'",desc:"Memory layout order: 'C' (row-major), 'F' (column-major), 'A' (any), 'K' (keep)"},{param:"subok",type:"bool, optional",default:"False",desc:"If True, subclasses like np.matrix are preserved; otherwise returns base ndarray"},{param:"ndmin",type:"int, optional",default:"0",desc:"Specifies the minimum number of dimensions the resulting array must possess"}],ye=[{level:"Level 1",type:"bool_",example:"[True, False]",bytes:"1 byte",note:"Pure truth values (0 or 1)"},{level:"Level 2",type:"int32 / int64",example:"[1, 2, 3]",bytes:"4 / 8 bytes",note:"Promotes booleans (True -> 1, False -> 0)"},{level:"Level 3",type:"float32 / float64",example:"[1, 2, 3.5]",bytes:"4 / 8 bytes",note:"Promotes integers to floating-point (1 -> 1.0)"},{level:"Level 4",type:"complex128",example:"[1, 2.5, 3+4j]",bytes:"16 bytes",note:"Promotes floats to real+imaginary complex numbers"},{level:"Level 5",type:"<U (Unicode String)",example:"[1, 2.5, 'Kolkata']",bytes:"Variable",note:"Promotes all numeric data to fixed-width string (avoid in ML!)"}],be=[{title:"1D Feature Vector",code:"np.array([75, 88, 92, 64])",shape:"(4,)",ndim:1,mlContext:"Target labels y or single student feature vector",badge:"border-blue-500/40 bg-blue-500/10 text-blue-300"},{title:"2D Tabular Matrix",code:"np.array([[75, 88, 82], [92, 95, 89]])",shape:"(2, 3)",ndim:2,mlContext:"Feature matrix X (2 samples × 3 features)",badge:"border-emerald-500/40 bg-emerald-500/10 text-emerald-300"},{title:"3D Digital Image Tensor",code:"np.array([[[255, 0, 0], [0, 255, 0]]], dtype=np.uint8)",shape:"(1, 2, 3)",ndim:3,mlContext:"RGB pixel grid (Height × Width × 3 Channels)",badge:"border-purple-500/40 bg-purple-500/10 text-purple-300"},{title:"2D Forced Matrix (ndmin=2)",code:"np.array([10, 20, 30], ndmin=2)",shape:"(1, 3)",ndim:2,mlContext:"Single-row feature sample formatted for Scikit-learn X",badge:"border-amber-500/40 bg-amber-500/10 text-amber-300"}],fe=()=>{const[r,g]=d.useState("overview"),[x,N]=d.useState(null),[m,v]=d.useState("part1"),t=F.find(a=>a.id===m)||F[0],[i,f]=d.useState("nested2d"),[o,j]=d.useState("float32"),[h,_]=d.useState(0),s=(()=>{let a="[75, 88, 92]",l="(3,)",y=1,b=3;i==="1d"?(a="[75, 88, 92, 64]",b=4,y=1,l=h===2?"(1, 4)":h===3?"(1, 1, 4)":"(4,)"):i==="nested2d"?(a="[[75, 88, 82, 90], [92, 95, 89, 94], [68, 74, 80, 85]]",b=12,y=2,l=h===3?"(1, 3, 4)":"(3, 4)"):i==="image3d"&&(a="[[[255, 0, 0], [0, 255, 0]], [[0, 0, 255], [255, 255, 0]]]",b=12,y=3,l="(2, 2, 3)");const n=o==="float64"||o==="int64"?8:o==="float32"||o==="int32"?4:1,p=b*n,u=Math.max(y,h);return{rawData:a,inferredShape:l,effectiveNdim:u,elemCount:b,bytesPerElem:n,totalBytes:p}})(),c=[{id:"overview",label:"Overview & Sandbox"},{id:"signature",label:"Function Signature & Parameters"},{id:"creation",label:"1D / 2D / 3D Creation"},{id:"dtype",label:"Dtype & Precision Control"},{id:"ndmin",label:"The ndmin Parameter"},{id:"upcasting",label:"Type Upcasting Rules"}];return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 3"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Core Constructor"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Syntax & Mechanics"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:["Creating Arrays with ",e.jsx("code",{className:"text-cyan-400 font-mono",children:"np.array()"})]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:[e.jsx("code",{className:"text-cyan-400 font-mono",children:"np.array()"})," is the fundamental constructor function used to instantiate ndarrays from Python lists, tuples, and nested sequences. Click any tab below to explore its exact parameter syntax, explicit dtype specification, dimension constraints with ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"ndmin"}),", and automatic type upcasting hierarchies."]}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:c.map(a=>e.jsx("button",{onClick:()=>g(a.id),className:`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${r===a.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400 ring-2 ring-indigo-400/30":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"}`,children:a.label},a.id))})]})]}),r==="overview"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Constructor Overview & Architecture"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"How np.array() transforms standard Python sequences into high-performance C memory"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400"}),e.jsx("h3",{className:"font-bold text-cyan-300 text-base",children:"What is np.array()?"})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:[e.jsx("code",{className:"text-indigo-300 font-mono",children:"np.array()"})," is the primary factory function in NumPy. It accepts any Python sequence or iterable object and creates a homogeneous, multi-dimensional ",e.jsx("code",{className:"text-amber-300 font-mono",children:"ndarray"})," backed by contiguous C memory."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:["Parses nested list depth to automatically deduce array rank (",e.jsx("code",{className:"text-slate-200",children:"ndim"}),")"]}),e.jsxs("li",{children:["Inspects element types to infer a common homogeneous data type (",e.jsx("code",{className:"text-slate-200",children:"dtype"}),")"]}),e.jsx("li",{children:"Allocates a contiguous block of bytes in RAM matching the exact layout requested"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400"}),e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:"Why Use np.array() in ML Workflows?"})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Machine Learning libraries like Scikit-learn, TensorFlow, and PyTorch require inputs in structured matrix formats. Converting raw datasets (CSV rows, student records, sensor feeds) via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"np.array()"})," provides:"]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Deterministic shape validation (e.g. guaranteeing 2D matrices)"}),e.jsxs("li",{children:["Memory optimization via explicit precision selection (",e.jsx("code",{className:"text-slate-200",children:"float32"})," vs ",e.jsx("code",{className:"text-slate-200",children:"float64"}),")"]}),e.jsx("li",{children:"Compatibility with compiled BLAS and LAPACK numerical linear algebra subroutines"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Visual Memory Transformation & Constructor Playground"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"How Python's fragmented heap lists are flattened into high-speed C buffers"})]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center",children:e.jsxs("svg",{className:"w-full max-w-3xl h-auto",viewBox:"0 0 800 380",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[e.jsx("rect",{width:"800",height:"380",rx:"16",fill:"#0B1120"}),e.jsx("circle",{cx:"180",cy:"180",r:"110",fill:"#EF4444",fillOpacity:"0.04"}),e.jsx("circle",{cx:"620",cy:"180",r:"110",fill:"#10B981",fillOpacity:"0.04"}),e.jsxs("g",{transform:"translate(40, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"300",rx:"12",fill:"#18181B",stroke:"#EF4444",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"28",fill:"#FCA5A5",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"PYTHON LIST: [[75, 88], [92, 95]]"}),e.jsx("line",{x1:"20",y1:"38",x2:"260",y2:"38",stroke:"#7F1D1D",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"60",fill:"#94A3B8",fontSize:"11",fontFamily:"sans-serif",children:"Outer List (Array of 2 Pointers)"}),e.jsx("rect",{x:"20",y:"70",width:"100",height:"35",rx:"6",fill:"#27272A",stroke:"#71717A"}),e.jsx("text",{x:"70",y:"92",fill:"#E4E4E7",fontSize:"11",textAnchor:"middle",fontFamily:"monospace",children:"ptr → Row 0"}),e.jsx("rect",{x:"140",y:"70",width:"100",height:"35",rx:"6",fill:"#27272A",stroke:"#71717A"}),e.jsx("text",{x:"190",y:"92",fill:"#E4E4E7",fontSize:"11",textAnchor:"middle",fontFamily:"monospace",children:"ptr → Row 1"}),e.jsx("text",{x:"20",y:"130",fill:"#94A3B8",fontSize:"11",fontFamily:"sans-serif",children:"Heap-Allocated PyLongObject Boxes (~28B each)"}),e.jsx("rect",{x:"20",y:"145",width:"110",height:"55",rx:"6",fill:"#3F3F46",stroke:"#EF4444",strokeWidth:"1"}),e.jsx("text",{x:"75",y:"168",fill:"#FFFFFF",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"Val: 75"}),e.jsx("text",{x:"75",y:"186",fill:"#FCA5A5",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"PyObject (28B)"}),e.jsx("rect",{x:"150",y:"145",width:"110",height:"55",rx:"6",fill:"#3F3F46",stroke:"#EF4444",strokeWidth:"1"}),e.jsx("text",{x:"205",y:"168",fill:"#FFFFFF",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"Val: 88"}),e.jsx("text",{x:"205",y:"186",fill:"#FCA5A5",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"PyObject (28B)"}),e.jsx("rect",{x:"20",y:"215",width:"110",height:"55",rx:"6",fill:"#3F3F46",stroke:"#EF4444",strokeWidth:"1"}),e.jsx("text",{x:"75",y:"238",fill:"#FFFFFF",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"Val: 92"}),e.jsx("text",{x:"75",y:"256",fill:"#FCA5A5",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"PyObject (28B)"}),e.jsx("rect",{x:"150",y:"215",width:"110",height:"55",rx:"6",fill:"#3F3F46",stroke:"#EF4444",strokeWidth:"1"}),e.jsx("text",{x:"205",y:"238",fill:"#FFFFFF",fontSize:"13",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"Val: 95"}),e.jsx("text",{x:"205",y:"256",fill:"#FCA5A5",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"PyObject (28B)"}),e.jsx("text",{x:"20",y:"290",fill:"#EF4444",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"Total RAM: ~160 Bytes (Pointers + Boxes)"})]}),e.jsxs("g",{transform:"translate(340, 150)",children:[e.jsx("rect",{x:"0",y:"0",width:"120",height:"60",rx:"8",fill:"#1E1B4B",stroke:"#6366F1",strokeWidth:"1.5"}),e.jsx("text",{x:"60",y:"26",fill:"#A5B4FC",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"np.array()"}),e.jsx("text",{x:"60",y:"44",fill:"#38BDF8",fontSize:"10",textAnchor:"middle",fontFamily:"monospace",children:"dtype=float32"}),e.jsx("path",{d:"M 125 30 L 140 30",stroke:"#38BDF8",strokeWidth:"3",children:e.jsx("animate",{attributeName:"stroke-opacity",values:"0.3;1;0.3",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"145,30 137,25 137,35",fill:"#38BDF8"})]}),e.jsxs("g",{transform:"translate(480, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"300",rx:"12",fill:"#064E3B",fillOpacity:"0.3",stroke:"#10B981",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"28",fill:"#6EE7B7",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",children:"NUMPY ndarray: shape=(2, 2)"}),e.jsx("line",{x1:"20",y1:"38",x2:"260",y2:"38",stroke:"#065F46",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"60",fill:"#A7F3D0",fontSize:"11",fontFamily:"monospace",children:"dtype: float32 • strides: (8, 4)"}),e.jsxs("g",{transform:"translate(20, 80)",children:[e.jsx("text",{x:"0",y:"0",fill:"#94A3B8",fontSize:"11",fontFamily:"sans-serif",children:"Contiguous Raw Binary Buffer (RAM)"}),[{val:"75.0",offset:"0B",row:0,col:0},{val:"88.0",offset:"4B",row:0,col:1},{val:"92.0",offset:"8B",row:1,col:0},{val:"95.0",offset:"12B",row:1,col:1}].map((a,l)=>e.jsxs("g",{transform:`translate(${l*58}, 15)`,children:[e.jsx("rect",{x:"0",y:"0",width:"54",height:"65",rx:"6",fill:"#065F46",stroke:"#34D399",strokeWidth:"1.5",children:e.jsx("animate",{attributeName:"stroke-opacity",values:"0.4;1;0.4",dur:"2s",begin:`${l*.25}s`,repeatCount:"indefinite"})}),e.jsx("text",{x:"27",y:"26",fill:"#FFFFFF",fontSize:"12",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:a.val}),e.jsxs("text",{x:"27",y:"42",fill:"#6EE7B7",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:["+",a.offset]}),e.jsxs("text",{x:"27",y:"56",fill:"#93C5FD",fontSize:"8",textAnchor:"middle",fontFamily:"monospace",children:["[",a.row,",",a.col,"]"]})]},l))]}),e.jsxs("g",{transform:"translate(20, 190)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"90",rx:"8",fill:"#022C22",stroke:"#059669",strokeWidth:"1"}),e.jsx("text",{x:"12",y:"24",fill:"#A7F3D0",fontSize:"10",fontFamily:"sans-serif",children:"✔ 16 Bytes Total (4 elements × 4B)"}),e.jsx("text",{x:"12",y:"44",fill:"#A7F3D0",fontSize:"10",fontFamily:"sans-serif",children:"✔ Zero pointer dereferencing"}),e.jsx("text",{x:"12",y:"64",fill:"#A7F3D0",fontSize:"10",fontFamily:"sans-serif",children:"✔ Hardware SIMD AVX vectorization ready"})]})]})]})}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-5",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-white text-base",children:"Interactive Constructor Sandbox"}),e.jsx("span",{className:"text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800",children:"Live Parameter Simulator"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300",children:"1. Input Sequence (object):"}),e.jsxs("select",{value:i,onChange:a=>f(a.target.value),className:"w-full bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-indigo-500",children:[e.jsx("option",{value:"1d",children:"1D List: [75, 88, 92, 64] (4 elements)"}),e.jsx("option",{value:"nested2d",children:"2D Nested List: 3 Students × 4 Marks"}),e.jsx("option",{value:"image3d",children:"3D Nested List: 2×2 RGB Mini-Tensor"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300",children:"2. Target Data Type (dtype):"}),e.jsxs("select",{value:o,onChange:a=>j(a.target.value),className:"w-full bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-indigo-500",children:[e.jsx("option",{value:"float32",children:"np.float32 (4 bytes - standard ML)"}),e.jsx("option",{value:"float64",children:"np.float64 (8 bytes - high precision)"}),e.jsx("option",{value:"int32",children:"np.int32 (4 bytes - integer counts)"}),e.jsx("option",{value:"uint8",children:"np.uint8 (1 byte - image pixels)"}),e.jsx("option",{value:"bool_",children:"np.bool_ (1 byte - boolean masks)"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300",children:"3. Minimum Dimensions (ndmin):"}),e.jsxs("select",{value:h,onChange:a=>_(Number(a.target.value)),className:"w-full bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-indigo-500",children:[e.jsx("option",{value:0,children:"ndmin=0 (Default inferred rank)"}),e.jsx("option",{value:2,children:"ndmin=2 (Force at least 2D matrix)"}),e.jsx("option",{value:3,children:"ndmin=3 (Force at least 3D tensor)"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono bg-slate-900/90 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Generated Python Command:"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded border border-slate-800 text-emerald-300 overflow-x-auto",children:["arr = np.array(",e.jsx("br",{}),"  ",s.rawData,",",e.jsx("br",{}),"  dtype=np.",o,",",e.jsx("br",{}),"  ndmin=",h,e.jsx("br",{}),")"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Resulting ndarray Metadata:"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-slate-300",children:[e.jsxs("div",{className:"p-2 bg-slate-950 rounded border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block text-[10px]",children:"arr.shape:"}),e.jsx("span",{className:"font-bold text-cyan-300 text-sm",children:s.inferredShape})]}),e.jsxs("div",{className:"p-2 bg-slate-950 rounded border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block text-[10px]",children:"arr.ndim:"}),e.jsxs("span",{className:"font-bold text-indigo-300 text-sm",children:[s.effectiveNdim,"D"]})]}),e.jsxs("div",{className:"p-2 bg-slate-950 rounded border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block text-[10px]",children:"arr.size:"}),e.jsxs("span",{className:"font-bold text-amber-300 text-sm",children:[s.elemCount," elements"]})]}),e.jsxs("div",{className:"p-2 bg-slate-950 rounded border border-slate-800",children:[e.jsx("span",{className:"text-slate-500 block text-[10px]",children:"arr.nbytes:"}),e.jsxs("span",{className:"font-bold text-emerald-300 text-sm",children:[s.totalBytes," Bytes (",s.bytesPerElem,"B/item)"]})]})]})]})]})]})]})]}),r==="signature"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Full Constructor Signature & Parameters"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Exhaustive parameter reference for np.array()"})]})]}),e.jsx("div",{className:"p-4 bg-slate-950 rounded-xl border border-indigo-900/40 font-mono text-xs sm:text-sm text-indigo-300",children:"np.array(object, dtype=None, *, copy=True, order='K', subok=False, ndmin=0)"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/60 text-xs uppercase font-mono text-slate-400",children:[e.jsx("th",{className:"p-3",children:"Parameter"}),e.jsx("th",{className:"p-3",children:"Type"}),e.jsx("th",{className:"p-3",children:"Default"}),e.jsx("th",{className:"p-3",children:"Detailed Functionality"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 font-mono text-xs sm:text-sm",children:ue.map((a,l)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:a.param}),e.jsx("td",{className:"p-3 text-purple-300",children:a.type}),e.jsx("td",{className:"p-3 text-amber-300",children:a.default}),e.jsx("td",{className:"p-3 font-sans text-xs sm:text-sm text-slate-300",children:a.desc})]},l))})]})})]}),r==="creation"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Creating 1D Vectors, 2D Matrices & 3D Tensors"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Pattern reference for machine learning data formats"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:be.map((a,l)=>e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-white text-base",children:a.title}),e.jsxs("span",{className:`px-2.5 py-0.5 text-xs font-mono font-bold rounded-full border ${a.badge}`,children:["shape: ",a.shape]})]}),e.jsx("div",{className:"font-mono text-xs bg-slate-900 p-2.5 rounded border border-slate-800 text-emerald-300",children:a.code}),e.jsxs("p",{className:"text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-200",children:"ML Context:"})," ",a.mlContext]})]},l))})]}),r==="dtype"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Dtype Specification & Precision Tradeoffs"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Managing RAM footprint for massive datasets"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-cyan-300 text-base",children:"Numeric Dtypes Summary Table"}),e.jsxs("div",{className:"space-y-2 text-xs font-mono",children:[e.jsxs("div",{className:"p-2.5 bg-slate-900 rounded border border-slate-800 flex justify-between",children:[e.jsx("span",{className:"text-white",children:"np.float32 (Single Precision)"}),e.jsx("span",{className:"text-emerald-400",children:"4 Bytes / item (ML Standard)"})]}),e.jsxs("div",{className:"p-2.5 bg-slate-900 rounded border border-slate-800 flex justify-between",children:[e.jsx("span",{className:"text-white",children:"np.float64 (Double Precision)"}),e.jsx("span",{className:"text-amber-400",children:"8 Bytes / item (Scientific Default)"})]}),e.jsxs("div",{className:"p-2.5 bg-slate-900 rounded border border-slate-800 flex justify-between",children:[e.jsx("span",{className:"text-white",children:"np.int32 (Standard Integer)"}),e.jsx("span",{className:"text-cyan-400",children:"4 Bytes / item (-2.1B to +2.1B)"})]}),e.jsxs("div",{className:"p-2.5 bg-slate-900 rounded border border-slate-800 flex justify-between",children:[e.jsx("span",{className:"text-white",children:"np.uint8 (Unsigned Byte)"}),e.jsx("span",{className:"text-purple-400",children:"1 Byte / item (0 to 255 Image Pixels)"})]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:"Memory Impact for 10M Elements"}),e.jsx("p",{className:"text-sm text-slate-300",children:"Consider an array of 10,000,000 feature observations (e.g. sensor readings in Barrackpore industrial labs):"}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"# Default float64 allocation:"}),e.jsx("p",{className:"text-amber-300",children:"np.array(data, dtype=np.float64) → 80.0 MB RAM"}),e.jsx("p",{className:"mt-2",children:"# Optimized float32 allocation:"}),e.jsx("p",{className:"text-emerald-300",children:"np.array(data, dtype=np.float32) → 40.0 MB RAM (50% Savings!)"})]})]})]})]}),r==="ndmin"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:["The ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"ndmin"})," Parameter"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Guaranteeing 2D Matrix Inputs for Scikit-learn Models"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("p",{className:"text-sm text-slate-300",children:["Scikit-learn algorithms strictly enforce that feature matrix ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"X"})," must be a 2-dimensional array of shape ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(n_samples, n_features)"}),". When passing a single sample vector ",e.jsx("code",{className:"text-slate-200 font-mono",children:"[75, 88, 92]"}),", standard creation produces shape ",e.jsx("code",{className:"text-rose-400 font-mono",children:"(3,)"}),", crashing model inference."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-900 rounded-lg border border-rose-900/50 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold block",children:"Without ndmin (1D Vector):"}),e.jsx("p",{children:"x = np.array([75, 88, 92])"}),e.jsx("p",{className:"text-slate-400",children:"x.shape → (3,) [1D]"}),e.jsx("p",{className:"text-rose-300 text-[11px]",children:"⚠️ ValueError: Expected 2D array, got 1D array instead"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-lg border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"With ndmin=2 (2D Row Matrix):"}),e.jsx("p",{children:"x = np.array([75, 88, 92], ndmin=2)"}),e.jsx("p",{className:"text-slate-400",children:"x.shape → (1, 3) [2D]"}),e.jsx("p",{className:"text-emerald-300 text-[11px]",children:"✔ model.predict(x) runs flawlessly!"})]})]})]})]}),r==="upcasting"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"NumPy Type Coercion & Upcasting Hierarchy"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"How mixed types are promoted to maintain strict homogeneity"})]})]}),e.jsx("div",{className:"space-y-3",children:ye.map((a,l)=>e.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 gap-2",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-2.5 py-1 text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/40",children:a.level}),e.jsx("span",{className:"font-mono text-sm font-bold text-cyan-300",children:a.type})]}),e.jsx("div",{className:"font-mono text-xs text-amber-300 bg-slate-900 px-2 py-1 rounded",children:a.example}),e.jsx("div",{className:"text-xs text-slate-400 font-sans",children:a.note})]},l))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect array construction, dtypes, copy mechanics, or sequence padding"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:F.map(a=>e.jsxs("button",{onClick:()=>v(a.id),className:`p-3 rounded-xl border text-left transition-all ${m===a.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${m===a.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:a.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:a.title})]},a.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:t.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:t.summary})]})}),e.jsx(P,{fileModule:t.code,title:t.fileName})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Best Practices"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Avoid these frequent array constructor errors"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 1: Missing Outer Brackets"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"np.array(1, 2, 3)"})," passes 2 as the dtype argument, throwing a TypeError."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# WRONG:"})," np.array(1, 2, 3)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# CORRECT:"})," np.array([1, 2, 3])"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 2: Ragged Nested Sub-lists"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Passing sub-lists of varying lengths prevents rectangular matrix formation and throws a ValueError in modern NumPy."}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# WRONG:"})," np.array([[1, 2], [3, 4, 5]])",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# CORRECT:"})," np.array([[1, 2, 0], [3, 4, 5]])"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 3: Accidental String Contamination"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["If an uncleaned dataset contains a string like ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"NA"'}),", the entire array is converted to Unicode string."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# DANGEROUS:"}),' np.array([10, 20, "NA"]) # dtype <U21',e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# DEFENSIVE:"})," np.array([10, 20, np.nan], dtype=np.float64)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 4: Integer Truncation on Float Inputs"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Forcing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"dtype=np.int32"})," on continuous probabilities or weights silently truncates decimals toward zero."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# TRUNCATES:"})," np.array([0.95, 0.40], dtype=np.int32) # [0, 0]",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# CORRECT:"})," np.array([0.95, 0.40], dtype=np.float32)"]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Think About This... (Interactive Concept Checks)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Deepen your understanding of array instantiation mechanics"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{id:1,q:"What is the resulting dtype of np.array([True, 0, 3.14])?",a:"float64. True becomes 1.0, 0 becomes 0.0, and 3.14 is preserved under the numeric upcasting hierarchy."},{id:2,q:"When should you use np.asarray(X) instead of np.array(X)?",a:"In library utility functions where X might already be an ndarray. asarray avoids redundant memory copies (copy=False)."},{id:3,q:"What does np.array([1, 2, 3], ndmin=2) produce?",a:"A 2D row matrix of shape (1, 3) containing [[1, 2, 3]]."}].map(a=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsx("p",{className:"text-xs font-semibold text-slate-200",children:a.q}),e.jsx("div",{children:x===a.id?e.jsx("div",{className:"p-2.5 rounded bg-indigo-950/40 border border-indigo-700/50 text-xs text-indigo-200 mt-2",children:a.a}):e.jsx("button",{onClick:()=>N(a.id),className:"w-full py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded transition-all cursor-pointer border border-slate-700",children:"Reveal Answer"})})]},a.id))})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(S,{title:"Creating Arrays with np.array() — Frequently Asked Questions",questions:he})}),e.jsx("section",{className:"space-y-4",children:e.jsx(A,{content:xe,title:"NumPy np.array() Constructor Quick Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 3 Note",downloadFileName:"numpy_array_creation_note.txt"})}),e.jsx(k,{note:"When teaching in our Barrackpore class, Sachin and Debangshu often run into Scikit-learn ValueError issues when passing raw 1D arrays as single test samples. Remember: always specify ndmin=2 or call .reshape(1, -1) to supply a proper 2D feature matrix X. And always be mindful of dtype=float32 to save RAM in large data pipelines! — Sukanta Hui"})]})},Ee=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})),ge=`"""\r
================================================================================\r
Topic 4 - Script 01: Zeros, Ones, and Full Constant Initializers in ML\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- np.zeros(shape, dtype=float64) for zero-initialized biases and accumulators\r
- np.ones(shape, dtype=float64) for mask creation and bias column augmentation\r
- np.full(shape, fill_value) for initializing custom default thresholds or priors\r
- np.zeros_like() and np.ones_like() for matching existing tensor dimensions\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_zeros_and_ones():\r
    print("=" * 65)\r
    print("1. ZERO INITIALIZATION (ML Bias Vectors & Accumulators)")\r
    print("=" * 65)\r
    # Neural network bias vector for 10 output classes\r
    biases = np.zeros(10, dtype=np.float32)\r
    print("Class Biases Vector (shape (10,)):\\n", biases)\r
    \r
    # 2D Zero Matrix for Gradient Accumulator (3 layers x 4 neurons)\r
    grad_acc = np.zeros((3, 4), dtype=np.float32)\r
    print("\\nGradient Accumulator Matrix:\\n", grad_acc)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. ONES & FULL INITIALIZATION")\r
    print("=" * 65)\r
    # Unit weights matrix\r
    unit_weights = np.ones((2, 3), dtype=np.float32)\r
    print("Unit Weights (2, 3):\\n", unit_weights)\r
    \r
    # Initializing all sentiment scores to neutral score 0.5\r
    sentiment_priors = np.full((3, 3), fill_value=0.5, dtype=np.float32)\r
    print("\\nCustom Prior Matrix (fill_value=0.5):\\n", sentiment_priors)\r
\r
    print("\\n" + "=" * 65)\r
    print("3. MATCHING SHAPES WITH _like() VARIANTS")\r
    print("=" * 65)\r
    student_marks = np.array([[80, 85, 90], [70, 75, 80]])\r
    # Create matching mask of booleans or floats\r
    mask = np.ones_like(student_marks, dtype=bool)\r
    print("Original Marks Shape:", student_marks.shape)\r
    print("Matched Ones Mask:\\n", mask)\r
\r
if __name__ == "__main__":\r
    demonstrate_zeros_and_ones()\r
`,Ne=`"""\r
================================================================================\r
Topic 4 - Script 02: np.arange() vs np.linspace() Mechanics & Floating Pitfalls\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- np.arange(start, stop, step): Half-open interval [start, stop) with step size\r
- Floating-point accumulation error pitfall in np.arange()\r
- np.linspace(start, stop, num_samples, endpoint=True/False): Exact sample count\r
- When to use arange (discrete integer steps) vs linspace (continuous function domains)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def compare_arange_and_linspace():\r
    print("=" * 65)\r
    print("1. np.arange(): STEP-SIZE BASED RANGES")\r
    print("=" * 65)\r
    \r
    # Integer range 0 to 10 with step 2\r
    int_range = np.arange(0, 10, 2)\r
    print("np.arange(0, 10, 2)       :", int_range)\r
\r
    # Floating point step warning\r
    # Due to IEEE 754 precision, arange with floats can unexpectedly include the endpoint!\r
    float_step = np.arange(0.0, 1.0, 0.2)\r
    print("np.arange(0.0, 1.0, 0.2)   :", float_step)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. np.linspace(): EXACT SAMPLE COUNT (RECOMMENDED FOR CONTINUOUS GRIDS)")\r
    print("=" * 65)\r
    \r
    # 5 evenly spaced points between 0.0 and 1.0 inclusive\r
    lin_5 = np.linspace(0.0, 1.0, num=5, endpoint=True)\r
    print("np.linspace(0.0, 1.0, 5)   :", lin_5)\r
    print(f"Exact step distance        : {(1.0 - 0.0) / (5 - 1):.2f}")\r
\r
    # 100 sample points for smooth curve evaluation (e.g. Sigmoid curve)\r
    x_domain = np.linspace(-6.0, 6.0, num=100)\r
    sigmoid_y = 1.0 / (1.0 + np.exp(-x_domain))\r
    print(f"\\nGenerated {len(x_domain)} points for Sigmoid activation curve domain.")\r
    print("x range:", x_domain[0], "to", x_domain[-1])\r
    print("y range:", sigmoid_y[0], "to", sigmoid_y[-1])\r
\r
if __name__ == "__main__":\r
    compare_arange_and_linspace()\r
`,ve=`"""\r
================================================================================\r
Topic 4 - Script 03: np.empty() Speedup & Identity / Eye Matrices in ML\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- np.empty(shape): Fast memory allocation without zero-wiping (uninitialized RAM garbage)\r
- When to use np.empty() (when every element is guaranteed to be overwritten immediately)\r
- np.eye(N) & np.identity(N): Diagonal identity matrices\r
- Real ML applications: Ridge regression L2 regularization matrix (lambda * I) and One-Hot Encoding\r
================================================================================\r
"""\r
\r
import time\r
import numpy as np\r
\r
def demonstrate_empty_and_eye():\r
    print("=" * 65)\r
    print("1. np.empty(): UNINITIALIZED BUFFER ALLOCATION")\r
    print("=" * 65)\r
    \r
    # Fast buffer allocation\r
    buf = np.empty((3, 3), dtype=np.float64)\r
    print("Raw np.empty((3,3)) buffer contents (uninitialized RAM garbage):\\n", buf)\r
    \r
    # Filling buffer immediately:\r
    buf.fill(42.0)\r
    print("\\nBuffer after buf.fill(42.0):\\n", buf)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. np.eye(): IDENTITY MATRICES IN ML")\r
    print("=" * 65)\r
    \r
    # 4x4 Identity Matrix\r
    I_4 = np.eye(4, dtype=np.float32)\r
    print("4x4 Identity Matrix:\\n", I_4)\r
\r
    # ML Case: Ridge Regression L2 regularization penalty matrix: lambda * I\r
    lambda_reg = 0.01\r
    reg_matrix = lambda_reg * np.eye(4)\r
    print(f"\\nRidge Regularization Matrix (lambda = {lambda_reg}):\\n", reg_matrix)\r
\r
    # One-Hot Encoding demo using np.eye()\r
    labels = np.array([0, 2, 1, 3]) # 4 samples, 4 classes\r
    one_hot = np.eye(4)[labels]\r
    print("\\nOne-Hot Encoded Targets from labels [0, 2, 1, 3]:\\n", one_hot)\r
\r
if __name__ == "__main__":\r
    demonstrate_empty_and_eye()\r
`,je=`"""\r
================================================================================\r
Topic 4 - Script 04: Generating 2D Decision Grids with linspace & meshgrid\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Generating 2D coordinate test matrices for ML decision boundaries\r
- Combining np.linspace() with np.meshgrid()\r
- Flattening and stacking coordinates with np.c_ / np.column_stack()\r
- Evaluating model predictions across 10,000 grid points\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def generate_decision_boundary_grid():\r
    print("=" * 65)\r
    print("ML TOOL: Generating Evaluation Coordinate Grid for Classifiers")\r
    print("=" * 65)\r
\r
    # Feature 1: Study Hours (0 to 10 hours)\r
    # Feature 2: Attendance (0% to 100%)\r
    x1_coords = np.linspace(0.0, 10.0, 50)\r
    x2_coords = np.linspace(0.0, 100.0, 50)\r
\r
    # Create 2D coordinate meshgrid\r
    XX1, XX2 = np.meshgrid(x1_coords, x2_coords)\r
    print(f"XX1 Grid Shape: {XX1.shape}")\r
    print(f"XX2 Grid Shape: {XX2.shape}")\r
\r
    # Flatten and pair up into (N_samples, 2_features)\r
    grid_points = np.c_[XX1.ravel(), XX2.ravel()]\r
    print(f"Total evaluation test points: {grid_points.shape[0]} points")\r
    print("First 5 test coordinate vectors:\\n", grid_points[:5])\r
\r
    # Simulate Linear Classifier boundary: Pass if 8*hours + 0.6*att > 65\r
    weights = np.array([8.0, 0.6])\r
    bias = -65.0\r
    logits = np.dot(grid_points, weights) + bias\r
    preds = (logits >= 0).astype(int)\r
\r
    print(f"\\nModel evaluation complete!")\r
    print(f"Pass predictions: {np.sum(preds == 1):,} points")\r
    print(f"Fail predictions: {np.sum(preds == 0):,} points")\r
\r
if __name__ == "__main__":\r
    generate_decision_boundary_grid()\r
`,we=`\uFEFF========================================================\r
NUMPY ESSENTIALS — TOPIC 4: ARRAY CREATION FUNCTIONS\r
np.zeros, np.ones, np.arange, np.linspace\r
========================================================\r
\r
ARRAY CREATION FUNCTIONS:\r
These create arrays of a specified shape without needing input data.\r
\r
np.zeros(shape, dtype=float64)\r
  → Array filled with 0.0\r
  → Use: initializing weight matrices in ML\r
  np.zeros((3, 4))   → 3×4 matrix of zeros\r
\r
np.ones(shape, dtype=float64)\r
  → Array filled with 1.0\r
  → Use: bias initialization, mask creation\r
  np.ones((5,))      → [1. 1. 1. 1. 1.]\r
\r
np.full(shape, fill_value)\r
  → Array filled with any constant\r
  np.full((3,3), 7)  → 3×3 matrix of 7s\r
\r
np.eye(N)\r
  → N×N identity matrix (1s on diagonal, 0s elsewhere)\r
  → Use: linear algebra operations\r
  np.eye(3)  → [[1,0,0],[0,1,0],[0,0,1]]\r
\r
np.arange(start, stop, step)\r
  → Like Python range() but returns ndarray\r
  → Integer or float steps\r
  np.arange(0, 10, 2)  → [0, 2, 4, 6, 8]\r
  np.arange(0, 1, 0.1) → [0.0, 0.1, 0.2, ..., 0.9]\r
  NOTE: stop is EXCLUSIVE (like Python range)\r
\r
np.linspace(start, stop, num)\r
  → num evenly spaced floats from start to stop (INCLUSIVE)\r
  → Use: plotting, creating test inputs\r
  np.linspace(0, 1, 5)   → [0.0, 0.25, 0.5, 0.75, 1.0]\r
  np.linspace(0, 10, 11) → [0, 1, 2, ..., 10]\r
\r
arange vs linspace:\r
  np.arange(0, 1, 0.1)   → step-based, may have floating-point issues\r
  np.linspace(0, 1, 11)  → count-based, exact endpoint control\r
\r
QUICK REVISION:\r
  □ np.zeros(shape)        → all zeros\r
  □ np.ones(shape)         → all ones\r
  □ np.eye(N)              → identity matrix\r
  □ np.arange(start,stop)  → step-based sequence\r
  □ np.linspace(a,b,N)     → N evenly spaced including endpoints\r
`,_e=[{question:"What is the default data type (dtype) of arrays created by np.zeros() and np.ones()?",shortAnswer:"np.float64 (standard 64-bit double-precision floating point).",explanation:"If no explicit dtype is specified, NumPy defaults to float64. For memory-sensitive ML pipelines, you should explicitly pass dtype=np.float32 to save 50% RAM.",hint:"Float64 is NumPy's default floating point precision.",level:"basic",codeExample:`import numpy as np
z = np.zeros(5)
print(z.dtype)  # float64
print(z)        # [0. 0. 0. 0. 0.]`},{question:"Why does np.zeros(3, 4) cause a TypeError, and what is the correct syntax?",shortAnswer:"np.zeros expects shape as a single tuple: np.zeros((3, 4)).",explanation:"In np.zeros(shape, dtype=float, order='C'), the second argument is interpreted as dtype. Passing 4 as the second argument causes TypeError because 4 is an integer, not a valid data type. Pass the shape as a tuple (3, 4).",hint:"Always enclose multi-dimensional dimensions in parentheses as a tuple.",level:"basic",codeExample:`# BAD — TypeError:
# np.zeros(3, 4)

# CORRECT:
z = np.zeros((3, 4))
print(z.shape)  # (3, 4)`},{question:"What is the primary difference between np.arange() and np.linspace()?",shortAnswer:"np.arange() is step-size based (stop is exclusive); np.linspace() is count based (endpoint is inclusive by default).",explanation:"np.arange(start, stop, step) increments by a fixed step size and stops strictly before stop. np.linspace(start, stop, num) generates exactly num evenly spaced numbers between start and stop (including stop by default).",hint:"arange = specify step size; linspace = specify total count of numbers.",level:"basic",codeExample:`import numpy as np
a = np.arange(0, 10, 2)    # [0, 2, 4, 6, 8] (step=2, exclusive stop)
l = np.linspace(0, 10, 5)  # [0. , 2.5, 5. , 7.5, 10.] (count=5, inclusive)
print(a, l)`},{question:"Why is np.linspace() preferred over np.arange() when generating continuous ranges with floating-point steps?",shortAnswer:"Floating-point precision errors in arange can cause unpredictable inclusion or exclusion of the endpoint.",explanation:"Because floating-point arithmetic has finite precision (e.g. 0.1 + 0.2 != 0.3), np.arange(0, 0.3, 0.1) may produce 3 or 4 elements depending on floating-point rounding. np.linspace avoids this by dividing the exact range by (num - 1).",hint:"Floating-point rounding errors make arange step boundaries unstable.",level:"intermediate",codeExample:`import numpy as np
# linspace gives guaranteed, exact element counts:
points = np.linspace(0.0, 1.0, 11)  # exactly 11 points: 0.0, 0.1, ..., 1.0`},{question:"What is the mathematical formula used by np.linspace(start, stop, num) to compute the step size?",shortAnswer:"step = (stop - start) / (num - 1) when endpoint=True.",explanation:"When endpoint=True (the default), there are (num - 1) intervals between the num points. If endpoint=False, the formula is step = (stop - start) / num.",hint:"Divide the total interval width by the number of gaps (num - 1).",level:"intermediate",codeExample:`import numpy as np
grid, step = np.linspace(0, 10, 5, retstep=True)
print(grid)  # [ 0.   2.5  5.   7.5 10. ]
print(step)  # 2.5 ((10 - 0) / (5 - 1))`},{question:"How does the retstep parameter in np.linspace() work?",shortAnswer:"If retstep=True, it returns a 2-element tuple: (samples_array, step_size).",explanation:"Setting retstep=True causes linspace to return both the generated array and the calculated scalar step size between consecutive samples, which is useful when setting up numerical integrals or finite differences.",hint:"retstep = return step size.",level:"intermediate",codeExample:`import numpy as np
arr, step = np.linspace(0, 100, num=11, retstep=True)
print('Step size:', step)  # 10.0`},{question:"What does np.empty() do and why does it contain non-zero garbage values?",shortAnswer:"np.empty() allocates memory without initializing bytes, so it contains leftover garbage from RAM.",explanation:"np.empty(shape) requests a contiguous memory buffer from the operating system but skips filling it with zeros or ones. It is slightly faster than np.zeros(), but you must manually overwrite every element before reading.",hint:"empty skips memory initialization for maximum raw allocation speed.",level:"intermediate",codeExample:`import numpy as np
e = np.empty((2, 2), dtype=np.float64)
# Contains whatever bits previously existed at that RAM address
print(e)`},{question:"What is the difference between np.eye() and np.identity()?",shortAnswer:"np.identity(n) only creates square n×n matrices; np.eye(N, M, k) allows rectangular matrices and diagonal shifts k.",explanation:"np.identity(3) creates a 3×3 square identity matrix. np.eye(3, 5, k=1) creates a 3×5 matrix with 1s shifted to the upper diagonal (k=1) and 0s elsewhere.",hint:"eye supports rectangular shapes (N, M) and diagonal offsets k.",level:"intermediate",codeExample:`import numpy as np
square_id = np.identity(3)          # 3x3
shifted_eye = np.eye(3, 4, k=1)     # 3x4 with 1s on upper diagonal
print(shifted_eye)`},{question:"How are np.eye() matrices used in Ridge Regression (L2 Regularization)?",shortAnswer:"They provide the lambda * I penalty matrix added to X^T X to prevent matrix singularity and control overfitting.",explanation:"In closed-form Ridge Regression, the analytical solution is beta = (X^T X + lambda * I)^(-1) X^T y. np.eye(p) creates the p×p identity matrix I scaled by regularization hyperparameter lambda.",hint:"Ridge adds lambda * I to the normal equation matrix.",level:"advanced",codeExample:`import numpy as np
p_features = 4
lambda_val = 0.1
I = np.eye(p_features)
penalty_term = lambda_val * I
print(penalty_term)`},{question:"How do template cloning functions like np.zeros_like(x) work?",shortAnswer:"They create an array of zeros with the exact same shape and dtype as the template array x.",explanation:"Instead of manually writing np.zeros(x.shape, dtype=x.dtype), np.zeros_like(x) automatically copies the shape, data type, and memory order from the reference array x.",hint:"zeros_like clones shape, dtype, and order from an existing array.",level:"basic",codeExample:`import numpy as np
template = np.array([[1.5, 2.5], [3.5, 4.5]], dtype=np.float32)
z = np.zeros_like(template)
print(z.shape)  # (2, 2)
print(z.dtype)  # float32`},{question:"What does np.full(shape, fill_value) do?",shortAnswer:"Creates an ndarray of the specified shape filled entirely with fill_value.",explanation:"np.full((3, 3), 7.5) creates a 3×3 array where all 9 elements are initialized to 7.5. It automatically infers dtype from fill_value unless explicitly overridden.",hint:"full fills every cell with a specified constant.",level:"basic",codeExample:`import numpy as np
arr = np.full((2, 3), fill_value=99, dtype=np.int16)
print(arr)  # [[99, 99, 99], [99, 99, 99]]`},{question:"How is np.ones() commonly used when preparing a feature matrix X for Linear Regression?",shortAnswer:"To create an augmented column of 1s representing the intercept/bias feature x0.",explanation:"In linear regression y = beta0 + beta1*x1 + beta2*x2, the intercept beta0 is multiplied by a dummy feature x0=1. np.ones((N_samples, 1)) generates this bias column, which is prepended to X using np.hstack.",hint:"A column of 1s multiplies the bias term beta0.",level:"intermediate",codeExample:`import numpy as np
X_raw = np.array([[2.5], [3.8], [1.2]])  # 3 samples x 1 feature
ones_col = np.ones((X_raw.shape[0], 1))
X_augmented = np.hstack([ones_col, X_raw])
print(X_augmented)  # [[1. , 2.5], [1. , 3.8], [1. , 1.2]]`},{question:"What does np.logspace(start, stop, num) generate?",shortAnswer:"num numbers spaced evenly on a log scale between base^start and base^stop (default base=10).",explanation:"np.logspace(-3, 0, 4) produces 10^-3, 10^-2, 10^-1, and 10^0 ([0.001, 0.01, 0.1, 1.0]). It is widely used in Machine Learning hyperparameter tuning (GridSearchCV) for learning rates and regularization alphas.",hint:"logspace generates powers of 10 (or a specified base).",level:"intermediate",codeExample:`import numpy as np
lrs = np.logspace(-4, -1, num=4)  # 10^-4, 10^-3, 10^-2, 10^-1
print(lrs)  # [0.0001, 0.001 , 0.01  , 0.1   ]`},{question:"What is the difference between np.logspace() and np.geomspace()?",shortAnswer:"logspace takes powers of base as inputs (e.g. -3 to 0); geomspace takes actual start and stop numbers (e.g. 0.001 to 1.0).",explanation:"np.logspace(1, 3, 3) generates [10^1, 10^2, 10^3] = [10, 100, 1000]. np.geomspace(10, 1000, 3) directly takes 10 and 1000 as bounds, producing the exact same geometric progression [10, 100, 1000].",hint:"geomspace takes actual endpoint numbers instead of exponents.",level:"intermediate",codeExample:`import numpy as np
a = np.logspace(1, 3, 3)     # exponents 1 to 3 -> [10, 100, 1000]
b = np.geomspace(10, 1000, 3)# values 10 to 1000   -> [10, 100, 1000]
print(np.allclose(a, b))     # True`},{question:"What happens when you pass a negative step to np.arange(10, 0, -2)?",shortAnswer:"It generates a decreasing sequence: [10, 8, 6, 4, 2], stopping before 0.",explanation:"When step is negative, start must be greater than stop. The sequence decrements by step until reaching the value strictly greater than stop.",hint:"Negative steps decrement the array from high to low.",level:"basic",codeExample:`import numpy as np
countdown = np.arange(10, 0, -2)
print(countdown)  # [10, 8, 6, 4, 2]`},{question:"What does np.full_like(a, fill_value) do when given a float array but an integer fill value?",shortAnswer:"The integer fill value is cast to the float dtype of template array a.",explanation:"np.full_like inherits the exact dtype of template a. If a is float64, passing fill_value=5 stores 5.0 in the output array.",hint:"full_like enforces the template array's data type.",level:"intermediate",codeExample:`import numpy as np
template = np.zeros((2, 2), dtype=np.float64)
arr = np.full_like(template, fill_value=7)
print(arr.dtype)  # float64
print(arr)        # [[7., 7.], [7., 7.]]`},{question:"How can you create a 3D tensor of zeros of shape (16, 28, 28) representing a batch of 16 grayscale MNIST images?",shortAnswer:"np.zeros((16, 28, 28), dtype=np.float32)",explanation:"Passing the 3-tuple (16, 28, 28) creates an ndarray with 16 batches, 28 rows, and 28 columns (total 12,544 elements) initialized to zero.",hint:"Shape tuple: (Batch_Size, Height, Width).",level:"intermediate",codeExample:`import numpy as np
mnist_batch = np.zeros((16, 28, 28), dtype=np.float32)
print(mnist_batch.shape)  # (16, 28, 28)
print(mnist_batch.ndim)   # 3`},{question:"What is the memory and speed advantage of np.zeros(1_000_000) over [0] * 1_000_000?",shortAnswer:"NumPy calls the OS calloc() C function, allocating zeroed RAM instantaneously without allocating 1M Python objects.",explanation:"calloc() maps zero-filled virtual memory pages on demand. Python lists must allocate 1,000,000 separate pointer entries pointing to the integer 0 object, consuming 8 MB of pointer overhead plus interpreter loop time.",hint:"NumPy uses C calloc() for near-instant zero-memory mapping.",level:"advanced",codeExample:`import numpy as np
z = np.zeros(1_000_000, dtype=np.float32)  # Takes <1 ms and exactly 4 MB`},{question:"What does np.eye(3, k=-1) produce?",shortAnswer:"A 3×3 matrix with 1s on the first subdiagonal (below main diagonal) and 0s elsewhere.",explanation:"The k parameter controls the diagonal index: k=0 is main diagonal, k>0 is above main diagonal (superdiagonal), and k<0 is below main diagonal (subdiagonal).",hint:"k < 0 shifts the 1s below the main diagonal.",level:"intermediate",codeExample:`import numpy as np
sub_diag = np.eye(3, k=-1)
print(sub_diag)
# [[0., 0., 0.],
#  [1., 0., 0.],
#  [0., 1., 0.]]`},{question:"Why should you NOT use np.empty() if you plan to perform in-place mathematical operations like arr += 5?",shortAnswer:"Because the initial garbage values in RAM will corrupt your mathematical calculations.",explanation:"np.empty() leaves whatever raw bytes previously existed in RAM. If you perform arr += 5 or np.sum(arr), you are adding to arbitrary uninitialized memory values (which might include NaN or infinities). Always use np.zeros() if initializing an accumulator.",hint:"Accumulators require clean zero initialization.",level:"intermediate",codeExample:`import numpy as np
# DANGEROUS: accumulator initialized with empty()
acc = np.empty((2, 2))
acc += 5.0  # Corrupted by garbage values!

# SAFE:
acc_clean = np.zeros((2, 2))
acc_clean += 5.0`},{question:"How do you create an array of booleans initialized to all False using np.zeros?",shortAnswer:"np.zeros(shape, dtype=np.bool_)",explanation:"Because zero corresponds to False in boolean representation, passing dtype=np.bool_ (or dtype=bool) initializes all elements to False with 1 byte per boolean item.",hint:"0 is False in binary boolean representation.",level:"basic",codeExample:`import numpy as np
mask = np.zeros((3, 3), dtype=np.bool_)
print(mask)
# [[False False False],
#  [False False False],
#  [False False False]]`},{question:"What is the result of np.arange(5)?",shortAnswer:"An integer ndarray: [0, 1, 2, 3, 4].",explanation:"When only one argument is provided to np.arange(stop), start defaults to 0 and step defaults to 1, producing numbers from 0 up to stop - 1.",hint:"Single argument = stop value starting from 0.",level:"basic",codeExample:`import numpy as np
print(np.arange(5))  # [0 1 2 3 4]`},{question:"How does endpoint=False affect the output of np.linspace(0, 10, 5, endpoint=False)?",shortAnswer:"It excludes 10.0 and divides the interval into 5 steps of 2.0: [0., 2., 4., 6., 8.].",explanation:"With endpoint=False, stop (10.0) is not included in the output. The step size is calculated as (stop - start) / num = (10 - 0) / 5 = 2.0.",hint:"endpoint=False excludes the stop value and changes step size calculation.",level:"intermediate",codeExample:`import numpy as np
print(np.linspace(0, 10, 5, endpoint=False))  # [0. 2. 4. 6. 8.]`},{question:"How do you generate a 1D coordinate grid for plotting a sigmoid activation function between -6 and +6 with 100 points?",shortAnswer:"x = np.linspace(-6, 6, 100)",explanation:"np.linspace(-6, 6, 100) produces 100 smooth, evenly spaced points across the active domain of the sigmoid function, ideal for Matplotlib curves.",hint:"np.linspace(-6, 6, 100) provides 100 smooth points.",level:"basic",codeExample:`import numpy as np
x = np.linspace(-6, 6, 100)
sigmoid = 1.0 / (1.0 + np.exp(-x))
print(x.shape, sigmoid.shape)  # (100,) (100,)`},{question:"What order parameter option ensures that an array created with np.zeros((3, 4), order='F') is column-major?",shortAnswer:"order='F' forces Fortran column-major memory layout.",explanation:"By default, order='C' stores rows consecutively in memory. Setting order='F' stores columns consecutively (F_CONTIGUOUS: True), which can speed up operations when interfacing with Fortran libraries or BLAS column-major routines.",hint:"order='F' sets Fortran column-major ordering.",level:"advanced",codeExample:`import numpy as np
z_fortran = np.zeros((3, 4), order='F')
print(z_fortran.flags['F_CONTIGUOUS'])  # True
print(z_fortran.strides)                # (8, 24) -> 8 bytes per col step!`}],I=[{id:"part1",fileName:"01_zeros_and_ones_initialization.py",title:"1. Zeros, Ones & Full Initializers",badge:"Zeros & Ones",code:ge,summary:"Demonstrates zero bias vectors, gradient accumulator matrices, sentiment score prior matrices, and _like shape-matching variants."},{id:"part2",fileName:"02_arange_vs_linspace_mechanics.py",title:"2. arange vs linspace & Float Pitfalls",badge:"Step vs Samples",code:Ne,summary:"Explains step intervals vs sample counts, floating-point accumulation drift in arange, and smooth activation domain curves with linspace."},{id:"part3",fileName:"03_empty_and_eye_matrices.py",title:"3. np.empty() Speedup & Identity / Eye Matrices",badge:"Empty & Eye",code:ve,summary:"Demonstrates fast uninitialized buffer allocation with np.empty() and identity matrices for Ridge L2 regularization and One-Hot encoding."},{id:"part4",fileName:"04_ml_coordinate_grid_mesh.py",title:"4. ML Decision Boundary Meshgrids",badge:"ML Meshgrids",code:je,summary:"Generates continuous 2D coordinate test grids using linspace and meshgrid to simulate boundary classifications across thousands of points."}],Pe=[{fn:"np.zeros(shape, dtype)",purpose:"Fills matrix entirely with 0.0",example:"np.zeros((3, 4), dtype=np.float32)",mlUse:"Weight gradient accumulators, empty buffer allocations",color:"border-blue-500/50 bg-blue-950/20 text-blue-300",badge:"bg-blue-500/20 text-blue-300 border-blue-500/40"},{fn:"np.ones(shape, dtype)",purpose:"Fills matrix entirely with 1.0",example:"np.ones((N_samples, 1))",mlUse:"Adding bias/intercept column (x0 = 1) to feature matrix X",color:"border-emerald-500/50 bg-emerald-950/20 text-emerald-300",badge:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40"},{fn:"np.full(shape, fill_value)",purpose:"Fills matrix with arbitrary constant",example:"np.full((3, 3), fill_value=5.0)",mlUse:"Baseline default predictions, threshold masks",color:"border-purple-500/50 bg-purple-950/20 text-purple-300",badge:"bg-purple-500/20 text-purple-300 border-purple-500/40"},{fn:"np.eye(N, M, k)",purpose:"Creates 2D Identity matrix (1s on diagonal)",example:"np.eye(p, dtype=np.float64)",mlUse:"Ridge Regression (L2) regularizer (X^T X + λI)^(-1)",color:"border-amber-500/50 bg-amber-950/20 text-amber-300",badge:"bg-amber-500/20 text-amber-300 border-amber-500/40"},{fn:"np.arange(start, stop, step)",purpose:"Step-based numeric sequence (stop exclusive)",example:"np.arange(0, 10, 2)",mlUse:"Epoch counters, discrete index ranges, iteration steps",color:"border-cyan-500/50 bg-cyan-950/20 text-cyan-300",badge:"bg-cyan-500/20 text-cyan-300 border-cyan-500/40"},{fn:"np.linspace(start, stop, num)",purpose:"Count-based evenly spaced points (stop inclusive)",example:"np.linspace(-5.0, 5.0, 100)",mlUse:"Continuous loss curve plotting, decision boundary grids",color:"border-pink-500/50 bg-pink-950/20 text-pink-300",badge:"bg-pink-500/20 text-pink-300 border-pink-500/40"}],Se=[{aspect:"Primary Parameter",arange:"Step Size (step): e.g. step=0.5",linspace:"Total Point Count (num): e.g. num=100"},{aspect:"Stop Value Treatment",arange:"Strictly EXCLUSIVE (stops before stop)",linspace:"Strictly INCLUSIVE by default (endpoint=True)"},{aspect:"Floating-Point Safety",arange:"⚠️ Rounding accumulation can cause missing/extra elements",linspace:"✔ Mathematically exact endpoint and division: (stop-start)/(num-1)"},{aspect:"Best Use Case",arange:"Discrete integer iteration (e.g. batch slices 0, 32, 64...)",linspace:"Smooth mathematical curves, plotting functions & test meshes"},{aspect:"Returns Step Size?",arange:"No",linspace:"Yes, via retstep=True (returns tuple: array, step)"}],Ae=()=>{const[r,g]=d.useState("overview"),[x,N]=d.useState(null),[m,v]=d.useState("part1"),t=I.find(n=>n.id===m)||I[0],[i,f]=d.useState("zeros"),[o,j]=d.useState(3),[h,_]=d.useState(4),[w,s]=d.useState(0),[c,a]=d.useState(10),[l,y]=d.useState(5),b=[{id:"overview",label:"Overview & Sandbox"},{id:"initializers",label:"zeros & ones Initializers"},{id:"arange_vs_linspace",label:"arange vs linspace"},{id:"full_empty_eye",label:"full, empty & eye"},{id:"cloning",label:"Template Cloning (_like)"},{id:"ml_uses",label:"ML Initialization Use-Cases"}];return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 4"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Array Generators"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Built-in Functions"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:["Built-in Array Creation: ",e.jsx("code",{className:"text-cyan-400 font-mono",children:"np.zeros"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"np.ones"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"np.arange"}),", ",e.jsx("code",{className:"text-pink-400 font-mono",children:"np.linspace"})]}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"NumPy provides high-speed built-in array generator functions that instantiate structured memory directly in C without passing Python sequences. Click any tab below to explore continuous mathematical sequences, bias column insertions, weight matrix initialization, and identity matrices."}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:b.map(n=>e.jsx("button",{onClick:()=>g(n.id),className:`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${r===n.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400 ring-2 ring-indigo-400/30":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"}`,children:n.label},n.id))})]})]}),r==="overview"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Generator Functions Overview & Purpose"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Why specialized array initializers are essential in Machine Learning"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400"}),e.jsx("h3",{className:"font-bold text-cyan-300 text-base",children:"What are Built-in Initializers?"})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Built-in creation functions (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"zeros"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ones"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"arange"}),", ",e.jsx("code",{className:"text-pink-300 font-mono",children:"linspace"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"eye"}),") allocate ndarrays of specified dimensions and contents without requiring existing data."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Direct C-level allocation bypassing Python sequence translation"}),e.jsx("li",{children:"Generates exact mathematical intervals, constants, or diagonal matrices"}),e.jsx("li",{children:"Supports arbitrary N-dimensional shape tuples"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400"}),e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:"Why Use Them Instead of Python Loops?"})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Creating large arrays using Python syntax like ",e.jsx("code",{className:"text-rose-300 font-mono",children:"[0.0] * 1000000"})," or ",e.jsx("code",{className:"text-rose-300 font-mono",children:"[i * 0.1 for i in range(100)]"})," is both slow and prone to precision loss."]}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"OS Speed:"})," ",e.jsx("code",{className:"text-emerald-300",children:"np.zeros()"})," invokes C ",e.jsx("code",{className:"text-slate-200",children:"calloc()"})," for instant zero-page mapping"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Endpoint Accuracy:"})," ",e.jsx("code",{className:"text-pink-300",children:"np.linspace()"})," computes exact non-accumulating mathematical steps"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Zero Fragmentation:"})," Allocates a single solid memory block immediately"]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Visual Structure & Generator Sandbox"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Compare how zeros, ones, identity matrices, and linspace coordinate grids are laid out"})]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center",children:e.jsxs("svg",{className:"w-full max-w-3xl h-auto",viewBox:"0 0 800 360",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[e.jsx("rect",{width:"800",height:"360",rx:"16",fill:"#0B1120"}),e.jsxs("g",{transform:"translate(40, 30)",children:[e.jsx("rect",{x:"0",y:"0",width:"210",height:"150",rx:"10",fill:"#0F172A",stroke:"#3B82F6",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"24",fill:"#93C5FD",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"np.zeros((3, 3))"}),e.jsx("text",{x:"15",y:"40",fill:"#64748B",fontSize:"10",fontFamily:"sans-serif",children:"Weight initialization / buffer"}),[0,1,2].map(n=>[0,1,2].map(p=>e.jsxs("g",{transform:`translate(${20+p*56}, ${52+n*28})`,children:[e.jsx("rect",{x:"0",y:"0",width:"50",height:"24",rx:"4",fill:"#1E293B",stroke:"#3B82F6",strokeWidth:"1",children:e.jsx("animate",{attributeName:"stroke-opacity",values:"0.3;1;0.3",dur:"2.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"25",y:"16",fill:"#60A5FA",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"0.0"})]},`${n}-${p}`)))]}),e.jsxs("g",{transform:"translate(295, 30)",children:[e.jsx("rect",{x:"0",y:"0",width:"210",height:"150",rx:"10",fill:"#064E3B",fillOpacity:"0.2",stroke:"#10B981",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"24",fill:"#6EE7B7",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"np.ones((3, 3))"}),e.jsx("text",{x:"15",y:"40",fill:"#64748B",fontSize:"10",fontFamily:"sans-serif",children:"Bias column / mask filter"}),[0,1,2].map(n=>[0,1,2].map(p=>e.jsxs("g",{transform:`translate(${20+p*56}, ${52+n*28})`,children:[e.jsx("rect",{x:"0",y:"0",width:"50",height:"24",rx:"4",fill:"#064E3B",stroke:"#34D399",strokeWidth:"1",children:e.jsx("animate",{attributeName:"stroke-opacity",values:"0.3;1;0.3",dur:"2.5s",begin:"0.3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"25",y:"16",fill:"#A7F3D0",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"1.0"})]},`${n}-${p}`)))]}),e.jsxs("g",{transform:"translate(550, 30)",children:[e.jsx("rect",{x:"0",y:"0",width:"210",height:"150",rx:"10",fill:"#78350F",fillOpacity:"0.2",stroke:"#F59E0B",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"24",fill:"#FDE68A",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"np.eye(3)"}),e.jsx("text",{x:"15",y:"40",fill:"#64748B",fontSize:"10",fontFamily:"sans-serif",children:"Identity matrix / Ridge L2"}),[0,1,2].map(n=>[0,1,2].map(p=>{const u=n===p;return e.jsxs("g",{transform:`translate(${20+p*56}, ${52+n*28})`,children:[e.jsx("rect",{x:"0",y:"0",width:"50",height:"24",rx:"4",fill:u?"#78350F":"#1E293B",stroke:u?"#F59E0B":"#475569",strokeWidth:u?"1.5":"1",children:u&&e.jsx("animate",{attributeName:"stroke-opacity",values:"0.5;1;0.5",dur:"1.8s",repeatCount:"indefinite"})}),e.jsx("text",{x:"25",y:"16",fill:u?"#FBBF24":"#94A3B8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:u?"1.0":"0.0"})]},`${n}-${p}`)}))]}),e.jsxs("g",{transform:"translate(40, 210)",children:[e.jsx("rect",{x:"0",y:"0",width:"720",height:"120",rx:"10",fill:"#18181B",stroke:"#6366F1",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"25",fill:"#A5B4FC",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"SEQUENCE COMPARISON: np.arange(0, 10, 2) vs np.linspace(0, 10, 5)"}),e.jsxs("g",{transform:"translate(20, 45)",children:[e.jsx("text",{x:"0",y:"12",fill:"#38BDF8",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"arange (step=2, exclusive stop):"}),e.jsx("line",{x1:"220",y1:"8",x2:"680",y2:"8",stroke:"#334155",strokeWidth:"2"}),[0,2,4,6,8].map((n,p)=>{const u=220+n/10*460;return e.jsxs("g",{children:[e.jsx("circle",{cx:u,cy:"8",r:"4",fill:"#38BDF8"}),e.jsx("text",{x:u,y:"24",fill:"#38BDF8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:n})]},p)}),e.jsx("circle",{cx:680,cy:"8",r:"4",fill:"#EF4444",stroke:"#7F1D1D"}),e.jsx("text",{x:"680",y:"24",fill:"#EF4444",fontSize:"8",textAnchor:"middle",fontFamily:"monospace",children:"10 ✗"})]}),e.jsxs("g",{transform:"translate(20, 80)",children:[e.jsx("text",{x:"0",y:"12",fill:"#EC4899",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"linspace (num=5, inclusive stop):"}),e.jsx("line",{x1:"220",y1:"8",x2:"680",y2:"8",stroke:"#334155",strokeWidth:"2"}),[0,2.5,5,7.5,10].map((n,p)=>{const u=220+n/10*460;return e.jsxs("g",{children:[e.jsx("circle",{cx:u,cy:"8",r:"4",fill:"#EC4899"}),e.jsx("text",{x:u,y:"24",fill:"#F472B6",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:n.toFixed(1)})]},p)})]})]})]})}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-5",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-white text-base",children:"Interactive Generator Sandbox"}),e.jsx("span",{className:"text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800",children:"Live Python Code Generator"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:[{id:"zeros",label:"np.zeros()"},{id:"ones",label:"np.ones()"},{id:"eye",label:"np.eye()"},{id:"linspace",label:"np.linspace()"}].map(n=>e.jsx("button",{onClick:()=>f(n.id),className:`p-2.5 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${i===n.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:n.label},n.id))}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:i==="zeros"||i==="ones"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Rows (Dimension 0):"}),e.jsx("input",{type:"number",min:"1",max:"6",value:o,onChange:n=>j(Math.max(1,Number(n.target.value))),className:"w-full bg-slate-900 border border-slate-700 p-2 rounded text-white"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Columns (Dimension 1):"}),e.jsx("input",{type:"number",min:"1",max:"6",value:h,onChange:n=>_(Math.max(1,Number(n.target.value))),className:"w-full bg-slate-900 border border-slate-700 p-2 rounded text-white"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Data Type (dtype):"}),e.jsx("div",{className:"p-2 bg-slate-900 border border-slate-700 rounded text-cyan-300",children:"np.float32 (4 bytes)"})]})]}):i==="eye"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Matrix Dimension N (N×N):"}),e.jsx("input",{type:"number",min:"2",max:"6",value:o,onChange:n=>j(Math.max(2,Number(n.target.value))),className:"w-full bg-slate-900 border border-slate-700 p-2 rounded text-white"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"ML Use Context:"}),e.jsx("div",{className:"p-2 bg-slate-900 border border-slate-700 rounded text-amber-300",children:"Ridge L2 Regularization (λI)"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Result Shape:"}),e.jsxs("div",{className:"p-2 bg-slate-900 border border-slate-700 rounded text-emerald-300",children:["(",o,", ",o,") Square Matrix"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Start Value (start):"}),e.jsx("input",{type:"number",value:w,onChange:n=>s(Number(n.target.value)),className:"w-full bg-slate-900 border border-slate-700 p-2 rounded text-white"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Stop Value (stop):"}),e.jsx("input",{type:"number",value:c,onChange:n=>a(Number(n.target.value)),className:"w-full bg-slate-900 border border-slate-700 p-2 rounded text-white"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"text-slate-400",children:"Sample Count (num):"}),e.jsx("input",{type:"number",min:"2",max:"10",value:l,onChange:n=>y(Math.max(2,Number(n.target.value))),className:"w-full bg-slate-900 border border-slate-700 p-2 rounded text-white"})]})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono bg-slate-900/90 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Generated NumPy Code:"}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded border border-slate-800 text-emerald-300",children:[i==="zeros"&&`arr = np.zeros((${o}, ${h}), dtype=np.float32)`,i==="ones"&&`arr = np.ones((${o}, ${h}), dtype=np.float32)`,i==="eye"&&`arr = np.eye(${o}, dtype=np.float64)`,i==="linspace"&&`arr, step = np.linspace(${w}, ${c}, num=${l}, retstep=True)`]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Array Metadata:"}),e.jsx("div",{className:"p-3 bg-slate-950 rounded border border-slate-800 text-slate-300 space-y-1",children:i==="zeros"||i==="ones"?e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["Shape: ",e.jsxs("strong",{className:"text-cyan-300",children:["(",o,", ",h,")"]})]}),e.jsxs("p",{children:["Total Size: ",e.jsx("strong",{className:"text-amber-300",children:o*h})," elements"]}),e.jsxs("p",{children:["RAM Footprint: ",e.jsxs("strong",{className:"text-emerald-300",children:[o*h*4," Bytes"]})]})]}):i==="eye"?e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["Shape: ",e.jsxs("strong",{className:"text-cyan-300",children:["(",o,", ",o,")"]})]}),e.jsxs("p",{children:["Non-zero 1s on diagonal: ",e.jsx("strong",{className:"text-amber-300",children:o})]}),e.jsxs("p",{children:["RAM Footprint: ",e.jsxs("strong",{className:"text-emerald-300",children:[o*o*8," Bytes"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["Generated Elements: ",e.jsxs("strong",{className:"text-pink-300",children:[l," points"]})]}),e.jsxs("p",{children:["Computed Step Size: ",e.jsx("strong",{className:"text-cyan-300",children:((c-w)/(l-1)).toFixed(3)})]}),e.jsxs("p",{children:["Includes Endpoints: ",e.jsxs("strong",{className:"text-emerald-300",children:["[",w," ... ",c,"]"]})]})]})})]})]})]})]})]}),r==="initializers"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"np.zeros() and np.ones() Deep Dive"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Zero-filled buffers and augmented bias column construction"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-blue-900/40 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-blue-400 uppercase",children:"1. np.zeros(shape, dtype=float64)"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Instantly requests zero-initialized memory pages via C ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"calloc()"}),". Use it when initializing weight gradient accumulators or neural network placeholder layers."]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"# 3D Tensor for video batch (16 frames, 224x224, 3 channels)"}),e.jsx("p",{className:"text-blue-300",children:"video_batch = np.zeros((16, 224, 224, 3), dtype=np.float32)"}),e.jsx("p",{className:"text-slate-400",children:"# Total size: 2,408,448 float32s = ~9.63 MB"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"2. np.ones(shape, dtype=float64)"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Allocates memory and fills every element with 1.0. Crucial for linear models where the intercept ",e.jsx("code",{className:"text-amber-300 font-mono",children:"β0"})," requires an augmented column of 1s in feature matrix X."]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"# Augmenting X with bias feature x0"}),e.jsx("p",{children:"X_raw = np.array([[2.5, 50], [3.8, 80]]) # (2, 2)"}),e.jsx("p",{children:"x0_col = np.ones((X_raw.shape[0], 1))   # (2, 1)"}),e.jsx("p",{className:"text-emerald-300",children:"X_aug = np.hstack([x0_col, X_raw])    # (2, 3)"})]})]})]})]}),r==="arange_vs_linspace"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"np.arange() vs np.linspace() Architectural Comparison"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Step-based discrete ranges versus count-based continuous coordinates"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/60 text-xs uppercase font-mono text-slate-400",children:[e.jsx("th",{className:"p-3",children:"Comparison Metric"}),e.jsx("th",{className:"p-3 text-cyan-300",children:"np.arange(start, stop, step)"}),e.jsx("th",{className:"p-3 text-pink-300",children:"np.linspace(start, stop, num)"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 text-xs sm:text-sm",children:Se.map((n,p)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:"p-3 font-bold text-white font-mono",children:n.aspect}),e.jsx("td",{className:"p-3 text-slate-300",children:n.arange}),e.jsx("td",{className:"p-3 text-slate-200",children:n.linspace})]},p))})]})})]}),r==="full_empty_eye"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"np.full(), np.empty(), and np.eye()"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Constant initializers, fast uninitialized buffers, and linear algebra matrices"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-purple-900/40 space-y-2",children:[e.jsx("span",{className:"font-bold text-purple-300 font-mono text-xs",children:"np.full(shape, fill_value)"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Initializes all elements to a custom constant (e.g. baseline -1 or 99)."}),e.jsx("div",{className:"font-mono text-[11px] bg-slate-900 p-2 rounded text-slate-300",children:"arr = np.full((3, 3), -1, dtype=np.int8)"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-rose-900/40 space-y-2",children:[e.jsx("span",{className:"font-bold text-rose-300 font-mono text-xs",children:"np.empty(shape, dtype)"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Allocates memory without zeroing bytes. Fastest raw allocation, but contains RAM garbage!"}),e.jsxs("div",{className:"font-mono text-[11px] bg-slate-900 p-2 rounded text-rose-400",children:["# Must overwrite before reading!",e.jsx("br",{}),"arr = np.empty((1000, 1000))"]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-amber-900/40 space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-300 font-mono text-xs",children:"np.eye(N, M, k)"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Identity matrix with 1s on main diagonal (k=0) or shifted diagonal."}),e.jsx("div",{className:"font-mono text-[11px] bg-slate-900 p-2 rounded text-amber-300",children:"I = np.eye(4) # 4x4 Identity"})]})]})]}),r==="cloning"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:["Template Cloning with ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"_like"})," Functions"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Cloning shape, dtype, and memory flags from reference arrays"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("p",{className:"text-sm text-slate-300",children:["When working with complex model pipelines, you frequently need a placeholder array matching an existing tensor's shape and dtype. Using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.zeros_like()"}),", ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"np.ones_like()"}),", or ",e.jsx("code",{className:"text-purple-300 font-mono",children:"np.full_like()"})," avoids writing boilerplate:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-900 rounded border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-slate-400",children:"# Verbose manual method:"}),e.jsx("p",{children:"grad = np.zeros(weights.shape, dtype=weights.dtype, order='C')"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded border border-emerald-900/50 space-y-1",children:[e.jsx("span",{className:"text-emerald-400",children:"# Idiomatic template cloning:"}),e.jsx("p",{children:"grad = np.zeros_like(weights)"})]})]})]})]}),r==="ml_uses"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Concrete Machine Learning Applications"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Where each function fits inside practical ML algorithms"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:Pe.map((n,p)=>e.jsxs("div",{className:`p-5 rounded-xl border ${n.color} space-y-2`,children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsx("h3",{className:"font-bold text-white font-mono text-sm",children:n.fn})}),e.jsx("div",{className:"font-mono text-xs bg-slate-950 p-2 rounded border border-slate-800 text-slate-200",children:n.example}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("strong",{className:"text-slate-100",children:"Purpose:"})," ",n.purpose]}),e.jsxs("p",{className:"text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-200",children:"ML Pipeline Role:"})," ",n.mlUse]})]},p))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect zeros/ones initialization, arange vs linspace, empty/eye matrices, or ML meshgrids"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:I.map(n=>e.jsxs("button",{onClick:()=>v(n.id),className:`p-3 rounded-xl border text-left transition-all ${m===n.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${m===n.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:n.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:n.title})]},n.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:t.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:t.summary})]})}),e.jsx(P,{fileModule:t.code,title:t.fileName})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Best Practices"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Avoid these frequent initialisation mistakes"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 1: Missing Shape Tuple Parentheses"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"np.zeros(3, 4)"})," treats 4 as the dtype parameter, raising a TypeError."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# WRONG:"})," np.zeros(3, 4)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# CORRECT:"})," np.zeros((3, 4))"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 2: Accumulating on np.empty()"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Performing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr += x"})," on an uninitialized ",e.jsx("code",{className:"text-slate-200",children:"empty()"})," buffer corrupts your sum with RAM garbage."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# CORRUPTED:"})," acc = np.empty((3, 3)); acc += grad",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# SAFE:"})," acc = np.zeros((3, 3)); acc += grad"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 3: Floating Steps in np.arange()"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Floating point rounding errors in ",e.jsx("code",{className:"text-amber-300 font-mono",children:"np.arange(0, 0.3, 0.1)"})," can unpredictably exclude the last point."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# UNSTABLE:"})," np.arange(0.0, 1.0, 0.1)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# STABLE:"})," np.linspace(0.0, 1.0, 11)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 4: Unnecessary float64 Memory Allocation"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Defaulting to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"float64"})," for neural networks doubles GPU VRAM usage without training gain."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-amber-400",children:"# 8 Bytes:"})," np.zeros((1000, 1000)) # 8.0 MB",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# 4 Bytes:"})," np.zeros((1000, 1000), dtype=np.float32) # 4.0 MB"]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Think About This... (Interactive Concept Checks)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Test your mental model of array generator functions"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{id:1,q:"How many points does np.linspace(0, 10, 5) return, and what are they?",a:"5 points: [0.0, 2.5, 5.0, 7.5, 10.0]. The step size is (10 - 0) / (5 - 1) = 2.5."},{id:2,q:"Why is np.eye() used in Ridge Regression normal equations?",a:"It adds λ * I to X^T X, ensuring the matrix is strictly non-singular (invertible) and shrinking collinear feature weights."},{id:3,q:"What is the difference between np.logspace(-3, 0, 4) and np.geomspace(0.001, 1, 4)?",a:"They produce the exact same array [0.001, 0.01, 0.1, 1.0]. logspace takes exponents; geomspace takes actual boundary numbers."}].map(n=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsx("p",{className:"text-xs font-semibold text-slate-200",children:n.q}),e.jsx("div",{children:x===n.id?e.jsx("div",{className:"p-2.5 rounded bg-indigo-950/40 border border-indigo-700/50 text-xs text-indigo-200 mt-2",children:n.a}):e.jsx("button",{onClick:()=>N(n.id),className:"w-full py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded transition-all cursor-pointer border border-slate-700",children:"Reveal Answer"})})]},n.id))})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(S,{title:"NumPy Array Creation Functions — Frequently Asked Questions",questions:_e})}),e.jsx("section",{className:"space-y-4",children:e.jsx(A,{content:we,title:"NumPy Array Creation Functions Quick Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 4 Note",downloadFileName:"numpy_array_creation_functions_note.txt"})}),e.jsx(k,{note:"In our Barrackpore machine learning labs, students like Susmita and Mahima frequently ask whether to use np.arange or np.linspace when plotting loss functions and decision boundaries. My golden rule: if you want exact step counts or smooth plots, always choose np.linspace! And remember to use np.ones() whenever you need to add an intercept column x0 to your feature matrix X. — Sukanta Hui"})]})},De=Object.freeze(Object.defineProperty({__proto__:null,default:Ae},Symbol.toStringTag,{value:"Module"}));export{Me as T,Fe as a,Ie as b,Ee as c,De as d};
