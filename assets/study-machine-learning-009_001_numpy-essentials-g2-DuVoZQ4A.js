import{b as c,j as e,R as se}from"./vendor-react-core-ChRuzK86.js";import{a as L}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as X,P as q,T as O}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const ne=`"""\r
================================================================================\r
Topic 10 - Script 01: Vectorized Element-Wise Arithmetic Operations\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Standard arithmetic operators: +, -, *, /, //, %, **\r
- Array-Array and Array-Scalar vectorized arithmetic\r
- Performance comparison: Vectorized C loops vs Python list comprehensions\r
================================================================================\r
"""\r
\r
import time\r
import numpy as np\r
\r
def demonstrate_elementwise_arithmetic():\r
    print("=" * 65)\r
    print("1. BASIC ELEMENT-WISE OPERATIONS")\r
    print("=" * 65)\r
\r
    a = np.array([10, 20, 30, 40], dtype=np.float64)\r
    b = np.array([2,   4,  5,  8], dtype=np.float64)\r
\r
    print("Array a:", a)\r
    print("Array b:", b)\r
    print("-" * 40)\r
    print("Addition       (a + b) :", a + b)\r
    print("Subtraction    (a - b) :", a - b)\r
    print("Multiplication (a * b) :", a * b)\r
    print("Division       (a / b) :", a / b)\r
    print("Power          (a ** 2):", a ** 2)\r
    print("Modulus        (a % b) :", a % b)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. SPEED BENCHMARK: 1,000,000 ELEMENTS ADDITION")\r
    print("=" * 65)\r
    \r
    n = 1_000_000\r
    py_a = list(range(n))\r
    py_b = list(range(n))\r
    np_a = np.arange(n)\r
    np_b = np.arange(n)\r
\r
    # Pure Python loop\r
    t0 = time.perf_counter()\r
    py_res = [x + y for x, y in zip(py_a, py_b)]\r
    t_py = (time.perf_counter() - t0) * 1000\r
\r
    # NumPy SIMD Vectorized addition\r
    t0 = time.perf_counter()\r
    np_res = np_a + np_b\r
    t_np = (time.perf_counter() - t0) * 1000\r
\r
    print(f"Pure Python loop time : {t_py:.2f} ms")\r
    print(f"NumPy vectorized time : {t_np:.2f} ms")\r
    print(f"Speedup Factor        : {t_py / t_np:.1f}x faster!")\r
\r
if __name__ == "__main__":\r
    demonstrate_elementwise_arithmetic()\r
`,ie=`"""\r
================================================================================\r
Topic 10 - Script 02: Element-Wise (Hadamard) Product vs Matrix Dot Product\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Hadamard Product: A * B (Element-wise multiplication, requires identical shapes)\r
- Matrix Product  : A @ B or np.dot(A, B) (Linear algebra matrix multiplication)\r
- Inner dimension matching rule: (M, K) @ (K, N) -> (M, N)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def compare_multiplication_types():\r
    print("=" * 65)\r
    print("HADAMARD PRODUCT (*) vs MATRIX MULTIPLICATION (@)")\r
    print("=" * 65)\r
\r
    A = np.array([\r
        [1, 2],\r
        [3, 4]\r
    ])\r
\r
    B = np.array([\r
        [5, 6],\r
        [7, 8]\r
    ])\r
\r
    print("Matrix A:\\n", A)\r
    print("\\nMatrix B:\\n", B)\r
\r
    # 1. Element-wise product (A * B)\r
    hadamard = A * B\r
    print("\\n1. Element-wise Product (A * B):\\n", hadamard)\r
    print("   Calculation: [1*5, 2*6] = [5, 12]; [3*7, 4*8] = [21, 32]")\r
\r
    # 2. Matrix Dot product (A @ B)\r
    mat_mul = A @ B\r
    print("\\n2. Matrix Dot Product (A @ B or np.dot(A, B)):\\n", mat_mul)\r
    print("   Calculation: Row 0 . Col 0 = 1*5 + 2*7 = 19; Row 0 . Col 1 = 1*6 + 2*8 = 22")\r
    print("                Row 1 . Col 0 = 3*5 + 4*7 = 43; Row 1 . Col 1 = 3*6 + 4*8 = 50")\r
\r
    print("\\n[CRITICAL ML DISTINCTION]:")\r
    print("Use '*' for feature scaling, dropout masks, and loss calculations.")\r
    print("Use '@' or np.dot() for linear layer forward passes (X @ W + b).")\r
\r
if __name__ == "__main__":\r
    compare_multiplication_types()\r
`,oe=`"""\r
================================================================================\r
Topic 10 - Script 03: In-Place Arithmetic Operators (+=, -=, *=, /=) & RAM\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Memory efficiency of in-place operators: +=, -=, *=, /=\r
- Comparing memory addresses: \`a += b\` (Same buffer) vs \`a = a + b\` (New buffer allocation)\r
- In-place type casting rule: TypeError / Cannot cast ufunc output\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_inplace_arithmetic():\r
    print("=" * 65)\r
    print("MEMORY RE-USE: \`a += b\` vs \`a = a + b\`")\r
    print("=" * 65)\r
\r
    # In-Place Addition\r
    a_inplace = np.array([10.0, 20.0, 30.0])\r
    orig_addr_1 = a_inplace.ctypes.data\r
    print("Initial address of a_inplace:", hex(orig_addr_1))\r
\r
    a_inplace += 5.0\r
    new_addr_1 = a_inplace.ctypes.data\r
    print("Address after \`a_inplace += 5.0\`:", hex(new_addr_1))\r
    print("Addresses Match:", orig_addr_1 == new_addr_1, "(Zero memory allocation!)")\r
\r
    print("\\n" + "-" * 50)\r
    # Standard Out-of-Place Addition\r
    a_outplace = np.array([10.0, 20.0, 30.0])\r
    orig_addr_2 = a_outplace.ctypes.data\r
    print("Initial address of a_outplace:", hex(orig_addr_2))\r
\r
    a_outplace = a_outplace + 5.0\r
    new_addr_2 = a_outplace.ctypes.data\r
    print("Address after \`a_outplace = a_outplace + 5.0\`:", hex(new_addr_2))\r
    print("Addresses Match:", orig_addr_2 == new_addr_2, "(Allocated a brand new array!)")\r
\r
if __name__ == "__main__":\r
    demonstrate_inplace_arithmetic()\r
`,le=`"""\r
================================================================================\r
Topic 10 - Script 04: Vectorized ML Loss Functions & Gradient Updates\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Implementing Mean Squared Error (MSE): 1/N * sum((y_pred - y_true)**2)\r
- Implementing Mean Absolute Error (MAE): 1/N * sum(abs(y_pred - y_true))\r
- Performing vectorized Gradient Descent parameter updates: w -= lr * grad_w\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ml_arithmetic():\r
    print("=" * 65)\r
    print("1. VECTORIZED LOSS FUNCTION IMPLEMENTATION")\r
    print("=" * 65)\r
\r
    # Ground truth student marks\r
    y_true = np.array([85.0, 92.0, 78.0, 90.0, 65.0])\r
    # Model predictions\r
    y_pred = np.array([80.0, 95.0, 75.0, 88.0, 70.0])\r
\r
    print("Ground Truth y_true :", y_true)\r
    print("Predictions  y_pred :", y_pred)\r
\r
    # Raw residuals / error vector\r
    errors = y_pred - y_true\r
    print("\\nResiduals (y_pred - y_true):", errors)\r
\r
    # 1. Mean Squared Error (MSE Loss)\r
    mse = np.mean(errors ** 2)\r
    print(f"Mean Squared Error (MSE)   : {mse:.2f}")\r
\r
    # 2. Mean Absolute Error (MAE Loss)\r
    mae = np.mean(np.abs(errors))\r
    print(f"Mean Absolute Error (MAE)  : {mae:.2f}")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. VECTORIZED GRADIENT DESCENT STEP")\r
    print("=" * 65)\r
    \r
    # Weights vector for 3 features: [w1, w2, w3]\r
    weights = np.array([1.5, 0.8, -0.4])\r
    # Gradients computed during backward pass: dL/dw\r
    grad_w = np.array([0.25, -0.10, 0.05])\r
    # Learning rate (eta)\r
    lr = 0.01\r
\r
    print("Initial Weights:", weights)\r
    print("Gradients (dL) :", grad_w)\r
\r
    # In-place parameter update: w = w - lr * grad_w\r
    weights -= lr * grad_w\r
    print("Updated Weights:", weights)\r
\r
if __name__ == "__main__":\r
    demonstrate_ml_arithmetic()\r
`,de=`========================================================\r
NUMPY ESSENTIALS — TOPIC 10: ARRAY ARITHMETIC OPERATIONS\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9 • Module 1\r
========================================================\r
\r
1. WHAT ARE ELEMENT-WISE ARITHMETIC OPERATIONS?\r
------------------------------------------------\r
In NumPy, standard arithmetic operators (+, -, *, /, //, %, **)\r
are applied element-by-element across matching positions in arrays.\r
\r
Python List vs NumPy Array:\r
  list1 + list2  -> Concatenates lists: [1, 2] + [3, 4] = [1, 2, 3, 4]\r
  arr1 + arr2    -> Element-wise sum:   [1, 2] + [3, 4] = [4, 6]\r
\r
2. OPERATORS & EQUIVALENT UFUNCS:\r
----------------------------------\r
  Operation          Operator    Equivalent ufunc\r
  -----------------  ---------   ------------------\r
  Addition           a + b       np.add(a, b)\r
  Subtraction        a - b       np.subtract(a, b)\r
  Multiplication     a * b       np.multiply(a, b)  [Hadamard product]\r
  Division           a / b       np.divide(a, b)    [True float division]\r
  Floor Division     a // b      np.floor_divide(a, b)\r
  Modulus / Remainder a % b      np.remainder(a, b)\r
  Exponentiation     a ** b      np.power(a, b)\r
\r
3. ELEMENT-WISE MULTIPLICATION (*) vs MATRIX MULTIPLICATION (@):\r
-----------------------------------------------------------------\r
  - a * b : Multiplies matching elements at (i, j). Shapes must match.\r
  - a @ b : Linear algebra matrix product (dot product of rows x cols).\r
\r
4. IN-PLACE ARITHMETIC (+=, -=, *=, /=):\r
-----------------------------------------\r
  arr += 5   # Modifies original memory buffer in-place without new allocation\r
  ⚠️ DTYPE TRAP:\r
  int_arr = np.array([1, 2, 3])\r
  int_arr += 2.5  # Raises TypeError (cannot cast float64 into int32 in-place)\r
\r
5. ARITHMETIC IN MACHINE LEARNING PIPELINES:\r
---------------------------------------------\r
1. Image Normalization:\r
   normalized_img = img / 255.0   # Scale [0, 255] -> [0.0, 1.0]\r
\r
2. Min-Max Feature Scaling:\r
   X_scaled = (X - X.min()) / (X.max() - X.min())\r
\r
3. Z-Score Feature Standardization:\r
   X_std = (X - X.mean()) / X.std()\r
\r
4. Mean Squared Error (MSE) Loss:\r
   residuals = y_pred - y_true\r
   mse = np.mean(residuals ** 2)\r
\r
5. Linear Model Hypothesis:\r
   y_hat = X * weight + bias\r
\r
6. QUICK REVISION CHECKLIST:\r
-----------------------------\r
  □ All standard math operators execute element-by-element\r
  □ * is Hadamard product; @ is matrix multiplication\r
  □ Division by zero in NumPy produces 'inf' or 'nan' with a warning (not a crash)\r
  □ In-place operators (+=, *=) save RAM by avoiding new allocations\r
  □ Watch out for typecasting errors with in-place float additions\r
  □ Feature scaling (Z-score, Min-Max) relies on vectorized arithmetic\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,Q=[{id:1,question:"What is the key difference between adding two Python lists vs adding two NumPy ndarrays?",options:["`list1 + list2` concatenates the two lists end-to-end, while `arr1 + arr2` performs element-wise addition across corresponding positions","`list1 + list2` calculates the sum, while `arr1 + arr2` raises an error","They behave identically","`arr1 + arr2` converts all numbers to strings"],correctAnswer:0,explanation:"In standard Python, `[1, 2] + [3, 4]` produces `[1, 2, 3, 4]` (concatenation). In NumPy, `np.array([1, 2]) + np.array([3, 4])` executes element-wise vector addition, yielding `array([4, 6])`."},{id:2,question:"What is the result of `np.array([2, 4, 6]) * np.array([3, 2, 5])`?",options:["`array([6, 8, 30])`","A single dot product scalar `44`","`array([5, 6, 11])`","A 3x3 matrix"],correctAnswer:0,explanation:"The `*` operator in NumPy performs element-wise multiplication (also known as the Hadamard product): 2*3=6, 4*2=8, 6*5=30, yielding `array([6, 8, 30])`."},{id:3,question:"Which operator is used for linear algebra matrix multiplication (dot product) in modern Python/NumPy?",options:["`@` (e.g. `A @ B`) or `np.dot(A, B)`","`*` (e.g. `A * B`)","`**` (e.g. `A ** B`)","`&` (e.g. `A & B`)"],correctAnswer:0,explanation:"`@` is Python's dedicated matrix multiplication operator, equivalent to `np.matmul(A, B)` or `np.dot(A, B)`. The standard `*` operator is strictly reserved for element-by-element Hadamard multiplication."},{id:4,question:"What is the equivalent Universal Function (ufunc) for the `-` subtraction operator in NumPy?",options:["np.subtract(a, b)","np.sub(a, b)","np.minus(a, b)","np.diff(a, b)"],correctAnswer:0,explanation:"`np.subtract(a, b)` is the underlying C-implemented universal function called by the `-` operator."},{id:5,question:"What happens when dividing by zero in NumPy, e.g. `np.array([10.0]) / np.array([0.0])`?",options:["NumPy prints a RuntimeWarning and returns `array([inf])` without crashing the program","Python crashes immediately with a `ZeroDivisionError`","NumPy converts the number to 0","The program enters an infinite loop"],correctAnswer:0,explanation:"Unlike pure Python which raises `ZeroDivisionError: division by zero`, NumPy follows IEEE 754 floating point standards. It emits a `RuntimeWarning: divide by zero encountered in divide` and returns positive infinity (`np.inf`), negative infinity (`-np.inf`), or `np.nan` (for 0.0 / 0.0)."},{id:6,question:"What is the value of `0.0 / 0.0` in a NumPy floating-point array?",options:["`nan` (Not a Number)","`0.0`","`inf`","`1.0`"],correctAnswer:0,explanation:"In IEEE 754 arithmetic, 0 divided by 0 is mathematically undefined, so NumPy returns `np.nan` (Not a Number)."},{id:7,question:"Why does `int_arr += 1.5` raise a TypeError if `int_arr` has dtype `int32`?",options:["Because in-place assignment (`+=`) cannot change the array's underlying dtype from integer to float in the existing memory buffer","Because NumPy doesn't support floating point numbers","Because 1.5 is an invalid number in Python","Because addition is only supported for integers"],correctAnswer:0,explanation:"In-place operations modify the existing memory buffer in-place. Because an integer array buffer cannot store 64-bit floating point decimals without reallocating memory, NumPy enforces safe casting and raises `TypeError: Cannot cast ufunc 'add' output from dtype('float64') to dtype('int32') with casting rule 'same_kind'`."},{id:8,question:"How do you normalize grayscale image pixels with range [0, 255] into floating point range [0.0, 1.0] in one line?",options:["normalized_img = img / 255.0","normalized_img = img.normalize(255)","normalized_img = img % 255","normalized_img = img // 255"],correctAnswer:0,explanation:"Scalar division `img / 255.0` divides every pixel intensity by 255.0 via vectorized broadcasting, scaling all values into the standard neural network input range `[0.0, 1.0]`."},{id:9,question:"What is the NumPy formula for Min-Max feature normalization to scale array `X` into range [0, 1]?",options:["(X - X.min()) / (X.max() - X.min())","(X - X.mean()) / X.std()","X / X.sum()","(X.max() - X) / X.min()"],correctAnswer:0,explanation:"Min-Max scaling subtracts the minimum value from each element and divides by the range `(X.max() - X.min())`, bounding all features strictly between 0 and 1."},{id:10,question:"What is the NumPy formula for Z-Score Standardization (StandardScaler)?",options:["(X - X.mean()) / X.std()","(X - X.min()) / (X.max() - X.min())","X / np.sqrt(X)","(X - X.median()) / X.mean()"],correctAnswer:0,explanation:"Z-score standardization centers data around a mean of 0 (`mu = 0`) and standard deviation of 1 (`sigma = 1`) by subtracting the mean and dividing by the standard deviation: `(X - X.mean()) / X.std()`."},{id:11,question:"How do you calculate Mean Squared Error (MSE) between predicted array `y_pred` and actual array `y_true` in NumPy?",options:["np.mean((y_pred - y_true) ** 2)","np.sum(y_pred - y_true) ** 2","np.std(y_pred - y_true)","(y_pred - y_true).mean()"],correctAnswer:0,explanation:"`y_pred - y_true` computes residuals, `** 2` squares each residual element-wise, and `np.mean()` computes the average squared error, which is the definition of MSE."},{id:12,question:"What is the return dtype of true division `np.array([10, 20]) / np.array([2, 4])`?",options:["`float64`","`int32`","`int64`","`object`"],correctAnswer:0,explanation:"In Python 3 and NumPy, the true division operator `/` always produces floating point outputs (`float64` by default), even when the division divides evenly."},{id:13,question:"How do you perform integer floor division in NumPy to discard decimal fractions?",options:["a // b","a / b","a % b","np.int_div(a, b)"],correctAnswer:0,explanation:"The floor division operator `//` (or `np.floor_divide(a, b)`) divides elements and rounds down to the nearest integer."},{id:14,question:"What is `np.array([10, 15, 22]) % 4`?",options:["`array([2, 3, 2])`","`array([2.5, 3.75, 5.5])`","`array([2, 3, 5])`","`array([0, 0, 0])`"],correctAnswer:0,explanation:"The modulus operator `%` returns the remainder after division: 10 % 4 = 2, 15 % 4 = 3, 22 % 4 = 2, resulting in `array([2, 3, 2])`."},{id:15,question:"What is the memory advantage of using `arr += 10` instead of `arr = arr + 10` for a 1-Gigabyte tensor?",options:["`arr += 10` modifies the memory buffer in-place without allocating an extra 1 GB of RAM, whereas `arr = arr + 10` creates a temporary 1 GB array before reassigning","`arr += 10` compresses the array","`arr += 10` converts the array to integer","There is no memory difference"],correctAnswer:0,explanation:"In-place operations (`+=`, `*=`, `-=`) write computed values directly into the existing memory buffer without allocating heap memory for a new array, saving RAM and eliminating garbage collection overhead."},{id:16,question:"What error occurs if you attempt to add two arrays with incompatible shapes, e.g. `np.zeros((3, 4)) + np.zeros((2, 5))`?",options:["ValueError: operands could not be broadcast together with shapes (3,4) (2,5)","IndexError: index out of range","TypeError: invalid shapes","ShapeError: dimension mismatch"],correctAnswer:0,explanation:"NumPy requires arrays to have identical shapes or broadcastable dimensions. Incompatible shapes raise `ValueError: operands could not be broadcast together`."},{id:17,question:"How do you calculate Root Mean Squared Error (RMSE) in NumPy?",options:["np.sqrt(np.mean((y_pred - y_true) ** 2))","np.mean(y_pred - y_true)","np.mean(np.sqrt(y_pred - y_true))","np.sum(np.abs(y_pred - y_true))"],correctAnswer:0,explanation:"RMSE is the square root of the Mean Squared Error: `np.sqrt(np.mean((y_pred - y_true) ** 2))`."},{id:18,question:"What is the result of `np.array([2, 3, 4]) ** 3`?",options:["`array([8, 27, 64])`","`array([6, 9, 12])`","`array([8, 9, 64])`","`array([1, 1, 1])`"],correctAnswer:0,explanation:"The `**` operator raises each element to the power of 3: 2^3 = 8, 3^3 = 27, 4^3 = 64, yielding `array([8, 27, 64])`."},{id:19,question:"How is a linear regression hypothesis vector `y_hat` computed for a single feature vector `X`, weight `w`, and bias `b`?",options:["y_hat = X * w + b","y_hat = X @ w @ b","y_hat = (X + w) * b","y_hat = X ** w + b"],correctAnswer:0,explanation:"In vectorized single-variable linear regression, each feature value in `X` is multiplied by slope weight `w` and added to intercept bias `b`: `y_hat = X * w + b`."},{id:20,question:"What does `np.negative(arr)` do to an array?",options:["Negates every element element-wise (equivalent to `-arr`)","Reverses the array","Sets all positive numbers to 0","Returns True if array contains negative numbers"],correctAnswer:0,explanation:"`np.negative(arr)` is the ufunc for numerical negation, multiplying each element by -1."},{id:21,question:"If `arr = np.array([-5, 10, -15, 20])`, what does `np.abs(arr)` return?",options:["`array([5, 10, 15, 20])`","`array([-5, 10, -15, 20])`","`array([0, 10, 0, 20])`","`array([5, -10, 15, -20])`"],correctAnswer:0,explanation:"`np.abs(arr)` (or `np.absolute(arr)`) computes the absolute magnitude of each element, removing negative signs."},{id:22,question:"Why is vectorized NumPy arithmetic faster than writing a Python `for` loop?",options:["NumPy runs in compiled C loops utilizing CPU vector registers and SIMD instructions without Python interpreter type-checking per iteration","NumPy uses quantum computing","NumPy compiles code into JavaScript","NumPy automatically skips odd numbers"],correctAnswer:0,explanation:"NumPy arrays are stored in contiguous memory blocks. Arithmetic ufuncs execute compiled C loops that take advantage of CPU SIMD (Single Instruction Multiple Data) pipelines, bypassing Python's dynamic type inspection."},{id:23,question:"What does `np.reciprocal(np.array([2.0, 4.0, 5.0]))` calculate?",options:["`array([0.5, 0.25, 0.2])` (equivalent to `1.0 / arr`)","`array([2.0, 4.0, 5.0])`","`array([-2.0, -4.0, -5.0])`","`array([4.0, 16.0, 25.0])`"],correctAnswer:0,explanation:"`np.reciprocal(x)` computes `1 / x` element-wise: 1/2.0 = 0.5, 1/4.0 = 0.25, 1/5.0 = 0.2."},{id:24,question:"How do you calculate Mean Absolute Error (MAE) loss in NumPy?",options:["np.mean(np.abs(y_pred - y_true))","np.mean((y_pred - y_true) ** 2)","np.sum(y_pred - y_true)","np.std(np.abs(y_pred - y_true))"],correctAnswer:0,explanation:"Mean Absolute Error takes the absolute difference of residuals `np.abs(y_pred - y_true)` and averages them with `np.mean()`."},{id:25,question:"What is Sukanta Hui's golden rule for arithmetic normalization in Barrackpore ML labs?",options:["Always cast integer datasets to floating point (`float32` or `float64`) before applying division or in-place transformations to avoid integer truncation and casting errors","Always round marks to the nearest 10","Never normalize features with more than 3 decimal places","Always multiply features by 100 instead of dividing"],correctAnswer:0,explanation:"Because division produces floats and in-place operations require compatible dtypes, always ensure arrays are typed as `float32` or `float64` before running scaling and normalization pipelines."}],W=[{id:"part1",fileName:"01_vectorized_elementwise_arithmetic.py",title:"1. Vectorized Element-Wise Arithmetic",badge:"Arithmetic Basics",code:ne,summary:"Demonstrates +, -, *, /, //, %, ** operators and compares 1M elements execution against pure Python loops."},{id:"part2",fileName:"02_elementwise_product_vs_dot_product.py",title:"2. Hadamard Product (*) vs Matrix Dot (@)",badge:"Hadamard vs Dot",code:ie,summary:"Clarifies element-wise multiplication vs matrix dot product (@ / np.dot) and inner-dimension alignment rules in ML."},{id:"part3",fileName:"03_in_place_arithmetic_memory_mutations.py",title:"3. In-Place Operators (+=, *=) & RAM",badge:"In-Place & Memory",code:oe,summary:"Proves that in-place operators reuse memory buffers (identical ctypes.data) and avoids redundant temporary array allocations."},{id:"part4",fileName:"04_ml_loss_functions_and_gradient_step.py",title:"4. ML Loss Functions & Gradient Updates",badge:"MSE & Gradient Step",code:le,summary:"Computes vectorized Mean Squared Error (MSE) / MAE losses and performs gradient descent parameter updates (w -= lr * grad)."}],U=[{id:"add",label:"Addition (+)",symbol:"+",ufunc:"np.add(A, B)",desc:"Element-wise summation"},{id:"sub",label:"Subtraction (-)",symbol:"-",ufunc:"np.subtract(A, B)",desc:"Element-wise difference"},{id:"mul",label:"Multiplication (*)",symbol:"*",ufunc:"np.multiply(A, B)",desc:"Hadamard element-wise product"},{id:"div",label:"True Division (/)",symbol:"/",ufunc:"np.divide(A, B)",desc:"True floating-point division"},{id:"floor_div",label:"Floor Division (//)",symbol:"//",ufunc:"np.floor_divide(A, B)",desc:"Integer floor quotient"},{id:"mod",label:"Modulus (%)",symbol:"%",ufunc:"np.remainder(A, B)",desc:"Remainder after division"},{id:"pow",label:"Power (**)",symbol:"**",ufunc:"np.power(A, B)",desc:"Element-wise exponentiation"}],ce=()=>{const[n,v]=c.useState("interactive_calculator"),[_,E]=c.useState("part1"),p=W.find(t=>t.id===_)||W[0],[M,j]=c.useState([75,82,90,68]),[B,m]=c.useState([5,8,10,4]),[C,b]=c.useState("add"),[d,N]=c.useState([45,60,75,90,100]),[f,i]=c.useState([48,58,79,88,95]),l=U.find(t=>t.id===C)||U[0],g=M.map((t,y)=>{const S=B[y];switch(C){case"add":return t+S;case"sub":return t-S;case"mul":return t*S;case"div":return S===0?"inf":parseFloat((t/S).toFixed(2));case"floor_div":return S===0?"inf":Math.floor(t/S);case"mod":return S===0?"nan":t%S;case"pow":return Math.pow(t,S);default:return t+S}}),x=Math.min(...d),r=Math.max(...d)-x||1,o=d.map(t=>parseFloat(((t-x)/r).toFixed(3))),u=d.reduce((t,y)=>t+y,0)/d.length,h=d.reduce((t,y)=>t+Math.pow(y-u,2),0)/d.length,A=Math.sqrt(h)||1,k=d.map(t=>parseFloat(((t-u)/A).toFixed(3))),z=f.map((t,y)=>t-d[y]),P=z.map(t=>t*t),D=(P.reduce((t,y)=>t+y,0)/P.length).toFixed(2),F=Math.sqrt(parseFloat(D)).toFixed(2);return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 10"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"➕ Array Arithmetic Operations"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:"a + b • a * b (Hadamard) • (X - μ) / σ • MSE"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering vectorized element-wise math, in-place memory mutations, Hadamard vs dot products, and ML loss calculations."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"interactive_calculator",label:"🧮 Vector Arithmetic Sandbox",icon:"➕"},{id:"hadamard_vs_dot",label:"✖️ Hadamard (*) vs Dot (@)",icon:"📐"},{id:"inplace_mutator",label:"⚡ In-Place (+=) & Memory",icon:"💾"},{id:"ml_scaling_loss",label:"🤖 ML Normalization & MSE Loss",icon:"🎯"}].map(t=>e.jsxs("button",{onClick:()=>v(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${n===t.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:t.icon}),e.jsx("span",{children:t.label})]},t.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[n==="interactive_calculator"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🧮 Interactive Vector Arithmetic Sandbox"})}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Select an operation below to execute element-wise arithmetic across matching student mark positions in NumPy."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:U.map(t=>e.jsx("button",{onClick:()=>b(t.id),className:`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${C===t.id?"bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md scale-105":"bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:t.label},t.id))})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-3 py-1 rounded-md text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-mono",children:["result = arrA ",l.symbol," arrB"]}),e.jsxs("span",{className:"text-xs text-slate-400",children:["Equivalent ufunc: ",e.jsx("code",{className:"text-blue-400 font-mono",children:l.ufunc})]})]}),e.jsx("span",{className:"text-xs text-slate-300 italic",children:l.desc})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6",children:[e.jsx("div",{className:"grid grid-cols-4 gap-3 text-center font-mono",children:["Debangshu","Susmita","Swadeep","Tuhina"].map((t,y)=>e.jsxs("div",{className:"text-xs text-slate-400 font-sans font-bold",children:["Student #",y,": ",t]},y))}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-xs text-blue-400 font-mono font-bold",children:"Array A (Base Marks):"}),e.jsx("div",{className:"grid grid-cols-4 gap-3",children:M.map((t,y)=>e.jsx("input",{type:"number",value:t,onChange:S=>{const s=[...M];s[y]=parseFloat(S.target.value)||0,j(s)},className:"bg-slate-900 border border-blue-500/40 rounded-lg p-2 text-center font-mono font-bold text-white text-sm focus:border-blue-400 focus:outline-none"},y))})]}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("span",{className:"px-4 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-base font-bold border border-emerald-500/40 shadow",children:[l.symbol," (",l.label,")"]})}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-xs text-purple-400 font-mono font-bold",children:"Array B (Modifiers / Scores):"}),e.jsx("div",{className:"grid grid-cols-4 gap-3",children:B.map((t,y)=>e.jsx("input",{type:"number",value:t,onChange:S=>{const s=[...B];s[y]=parseFloat(S.target.value)||0,m(s)},className:"bg-slate-900 border border-purple-500/40 rounded-lg p-2 text-center font-mono font-bold text-white text-sm focus:border-purple-400 focus:outline-none"},y))})]}),e.jsxs("div",{className:"pt-4 border-t border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs text-emerald-400 font-mono font-bold uppercase tracking-wider",children:["Computed Output Vector (arrA ",l.symbol," arrB):"]}),e.jsx("span",{className:"text-xs font-mono text-slate-400",children:"shape: (4,) • dtype: float64"})]}),e.jsx("div",{className:"grid grid-cols-4 gap-3",children:g.map((t,y)=>e.jsxs("div",{className:"bg-gradient-to-br from-emerald-600/30 to-blue-600/30 border-2 border-emerald-400 rounded-lg p-3 text-center font-mono font-bold text-white text-base shadow-lg shadow-emerald-950/40",children:[t,e.jsxs("span",{className:"block text-[10px] text-emerald-300/80 font-normal",children:[M[y]," ",l.symbol," ",B[y]]})]},y))})]})]})]})}),n==="hadamard_vs_dot"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"✖️ Element-Wise Hadamard (*) vs Matrix Multiplication (@)"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Understand the fundamental linear algebra distinction between multiplying corresponding cells vs computing row-by-column dot products."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-base font-bold text-emerald-400 font-mono",children:"1. Element-Wise: A * B"}),e.jsx("span",{className:"text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-300 rounded border border-emerald-500/30",children:"Hadamard Product"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Multiplies matching cells at position ",e.jsx("code",{className:"text-white",children:"(i, j)"}),". Both matrices must have identical dimensions."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"# A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]"}),e.jsxs("p",{className:"text-emerald-300",children:["A * B = [[1*5, 2*6],",e.jsx("br",{}),"        [3*7, 4*8]]"]}),e.jsx("p",{className:"text-white font-bold pt-1",children:"➔ [[5, 12], [21, 32]]"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-blue-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-base font-bold text-blue-400 font-mono",children:"2. Matrix Multiplication: A @ B"}),e.jsx("span",{className:"text-xs px-2 py-0.5 bg-blue-500/10 text-blue-300 rounded border border-blue-500/30",children:"np.matmul / np.dot"})]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Computes linear algebra dot products between rows of A and columns of B. Inner dimensions must match."}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"# A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]"}),e.jsxs("p",{className:"text-blue-300",children:["Row 0 dot Col 0: 1*5 + 2*7 = 19",e.jsx("br",{}),"Row 0 dot Col 1: 1*6 + 2*8 = 22",e.jsx("br",{}),"Row 1 dot Col 0: 3*5 + 4*7 = 43",e.jsx("br",{}),"Row 1 dot Col 1: 3*6 + 4*8 = 50"]}),e.jsx("p",{className:"text-white font-bold pt-1",children:"➔ [[19, 22], [43, 50]]"})]})]})]})]})}),n==="inplace_mutator"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"⚡ In-Place Arithmetic Mutations (+=, *=) & RAM Efficiency"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Understand how in-place operators reuse existing memory buffers to avoid gigabytes of garbage collection overhead during model training."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm font-bold font-mono text-emerald-300 bg-slate-900 px-2 py-1 rounded",children:"arr += 10 (In-Place)"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"Zero Extra RAM"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Directly updates the original memory buffer without creating intermediate array copies on the heap."}),e.jsx("div",{className:"bg-slate-900 p-2.5 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# For a 10 GB dataset:",e.jsx("br",{}),"X += offset # Uses exactly 10 GB"]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-rose-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm font-bold font-mono text-rose-300 bg-slate-900 px-2 py-1 rounded",children:"arr = arr + 10 (Reallocation)"}),e.jsx("span",{className:"text-[10px] bg-rose-500/10 text-rose-300 px-2 py-0.5 rounded border border-rose-500/30",children:"Doubles RAM Peak"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Allocates a temporary new 10 GB buffer in RAM before reassigning the variable name, causing memory spikes."}),e.jsx("div",{className:"bg-slate-900 p-2.5 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# For a 10 GB dataset:",e.jsx("br",{}),"X = X + offset # Peaks at 20 GB!"]})})]})]}),e.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/50 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-300 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ The In-Place Dtype Casting Trap"})}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In-place operations cannot change an array's dtype. Adding a float to an integer array in-place raises a ",e.jsx("code",{className:"text-amber-300",children:"TypeError"})," because float decimals cannot fit into fixed 32-bit integer slots without reallocation."]}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["int_arr = np.array([1, 2, 3], dtype=np.int32)",e.jsx("br",{}),"int_arr += 2.5 # ❌ TypeError: Cannot cast ufunc 'add' output from float64 to int32",e.jsx("br",{}),e.jsx("br",{}),"# ✅ Solution: Ensure float dtype beforehand",e.jsx("br",{}),"float_arr = int_arr.astype(np.float64)",e.jsx("br",{}),"float_arr += 2.5 # Works smoothly!"]})})]})]})}),n==="ml_scaling_loss"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🤖 Machine Learning Feature Scaling & MSE Loss Sandbox"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Explore vectorized feature scaling formulas and real-time Mean Squared Error (MSE) loss computation."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-blue-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-blue-300 font-mono",children:"1. Min-Max Scaling: (X - min) / (max - min)"}),e.jsx("span",{className:"text-[10px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30",children:"Range: [0.0, 1.0]"})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsxs("p",{className:"text-slate-500",children:["Raw Scores: [",d.join(", "),"]"]}),e.jsxs("p",{className:"text-blue-300 font-bold",children:["Scaled: [",o.join(", "),"]"]})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Binds all values strictly between 0 and 1. Standard for image pixel normalization and Neural Networks."})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-300 font-mono",children:"2. Z-Score: (X - μ) / σ"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"μ = 0, σ = 1"})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsxs("p",{className:"text-slate-500",children:["Mean: ",u.toFixed(1)," | Std: ",A.toFixed(1)]}),e.jsxs("p",{className:"text-emerald-300 font-bold",children:["Standardized: [",k.join(", "),"]"]})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standardizes distribution around zero with unit variance. Essential for SVMs, Logistic Regression, and PCA."})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-purple-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-purple-300 font-mono",children:"3. Regression Loss: Mean Squared Error (MSE)"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs("span",{className:"text-xs font-mono bg-purple-500/10 text-purple-300 px-3 py-1 rounded border border-purple-500/30",children:["MSE: ",e.jsx("strong",{children:D})]}),e.jsxs("span",{className:"text-xs font-mono bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded border border-emerald-500/30",children:["RMSE: ",e.jsx("strong",{children:F})]})]})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# Vectorized Loss Calculation Formula:"}),e.jsxs("p",{className:"text-purple-300",children:["residuals = y_pred - y_true ➔ [",z.join(", "),"]"]}),e.jsxs("p",{className:"text-blue-300",children:["squared_errors = residuals ** 2 ➔ [",P.join(", "),"]"]}),e.jsxs("p",{className:"text-emerald-400 font-bold",children:["mse = np.mean(squared_errors) ➔ ",D]})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect elementwise arithmetic, hadamard vs dot, in-place memory, or ML losses"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:W.map(t=>e.jsxs("button",{onClick:()=>E(t.id),className:`p-3 rounded-xl border text-left transition-all ${_===t.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${_===t.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:t.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:t.title})]},t.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:p.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:p.summary})]})}),e.jsx(L,{fileModule:p.code,title:p.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Arithmetic Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. Confusing `*` with Matrix Multiplication"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"A * B"})," performs element-wise Hadamard multiplication. For linear algebra matrix dot products, always use the ",e.jsx("code",{className:"text-emerald-400",children:"@"})," operator (or ",e.jsx("code",{className:"text-emerald-400",children:"np.dot(A, B)"}),")."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. In-Place Float Addition on Integer Arrays"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"int_arr += 1.5"})," raises ",e.jsx("code",{className:"text-rose-300",children:"TypeError"}),". Convert your array to float before performing in-place float additions: ",e.jsx("code",{className:"text-blue-300",children:"arr = arr.astype(float)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Expecting Python List Concatenation Behavior"}),e.jsxs("p",{children:["Adding two arrays ",e.jsx("code",{className:"text-white",children:"arr1 + arr2"})," adds their numbers element-by-element. If you intended to concatenate them end-to-end, use ",e.jsx("code",{className:"text-purple-300",children:"np.concatenate([arr1, arr2])"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Silent Division by Zero Warnings"}),e.jsxs("p",{children:["NumPy does not raise a ZeroDivisionError on ",e.jsx("code",{className:"text-white",children:"1 / 0"}),"; it produces ",e.jsx("code",{className:"text-rose-300",children:"inf"}),". Always inspect datasets for infinite values with ",e.jsx("code",{className:"text-emerald-400",children:"np.isinf()"})," before training ML models."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, why did A * B give me a (2, 2) matrix of element-wise products instead of the matrix dot product from our class notes?",answer:"Debangshu, in NumPy, '*' is strictly the Hadamard element-by-element product! To compute the true linear algebra matrix multiplication (dot product of rows and columns), you must use Python's '@' operator: A @ B!"},{student:"Susmita",avatar:"👩‍💻",question:"Why does dividing by zero in NumPy not crash my Python script like normal?",answer:"Susmita, NumPy adheres to the IEEE 754 floating-point standard used in high-performance computing. Instead of crashing, it emits a RuntimeWarning and inserts 'inf' (infinity) or 'nan' (Not a Number), allowing massive batch pipelines to continue processing."},{student:"Tuhina",avatar:"👩‍🔬",question:"Why do we divide digital image pixels by 255.0 before passing them to neural networks?",answer:"Tuhina, raw image pixels range from 0 to 255. Dividing by 255.0 normalizes all pixel intensities into the [0.0, 1.0] range, which prevents neural network weights from exploding during gradient descent!"}].map((t,y)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:t.avatar}),e.jsxs("span",{children:[t.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',t.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:t.answer})]})]},y))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[Q.length," Questions & Answers"]})]}),e.jsx(X,{questions:Q})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic10_note.txt"})]}),e.jsx(q,{text:de,fileName:"topic10_note.txt"})]}),e.jsx(O,{})]})]})},Fe=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})),pe=`# 01_scalar_and_row_broadcasting.py\r
# NumPy Essentials — Topic 11: Broadcasting Concept (Part 1)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Demonstrates basic scalar-to-array broadcasting and 1D row vector broadcasting\r
across a 2D matrix:\r
  - Adding a scalar to a 1D vector (shape () to (4,))\r
  - Adding a 1D row vector of bonus marks (shape (4,)) across all rows of\r
    a 2D marks matrix (shape (3, 4))\r
  - Shape padding: (4,) automatically prepends 1 to become (1, 4)\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 1: Scalar & 1D Row Vector Broadcasting")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
# 1. Scalar to Array Broadcasting\r
scores_1d = np.array([75, 82, 90, 68])\r
print(f"\\n[1] Original 1D Scores (shape {scores_1d.shape}): {scores_1d}")\r
\r
# Scalar 5 is treated as shape () and broadcast to all 4 elements\r
scores_with_grace = scores_1d + 5\r
print(f"    scores_1d + 5 (Grace Marks): {scores_with_grace}")\r
\r
# 2. 2D Matrix (3, 4) + 1D Row Vector (4,)\r
# 3 students (Debangshu, Susmita, Swadeep) x 4 subject marks\r
marks_3x4 = np.array([\r
    [70, 80, 85, 90],\r
    [65, 75, 80, 85],\r
    [88, 92, 95, 90]\r
])\r
\r
# Subject bonus marks: [5, 2, 0, 1] (shape (4,))\r
bonus_row = np.array([5, 2, 0, 1])\r
\r
print(f"\\n[2] Base Student Marks Matrix (shape {marks_3x4.shape}):\\n{marks_3x4}")\r
print(f"    Bonus Marks Row Vector (shape {bonus_row.shape}): {bonus_row}")\r
\r
# Broadcasting Rule: (4,) -> prepended to (1, 4) -> stretched to (3, 4)\r
total_marks = marks_3x4 + bonus_row\r
print(f"\\n    Resulting Marks (marks_3x4 + bonus_row, shape {total_marks.shape}):\\n{total_marks}")\r
print("    -> Notice how [5, 2, 0, 1] was added to every single student row!")\r
`,me=`# 02_column_and_outer_broadcasting.py\r
# NumPy Essentials — Topic 11: Broadcasting Concept (Part 2)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Demonstrates column vector broadcasting and outer grid product creation:\r
  - Adding a 2D Column Vector (shape (3, 1)) across a (3, 4) matrix\r
  - Adding a Column Vector (3, 1) and Row Vector (1, 4) to generate a\r
    full (3, 4) addition grid table (both vectors broadcast simultaneously)\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 2: Column Vector & Outer Grid Broadcasting")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
# 1. 2D Matrix (3, 4) + 2D Column Vector (3, 1)\r
marks_3x4 = np.array([\r
    [70, 80, 85, 90],\r
    [65, 75, 80, 85],\r
    [88, 92, 95, 90]\r
])\r
\r
# Attendance bonus points per student (shape (3, 1))\r
attendance_bonus = np.array([[2], [5], [1]])\r
\r
print(f"\\n[1] Student Marks (shape {marks_3x4.shape}):\\n{marks_3x4}")\r
print(f"    Student Attendance Bonus (shape {attendance_bonus.shape}):\\n{attendance_bonus}")\r
\r
# Broadcasts across all 4 subject columns\r
marks_updated = marks_3x4 + attendance_bonus\r
print(f"\\n    Result (marks_3x4 + attendance_bonus, shape {marks_updated.shape}):\\n{marks_updated}")\r
print("    -> Debangshu gets +2 to all 4 subjects, Susmita gets +5, Swadeep gets +1!")\r
\r
# 2. Outer Addition Grid: (3, 1) + (1, 4) -> (3, 4)\r
col_vec = np.array([[10], [20], [30]]) # (3, 1)\r
row_vec = np.array([[1, 2, 3, 4]])     # (1, 4)\r
\r
grid_sum = col_vec + row_vec\r
print(f"\\n[2] Outer Addition Table: (3, 1) + (1, 4) ➔ (3, 4)")\r
print(f"    col_vec (3, 1):\\n{col_vec}")\r
print(f"    row_vec (1, 4): {row_vec}")\r
print(f"    grid_sum:\\n{grid_sum}")\r
`,xe=`# 03_broadcasting_mismatch_and_fixes.py\r
# NumPy Essentials — Topic 11: Broadcasting Concept (Part 3)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Demonstrates common shape mismatch errors in broadcasting and how to resolve them:\r
  - Why (3, 4) + (3,) fails with ValueError\r
  - Step-by-step Rule 1 & Rule 2 alignment explanation\r
  - Two ways to fix it: .reshape(-1, 1) or [:, np.newaxis]\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 3: Broadcasting Mismatch Errors & Fixes")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
marks_3x4 = np.array([\r
    [70, 80, 85, 90],\r
    [65, 75, 80, 85],\r
    [88, 92, 95, 90]\r
])\r
\r
# Attempting to add 3 student adjustments as a 1D vector (shape (3,))\r
bonus_3 = np.array([10, 20, 30])\r
\r
print(f"\\n[1] Matrix A shape : {marks_3x4.shape}")\r
print(f"    Vector B shape : {bonus_3.shape}")\r
\r
# 1. Why it raises ValueError:\r
# Vector (3,) is prepended to (1, 3).\r
# Trailing dimensions compared: 4 vs 3 (Neither is 1, and 4 != 3 -> ValueError!)\r
try:\r
    bad_result = marks_3x4 + bonus_3\r
except ValueError as e:\r
    print(f"\\n    ❌ Caught Expected ValueError:\\n    {e}")\r
\r
# 2. The Fix: Transform (3,) into a 2D Column Vector (3, 1)\r
print("\\n[2] Fixing the Mismatch:")\r
\r
# Method A: Using .reshape(-1, 1)\r
col_reshaped = bonus_3.reshape(-1, 1) # shape (3, 1)\r
fixed_result_A = marks_3x4 + col_reshaped\r
print(f"    Method A (.reshape(-1, 1), shape {col_reshaped.shape}):\\n{fixed_result_A}")\r
\r
# Method B: Using np.newaxis\r
col_newaxis = bonus_3[:, np.newaxis] # shape (3, 1)\r
fixed_result_B = marks_3x4 + col_newaxis\r
print(f"\\n    Method B ([:, np.newaxis], shape {col_newaxis.shape}):\\n{fixed_result_B}")\r
print("\\n    ✅ Both methods allow clean broadcasting with (3, 4)!")\r
`,ue=`# 04_ml_feature_centering_and_biases.py\r
# NumPy Essentials — Topic 11: Broadcasting Concept (Part 4)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Demonstrates core Machine Learning workflows using broadcasting:\r
  1. Column-wise zero-mean feature centering: X - np.mean(X, axis=0)\r
     - Shape (N_samples, D_features) - (D_features,)\r
  2. Neural Network dense layer affine transformation: (X @ W) + b\r
     - Shape (Batch_Size, Out_Features) + (Out_Features,)\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 4: ML Feature Centering & Neural Network Biases")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
# ── 1. Column-wise Feature Mean Centering ────────────────────────────────────\r
# Tabular dataset of 4 students: [Height(cm), Weight(kg), Study_Hours]\r
X = np.array([\r
    [170.0, 65.0, 4.5],\r
    [180.0, 80.0, 6.0],\r
    [160.0, 55.0, 2.0],\r
    [175.0, 70.0, 5.5]\r
], dtype=np.float32)\r
\r
print(f"\\n[1] Feature Matrix X (shape {X.shape}):\\n{X}")\r
\r
# Compute mean across axis 0 (columns) -> shape (3,)\r
col_means = np.mean(X, axis=0)\r
print(f"\\n    Column Means (shape {col_means.shape}): {col_means}")\r
\r
# Broadcasting: (4, 3) - (3,) -> (4, 3) - (1, 3) -> (4, 3)\r
X_centered = X - col_means\r
print(f"\\n    Zero-Centered Features (shape {X_centered.shape}):\\n{X_centered}")\r
print(f"    Check new column means (should be ~0): {np.round(np.mean(X_centered, axis=0), 4)}")\r
\r
# ── 2. Neural Network Dense Layer Bias Addition ──────────────────────────────\r
np.random.seed(42)\r
batch_size = 4\r
in_features = 3\r
out_features = 2\r
\r
# Weights matrix W (3, 2)\r
W = np.random.randn(in_features, out_features)\r
# Bias vector b (2,)\r
b = np.array([0.5, -0.2])\r
\r
# Matrix multiplication produces (4, 2)\r
pre_bias = X @ W\r
print(f"\\n[2] Pre-Bias Matrix (X @ W, shape {pre_bias.shape}):\\n{np.round(pre_bias, 3)}")\r
print(f"    Bias Vector b (shape {b.shape}): {b}")\r
\r
# Broadcasting: (4, 2) + (2,) -> adds b to every sample row in batch!\r
logits = pre_bias + b\r
print(f"\\n    Final Output Logits (X @ W + b, shape {logits.shape}):\\n{np.round(logits, 3)}")\r
`,he=`# 05_ml_image_norm_and_pairwise_distance.py\r
# NumPy Essentials — Topic 11: Broadcasting Concept (Part 5)\r
# Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
\r
"""\r
DESCRIPTION:\r
Demonstrates advanced multidimensional tensor broadcasting in Machine Learning:\r
  1. Image Batch RGB Channel Normalization:\r
     - Shape (Batch_Size, Height, Width, Channels) - (Channels,)\r
     - e.g. (10, 32, 32, 3) - (3,)\r
  2. Pairwise Euclidean Distance Matrix for K-Means / KNN:\r
     - Computing distances between N samples and M centroids in 1 vectorized line\r
     - Shape (N, 1, D) - (1, M, D) -> (N, M, D)\r
"""\r
\r
import numpy as np\r
\r
print("=" * 68)\r
print("  PART 5: Image Channel Normalization & Pairwise Distances")\r
print("  Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal")\r
print("=" * 68)\r
\r
# ── 1. Image Batch RGB Channel Normalization ─────────────────────────────────\r
# Batch of 4 images, 32x32 pixels, 3 color channels\r
image_batch = np.ones((4, 32, 32, 3), dtype=np.float32) * 128.0\r
\r
# Standard ImageNet RGB channel means and standard deviations\r
rgb_means = np.array([123.68, 116.78, 103.94])  # shape (3,)\r
rgb_stds  = np.array([58.395, 57.120, 57.375])   # shape (3,)\r
\r
print(f"\\n[1] Image Batch shape : {image_batch.shape}")\r
print(f"    RGB Means shape   : {rgb_means.shape}")\r
\r
# Broadcasting: (4, 32, 32, 3) - (3,) -> pads to (1, 1, 1, 3)\r
normalized_batch = (image_batch - rgb_means) / rgb_stds\r
print(f"    Normalized Batch shape : {normalized_batch.shape}")\r
print(f"    Sample pixel values at (0, 0, 0, :) : {np.round(normalized_batch[0, 0, 0, :], 4)}")\r
\r
# ── 2. Pairwise Euclidean Distances (K-Means / KNN) ──────────────────────────\r
# 3 Data points in 2D space\r
X_points = np.array([\r
    [1.0, 2.0],\r
    [3.0, 4.0],\r
    [5.0, 6.0]\r
]) # shape (3, 2)\r
\r
# 2 Cluster Centroids\r
C_centroids = np.array([\r
    [0.0, 0.0],\r
    [4.0, 4.0]\r
]) # shape (2, 2)\r
\r
print(f"\\n[2] Data Points X shape  : {X_points.shape}")\r
print(f"    Centroids C shape    : {C_centroids.shape}")\r
\r
# Expand dimensions: X ➔ (3, 1, 2) and C ➔ (1, 2, 2)\r
# Broadcasting computes difference for every (point, centroid) pair!\r
diffs = X_points[:, np.newaxis, :] - C_centroids[np.newaxis, :, :] # shape (3, 2, 2)\r
distances = np.sqrt(np.sum(diffs ** 2, axis=-1))                   # shape (3, 2)\r
\r
print(f"    Pairwise Distances Matrix (shape {distances.shape}):\\n{np.round(distances, 3)}")\r
print("    -> Row i contains distances from Point i to Centroid 0 and Centroid 1!")\r
`,be=`========================================================\r
NUMPY ESSENTIALS — TOPIC 11: BROADCASTING CONCEPT\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9 • Module 1\r
========================================================\r
\r
1. WHAT IS BROADCASTING?\r
-------------------------\r
Broadcasting describes how NumPy treats arrays with different shapes\r
during arithmetic operations. The smaller array is "broadcast" (stretched)\r
across the larger array without making unneeded copies in RAM.\r
\r
2. THE 3 GENERAL BROADCASTING RULES:\r
------------------------------------\r
Comparing shape tuples element-by-element STARTING FROM THE RIGHT (trailing dimensions):\r
\r
  RULE 1 (Prepend 1s to Shape):\r
    If arrays differ in ndim, pad the shape of the smaller array with 1s\r
    on the LEFT side until both shapes have equal length.\r
    Example: (3, 4) and (4,)  ➔  (4,) becomes (1, 4)\r
\r
  RULE 2 (Compatibility Check):\r
    Two dimensions are compatible if:\r
      a) They are equal, OR\r
      b) One of them is 1.\r
    Example: (3, 4) vs (1, 4)  ➔  3 vs 1 (OK), 4 vs 4 (OK)\r
\r
  RULE 3 (Stretch to Match):\r
    If a dimension is 1, it behaves as if it were copied along that axis\r
    to match the larger dimension.\r
    Resulting Shape = (max(d1_1, d2_1), max(d1_2, d2_2), ...)\r
\r
3. BROADCASTING COMPATIBILITY EXAMPLES:\r
----------------------------------------\r
  Array A        Array B        Broadcast Result Shape\r
  -------------  -------------  ----------------------\r
  (3, 4)         scalar (1,)    (3, 4)\r
  (3, 4)         (4,) -> (1, 4) (3, 4)   [Adds row to all rows]\r
  (3, 4)         (3, 1)         (3, 4)   [Adds col to all cols]\r
  (3, 1)         (1, 4)         (3, 4)   [Outer sum / 2D Grid]\r
  (8, 1, 6, 1)   (7, 1, 5)      (8, 7, 6, 5)\r
  (3, 4)         (3,)           ❌ ValueError! (4 vs 3 mismatch)\r
\r
4. MEMORY EFFICIENCY (ZERO-COPY STRIDE TRICK):\r
-----------------------------------------------\r
Broadcasting does NOT duplicate array elements in memory!\r
NumPy sets the stride multiplier for the broadcasted axis to 0 bytes,\r
re-reading the exact same RAM buffer across iterations in O(1) memory.\r
\r
5. ESSENTIAL MACHINE LEARNING BROADCASTING PATTERNS:\r
-----------------------------------------------------\r
1. Column-wise Mean Centering:\r
   X_centered = X - np.mean(X, axis=0)\r
   Shapes: (N_samples, D_features) - (D_features,)\r
\r
2. Neural Network Bias Addition:\r
   activations = (X @ W) + bias\r
   Shapes: (Batch_Size, Out_Nodes) + (Out_Nodes,)\r
\r
3. Image Color Channel Normalization:\r
   normalized_img = (img_batch - channel_means) / channel_stds\r
   Shapes: (Batch, Height, Width, 3) - (3,)\r
\r
4. Pairwise Distance Matrix (K-Means & KNN):\r
   diffs = X[:, np.newaxis, :] - Y[np.newaxis, :, :]  # (N, M, D)\r
\r
6. QUICK REVISION CHECKLIST:\r
-----------------------------\r
  □ Align shapes from right to left (trailing dimensions)\r
  □ Dimensions match if equal or if one is 1\r
  □ Shape (4,) aligns as (1, 4), NOT (4, 1)\r
  □ To broadcast across columns, reshape (N,) to (N, 1)\r
  □ Broadcasting operates at C-speed with zero memory duplication\r
  □ Used constantly for feature centering, scaling, and NN bias addition\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,J=[{id:1,question:"What is Broadcasting in NumPy?",options:["A set of rules allowing arithmetic operations between arrays of different shapes without physically copying or duplicating data in RAM","Transmitting array data over WiFi networks to cloud servers","Converting multidimensional arrays into radio waves","A technique that only works on 1D arrays"],correctAnswer:0,explanation:"Broadcasting is NumPy's ability to treat arrays of different shapes during arithmetic operations as if the smaller array were stretched to match the larger array, achieved via zero-copy striding in C."},{id:2,question:"In what direction does NumPy compare dimension sizes when checking broadcasting compatibility?",options:["From RIGHT to LEFT (starting with the trailing dimensions)","From LEFT to RIGHT (starting with axis 0)","From highest value to lowest value","Randomly across all axes"],correctAnswer:0,explanation:"Broadcasting rule comparison begins with the trailing (rightmost) dimension and moves backward (to the left). For example, in comparing (3, 4) with (4,), the rightmost dimensions (4 and 4) are matched first."},{id:3,question:"What are the two conditions under which two dimensions are considered compatible for broadcasting?",options:["They are equal, OR one of them is 1","They are both even numbers","Their sum is greater than 10","Both dimensions are greater than 0"],correctAnswer:0,explanation:"Two dimensions are compatible if: (1) they are equal in length, or (2) one of the dimensions has length 1 (which can be virtually stretched along that axis)."},{id:4,question:"What happens when arrays have a different number of dimensions, such as (3, 4) and (4,)?",options:["NumPy prepends dimensions of size 1 to the LEFT of the smaller array's shape until both have equal length (e.g. (4,) becomes (1, 4))","NumPy appends 1s to the RIGHT of the smaller shape","NumPy raises a DimensionMismatchError","NumPy deletes extra dimensions from the larger array"],correctAnswer:0,explanation:"Under Rule 1 of broadcasting, dimensions of size 1 are prepended to the left of the smaller array's shape. Thus, shape `(4,)` becomes `(1, 4)`, which aligns perfectly with `(3, 4)`."},{id:5,question:"What is the resulting shape when broadcasting array A of shape (3, 1) and array B of shape (1, 4)?",options:["`(3, 4)`","`(4, 3)`","`(3, 1, 4)`","`(12,)`"],correctAnswer:0,explanation:"For axis 0: max(3, 1) = 3. For axis 1: max(1, 4) = 4. The resulting broadcasted array has shape `(3, 4)`, creating an outer grid / cross-product table."},{id:6,question:"Why does `np.zeros((3, 4)) + np.zeros((3,))` raise a ValueError in NumPy?",options:["Because `(3,)` is prepended with 1 on the left to become `(1, 3)`. Comparing rightmost trailing dimensions: 4 vs 3 are not equal and neither is 1, causing a broadcast failure","Because arrays cannot contain zeros","Because 3 is a prime number","Because addition is not allowed between 2D and 1D arrays"],correctAnswer:0,explanation:"Broadcasting pads `(3,)` to `(1, 3)`. Aligning `(3, 4)` and `(1, 3)` compares trailing dimensions: 4 and 3. Since 4 != 3 and neither is 1, NumPy raises `ValueError: operands could not be broadcast together with shapes (3,4) (3,)`."},{id:7,question:"How do you correctly broadcast a 1D vector `v` of shape (3,) across the columns of a matrix `M` of shape (3, 4)?",options:["`M + v.reshape(3, 1)` or `M + v[:, np.newaxis]`","`M + v`","`M + v.T`","`np.broadcast(M, v)`"],correctAnswer:0,explanation:"To broadcast along axis 1 (across columns), the vector must have shape `(3, 1)`. Calling `v.reshape(3, 1)` or `v[:, np.newaxis]` converts shape `(3,)` into `(3, 1)`, allowing it to broadcast with `(3, 4)`."},{id:8,question:"How does NumPy implement broadcasting internally without allocating extra memory in RAM?",options:["By setting the memory byte stride for the broadcasted axis of size 1 to 0 bytes, repeatedly reading the same memory buffer","By compressing the larger array with gzip","By executing calculations on the GPU","By copying elements into a hidden cache file on SSD"],correctAnswer:0,explanation:"NumPy achieves zero-copy broadcasting by setting the stride multiplier of the singleton axis to 0 bytes (`stride = 0`). When iterating along that axis, the memory pointer advances by 0 bytes, reading the identical value at C-speed without memory duplication."},{id:9,question:"What is the broadcasted result shape of array A with shape (8, 1, 6, 1) and array B with shape (7, 1, 5)?",options:["`(8, 7, 6, 5)`","`(8, 1, 6, 5)`","`(7, 8, 6, 5)`","ValueError: incompatible shapes"],correctAnswer:0,explanation:"Aligning from right to left: B is padded to `(1, 7, 1, 5)`. Axis 3: max(1, 5) = 5. Axis 2: max(6, 1) = 6. Axis 1: max(1, 7) = 7. Axis 0: max(8, 1) = 8. Resulting shape is `(8, 7, 6, 5)`."},{id:10,question:"In Machine Learning, what happens during column-wise mean subtraction `X - np.mean(X, axis=0)` when `X.shape == (1000, 20)`?",options:["`np.mean(X, axis=0)` produces shape `(20,)`, which is broadcast as `(1, 20)` and subtracted from all 1000 rows of `X`","`X` is converted into a scalar","`X` is transposed","It raises a ValueError"],correctAnswer:0,explanation:"Computing the column means gives a 1D vector of shape `(20,)`. Broadcasting pads this to `(1, 20)` and subtracts each feature's mean from every sample row in `X`, centering all features at zero in a single vectorized step."},{id:11,question:"How is neural network dense layer bias addition `logits = (X @ W) + b` broadcasted for mini-batch size 64 and output dimension 10?",options:["`(X @ W)` has shape `(64, 10)` and bias `b` has shape `(10,)`. `b` is broadcast as `(1, 10)` and added to all 64 samples in the batch","Bias `b` is multiplied by 64","The operation requires an explicit Python for-loop over 64 samples","Bias is only added to the first sample"],correctAnswer:0,explanation:"The matrix multiplication `(X @ W)` produces shape `(64, 10)`. The 1D bias vector `b` of shape `(10,)` is broadcast as `(1, 10)` across all 64 sample rows simultaneously."},{id:12,question:"When normalizing an image batch of shape (32, 224, 224, 3) using ImageNet RGB mean `np.array([123.68, 116.78, 103.94])`, how does broadcasting occur?",options:["The RGB mean array of shape `(3,)` is prepended to `(1, 1, 1, 3)` and subtracted across all 32 images, 224 rows, and 224 columns","Each image is flattened into 1D","The operation requires looping over all 3 color channels","An error is raised because the dimensions differ"],correctAnswer:0,explanation:"The 1D channel mean array of shape `(3,)` is automatically padded on the left to `(1, 1, 1, 3)`. It broadcasts across the batch, height, and width axes, subtracting the respective channel mean from every pixel."},{id:13,question:"What function in NumPy explicitly creates broadcasted view arrays from multiple input arrays without copying memory?",options:["np.broadcast_arrays(a, b)","np.replicate_shapes(a, b)","np.tile_together(a, b)","np.stretch(a, b)"],correctAnswer:0,explanation:"`np.broadcast_arrays(*args)` takes multiple arrays and returns a list of zero-copy view arrays all broadcasted to a common shape."},{id:14,question:"What does `np.broadcast_to(arr, (5, 4))` do when `arr = np.array([1, 2, 3, 4])`?",options:["Returns a read-only (5, 4) zero-copy view with shape (5, 4) where the row `[1, 2, 3, 4]` is repeated 5 times","Allocates 5 times more memory on the heap","Raises an error because arr has only 4 elements","Transposes the array"],correctAnswer:0,explanation:"`np.broadcast_to(arr, shape)` broadcasts an array to a new shape using stride-0 tricks without allocating memory. The resulting view is read-only."},{id:15,question:"Can an in-place operation `A += B` be performed if `A` has shape (4,) and `B` has shape (3, 4)?",options:["No, it raises `ValueError: non-broadcastable output operand with shape (4,) doesn't match the broadcast shape (3,4)` because `A` cannot grow in-place","Yes, NumPy automatically expands `A` to (3, 4)","Yes, but only the first row is added","It converts `A` into a scalar"],correctAnswer:0,explanation:"In-place operations (`+=`, `*=`) require that the destination array `A` already has the full broadcasted shape because an existing memory buffer cannot be dynamically resized in-place."},{id:16,question:"Can an in-place operation `A += B` be performed if `A` has shape (3, 4) and `B` has shape (4,)?",options:["Yes, because `A` already has the target shape `(3, 4)` and `B` broadcasts cleanly into it","No, in-place operations never support broadcasting","Only if `B` contains zeros","Only if `A` is 1-dimensional"],correctAnswer:0,explanation:"Yes! Since the destination `A` already has the shape `(3, 4)`, `B` is broadcast across the rows of `A` and added directly to `A`'s existing buffer in-place."},{id:17,question:"What is the result of `np.array([1, 2, 3])[:, None] * np.array([10, 20, 30, 40])[None, :]`?",options:["A (3, 4) multiplication table matrix where cell (i, j) = arr1[i] * arr2[j]","A 1D vector of 12 elements","A scalar number","An IndexError"],correctAnswer:0,explanation:"Shape `(3, 1)` multiplied by shape `(1, 4)` broadcasts both arrays into a `(3, 4)` matrix computing the outer product: `[[10, 20, 30, 40], [20, 40, 60, 80], [30, 60, 90, 120]]`."},{id:18,question:"How do you calculate all pairwise differences between dataset `X` of shape (100, 5) and centroids `C` of shape (3, 5) for K-Means clustering?",options:["diffs = X[:, np.newaxis, :] - C[np.newaxis, :, :]  # Result shape: (100, 3, 5)","diffs = X - C","diffs = X @ C.T","diffs = np.subtract(X, C)"],correctAnswer:0,explanation:"By expanding dimensions to `(100, 1, 5)` and `(1, 3, 5)`, broadcasting computes the difference between every sample and every centroid across all 5 features in a single vectorized `(100, 3, 5)` tensor without loops."},{id:19,question:"How does broadcasting compare to `np.tile()` or `np.repeat()`?",options:["Broadcasting is zero-copy in O(1) time and memory, whereas `np.tile()` and `np.repeat()` physically copy and duplicate array data in RAM","Broadcasting is slower than `np.tile()`","`np.tile()` uses less memory than broadcasting","They are identical under the hood"],correctAnswer:0,explanation:"`np.tile()` and `np.repeat()` physically allocate new RAM buffers and duplicate data bytes. Broadcasting achieves the exact same mathematical effect without memory allocation via stride-0 indexing."},{id:20,question:"What is the broadcasted shape when adding a scalar `5` to a 3D tensor of shape `(10, 20, 30)`?",options:["`(10, 20, 30)`","`(1, 10, 20, 30)`","`(10, 20, 30, 1)`","`(5, 10, 20, 30)`"],correctAnswer:0,explanation:"Scalars have shape `()` (0D) and broadcast to any target array shape without changing the array's dimensions."},{id:21,question:"What is the result of `np.array([[1], [2], [3]]) + 10`?",options:["`array([[11], [12], [13]])` (shape (3, 1))","`array([11, 12, 13])` (shape (3,))","`array([[11, 12, 13]])` (shape (1, 3))","`array([[10], [10], [10]])`"],correctAnswer:0,explanation:"Adding scalar 10 to a (3, 1) column vector broadcasts 10 to every row, preserving the (3, 1) shape: `[[11], [12], [13]]`."},{id:22,question:"If `A.shape == (5, 1, 4)` and `B.shape == (1, 6, 1)`, what is `(A * B).shape`?",options:["`(5, 6, 4)`","`(5, 1, 4)`","`(1, 6, 4)`","ValueError"],correctAnswer:0,explanation:"Axis 0: max(5, 1) = 5. Axis 1: max(1, 6) = 6. Axis 2: max(4, 1) = 4. The resulting shape is `(5, 6, 4)`."},{id:23,question:"Why is broadcasting considered one of the most important concepts in Machine Learning and Deep Learning?",options:["Because it enables batch operations, feature normalization, loss functions, and layer transformations without writing slow Python loops or duplicating gigabytes of memory","Because it is required by the Python interpreter to compile code","Because it automatically fixes bugs in neural networks","Because it encrypts tensors during training"],correctAnswer:0,explanation:"Broadcasting enables seamless vectorization across batches, features, and channels. It replaces nested Python loops with compiled C routines running at hardware speeds with zero memory bloat."},{id:24,question:"What happens if Susmita tries to broadcast shape (4, 3) with shape (4, 2)?",options:["NumPy raises a ValueError: operands could not be broadcast together with shapes (4,3) (4,2)","NumPy pads the missing column with zeros","NumPy drops the 3rd column","NumPy returns shape (4, 6)"],correctAnswer:0,explanation:"Comparing trailing dimensions: 3 vs 2 are not equal and neither is 1. Thus, broadcasting is impossible and raises a ValueError."},{id:25,question:"What is Sukanta Hui's golden rule for debugging broadcasting shape mismatch errors in Barrackpore?",options:["Write out the shape tuples aligned to the RIGHT side on paper; wherever a dimension is missing on the left, insert a 1, and ensure every pair is either EQUAL or has a 1","Always convert all arrays to 1D vectors","Always transpose the first array","Add 1 to all dimensions until the error goes away"],correctAnswer:0,explanation:"By aligning shapes from right to left and checking that every dimension pair contains equal values or at least one 1, you can instantly determine if arrays broadcast and calculate the exact resulting shape."}],H=[{id:"part1",fileName:"01_scalar_and_row_broadcasting.py",title:"1. Scalar & Row Vector Broadcasting",badge:"Basic 1D/2D",code:pe,summary:"Demonstrates scalar-to-array addition and 1D row vector broadcasting across all rows of a 2D student marks matrix.",shapes:"(3, 4) + (4,) ➔ (3, 4)"},{id:"part2",fileName:"02_column_and_outer_broadcasting.py",title:"2. Column Vector & Outer Grid Broadcasting",badge:"Column & Outer Grid",code:me,summary:"Shows column vector broadcasting (3, 4) + (3, 1) and simultaneous 2D outer grid generation from (3, 1) + (1, 4).",shapes:"(3, 1) + (1, 4) ➔ (3, 4)"},{id:"part3",fileName:"03_broadcasting_mismatch_and_fixes.py",title:"3. Shape Mismatch Errors & Resolution",badge:"Error Handling & Fixes",code:xe,summary:"Demonstrates why (3, 4) + (3,) raises ValueError and provides two standard fixes: .reshape(-1, 1) and [:, np.newaxis].",shapes:"(3, 4) + (3,) ➔ ValueError"},{id:"part4",fileName:"04_ml_feature_centering_and_biases.py",title:"4. ML Feature Centering & Neural Net Biases",badge:"ML Tabular & NN",code:ue,summary:"Real-world ML workflows: column-wise zero-mean feature centering X - X.mean(axis=0) and neural network dense layer bias addition (X @ W) + b.",shapes:"(N, D) - (D,) & (B, Out) + (Out,)"},{id:"part5",fileName:"05_ml_image_norm_and_pairwise_distance.py",title:"5. Image Channel Normalization & Pairwise Distances",badge:"Vision & Clustering",code:he,summary:"ImageNet RGB channel mean/std normalization across 4D batches and vectorized pairwise Euclidean distance matrix calculation for K-Means/KNN.",shapes:"(B, H, W, 3) - (3,) & (N, 1, D) - (1, M, D)"}],G=[{id:"row_broadcast",label:"1. Matrix (3, 4) + Row (4,)",shapeA:"(3, 4)",shapeB:"(4,)",alignedB:"(1, 4)",resultShape:"(3, 4)",valid:!0,desc:"1D Bonus row [5, 2, 0, 1] is prepended to (1, 4) and broadcast across all 3 student rows.",matA:[[70,80,85,90],[65,75,80,85],[88,92,95,90]],matB:[[5,2,0,1]],isColB:!1},{id:"col_broadcast",label:"2. Matrix (3, 4) + Column (3, 1)",shapeA:"(3, 4)",shapeB:"(3, 1)",alignedB:"(3, 1)",resultShape:"(3, 4)",valid:!0,desc:"Attendance bonus column [[2], [5], [1]] is broadcast across all 4 subject columns.",matA:[[70,80,85,90],[65,75,80,85],[88,92,95,90]],matB:[[2],[5],[1]],isColB:!0},{id:"outer_grid",label:"3. Column (3, 1) + Row (1, 4) [Outer Grid]",shapeA:"(3, 1)",shapeB:"(1, 4)",alignedB:"(1, 4)",resultShape:"(3, 4)",valid:!0,desc:"Both arrays stretch along their singleton axis to form a full (3, 4) 2D addition table.",matA:[[10],[20],[30]],matB:[[1,2,3,4]],isOuter:!0},{id:"mismatch_error",label:"4. Matrix (3, 4) + Row (3,) [❌ Mismatch Error]",shapeA:"(3, 4)",shapeB:"(3,)",alignedB:"(1, 3)",resultShape:"ValueError",valid:!1,desc:"Aligning rightmost dimensions: 4 vs 3 mismatch! Neither is 1. Raises ValueError.",matA:[[70,80,85,90],[65,75,80,85],[88,92,95,90]],matB:[[10,20,30]],isError:!0}],ge=()=>{const[n,v]=c.useState("interactive_broadcaster"),[_,E]=c.useState("row_broadcast"),[p,M]=c.useState("part1"),[j,B]=c.useState("3, 4"),[m,C]=c.useState("4"),b=G.find(i=>i.id===_)||G[0],d=H.find(i=>i.id===p)||H[0],f=(()=>{const i=u=>u.split(",").map(h=>parseInt(h.trim(),10)).filter(h=>!isNaN(h)&&h>0),l=i(j),a=i(m);if(l.length===0||a.length===0)return{valid:!1,error:"Please enter valid comma-separated positive integer dimensions."};const g=Math.max(l.length,a.length),x=[...Array(g-l.length).fill(1),...l],w=[...Array(g-a.length).fill(1),...a],r=[],o=[];for(let u=g-1;u>=0;u--){const h=x[u],A=w[u];if(h===A)r.unshift(h),o.unshift(`Axis ${u}: ${h} == ${A} ➔ Output: ${h}`);else if(h===1)r.unshift(A),o.unshift(`Axis ${u}: 1 vs ${A} ➔ A is stretched to ${A}`);else if(A===1)r.unshift(h),o.unshift(`Axis ${u}: ${h} vs 1 ➔ B is stretched to ${h}`);else return{valid:!1,paddedA:`(${x.join(", ")})`,paddedB:`(${w.join(", ")})`,error:`ValueError: operands could not be broadcast together with shapes (${l.join(",")}) (${a.join(",")}) at Axis ${u} (${h} vs ${A})`,stepAnalysis:o}}return{valid:!0,paddedA:`(${x.join(", ")})`,paddedB:`(${w.join(", ")})`,resultShape:`(${r.join(", ")})`,ndim:r.length,stepAnalysis:o}})();return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 11"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"📡 Broadcasting Concept"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:"(3, 4) + (4,) ➔ (3, 4) • Stride 0 • Multi-Script Suite"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering shape alignment rules, zero-copy stride tricks, vector-matrix expansion, and ML batch broadcasting."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"interactive_broadcaster",label:"📡 Live Broadcasting Visualizer",icon:"📐"},{id:"rules_checker",label:"📏 Shape Compatibility Checker",icon:"🧮"},{id:"stride_zero_proof",label:"🧬 Stride 0 (Zero-Copy Proof)",icon:"⚡"},{id:"ml_broadcasting",label:"🤖 ML Tensor Broadcasting",icon:"🧠"}].map(i=>e.jsxs("button",{onClick:()=>v(i.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${n===i.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:i.icon}),e.jsx("span",{children:i.label})]},i.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[n==="interactive_broadcaster"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📡 Live Broadcasting Visualizer"})}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Select a broadcasting scenario to see how NumPy virtually stretches dimensions without copying bytes in RAM."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:G.map(i=>e.jsx("button",{onClick:()=>E(i.id),className:`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${_===i.id?"bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md scale-105":"bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:i.label},i.id))})]}),e.jsx("div",{className:`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 mb-6 ${b.valid?"bg-emerald-950/30 border-emerald-500/50 text-emerald-200":"bg-rose-950/30 border-rose-500/50 text-rose-200"}`,children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-2.5 py-1 rounded text-xs font-mono font-bold bg-slate-900 border border-slate-700",children:["A: ",b.shapeA," + B: ",b.shapeB," ➔ Output:"," ",e.jsx("strong",{children:b.resultShape})]}),e.jsx("span",{className:"text-xs",children:b.desc})]})}),b.isError?e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-rose-500/40 font-mono text-xs space-y-3",children:[e.jsx("p",{className:"text-rose-400 font-bold text-sm",children:"❌ ValueError: operands could not be broadcast together with shapes (3,4) (3,)"}),e.jsxs("p",{className:"text-slate-300",children:["Step 1: Shape (3,) is prepended on the left with 1 ➔ ",e.jsx("code",{className:"text-white",children:"(1, 3)"}),e.jsx("br",{}),"Step 2: Trailing dimension comparison: ",e.jsx("code",{className:"text-rose-300",children:"4 vs 3"})," (Mismatch! Neither is 1)."]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded border border-emerald-500/40 text-emerald-300",children:[e.jsx("strong",{children:"✅ How to Fix:"})," Reshape the 3-element vector into a column vector of shape"," ",e.jsx("code",{className:"text-white",children:"(3, 1)"}),":",e.jsx("br",{}),e.jsx("code",{className:"text-white mt-1 block",children:"result = marks_3x4 + bad_row.reshape(-1, 1) # Works perfectly!"})]})]}):e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 items-center",children:[e.jsxs("div",{className:"bg-slate-950 border border-blue-500/40 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-blue-400",children:["Array A: Shape ",b.shapeA]}),e.jsx("span",{className:"text-[10px] text-slate-400 font-mono",children:"Master"})]}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:b.matA.map((i,l)=>e.jsx("div",{className:"flex gap-1.5 justify-center",children:i.map((a,g)=>e.jsx("div",{className:"flex-1 h-9 rounded bg-slate-900 border border-blue-500/30 flex items-center justify-center font-bold text-white shadow-sm",children:a},g))},l))})]}),e.jsxs("div",{className:"bg-slate-950 border border-purple-500/40 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-purple-400",children:["Array B: ",b.shapeB," (Stretched)"]}),e.jsx("span",{className:"text-[10px] text-emerald-400 font-mono",children:"Stride 0"})]}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:[0,1,2].map(i=>e.jsx("div",{className:"flex gap-1.5 justify-center",children:b.isColB?Array(4).fill(b.matB[i][0]).map((l,a)=>e.jsx("div",{className:"flex-1 h-9 rounded bg-purple-950/40 border border-purple-500/40 flex items-center justify-center font-bold text-purple-300",children:l},a)):b.matB[0].map((l,a)=>e.jsx("div",{className:"flex-1 h-9 rounded bg-purple-950/40 border border-purple-500/40 flex items-center justify-center font-bold text-purple-300",children:l},a))},i))})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/50 rounded-xl p-4 space-y-3 shadow-lg shadow-emerald-950/30",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-emerald-400",children:["Result: Shape ",b.resultShape]}),e.jsx("span",{className:"text-[10px] text-emerald-300 font-mono font-bold",children:"Computed"})]}),e.jsx("div",{className:"space-y-1.5 font-mono text-xs",children:b.matA.map((i,l)=>e.jsx("div",{className:"flex gap-1.5 justify-center",children:i.map((a,g)=>{let x=b.isColB?b.matB[l][0]:b.matB[0][g];return e.jsx("div",{className:"flex-1 h-9 rounded bg-gradient-to-br from-emerald-600/30 to-blue-600/30 border-2 border-emerald-400 flex items-center justify-center font-bold text-white shadow",children:a+x},g)})},l))})]})]})]})}),n==="rules_checker"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"📏 Interactive Shape Compatibility & Output Dimension Calculator"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Enter any two array shape tuples to test if NumPy can broadcast them according to Rule 1 and Rule 2."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-6",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Shape Array A (comma-separated, e.g. ",e.jsx("code",{className:"text-white",children:"8, 1, 6, 1"}),"):"]}),e.jsx("input",{type:"text",value:j,onChange:i=>B(i.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-blue-400 font-mono focus:border-blue-500 focus:outline-none",placeholder:"e.g. 3, 4"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Shape Array B (comma-separated, e.g. ",e.jsx("code",{className:"text-white",children:"7, 1, 5"}),"):"]}),e.jsx("input",{type:"text",value:m,onChange:i=>C(i.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-purple-400 font-mono focus:border-purple-500 focus:outline-none",placeholder:"e.g. 4"})]})]}),e.jsxs("div",{className:`p-5 rounded-xl border ${f.valid?"bg-emerald-950/30 border-emerald-500/50 text-emerald-200":"bg-rose-950/30 border-rose-500/50 text-rose-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider",children:f.valid?"✅ Broadcasting Compatible":"❌ Incompatible Shapes"}),f.valid&&e.jsxs("span",{className:"text-xs font-mono px-2.5 py-1 bg-slate-900 rounded border border-slate-700 text-emerald-300 font-bold",children:["Result Shape: ",f.resultShape," (ndim=",f.ndim,")"]})]}),f.valid?e.jsxs("div",{className:"space-y-3 text-xs font-mono",children:[e.jsxs("p",{className:"text-slate-300",children:["Rule 1 (Padded on Left): A: ",f.paddedA," | B: ",f.paddedB]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500 font-bold",children:"Rule 2 Step-by-Step Axis Analysis (Right to Left):"}),f.stepAnalysis.map((i,l)=>e.jsx("p",{className:"text-slate-300",children:i},l))]})]}):e.jsxs("div",{className:"space-y-2 text-xs font-mono",children:[e.jsx("p",{className:"text-rose-300 font-semibold",children:f.error}),e.jsx("p",{className:"text-slate-400",children:"Broadcasting Rule: Each axis must either be equal in size, or one of them must be 1."})]})]})]})}),n==="stride_zero_proof"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧬 The Stride 0 Memory Trick: How Broadcasting Uses Zero Extra RAM"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Broadcasting does not copy or tile arrays in RAM. NumPy achieves virtual stretching by setting the stride multiplier to 0 bytes."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400 font-mono",children:"1. Zero-Copy Broadcasting (arr + vec)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["When vector ",e.jsx("code",{className:"text-emerald-300",children:"(4,)"})," is broadcasted across a matrix of 1,000,000 rows, NumPy sets ",e.jsx("code",{className:"text-white font-mono",children:"stride[0] = 0 bytes"}),"."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-emerald-300",children:"Memory Allocated: 16 bytes (4 floats)"}),e.jsx("p",{className:"text-slate-400",children:"RAM Overhead: 0 MB extra"}),e.jsx("p",{className:"text-white font-bold pt-1",children:"Speed: Blazing fast SIMD loop in C"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-rose-500/40 rounded-xl p-5 space-y-4",children:[e.jsx("h3",{className:"text-sm font-bold text-rose-400 font-mono",children:"2. Physical Replication (np.tile / np.repeat)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-300",children:"np.tile(vec, (1000000, 1))"})," physically allocates and copies 1,000,000 duplicate rows into RAM."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-rose-300",children:"Memory Allocated: 16 Megabytes"}),e.jsx("p",{className:"text-slate-400",children:"RAM Overhead: 100% duplicate buffer"}),e.jsx("p",{className:"text-white font-bold pt-1",children:"Speed: Slower due to memcpy and GC churn"})]})]})]})]})}),n==="ml_broadcasting"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🤖 4 Essential Machine Learning Broadcasting Workflows"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"From feature centering to deep learning convolution normalization, broadcasting powers the ML pipeline."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-blue-400",children:"1. Column-Wise Mean Centering"}),e.jsx("span",{className:"text-[10px] font-mono bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30",children:"(N, D) - (D,)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Subtracting the mean vector of shape ",e.jsx("code",{className:"text-white",children:"(D,)"})," from feature matrix ",e.jsx("code",{className:"text-white",children:"(N, D)"})," centers all features at 0 without a loop."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["col_means = np.mean(X, axis=0) # (D,)",e.jsx("br",{}),"X_centered = X - col_means     # (N, D)"]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400",children:"2. Neural Network Bias Addition"}),e.jsx("span",{className:"text-[10px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"(Batch, Out) + (Out,)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Dense layer matrix multiplication produces ",e.jsx("code",{className:"text-white",children:"(Batch, Out)"}),". Bias vector ",e.jsx("code",{className:"text-white",children:"(Out,)"})," is broadcasted to every sample in the batch."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsx("code",{children:"logits = (X @ W) + bias # (64, 10) + (10,)"})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-purple-400",children:"3. Image RGB Channel Normalization"}),e.jsx("span",{className:"text-[10px] font-mono bg-purple-500/10 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30",children:"(B, H, W, 3) - (3,)"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"The 3-element channel mean vector broadcasts across batch, height, and width axes simultaneously."}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsx("code",{children:"norm_img = (batch_img - rgb_mean) / rgb_std"})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-400",children:"4. Pairwise Distance Tensor (KNN)"}),e.jsx("span",{className:"text-[10px] font-mono bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30",children:"(N, 1, D) - (1, M, D)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["By expanding dimensions with ",e.jsx("code",{className:"text-white",children:"np.newaxis"}),", broadcasting computes distances between all N samples and M centroids in a single line."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsx("code",{children:"diff = X[:, np.newaxis, :] - C[np.newaxis, :, :]"})})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💻 Python Code Demonstration Suite (5 Focused Scripts)"})}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Select a script below to inspect focused implementations for scalar, column, error handling, and ML tensors."})]})}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2",children:H.map(i=>e.jsxs("button",{onClick:()=>M(i.id),className:`p-3 rounded-xl border text-left transition-all ${p===i.id?"bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${p===i.id?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:i.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:i.title}),e.jsx("p",{className:"text-[10px] font-mono text-emerald-400/80 mt-1 truncate",children:i.shapes})]},i.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400",children:d.fileName}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-slate-400",children:d.shapes})]}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:d.summary})]})}),e.jsx(L,{fileModule:d.code,title:d.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Broadcasting Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. Trying to Broadcast (3, 4) with (3,)"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"(3,)"})," pads to ",e.jsx("code",{className:"text-white",children:"(1, 3)"})," on the left, failing to broadcast with ",e.jsx("code",{className:"text-white",children:"(3, 4)"}),". You must reshape it to a column vector ",e.jsx("code",{className:"text-emerald-400",children:"(3, 1)"})," via ",e.jsx("code",{className:"text-emerald-400",children:"v.reshape(-1, 1)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. In-Place Target Shape Growth Trap"}),e.jsxs("p",{children:["Writing ",e.jsx("code",{className:"text-white",children:"v += M"})," when ",e.jsx("code",{className:"text-white",children:"v.shape==(4,)"})," and ",e.jsx("code",{className:"text-white",children:"M.shape==(3,4)"})," crashes with ",e.jsx("code",{className:"text-rose-300",children:"ValueError: non-broadcastable output operand"})," because the destination array cannot expand in-place."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Accidental Outer Grid Production"}),e.jsxs("p",{children:["Subtracting a (100, 1) array from a (1, 100) array silently produces a massive 10,000-element (100, 100) matrix! Always verify shapes with ",e.jsx("code",{className:"text-blue-300",children:".shape"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Forgetting Right-to-Left Alignment Rule"}),e.jsx("p",{children:"Remember that broadcasting always aligns from trailing dimensions (rightmost) backward."})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, why did my array of shape (3, 4) fail to add with my column marks of shape (3,)?",answer:"Debangshu, remember Rule 1! When NumPy sees shape (3,), it pads a 1 to the LEFT side, turning it into (1, 3). Then it aligns (3, 4) with (1, 3) from the right: 4 vs 3 mismatch! To add it across columns, you must make it an explicit column vector of shape (3, 1) using col.reshape(-1, 1)!"},{student:"Susmita",avatar:"👩‍💻",question:"How does NumPy add a 10-element bias vector to 64,000 image predictions without running out of RAM?",answer:"Susmita, this is the magic of Stride-0 indexing! NumPy does not copy the 10 bias numbers 64,000 times. It sets the memory step to 0 bytes, so the CPU loops over the exact same 10 numbers for all 64,000 samples with 0 extra memory!"},{student:"Swadeep",avatar:"👨‍🎓",question:"If A has shape (5, 1) and B has shape (1, 6), what is the resulting shape of A + B?",answer:"Swadeep, applying Rule 3: max(5, 1) = 5 for rows, and max(1, 6) = 6 for columns. A + B produces a full (5, 6) 2D grid containing all 30 pairwise sums!"}].map((i,l)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:i.avatar}),e.jsxs("span",{children:[i.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',i.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:i.answer})]})]},l))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[J.length," Questions & Answers"]})]}),e.jsx(X,{questions:J})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic11_note.txt"})]}),e.jsx(q,{text:be,fileName:"topic11_note.txt"})]}),e.jsx(O,{})]})]})},We=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),fe=`"""\r
================================================================================\r
Topic 12 - Script 01: Unary and Binary Universal Functions (ufuncs)\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- What is a ufunc: C-level vectorized function operating element-by-element\r
- Unary ufuncs: np.abs(), np.sqrt(), np.exp(), np.log(), np.sin()\r
- Binary ufuncs: np.add(), np.maximum(), np.minimum(), np.power()\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ufunc_basics():\r
    print("=" * 65)\r
    print("1. UNARY UNIVERSAL FUNCTIONS (1 INPUT -> 1 OUTPUT)")\r
    print("=" * 65)\r
\r
    z = np.array([-2.5, 0.0, 1.5, 3.0])\r
    print("Input Vector z:", z)\r
    print("-" * 45)\r
    print("np.abs(z)  :", np.abs(z))\r
    print("np.exp(z)  :", np.exp(z))\r
    print("np.sqrt(|z|):", np.sqrt(np.abs(z)))\r
    print("np.sin(z)  :", np.sin(z))\r
\r
    print("\\n" + "=" * 65)\r
    print("2. BINARY UNIVERSAL FUNCTIONS (2 INPUTS -> 1 OUTPUT)")\r
    print("=" * 65)\r
    \r
    a = np.array([10, 50, 30, 80])\r
    b = np.array([25, 40, 60, 20])\r
\r
    print("Array a:", a)\r
    print("Array b:", b)\r
    print("-" * 45)\r
    print("np.maximum(a, b) :", np.maximum(a, b), " (Element-wise ceiling)")\r
    print("np.minimum(a, b) :", np.minimum(a, b), " (Element-wise floor)")\r
    print("np.power(a, 2)   :", np.power(a, 2))\r
\r
if __name__ == "__main__":\r
    demonstrate_ufunc_basics()\r
`,ye=`"""\r
================================================================================\r
Topic 12 - Script 02: Special ufunc Methods (.reduce, .accumulate, .outer)\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- ufunc.reduce(arr): Collapsing dimensions with repetitive operations\r
- ufunc.accumulate(arr): Storing cumulative intermediate results (prefix sums)\r
- ufunc.outer(A, B): Computing pairwise operations for all pairs\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ufunc_methods():\r
    print("=" * 65)\r
    print("1. .reduce(): DIMENSION COLLAPSING")\r
    print("=" * 65)\r
\r
    arr = np.array([1, 2, 3, 4, 5])\r
    print("Array:", arr)\r
    print("np.add.reduce(arr)      :", np.add.reduce(arr), "(1+2+3+4+5 = 15)")\r
    print("np.multiply.reduce(arr) :", np.multiply.reduce(arr), "(1*2*3*4*5 = 120)")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. .accumulate(): CUMULATIVE PREFIX SUMS")\r
    print("=" * 65)\r
    \r
    # Cumulative student attendance hours over 5 days\r
    daily_hours = np.array([2.5, 3.0, 1.5, 4.0, 2.0])\r
    print("Daily Study Hours           :", daily_hours)\r
    print("np.add.accumulate(daily_hrs):", np.add.accumulate(daily_hours))\r
\r
    print("\\n" + "=" * 65)\r
    print("3. .outer(): PAIRWISE OPERATION MATRICES")\r
    print("=" * 65)\r
    \r
    x = np.array([1, 2, 3])\r
    y = np.array([10, 20, 30])\r
    print("x:", x)\r
    print("y:", y)\r
    print("\\nnp.multiply.outer(x, y):\\n", np.multiply.outer(x, y))\r
    print("\\nnp.subtract.outer(x, y) (Pairwise Difference Matrix):\\n", np.subtract.outer(x, y))\r
\r
if __name__ == "__main__":\r
    demonstrate_ufunc_methods()\r
`,Ne=`"""\r
================================================================================\r
Topic 12 - Script 03: The \`out=\` Parameter for Zero-Allocation Pipelines\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The \`out=\` parameter supported by all NumPy ufuncs\r
- Reusing existing memory buffers to prevent memory allocation in tight training loops\r
- Comparing memory addresses of output vs input buffers\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_out_parameter():\r
    print("=" * 65)\r
    print("ZERO ALLOCATION PIPELINE WITH \`out=\`")\r
    print("=" * 65)\r
\r
    # 1. Standard creation allocates a new array\r
    x = np.array([1.0, 2.0, 3.0, 4.0])\r
    orig_addr = x.ctypes.data\r
    print("Original x address:", hex(orig_addr))\r
\r
    # Standard exponentiation\r
    y_new = np.exp(x)\r
    print("y_new address     :", hex(y_new.ctypes.data), "(Brand new memory allocated!)")\r
\r
    # In-place write using out=x\r
    np.exp(x, out=x)\r
    print("x address after \`np.exp(x, out=x)\`:", hex(x.ctypes.data), "(Exact same buffer reused!)")\r
    print("x values updated in-place         :", x)\r
\r
    # 2. Writing to a pre-allocated output buffer\r
    buffer = np.empty(4, dtype=np.float64)\r
    a = np.array([10.0, 20.0, 30.0, 40.0])\r
    b = np.array([1.0, 2.0, 3.0, 4.0])\r
\r
    np.multiply(a, b, out=buffer)\r
    print("\\nPre-allocated buffer result of np.multiply(a, b, out=buffer):", buffer)\r
\r
if __name__ == "__main__":\r
    demonstrate_out_parameter()\r
`,je=`"""\r
================================================================================\r
Topic 12 - Script 04: Vectorized Neural Activations & Log Loss with ufuncs\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Implementing Sigmoid: 1 / (1 + np.exp(-z))\r
- Implementing Numerically Stable Softmax: exp(z - max(z)) / sum(exp(z - max(z)))\r
- Binary Cross-Entropy Loss (Log Loss) with np.log() and clipping (np.clip)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def sigmoid(z):\r
    return 1.0 / (1.0 + np.exp(-z))\r
\r
def softmax(z):\r
    # Subtract max for numerical stability (prevents np.exp() overflow to inf)\r
    exp_shifted = np.exp(z - np.max(z))\r
    return exp_shifted / np.sum(exp_shifted)\r
\r
def binary_cross_entropy(y_true, y_pred):\r
    eps = 1e-15 # Epsilon clipping to prevent log(0) = -inf\r
    y_pred_clipped = np.clip(y_pred, eps, 1.0 - eps)\r
    loss = -np.mean(y_true * np.log(y_pred_clipped) + (1.0 - y_true) * np.log(1.0 - y_pred_clipped))\r
    return loss\r
\r
def demonstrate_ml_ufuncs():\r
    print("=" * 65)\r
    print("1. VECTORIZED SIGMOID ACTIVATION")\r
    print("=" * 65)\r
    logits = np.array([-4.0, -1.0, 0.0, 1.0, 4.0])\r
    probs = sigmoid(logits)\r
    print("Logits (Raw scores) :", logits)\r
    print("Sigmoid Probabilities:", np.round(probs, 4))\r
\r
    print("\\n" + "=" * 65)\r
    print("2. NUMERICALLY STABLE SOFTMAX")\r
    print("=" * 65)\r
    class_logits = np.array([2.0, 1.0, 0.1])\r
    class_probs = softmax(class_logits)\r
    print("Class Logits :", class_logits)\r
    print("Softmax Probs:", np.round(class_probs, 4), f"(Sum = {np.sum(class_probs):.1f})")\r
\r
    print("\\n" + "=" * 65)\r
    print("3. BINARY CROSS-ENTROPY LOSS (LOG LOSS)")\r
    print("=" * 65)\r
    y_true = np.array([1, 0, 1, 1, 0])\r
    y_pred = np.array([0.92, 0.10, 0.85, 0.78, 0.20])\r
    bce = binary_cross_entropy(y_true, y_pred)\r
    print(f"Calculated Binary Cross-Entropy Loss: {bce:.4f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_ml_ufuncs()\r
`,we=`========================================================\r
NUMPY ESSENTIALS — TOPIC 12: UNIVERSAL FUNCTIONS (UFUNCS)\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9 • Module 1\r
========================================================\r
\r
1. WHAT IS A UFUNC?\r
-------------------\r
A Universal Function (ufunc) is a C-implemented function that operates\r
element-by-element on ndarrays, supporting vectorized broadcasting,\r
type coercion, and custom reduction methods.\r
\r
2. UNARY VS BINARY UFUNCS:\r
---------------------------\r
Unary ufuncs (Single array input):\r
  - Math:     np.sqrt(), np.exp(), np.log(), np.abs(), np.negative()\r
  - Trig:     np.sin(), np.cos(), np.tan()\r
  - Rounding: np.round(), np.floor(), np.ceil(), np.trunc()\r
\r
Binary ufuncs (Two array inputs):\r
  - Arithmetic: np.add(), np.subtract(), np.multiply(), np.divide()\r
  - Extrema:    np.maximum(), np.minimum(), np.fmax(), np.fmin()\r
  - Powers:     np.power(), np.remainder(), np.copysign()\r
\r
3. ADVANCED UFUNC METHODS (ON EVERY BINARY UFUNC):\r
---------------------------------------------------\r
1. .reduce(arr, axis):\r
   Collapses an axis by repeated application:\r
   np.add.reduce(arr) ➔ Same as np.sum(arr)\r
   np.multiply.reduce(arr) ➔ Same as np.prod(arr)\r
\r
2. .accumulate(arr, axis):\r
   Running cumulative accumulation:\r
   np.add.accumulate([1, 2, 3, 4]) ➔ [1, 3, 6, 10] (cumsum)\r
\r
3. .outer(a, b):\r
   Computes outer table for all element pairs:\r
   np.multiply.outer([1, 2, 3], [10, 20]) ➔ 3x2 matrix\r
\r
4. .at(arr, indices, val):\r
   Unbuffered in-place modification at repeated indices:\r
   np.add.at(arr, [0, 0], 1) ➔ Adds 2 to arr[0]\r
\r
5. The 'out' Parameter (Zero-Memory Overhead):\r
   np.sqrt(X, out=X) ➔ Writes result directly into X buffer in-place!\r
\r
4. UFUNCS IN MACHINE LEARNING & DEEP LEARNING:\r
----------------------------------------------\r
1. Sigmoid Activation:\r
   sigmoid = 1.0 / (1.0 + np.exp(-z))\r
\r
2. Softmax Activation (with Max Subtraction):\r
   exp_shifted = np.exp(z - np.max(z, axis=-1, keepdims=True))\r
   softmax = exp_shifted / np.sum(exp_shifted, axis=-1, keepdims=True)\r
\r
3. Binary Cross-Entropy Loss:\r
   loss = -np.mean(y * np.log(p + 1e-15) + (1 - y) * np.log(1 - p + 1e-15))\r
\r
4. ReLU Activation:\r
   relu = np.maximum(0, x)\r
\r
5. QUICK REVISION CHECKLIST:\r
-----------------------------\r
  □ ufuncs run compiled C loops with hardware SIMD vectorization\r
  □ Unary ufuncs take 1 input; binary ufuncs take 2 inputs\r
  □ Use 'out=...' to avoid temporary memory allocations in loops\r
  □ Binary ufuncs provide .reduce(), .accumulate(), .outer(), and .at()\r
  □ Activation functions (Sigmoid, Softmax, ReLU) rely on ufuncs (np.exp, np.maximum)\r
  □ Always add small epsilon (1e-15) inside np.log() to prevent log(0) = -inf\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,ee=[{id:1,question:"What is a Universal Function (ufunc) in NumPy?",options:["A fast, compiled C-implemented function that operates element-by-element on ndarrays, supporting broadcasting, type casting, and reduction methods","A Python function that can run in any operating system without Python installed","A function that works universally on databases and spreadsheets","A JavaScript function imported into Python"],correctAnswer:0,explanation:"A ufunc is a vectorized wrapper for functions that execute element-wise operations on NumPy arrays in compiled C. They support broadcasting, type coercion, and special methods like `.reduce()`, `.accumulate()`, and `.outer()`."},{id:2,question:"What is the distinction between Unary ufuncs and Binary ufuncs?",options:["Unary ufuncs take a single input array (e.g. np.sqrt, np.exp), while Binary ufuncs take two input arrays (e.g. np.add, np.maximum)","Unary ufuncs only work on integers, while Binary ufuncs work on floats","Unary ufuncs return booleans, while Binary ufuncs return numbers","Unary ufuncs are slower than Binary ufuncs"],correctAnswer:0,explanation:"Unary ufuncs operate on one operand (e.g., `np.sin`, `np.log`, `np.abs`), whereas binary ufuncs take two operands and perform element-wise combinations (e.g., `np.multiply`, `np.maximum`, `np.power`)."},{id:3,question:"What is the critical difference between `np.maximum(a, b)` and `np.max(a)`?",options:["`np.maximum(a, b)` is an element-wise ufunc comparing two arrays and returning an array of larger values, while `np.max(a)` is an aggregation function that collapses an array into a single maximum scalar","`np.maximum` only works on 1D arrays, while `np.max` works on 2D arrays","They are identical aliases","`np.max` compares two arrays element-by-element"],correctAnswer:0,explanation:"`np.maximum(a, b)` performs element-wise comparisons between two arrays (or an array and a scalar) preserving shape. `np.max(a)` (or `a.max()`) aggregates an array along axes, reducing dimensions to find the overall maximum."},{id:4,question:"How do you implement the ReLU (Rectified Linear Unit) activation function using the `np.maximum` binary ufunc?",options:["relu = np.maximum(0, x)","relu = np.max(0, x)","relu = np.relu(x)","relu = np.fmin(0, x)"],correctAnswer:0,explanation:"`np.maximum(0, x)` compares scalar 0 against every element in array `x` via broadcasting, clamping all negative values to 0 while leaving positive values unchanged."},{id:5,question:"What does the `.reduce()` method do on a binary ufunc like `np.add.reduce(arr)`?",options:["Repeatedly applies the operation across elements of the array along an axis until a reduced array or scalar remains (equivalent to `np.sum(arr)`)","Divides all elements by 2","Removes duplicate values from the array","Compresses the array to 8-bit integers"],correctAnswer:0,explanation:"`.reduce()` collapses an array along an axis by repeatedly applying the binary ufunc. `np.add.reduce(arr)` performs `((a[0] + a[1]) + a[2]) + ...`, identical to `np.sum(arr)`."},{id:6,question:"What is the result of `np.multiply.reduce(np.array([1, 2, 3, 4, 5]))`?",options:["120 (Computes the cumulative product / factorial 1*2*3*4*5)","15","array([1, 2, 6, 24, 120])","5"],correctAnswer:0,explanation:"`np.multiply.reduce()` computes the product of all elements in the array: 1 * 2 * 3 * 4 * 5 = 120, equivalent to `np.prod()`."},{id:7,question:"What does `np.add.accumulate(np.array([1, 2, 3, 4]))` compute?",options:["`array([1, 3, 6, 10])` (Cumulative running sum)","`10` (Total sum)","`array([4, 3, 2, 1])`","`array([1, 2, 3, 4])`"],correctAnswer:0,explanation:"`.accumulate()` stores the intermediate results of the reduction at each step. `np.add.accumulate([1, 2, 3, 4])` gives `[1, 1+2=3, 3+3=6, 6+4=10]`, identical to `np.cumsum()`."},{id:8,question:"What does `np.multiply.outer(np.array([1, 2, 3]), np.array([10, 20]))` return?",options:["A (3, 2) multiplication table: `array([[10, 20], [20, 40], [30, 60]])`","A 1D array `[10, 40]`","A scalar `120`","An IndexError"],correctAnswer:0,explanation:"`.outer(A, B)` applies the ufunc across all pairs of elements from A and B, producing an outer product matrix where `result[i, j] = A[i] * B[j]`."},{id:9,question:"What is the purpose of passing the `out` parameter in ufuncs, e.g. `np.sqrt(X, out=X)`?",options:["To write the computed output directly into an existing memory buffer in-place without allocating temporary heap memory","To print the output to standard console","To format the output as a string","To export the output to a text file"],correctAnswer:0,explanation:"Passing an existing array to `out=...` directs the C routine to write directly into that memory buffer, eliminating temporary buffer allocations during large model training loops."},{id:10,question:"How is the Sigmoid activation function computed using NumPy ufuncs for an input logit vector `z`?",options:["sigmoid = 1.0 / (1.0 + np.exp(-z))","sigmoid = np.log(1.0 + np.exp(z))","sigmoid = np.sin(z) / np.cos(z)","sigmoid = 1.0 / np.sqrt(z)"],correctAnswer:0,explanation:"The sigmoid formula is σ(z) = 1 / (1 + e^(-z)). In NumPy, `np.exp(-z)` computes the exponential element-wise, mapping values into the `(0, 1)` probability range."},{id:11,question:"Why is `z - np.max(z)` subtracted before computing `np.exp(z)` in the Softmax activation function?",options:["To prevent numerical overflow (`np.exp(1000)` produces `inf` / `nan`), ensuring that the largest exponent is `np.exp(0) = 1.0`","To convert all logits to positive numbers","To make the sum of exponentials equal to 0","To sort the probabilities in descending order"],correctAnswer:0,explanation:"Large positive logits (e.g. z=1000) cause `np.exp(z)` to overflow to `inf`. Subtracting the maximum logit shifts all values so the maximum exponent is `exp(0) = 1.0`, which prevents numerical instability while producing mathematically identical softmax probabilities."},{id:12,question:"Why is a small epsilon `1e-15` added inside `np.log(probs + 1e-15)` when computing Cross-Entropy Loss?",options:["Because `np.log(0.0)` evaluates to `-inf`, which produces `nan` during loss computation","Because Python logarithms only work on odd numbers","To increase the precision of float32 to float64","Because logarithms cannot compute decimal fractions"],correctAnswer:0,explanation:"In binary cross-entropy, if a model predicts probability `0.0` for a true class, `np.log(0.0)` yields `-inf`. Adding a small epsilon like `1e-15` prevents division-by-zero / log(0) explosions."},{id:13,question:"What does `np.log1p(x)` calculate with high numerical precision for very small `x`?",options:["Natural logarithm of (1 + x)","Natural logarithm of (1 - x)","1 divided by log(x)","log(x) + 1"],correctAnswer:0,explanation:"`np.log1p(x)` computes `log(1 + x)` with high numerical accuracy when `x` is close to zero, avoiding precision loss from floating-point roundoff."},{id:14,question:"What does `np.expm1(x)` calculate?",options:["`exp(x) - 1` with high accuracy for small `x`","`exp(x - 1)`","`1 / exp(x)`","`exp(1)`"],correctAnswer:0,explanation:"`np.expm1(x)` calculates `e^x - 1` accurately for values of `x` near zero, preventing floating-point cancellation errors."},{id:15,question:"What is the difference between `np.fmax(a, b)` and `np.maximum(a, b)` when comparing with `np.nan`?",options:["`np.fmax` ignores `np.nan` and returns the valid numerical value, while `np.maximum` propagates `np.nan` into the output","`np.maximum` ignores `np.nan`","They both replace `np.nan` with 0","There is no difference"],correctAnswer:0,explanation:"If one element is `np.nan`, `np.maximum(10, np.nan)` yields `nan`. In contrast, `np.fmax(10, np.nan)` ignores the NaN and returns `10.0`."},{id:16,question:"What does `np.clip(arr, a_min, a_max)` do to an array?",options:["Clamps all values in `arr` so they are bounded between `a_min` and `a_max`","Deletes elements outside the range `[a_min, a_max]`","Sorts elements between `a_min` and `a_max`","Normalizes the array between -1 and 1"],correctAnswer:0,explanation:"`np.clip(arr, min, max)` sets elements less than `a_min` to `a_min`, and elements greater than `a_max` to `a_max`."},{id:17,question:"What does `np.copysign(np.array([1, -2, 3]), np.array([-1, 1, -1]))` return?",options:["`array([-1.,  2., -3.])`","`array([ 1., -2.,  3.])`","`array([-1., -2., -3.])`","`array([ 1.,  1.,  1.])`"],correctAnswer:0,explanation:"`np.copysign(x1, x2)` returns the absolute value of `x1` with the sign of `x2`: magnitude 1 with sign '-' -> -1.0; magnitude 2 with sign '+' -> 2.0; magnitude 3 with sign '-' -> -3.0."},{id:18,question:"What is the performance characteristic of `np.vectorize()` compared to true C ufuncs?",options:["`np.vectorize()` is merely a Python `for` loop under the hood provided for convenience; it does NOT provide C-speed optimization like built-in ufuncs","`np.vectorize()` compiles Python code into CUDA GPU kernels","`np.vectorize()` runs faster than native C ufuncs","`np.vectorize()` compresses array data in RAM"],correctAnswer:0,explanation:"`np.vectorize()` provides a convenient interface for applying Python functions to arrays, but internally it executes a Python loop and does not benefit from native C compilation or SIMD vectorization."},{id:19,question:"What does `np.floor(np.array([1.7, 2.2, -1.5]))` return?",options:["`array([ 1.,  2., -2.])`","`array([ 1.,  2., -1.])`","`array([ 2.,  3., -1.])`","`array([ 1.,  2.,  0.])`"],correctAnswer:0,explanation:"`np.floor()` rounds each element down to the nearest integer: 1.7 -> 1.0, 2.2 -> 2.0, and -1.5 -> -2.0."},{id:20,question:"What does `np.ceil(np.array([1.2, 2.8, -1.9]))` return?",options:["`array([ 2.,  3., -1.])`","`array([ 1.,  2., -2.])`","`array([ 2.,  3., -2.])`","`array([ 1.,  2., -1.])`"],correctAnswer:0,explanation:"`np.ceil()` rounds each element up to the nearest integer: 1.2 -> 2.0, 2.8 -> 3.0, and -1.9 -> -1.0."},{id:21,question:"What is `np.hypot(3, 4)`?",options:["5.0 (Calculates the Euclidean hypotenuse `sqrt(3^2 + 4^2)`)","7.0","12.0","25.0"],correctAnswer:0,explanation:"`np.hypot(x1, x2)` computes `sqrt(x1**2 + x2**2)` element-wise, avoiding overflow for intermediate values."},{id:22,question:"What is `np.sign(np.array([-15, 0, 42]))`?",options:["`array([-1,  0,  1])`","`array([ 1,  0,  1])`","`array([-1, -1,  1])`","`array([15,  0, 42])`"],correctAnswer:0,explanation:"`np.sign(x)` returns `-1` for negative numbers, `0` for zero, and `1` for positive numbers."},{id:23,question:"How do you calculate the element-wise natural exponential minus one for small learning rates in ML?",options:["np.expm1(lr)","np.exp(lr) - 1","np.log1p(lr)","np.exp_small(lr)"],correctAnswer:0,explanation:"`np.expm1()` is specifically engineered to compute `exp(x) - 1` without losing floating point precision when `x` is very small."},{id:24,question:"Can binary ufuncs broadcast operands of different shapes like `(3, 1)` and `(1, 4)`?",options:["Yes, all ufuncs automatically apply full NumPy broadcasting rules to input operands","No, ufuncs only accept identical shapes","Only if both arrays are 1D","Only for addition"],correctAnswer:0,explanation:"All universal functions fully adhere to NumPy broadcasting semantics. Passing `(3, 1)` and `(1, 4)` to `np.maximum` broadcasts both arrays into a `(3, 4)` matrix."},{id:25,question:"What is Sukanta Hui's golden rule for computing softmax and cross-entropy in Barrackpore ML projects?",options:["Always subtract `np.max(z)` before `np.exp(z)` in Softmax to prevent overflow, and always add a small epsilon `1e-15` inside `np.log()` to prevent `-inf` crashes","Always round probabilities to whole integers","Never use ufuncs with more than 100 features","Always divide by the learning rate before calling ufuncs"],correctAnswer:0,explanation:"To ensure bulletproof numerical stability in deep learning pipelines, always subtract the maximum logit before exponentiation in softmax and add an epsilon inside `np.log` to avoid `-inf` loss explosions."}],V=[{id:"part1",fileName:"01_unary_and_binary_ufunc_basics.py",title:"1. Unary & Binary ufuncs Basics",badge:"Unary & Binary",code:fe,summary:"Demonstrates fast C-level vectorized math: unary (exp, log, sin, sqrt) and binary (maximum, minimum, power) functions."},{id:"part2",fileName:"02_ufunc_methods_reduce_accumulate_outer.py",title:"2. Special ufunc Methods (.reduce, .accumulate, .outer)",badge:"Special Methods",code:ye,summary:"Explores .reduce() for collapsing axes, .accumulate() for running cumulative sums, and .outer() for pairwise grids."},{id:"part3",fileName:"03_out_parameter_for_memory_reuse.py",title:"3. Zero Allocation with `out=`",badge:"Memory & `out=`",code:Ne,summary:"Demonstrates zero-copy memory reuse with the out= parameter, reusing existing RAM buffers to eliminate garbage collection."},{id:"part4",fileName:"04_ml_activation_functions_and_losses.py",title:"4. Neural Activations & Log Loss",badge:"ML Activations & BCE",code:je,summary:"Implements Sigmoid, numerically stable Softmax, and Binary Cross-Entropy Loss with epsilon clipping."}],$=[{id:"sqrt",label:"np.sqrt(x)",math:"√x",compute:n=>n<0?"nan":parseFloat(Math.sqrt(n).toFixed(3))},{id:"exp",label:"np.exp(x)",math:"e^x",compute:n=>parseFloat(Math.exp(n).toFixed(3))},{id:"log",label:"np.log(x)",math:"ln(x)",compute:n=>n<=0?n===0?"-inf":"nan":parseFloat(Math.log(n).toFixed(3))},{id:"abs",label:"np.abs(x)",math:"|x|",compute:n=>Math.abs(n)},{id:"round",label:"np.round(x)",math:"round(x)",compute:n=>Math.round(n)},{id:"floor",label:"np.floor(x)",math:"⌊x⌋",compute:n=>Math.floor(n)},{id:"ceil",label:"np.ceil(x)",math:"⌈x⌉",compute:n=>Math.ceil(n)}],K=[{id:"maximum",label:"np.maximum(a, b)",desc:"Element-wise maximum",compute:(n,v)=>Math.max(n,v)},{id:"minimum",label:"np.minimum(a, b)",desc:"Element-wise minimum",compute:(n,v)=>Math.min(n,v)},{id:"power",label:"np.power(a, b)",desc:"a raised to power b",compute:(n,v)=>Math.pow(n,v)},{id:"hypot",label:"np.hypot(a, b)",desc:"Hypotenuse √(a² + b²)",compute:(n,v)=>parseFloat(Math.hypot(n,v).toFixed(3))}],ve=()=>{const[n,v]=c.useState("unary_binary_gallery"),[_,E]=c.useState("part1"),p=V.find(s=>s.id===_)||V[0],[M,j]=c.useState("exp"),[B,m]=c.useState([-2,0,1.5,4,9]),[C,b]=c.useState("maximum"),[d,N]=c.useState([10,-5,30,45]),[f,i]=c.useState([20,0,15,60]),[l,a]=c.useState(1.5),[g,x]=c.useState([2,1,.1]),[w,r]=c.useState(.85),[o,u]=c.useState(1),h=$.find(s=>s.id===M)||$[1],A=K.find(s=>s.id===C)||K[0],k=(1/(1+Math.exp(-l))).toFixed(4),z=Math.max(...g),P=g.map(s=>Math.exp(s-z)),D=P.reduce((s,T)=>s+T,0),F=P.map(s=>(s/D).toFixed(4)),t=1e-15,y=Math.min(Math.max(w,t),1-t),S=(-(o*Math.log(y)+(1-o)*Math.log(1-y))).toFixed(4);return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 12"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"⚡ Universal Functions (ufuncs)"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:"np.exp() • np.maximum() • .reduce() • .accumulate()"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering fast C-vectorized math wrappers, unary & binary ufuncs, reduction methods, and ML activation functions."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"unary_binary_gallery",label:"🧪 Unary & Binary ufunc Gallery",icon:"🔬"},{id:"advanced_methods",label:"🧬 .reduce(), .accumulate(), .outer()",icon:"📐"},{id:"ml_activation_loss",label:"🤖 ML Activations & Loss Functions",icon:"🧠"},{id:"numerical_stability",label:"🛡️ Numerical Stability & Overflows",icon:"⚖️"}].map(s=>e.jsxs("button",{onClick:()=>v(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${n===s.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:s.icon}),e.jsx("span",{children:s.label})]},s.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[n==="unary_binary_gallery"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧪 Interactive Universal Function (ufunc) Gallery"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Explore how NumPy executes element-wise math transformations in compiled C using CPU SIMD vectorization."}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 mb-6 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-blue-400",children:"1. Unary ufuncs:"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Single array input (1 operand)"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:$.map(s=>e.jsx("button",{onClick:()=>j(s.id),className:`px-3 py-1 rounded text-xs font-mono font-bold border transition-all ${M===s.id?"bg-blue-600 text-white border-blue-400 shadow":"bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:s.label},s.id))})]}),e.jsx("div",{className:"grid grid-cols-5 gap-3",children:B.map((s,T)=>e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono",children:["x[",T,"]:"]}),e.jsx("input",{type:"number",step:"0.5",value:s,onChange:R=>{const I=[...B];I[T]=parseFloat(R.target.value)||0,m(I)},className:"w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-center font-mono font-bold text-white text-xs focus:border-blue-500 focus:outline-none"}),e.jsx("div",{className:"bg-blue-950/40 border border-blue-500/40 rounded p-1.5 text-center font-mono text-xs font-bold text-blue-300",children:h.compute(s)})]},T))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400",children:"2. Binary ufuncs:"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Two array inputs (2 operands)"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:K.map(s=>e.jsx("button",{onClick:()=>b(s.id),className:`px-3 py-1 rounded text-xs font-mono font-bold border transition-all ${C===s.id?"bg-emerald-600 text-white border-emerald-400 shadow":"bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:s.label},s.id))})]}),e.jsx("div",{className:"grid grid-cols-4 gap-3",children:d.map((s,T)=>{const R=f[T],I=A.compute(s,R);return e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-mono",children:[e.jsxs("span",{className:"text-blue-400",children:["a: ",s]}),e.jsxs("span",{className:"text-purple-400",children:["b: ",R]})]}),e.jsx("div",{className:"bg-emerald-950/40 border border-emerald-500/50 rounded p-2 text-center font-mono font-bold text-emerald-300 text-sm",children:I})]},T)})})]})]})}),n==="advanced_methods"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧬 Advanced ufunc Methods: .reduce, .accumulate, .outer & out="})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Every binary universal function in NumPy comes pre-equipped with high-performance reduction and memory-writing methods."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-blue-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-blue-400 font-mono",children:"1. .reduce(arr)"}),e.jsx("span",{className:"text-[10px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30",children:"Axis Collapse"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Repeatedly applies the binary ufunc until the array axis is collapsed into a scalar."}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"arr = np.array([1, 2, 3, 4, 5])"}),e.jsx("p",{className:"text-blue-300",children:"np.add.reduce(arr) ➔ 15 (Sum)"}),e.jsx("p",{className:"text-emerald-300",children:"np.multiply.reduce(arr) ➔ 120 (Product / Factorial)"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-purple-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-purple-400 font-mono",children:"2. .accumulate(arr)"}),e.jsx("span",{className:"text-[10px] bg-purple-500/10 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30",children:"Running Accumulation"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Preserves the intermediate reduction results at each step, yielding running cumulative vectors."}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"arr = np.array([1, 2, 3, 4])"}),e.jsx("p",{className:"text-purple-300",children:"np.add.accumulate(arr) ➔ [1, 3, 6, 10] (cumsum)"}),e.jsx("p",{className:"text-emerald-300",children:"np.multiply.accumulate(arr) ➔ [1, 2, 6, 24] (cumprod)"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400 font-mono",children:"3. .outer(A, B)"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"Pairwise Outer Grid"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Applies the ufunc across all pairs of elements from A and B, producing a 2D cross-product matrix."}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:e.jsxs("p",{className:"text-emerald-300",children:["np.multiply.outer([1, 2, 3], [10, 20])",e.jsx("br",{}),"➔ [[10, 20], [20, 40], [30, 60]]"]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-amber-500/40 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-400 font-mono",children:"4. out= Parameter"}),e.jsx("span",{className:"text-[10px] bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30",children:"In-Place Memory Buffer"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Directs the C computation to write directly into an existing array buffer without allocating temporary heap memory."}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:e.jsxs("p",{className:"text-amber-300",children:["np.sqrt(large_X, out=large_X)",e.jsx("br",{}),"➔ Mutates large_X in-place (0 MB extra RAM)"]})})]})]})]})}),n==="ml_activation_loss"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧠 Machine Learning Activation Functions & Loss Sandbox"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["Experience how ",e.jsx("code",{className:"text-emerald-400",children:"np.exp()"}),", ",e.jsx("code",{className:"text-blue-400",children:"np.log()"}),", and ",e.jsx("code",{className:"text-purple-400",children:"np.maximum()"})," compute fundamental deep learning equations."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-blue-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-blue-400 font-mono",children:"1. Sigmoid: σ(z) = 1 / (1 + e^-z)"}),e.jsxs("span",{className:"text-xs font-mono font-bold text-blue-300",children:["Output: ",k]})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs text-slate-400 mb-1",children:["Input Logit ",e.jsxs("code",{className:"text-white",children:["z = ",l]}),":"]}),e.jsx("input",{type:"range",min:"-6",max:"6",step:"0.1",value:l,onChange:s=>a(parseFloat(s.target.value)),className:"w-full accent-blue-500"})]}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsx("code",{children:"sigmoid = 1.0 / (1.0 + np.exp(-z)) # Maps (-inf, +inf) ➔ (0, 1)"})})]}),e.jsxs("div",{className:"bg-slate-950 border border-purple-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-purple-400 font-mono",children:"2. Stable Softmax: exp(z - max) / Σexp"}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono font-bold",children:"Sum = 1.0000"})]}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:g.map((s,T)=>e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono",children:["Logit z[",T,"]:"]}),e.jsx("input",{type:"number",step:"0.5",value:s,onChange:R=>{const I=[...g];I[T]=parseFloat(R.target.value)||0,x(I)},className:"w-full bg-slate-900 border border-slate-700 rounded p-1 text-center font-mono text-xs text-white"}),e.jsx("div",{className:"p-1 bg-purple-950/40 border border-purple-500/40 rounded text-center font-mono text-xs font-bold text-purple-300",children:F[T]})]},T))})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400 font-mono",children:"3. Log-Loss (BCE): -[y ln(p) + (1-y) ln(1-p)]"}),e.jsxs("span",{className:"text-xs font-mono font-bold text-emerald-300",children:["Loss: ",S]})]}),e.jsxs("div",{className:"flex gap-4",children:[e.jsxs("div",{className:"flex-1",children:[e.jsxs("label",{className:"block text-xs text-slate-400 mb-1",children:["Predicted Prob ",e.jsxs("code",{className:"text-white",children:["p = ",w]}),":"]}),e.jsx("input",{type:"range",min:"0.01",max:"0.99",step:"0.01",value:w,onChange:s=>r(parseFloat(s.target.value)),className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs text-slate-400 mb-1",children:"Target y:"}),e.jsxs("button",{onClick:()=>u(o===1?0:1),className:"px-3 py-1 bg-slate-900 border border-emerald-500/40 rounded text-xs font-mono font-bold text-white",children:["y = ",o]})]})]}),e.jsx("div",{className:"bg-slate-900 p-2.5 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsx("code",{children:"loss = -np.mean(y * np.log(p + 1e-15) + (1 - y) * np.log(1 - p + 1e-15))"})})]}),e.jsxs("div",{className:"bg-slate-950 border border-amber-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-400 font-mono",children:"4. ReLU: np.maximum(0, x)"}),e.jsx("span",{className:"text-xs text-amber-300 font-mono",children:"Zero Clamping"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("code",{className:"text-amber-300",children:"np.maximum(0, x)"})," replaces all negative values with 0 using fast binary ufunc comparisons without branching."]}),e.jsx("div",{className:"bg-slate-900 p-2.5 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# Fast vectorized ReLU activation",e.jsx("br",{}),"activations = np.maximum(0.0, layer_outputs)"]})})]})]})]})}),n==="numerical_stability"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🛡️ Numerical Stability & Overflow Protection Lab"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Deep learning models often crash due to floating-point overflows or logarithms of zero. Learn how expert ML engineers use NumPy ufuncs to prevent these failures."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-rose-500/40 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-rose-400 font-mono",children:"1. Exponent Overflow Trap (np.exp)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Computing ",e.jsx("code",{className:"text-rose-300",children:"np.exp(800)"})," exceeds standard IEEE 754 float64 limits (~1.79e308), overflowing into ",e.jsx("code",{className:"text-white",children:"inf"})," and corrupting Softmax into ",e.jsx("code",{className:"text-white",children:"nan"}),"."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-rose-400",children:"# ❌ Naive Softmax (Crashes with overflow):"}),e.jsx("p",{children:"exp_z = np.exp(z) # ➔ array([inf, inf])"}),e.jsx("p",{className:"text-emerald-400 pt-1",children:"# ✅ Stable Softmax (Max Subtraction):"}),e.jsx("p",{children:"exp_z = np.exp(z - np.max(z)) # ➔ Max exponent is exp(0)=1"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-amber-500/40 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-amber-400 font-mono",children:"2. Logarithm of Zero Trap (np.log)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In classification loss, if predicted probability ",e.jsx("code",{className:"text-white",children:"p = 0.0"}),", ",e.jsx("code",{className:"text-amber-300",children:"np.log(0.0)"})," evaluates to ",e.jsx("code",{className:"text-white",children:"-inf"}),", corrupting gradients."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-rose-400",children:"# ❌ Dangerous Log:"}),e.jsx("p",{children:"loss = -np.log(0.0) # ➔ inf"}),e.jsx("p",{className:"text-emerald-400 pt-1",children:"# ✅ Safe Log (Epsilon Clamping):"}),e.jsx("p",{children:"loss = -np.log(0.0 + 1e-15) # ➔ Finite safe float (34.5)"})]})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect unary/binary ufuncs, reduce/accumulate/outer, memory reuse with out=, or neural activations"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:V.map(s=>e.jsxs("button",{onClick:()=>E(s.id),className:`p-3 rounded-xl border text-left transition-all ${_===s.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${_===s.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:s.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:s.title})]},s.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:p.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:p.summary})]})}),e.jsx(L,{fileModule:p.code,title:p.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ ufunc Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. Confusing `np.maximum` with `np.max`"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"np.maximum(0, x)"})," performs element-wise ReLU comparison. ",e.jsx("code",{className:"text-white",children:"np.max(x)"})," is an aggregation function returning a single scalar maximum!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. Assuming `np.vectorize` is a Fast C ufunc"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"np.vectorize()"})," is syntactic sugar around a slow Python for-loop; it does not generate compiled C machine code. Always prefer built-in ufuncs."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Calling np.log on Negative Numbers"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"np.log(-5)"})," emits a RuntimeWarning and inserts ",e.jsx("code",{className:"text-rose-300",children:"nan"}),". Use ",e.jsx("code",{className:"text-emerald-400",children:"np.abs()"})," or clipping before taking logs."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Forgetting `out=` in High-Throughput Loops"}),e.jsxs("p",{children:["In high-frequency training iterations, avoid heap memory allocations by writing into pre-allocated destination buffers: ",e.jsx("code",{className:"text-emerald-400",children:"np.sqrt(X, out=X)"}),"."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, what makes ufuncs so much faster than writing math equations in Python?",answer:"Debangshu, universal functions are pre-compiled C loops that leverage CPU vector registers (SIMD - Single Instruction, Multiple Data). A single CPU clock cycle processes 4 or 8 floats at once, bypassing Python's dynamic type checking!"},{student:"Susmita",avatar:"👩‍💻",question:"Why do we use np.add.reduce(arr) when np.sum(arr) already exists?",answer:"Susmita, np.sum(arr) is actually just a user-friendly alias for np.add.reduce(arr)! The '.reduce' method works universally on ANY binary ufunc, like np.multiply.reduce (product), np.maximum.reduce, or np.logical_and.reduce!"},{student:"Tuhina",avatar:"👩‍🔬",question:"Why did our Softmax function return [nan, nan, nan] when training on raw unnormalized logits?",answer:"Tuhina, raw unnormalized logits can reach 500 or 1000. np.exp(1000) overflows float64 to 'inf', and inf / inf evaluates to 'nan'! Always subtract np.max(logits) before exponentiating to keep the maximum exponent at exp(0) = 1.0!"}].map((s,T)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:s.avatar}),e.jsxs("span",{children:[s.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',s.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:s.answer})]})]},T))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[ee.length," Questions & Answers"]})]}),e.jsx(X,{questions:ee})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic12_note.txt"})]}),e.jsx(q,{text:we,fileName:"topic12_note.txt"})]}),e.jsx(O,{})]})]})},Ue=Object.freeze(Object.defineProperty({__proto__:null,default:ve},Symbol.toStringTag,{value:"Module"})),_e=`"""\r
================================================================================\r
Topic 13 - Script 01: Core Aggregation Functions & Axis Reduction Mechanics\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Global reductions vs Axis-specific reductions\r
- axis=0: Collapses rows -> computes stats for each feature column\r
- axis=1: Collapses columns -> computes stats for each student sample\r
- Core functions: np.sum(), np.mean(), np.std(), np.var(), np.min(), np.max()\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_aggregations():\r
    print("=" * 65)\r
    print("1. GLOBAL AGGREGATIONS OVER ENTIRE 2D ARRAY")\r
    print("=" * 65)\r
\r
    # 4 students (Debangshu, Susmita, Swadeep, Tuhina) x 3 subjects (Math, Sci, Eng)\r
    marks = np.array([\r
        [85, 90, 88],  # Debangshu\r
        [92, 95, 91],  # Susmita\r
        [65, 70, 72],  # Swadeep\r
        [88, 85, 94]   # Tuhina\r
    ], dtype=np.float64)\r
\r
    print("Student Exam Matrix (4x3):\\n", marks)\r
    print("-" * 50)\r
    print(f"Global Sum   (np.sum)  : {np.sum(marks):.1f}")\r
    print(f"Global Mean  (np.mean) : {np.mean(marks):.2f}")\r
    print(f"Global Std   (np.std)  : {np.std(marks):.2f}")\r
    print(f"Global Min   (np.min)  : {np.min(marks):.1f}")\r
    print(f"Global Max   (np.max)  : {np.max(marks):.1f}")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. AXIS=0 REDUCTION: COLUMN-WISE (PER FEATURE STATS)")\r
    print("=" * 65)\r
    print("Collapses dimension 0 (rows). Result has shape (3,) -> 1 stat per subject:")\r
    subject_means = np.mean(marks, axis=0)\r
    subject_stds  = np.std(marks, axis=0)\r
    subject_mins  = np.min(marks, axis=0)\r
    subject_maxs  = np.max(marks, axis=0)\r
\r
    print("Subject Means [Math, Sci, Eng]:", subject_means)\r
    print("Subject Stds  [Math, Sci, Eng]:", np.round(subject_stds, 2))\r
    print("Subject Mins  [Math, Sci, Eng]:", subject_mins)\r
    print("Subject Maxs  [Math, Sci, Eng]:", subject_maxs)\r
\r
    print("\\n" + "=" * 65)\r
    print("3. AXIS=1 REDUCTION: ROW-WISE (PER STUDENT STATS)")\r
    print("=" * 65)\r
    print("Collapses dimension 1 (columns). Result has shape (4,) -> 1 stat per student:")\r
    student_totals = np.sum(marks, axis=1)\r
    student_averages = np.mean(marks, axis=1)\r
\r
    names = ["Debangshu", "Susmita", "Swadeep", "Tuhina"]\r
    for name, total, avg in zip(names, student_totals, student_averages):\r
        print(f"  {name:<12}: Total = {total:.1f} | Average = {avg:.2f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_aggregations()\r
`,Se=`"""\r
================================================================================\r
Topic 13 - Script 02: keepdims=True and Dimensional Alignment for Broadcasting\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The dimension-dropping behavior of default reductions (ndim decreases by 1)\r
- Why keepdims=True preserves singleton dimensions: shape (1, p) or (N, 1)\r
- Eliminating broadcasting ambiguity in Feature Mean Centering & Sample Normalization\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_keepdims():\r
    print("=" * 65)\r
    print("THE CRUCIAL ROLE OF keepdims=True IN DATA PREPROCESSING")\r
    print("=" * 65)\r
\r
    # 4 students x 3 exam features\r
    X = np.array([\r
        [10.0, 20.0, 30.0],\r
        [40.0, 50.0, 60.0],\r
        [70.0, 80.0, 90.0],\r
        [100.0, 110.0, 120.0]\r
    ])\r
    print(f"Feature Matrix X Shape: {X.shape} (N_samples=4, N_features=3)")\r
\r
    print("\\n" + "-" * 50)\r
    print("1. FEATURE-WISE REDUCTION (axis=0):")\r
    print("-" * 50)\r
    mu_dropped = np.mean(X, axis=0) # Shape (3,)\r
    mu_kept    = np.mean(X, axis=0, keepdims=True) # Shape (1, 3)\r
    \r
    print("Without keepdims shape :", mu_dropped.shape)\r
    print("With keepdims=True shape:", mu_kept.shape)\r
    print("Centered X (X - mu_kept) Shape:", (X - mu_kept).shape)\r
\r
    print("\\n" + "-" * 50)\r
    print("2. SAMPLE-WISE REDUCTION (axis=1) - WHERE BUGS HAPPEN WITHOUT keepdims!")\r
    print("-" * 50)\r
    row_sum_dropped = np.sum(X, axis=1) # Shape (4,)\r
    row_sum_kept    = np.sum(X, axis=1, keepdims=True) # Shape (4, 1)\r
\r
    print("Without keepdims shape :", row_sum_dropped.shape, "<- (4,) matches trailing dimension 3 incorrectly!")\r
    print("With keepdims=True shape:", row_sum_kept.shape, "<- (4, 1) cleanly broadcasts across (4, 3)!")\r
\r
    # Attempting row-wise proportion normalization: X / row_sum\r
    # Without keepdims: (4, 3) / (4,) causes ValueError: operands could not be broadcast together with shapes (4,3) (4,)!\r
    try:\r
        norm_fail = X / row_sum_dropped\r
    except ValueError as e:\r
        print(f"[CAUGHT ERROR WITHOUT keepdims]: {e}")\r
\r
    # With keepdims: (4, 3) / (4, 1) works flawlessly!\r
    norm_success = X / row_sum_kept\r
    print("\\nNormalized Row Matrix (X / row_sum_kept):\\n", np.round(norm_success, 3))\r
    print("Row sums verify to 1.0:", np.sum(norm_success, axis=1))\r
\r
if __name__ == "__main__":\r
    demonstrate_keepdims()\r
`,Ae=`"""\r
================================================================================\r
Topic 13 - Script 03: Finding Extrema Indices with np.argmin() and np.argmax()\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- np.argmax() & np.argmin(): Locating index positions of maximum and minimum values\r
- Multi-class classification: Converting Softmax probability distributions to class labels\r
- Finding top-performing students and identifying highest-loss training samples\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_argmin_argmax():\r
    print("=" * 65)\r
    print("1. 1D VECTOR EXTREMA INDEX DISCOVERY")\r
    print("=" * 65)\r
\r
    scores = np.array([72, 88, 95, 60, 84, 91])\r
    students = ["Debangshu", "Susmita", "Tuhina", "Swadeep", "Sachin", "Mahima"]\r
\r
    max_idx = np.argmax(scores)\r
    min_idx = np.argmin(scores)\r
\r
    print("Scores   :", scores)\r
    print(f"Top Scorer  : {students[max_idx]} with {scores[max_idx]} marks (Index {max_idx})")\r
    print(f"Lowest Score: {students[min_idx]} with {scores[min_idx]} marks (Index {min_idx})")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. MULTI-CLASS ML PREDICTION (SOFTMAX -> CLASS LABELS)")\r
    print("=" * 65)\r
    \r
    # 4 sample images x 3 output classes (0: 'Cat', 1: 'Dog', 2: 'Bird')\r
    # Softmax probabilities output by a Neural Network:\r
    predicted_probs = np.array([\r
        [0.12, 0.81, 0.07],  # Sample 0 -> Dog (Class 1)\r
        [0.90, 0.05, 0.05],  # Sample 1 -> Cat (Class 0)\r
        [0.05, 0.15, 0.80],  # Sample 2 -> Bird (Class 2)\r
        [0.25, 0.65, 0.10]   # Sample 3 -> Dog (Class 1)\r
    ])\r
    classes = ["Cat", "Dog", "Bird"]\r
\r
    # axis=1: Find the winning class per sample row\r
    winning_class_indices = np.argmax(predicted_probs, axis=1)\r
    winning_probabilities = np.max(predicted_probs, axis=1)\r
\r
    print("Softmax Probability Matrix (4x3):\\n", predicted_probs)\r
    print("\\nArgmax Class Predictions (axis=1):", winning_class_indices)\r
\r
    for i, (cls_idx, prob) in enumerate(zip(winning_class_indices, winning_probabilities)):\r
        print(f"  Image {i}: Predicted '{classes[cls_idx]}' (Confidence: {prob*100:.1f}%)")\r
\r
if __name__ == "__main__":\r
    demonstrate_argmin_argmax()\r
`,Te=`"""\r
================================================================================\r
Topic 13 - Script 04: Standard Scaler (Z-Score) & Root Mean Squared Error (RMSE)\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Manual Z-score Standardization: z = (X - mu) / sigma using axis=0 & keepdims=True\r
- Root Mean Squared Error (RMSE): sqrt(mean((y_pred - y_true)**2))\r
- Handling degrees of freedom (ddof=0 for population std vs ddof=1 for sample std)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ml_statistics():\r
    print("=" * 65)\r
    print("1. MANUAL Z-SCORE STANDARDIZATION (SCIKIT-LEARN STANDARDSCALER)")\r
    print("=" * 65)\r
\r
    # 5 students with 2 features: Study Hours (0-10) and Family Income (20,000 - 80,000)\r
    X = np.array([\r
        [2.5, 25000.0],\r
        [4.0, 42000.0],\r
        [6.5, 65000.0],\r
        [1.5, 22000.0],\r
        [8.0, 78000.0]\r
    ])\r
    print("Raw Unscaled Feature Matrix X:\\n", X)\r
\r
    # Calculate column-wise mean and standard deviation with keepdims=True\r
    mu = np.mean(X, axis=0, keepdims=True)\r
    sigma = np.std(X, axis=0, keepdims=True)\r
\r
    print("\\nFeature Means (mu)    :", mu)\r
    print("Feature Stds  (sigma) :", sigma)\r
\r
    # Vectorized Standardization: Z = (X - mu) / sigma\r
    X_scaled = (X - mu) / sigma\r
    print("\\nZ-Score Standardized Matrix X_scaled:\\n", np.round(X_scaled, 3))\r
    print("Verification - Scaled Means (should be ~0.0):", np.round(np.mean(X_scaled, axis=0), 4))\r
    print("Verification - Scaled Stds  (should be 1.0) :", np.round(np.std(X_scaled, axis=0), 4))\r
\r
    print("\\n" + "=" * 65)\r
    print("2. ROOT MEAN SQUARED ERROR (RMSE) METRIC")\r
    print("=" * 65)\r
    \r
    y_true = np.array([85.0, 92.0, 78.0, 90.0, 65.0])\r
    y_pred = np.array([82.0, 95.0, 74.0, 89.0, 70.0])\r
\r
    rmse = np.sqrt(np.mean((y_pred - y_true) ** 2))\r
    print(f"Ground Truth y : {y_true}")\r
    print(f"Predictions y' : {y_pred}")\r
    print(f"Calculated RMSE: {rmse:.3f} marks")\r
\r
if __name__ == "__main__":\r
    demonstrate_ml_statistics()\r
`,Ce=`================================================================================\r
NUMPY ESSENTIALS: STATISTICAL AGGREGATIONS & AXIS REDUCTIONS (TOPIC 13)\r
Instructor: Sukanta Hui | Coder & AccoTax, Barrackpore\r
================================================================================\r
\r
1. CORE AGGREGATION FUNCTIONS:\r
--------------------------------------------------------------------------------\r
- np.sum(a, axis=None, keepdims=False)  : Sum of array elements\r
- np.mean(a, axis=None, keepdims=False) : Arithmetic average\r
- np.std(a, axis=None, ddof=0)          : Standard deviation (ddof=0 pop, ddof=1 sample)\r
- np.var(a, axis=None, ddof=0)          : Variance (sigma^2)\r
- np.min(a, axis=None) / np.max(a)      : Minimum / Maximum values\r
- np.argmin(a, axis=None) / np.argmax(a): Indices of minimum / maximum values\r
- np.median(a, axis=None)               : 50th percentile robust median\r
\r
2. UNDERSTANDING AXIS DIRECTIONS IN 2D MATRICES:\r
--------------------------------------------------------------------------------\r
       Axis 1 (Columns: Across Features ➔)\r
           Col 0    Col 1    Col 2\r
Row 0   [ [ 85,      90,      88 ],   ➔ np.mean(axis=1) = Row / Sample Average\r
Row 1     [ 92,      95,      91 ],   ➔ (Collapses columns; keeps samples)\r
Row 2     [ 65,      70,      72 ],\r
Row 3     [ 88,      85,      94 ] ]\r
             ⬇        ⬇        ⬇\r
     np.mean(axis=0) = Column / Feature Average\r
     (Collapses rows; keeps features)\r
\r
3. THE POWER OF keepdims=True:\r
--------------------------------------------------------------------------------\r
- Default reduction on (4, 3) with axis=0 produces (3,).\r
- With keepdims=True, result has shape (1, 3).\r
- Default reduction on (4, 3) with axis=1 produces (4,).\r
- With keepdims=True, result has shape (4, 1).\r
- keepdims=True guarantees seamless 2D broadcasting without ValueError or shape mismatch bugs!\r
\r
4. MACHINE LEARNING APPLICATIONS:\r
--------------------------------------------------------------------------------\r
- Z-score Feature Normalization:\r
    mu = np.mean(X, axis=0, keepdims=True)\r
    sigma = np.std(X, axis=0, keepdims=True)\r
    X_standardized = (X - mu) / sigma\r
- Multi-Class Neural Network Classification:\r
    y_pred_classes = np.argmax(softmax_probs, axis=1)\r
- Root Mean Squared Error (RMSE) Evaluation:\r
    rmse = np.sqrt(np.mean((y_pred - y_true)**2))\r
- Handling Missing Values:\r
    np.nansum(), np.nanmean(), np.nanstd(), np.nanmin(), np.nanmax() ignore NaNs!\r
================================================================================\r
`,Me=[{id:1,question:"When applying `np.mean(X, axis=0)` on a feature matrix of shape (100, 5), what is the resulting shape?",options:["(100,)","(5,)","(1, 5)","(100, 5)"],correctAnswer:"(5,)",explanation:"axis=0 collapses the 100 rows, computing the mean across all samples for each of the 5 features, yielding a 1D vector of shape (5,)."},{id:2,question:"Why is `keepdims=True` crucial when computing row-wise sums on a 2D matrix before division?",options:["It makes the computation execute 10x faster on CUDA GPUs.","It preserves the 2D rank (e.g. shape (N, 1)), allowing automatic broadcasting across columns (N, p).","It converts integers to floating-point numbers automatically.","It replaces NaN values with 0."],correctAnswer:"It preserves the 2D rank (e.g. shape (N, 1)), allowing automatic broadcasting across columns (N, p).",explanation:"Without keepdims=True, row reduction drops the second dimension to shape (N,), which fails to broadcast across (N, p). keepdims=True retains shape (N, 1)."},{id:3,question:"How does `np.argmax(probs, axis=1)` function in multi-class neural network predictions?",options:["It calculates the global maximum probability across all images and classes.","For each sample row, it returns the index of the highest probability class.","It sorts the probability matrix in ascending order.","It normalizes the logits so they sum to 1.0."],correctAnswer:"For each sample row, it returns the index of the highest probability class.",explanation:"axis=1 operates across the class columns for each individual sample row, returning the discrete class label with highest confidence."},{id:4,question:"What is the default degree of freedom (`ddof`) setting in `np.std()` versus Pandas `df.std()`?",options:["NumPy uses ddof=1 (sample std) while Pandas uses ddof=0 (population std).","NumPy uses ddof=0 (population std, divides by N) while Pandas uses ddof=1 (sample std, divides by N-1).","Both default to ddof=0.","Both default to ddof=1."],correctAnswer:"NumPy uses ddof=0 (population std, divides by N) while Pandas uses ddof=1 (sample std, divides by N-1).",explanation:"By default, NumPy's np.std calculates population standard deviation (dividing by N with ddof=0). Pandas uses sample standard deviation (Bessel's correction, ddof=1)."},{id:5,question:"If an array contains `np.nan`, what does standard `np.mean(arr)` return?",options:["0.0","The average of all non-NaN numbers","nan","Throws a ValueError"],correctAnswer:"nan",explanation:"Standard arithmetic ufuncs and aggregations propagate NaN. To ignore NaNs and calculate the mean of valid entries, use `np.nanmean(arr)`."}],Z=[{id:"part1",fileName:"01_basic_aggregations_and_axis.py",title:"1. Basic Aggregations & Axis Mechanics",badge:"Axis Reductions",code:_e,summary:"Demonstrates global reductions vs axis=0 (per-feature column stats) vs axis=1 (per-student row stats) on exam marks."},{id:"part2",fileName:"02_keepdims_and_broadcasting_alignment.py",title:"2. keepdims=True & Broadcasting Alignment",badge:"keepdims & Shapes",code:Se,summary:"Explains why keepdims=True preserves singleton 2D dimensions ((1, p) and (N, 1)), preventing broadcasting shape mismatches."},{id:"part3",fileName:"03_argmin_argmax_index_discovery.py",title:"3. Extrema Discovery with argmin & argmax",badge:"argmax & Softmax",code:Ae,summary:"Locates indices of maximum values for multi-class classification and extracts winning class labels from Softmax outputs."},{id:"part4",fileName:"04_ml_zscore_standardization_and_rmse.py",title:"4. Z-Score Standardization & RMSE Metric",badge:"ML Z-Score & RMSE",code:Te,summary:"Manually implements StandardScaler (Z = (X - mu) / sigma) and calculates Root Mean Squared Error regression metric."}],Be=[{name:"Debangshu",math:85,science:90,english:88},{name:"Susmita",math:92,science:95,english:91},{name:"Swadeep",math:65,science:70,english:72},{name:"Tuhina",math:88,science:85,english:94}],ae=[{id:"sum",name:"np.sum",label:"Sum",desc:"Total sum of elements",formula:"∑ x_i"},{id:"mean",name:"np.mean",label:"Mean",desc:"Arithmetic average",formula:"(1/N) ∑ x_i"},{id:"std",name:"np.std",label:"Std",desc:"Standard deviation",formula:"√((1/N) ∑(x_i - μ)²)"},{id:"min",name:"np.min",label:"Min",desc:"Minimum value",formula:"min(x_1, ..., x_N)"},{id:"max",name:"np.max",label:"Max",desc:"Maximum value",formula:"max(x_1, ..., x_N)"}],Ee=()=>{const[n,v]=c.useState("interactive_reducer"),[_,E]=c.useState("part1"),[p,M]=c.useState("none"),[j,B]=c.useState(!1),[m,C]=c.useState("mean"),[b,d]=c.useState(null),N=Z.find(a=>a.id===_)||Z[0],f=[[85,90,88],[92,95,91],[65,70,72],[88,85,94]],l=(()=>{const a=f.flat(),g=x=>{switch(m){case"sum":return x.reduce((w,r)=>w+r,0);case"mean":return parseFloat((x.reduce((w,r)=>w+r,0)/x.length).toFixed(2));case"std":{const w=x.reduce((o,u)=>o+u,0)/x.length,r=x.reduce((o,u)=>o+Math.pow(u-w,2),0)/x.length;return parseFloat(Math.sqrt(r).toFixed(2))}case"min":return Math.min(...x);case"max":return Math.max(...x);default:return 0}};if(p==="none"){const x=g(a);return{shape:j?"(1, 1)":"() [Scalar]",result:j?[[x]]:x,desc:"Global reduction over all 12 elements"}}else if(p==="0"){const x=[0,1,2].map(w=>g(f.map(r=>r[w])));return{shape:j?"(1, 3)":"(3,)",result:j?[x]:x,desc:"Collapsed rows (axis=0) -> 1 metric per subject (Math, Science, English)"}}else{const x=f.map(w=>g(w));return{shape:j?"(4, 1)":"(4,)",result:j?x.map(w=>[w]):x,desc:"Collapsed columns (axis=1) -> 1 metric per student"}}})();return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 13"}),e.jsx("span",{className:"px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full",children:"Aggregation & Reductions"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Statistical Aggregations & Axis Reductions"}),e.jsxs("p",{className:"text-slate-300 text-sm sm:text-base max-w-3xl",children:["Mastering ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.sum()"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.mean()"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.std()"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.min()"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.max()"}),", and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.argmax()"})," across dimensions. Learn the vital role of ",e.jsx("code",{className:"text-amber-300 font-mono",children:"keepdims=True"})," in Machine Learning preprocessing pipelines."]})]})]}),e.jsx("div",{className:"flex border-b border-slate-800 gap-2 overflow-x-auto pb-2",children:[{id:"interactive_reducer",label:"📊 Interactive Axis Reducer"},{id:"keepdims_deepdive",label:"📐 The keepdims=True Trap"},{id:"argmax_discovery",label:"🎯 argmax & Softmax Labels"}].map(a=>e.jsx("button",{onClick:()=>v(a.id),className:`px-4 py-2.5 rounded-t-xl text-sm font-semibold transition-all shrink-0 ${n===a.id?"bg-slate-900 text-cyan-400 border-t-2 border-x border-slate-800 border-t-cyan-500 shadow-lg":"text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"}`,children:a.label},a.id))}),n==="interactive_reducer"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📊 Interactive Visual Aggregation Sandbox"})}),e.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Experiment with Global reductions, axis=0 (features), and axis=1 (samples)"})]}),e.jsxs("div",{className:"flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs text-slate-400 px-2 font-medium",children:"keepdims:"}),e.jsx("button",{onClick:()=>B(!j),className:`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${j?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800 text-slate-400"}`,children:j?"keepdims=True":"keepdims=False (Default)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider",children:"Select Aggregation Function:"}),e.jsx("div",{className:"grid grid-cols-5 gap-2",children:ae.map(a=>e.jsxs("button",{onClick:()=>C(a.id),className:`py-2 px-1 text-center rounded-xl border transition-all ${m===a.id?"bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-bold",children:a.label}),e.jsx("div",{className:"text-[10px] text-slate-500 font-mono mt-0.5",children:a.name})]},a.id))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider",children:"Select Reduction Axis:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"none",label:"Global (axis=None)",desc:"Reduces all elements"},{id:"0",label:"axis=0 (Columns)",desc:"Per-subject feature stats"},{id:"1",label:"axis=1 (Rows)",desc:"Per-student sample stats"}].map(a=>e.jsxs("button",{onClick:()=>M(a.id),className:`py-2 px-2 text-left rounded-xl border transition-all ${p===a.id?"bg-indigo-950/40 border-indigo-500 text-indigo-300 shadow":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"text-xs font-bold",children:a.label}),e.jsx("div",{className:"text-[10px] text-slate-500 mt-0.5 truncate",children:a.desc})]},a.id))})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 pt-2",children:[e.jsxs("div",{className:"md:col-span-2 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-slate-300",children:["Input Student Matrix ",e.jsx("span",{className:"text-slate-500",children:"shape (4, 3)"})]}),e.jsx("span",{className:"text-xs text-slate-400",children:"4 Students × 3 Subjects"})]}),e.jsx("div",{className:"overflow-x-auto bg-slate-950 p-4 rounded-xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-slate-400 border-b border-slate-800",children:[e.jsx("th",{className:"py-2 text-left",children:"Student"}),e.jsx("th",{className:`py-2 text-center ${p==="0"?"text-cyan-400 bg-cyan-950/30 rounded-t":""}`,children:"Math"}),e.jsx("th",{className:`py-2 text-center ${p==="0"?"text-cyan-400 bg-cyan-950/30 rounded-t":""}`,children:"Science"}),e.jsx("th",{className:`py-2 text-center ${p==="0"?"text-cyan-400 bg-cyan-950/30 rounded-t":""}`,children:"English"}),p==="1"&&e.jsx("th",{className:"py-2 text-center text-indigo-400 bg-indigo-950/30",children:"Result"})]})}),e.jsxs("tbody",{children:[Be.map((a,g)=>e.jsxs("tr",{className:`border-b border-slate-900/50 ${p==="1"?"bg-indigo-950/10":""}`,children:[e.jsx("td",{className:"py-2.5 text-slate-300 font-bold",children:a.name}),e.jsx("td",{className:`py-2.5 text-center ${p==="0"?"bg-cyan-950/20":""}`,children:a.math}),e.jsx("td",{className:`py-2.5 text-center ${p==="0"?"bg-cyan-950/20":""}`,children:a.science}),e.jsx("td",{className:`py-2.5 text-center ${p==="0"?"bg-cyan-950/20":""}`,children:a.english}),p==="1"&&e.jsx("td",{className:"py-2.5 text-center font-bold text-indigo-300 bg-indigo-950/40",children:Array.isArray(l.result)?j?l.result[g][0]:l.result[g]:""})]},a.name)),p==="0"&&e.jsxs("tr",{className:"bg-cyan-950/40 font-bold text-cyan-300 border-t-2 border-cyan-500/50",children:[e.jsx("td",{className:"py-2.5",children:"Result (axis=0):"}),Array.isArray(l.result)&&(j?l.result[0]:l.result).map((a,g)=>e.jsx("td",{className:"py-2.5 text-center",children:a},g))]})]})]})})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block",children:"NumPy Evaluation Result"}),e.jsxs("div",{className:"font-mono text-xs text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"text-slate-500",children:"# Function Call:"}),e.jsxs("p",{className:"text-cyan-300 font-bold mt-1",children:["np.",m,"(marks",p!=="none"?`, axis=${p}`:"",j?", keepdims=True":"",")"]})]}),e.jsxs("div",{className:"space-y-1 text-xs",children:[e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsx("span",{children:"Result Shape:"}),e.jsx("span",{className:"font-mono font-bold text-amber-300",children:l.shape})]}),e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsx("span",{children:"Output Values:"}),e.jsx("span",{className:"font-mono font-bold text-emerald-300",children:JSON.stringify(l.result)})]})]}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-3",children:l.desc})]}),e.jsxs("div",{className:"text-[11px] text-slate-500 font-mono bg-slate-900/60 p-2.5 rounded border border-slate-800/80",children:["Formula: ",ae.find(a=>a.id===m)?.formula]})]})]})]}),n==="keepdims_deepdive"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📐 Why keepdims=True is Essential in Machine Learning Preprocessing"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-3",children:[e.jsx("span",{className:"font-mono font-bold text-rose-400 uppercase text-xs",children:"❌ The Bug without keepdims (axis=1)"}),e.jsxs("p",{children:["When normalizing student marks per row, ",e.jsx("code",{className:"text-rose-300",children:"row_sum = X.sum(axis=1)"})," collapses from shape ",e.jsx("code",{className:"text-white",children:"(N, p)"})," to 1D shape ",e.jsx("code",{className:"text-rose-300",children:"(N,)"}),"."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-[11px] text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"# Shape (4, 3) / Shape (4,)"}),e.jsx("p",{className:"text-rose-400",children:"X_norm = X / X.sum(axis=1)"}),e.jsx("p",{className:"text-rose-300",children:"# 💥 ValueError: operands could not be broadcast together with shapes (4,3) (4,)"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsx("span",{className:"font-mono font-bold text-emerald-400 uppercase text-xs",children:"✔ The Fix with keepdims=True"}),e.jsxs("p",{children:["Setting ",e.jsx("code",{className:"text-emerald-300",children:"keepdims=True"})," preserves the reduced axis as a singleton dimension of length 1, creating shape ",e.jsx("code",{className:"text-emerald-300",children:"(N, 1)"}),"."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-[11px] text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500",children:"# Shape (4, 3) / Shape (4, 1)"}),e.jsx("p",{className:"text-emerald-400",children:"X_norm = X / X.sum(axis=1, keepdims=True)"}),e.jsx("p",{className:"text-emerald-300",children:"# ✅ Clean 2D column-wise broadcasting across all 3 features!"})]})]})]})]}),n==="argmax_discovery"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🎯 Multi-Class Classifier Prediction with np.argmax()"})}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Neural networks output Softmax probability distributions over classes. ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"np.argmax(probs, axis=1)"})," selects the index of the highest-confidence class for every input sample."]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-xs space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# Softmax output: 3 samples x 3 classes (Cat, Dog, Bird)"}),e.jsx("p",{className:"text-slate-300",children:"probs = np.array(["}),e.jsx("p",{className:"text-slate-300",children:"  [0.10, 0.85, 0.05], # Sample 0 ➔ Class 1 (Dog)"}),e.jsx("p",{className:"text-slate-300",children:"  [0.92, 0.04, 0.04], # Sample 1 ➔ Class 0 (Cat)"}),e.jsx("p",{className:"text-slate-300",children:"  [0.08, 0.12, 0.80]  # Sample 2 ➔ Class 2 (Bird)"}),e.jsx("p",{className:"text-slate-300",children:"])"}),e.jsx("p",{className:"text-cyan-400 font-bold pt-2",children:"preds = np.argmax(probs, axis=1) # ➔ array([1, 0, 2])"})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect axis reductions, keepdims alignment, argmax classification, or Z-score normalization"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:Z.map(a=>e.jsxs("button",{onClick:()=>E(a.id),className:`p-3 rounded-xl border text-left transition-all ${_===a.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${_===a.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:a.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:a.title})]},a.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:N.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:N.summary})]})}),e.jsx(L,{fileModule:N.code,title:N.fileName})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-5",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:"⚠️ Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-rose-400",children:"❌ Common Reductions Mistakes"}),e.jsxs("ul",{className:"space-y-1.5 text-xs text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Confusing ",e.jsx("code",{className:"text-rose-300",children:"axis=0"})," (column-wise feature reduction) with ",e.jsx("code",{className:"text-rose-300",children:"axis=1"})," (row-wise sample reduction)."]}),e.jsxs("li",{children:["Forgetting that ",e.jsx("code",{className:"text-rose-300",children:"np.std()"})," defaults to ",e.jsx("code",{className:"text-white",children:"ddof=0"})," (population standard deviation) while Pandas uses ",e.jsx("code",{className:"text-white",children:"ddof=1"}),"."]}),e.jsxs("li",{children:["Calling ",e.jsx("code",{className:"text-rose-300",children:"np.mean()"})," on arrays containing ",e.jsx("code",{className:"text-white",children:"np.nan"})," — produces ",e.jsx("code",{className:"text-rose-300",children:"nan"}),". Use ",e.jsx("code",{className:"text-emerald-300",children:"np.nanmean()"})," instead!"]}),e.jsxs("li",{children:["Omitting ",e.jsx("code",{className:"text-rose-300",children:"keepdims=True"})," during sample-wise normalization."]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-2",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400",children:"✔ Best Practices"}),e.jsxs("ul",{className:"space-y-1.5 text-xs text-slate-300 list-disc list-inside",children:[e.jsxs("li",{children:["Always specify ",e.jsx("code",{className:"text-emerald-300",children:"keepdims=True"})," when calculating statistics destined for feature centering or scaling."]}),e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-cyan-300",children:"np.argmax(probs, axis=1)"})," to extract discrete class label predictions from Neural Network softmax outputs."]}),e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-cyan-300",children:"np.median()"})," instead of mean when datasets have extreme outliers or skewed distributions."]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-lg",children:"💡"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Think About This... (Interactive Concept Checks)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Test your mental model of axis reductions and statistical moments"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{id:1,q:"If an array has shape (100, 20, 5), what is the shape of np.sum(arr, axis=(0, 2))?",a:"Shape (20,). Axes 0 (100) and 2 (5) are collapsed, leaving only axis 1 with 20 elements."},{id:2,q:"Why does np.nanmean([10, 20, np.nan]) return 15.0 while np.mean() returns nan?",a:"nanmean masks out IEEE 754 NaN values before computing the sum and dividing by the count of valid items (2)."},{id:3,q:"What does np.argmin(loss_history) tell a machine learning engineer?",a:"The epoch index at which the model achieved its lowest validation loss (optimal model checkpoint)."}].map(a=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsx("p",{className:"text-xs font-semibold text-slate-200",children:a.q}),e.jsx("div",{children:b===a.id?e.jsx("div",{className:"p-2.5 rounded bg-indigo-950/40 border border-indigo-700/50 text-xs text-indigo-200 mt-2",children:a.a}):e.jsx("button",{onClick:()=>d(a.id),className:"w-full py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded transition-all cursor-pointer border border-slate-700",children:"Reveal Answer"})})]},a.id))})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(X,{title:"Statistical Reductions & Aggregations — Frequently Asked Questions",questions:Me})}),e.jsx("section",{className:"space-y-4",children:e.jsx(q,{content:Ce,title:"NumPy Aggregations & Axis Reductions — Study & Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 13 Study Note",downloadFileName:"numpy_aggregations_note.txt"})}),e.jsx(O,{note:"In our Barrackpore data science sessions, Susmita and Swadeep often get confused about axis=0 vs axis=1. Here is my simple trick: axis=0 collapses the rows vertically downwards to give you 1 number per feature column. axis=1 collapses horizontally across the columns to give you 1 number per student sample. And always use keepdims=True when standardizing features! — Sukanta Hui"})]})},He=Object.freeze(Object.defineProperty({__proto__:null,default:Ee},Symbol.toStringTag,{value:"Module"})),ke=`"""\r
01_dot_product_vectors_and_geometry.py\r
======================================\r
Topic: 1D Vector Dot Product, Geometric Interpretation & Cosine Similarity\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("1D VECTOR DOT PRODUCT & GEOMETRIC PROJECTION")\r
    print("=" * 70)\r
\r
    # 1. Defining two vectors representing feature embeddings\r
    # e.g., Debangshu and Susmita's preference scores for [Action, Romance, Sci-Fi]\r
    u = np.array([4.0, 1.0, 5.0])\r
    v = np.array([3.0, 2.0, 4.0])\r
\r
    print(f"Vector u (Debangshu): {u}, Shape: {u.shape}")\r
    print(f"Vector v (Susmita)  : {v}, Shape: {v.shape}")\r
\r
    # 2. Algebraic Dot Product: sum(u_i * v_i)\r
    # 4*3 + 1*2 + 5*4 = 12 + 2 + 20 = 34\r
    dot_manual = np.sum(u * v)\r
    dot_np = np.dot(u, v)\r
    dot_matmul = u @ v  # Python 3.5+ infix matrix multiplication operator\r
\r
    print(f"\\nAlgebraic Calculation:")\r
    print(f"  Element-wise product (u * v)  : {u * v}")\r
    print(f"  np.sum(u * v)                 : {dot_manual}")\r
    print(f"  np.dot(u, v)                  : {dot_np}")\r
    print(f"  u @ v                         : {dot_matmul}")\r
    assert dot_manual == dot_np == dot_matmul == 34.0\r
\r
    # 3. Geometric Interpretation: u . v = ||u|| * ||v|| * cos(theta)\r
    # Vector Norms (Euclidean lengths)\r
    norm_u = np.linalg.norm(u)  # sqrt(4^2 + 1^2 + 5^2) = sqrt(42) ≈ 6.4807\r
    norm_v = np.linalg.norm(v)  # sqrt(3^2 + 2^2 + 4^2) = sqrt(29) ≈ 5.3851\r
\r
    # Cosine Similarity = (u . v) / (||u|| * ||v||)\r
    cos_theta = np.dot(u, v) / (norm_u * norm_v)\r
    theta_rad = np.arccos(np.clip(cos_theta, -1.0, 1.0))\r
    theta_deg = np.degrees(theta_rad)\r
\r
    print(f"\\nGeometric Analysis:")\r
    print(f"  Norm ||u||                    : {norm_u:.4f}")\r
    print(f"  Norm ||v||                    : {norm_v:.4f}")\r
    print(f"  Cosine Similarity (cos θ)     : {cos_theta:.4f}")\r
    print(f"  Angle between vectors θ       : {theta_deg:.2f}°")\r
\r
    # 4. Orthogonal Vectors (Dot product = 0)\r
    ortho_1 = np.array([2.0, 0.0, -1.0])\r
    ortho_2 = np.array([1.0, 5.0, 2.0])\r
    # 2*1 + 0*5 + (-1)*2 = 2 + 0 - 2 = 0\r
    dot_ortho = np.dot(ortho_1, ortho_2)\r
    print(f"\\nOrthogonal Test:")\r
    print(f"  ortho_1 . ortho_2             : {dot_ortho} (Vectors are perpendicular)")\r
\r
if __name__ == "__main__":\r
    main()\r
`,Ie=`"""\r
02_matrix_multiplication_2d_dot_vs_matmul.py\r
============================================\r
Topic: 2D Matrix Multiplication, (M, K) @ (K, N) Rules, and Dot vs Matmul\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("2D MATRIX MULTIPLICATION & OPERATOR DIFFERENCES")\r
    print("=" * 70)\r
\r
    # Matrix A: (3 x 2) -> 3 students, 2 exam components (Theory, Practical)\r
    A = np.array([\r
        [80, 20],  # Debangshu\r
        [90, 25],  # Susmita\r
        [70, 15]   # Swadeep\r
    ])\r
\r
    # Matrix B: (2 x 4) -> 2 components mapped to 4 weight criteria\r
    # [Term1, Term2, Final, Grace]\r
    B = np.array([\r
        [0.3, 0.3, 0.4, 0.05],\r
        [0.2, 0.2, 0.6, 0.10]\r
    ])\r
\r
    print(f"Matrix A shape (M, K): {A.shape}")\r
    print(f"Matrix B shape (K, N): {B.shape}")\r
    print("\\nMatrix A (Students x Components):\\n", A)\r
    print("\\nMatrix B (Components x Criteria Weights):\\n", B)\r
\r
    # 1. Inner Dimension Rule Check:\r
    # A has shape (3, 2), B has shape (2, 4)\r
    # Inner dimensions match: 2 == 2. Output shape = (3, 4)\r
    assert A.shape[1] == B.shape[0], "Inner dimensions must match!"\r
\r
    # 2. Multiplication via np.dot, np.matmul, and @ operator\r
    C_dot = np.dot(A, B)\r
    C_matmul = np.matmul(A, B)\r
    C_operator = A @ B\r
\r
    print(f"\\nResulting Matrix C Shape: {C_dot.shape} (M, N = 3, 4)")\r
    print("\\nResult C = A @ B:\\n", np.round(C_operator, 2))\r
    assert np.allclose(C_dot, C_matmul) and np.allclose(C_dot, C_operator)\r
\r
    # 3. Element-wise Multiplication (*) vs Matrix Multiplication (@)\r
    print("\\nCRITICAL DIFFERENCE: (*) vs (@):")\r
    Square1 = np.array([[1, 2], [3, 4]])\r
    Square2 = np.array([[5, 6], [7, 8]])\r
\r
    elem_prod = Square1 * Square2  # [[1*5, 2*6], [3*7, 4*8]] = [[5, 12], [21, 32]]\r
    mat_prod = Square1 @ Square2   # [[1*5+2*7, 1*6+2*8], [3*5+4*7, 3*6+4*8]] = [[19, 22], [43, 50]]\r
\r
    print("  Square1 * Square2 (Hadamard / Element-wise):\\n", elem_prod)\r
    print("  Square1 @ Square2 (Matrix product / Row-dot-Column):\\n", mat_prod)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Pe=`"""\r
03_inner_dimension_mismatch_and_transpose.py\r
============================================\r
Topic: Debugging Dimension Mismatches & Utilizing Transposition (.T)\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("INNER DIMENSION MISMATCH & TRANSPOSITION (.T)")\r
    print("=" * 70)\r
\r
    # Consider two feature matrices from Barrackpore test center\r
    # X1: 4 students, 3 features (Batch A) -> (4, 3)\r
    # X2: 5 students, 3 features (Batch B) -> (5, 3)\r
    X1 = np.array([\r
        [85, 90, 88],\r
        [92, 95, 91],\r
        [65, 70, 72],\r
        [88, 85, 94]\r
    ])\r
    X2 = np.array([\r
        [80, 82, 85],\r
        [75, 78, 80],\r
        [90, 92, 95],\r
        [60, 65, 70],\r
        [88, 90, 92]\r
    ])\r
\r
    print(f"X1 shape: {X1.shape} (N=4, D=3)")\r
    print(f"X2 shape: {X2.shape} (M=5, D=3)")\r
\r
    # 1. Attempting direct matrix multiplication: X1 @ X2\r
    print("\\nAttempting X1 @ X2:")\r
    try:\r
        result = X1 @ X2\r
    except ValueError as e:\r
        print(f"  [ERROR CAUGHT]: {e}")\r
        print("  Reason: Inner dimensions (3) and (5) do NOT match!")\r
\r
    # 2. Fixing via Transpose: X1 @ X2.T -> (4, 3) @ (3, 5) => (4, 5)\r
    # This computes sample-to-sample similarity (Gram matrix) between Batch A and Batch B\r
    print("\\nCorrect Alignment using Transpose: X1 @ X2.T")\r
    X2_T = X2.T\r
    print(f"  X2.T shape: {X2_T.shape}")\r
    similarity_matrix = X1 @ X2_T\r
    print(f"  Resulting Gram Matrix shape: {similarity_matrix.shape} (4 students vs 5 students)")\r
    print("  Similarity Matrix:\\n", similarity_matrix)\r
\r
    # 3. Covariance Feature Cross-Product: X1.T @ X1 -> (3, 4) @ (4, 3) => (3, 3)\r
    # This computes feature-to-feature unnormalized covariance matrix\r
    print("\\nFeature Interaction Matrix (X1.T @ X1):")\r
    feat_cov = X1.T @ X1\r
    print(f"  Shape: {feat_cov.shape} (D=3, D=3 features)")\r
    print("  Matrix:\\n", feat_cov)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Re=`"""\r
04_ml_forward_pass_linear_layer.py\r
==================================\r
Topic: ML Neural Network Dense Layer Forward Pass (Z = X @ W + b) & OLS Normal Equation\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Target: Machine Learning & Python Foundations\r
"""\r
\r
import numpy as np\r
\r
def main():\r
    print("=" * 70)\r
    print("MACHINE LEARNING FORWARD PASS & NORMAL EQUATION")\r
    print("=" * 70)\r
\r
    # 1. Neural Network Linear / Dense Layer Forward Pass\r
    # Batch size N = 4 samples, Input features D_in = 3\r
    # Output neurons D_out = 2 (e.g. Pass probability, Merit probability)\r
    np.random.seed(42)\r
\r
    X = np.array([\r
        [85, 90, 88],  # Debangshu\r
        [92, 95, 91],  # Susmita\r
        [65, 70, 72],  # Swadeep\r
        [88, 85, 94]   # Tuhina\r
    ], dtype=np.float64)\r
\r
    # Weights matrix: shape (D_in, D_out) = (3, 2)\r
    W = np.random.randn(3, 2) * 0.01\r
    # Bias vector: shape (D_out,) = (2,)\r
    b = np.array([0.5, -0.2])\r
\r
    print(f"Input batch X shape     : {X.shape} (N=4, D_in=3)")\r
    print(f"Weights W shape         : {W.shape} (D_in=3, D_out=2)")\r
    print(f"Bias b shape            : {b.shape} (D_out=2)")\r
\r
    # Linear transformation: Z = X @ W + b\r
    # (4, 3) @ (3, 2) -> (4, 2) + (2,) via broadcasting -> (4, 2)\r
    Z = (X @ W) + b\r
    print(f"\\nForward Pass Output Logits Z shape: {Z.shape}")\r
    print("Z (Logits):\\n", np.round(Z, 4))\r
\r
    # 2. Ordinary Least Squares (OLS) Normal Equation: theta = (X^T @ X)^(-1) @ X^T @ y\r
    print("\\n" + "=" * 50)\r
    print("ORDINARY LEAST SQUARES (NORMAL EQUATION) DEMO")\r
    print("=" * 50)\r
\r
    # Synthetic 1D regression with bias term prepended\r
    # X_reg: [1.0, Study_Hours]\r
    X_reg = np.array([\r
        [1.0, 2.0],  # 2 hrs study -> marks: 50\r
        [1.0, 4.0],  # 4 hrs study -> marks: 70\r
        [1.0, 6.0],  # 6 hrs study -> marks: 85\r
        [1.0, 8.0]   # 8 hrs study -> marks: 95\r
    ])\r
    y = np.array([50.0, 70.0, 85.0, 95.0])\r
\r
    # Compute theta = inv(X^T @ X) @ X^T @ y\r
    XtX = X_reg.T @ X_reg\r
    XtX_inv = np.linalg.inv(XtX)\r
    Xty = X_reg.T @ y\r
    theta = XtX_inv @ Xty\r
\r
    print(f"Learned Parameters [Intercept, Slope]: {np.round(theta, 4)}")\r
    print(f"Regression Line: y_pred = {theta[0]:.2f} + {theta[1]:.2f} * Hours")\r
\r
    # Predict marks for 5 hours of study\r
    pred_5_hrs = np.array([1.0, 5.0]) @ theta\r
    print(f"Prediction for 5 hours of study: {pred_5_hrs:.2f} marks")\r
\r
if __name__ == "__main__":\r
    main()\r
`,De=`========================================================================\r
TOPIC 14 NOTE: MATRIX MULTIPLICATION & DOT PRODUCT (np.dot, @, np.matmul)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
========================================================================\r
\r
1. KEY CONCEPTS & DEFINITIONS\r
------------------------------\r
- Vector Dot Product (1D):\r
  u . v = sum(u_i * v_i) for i in [0..N-1]\r
  Geometrically: u . v = ||u|| * ||v|| * cos(theta).\r
  Used for calculating vector similarity, cosine distances, and projection.\r
\r
- 2D Matrix Multiplication (Row-by-Column):\r
  Given Matrix A of shape (M, K) and Matrix B of shape (K, N), the product\r
  C = A @ B has shape (M, N).\r
  Each element C[i, j] = sum_k (A[i, k] * B[k, j]).\r
  Inner dimensions MUST MATCH: A.shape[1] == B.shape[0] == K.\r
\r
- Operator Comparison in NumPy:\r
  * A * B        : Element-wise (Hadamard) product. Requires identical shapes or broadcasting.\r
  * np.dot(A, B) : Matrix product for 2D. (For N-D arrays, performs sum reduction over last axis of A and second-to-last of B).\r
  * np.matmul(A,B) or A @ B : Standard matrix multiplication operator (PEP 465). Supports batch matrix multiplication on higher dimensions.\r
\r
2. MACHINE LEARNING APPLICATIONS\r
---------------------------------\r
- Fully Connected / Dense Layer Forward Pass:\r
  Z = X @ W + b\r
  where X is (N_samples, D_in), W is (D_in, D_out), b is (D_out,), producing logits Z of shape (N_samples, D_out).\r
\r
- Linear Regression Normal Equation (Closed-form OLS):\r
  theta = (X^T @ X)^(-1) @ X^T @ y\r
\r
- Covariance and Gram Matrices:\r
  * Sample Similarity (Gram Matrix) : S = X @ X.T (N x N)\r
  * Feature Covariance Structure   : C = (X.T @ X) / N (D x D)\r
\r
3. COMMON PITFALLS & BARRACKPORE LAB RULES\r
------------------------------------------\r
- Pitfall 1: Confusing A * B with A @ B.\r
  If A and B are (3, 3), A * B multiplies element-by-element, while A @ B calculates dot products across rows and columns.\r
- Pitfall 2: Inner dimension mismatch: Trying to multiply (4, 3) @ (5, 3).\r
  Solution: Transpose the second matrix with .T -> (4, 3) @ (3, 5) => (4, 5).\r
- Pitfall 3: 1D vector orientation. In NumPy, a 1D array has shape (N,), which automatically adapts to (1, N) as a row vector on the left or (N, 1) as a column vector on the right when multiplied by a 2D matrix.\r
`,Le=[{id:1,question:"What is the key difference between A * B and A @ B for two 2D NumPy arrays of shape (3, 3)?",options:["A * B computes element-wise multiplication, whereas A @ B performs true matrix multiplication (row-dot-column).","A * B performs matrix multiplication, whereas A @ B performs scalar addition.","Both operators perform identical operations in modern NumPy.","A @ B is only valid for 1D arrays, while A * B is for 2D arrays."],correctAnswer:0,explanation:"In NumPy, the asterisk (*) operator represents the Hadamard (element-wise) product where C[i, j] = A[i, j] * B[i, j]. The @ operator (or np.matmul / np.dot for 2D) represents matrix multiplication where C[i, j] is the dot product of row i of A with column j of B."},{id:2,question:"Given matrix A of shape (100, 10) and matrix B of shape (20, 10), why does `A @ B` raise a ValueError, and how should it be fixed to calculate sample similarities?",options:["Because arrays must be 1D; use A.flatten() @ B.flatten().","Because the inner dimensions (10 and 20) do not match; fix it by transposing B as `A @ B.T`, resulting in shape (100, 20).","Because 100 is greater than 20; swap the matrices to `B @ A`.","Because NumPy requires np.multiply for matrices of different row counts."],correctAnswer:1,explanation:"For matrix multiplication (M, K) @ (P, N), the inner dimensions K and P must match. Here K=10 and P=20. Transposing B yields shape (10, 20), making `A @ B.T` valid with shape (100, 20)."},{id:3,question:"In a Neural Network dense layer forward pass with input X (batch size N=32, features D=128) and weights W (D=128, units M=64) plus bias b (shape (64,)), what is the shape of Z = X @ W + b?",options:["(128, 64)","(32, 128)","(32, 64)","(64, 32)"],correctAnswer:2,explanation:"X @ W has shape (32, 128) @ (128, 64) = (32, 64). Adding bias b of shape (64,) broadcasts across the batch dimension, yielding final output logits of shape (32, 64)."},{id:4,question:"What does the dot product of two normalized unit vectors (||u|| = 1, ||v|| = 1) evaluate to geometrically?",options:["The Euclidean distance between the two points.","The Cosine Similarity (cos θ) between the two vectors.","The determinant of the 2x2 matrix formed by u and v.","The projection length divided by pi."],correctAnswer:1,explanation:"Since u · v = ||u|| * ||v|| * cos(θ), when ||u|| = 1 and ||v|| = 1, the dot product u · v simplifies directly to cos(θ), which is the Cosine Similarity metric."},{id:5,question:"In Ordinary Least Squares (OLS) regression, what is the closed-form Normal Equation to compute optimal weights θ?",options:["θ = (X @ X.T)^(-1) @ X @ y","θ = (X.T @ X)^(-1) @ X.T @ y","θ = X.T @ (X @ y)^(-1)","θ = (X.T @ y) / (X.T @ X)"],correctAnswer:1,explanation:"The normal equation for Linear Regression is θ = (X.T @ X)^(-1) @ X.T @ y, derived by setting the gradient of the sum of squared residuals with respect to θ equal to zero."}],Y=[{id:"part1",fileName:"01_dot_product_vectors_and_geometry.py",title:"1. 1D Dot Product & Cosine Similarity",badge:"Vector Dot",code:ke,summary:"Calculates algebraic dot product sum(u_i * v_i), Euclidean vector norms, and cosine similarity angle between embeddings."},{id:"part2",fileName:"02_matrix_multiplication_2d_dot_vs_matmul.py",title:"2. 2D Matrix Multiplication & @ vs *",badge:"2D (M, K) @ (K, N)",code:Ie,summary:"Demonstrates row-by-column matrix multiplication, checks inner dimension alignment, and contrasts (*) element-wise vs (@) matrix dot product."},{id:"part3",fileName:"03_inner_dimension_mismatch_and_transpose.py",title:"3. Dimension Mismatches & Transposition (.T)",badge:"Shapes & Transpose",code:Pe,summary:"Fixes shape mismatch ValueError via transposing matrices (.T) to compute Gram sample similarities and feature covariance matrices."},{id:"part4",fileName:"04_ml_forward_pass_linear_layer.py",title:"4. ML Forward Pass & Normal Equation",badge:"ML Dense Layer",code:Re,summary:"Implements dense layer forward pass Z = X @ W + b and solves Ordinary Least Squares (OLS) closed-form normal equation theta = (X^T X)^-1 X^T y."}],te=[{name:"Students x Scores (3x2)",rows:3,cols:2,rowLabels:["Debangshu","Susmita","Swadeep"],colLabels:["Theory","Lab"],data:[[80,20],[90,25],[70,15]]},{name:"Linear Layer Batch (2x3)",rows:2,cols:3,rowLabels:["Sample 1","Sample 2"],colLabels:["F1","F2","F3"],data:[[2,4,1],[5,1,3]]}],re=[{name:"Weights x Criteria (2x3)",rows:2,cols:3,rowLabels:["Theory","Lab"],colLabels:["Term 1","Term 2","Final"],data:[[.3,.3,.4],[.2,.2,.6]]},{name:"Dense Weights (3x2)",rows:3,cols:2,rowLabels:["F1","F2","F3"],colLabels:["Neuron 1","Neuron 2"],data:[[.5,-.2],[.1,.8],[-.4,.6]]}],Xe=()=>{const[n,v]=c.useState("interactive_matmul"),[_,E]=c.useState("part1"),[p,M]=c.useState(0),[j,B]=c.useState(0),[m,C]=c.useState({r:0,c:0}),b=Y.find(r=>r.id===_)||Y[0],d=te[p],N=re[j],f=d.cols===N.rows,i=d.rows,l=N.cols,g=(()=>{if(!f)return null;const r=[];for(let o=0;o<i;o++){const u=[];for(let h=0;h<l;h++){let A=0;for(let k=0;k<d.cols;k++)A+=d.data[o][k]*N.data[k][h];u.push(parseFloat(A.toFixed(2)))}r.push(u)}return r})(),x=f&&m?d.data[m.r]:[],w=f&&m?N.data.map(r=>r[m.c]):[];return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans",children:[e.jsxs("div",{className:"max-w-6xl mx-auto mb-8 bg-gradient-to-r from-teal-900/60 via-slate-900 to-indigo-900/60 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-4",children:e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/40",children:"Topic 14 • Linear Algebra in ML"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/40",children:"np.dot() & @ Operator"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-200 via-cyan-100 to-indigo-300 bg-clip-text text-transparent",children:"Matrix Multiplication with np.dot() & @"}),e.jsxs("p",{className:"text-slate-300 text-sm md:text-base mt-1 max-w-3xl",children:["Master row-by-column matrix dot products, dimensional alignment rules ",e.jsx("code",{className:"text-teal-300 font-mono",children:"(M, K) @ (K, N) → (M, N)"}),", the critical distinction between element-wise ",e.jsx("code",{className:"text-amber-300",children:"*"})," and matrix dot ",e.jsx("code",{className:"text-teal-300",children:"@"}),", and neural network forward pass mechanics."]})]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-slate-800 pt-4",children:[{id:"interactive_matmul",label:"Interactive MatMul Visualizer",icon:"🔢"},{id:"operator_comparison",label:"@ vs * Comparison",icon:"⚡"},{id:"python_suite",label:"Python Multi-Script Suite",icon:"🐍"},{id:"teacher_notes",label:"Teacher's Classroom Notes",icon:"📝"},{id:"faqs_questions",label:"Quizzes & Questions",icon:"💡"}].map(r=>e.jsxs("button",{onClick:()=>v(r.id),className:`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${n===r.id?"bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 scale-105":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white"}`,children:[e.jsx("span",{children:r.icon}),r.label]},r.id))})]}),n==="interactive_matmul"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h3",{className:"text-base font-bold text-teal-300",children:"Matrix A (Left Matrix)"}),e.jsxs("span",{className:"text-xs px-2 py-0.5 bg-teal-500/20 text-teal-300 rounded font-mono",children:["(",d.rows,", ",d.cols,")"]})]}),e.jsx("div",{className:"flex gap-2 mb-4",children:te.map((r,o)=>e.jsx("button",{onClick:()=>{M(o),C({r:0,c:0})},className:`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${p===o?"bg-teal-500/20 border-teal-500 text-teal-200":"bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:r.name},r.name))}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-1 text-slate-500"}),d.colLabels.map((r,o)=>e.jsx("th",{className:"p-1 text-teal-400 font-semibold",children:r},o))]})}),e.jsx("tbody",{children:d.data.map((r,o)=>e.jsxs("tr",{children:[e.jsx("td",{className:"p-1 text-slate-400 font-sans text-[11px] text-right pr-2",children:d.rowLabels[o]}),r.map((u,h)=>e.jsx("td",{className:`p-2 rounded border transition ${m.r===o&&f?"bg-teal-500/30 border-teal-400 text-teal-200 font-bold":"bg-slate-900/60 border-slate-800 text-slate-300"}`,children:u},h))]},o))})]})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h3",{className:"text-base font-bold text-indigo-300",children:"Matrix B (Right Matrix)"}),e.jsxs("span",{className:"text-xs px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded font-mono",children:["(",N.rows,", ",N.cols,")"]})]}),e.jsx("div",{className:"flex gap-2 mb-4",children:re.map((r,o)=>e.jsx("button",{onClick:()=>{B(o),C({r:0,c:0})},className:`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${j===o?"bg-indigo-500/20 border-indigo-500 text-indigo-200":"bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:r.name},r.name))}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-1 text-slate-500"}),N.colLabels.map((r,o)=>e.jsx("th",{className:"p-1 text-indigo-400 font-semibold",children:r},o))]})}),e.jsx("tbody",{children:N.data.map((r,o)=>e.jsxs("tr",{children:[e.jsx("td",{className:"p-1 text-slate-400 font-sans text-[11px] text-right pr-2",children:N.rowLabels[o]}),r.map((u,h)=>e.jsx("td",{className:`p-2 rounded border transition ${m.c===h&&f?"bg-indigo-500/30 border-indigo-400 text-indigo-200 font-bold":"bg-slate-900/60 border-slate-800 text-slate-300"}`,children:u},h))]},o))})]})})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("h3",{className:"text-base font-bold text-amber-300",children:"Result Matrix C = A @ B"}),f?e.jsxs("span",{className:"text-xs px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded font-mono",children:["(",i,", ",l,")"]}):e.jsx("span",{className:"text-xs px-2 py-0.5 bg-rose-500/20 text-rose-400 rounded font-mono",children:"Dimension Mismatch"})]}),f?e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-slate-400 mb-3",children:"Click any cell below to see its exact row-dot-column calculation:"}),e.jsx("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-center text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-1 text-slate-500"}),N.colLabels.map((r,o)=>e.jsx("th",{className:"p-1 text-amber-400 font-semibold",children:r},o))]})}),e.jsx("tbody",{children:g.map((r,o)=>e.jsxs("tr",{children:[e.jsx("td",{className:"p-1 text-slate-400 font-sans text-[11px] text-right pr-2",children:d.rowLabels[o]}),r.map((u,h)=>e.jsx("td",{onClick:()=>C({r:o,c:h}),className:`p-2 rounded border cursor-pointer transition transform hover:scale-105 ${m.r===o&&m.c===h?"bg-amber-500 border-amber-300 text-slate-950 font-black shadow-lg shadow-amber-500/30":"bg-slate-900/80 border-slate-700 text-amber-200 hover:border-amber-400"}`,children:u},h))]},o))})]})})]}):e.jsxs("div",{className:"p-4 bg-rose-950/40 border border-rose-800 rounded-xl text-xs text-rose-300",children:[e.jsx("p",{className:"font-bold text-sm mb-1",children:"❌ ValueError: shapes not aligned!"}),e.jsxs("p",{children:["Matrix A columns (",d.cols,") ≠ Matrix B rows (",N.rows,")."]}),e.jsxs("p",{className:"mt-2 text-slate-300",children:["Fix: Transpose matrix B as ",e.jsx("code",{className:"text-amber-300 font-mono",children:"A @ B.T"})," or adjust matrix dimensions."]})]})]})]}),f&&m&&e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 to-slate-950 border border-teal-500/30 rounded-2xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("h4",{className:"text-lg font-bold text-teal-300 flex items-center gap-2",children:[e.jsxs("span",{children:["🔬 Step-by-Step Dot Product for Cell C[",m.r,", ",m.c,"]"]}),e.jsxs("span",{className:"text-xs px-2.5 py-1 bg-teal-500/20 text-teal-300 rounded-md font-mono",children:["(",d.rowLabels[m.r]," × ",N.colLabels[m.c],")"]})]}),e.jsxs("span",{className:"text-sm font-bold text-amber-400 font-mono",children:["Result = ",g[m.r][m.c]]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs md:text-sm text-slate-300 flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-500 font-sans font-semibold",children:"Formula:"}),e.jsxs("span",{children:["C[",m.r,", ",m.c,"] = "]}),x.map((r,o)=>{const u=w[o];return e.jsxs(se.Fragment,{children:[o>0&&e.jsx("span",{className:"text-slate-500",children:"+"}),e.jsxs("span",{className:"px-2 py-1 bg-slate-900 border border-slate-700 rounded text-slate-200",children:["(",e.jsx("span",{className:"text-teal-300 font-bold",children:r})," × ",e.jsx("span",{className:"text-indigo-300 font-bold",children:u}),")"]})]},o)}),e.jsx("span",{className:"text-slate-500",children:"="}),e.jsx("span",{className:"px-2 py-1 bg-amber-500/20 border border-amber-500 text-amber-300 font-bold rounded",children:g[m.r][m.c]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-xs",children:[e.jsxs("div",{className:"p-3 bg-slate-900/60 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Matrix A Shape:"}),e.jsxs("span",{className:"text-teal-300 font-mono font-bold text-sm",children:["(",d.rows,", ",e.jsx("span",{className:"underline decoration-amber-400",children:d.cols}),")"]}),e.jsx("span",{className:"text-slate-500 block text-[11px] mt-1",children:"Left rows × Inner dim"})]}),e.jsxs("div",{className:"p-3 bg-slate-900/60 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Matrix B Shape:"}),e.jsxs("span",{className:"text-indigo-300 font-mono font-bold text-sm",children:["(",e.jsx("span",{className:"underline decoration-amber-400",children:N.rows}),", ",N.cols,")"]}),e.jsx("span",{className:"text-slate-500 block text-[11px] mt-1",children:"Inner dim × Right cols"})]}),e.jsxs("div",{className:"p-3 bg-slate-900/60 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Result Matrix C Shape:"}),e.jsxs("span",{className:"text-amber-300 font-mono font-bold text-sm",children:["(",d.rows,", ",N.cols,")"]}),e.jsx("span",{className:"text-slate-500 block text-[11px] mt-1",children:"Left rows × Right cols"})]})]})]})]}),n==="operator_comparison"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-bold rounded-lg border border-amber-500/40",children:"Element-Wise: A * B"}),e.jsx("span",{className:"text-slate-400 text-xs font-mono",children:"Hadamard Product"})]}),e.jsxs("p",{className:"text-slate-300 text-sm mb-4",children:["Multiplies matching positions directly: ",e.jsx("code",{className:"text-amber-300",children:"C[i,j] = A[i,j] * B[i,j]"}),". Requires shapes to be identical or broadcastable."]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# Example with (2, 2) arrays"}),e.jsx("p",{children:"A = np.array([[1, 2], [3, 4]])"}),e.jsx("p",{children:"B = np.array([[5, 6], [7, 8]])"}),e.jsx("p",{className:"text-amber-300 pt-2 font-bold",children:"A * B =>"}),e.jsx("p",{className:"text-emerald-400",children:"[[ 5, 12],"}),e.jsx("p",{className:"text-emerald-400",children:" [21, 32]]"})]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-teal-500/30 rounded-2xl p-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"px-3 py-1 bg-teal-500/20 text-teal-300 text-xs font-bold rounded-lg border border-teal-500/40",children:"Matrix Dot Product: A @ B"}),e.jsx("span",{className:"text-slate-400 text-xs font-mono",children:"Row-Dot-Column"})]}),e.jsxs("p",{className:"text-slate-300 text-sm mb-4",children:["Computes algebraic dot products of row vectors from A and column vectors from B. Requires inner dimension match ",e.jsx("code",{className:"text-teal-300",children:"(M, K) @ (K, N)"}),"."]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# Matrix dot product (Python 3.5+)"}),e.jsx("p",{children:"A = np.array([[1, 2], [3, 4]])"}),e.jsx("p",{children:"B = np.array([[5, 6], [7, 8]])"}),e.jsx("p",{className:"text-teal-300 pt-2 font-bold",children:"A @ B (or np.dot(A, B)) =>"}),e.jsx("p",{className:"text-emerald-400",children:"[[19, 22],   # [1*5+2*7, 1*6+2*8]"}),e.jsx("p",{className:"text-emerald-400",children:" [43, 50]]   # [3*5+4*7, 3*6+4*8]"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6",children:[e.jsx("h3",{className:"text-base font-bold text-slate-200 mb-3",children:"Summary Cheat Sheet"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs md:text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"p-2",children:"Syntax"}),e.jsx("th",{className:"p-2",children:"Underlying Method"}),e.jsx("th",{className:"p-2",children:"Dimension Requirement"}),e.jsx("th",{className:"p-2",children:"ML Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 font-mono text-xs",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-amber-300 font-bold",children:"A * B"}),e.jsx("td",{className:"p-2 text-slate-300 font-sans",children:"np.multiply"}),e.jsx("td",{className:"p-2 text-slate-300",children:"Exact match or Broadcastable"}),e.jsx("td",{className:"p-2 text-slate-400 font-sans",children:"Masking, Dropout layer filters"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-teal-300 font-bold",children:"A @ B"}),e.jsx("td",{className:"p-2 text-slate-300 font-sans",children:"np.matmul"}),e.jsx("td",{className:"p-2 text-slate-300",children:"Inner dims match: A.shape[-1] == B.shape[-2]"}),e.jsx("td",{className:"p-2 text-slate-400 font-sans",children:"Dense layer projection, Batch MatMul"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 text-cyan-300 font-bold",children:"np.dot(A, B)"}),e.jsx("td",{className:"p-2 text-slate-300 font-sans",children:"np.dot"}),e.jsx("td",{className:"p-2 text-slate-300",children:"Last axis of A matches 2nd-to-last of B"}),e.jsx("td",{className:"p-2 text-slate-400 font-sans",children:"Vector dot products, 2D matrix mult"})]})]})]})})]})]}),n==="python_suite"&&e.jsxs("div",{className:"max-w-6xl mx-auto space-y-6",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:Y.map(r=>e.jsxs("button",{onClick:()=>E(r.id),className:`p-4 rounded-xl border text-left transition-all ${_===r.id?"bg-teal-950/40 border-teal-500 shadow-lg shadow-teal-500/10 scale-102":"bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30",children:r.badge}),e.jsx("span",{className:"text-xs text-slate-500 font-mono",children:".py"})]}),e.jsx("h4",{className:"text-sm font-bold text-slate-200 mb-1",children:r.title}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2 leading-relaxed",children:r.summary})]},r.id))}),e.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:b.title}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-0.5",children:b.fileName})]}),e.jsx("span",{className:"text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700",children:"NumPy Linear Algebra Suite"})]}),e.jsx(L,{fileModule:b.code,title:b.fileName})]})]}),n==="teacher_notes"&&e.jsxs("div",{className:"max-w-5xl mx-auto space-y-6",children:[e.jsx(O,{name:"Sukanta Hui",title:"Senior ML Instructor, Barrackpore Lab",quote:"In machine learning and deep learning, matrix multiplication is the true engine of intelligence. From linear regression to 70-billion parameter transformers, nearly all compute time is spent in matrix dot products (GEMM). Remember the golden rule: for (M, K) @ (K, N), inner dimensions must match, and the resulting shape is always (M, N)."}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300 mb-4 flex items-center gap-2",children:e.jsx("span",{children:"📚 Comprehensive Topic Notes"})}),e.jsx(q,{content:De})]})]}),n==="faqs_questions"&&e.jsx("div",{className:"max-w-5xl mx-auto space-y-6",children:e.jsx(X,{questions:Le})})]})},Ge=Object.freeze(Object.defineProperty({__proto__:null,default:Xe},Symbol.toStringTag,{value:"Module"}));export{Fe as T,We as a,Ue as b,He as c,Ge as d};
