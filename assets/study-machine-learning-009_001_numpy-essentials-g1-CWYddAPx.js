import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{a as P}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as M,P as R,T as F}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const Y=`"""\r
================================================================================\r
Topic 5 - Script 01: Inspecting Shape, Dimensions (ndim), and Size\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- .shape: Tuple of dimension lengths\r
- .ndim : Rank / number of axes (len(shape))\r
- .size : Total elements (product of shape)\r
- .nbytes: Total memory bytes (size * itemsize)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def inspect_shapes_and_dimensions():\r
    print("=" * 65)\r
    print("INSPECTING TENSORS ACROSS RANKS 1, 2, 3, AND 4")\r
    print("=" * 65)\r
\r
    # Rank 1: Feature vector (5 items)\r
    v1 = np.array([10, 20, 30, 40, 50], dtype=np.float32)\r
    \r
    # Rank 2: 3 students x 4 subjects\r
    m2 = np.array([\r
        [85, 90, 78, 92],\r
        [88, 76, 95, 89],\r
        [90, 92, 85, 94]\r
    ], dtype=np.int32)\r
    \r
    # Rank 3: 2 Batches of 3 Students x 4 Subjects\r
    t3 = np.zeros((2, 3, 4), dtype=np.float64)\r
    \r
    # Rank 4: 16 Images x 3 Channels x 64 Height x 64 Width\r
    t4 = np.zeros((16, 3, 64, 64), dtype=np.uint8)\r
\r
    tensors = [("1D Vector", v1), ("2D Matrix", m2), ("3D Tensor", t3), ("4D Image Batch", t4)]\r
\r
    for name, t in tensors:\r
        print(f"\\n[{name}]")\r
        print(f"  Shape (.shape)      : {t.shape}")\r
        print(f"  Dimensions (.ndim)  : {t.ndim}")\r
        print(f"  Total Elements (.size): {t.size:,}")\r
        print(f"  Element Type (.dtype): {t.dtype}")\r
        print(f"  Memory Footprint    : {t.nbytes:,} bytes")\r
\r
if __name__ == "__main__":\r
    inspect_shapes_and_dimensions()\r
`,K=`"""\r
================================================================================\r
Topic 5 - Script 02: Demystifying (N,) 1D Vectors vs (N, 1) Column Matrices\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The difference between rank-1 vector (4,), row matrix (1, 4), and column matrix (4, 1)\r
- Why calling .T (transpose) does NOTHING on a 1D array of shape (N,)\r
- Why Scikit-learn models crash with Expected 2D array, got 1D array instead\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def compare_vector_shapes():\r
    print("=" * 65)\r
    print("THE 1D vs 2D SHAPE PARADOX IN MACHINE LEARNING")\r
    print("=" * 65)\r
\r
    # 1. 1D Rank-1 array\r
    a_1d = np.array([10, 20, 30, 40])\r
    print("1. 1D Array:")\r
    print("   Array   :", a_1d)\r
    print("   Shape   :", a_1d.shape, " (1 axis, length 4)")\r
    print("   Transpose a_1d.T:", a_1d.T, "Shape after transpose:", a_1d.T.shape, "(UNCHANGED!)")\r
\r
    # 2. 2D Row Vector (1, 4)\r
    row_2d = a_1d.reshape(1, 4)\r
    print("\\n2. 2D Row Vector:")\r
    print("   Array   :\\n", row_2d)\r
    print("   Shape   :", row_2d.shape, " (2 axes: 1 row, 4 cols)")\r
    print("   Transpose row_2d.T:\\n", row_2d.T)\r
    print("   Shape after transpose:", row_2d.T.shape, " (Became Column Vector!)")\r
\r
    # 3. 2D Column Vector (4, 1)\r
    col_2d = a_1d.reshape(4, 1)\r
    print("\\n3. 2D Column Vector:")\r
    print("   Array   :\\n", col_2d)\r
    print("   Shape   :", col_2d.shape, " (2 axes: 4 rows, 1 col)")\r
\r
if __name__ == "__main__":\r
    compare_vector_shapes()\r
`,Q=`"""\r
================================================================================\r
Topic 5 - Script 03: Dimension Expansion (newaxis, expand_dims) and Squeezing\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Adding singleton dimensions via np.newaxis (None slicing)\r
- np.expand_dims(arr, axis=...) for explicit axis insertion\r
- np.squeeze(arr) for stripping redundant 1-sized singleton dimensions\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_expansion_and_squeezing():\r
    print("=" * 65)\r
    print("1. EXPANDING DIMENSIONS WITH np.newaxis & np.expand_dims")\r
    print("=" * 65)\r
\r
    v = np.array([10, 20, 30])  # Shape (3,)\r
    print("Original Vector Shape:", v.shape)\r
\r
    # Insert row dimension -> (1, 3)\r
    v_row = v[np.newaxis, :]\r
    print("v[np.newaxis, :] Shape :", v_row.shape)\r
\r
    # Insert col dimension -> (3, 1)\r
    v_col = v[:, np.newaxis]\r
    print("v[:, np.newaxis] Shape :", v_col.shape)\r
\r
    # Using np.expand_dims\r
    v_exp = np.expand_dims(v, axis=0) # Shape (1, 3)\r
    print("np.expand_dims(axis=0) :", v_exp.shape)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. SQUEEZING REDUNDANT AXES WITH np.squeeze()")\r
    print("=" * 65)\r
    \r
    # 4D tensor with redundant singleton dimensions\r
    redundant = np.zeros((1, 5, 1, 3))\r
    print("Redundant Tensor Shape :", redundant.shape)\r
\r
    # Squeeze all singleton dimensions\r
    squeezed_all = np.squeeze(redundant)\r
    print("np.squeeze(all) Shape  :", squeezed_all.shape)\r
\r
    # Squeeze specific axis only (axis 0)\r
    squeezed_ax0 = np.squeeze(redundant, axis=0)\r
    print("np.squeeze(axis=0) Shape:", squeezed_ax0.shape)\r
\r
if __name__ == "__main__":\r
    demonstrate_expansion_and_squeezing()\r
`,Z=`"""\r
================================================================================\r
Topic 5 - Script 04: Batch Dimension Formatting in Real-World ML Models\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Preparing a single student test vector for Scikit-learn model.predict()\r
- Handling batch inputs in Deep Learning (e.g. PyTorch / Keras inputs)\r
- Preventing broadcasting bugs caused by unexpected singleton dimensions\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def simulate_ml_batch_formatting():\r
    print("=" * 65)\r
    print("ML WORKFLOW: Preparing Single Sample for Model Inference")\r
    print("=" * 65)\r
\r
    # A single student's features: [Study Hours = 4.5, Attendance = 88.0, Prev Marks = 79.0]\r
    single_student = np.array([4.5, 88.0, 79.0])\r
    print("Raw single sample shape:", single_student.shape, "<- Invalid for model.predict()!")\r
\r
    # Fix 1: Add Batch dimension using np.newaxis or reshape(1, -1)\r
    batch_input = single_student[np.newaxis, :]  # Shape (1, 3)\r
    print("Formatted 2D Matrix Shape:", batch_input.shape, "<- Ready for Scikit-learn!")\r
\r
    # Simulated model weights (3 features -> 1 output)\r
    weights = np.array([[5.0], [0.4], [0.3]]) # Shape (3, 1)\r
    bias = 10.0\r
\r
    # Matrix multiplication: (1, 3) @ (3, 1) -> (1, 1)\r
    pred_2d = np.dot(batch_input, weights) + bias\r
    print("\\nModel Output (2D):", pred_2d, "Shape:", pred_2d.shape)\r
\r
    # Flatten back to scalar for user presentation\r
    final_score = pred_2d.item() # or np.squeeze(pred_2d)\r
    print(f"Final Predicted Marks: {final_score:.2f}")\r
\r
if __name__ == "__main__":\r
    simulate_ml_batch_formatting()\r
`,J=`\uFEFF========================================================\r
NUMPY ESSENTIALS — TOPIC 5: SHAPE, SIZE AND DIMENSIONS\r
========================================================\r
\r
SHAPE:\r
  arr.shape → tuple of sizes along each axis\r
  1D: (n,)\r
  2D: (rows, cols)\r
  3D: (depth, rows, cols)\r
\r
NDIM:\r
  arr.ndim → number of axes (dimensions)\r
  1D ndarray: ndim=1\r
  2D ndarray: ndim=2\r
\r
SIZE:\r
  arr.size → product of all shape values\r
  shape (3,4) → size=12\r
\r
NBYTES:\r
  arr.nbytes = arr.size × arr.itemsize\r
  shape (3,4) float64 → nbytes = 12 × 8 = 96\r
\r
CHECKING BEFORE FEEDING TO ML MODEL:\r
  print(X.shape)   # (n_samples, n_features)\r
  print(y.shape)   # (n_samples,)\r
  print(X.dtype)   # float64\r
\r
RESHAPING TO FIX SHAPES:\r
  arr = np.array([1,2,3,4,5,6])\r
  arr.reshape(2,3) → shape (2,3)\r
  arr.reshape(-1,1) → shape (6,1)  [-1 = infer]\r
\r
QUICK REVISION:\r
  □ .shape returns a tuple\r
  □ .ndim counts dimensions\r
  □ .size is total element count\r
  □ .nbytes = size × itemsize\r
  □ Always check X.shape before training a model\r
`,ee=[{question:"What does the arr.shape attribute return in NumPy?",shortAnswer:"A tuple of integers representing the size of the array along each dimension (axis).",explanation:"For a 1D array of 5 elements, shape is (5,). For a 2D matrix of 3 rows and 4 columns, shape is (3, 4). For a 3D tensor, shape is (depth, rows, cols). The length of the tuple equals arr.ndim.",hint:"shape returns a tuple of dimension lengths.",level:"basic",codeExample:`import numpy as np
arr = np.zeros((3, 4))
print(arr.shape)  # (3, 4)`},{question:"What is the difference between arr.ndim and arr.size?",shortAnswer:"arr.ndim is the number of axes (dimensions); arr.size is the total count of elements.",explanation:"arr.ndim tells you how many indices are needed to locate an item (e.g. 2 for rows and columns). arr.size is the product of all numbers in the shape tuple (e.g., shape (3, 4) -> size is 3 * 4 = 12).",hint:"ndim = rank of array; size = total element count.",level:"basic",codeExample:`import numpy as np
arr = np.zeros((2, 3, 4))
print(arr.ndim)  # 3 (axes)
print(arr.size)  # 24 (total elements: 2 * 3 * 4)`},{question:"What is the formula to calculate an ndarray's total memory in bytes (arr.nbytes)?",shortAnswer:"arr.nbytes = arr.size * arr.itemsize",explanation:"Total memory consumed by the raw numeric data buffer equals total element count (size) multiplied by the number of bytes per element (itemsize, e.g. 8 bytes for float64, 4 bytes for float32).",hint:"Total bytes = size multiplied by itemsize.",level:"basic",codeExample:`import numpy as np
arr = np.ones((100, 50), dtype=np.float32)
print(arr.size)      # 5000
print(arr.itemsize)  # 4 bytes
print(arr.nbytes)    # 20000 bytes (20 KB)`},{question:"Why is a 1D array of shape (5,) fundamentally different from a 2D array of shape (1, 5) or (5, 1)?",shortAnswer:"(5,) has ndim=1 and requires 1 index; (1, 5) and (5, 1) have ndim=2 and represent 2D matrices.",explanation:"A 1D vector arr[i] has only one axis. A (1, 5) row matrix has 1 row and 5 columns arr[0, j]. A (5, 1) column matrix has 5 rows and 1 column arr[i, 0]. Machine learning estimators (Scikit-learn) reject 1D arrays for feature matrix X because they require 2D inputs (samples, features).",hint:"Check ndim and indexing syntax.",level:"intermediate",codeExample:`import numpy as np
v = np.array([1, 2, 3])
print(v.shape, v.ndim)       # (3,) 1
row = v.reshape(1, 3)
print(row.shape, row.ndim)   # (1, 3) 2
col = v.reshape(3, 1)
print(col.shape, col.ndim)   # (3, 1) 2`},{question:"What are the standard expected shapes for feature matrix X and target vector y in Scikit-learn?",shortAnswer:"X must be 2D: (n_samples, n_features); y must be 1D: (n_samples,).",explanation:"Scikit-learn models expect training inputs where rows represent independent observations (samples) and columns represent predictors (features). Target labels y is a 1D vector of length n_samples.",hint:"X is (N, p) 2D matrix; y is (N,) 1D vector.",level:"intermediate",codeExample:`import numpy as np
# 100 student samples, 4 test marks
X = np.random.randn(100, 4)  # (100, 4)
y = np.random.randint(0, 2, 100) # (100,)
print('X shape:', X.shape, '| y shape:', y.shape)`},{question:"What happens to the shape when you slice an array using arr[0, :] versus arr[0:1, :]?",shortAnswer:"arr[0, :] drops the row axis and returns a 1D vector; arr[0:1, :] preserves the 2D matrix shape.",explanation:"Using an integer index (0) reduces dimensionality by collapsing that axis. Using a slice range (0:1) preserves the dimension with a length of 1. For a (3, 4) matrix: arr[0, :] has shape (4,), while arr[0:1, :] has shape (1, 4).",hint:"Single integer index drops the axis; slice range keeps the axis.",level:"intermediate",codeExample:`import numpy as np
mat = np.zeros((3, 4))
print(mat[0, :].shape)    # (4,)  - 1D vector
print(mat[0:1, :].shape)  # (1, 4) - 2D matrix`},{question:"How do you add a new axis to a 1D array to convert it from shape (N,) to (N, 1)?",shortAnswer:"Use arr[:, np.newaxis] or np.expand_dims(arr, axis=1) or arr.reshape(-1, 1).",explanation:"All three methods insert a dimension of length 1. np.newaxis is an alias for None in indexing, turning a 1D vector into a 2D column vector suitable for single-feature regression.",hint:"np.newaxis, np.expand_dims, or reshape(-1, 1).",level:"basic",codeExample:`import numpy as np
x = np.array([10, 20, 30])
col1 = x[:, np.newaxis]              # (3, 1)
col2 = np.expand_dims(x, axis=1)     # (3, 1)
col3 = x.reshape(-1, 1)              # (3, 1)
print(col1.shape, col2.shape, col3.shape)`},{question:"What does np.squeeze() do to an array's shape?",shortAnswer:"It removes all single-dimensional (length 1) axes from the shape tuple.",explanation:"If an array has shape (1, 5, 1, 10), np.squeeze() removes the axes of size 1, returning an array of shape (5, 10). You can also target a specific axis via np.squeeze(arr, axis=0).",hint:"squeeze collapses unit-length dimensions.",level:"intermediate",codeExample:`import numpy as np
arr = np.zeros((1, 10, 1))
squeezed = np.squeeze(arr)
print(squeezed.shape)  # (10,)`},{question:"What is the difference between len(arr) and arr.shape[0] vs arr.size?",shortAnswer:"len(arr) and arr.shape[0] return the size of the first axis (rows); arr.size is the total element count.",explanation:"For a (10, 5) array, len(arr) and arr.shape[0] both return 10 (the number of rows). arr.size returns 50 (total numbers in the matrix). In multi-dimensional code, arr.shape[0] is preferred for clarity.",hint:"len(arr) = first axis length; size = total elements across all axes.",level:"basic",codeExample:`import numpy as np
mat = np.zeros((10, 5))
print(len(mat))       # 10 (rows)
print(mat.shape[0])   # 10 (rows)
print(mat.size)       # 50 (total elements)`},{question:"What shape does a 0-dimensional scalar array have in NumPy?",shortAnswer:"An empty tuple: ().",explanation:"A 0D array represents a single point or scalar. Its ndim is 0, shape is (), and size is 1. It has no indexable axes, but you can extract its native Python value using arr.item().",hint:"Scalars have ndim=0 and shape=().",level:"basic",codeExample:`import numpy as np
s = np.array(99)
print(s.shape)   # ()
print(s.ndim)    # 0
print(s.size)    # 1
print(s.item())  # 99`},{question:"What does the -1 dimension mean in arr.reshape(-1, 1)?",shortAnswer:"-1 is an inferred dimension wildcard that NumPy calculates automatically from total array size.",explanation:"When reshaping, you can supply -1 for exactly one dimension. NumPy computes: new_dim = arr.size / (product of all other specified dimensions). For a 20-element array, reshape(-1, 2) automatically gives shape (10, 2).",hint:"-1 tells NumPy: figure out this dimension size automatically.",level:"basic",codeExample:`import numpy as np
arr = np.arange(12)
mat = arr.reshape(-1, 4)  # 12 / 4 = 3 rows -> shape (3, 4)
print(mat.shape)          # (3, 4)`},{question:"How are dimensions and shapes ordered in Deep Learning image batches (NHWC vs NCHW)?",shortAnswer:"NHWC: (Batch, Height, Width, Channels); NCHW: (Batch, Channels, Height, Width).",explanation:"TensorFlow and Keras commonly use the NHWC convention (e.g. shape (32, 224, 224, 3) for 32 RGB images). PyTorch uses the NCHW convention (shape (32, 3, 224, 224)). Transposing between them is done using arr.transpose(0, 3, 1, 2).",hint:"N=Batch, H=Height, W=Width, C=Color Channels.",level:"advanced",codeExample:`import numpy as np
# NHWC (TensorFlow format)
tf_batch = np.zeros((32, 224, 224, 3))
# Convert to NCHW (PyTorch format)
torch_batch = np.transpose(tf_batch, (0, 3, 1, 2))
print(torch_batch.shape)  # (32, 3, 224, 224)`},{question:"Can you assign a new shape directly to arr.shape in-place?",shortAnswer:"Yes, modifying arr.shape in-place reshapes the array if total element count is preserved and buffer is contiguous.",explanation:"Setting arr.shape = (2, 3) directly updates the metadata shape tuple in-place without returning a new variable, provided the product of dimensions equals arr.size and memory layout allows it.",hint:"Direct assignment arr.shape = (r, c) modifies shape in-place.",level:"intermediate",codeExample:`import numpy as np
arr = np.arange(6)
arr.shape = (2, 3)  # In-place reshape
print(arr)`},{question:"What error occurs if you attempt to reshape an array into dimensions whose product does not match arr.size?",shortAnswer:"ValueError: cannot reshape array of size X into shape Y.",explanation:"NumPy ndarrays have a fixed total number of elements. Attempting to reshape a 10-element array into shape (3, 4) (which requires 12 elements) throws a ValueError because data cannot be created or destroyed during reshape.",hint:"Product of new dimensions must exactly equal total elements (size).",level:"basic",codeExample:`import numpy as np
arr = np.arange(10)
# arr.reshape(3, 4) -> ValueError: cannot reshape array of size 10 into shape (3, 4)`},{question:"How does axis reduction affect the output shape in np.mean(X, axis=0) for an (N, p) matrix?",shortAnswer:"Axis 0 is eliminated, returning a 1D vector of shape (p,).",explanation:"When you reduce along an axis (sum, mean, std, min, max), that axis is collapsed. For feature matrix X of shape (100, 4), np.mean(X, axis=0) averages down all 100 rows, producing a 1D vector of 4 feature means.",hint:"Reducing along axis 0 removes axis 0 from the shape tuple.",level:"basic",codeExample:`import numpy as np
X = np.ones((100, 4))
means = np.mean(X, axis=0)
print(means.shape)  # (4,)`},{question:"How can you keep the reduced dimension as size 1 using keepdims=True?",shortAnswer:"Pass keepdims=True to retain the collapsed axis as length 1: shape (1, p) instead of (p,).",explanation:"Setting keepdims=True prevents the axis from being dropped. For shape (100, 4), np.mean(X, axis=0, keepdims=True) produces shape (1, 4), enabling seamless broadcasting when normalizing X - X_mean.",hint:"keepdims=True preserves dimensionality for broadcasting.",level:"intermediate",codeExample:`import numpy as np
X = np.ones((100, 4))
means_2d = np.mean(X, axis=0, keepdims=True)
print(means_2d.shape)  # (1, 4) - broadcasts cleanly with (100, 4)`},{question:"What is the difference between shape (3,) and shape (3, 1) when performing matrix multiplication with np.dot()?",shortAnswer:"np.dot() treats (3,) as a vector (inner product); (3, 1) is treated strictly as a 2D column matrix.",explanation:"With a (3,) vector, dot product with another (3,) vector produces a scalar. With (3, 1) and (1, 3) matrices, matrix multiplication produces a (3, 3) outer product matrix. Precise shape controls algebraic behavior.",hint:"(3,) produces scalar dot products; (3, 1) follows strict matrix dimension rules.",level:"intermediate",codeExample:`import numpy as np
a = np.array([1, 2, 3])
print(np.dot(a, a))          # 14 (Scalar)

a_col = a.reshape(3, 1)
a_row = a.reshape(1, 3)
print(np.dot(a_col, a_row))  # 3x3 Matrix`},{question:"How do you check if two arrays have compatible shapes for element-wise addition?",shortAnswer:"Their dimensions must either be equal, or one of them must be 1 (Broadcasting Rule).",explanation:"NumPy compares shapes element-wise starting from trailing (rightmost) dimensions. For example, (100, 4) and (1, 4) are compatible because 4 == 4 and 1 broadcasts to 100.",hint:"Trailing dimensions must match or be equal to 1.",level:"intermediate",codeExample:`import numpy as np
A = np.ones((100, 4))
B = np.ones((1, 4))
C = A + B  # Valid broadcasting -> shape (100, 4)`},{question:"What does the arr.itemsize attribute tell you?",shortAnswer:"The number of bytes occupied by each single element in RAM.",explanation:"itemsize is determined by dtype: float64 is 8 bytes, float32 is 4 bytes, int32 is 4 bytes, int16 is 2 bytes, uint8 is 1 byte, and bool_ is 1 byte.",hint:"itemsize is the byte width of a single element.",level:"basic",codeExample:`import numpy as np
a = np.zeros(5, dtype=np.float32)
print(a.itemsize)  # 4 bytes`},{question:"What shape does an array created from a list of strings ['Sachin', 'Mahima', 'Susmita'] have?",shortAnswer:"Shape is (3,) with a fixed-width Unicode string dtype such as '<U7'.",explanation:"Even though strings have variable character lengths, the ndarray has 1 dimension with 3 elements. NumPy sets the dtype to the length of the longest string ('Susmita' -> 7 characters = '<U7').",hint:"Shape is (3,) for 3 string items.",level:"basic",codeExample:`import numpy as np
names = np.array(['Sachin', 'Mahima', 'Susmita'])
print(names.shape)  # (3,)
print(names.dtype)  # '<U7'`},{question:"How do you verify whether an array is a 1D vector or a 2D matrix before training in Python?",shortAnswer:"Check arr.ndim == 1 or len(arr.shape) == 1 vs arr.ndim == 2.",explanation:"In defensive programming, you can assert: assert X.ndim == 2, f'Expected 2D feature matrix, got shape {X.shape}'. If X.ndim == 1, convert it with X = X.reshape(-1, 1).",hint:"Use arr.ndim to verify dimension count.",level:"basic",codeExample:`import numpy as np
def check_dataset(X, y):
    if X.ndim == 1:
        X = X.reshape(-1, 1)
    assert X.shape[0] == y.shape[0], 'Sample mismatch!'
    return X, y`},{question:"What is the shape of a transposed 2D matrix of shape (3, 5)?",shortAnswer:"Shape is (5, 3).",explanation:"Transposing arr.T reverses the shape tuple: rows become columns and columns become rows. For a (3, 5) array, arr.T has shape (5, 3).",hint:"Transposing swaps rows and columns.",level:"basic",codeExample:`import numpy as np
arr = np.zeros((3, 5))
print(arr.T.shape)  # (5, 3)`},{question:"How does np.ravel() vs np.flatten() affect array shape?",shortAnswer:"Both collapse any N-dimensional array into a 1D vector of shape (size,).",explanation:"For an array of shape (3, 4), both arr.ravel() and arr.flatten() return shape (12,). ravel() returns a view when possible, whereas flatten() always creates a new copy.",hint:"Both return a 1D vector of shape (arr.size,).",level:"basic",codeExample:`import numpy as np
mat = np.zeros((3, 4))
print(mat.ravel().shape)    # (12,)
print(mat.flatten().shape)  # (12,)`},{question:"What happens when you slice a 3D tensor of shape (10, 224, 224) using tensor[0]?",shortAnswer:"The first dimension is dropped, returning a 2D matrix of shape (224, 224).",explanation:"Indexing the first axis extracts the 0th slice (e.g. the first image in a batch), reducing ndim from 3 to 2.",hint:"Indexing the outer axis extracts a 2D slice.",level:"intermediate",codeExample:`import numpy as np
tensor = np.zeros((10, 224, 224))
first_img = tensor[0]
print(first_img.shape)  # (224, 224)`},{question:"Why does reshaping an array never copy data unless memory layout requires it?",shortAnswer:"Reshaping only modifies the shape and strides metadata, pointing to the same contiguous RAM buffer.",explanation:"Because memory in RAM is a flat sequential line of bytes, changing logical dimensions from (2, 6) to (3, 4) simply alters how strides calculate index offsets. The raw bytes remain unchanged in memory.",hint:"Reshaping is an O(1) metadata view modification when contiguous.",level:"advanced",codeExample:`import numpy as np
orig = np.arange(12)
reshaped = orig.reshape(3, 4)
print(reshaped.base is orig)  # True (Zero copy view!)`}],X=[{id:"part1",fileName:"01_shape_ndim_size_inspection.py",title:"1. Shape, ndim & Size Inspection",badge:"Tensor Ranks",code:Y,summary:"Systematically checks shape tuples, rank dimensions (.ndim), item count (.size), and byte footprints across 1D to 4D tensors."},{id:"part2",fileName:"02_1d_vector_vs_2d_column_matrix.py",title:"2. (N,) 1D Vector vs (N, 1) Column Matrix",badge:"Shape Paradox",code:K,summary:"Demystifies why 1D vectors do not transpose and explains the exact shape requirement for Scikit-learn feature matrices."},{id:"part3",fileName:"03_expanding_and_squeezing_dimensions.py",title:"3. np.newaxis, expand_dims & squeeze",badge:"Axis Expansion",code:Q,summary:"Demonstrates inserting singleton batch axes using np.newaxis and np.expand_dims, and eliminating redundant axes with np.squeeze."},{id:"part4",fileName:"04_ml_batch_dimension_manipulation.py",title:"4. ML Inference Batch Formatting",badge:"ML Batch Shape",code:Z,summary:"Prepares raw single student test vectors into (1, N_features) batches for model inference and converts prediction matrices back to scalars."}],se=[{rank:"0D Array (Scalar)",shape:"()",ndim:0,elements:"1",desc:"Single scalar value (e.g. loss value, metric, learning rate)",badge:"border-slate-500/40 bg-slate-500/10 text-slate-300"},{rank:"1D Array (Vector)",shape:"(N,)",ndim:1,elements:"N",desc:"Single list of numbers (target labels y, bias vector, single feature)",badge:"border-blue-500/40 bg-blue-500/10 text-blue-300"},{rank:"2D Array (Matrix)",shape:"(N_samples, N_features)",ndim:2,elements:"Rows × Cols",desc:"Tabular dataset matrix X for Scikit-learn models and linear regression",badge:"border-emerald-500/40 bg-emerald-500/10 text-emerald-300"},{rank:"3D Array (Tensor)",shape:"(Height, Width, Channels)",ndim:3,elements:"H × W × C",desc:"Digital color image (RGB) or time-series sequence (Timesteps, Features)",badge:"border-purple-500/40 bg-purple-500/10 text-purple-300"},{rank:"4D Array (Batched Tensor)",shape:"(Batch, Height, Width, Channels)",ndim:4,elements:"B × H × W × C",desc:"Deep learning training mini-batch of images passed to Convolutional Neural Networks",badge:"border-amber-500/40 bg-amber-500/10 text-amber-300"}],ae=[{format:"1D Vector",syntax:"v = np.array([10, 20, 30])",shape:"(3,)",ndim:1,indexing:"v[i]",mlRole:"Target labels y (e.g. Pass/Fail labels)",verdict:"1 axis only",color:"text-blue-400"},{format:"2D Row Matrix",syntax:"row = v.reshape(1, 3)",shape:"(1, 3)",ndim:2,indexing:"row[0, j]",mlRole:"Single sample test prediction in Scikit-learn",verdict:"1 row, 3 columns",color:"text-emerald-400"},{format:"2D Column Matrix",syntax:"col = v.reshape(3, 1)",shape:"(3, 1)",ndim:2,indexing:"col[i, 0]",mlRole:"Single feature column in Linear Regression",verdict:"3 rows, 1 column",color:"text-amber-400"}],te=()=>{const[o,T]=l.useState("overview"),[N,A]=l.useState(null),[b,m]=l.useState("part1"),g=X.find(r=>r.id===b)||X[0],[x,w]=l.useState("1d"),y=(()=>{switch(x){case"1d":return{name:"1D Vector",shape:"(4,)",ndim:1,size:4,syntax:"x = np.array([75, 88, 92, 64])",scikitLearnValid:!1,warning:"Scikit-learn requires 2D matrix for X! Will throw ValueError."};case"row":return{name:"2D Row Matrix (1, 4)",shape:"(1, 4)",ndim:2,size:4,syntax:"x = np.array([75, 88, 92, 64]).reshape(1, -1)",scikitLearnValid:!0,warning:"Valid: 1 sample with 4 features (suitable for model.predict)."};case"col":return{name:"2D Column Matrix (4, 1)",shape:"(4, 1)",ndim:2,size:4,syntax:"x = np.array([75, 88, 92, 64]).reshape(-1, 1)",scikitLearnValid:!0,warning:"Valid: 4 samples with 1 feature (suitable for model.fit)."};case"matrix":return{name:"2D Tabular Dataset (3, 4)",shape:"(3, 4)",ndim:2,size:12,syntax:"X = np.zeros((3, 4)) # 3 students x 4 subjects",scikitLearnValid:!0,warning:"Standard feature matrix X with 3 samples and 4 features."};default:return{}}})(),h=[{id:"overview",label:"Overview & Visual Hierarchy"},{id:"shape_vs_ndim",label:"Shape vs Ndim vs Size"},{id:"shape_trap",label:"The (N,) vs (N, 1) Shape Trap"},{id:"slicing_shapes",label:"Slicing & Axis Reduction"},{id:"expand_squeeze",label:"Expand Dims & Squeeze"},{id:"ml_validation",label:"ML Dataset Shape Validation"}];return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Segment 9 • Module 1 • Topic 5"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Core Attributes"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Array Geometry"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:["Array ",e.jsx("code",{className:"text-cyan-400 font-mono",children:"shape"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"size"}),", and ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"dimensions (ndim)"})]}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:["In Machine Learning, 90% of model bugs stem from shape mismatches. Master the mathematical definitions of ",e.jsx("strong",{className:"text-white font-mono",children:"shape"}),", ",e.jsx("strong",{className:"text-white font-mono",children:"ndim"}),", and ",e.jsx("strong",{className:"text-white font-mono",children:"size"}),", understand the critical difference between 1D vectors and 2D matrices, and learn how to defensively audit dataset dimensions."]}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:h.map(r=>e.jsx("button",{onClick:()=>T(r.id),className:`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${o===r.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400 ring-2 ring-indigo-400/30":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"}`,children:r.label},r.id))})]})]}),o==="overview"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Three Pillars of Array Geometry"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Understanding how NumPy measures multidimensional space"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-cyan-900/40 space-y-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400 uppercase",children:"1. arr.shape (Tuple)"}),e.jsx("h3",{className:"font-bold text-white text-base",children:"Axis Lengths"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Returns a tuple of integers showing the size along each dimension. E.g. ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(3, 4)"})," represents 3 rows and 4 columns."]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"2. arr.ndim (Integer)"}),e.jsx("h3",{className:"font-bold text-white text-base",children:"Number of Axes (Rank)"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Returns the integer count of dimensions. E.g. 1 for vectors, 2 for tabular matrices, 3 for RGB images, 4 for image batches."})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-purple-900/40 space-y-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-purple-400 uppercase",children:"3. arr.size (Integer)"}),e.jsx("h3",{className:"font-bold text-white text-base",children:"Total Element Count"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Total numeric items in memory, equal to the mathematical product: ",e.jsx("code",{className:"text-purple-300 font-mono",children:"∏ shape_i"}),". E.g. ",e.jsx("code",{className:"text-slate-200",children:"3 × 4 = 12"}),"."]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Visual Dimensional Hierarchy (0D to 4D)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"From a single scalar dot to 4D computer vision tensor batches"})]})]}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center",children:e.jsxs("svg",{className:"w-full max-w-3xl h-auto",viewBox:"0 0 800 360",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[e.jsx("rect",{width:"800",height:"360",rx:"16",fill:"#0B1120"}),e.jsxs("g",{transform:"translate(40, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"120",height:"130",rx:"8",fill:"#18181B",stroke:"#64748B",strokeWidth:"1"}),e.jsx("text",{x:"60",y:"24",fill:"#94A3B8",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"0D: Scalar"}),e.jsx("circle",{cx:"60",cy:"65",r:"16",fill:"#3B82F6",fillOpacity:"0.3",stroke:"#60A5FA",strokeWidth:"2",children:e.jsx("animate",{attributeName:"r",values:"14;18;14",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"60",y:"70",fill:"#FFFFFF",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"42"}),e.jsx("text",{x:"60",y:"105",fill:"#64748B",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"shape: () • ndim: 0"})]}),e.jsxs("g",{transform:"translate(180, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"130",rx:"8",fill:"#18181B",stroke:"#3B82F6",strokeWidth:"1"}),e.jsx("text",{x:"90",y:"24",fill:"#93C5FD",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"1D: Vector"}),e.jsx("g",{transform:"translate(15, 45)",children:[75,88,92,64].map((r,i)=>e.jsxs("g",{transform:`translate(${i*38}, 0)`,children:[e.jsx("rect",{x:"0",y:"0",width:"34",height:"34",rx:"4",fill:"#1E293B",stroke:"#3B82F6",strokeWidth:"1"}),e.jsx("text",{x:"17",y:"22",fill:"#FFFFFF",fontSize:"10",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:r})]},i))}),e.jsx("text",{x:"90",y:"105",fill:"#38BDF8",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"shape: (4,) • ndim: 1"})]}),e.jsxs("g",{transform:"translate(380, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"130",rx:"8",fill:"#18181B",stroke:"#10B981",strokeWidth:"1"}),e.jsx("text",{x:"90",y:"24",fill:"#6EE7B7",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"2D: Matrix (Tabular X)"}),e.jsx("g",{transform:"translate(20, 38)",children:[[75,88,92],[92,95,89]].map((r,i)=>r.map((S,_)=>e.jsxs("g",{transform:`translate(${_*46}, ${i*26})`,children:[e.jsx("rect",{x:"0",y:"0",width:"42",height:"22",rx:"3",fill:"#064E3B",stroke:"#34D399",strokeWidth:"1"}),e.jsx("text",{x:"21",y:"15",fill:"#A7F3D0",fontSize:"9",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:S})]},`${i}-${_}`)))}),e.jsx("text",{x:"90",y:"112",fill:"#34D399",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"shape: (2, 3) • ndim: 2"})]}),e.jsxs("g",{transform:"translate(580, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"130",rx:"8",fill:"#18181B",stroke:"#A855F7",strokeWidth:"1"}),e.jsx("text",{x:"90",y:"24",fill:"#D8B4FE",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"3D: Image Tensor"}),e.jsxs("g",{transform:"translate(45, 45)",children:[e.jsx("rect",{x:"16",y:"0",width:"70",height:"40",rx:"4",fill:"#1E1B4B",stroke:"#6366F1",strokeWidth:"1"}),e.jsx("rect",{x:"8",y:"8",width:"70",height:"40",rx:"4",fill:"#064E3B",stroke:"#10B981",strokeWidth:"1"}),e.jsx("rect",{x:"0",y:"16",width:"70",height:"40",rx:"4",fill:"#7F1D1D",stroke:"#EF4444",strokeWidth:"1",children:e.jsx("animate",{attributeName:"stroke-opacity",values:"0.4;1;0.4",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"35",y:"40",fill:"#FFFFFF",fontSize:"9",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:"RGB (H, W, 3)"})]}),e.jsx("text",{x:"90",y:"112",fill:"#C084FC",fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:"shape: (H, W, 3) • ndim: 3"})]}),e.jsxs("g",{transform:"translate(40, 190)",children:[e.jsx("rect",{x:"0",y:"0",width:"720",height:"140",rx:"10",fill:"#030712",stroke:"#4F46E5",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"28",fill:"#A5B4FC",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",children:"THE SHAPE INVARIANCE THEOREM: Total Elements (size) is strictly conserved"}),e.jsx("text",{x:"20",y:"50",fill:"#94A3B8",fontSize:"11",fontFamily:"sans-serif",children:"An array of size = 12 can be viewed as: (12,) 1D vector = (3, 4) matrix = (2, 6) matrix = (2, 2, 3) tensor"}),e.jsx("g",{transform:"translate(20, 70)",children:[{s:"(12,)",n:"1D (12)",col:"#38BDF8"},{s:"(1, 12)",n:"2D Row",col:"#34D399"},{s:"(12, 1)",n:"2D Col",col:"#FBBF24"},{s:"(3, 4)",n:"2D (3x4)",col:"#A855F7"},{s:"(2, 2, 3)",n:"3D (2x2x3)",col:"#F472B6"}].map((r,i)=>e.jsxs("g",{transform:`translate(${i*138}, 0)`,children:[e.jsx("rect",{x:"0",y:"0",width:"126",height:"48",rx:"6",fill:"#111827",stroke:r.col,strokeWidth:"1.5"}),e.jsx("text",{x:"63",y:"20",fill:"#FFFFFF",fontSize:"11",fontWeight:"bold",textAnchor:"middle",fontFamily:"monospace",children:r.s}),e.jsx("text",{x:"63",y:"38",fill:r.col,fontSize:"9",textAnchor:"middle",fontFamily:"monospace",children:r.n})]},i))})]})]})}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h3",{className:"font-bold text-white text-base",children:"Interactive Shape Transformation Sandbox"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"1d",label:"1D Vector (4,)"},{id:"row",label:"2D Row Matrix (1, 4)"},{id:"col",label:"2D Col Matrix (4, 1)"},{id:"matrix",label:"2D Matrix (3, 4)"}].map(r=>e.jsx("button",{onClick:()=>w(r.id),className:`px-3 py-1.5 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${x===r.id?"bg-indigo-600 text-white shadow-md shadow-indigo-600/40":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:r.label},r.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono bg-slate-900/90 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-slate-400 block mb-1",children:"Python Creation & Reshape Command:"}),e.jsx("div",{className:"p-3 bg-slate-950 rounded border border-slate-800 text-emerald-300",children:y.syntax}),e.jsxs("p",{className:"mt-2 text-slate-400",children:["Format Name: ",e.jsx("strong",{className:"text-white",children:y.name})]})]}),e.jsxs("div",{className:"space-y-1 text-slate-300",children:[e.jsxs("p",{children:["arr.shape : ",e.jsx("strong",{className:"text-cyan-300 text-sm",children:y.shape})]}),e.jsxs("p",{children:["arr.ndim  : ",e.jsxs("strong",{className:"text-indigo-300 text-sm",children:[y.ndim," Dimensions"]})]}),e.jsxs("p",{children:["arr.size  : ",e.jsxs("strong",{className:"text-amber-300 text-sm",children:[y.size," total items"]})]}),e.jsx("div",{className:`mt-2 p-2 rounded border text-[11px] ${y.scikitLearnValid?"bg-emerald-950/40 border-emerald-800 text-emerald-300":"bg-rose-950/40 border-rose-800 text-rose-300"}`,children:y.warning})]})]})]})]})]}),o==="shape_vs_ndim"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Dimensional Hierarchy Reference (0D to 4D)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"How ndim, shape, and size behave across tensor ranks"})]})]}),e.jsx("div",{className:"space-y-4",children:se.map((r,i)=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-bold text-white font-mono text-sm",children:r.rank}),e.jsxs("span",{className:`px-2 py-0.5 text-xs font-mono rounded border ${r.badge}`,children:["ndim=",r.ndim]})]}),e.jsx("p",{className:"text-xs text-slate-400",children:r.desc})]}),e.jsxs("div",{className:"flex items-center gap-4 text-xs font-mono",children:[e.jsxs("span",{className:"bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-cyan-300",children:["shape: ",r.shape]}),e.jsxs("span",{className:"bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-amber-300",children:["size: ",r.elements]})]})]},i))})]}),o==="shape_trap"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"The (N,) vs (1, N) vs (N, 1) Shape Trap"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"The most common bug encountered by beginners in Python Machine Learning"})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-sm text-slate-300 border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-700 bg-slate-950/60 text-xs uppercase font-mono text-slate-400",children:[e.jsx("th",{className:"p-3",children:"Data Format"}),e.jsx("th",{className:"p-3",children:"Creation / Reshape Syntax"}),e.jsx("th",{className:"p-3",children:"shape"}),e.jsx("th",{className:"p-3",children:"ndim"}),e.jsx("th",{className:"p-3",children:"Role in ML Models"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80 font-mono text-xs sm:text-sm",children:ae.map((r,i)=>e.jsxs("tr",{className:"hover:bg-slate-800/40 transition-colors",children:[e.jsx("td",{className:`p-3 font-bold ${r.color}`,children:r.format}),e.jsx("td",{className:"p-3 text-slate-300",children:r.syntax}),e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:r.shape}),e.jsx("td",{className:"p-3 text-indigo-300",children:r.ndim}),e.jsx("td",{className:"p-3 font-sans text-xs sm:text-sm text-slate-300",children:r.mlRole})]},i))})]})})]}),o==="slicing_shapes"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Slicing Syntax & Dimension Collapse"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Integer indexing collapses axes; slice ranges preserve 2D shapes"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"A. Integer Indexing: arr[0, :]"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Passing an integer collapses the row dimension, returning a ",e.jsx("strong",{children:"1D vector"})," of shape ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"(4,)"}),"."]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"mat = np.zeros((3, 4)) # (3, 4)"}),e.jsx("p",{children:"row = mat[0, :]        # Extracts Row 0"}),e.jsx("p",{className:"text-rose-400",children:"print(row.shape) # (4,) -> DROPPED TO 1D!"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"B. Slice Range: arr[0:1, :]"}),e.jsxs("p",{className:"text-sm text-slate-300",children:["Passing a range slice preserves the 2D matrix structure, returning a ",e.jsx("strong",{children:"2D row matrix"})," of shape ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"(1, 4)"}),"."]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"mat = np.zeros((3, 4)) # (3, 4)"}),e.jsx("p",{children:"row = mat[0:1, :]      # Slice range"}),e.jsx("p",{className:"text-emerald-400",children:"print(row.shape) # (1, 4) -> 2D PRESERVED!"})]})]})]})]}),o==="expand_squeeze"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"np.expand_dims() and np.squeeze()"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Inserting and removing singleton (length 1) dimensions"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-cyan-300 text-base",children:["Expanding Dimensions (",e.jsx("code",{className:"text-white font-mono",children:"np.expand_dims"}),")"]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Inserts a new axis of length 1 at the specified index, commonly used to prepare single feature inputs for models."}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"v = np.array([10, 20, 30]) # shape (3,)"}),e.jsx("p",{children:"col = np.expand_dims(v, axis=1) # (3, 1)"}),e.jsx("p",{className:"text-cyan-300",children:"# Equivalent: v[:, np.newaxis]"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"font-bold text-pink-300 text-base",children:["Squeezing Dimensions (",e.jsx("code",{className:"text-white font-mono",children:"np.squeeze"}),")"]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Collapses all singleton axes of size 1, flattening redundant dimensions without copying data."}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 space-y-1",children:[e.jsx("p",{children:"arr = np.zeros((1, 10, 1)) # shape (1, 10, 1)"}),e.jsx("p",{children:"flat = np.squeeze(arr)     # shape (10,)"}),e.jsx("p",{className:"text-pink-300",children:"# Squeezed 3D to 1D vector"})]})]})]})]}),o==="ml_validation"&&e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Machine Learning Dataset Shape Audit Checklist"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Defensive programming rules before calling model.fit()"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("ul",{className:"text-sm text-slate-300 space-y-3 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Feature Matrix X:"})," Must always have ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"X.ndim == 2"})," and shape ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(N_samples, N_features)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Target Labels y:"})," Must have ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"y.ndim == 1"})," and shape ",e.jsx("code",{className:"text-amber-300 font-mono",children:"(N_samples,)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Sample Count Consistency:"})," ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"X.shape[0] == y.shape[0]"})," must always evaluate to True."]})]}),e.jsxs("div",{className:"font-mono text-xs bg-slate-900 p-4 rounded-lg border border-emerald-900/40 text-emerald-300 space-y-1",children:[e.jsx("p",{className:"text-slate-400",children:"# Standard Defensive Audit Function:"}),e.jsx("p",{children:"def audit_shapes(X, y):"}),e.jsx("p",{children:"  assert X.ndim == 2, f'X must be 2D matrix, got shape {X.shape}'"}),e.jsx("p",{children:"  assert y.ndim == 1, f'y must be 1D vector, got shape {y.shape}'"}),e.jsx("p",{children:"  assert X.shape[0] == y.shape[0], 'Sample count mismatch!'"}),e.jsx("p",{children:"  print(f'✔ Audit Passed: X={X.shape}, y={y.shape}')"})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect shape tuples, (N,) vs (N, 1) vectors, newaxis expansion, or ML batch formatting"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:X.map(r=>e.jsxs("button",{onClick:()=>m(r.id),className:`p-3 rounded-xl border text-left transition-all ${b===r.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${b===r.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:r.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:r.title})]},r.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:g.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:g.summary})]})}),e.jsx(P,{fileModule:g.code,title:g.fileName})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Best Practices"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Avoid these frequent shape and dimension errors"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 1: Passing (N,) 1D Vector for X"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Scikit-learn algorithms throw a ValueError if feature matrix X has shape ",e.jsx("code",{className:"text-rose-300 font-mono",children:"(N,)"}),"."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# BAD:"})," model.fit(x_1d, y)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# CORRECT:"})," model.fit(x_1d.reshape(-1, 1), y)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 2: Axis Collapse in Slicing"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"X[0, :]"})," returns a 1D vector instead of a single-sample 2D row."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# 1D:"})," single_row = X[0, :] # shape (p,)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# 2D:"})," single_row = X[0:1, :] # shape (1, p)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 3: Reshaping with Incompatible Size"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Attempting to reshape a 10-item array into ",e.jsx("code",{className:"text-rose-300 font-mono",children:"(3, 4)"})," throws a ValueError."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# CRASH:"})," np.arange(10).reshape(3, 4)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# VALID:"})," np.arange(12).reshape(3, 4)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-rose-900/40 space-y-2 hover:border-rose-500/40 transition-all",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Pitfall 4: Forgetting keepdims=True"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Computing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"X.mean(axis=0)"})," drops the dimension, breaking 2D broadcasting in normalization."]}),e.jsxs("div",{className:"text-[11px] font-mono bg-slate-900 p-2 rounded text-slate-300 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400",children:"# DROPPED:"})," mu = X.mean(axis=0) # shape (p,)",e.jsx("br",{}),e.jsx("span",{className:"text-emerald-400",children:"# PRESERVED:"})," mu = X.mean(axis=0, keepdims=True) # (1, p)"]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Think About This... (Interactive Concept Checks)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Test your mental model of multidimensional shapes"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{id:1,q:"If an array has shape (5, 4, 3, 2), what is its ndim and size?",a:"ndim = 4 (length of shape tuple). size = 5 × 4 × 3 × 2 = 120 total elements."},{id:2,q:"How does reshape(-1, 2) work on an array with 18 elements?",a:"NumPy calculates: 18 / 2 = 9 rows, producing an array of shape (9, 2)."},{id:3,q:"Why does np.squeeze(arr) on shape (1, 5, 1) return shape (5,)?",a:"squeeze eliminates all dimensions of length 1, leaving only the dimension of length 5."}].map(r=>e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsx("p",{className:"text-xs font-semibold text-slate-200",children:r.q}),e.jsx("div",{children:N===r.id?e.jsx("div",{className:"p-2.5 rounded bg-indigo-950/40 border border-indigo-700/50 text-xs text-indigo-200 mt-2",children:r.a}):e.jsx("button",{onClick:()=>A(r.id),className:"w-full py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded transition-all cursor-pointer border border-slate-700",children:"Reveal Answer"})})]},r.id))})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(M,{title:"NumPy Shape, Size, and Dimensions — Frequently Asked Questions",questions:ee})}),e.jsx("section",{className:"space-y-4",children:e.jsx(R,{content:J,title:"NumPy Array Shape, Size & Dimensions Quick Revision Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 5 Note",downloadFileName:"numpy_shape_size_dimensions_note.txt"})}),e.jsx(F,{note:"Whenever students like Abhronila, Swadeep, or Susmita encounter model fitting bugs in our Barrackpore laboratory, my first question is always: 'Did you print X.shape and y.shape?' Remember: Scikit-learn will never accept a 1D vector of shape (N,) as a feature matrix. Always convert it with .reshape(-1, 1) or np.expand_dims(x, axis=1) before training! — Sukanta Hui"})]})},Fe=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})),re=`"""\r
================================================================================\r
Topic 6 - Script 01: Array Reshaping Mechanics & The -1 Wildcard\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- .reshape(new_shape): Changing tensor geometry without moving memory\r
- The Total Element Count Invariance Rule (prod(shape_orig) == prod(shape_new))\r
- Using \`-1\` wildcard to automatically infer the remaining dimension\r
- Common ValueError: cannot reshape array of size N into shape (...)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_reshape_basics():\r
    print("=" * 65)\r
    print("1. RESHAPING 1D VECTOR TO 2D AND 3D")\r
    print("=" * 65)\r
\r
    # 1D array of 12 elements (e.g. 12 hourly sensor readings)\r
    readings = np.arange(1, 13)\r
    print("Original 1D Vector (shape (12,)):\\n", readings)\r
\r
    # Reshape to (3, 4) -> 3 rows, 4 columns\r
    grid_3x4 = readings.reshape(3, 4)\r
    print("\\nReshaped to (3, 4):\\n", grid_3x4)\r
\r
    # Reshape to (2, 2, 3) -> 2 blocks of 2 rows x 3 cols\r
    tensor_3d = readings.reshape(2, 2, 3)\r
    print("\\nReshaped to (2, 2, 3) 3D Tensor:\\n", tensor_3d)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. THE -1 WILDCARD (AUTOMATIC DIMENSION INFERENCE)")\r
    print("=" * 65)\r
    \r
    # 24 elements\r
    data = np.arange(24)\r
    print(f"Total elements: {data.size}")\r
\r
    # We want 4 columns, let NumPy infer the rows:\r
    inferred_rows = data.reshape(-1, 4)\r
    print(f"data.reshape(-1, 4) shape : {inferred_rows.shape} (NumPy calculated 6 rows)")\r
\r
    # We want 2 batches of 3 rows, let NumPy infer the columns:\r
    inferred_cols = data.reshape(2, 3, -1)\r
    print(f"data.reshape(2, 3, -1) shape: {inferred_cols.shape} (NumPy calculated 4 cols)")\r
\r
    # The Scikit-learn standard for 1 sample:\r
    single_sample = np.array([2.5, 80.0, 95.0]) # (3,)\r
    sample_matrix = single_sample.reshape(1, -1)\r
    print(f"single_sample.reshape(1, -1) shape: {sample_matrix.shape}")\r
\r
if __name__ == "__main__":\r
    demonstrate_reshape_basics()\r
`,ne=`"""\r
================================================================================\r
Topic 6 - Script 02: flatten() vs ravel() - Memory Allocation and Zero-Copy Views\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- .flatten(): Always allocates a new independent 1D array in RAM\r
- .ravel(): Returns a zero-copy 1D View whenever memory layout permits\r
- Base pointer inspection (.base) to verify memory sharing\r
- Mutation side-effects and performance benchmarking\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def compare_flatten_and_ravel():\r
    print("=" * 65)\r
    print("MEMORY VIEW vs NEW COPY: ravel() vs flatten()")\r
    print("=" * 65)\r
\r
    original = np.array([[10, 20, 30], [40, 50, 60]])\r
    print("Original 2D Array:\\n", original)\r
\r
    # Calling .ravel() vs .flatten()\r
    view_1d = original.ravel()\r
    copy_1d = original.flatten()\r
\r
    print("\\nMemory Base Inspection:")\r
    print("view_1d.base is original :", view_1d.base is original, "(Shares memory buffer!)")\r
    print("copy_1d.base is None     :", copy_1d.base is None, "(Allocated independent memory!)")\r
\r
    # Mutate the view\r
    print("\\n--- Mutating view_1d[0] = 999 ---")\r
    view_1d[0] = 999\r
    print("Original array [0,0] is now:", original[0, 0], "<- MUTATED IN-PLACE!")\r
\r
    # Mutate the flatten copy\r
    print("\\n--- Mutating copy_1d[1] = 888 ---")\r
    copy_1d[1] = 888\r
    print("Original array [0,1] is still:", original[0, 1], "<- UNCHANGED (Safe copy)")\r
\r
    print("\\n[PERFORMANCE TAKEAWAY]:")\r
    print("Use .ravel() for high-performance zero-copy pipelines when you won't mutate data.")\r
    print("Use .flatten() or .ravel().copy() when you need a defensive independent copy.")\r
\r
if __name__ == "__main__":\r
    compare_flatten_and_ravel()\r
`,ie=`"""\r
================================================================================\r
Topic 6 - Script 03: Matrix Transpose (.T) and Multidimensional Axis Permutations\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- 2D Matrix Transposition with .T / np.transpose()\r
- Swapping arbitrary axes with np.swapaxes() and np.transpose(axes=(...))\r
- Converting Computer Vision image batches: Channels-Last (NHWC) to Channels-First (NCHW)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_transpose_and_axes():\r
    print("=" * 65)\r
    print("1. 2D MATRIX TRANSPOSITION (X^T)")\r
    print("=" * 65)\r
\r
    # 3 students x 2 features (Study Hours, Attendance)\r
    X = np.array([\r
        [2.5, 80.0],\r
        [4.0, 90.0],\r
        [6.5, 95.0]\r
    ])\r
    print("Matrix X (Shape (3, 2)):\\n", X)\r
    print("\\nTranspose X.T (Shape (2, 3)):\\n", X.T)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. COMPUTER VISION: AXIS PERMUTATION (NHWC -> NCHW)")\r
    print("=" * 65)\r
    \r
    # TensorFlow format: (Batch=8, Height=224, Width=224, Channels=3)\r
    tf_batch = np.zeros((8, 224, 224, 3), dtype=np.float32)\r
    print("TensorFlow Format (NHWC) Shape:", tf_batch.shape)\r
\r
    # Convert to PyTorch format: (Batch=8, Channels=3, Height=224, Width=224)\r
    # Original axis indices: Batch=0, Height=1, Width=2, Channels=3\r
    # Desired order:         Batch=0, Channels=3, Height=1, Width=2\r
    torch_batch = np.transpose(tf_batch, axes=(0, 3, 1, 2))\r
    print("PyTorch Format (NCHW) Shape   :", torch_batch.shape)\r
\r
if __name__ == "__main__":\r
    demonstrate_transpose_and_axes()\r
`,oe=`"""\r
================================================================================\r
Topic 6 - Script 04: Flattening Image Batches for ML Classifiers\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Flattening 3D/4D image datasets for Logistic Regression and SVMs\r
- Reshaping (N_images, Height, Width) -> (N_images, Height * Width)\r
- Preserving the batch dimension with reshape(N, -1)\r
- Reconstructing 2D images from 1D flat feature vectors for visualization\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_image_flattening():\r
    print("=" * 65)\r
    print("ML PIPELINE: Flattening 28x28 MNIST Images into 2D Feature Matrix")\r
    print("=" * 65)\r
\r
    # 100 grayscale handwritten digits of 28x28 pixels\r
    n_samples = 100\r
    images_3d = np.random.randint(0, 256, size=(n_samples, 28, 28), dtype=np.uint8)\r
    print("Raw MNIST Dataset Shape:", images_3d.shape)\r
\r
    # Flatten each image while preserving the sample dimension: (100, 784)\r
    X_features = images_3d.reshape(n_samples, -1)\r
    print(f"Flattened Feature Matrix X Shape: {X_features.shape}")\r
    print(f"Each row is a 784-dimensional feature vector ready for LogisticRegression.fit(X, y)")\r
\r
    print("\\n" + "=" * 65)\r
    print("RECONSTRUCTING AN IMAGE FROM A FLAT 1D FEATURE ROW")\r
    print("=" * 65)\r
    # Extract student 0's flat feature vector (784,)\r
    first_row = X_features[0]\r
    print("Single row feature vector shape:", first_row.shape)\r
\r
    # Reconstruct 28x28 image grid for plotting / Matplotlib display\r
    reconstructed_image = first_row.reshape(28, 28)\r
    print("Reconstructed image grid shape :", reconstructed_image.shape)\r
    print("Verification: All pixels match :", np.array_equal(images_3d[0], reconstructed_image))\r
\r
if __name__ == "__main__":\r
    demonstrate_image_flattening()\r
`,le=`========================================================\r
NUMPY ESSENTIALS — TOPIC 6: RESHAPING ARRAYS\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9\r
========================================================\r
\r
WHAT IS RESHAPING?\r
------------------\r
Reshaping changes the dimensions (number of rows, columns, depths)\r
of an ndarray WITHOUT modifying or copying its underlying numeric data.\r
\r
THE SIZE INVARIANCE RULE:\r
-------------------------\r
The product of the new dimensions MUST exactly equal the array's total size.\r
  arr.size == new_rows × new_cols × ...\r
  12 elements → can reshape to (3,4), (4,3), (2,6), (6,2), (1,12), (2,2,3)\r
  12 elements → CANNOT reshape to (3,5) or (2,5) → throws ValueError!\r
\r
THE -1 WILDCARD (AUTOMATIC DIMENSION INFERENCE):\r
------------------------------------------------\r
You can pass -1 for EXACTLY ONE dimension in reshape().\r
NumPy calculates the missing dimension automatically:\r
  arr = np.arange(12)\r
  arr.reshape(-1, 1)  → shape (12, 1) [2D column vector for Scikit-learn]\r
  arr.reshape(1, -1)  → shape (1, 12) [2D row vector]\r
  arr.reshape(3, -1)  → shape (3, 4)  [12 / 3 = 4 columns]\r
  arr.reshape(-1, 6)  → shape (2, 6)  [12 / 6 = 2 rows]\r
\r
FLATTENING: ravel() vs flatten():\r
---------------------------------\r
To convert an N-dimensional array into a 1D vector:\r
  arr.ravel()   → Returns a zero-copy VIEW whenever possible (fast, RAM-safe)\r
  arr.flatten() → ALWAYS allocates a brand new COPY in RAM\r
\r
TRANSPOSE: arr.T:\r
-----------------\r
Swaps the axes of an array:\r
  mat = np.zeros((3, 4))\r
  mat.T → shape (4, 3)\r
  Transposition is an instantaneous O(1) metadata view (swaps strides).\r
\r
RESHAPING IN MACHINE LEARNING:\r
------------------------------\r
1. Flattening MNIST Images: (Batch, 28, 28) → (Batch, 784) for Dense Layers\r
2. Single-Feature Regression: (N,) → (N, 1) via .reshape(-1, 1)\r
3. Reconstructing Images from Flat Vectors: (784,) → (28, 28)\r
4. CNN Channel Transposition: (Batch, H, W, C) → (Batch, C, H, W) via np.transpose\r
\r
QUICK REVISION CHECKLIST:\r
  □ .reshape() changes shape without copying data when contiguous\r
  □ Product of new shape MUST equal arr.size\r
  □ -1 tells NumPy to infer that dimension size automatically\r
  □ .ravel() returns view; .flatten() returns copy\r
  □ arr.T transposes matrix instantly by swapping strides\r
  □ Always reshape single features to (N, 1) before model.fit()\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,H=[{id:1,question:"What is array reshaping in NumPy and does it copy underlying data?",options:["It reallocates memory and creates a completely new copy of all elements","It changes the number of dimensions/axes and shape tuple without altering or copying elements in memory whenever possible (returns a view)","It permanently deletes elements that do not fit into the target shape","It only converts floating point arrays into integer arrays"],correctAnswer:1,explanation:"Reshaping gives a new shape to an array without changing its data. Because NumPy ndarrays store continuous data blocks in RAM with strides, .reshape() simply creates a new metadata header with updated strides and shape pointing to the same data buffer (returning a view) whenever the memory layout is contiguous."},{id:2,question:"What is the fundamental Size Invariance Rule when reshaping an ndarray?",options:["The new number of rows must always be greater than the number of columns","The product of the new dimension sizes must exactly equal the total number of elements in the original array (arr.size)","The new array must always have fewer dimensions than the original array","The total memory size in bytes must double after every reshape"],correctAnswer:1,explanation:"The total number of elements in the reshaped array must remain identical to the original array. For instance, an array with 12 elements can be reshaped to (3, 4), (2, 6), (12, 1), (2, 2, 3), or (1, 12) because the product of dimensions is always 12."},{id:3,question:"What error is raised if you attempt arr = np.arange(12); arr.reshape(3, 5)?",options:["IndexError: index out of bounds","TypeError: invalid dimension types","ValueError: cannot reshape array of size 12 into shape (3,5)","DimError: dimension mismatch"],correctAnswer:2,explanation:"NumPy raises a ValueError because 3 * 5 = 15 elements are required, but the input array only has 12 elements. NumPy will not pad arrays with zeros or discard elements during a standard .reshape() call."},{id:4,question:"What special meaning does the value -1 have when passed as a dimension to .reshape()?",options:["It reverses the elements along that axis","It tells NumPy to infer/calculate that dimension size automatically from array size and remaining dimensions","It drops that dimension entirely","It inserts negative infinity into missing cells"],correctAnswer:1,explanation:"When you specify -1 for a dimension in .reshape(), NumPy computes the missing dimension automatically by dividing arr.size by the product of all other specified dimensions. For example, arr_12.reshape(3, -1) results in shape (3, 4) since 12 / 3 = 4."},{id:5,question:"How many -1 dimensions can you specify in a single .reshape() call?",options:["Only one dimension can be -1","Up to two dimensions can be -1","All dimensions can be -1","As many as the ndim of the target array"],correctAnswer:0,explanation:"You can pass -1 for at most ONE dimension in reshape. If you pass multiple -1 values (e.g. arr.reshape(-1, -1)), NumPy raises ValueError: can only specify one unknown dimension because it would be mathematically ambiguous."},{id:6,question:"Why does Scikit-learn require arr.reshape(-1, 1) when training on a single feature vector x?",options:["Scikit-learn requires all numbers to be positive","Scikit-learn models expect input feature matrix X to be a 2D array of shape (n_samples, n_features)","Scikit-learn converts all 1D arrays to Python dictionaries","Scikit-learn requires arrays to be stored in Fortran column-major order"],correctAnswer:1,explanation:"In Scikit-learn, the feature matrix X must be 2D with shape (n_samples, n_features). A 1D vector of shape (N,) has ndim=1 and no feature column axis. Calling .reshape(-1, 1) turns it into (N, 1) where N samples each have 1 feature."},{id:7,question:"What is the critical difference between arr.ravel() and arr.flatten()?",options:["ravel() always copies data, whereas flatten() always returns a view","ravel() returns a zero-copy view whenever possible, while flatten() always allocates a brand new deep copy in memory","flatten() works only on 2D arrays, while ravel() works only on 3D arrays","ravel() sorts the array elements in ascending order while flattening"],correctAnswer:1,explanation:"arr.ravel() returns a contiguous 1D flattened view of the array sharing the underlying memory buffer whenever possible (making it fast and memory efficient). arr.flatten() always allocates a new 1D ndarray copy in RAM. Modifying a ravel() view alters the original array!"},{id:8,question:"How can you programmatically verify whether reshaped_arr shares memory with original_arr?",options:["Check `reshaped_arr.base is original_arr`","Check `reshaped_arr == original_arr`","Check `reshaped_arr.ndim == original_arr.ndim`","Check `reshaped_arr.dtype == original_arr.dtype`"],correctAnswer:0,explanation:"The `.base` attribute of an ndarray points to the memory owner object if the array is a view. If `reshaped_arr.base is original_arr` evaluates to True, it is a zero-copy view sharing the exact same memory buffer."},{id:9,question:"What does the `.T` attribute do on a 2D NumPy array mat?",options:["It tests whether all elements are True","It transposes the array by swapping its rows and columns (swapping axis 0 and axis 1)","It translates all numbers from English to Hindi","It terminates the active memory allocation"],correctAnswer:1,explanation:"For a 2D matrix, mat.T transposes the array by reversing the axes (swapping rows into columns and vice versa). If mat has shape (3, 4), mat.T will have shape (4, 3). In NumPy, this is an instantaneous O(1) operation because it just swaps the strides."},{id:10,question:"What does arr.T return when arr is a 1D vector of shape (5,)?",options:["A 2D column vector of shape (5, 1)","The exact same 1D array of shape (5,) unchanged","A 2D row vector of shape (1, 5)","A reversed 1D array"],correctAnswer:1,explanation:"Transposing a 1D array with .T does nothing! Since a 1D array has only 1 axis, reversing its axes tuple (5,) still results in (5,). To convert a 1D vector to a 2D column matrix, you must explicitly use arr.reshape(-1, 1) or arr[:, np.newaxis]."},{id:11,question:"When processing a batch of 100 grayscale MNIST images of shape (100, 28, 28) for an MLP Dense layer, which reshape call is standard?",options:["images.reshape(100, -1) which results in shape (100, 784)","images.reshape(-1, 28, 28, 1)","images.reshape(28, 28, 100)","images.reshape(784)"],correctAnswer:0,explanation:"Dense / Fully-Connected layers in neural networks expect a 2D matrix of shape (Batch_Size, Features). For 28x28 images, 28 * 28 = 784 features per sample. Calling images.reshape(100, -1) flattens each image individually, yielding shape (100, 784)."},{id:12,question:"What does `np.transpose(img_batch, (0, 3, 1, 2))` do to a tensor of shape (32, 224, 224, 3)?",options:["Flattens all pixels into a 1D vector","Permutes axes from TensorFlow format (NHWC: Batch, Height, Width, Channels) to PyTorch format (NCHW: Batch, Channels, Height, Width)","Rotates the image 90 degrees clockwise","Multiplies all RGB values by 32"],correctAnswer:1,explanation:"np.transpose with an axis permutation tuple reorders the dimensions. (0, 3, 1, 2) maps Axis 0 (Batch) -> 0, Axis 3 (Channels) -> 1, Axis 1 (Height) -> 2, and Axis 2 (Width) -> 3. The shape transforms from (32, 224, 224, 3) to (32, 3, 224, 224)."},{id:13,question:"What is the difference between order='C' (Row-Major) and order='F' (Column-Major) in .reshape()?",options:["order='C' is only used in China, order='F' in France","order='C' reads/writes elements along the last axis first (row by row, C-style), while order='F' reads/writes along the first axis first (column by column, Fortran-style)","order='C' sorts elements alphabetically, while order='F' sorts numerically","order='C' uses 8-bit integers, while order='F' uses 64-bit floats"],correctAnswer:1,explanation:"In C-order (default), consecutive elements in memory are placed along the rows (the last index changes fastest: [0,0], [0,1], [0,2]...). In Fortran-order (order='F'), elements are placed down columns first ([0,0], [1,0], [2,0]...). Machine Learning in Python almost universally uses C-order."},{id:14,question:"If `a = np.arange(6)` and `b = a.reshape(2, 3)`, what happens if you execute `b[0, 0] = 99`?",options:["Only `b` changes; `a` remains `[0, 1, 2, 3, 4, 5]`","`a[0]` also becomes 99 because `b` is a view sharing memory with `a`","A TypeError is raised because reshaped arrays are read-only","Both arrays are reset to zeros"],correctAnswer:1,explanation:"Because `b` is a view on the contiguous memory of `a`, mutating elements through `b` directly modifies the shared memory buffer. Thus, `a[0]` also becomes 99."},{id:15,question:"How does `np.reshape()` differ from `np.resize()`?",options:["They are identical aliases for each other","`np.reshape()` strictly preserves total element count and raises ValueError if size differs, whereas `np.resize()` pads with repeated copies or truncates data to fit the target shape","`np.resize()` only works on image files","`np.reshape()` can only make arrays smaller"],correctAnswer:1,explanation:"`reshape()` enforces strict size invariance (product of new dims == arr.size). In contrast, `np.resize()` will truncate elements if the new size is smaller, or repeat elements of the array until the target size is filled if larger. In ML pipelines, `reshape` is preferred to avoid accidental data corruption."},{id:16,question:"What does `arr[:, np.newaxis]` or `arr[:, None]` do to a 1D array of shape (N,)?",options:["Deletes all elements in the array","Inserts a new axis of length 1 at position 1, converting (N,) to a 2D column vector of shape (N, 1)","Replaces all values with None","Duplicates the array N times"],correctAnswer:1,explanation:"Indexing with `np.newaxis` (or `None`) introduces a new singleton axis of dimension 1 at that position. `arr[:, np.newaxis]` transforms shape (N,) into (N, 1), functioning identically to `arr.reshape(-1, 1)`."},{id:17,question:"What does `np.squeeze()` do to an array?",options:["Compresses the array using gzip algorithm","Removes all single-dimensional (length 1) entries from the shape of an array","Reduces floating point precision from float64 to float16","Divides all elements by the array size"],correctAnswer:1,explanation:"`np.squeeze()` strips all singleton dimensions (where dimension length is 1). For example, an array with shape (1, 28, 28, 1) passed to `np.squeeze()` becomes shape (28, 28)."},{id:18,question:"What happens when you reshape a non-contiguous array (e.g. after a strided slicing step `arr[::2]`)?",options:["NumPy always crashes with a Segmentation Fault","NumPy automatically allocates a new contiguous copy in RAM to create the requested shape","NumPy returns an array filled with NaNs","NumPy forces the array into Fortran order without notice"],correctAnswer:1,explanation:"If an array is non-contiguous in RAM (e.g. after taking step slices like `arr[::2]`), NumPy cannot represent the new shape simply by altering strides over the original buffer. It silently allocates a new contiguous memory copy and returns that reshaped copy."},{id:19,question:"How do you reshape a flat 1D vector of 784 pixels back into a 2D grayscale image of 28x28?",options:["flat_vec.reshape(28, 28)","flat_vec.transpose(28, 28)","flat_vec.ravel(28, 28)","np.expand_dims(flat_vec, 28)"],correctAnswer:0,explanation:"Calling `flat_vec.reshape(28, 28)` reconstructs the 2D matrix structure from the 784 flat sequential pixel intensities in standard C-order (row-by-row)."},{id:20,question:"When Swadeep creates a student marks matrix of 5 students across 3 subjects `marks = np.arange(15).reshape(5, 3)`, what is `marks.shape` and `marks.ndim`?",options:["shape is (15,) and ndim is 1","shape is (5, 3) and ndim is 2","shape is (3, 5) and ndim is 2","shape is (5, 3, 1) and ndim is 3"],correctAnswer:1,explanation:"The reshaped array `marks` has 5 rows (students) and 3 columns (subjects). Its shape tuple is (5, 3) and its number of axes (ndim) is 2."},{id:21,question:"What is the result of `np.arange(24).reshape(2, 3, 4).shape`?",options:["(24,)","(2, 3, 4)","(6, 4)","(2, 12)"],correctAnswer:1,explanation:"2 * 3 * 4 = 24 elements. The resulting 3D tensor has shape (2, 3, 4) with 2 batches/slices, 3 rows per slice, and 4 columns per row."},{id:22,question:"Why is reshaping preferred over creating new arrays inside an ML data loading loop?",options:["Reshaping is zero-copy in O(1) time without RAM allocations, avoiding garbage collection overhead and memory fragmentation","Reshaping automatically normalizes numbers between 0 and 1","Reshaping automatically uses CUDA GPUs","Reshaping compresses data on SSDs"],correctAnswer:0,explanation:"Because .reshape() creates a lightweight metadata view over existing memory buffers in O(1) constant time, it doesn't duplicate gigabytes of dataset tensors in RAM during batch generation."},{id:23,question:"If an RGB color image has shape (1080, 1920, 3), how do you reshape it into a 2D matrix of pixels for K-Means color clustering?",options:["img.reshape(-1, 3)","img.reshape(3, -1)","img.ravel()","img.T"],correctAnswer:0,explanation:"Calling `img.reshape(-1, 3)` collapses the Height and Width axes into a single dimension of 1080 * 1920 = 2,073,600 pixels while keeping the 3 RGB color channels intact, producing shape (2073600, 3)."},{id:24,question:"Can an array of shape (2, 3) be reshaped to (1, 6, 1, 1)?",options:["No, arrays cannot have more than 2 dimensions","Yes, because 1 * 6 * 1 * 1 = 6 == 2 * 3 = 6","No, singleton dimensions are forbidden in NumPy","Only if all elements are zeros"],correctAnswer:1,explanation:"Yes, as long as the product of the target dimensions (1 * 6 * 1 * 1 = 6) equals the total element count (6), any valid shape tuple with any number of singleton dimensions is legal."},{id:25,question:"What is Sukanta Hui's golden rule for preparing input features before calling `model.fit(X, y)` in Scikit-learn?",options:["Always leave X as a 1D Python list","Always ensure X is a 2D array of shape (N_samples, N_features) using `X.reshape(-1, 1)` for single features","Always transpose X so features are rows and samples are columns","Always convert X to float16 to save space"],correctAnswer:1,explanation:"Scikit-learn expects feature matrix X to be strictly 2D with shape (n_samples, n_features). If you have a single feature vector of shape (N,), always transform it using `X.reshape(-1, 1)` before fitting."}],B=[{id:"part1",fileName:"01_reshape_and_negative_one_wildcard.py",title:"1. Reshaping & -1 Wildcard Mechanics",badge:"Reshape & -1",code:re,summary:"Demonstrates 1D to 2D/3D transformations, total element count conservation, and using -1 for automatic dimension solving."},{id:"part2",fileName:"02_flatten_vs_ravel_and_views.py",title:"2. ravel() vs flatten() & Zero-Copy Views",badge:"ravel vs flatten",code:ne,summary:"Explores memory base pointers (.base), in-place mutation side-effects, and performance differences between views and deep copies."},{id:"part3",fileName:"03_transpose_and_axis_swapping.py",title:"3. Transposition & CV Axis Permutations",badge:"Transpose & Axes",code:ie,summary:"Covers 2D matrix transposition and multi-axis permutations converting TensorFlow (NHWC) format to PyTorch (NCHW) format."},{id:"part4",fileName:"04_ml_flattening_image_batches.py",title:"4. ML Image Batch Flattening & Reconstruction",badge:"ML Image Prep",code:oe,summary:"Flattens 28x28 MNIST images into (N, 784) feature matrices for classifiers and reconstructs 2D images back from flat feature rows."}],O=[{id:"flat",label:"1D Vector (12,)",shape:[12],rows:1,cols:12,desc:"Single contiguous flat sequence of 12 elements. ndim = 1.",badge:"border-blue-500/40 bg-blue-500/10 text-blue-300",layout:[[0,1,2,3,4,5,6,7,8,9,10,11]]},{id:"3x4",label:"2D Matrix (3, 4)",shape:[3,4],rows:3,cols:4,desc:"3 rows × 4 columns. Row-major (C-order) filling.",badge:"border-emerald-500/40 bg-emerald-500/10 text-emerald-300",layout:[[0,1,2,3],[4,5,6,7],[8,9,10,11]]},{id:"4x3",label:"2D Matrix (4, 3)",shape:[4,3],rows:4,cols:3,desc:"4 rows × 3 columns. Common for 4 samples with 3 features each.",badge:"border-cyan-500/40 bg-cyan-500/10 text-cyan-300",layout:[[0,1,2],[3,4,5],[6,7,8],[9,10,11]]},{id:"2x6",label:"2D Matrix (2, 6)",shape:[2,6],rows:2,cols:6,desc:"2 batches/semesters × 6 student marks.",badge:"border-purple-500/40 bg-purple-500/10 text-purple-300",layout:[[0,1,2,3,4,5],[6,7,8,9,10,11]]},{id:"col_12x1",label:"Column Vector (12, 1)",shape:[12,1],rows:12,cols:1,desc:"12 samples × 1 single feature for Scikit-learn regression (.reshape(-1, 1)).",badge:"border-amber-500/40 bg-amber-500/10 text-amber-300",layout:[[0],[1],[2],[3],[4],[5],[6],[7],[8],[9],[10],[11]]},{id:"3d_2x2x3",label:"3D Tensor (2, 2, 3)",shape:[2,2,3],rows:2,cols:6,desc:"2 batches, each containing a (2, 3) matrix.",badge:"border-rose-500/40 bg-rose-500/10 text-rose-300",layout:[[0,1,2,3,4,5],[6,7,8,9,10,11]],is3D:!0}],de=[{method:"arr.ravel()",returnType:"Zero-Copy View (whenever possible)",memory:"O(1) memory overhead; shares same RAM buffer with parent",mutation:"Modifying elements in view WILL mutate the original parent array!",speed:"Blazing fast — no memory allocation or byte copying",useCase:"Data pipelines, loss calculations, high-throughput model training",badge:"border-emerald-500/40 bg-emerald-500/10 text-emerald-300"},{method:"arr.flatten()",returnType:"Deep Copy (always)",memory:"O(N) memory allocation; creates independent duplicate buffer in RAM",mutation:"Completely safe — modifying copy does NOT affect original array",speed:"Slower for large tensors due to RAM allocation and memcpy",useCase:"When you need an isolated 1D copy to modify without altering original dataset",badge:"border-blue-500/40 bg-blue-500/10 text-blue-300"},{method:"arr.reshape(-1)",returnType:"Zero-Copy View (if contiguous)",memory:"O(1) memory overhead; creates new shape metadata",mutation:"Shares memory if contiguous — mutations alter parent array",speed:"Blazing fast equivalent to ravel()",useCase:"Standard syntax in modern deep learning workflows (PyTorch / NumPy)",badge:"border-purple-500/40 bg-purple-500/10 text-purple-300"}],ce=()=>{const[o,T]=l.useState("overview"),[N,A]=l.useState("3x4"),[b,m]=l.useState(null),[g,x]=l.useState("part1"),w=B.find(s=>s.id===g)||B[0],[d,y]=l.useState(24),[h,r]=l.useState("4"),[i,S]=l.useState("6"),[_,a]=l.useState(""),p=(()=>{const s=h.trim()==="-1"?-1:parseInt(h,10),c=i.trim()==="-1"?-1:i.trim()===""?null:parseInt(i,10),C=_.trim()==="-1"?-1:_.trim()===""?null:parseInt(_,10),v=[s,c,C].filter(f=>f!==null&&!isNaN(f)),t=v.filter(f=>f===-1).length;if(t>1)return{valid:!1,error:"ValueError: can only specify one unknown dimension (-1)"};if(v.some(f=>f!==-1&&f<=0))return{valid:!1,error:"Dimensions must be positive integers (or -1)."};if(t===1){const f=v.filter(D=>D!==-1).reduce((D,$)=>D*$,1);if(f===0||d%f!==0)return{valid:!1,error:`ValueError: total size ${d} is not divisible by ${f}`};const I=d/f,z=v.map(D=>D===-1?I:D);return{valid:!0,shape:`(${z.join(", ")})`,ndim:z.length,inferredNote:`Inferred -1 as ${I} (${d} / ${f})`}}const n=v.reduce((f,I)=>f*I,1);return n!==d?{valid:!1,error:`ValueError: cannot reshape array of size ${d} into shape (${v.join(", ")}) [product = ${n}]`}:{valid:!0,shape:`(${v.join(", ")})`,ndim:v.length,inferredNote:`Exact match: product ${n} == size ${d}`}})(),j=O.find(s=>s.id===N)||O[1];return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 6"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"🔄 Reshaping Arrays"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:".reshape() • .ravel() • .flatten() • .T"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering dimension manipulation, zero-copy views, wildcard inferences, matrix transpositions, and ML tensor flattening."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"overview",label:"🌟 Visual Playground",icon:"📐"},{id:"syntax_rules",label:"📏 Invariance & -1 Wildcard",icon:"⚡"},{id:"ravel_vs_flatten",label:"⚡ Ravel vs Flatten (Views)",icon:"🧬"},{id:"transpose_ops",label:"🔄 Transpose & Axes Permutation",icon:"🔁"},{id:"ml_use_cases",label:"🤖 ML & Deep Learning Reshaping",icon:"🧠"}].map(s=>e.jsxs("button",{onClick:()=>T(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${o===s.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:s.icon}),e.jsx("span",{children:s.label})]},s.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[o==="overview"&&e.jsxs("section",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🎮 Interactive 12-Element Reshape Playground"})}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Select a preset shape below to visualize how 12 student test marks in Barrackpore rearrange without copying memory."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:O.map(s=>e.jsx("button",{onClick:()=>A(s.id),className:`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${N===s.id?"bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md scale-105":"bg-slate-900/60 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:s.label},s.id))})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:`px-2.5 py-1 rounded-md text-xs font-bold border ${j.badge}`,children:["Shape: (",j.shape.join(", "),")"]}),e.jsxs("span",{className:"text-xs text-slate-400",children:["ndim: ",e.jsx("strong",{className:"text-white",children:j.shape.length})," • total elements:"," ",e.jsx("strong",{className:"text-emerald-400",children:"12"})]})]}),e.jsxs("code",{className:"text-xs bg-slate-900 px-3 py-1 rounded border border-slate-700 font-mono text-emerald-300",children:["arr = np.arange(12).reshape(",j.shape.join(", "),")"]})]}),e.jsx("p",{className:"text-xs text-slate-300 mt-2",children:j.desc})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center min-h-[220px]",children:[e.jsx("div",{className:"text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4",children:"Memory Buffer Layout: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]"}),e.jsx("div",{className:"flex flex-col gap-2 w-full max-w-2xl",children:j.layout.map((s,c)=>e.jsxs("div",{className:"flex gap-2 justify-center",children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-500 self-center w-8 text-right",children:["r",c,":"]}),s.map((C,v)=>e.jsxs("div",{className:"flex-1 max-w-[64px] h-10 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-300 font-mono font-bold text-sm shadow transition-transform hover:scale-110 hover:border-emerald-400",children:[e.jsx("span",{children:C}),e.jsxs("span",{className:"text-[8px] text-slate-400 font-normal",children:["[",c,",",v,"]"]})]},v))]},c))})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-800/30 border border-slate-700/50 rounded-xl p-4",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2 mb-1",children:e.jsx("span",{children:"⚡ Zero-Copy Views"})}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Reshaping alters the array metadata (shape & strides) in O(1) time without reallocating or copying data buffer in RAM."})]}),e.jsxs("div",{className:"bg-slate-800/30 border border-slate-700/50 rounded-xl p-4",children:[e.jsx("h3",{className:"text-sm font-bold text-blue-400 flex items-center gap-2 mb-1",children:e.jsx("span",{children:"📏 Size Invariance"})}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["The product of the new shape dimensions MUST strictly match the original total size (",e.jsx("code",{className:"text-white",children:"arr.size"}),")."]})]}),e.jsxs("div",{className:"bg-slate-800/30 border border-slate-700/50 rounded-xl p-4",children:[e.jsx("h3",{className:"text-sm font-bold text-purple-400 flex items-center gap-2 mb-1",children:e.jsx("span",{children:"🎯 The -1 Wildcard"})}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Passing ",e.jsx("code",{className:"text-purple-300",children:"-1"})," lets NumPy deduce the remaining dimension automatically. Only ONE -1 is allowed!"]})]})]})]}),o==="syntax_rules"&&e.jsxs("section",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧮 Live Reshape Validation & -1 Inferrer Calculator"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["Enter your total array size and target dimensions to test if NumPy accepts your reshape or throws a ",e.jsx("code",{className:"text-rose-400",children:"ValueError"}),"."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 mb-6",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Original Total Size (",e.jsx("code",{className:"text-white",children:"arr.size"}),"):"]}),e.jsx("input",{type:"number",value:d,onChange:s=>y(Math.max(1,parseInt(s.target.value,10)||1)),className:"w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-emerald-400 font-mono focus:border-emerald-500 focus:outline-none"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:"Dimension 1 (or -1):"}),e.jsx("input",{type:"text",value:h,onChange:s=>r(s.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-emerald-500 focus:outline-none",placeholder:"e.g. 4 or -1"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:"Dimension 2 (or -1, optional):"}),e.jsx("input",{type:"text",value:i,onChange:s=>S(s.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-emerald-500 focus:outline-none",placeholder:"e.g. 6 or -1"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:"Dimension 3 (optional):"}),e.jsx("input",{type:"text",value:_,onChange:s=>a(s.target.value),className:"w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-emerald-500 focus:outline-none",placeholder:"e.g. 2 (leave blank if 2D)"})]})]}),e.jsxs("div",{className:`p-5 rounded-xl border ${p.valid?"bg-emerald-950/30 border-emerald-500/50 text-emerald-200":"bg-rose-950/30 border-rose-500/50 text-rose-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider",children:p.valid?"✅ Reshape Succeeded":"❌ Reshape Failed"}),e.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700",children:["Input Size: ",d," elements"]})]}),p.valid?e.jsxs("div",{className:"space-y-2",children:[e.jsxs("p",{className:"text-lg font-mono font-bold text-white",children:["Target Shape: ",e.jsx("span",{className:"text-emerald-400",children:p.shape})," (ndim = ",p.ndim,")"]}),e.jsx("p",{className:"text-xs text-emerald-300/80",children:p.inferredNote}),e.jsx("div",{className:"mt-3 text-xs bg-slate-900/80 p-3 rounded font-mono text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["arr = np.arange(",d,")",e.jsx("br",{}),"reshaped = arr.reshape(",p.shape.slice(1,-1),")",e.jsx("br",{}),"print(reshaped.shape) # Output: ",p.shape]})})]}):e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"text-sm font-mono text-rose-300 font-semibold",children:p.error}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Rule: All non-negative dimensions multiplied together must divide evenly into ",d,", and at most one dimension can be -1."]})]})]})]}),e.jsxs("div",{className:"bg-slate-800/30 border border-slate-700/50 rounded-xl p-5",children:[e.jsx("h3",{className:"text-base font-bold text-white mb-3 flex items-center gap-2",children:e.jsx("span",{children:"📚 4 Golden Rules of NumPy Reshaping"})}),e.jsxs("div",{className:"space-y-3 text-xs text-slate-300",children:[e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-emerald-400",children:"1."}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Strict Size Equality:"})," The element count cannot grow or shrink. For an array of 24 elements, valid shapes include (24,), (1, 24), (24, 1), (2, 12), (3, 8), (4, 6), (2, 3, 4), (2, 2, 2, 3)."]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"2."}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Single -1 Wildcard:"})," You can leave one axis as ",e.jsx("code",{className:"text-blue-300",children:"-1"}),". NumPy computes ",e.jsx("code",{className:"text-white",children:"missing_dim = total_size / product(other_dims)"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-purple-400",children:"3."}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Memory Contiguity:"})," If the original array is contiguous in C-order, .reshape() returns a view in O(1) time. If it is non-contiguous (e.g. from sliced steps), it creates a new copy."]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-bold text-amber-400",children:"4."}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Reshape vs Resize:"})," Never confuse ",e.jsx("code",{className:"text-amber-300",children:"arr.reshape()"})," (safe, invariant) with ",e.jsx("code",{className:"text-amber-300",children:"np.resize()"})," (pads with repeated copies or truncates data)."]})]})]})]})]}),o==="ravel_vs_flatten"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧬 ravel() vs flatten() vs reshape(-1): Memory & Performance Deep Dive"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Understand the critical distinction between zero-copy views and deep memory copies when collapsing multidimensional arrays to 1D vectors."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 mb-6",children:de.map((s,c)=>e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("code",{className:"text-sm font-mono font-bold text-white bg-slate-800 px-2 py-1 rounded",children:s.method}),e.jsx("span",{className:`text-[10px] font-bold px-2 py-0.5 rounded border ${s.badge}`,children:s.returnType})]}),e.jsxs("div",{className:"space-y-2 text-xs text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-slate-400",children:"Memory:"})," ",s.memory]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-slate-400",children:"Mutation Effect:"})," ",s.mutation]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-slate-400",children:"Execution Speed:"})," ",s.speed]})]})]}),e.jsx("div",{className:"mt-4 pt-3 border-t border-slate-800",children:e.jsxs("span",{className:"text-[11px] text-emerald-400 font-semibold",children:["Best For: ",s.useCase]})})]},c))}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5",children:[e.jsx("h3",{className:"text-sm font-bold text-white mb-3 flex items-center gap-2",children:e.jsx("span",{children:"🔬 Memory Mutation Proof (Python Base Pointer Check)"})}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg font-mono text-xs text-slate-300 border border-slate-800 space-y-2",children:[e.jsx("p",{className:"text-slate-500",children:"# 1. Create a 2x3 matrix of student scores"}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"orig"})," = np.array([[10, 20, 30], [40, 50, 60]])"]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-emerald-400",children:"r_view"})," = orig.",e.jsx("span",{className:"text-emerald-300",children:"ravel()"})," ",e.jsx("span",{className:"text-slate-500",children:"# Zero-copy view"})]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"f_copy"})," = orig.",e.jsx("span",{className:"text-blue-300",children:"flatten()"})," ",e.jsx("span",{className:"text-slate-500",children:"# Deep copy in RAM"})]}),e.jsx("p",{className:"pt-2 text-slate-500",children:"# 2. Check base memory owners"}),e.jsxs("p",{children:["print(r_view.base is orig) ",e.jsx("span",{className:"text-emerald-400",children:"# True (Shares memory buffer)"})]}),e.jsxs("p",{children:["print(f_copy.base is orig) ",e.jsx("span",{className:"text-rose-400",children:"# False (Owns independent memory)"})]}),e.jsx("p",{className:"pt-2 text-slate-500",children:"# 3. Mutate view and copy"}),e.jsxs("p",{children:["r_view[0] = 999 ",e.jsx("span",{className:"text-emerald-400",children:"# Modifies orig[0, 0] to 999!"})]}),e.jsxs("p",{children:["f_copy[1] = 888 ",e.jsx("span",{className:"text-blue-400",children:"# orig[0, 1] remains 20 (Untouched)"})]})]})]})]})}),o==="transpose_ops"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🔄 Transposition (.T) & Multi-Axis Permutation (np.transpose)"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Understand how swapping rows and columns works in O(1) constant time, and how deep learning pipelines convert image tensor layouts."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400",children:["2D Matrix Transpose (",e.jsx("code",{className:"text-white",children:"mat.T"}),")"]}),e.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",children:"(Rows, Cols) → (Cols, Rows)"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Swaps axis 0 and axis 1. If ",e.jsx("code",{className:"text-white",children:"mat.shape == (3, 4)"}),", then ",e.jsx("code",{className:"text-emerald-400",children:"mat.T.shape == (4, 3)"}),"."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["X = np.array([[1, 2, 3], [4, 5, 6]]) # shape (2, 3)",e.jsx("br",{}),"X_T = X.T # shape (3, 2)",e.jsx("br",{}),e.jsx("br",{}),"# X_T is:",e.jsx("br",{}),"# [[1, 4],",e.jsx("br",{}),"#  [2, 5],",e.jsx("br",{}),"#  [3, 6]]"]})}),e.jsxs("div",{className:"p-3 bg-amber-500/10 border border-amber-500/30 rounded text-xs text-amber-200",children:["⚠️ ",e.jsx("strong",{children:"Gotcha for 1D Vectors:"})," If ",e.jsx("code",{className:"text-white",children:"v = np.array([1, 2, 3])"})," (shape ",e.jsx("code",{className:"text-white",children:"(3,)"}),"), then ",e.jsx("code",{className:"text-white",children:"v.T"})," does NOTHING! Shape remains ",e.jsx("code",{className:"text-white",children:"(3,)"}),". Use ",e.jsx("code",{className:"text-white",children:"v.reshape(-1, 1)"})," instead."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-base font-bold text-purple-400",children:"DL Channel Swapping (NHWC ↔ NCHW)"}),e.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30",children:"np.transpose(arr, axes)"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["TensorFlow stores images as ",e.jsx("strong",{children:"NHWC"})," (Batch, Height, Width, Channels), while PyTorch requires ",e.jsx("strong",{children:"NCHW"})," (Batch, Channels, Height, Width)."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# TensorFlow batch of 32 images (32, 224, 224, 3)",e.jsx("br",{}),"tf_images = np.zeros((32, 224, 224, 3))",e.jsx("br",{}),e.jsx("br",{}),"# Permute axes to PyTorch format (0, 3, 1, 2)",e.jsx("br",{}),"torch_images = np.transpose(tf_images, (0, 3, 1, 2))",e.jsx("br",{}),"print(torch_images.shape) # (32, 3, 224, 224)"]})}),e.jsxs("div",{className:"p-3 bg-blue-500/10 border border-blue-500/30 rounded text-xs text-blue-200",children:["💡 ",e.jsx("strong",{children:"Stride Magic:"})," Transposition simply swaps stride multipliers in the metadata header, executing in instantaneous O(1) time without moving image pixels in RAM."]})]})]})]})}),o==="ml_use_cases"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🤖 Real-World Machine Learning Reshaping Scenarios"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Three indispensable reshaping patterns that every Machine Learning engineer in Kolkata and Barrackpore uses daily."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"text-xl",children:"🖼️"}),e.jsx("h3",{className:"text-sm font-bold text-emerald-400",children:"MNIST Image Flattening"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Dense / Multi-Layer Perceptron (MLP) layers cannot ingest 2D pixel grids directly. They require a flat 1D vector of features per image."}),e.jsx("div",{className:"mt-3 bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# 60,000 images of 28x28",e.jsx("br",{}),"X_train = load_mnist() # (60000, 28, 28)",e.jsx("br",{}),e.jsx("br",{}),"# Flatten to 784 features",e.jsx("br",{}),"X_flat = X_train.reshape(60000, -1)",e.jsx("br",{}),"print(X_flat.shape) # (60000, 784)"]})})]}),e.jsx("span",{className:"text-[10px] text-slate-400 font-mono",children:"(Batch, 28, 28) → (Batch, 784)"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"text-xl",children:"📈"}),e.jsx("h3",{className:"text-sm font-bold text-blue-400",children:"Single Feature Regression"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Scikit-learn requires 2D matrices ",e.jsx("code",{className:"text-white",children:"(n_samples, n_features)"}),". Passing a 1D vector of shape ",e.jsx("code",{className:"text-white",children:"(N,)"})," throws a ValueError."]}),e.jsx("div",{className:"mt-3 bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# Study hours for 5 students",e.jsx("br",{}),"hours = np.array([2.5, 5.1, 3.2, 8.5, 4.0])",e.jsx("br",{}),e.jsx("br",{}),"# Reshape to 2D column matrix",e.jsx("br",{}),"X = hours.reshape(-1, 1) # (5, 1)",e.jsx("br",{}),"model.fit(X, y) # ✅ Success!"]})})]}),e.jsx("span",{className:"text-[10px] text-slate-400 font-mono",children:"(N,) → (N, 1) via .reshape(-1, 1)"})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"text-xl",children:"🎨"}),e.jsx("h3",{className:"text-sm font-bold text-purple-400",children:"K-Means Color Quantization"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"To cluster pixel colors using K-Means, collapse the spatial height and width into a continuous list of RGB pixel triplets."}),e.jsx("div",{className:"mt-3 bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# High-res photo (1080, 1920, 3)",e.jsx("br",{}),"img = load_photo() # 2M+ pixels",e.jsx("br",{}),e.jsx("br",{}),"# Flatten pixels to (N, 3)",e.jsx("br",{}),"pixels = img.reshape(-1, 3)",e.jsx("br",{}),"kmeans.fit(pixels)"]})})]}),e.jsx("span",{className:"text-[10px] text-slate-400 font-mono",children:"(H, W, 3) → (H*W, 3)"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect reshape mechanics, ravel vs flatten, axis permutations, or image flattening"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:B.map(s=>e.jsxs("button",{onClick:()=>x(s.id),className:`p-3 rounded-xl border text-left transition-all ${g===s.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${g===s.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:s.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:s.title})]},s.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:w.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:w.summary})]})}),e.jsx(P,{fileModule:w.code,title:w.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Common Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. Assuming arr.T Transposes a 1D Vector"}),e.jsxs("p",{children:["A 1D array of shape ",e.jsx("code",{className:"text-white",children:"(5,)"})," has only one axis. Calling ",e.jsx("code",{className:"text-white",children:"v.T"})," does not turn it into a column vector — its shape remains ",e.jsx("code",{className:"text-white",children:"(5,)"}),". Always use ",e.jsx("code",{className:"text-emerald-400",children:"v.reshape(-1, 1)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. Passing Multiple -1 Dimensions"}),e.jsxs("p",{children:["Writing ",e.jsx("code",{className:"text-white",children:"arr.reshape(-1, -1)"})," raises ",e.jsx("code",{className:"text-rose-300",children:"ValueError: can only specify one unknown dimension"}),". NumPy can only solve a linear equation for one unknown at a time."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Unintended Side Effects with arr.ravel()"}),e.jsxs("p",{children:["Because ",e.jsx("code",{className:"text-white",children:"ravel()"})," returns a view, mutating it alters the parent array. If you need an isolated copy that won't corrupt your source data, use ",e.jsx("code",{className:"text-blue-300",children:"arr.flatten()"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Confusing reshape() with np.resize()"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:".reshape()"})," guarantees strict size invariance. ",e.jsx("code",{className:"text-white",children:"np.resize()"})," silently duplicates or drops elements to fill the shape, which causes silent data corruption in ML pipelines."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, what happens under the hood when I do .reshape(3, 4) on an array of 12 numbers? Does Python re-create all 12 integers in memory?",answer:"No, Debangshu! This is the brilliance of NumPy. The 12 numbers remain in their exact same contiguous RAM addresses. NumPy merely creates a tiny new 32-byte header with shape=(3, 4) and updated stride multipliers (16 bytes to hop a row, 4 bytes to hop a column). It runs in instantaneous O(1) time!"},{student:"Susmita",avatar:"👩‍💻",question:"Why does Scikit-learn reject my 1D array y_data when I pass it as X to LinearRegression?",answer:"Excellent question, Susmita! Scikit-learn's design contract requires X to be a 2D table of shape (n_samples, n_features). A 1D array of shape (N,) has no feature axis. Transforming it with X = hours.reshape(-1, 1) provides 1 column of features across N sample rows."},{student:"Tuhina",avatar:"👩‍🔬",question:"If I have 1,000 images of size 28x28 in grayscale, can I reshape them to (1000, 784) and later reshape back to (1000, 28, 28) without scrambling pixels?",answer:"Yes, exactly Tuhina! Because C-order reads and writes sequentially across rows, reversing the reshape with flat_images.reshape(1000, 28, 28) perfectly restores the original 2D image matrix pixel for pixel without any scrambling."}].map((s,c)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:s.avatar}),e.jsxs("span",{children:[s.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',s.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:s.answer})]})]},c))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[H.length," Questions & Answers"]})]}),e.jsx(M,{questions:H})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic6_note.txt"})]}),e.jsx(R,{text:le,fileName:"topic6_note.txt"})]}),e.jsx(F,{})]})]})},ze=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})),me=`"""\r
================================================================================\r
Topic 7 - Script 01: 1D and 2D Array Slicing Mechanics & Syntax\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Slice notation: arr[start:stop:step] (half-open interval [start, stop))\r
- 2D multi-axis slicing: arr[row_slice, col_slice]\r
- Why Python chained indexing arr[row][col] is slow and dangerous compared to arr[row, col]\r
- Negative step slicing for array reversal (arr[::-1])\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_slicing_basics():\r
    print("=" * 65)\r
    print("1. 1D SLICING MECHANICS")\r
    print("=" * 65)\r
\r
    arr = np.array([10, 20, 30, 40, 50, 60, 70, 80])\r
    print("Original Vector:", arr)\r
    print("arr[1:5]       :", arr[1:5], " (elements at index 1, 2, 3, 4)")\r
    print("arr[::2]       :", arr[::2], " (every 2nd element)")\r
    print("arr[::-1]      :", arr[::-1], " (reversed array)")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. 2D MATRIX SLICING (STUDENT MARKS TABLE)")\r
    print("=" * 65)\r
    \r
    # 4 students (Debangshu, Susmita, Swadeep, Tuhina) x 3 exams (Math, Science, English)\r
    table = np.array([\r
        [85, 90, 88],  # Debangshu\r
        [92, 95, 91],  # Susmita\r
        [78, 82, 80],  # Swadeep\r
        [89, 91, 94]   # Tuhina\r
    ])\r
    print("Student Marks Table (4x3):\\n", table)\r
\r
    # Extract all exam marks for Susmita (Row index 1)\r
    susmita_marks = table[1, :]\r
    print("\\ntable[1, :] (Susmita's row):", susmita_marks)\r
\r
    # Extract Science scores for all students (Column index 1)\r
    science_col = table[:, 1]\r
    print("table[:, 1] (Science marks):", science_col)\r
\r
    # Extract Top-2 students for First 2 subjects:\r
    top_sub = table[0:2, 0:2]\r
    print("\\ntable[0:2, 0:2] Sub-matrix:\\n", top_sub)\r
\r
if __name__ == "__main__":\r
    demonstrate_slicing_basics()\r
`,pe=`"""\r
================================================================================\r
Topic 7 - Script 02: Slicing Views vs Copies & In-Place Mutation Trap\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Fundamental NumPy Rule: Basic Slicing ALWAYS returns a VIEW, never a copy\r
- How mutating a slice modifies the underlying master dataset\r
- Verifying memory sharing with arr.base\r
- Using .copy() for defensive isolation in preprocessing pipelines\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_slice_views():\r
    print("=" * 65)\r
    print("DEMO: The Slice View In-Place Mutation Trap")\r
    print("=" * 65)\r
\r
    dataset = np.array([\r
        [10, 20, 30],\r
        [40, 50, 60],\r
        [70, 80, 90]\r
    ])\r
    print("Original Dataset:\\n", dataset)\r
\r
    # Extract a 2x2 slice (Top Left corner)\r
    sub_view = dataset[0:2, 0:2]\r
    print("\\nExtracted Slice sub_view = dataset[0:2, 0:2]:\\n", sub_view)\r
    print("sub_view.base is dataset:", sub_view.base is dataset, "(Exact memory shared!)")\r
\r
    # Modifying the slice\r
    print("\\n--- Performing sub_view[:] = 0 ---")\r
    sub_view[:] = 0\r
    print("Modified sub_view:\\n", sub_view)\r
    print("Original Master Dataset is now:\\n", dataset, "<- MASTER DATA CORRUPTED!")\r
\r
    print("\\n" + "=" * 65)\r
    print("DEFENSIVE SOLUTION: Always call .copy() when isolating features")\r
    print("=" * 65)\r
    safe_data = np.array([[10, 20], [30, 40]])\r
    safe_slice = safe_data[0:2, 0:1].copy()\r
    safe_slice[:] = 999\r
\r
    print("Safe Slice:\\n", safe_slice)\r
    print("Safe Data (Unchanged):\\n", safe_data)\r
\r
if __name__ == "__main__":\r
    demonstrate_slice_views()\r
`,xe=`"""\r
================================================================================\r
Topic 7 - Script 03: Multidimensional Slicing & The Ellipsis (...) Operator\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The Ellipsis (...) syntax to stand for 'as many colons as needed'\r
- Slicing higher dimensional arrays (3D and 4D Computer Vision & NLP tensors)\r
- Extracting specific color channels or specific time steps across entire batches\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ellipsis_slicing():\r
    print("=" * 65)\r
    print("1. 3D TIME-SERIES SLICING")\r
    print("=" * 65)\r
    # (100 students, 30 days of attendance, 5 sensor features)\r
    time_series = np.zeros((100, 30, 5))\r
    print("Time-series shape (Students, Days, Features):", time_series.shape)\r
\r
    # Extract all students, all days, only feature 0 (Study duration)\r
    # Traditional slice:\r
    f0_standard = time_series[:, :, 0]\r
    # Ellipsis slice:\r
    f0_ellipsis = time_series[..., 0]\r
    print("time_series[..., 0] shape:", f0_ellipsis.shape)\r
    print("Verification:", np.array_equal(f0_standard, f0_ellipsis))\r
\r
    print("\\n" + "=" * 65)\r
    print("2. 4D COMPUTER VISION IMAGE BATCH SLICING")\r
    print("=" * 65)\r
    # (Batch=32, Height=128, Width=128, Channels=3)\r
    image_batch = np.zeros((32, 128, 128, 3))\r
    print("RGB Image Batch shape:", image_batch.shape)\r
\r
    # Extract the Red Channel across all 32 images:\r
    red_channel = image_batch[..., 0]\r
    print("Red Channel batch shape (image_batch[..., 0]):", red_channel.shape)\r
\r
    # Extract the first image across all channels:\r
    first_image = image_batch[0, ...] # or image_batch[0]\r
    print("First Image shape (image_batch[0, ...]):", first_image.shape)\r
\r
if __name__ == "__main__":\r
    demonstrate_ellipsis_slicing()\r
`,he=`"""\r
================================================================================\r
Topic 7 - Script 04: ML Dataset Splitting & Feature / Target Extraction\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Separating feature matrix X from label vector y via slicing: data[:, :-1] and data[:, -1]\r
- Performing Train / Validation / Test dataset splits using index slicing\r
- Preserving 2D structure when slicing a single feature vs 1D reduction\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ml_slicing():\r
    print("=" * 65)\r
    print("ML PIPELINE: Feature/Label Extraction and Train-Test Split")\r
    print("=" * 65)\r
\r
    # Simulated CSV dataset with 10 rows and 4 columns:\r
    # Col 0: Study Hours, Col 1: Attendance %, Col 2: Previous Marks, Col 3: Final Pass (1/0)\r
    np.random.seed(42)\r
    dataset = np.random.uniform(50, 100, size=(10, 4))\r
    dataset[:, 3] = np.random.choice([0, 1], size=10) # Target labels in last column\r
    print("Raw Full Dataset (10 samples x 4 cols):\\n", np.round(dataset, 1))\r
\r
    # 1. Separate Feature Matrix X and Target Vector y\r
    X = dataset[:, :-1]  # All rows, all columns except the last\r
    y = dataset[:, -1]   # All rows, only the last column\r
\r
    print(f"\\nFeature Matrix X Shape: {X.shape} (Must be 2D)")\r
    print(f"Target Vector y Shape : {y.shape} (1D vector)")\r
\r
    # 2. Train / Test Split (80% Train, 20% Test)\r
    n_samples = len(dataset)\r
    train_size = int(0.8 * n_samples)\r
\r
    X_train, X_test = X[:train_size], X[train_size:]\r
    y_train, y_test = y[:train_size], y[train_size:]\r
\r
    print("\\nDataset Split Summary:")\r
    print(f"  Training Set   : X_train {X_train.shape}, y_train {y_train.shape}")\r
    print(f"  Testing Set    : X_test  {X_test.shape}, y_test  {y_test.shape}")\r
\r
if __name__ == "__main__":\r
    demonstrate_ml_slicing()\r
`,ue=`========================================================\r
NUMPY ESSENTIALS — TOPIC 7: INDEXING AND SLICING ARRAYS\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9 • Module 1\r
========================================================\r
\r
1. 1D ARRAY INDEXING & SLICING:\r
--------------------------------\r
Syntax: arr[start : stop : step]\r
  - start: Inclusive starting index (default 0)\r
  - stop:  Exclusive stopping index (default len(arr))\r
  - step:  Stride distance between elements (default 1)\r
  - Negative indexing: arr[-1] is the last element.\r
  - Reverse slicing: arr[::-1] reverses elements in O(1) time.\r
\r
2. 2D & MULTIDIMENSIONAL SLICING:\r
----------------------------------\r
NumPy uses comma-separated indices per axis:\r
  mat[row_index, col_index]\r
  mat[row_slice, col_slice]\r
\r
Common 2D Extraction Patterns:\r
  - Entire row:    mat[r, :]     -> Returns 1D array of row r\r
  - Entire column: mat[:, c]     -> Returns 1D array of column c\r
  - Submatrix:     mat[0:2, 1:3] -> 2x2 sub-block\r
  - Preserving 2D: mat[0:1, :]   -> Shape (1, cols) instead of (cols,)\r
\r
3. CRITICAL NUMPY RULE: SLICES ARE VIEWS (NOT COPIES!):\r
--------------------------------------------------------\r
In standard Python lists, slicing creates a new copy:\r
  py_list[1:3] -> brand new list\r
\r
In NumPy, slicing creates a zero-copy VIEW pointing to the same RAM buffer:\r
  sub_arr = arr[0:2, 0:2]\r
  sub_arr[0, 0] = 999  # MODIFIES THE ORIGINAL ARRAY!\r
\r
To create an independent copy:\r
  sub_copy = arr[0:2, 0:2].copy()\r
\r
4. ESSENTIAL MACHINE LEARNING PATTERNS:\r
----------------------------------------\r
1. Feature/Target Separation (X and y):\r
   X = dataset[:, :-1]   # All rows, all columns except last -> Features (2D)\r
   y = dataset[:, -1]    # All rows, only last column -> Target vector (1D)\r
\r
2. Bounding Box Image Cropping:\r
   crop = image[ymin:ymax, xmin:xmax, :]  # Crop region of interest\r
\r
3. Train/Test Slicing:\r
   X_train = X[:800, :]  # First 800 samples for training\r
   X_test  = X[800:, :]  # Remaining 200 samples for evaluation\r
\r
5. QUICK REVISION CHECKLIST:\r
-----------------------------\r
  □ Slices use start:stop:step (stop is exclusive)\r
  □ Multi-axis indexing uses commas: arr[row, col]\r
  □ Indexing with an integer reduces dimension (ndim drops by 1)\r
  □ Slicing with ranges preserves dimension (ndim remains same)\r
  □ Array slices are zero-copy VIEWS; use .copy() for safety\r
  □ dataset[:, :-1] and dataset[:, -1] is the standard ML split\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,V=[{id:1,question:"What is the standard syntax for slicing a 1D NumPy array?",options:["arr[start : stop : step]","arr(start, stop, step)","arr{start to stop by step}","arr[start .. stop .. step]"],correctAnswer:0,explanation:"NumPy uses the standard Python slicing syntax `arr[start:stop:step]`, where `start` is the inclusive starting index (default 0), `stop` is the exclusive ending index (default array length), and `step` is the stride between elements (default 1)."},{id:2,question:"In NumPy slicing `arr[2:7]`, which indices are actually included in the resulting slice?",options:["Indices 2, 3, 4, 5, 6, and 7","Indices 2, 3, 4, 5, and 6 only (stop index 7 is exclusive)","Indices 3, 4, 5, 6, and 7 only","Indices 2 and 7 only"],correctAnswer:1,explanation:"In Python and NumPy slicing, the `stop` index is strictly exclusive. Therefore, `arr[2:7]` extracts elements at index 2, 3, 4, 5, and 6 (total 7 - 2 = 5 elements)."},{id:3,question:"How do you extract the last 3 elements of a 1D array `scores`?",options:["scores[-3:]","scores[:-3]","scores[-1:-3]","scores[3:]"],correctAnswer:0,explanation:"Negative indexing counts from the end of the array. `scores[-3:]` starts at index -3 (the 3rd element from the end) and includes all elements up to the end of the array."},{id:4,question:"How do you reverse a 1D NumPy array in O(1) time without copying memory?",options:["arr.reverse()","arr[::-1]","np.flip_copy(arr)","arr[-1:0:1]"],correctAnswer:1,explanation:"`arr[::-1]` slices the entire array with a negative step of -1. In NumPy, this produces a zero-copy view with reversed strides in instantaneous O(1) time."},{id:5,question:"How does 2D matrix indexing syntax in NumPy differ from standard nested Python lists?",options:["NumPy uses `mat[row, col]` in a single bracket, while Python lists require `list[row][col]`","NumPy uses curly braces `mat{row, col}`","NumPy requires 1-based indexing instead of 0-based","There is no difference"],correctAnswer:0,explanation:"In NumPy, multi-axis indexing is performed using comma-separated indices inside a single pair of brackets: `mat[row, col]`. Standard Python lists require chained brackets `nested_list[row][col]`, which creates intermediate list objects."},{id:6,question:"What is the result of `mat[:, 0]` on a 2D array of shape (4, 5)?",options:["A 2D array of shape (4, 1)","A 1D array of shape (4,) containing all elements of the first column (column index 0)","The single scalar element at row 0, col 0","A 1D array containing the first row"],correctAnswer:1,explanation:"The colon `:` in the first axis selects all rows, and `0` selects column 0. Because an integer index is used for the column, the dimension is reduced by 1, returning a 1D vector of shape (4,)."},{id:7,question:"What is the crucial memory difference between slicing a NumPy ndarray and slicing a Python list?",options:["NumPy slices create zero-copy VIEWS sharing the same RAM buffer, while Python list slices create independent new copies","NumPy slices always allocate double RAM, while Python list slices share memory","NumPy slices are read-only and cannot be modified","NumPy slices convert all data into strings"],correctAnswer:0,explanation:"Unlike Python lists where `my_list[1:4]` creates a brand-new list copy, NumPy slices return VIEWS of the original array buffer. Modifying values in a NumPy slice directly changes the original array!"},{id:8,question:"If `sub = arr[0:2, 0:2]` and you execute `sub[0, 0] = 999`, what happens to `arr[0, 0]`?",options:["It remains unchanged","It also changes to 999 because `sub` is a view sharing memory with `arr`","Python raises a PermissionError","The entire array `arr` is filled with 999"],correctAnswer:1,explanation:"Because `sub` is a zero-copy view, `sub[0, 0]` references the exact same memory address as `arr[0, 0]`. Therefore, mutating `sub` mutates `arr`."},{id:9,question:"How do you safely create a submatrix slice that will NOT mutate the original array when modified?",options:["sub = arr[0:2, 0:2].copy()","sub = arr[0:2, 0:2].clone()","sub = arr[0:2, 0:2].detach()","sub = np.freeze(arr[0:2, 0:2])"],correctAnswer:0,explanation:"Calling `.copy()` explicitly allocates a new, independent memory buffer in RAM. Modifying `sub` will not affect the original array."},{id:10,question:"In Machine Learning tabular data preprocessing, what do `dataset[:, :-1]` and `dataset[:, -1]` extract?",options:["`dataset[:, :-1]` extracts feature matrix X (all columns except last), and `dataset[:, -1]` extracts target vector y (the last column)","`dataset[:, :-1]` extracts target labels, and `dataset[:, -1]` extracts features","`dataset[:, :-1]` extracts the first row, and `dataset[:, -1]` extracts the last row","They both extract the entire dataset unchanged"],correctAnswer:0,explanation:"In tabular ML datasets, the target label is conventionally placed in the final column. `dataset[:, :-1]` selects all rows and all columns up to the second-to-last column (Feature Matrix X), while `dataset[:, -1]` extracts only the final column (Target Vector y)."},{id:11,question:"What is the difference between `mat[0, :]` and `mat[0:1, :]` for a matrix with shape (5, 4)?",options:["They produce identical shapes and dimensions","`mat[0, :]` uses integer indexing and reduces dimension to shape (4,) [1D], while `mat[0:1, :]` uses slice notation and preserves 2D structure with shape (1, 4)","`mat[0:1, :]` extracts 2 rows instead of 1","`mat[0, :]` raises an IndexError"],correctAnswer:1,explanation:"Integer indexing drops that dimension (ndim becomes ndim - 1), producing a 1D vector of shape (4,). Using slice notation `0:1` keeps the axis, producing a 2D row matrix of shape (1, 4)."},{id:12,question:"How do you extract a 2x2 submatrix from rows 1 to 2 and columns 2 to 3 of `mat`?",options:["mat[1:3, 2:4]","mat[1:2, 2:3]","mat[[1, 2], [2, 3]]","mat[1..3, 2..4]"],correctAnswer:0,explanation:"To include rows 1 and 2, the slice range is `1:3` (stop index 3 is exclusive). To include columns 2 and 3, the slice range is `2:4`. Thus, `mat[1:3, 2:4]` extracts the 2x2 submatrix."},{id:13,question:"What does `mat[::2, ::2]` extract from a 2D matrix?",options:["Every alternating row and every alternating column (strided sub-grid)","The entire matrix twice","Only the first 2 rows and first 2 columns","The diagonal elements only"],correctAnswer:0,explanation:"The slice `::2` means start from 0 to the end with a step of 2. Applying `::2` across both rows and columns extracts elements at (even row, even col), subsampling the grid."},{id:14,question:"How do you crop a bounding box of an RGB image tensor `img` of shape (1080, 1920, 3) from y: 100 to 400 and x: 200 to 700?",options:["img[100:400, 200:700, :]","img[200:700, 100:400, :]","img[100:400, 200:700]","img.crop(100, 400, 200, 700)"],correctAnswer:0,explanation:"Images are structured as (Height/Y, Width/X, Channels). Slicing `img[100:400, 200:700, :]` crops the Y range (rows 100 to 399) and X range (columns 200 to 699) across all 3 color channels (:)."},{id:15,question:"What happens if you slice an array with indices larger than the array size, e.g., `arr = np.array([10, 20, 30]); arr[1:100]`?",options:["It raises IndexError: index out of bounds","NumPy safely clamps the slice to the available array length and returns `[20, 30]` without error","It fills missing cells with zeros up to index 100","It raises a ValueError"],correctAnswer:1,explanation:"Like standard Python list slicing, NumPy slice boundaries that exceed array dimensions do not raise IndexError; they are automatically clamped to the actual length of the array."},{id:16,question:"What happens if you access an out-of-bounds scalar index `arr = np.array([10, 20, 30]); print(arr[100])`?",options:["It returns None","It returns 0","It raises IndexError: index 100 is out of bounds for axis 0 with size 3","It automatically resizes the array"],correctAnswer:2,explanation:"Direct integer indexing with an invalid index strictly raises an `IndexError`. Only slice syntax (`start:stop`) gracefully clamps out-of-bounds boundaries."},{id:17,question:"How do you set all elements in the first column of a 2D matrix `mat` to zero in one line?",options:["mat[:, 0] = 0","mat[0, :] = 0","mat[:, 0].set(0)","np.zeros(mat[:, 0])"],correctAnswer:0,explanation:"`mat[:, 0] = 0` uses slice assignment and broadcasting to assign the scalar 0 to all row entries in column 0 in-place."},{id:18,question:"What does the Ellipsis `...` do in multi-dimensional slicing like `tensor[..., 0]`?",options:["It represents a syntax error","It expands to as many full-slice colons `:` as needed to match all preceding dimensions","It prints a debug message to the console","It selects only elements with odd indices"],correctAnswer:1,explanation:"The Ellipsis `...` is shorthand for multiple full `:` slices across all unspecified axes. For a 4D tensor `(Batch, Height, Width, Channels)`, `tensor[..., 0]` is equivalent to `tensor[:, :, :, 0]`."},{id:19,question:"How do you split a dataset of 1,000 samples into 800 training samples and 200 testing samples using slicing?",options:["X_train, X_test = X[:800, :], X[800:, :]","X_train, X_test = X[800:, :], X[:800, :]","X_train, X_test = X[:, :800], X[:, 800:]","X_train, X_test = X.split(800, 200)"],correctAnswer:0,explanation:"`X[:800, :]` extracts rows 0 to 799 (800 training samples), and `X[800:, :]` extracts rows 800 to 999 (200 testing samples)."},{id:20,question:"What is `arr[-4:-1]` on `arr = np.array([10, 20, 30, 40, 50, 60])`?",options:["`[30, 40, 50]`","`[20, 30, 40]`","`[30, 40, 50, 60]`","`[40, 50, 60]`"],correctAnswer:0,explanation:"Index -4 corresponds to 30 (len 6 - 4 = index 2). Index -1 corresponds to 60 (len 6 - 1 = index 5, exclusive). Thus, elements at indices 2, 3, 4 are selected: `[30, 40, 50]`."},{id:21,question:"When Susmita slices `marks[:: -1, :]`, what does NumPy do to the 2D marks matrix?",options:["Reverses the order of the columns while keeping row order intact","Reverses the order of the rows (top to bottom inverted) while keeping column order intact","Rotates the matrix by 90 degrees","Calculates the negative of all marks"],correctAnswer:1,explanation:"`marks[::-1, :]` applies a negative step of -1 to axis 0 (rows), which flips the vertical order of the rows from bottom to top while keeping column order untouched."},{id:22,question:"Can you assign a 1D vector to a slice of a 2D matrix, such as `mat[0, :] = np.array([1, 2, 3, 4])`?",options:["No, NumPy raises a ShapeMismatchError","Yes, provided the length of the vector matches the number of columns in `mat`","Only if `mat` is an integer array","Only if `mat` has shape (1, 4)"],correctAnswer:1,explanation:"Yes, NumPy allows broadcastable slice assignments. If `mat` has 4 columns, assigning a 4-element 1D array to `mat[0, :]` overwrites row 0 with those values in-place."},{id:23,question:"What is the shape of `arr[:, np.newaxis, :]` when `arr` has shape (10, 20)?",options:["(10, 20)","(10, 1, 20)","(1, 10, 20)","(10, 20, 1)"],correctAnswer:1,explanation:"Inserting `np.newaxis` at index position 1 expands the dimensionality by adding a singleton axis between axis 0 and axis 1, transforming shape (10, 20) into (10, 1, 20)."},{id:24,question:"Why is slicing inside a Python loop in a machine learning training epoch so fast in NumPy?",options:["Because slicing is an O(1) metadata view operation with no RAM allocation or memory duplication","Because NumPy automatically compresses tensors with gzip during iteration","Because Python disables garbage collection during slicing","Because slices are converted to C++ pointers and deleted immediately"],correctAnswer:0,explanation:"Creating slices simply computes new pointer offsets and strides without moving memory or allocating new heap buffers. This zero-copy property makes NumPy batch slicing extremely fast and scalable."},{id:25,question:"What is Sukanta Hui's golden recommendation when doing exploratory data transformations on slices of student marks?",options:["Always modify slices directly without checking views","Always call `.copy()` on the extracted slice if your subsequent transformations should NOT alter the original master dataset","Always convert the NumPy array to a Python dictionary before slicing","Never slice arrays with more than 10 elements"],correctAnswer:1,explanation:"Because NumPy slices are views, modifying a slice silently corrupts the master dataset. If you intend to clean or normalize an extracted sub-dataset independently, always use `.copy()`."}],q=[{id:"part1",fileName:"01_1d_and_2d_slicing_basics.py",title:"1. 1D & 2D Slicing Mechanics",badge:"1D & 2D Slicing",code:me,summary:"Demonstrates half-open start:stop:step slicing, row/column sub-matrices on student marks tables, and array reversals."},{id:"part2",fileName:"02_views_vs_copies_slicing_mutations.py",title:"2. Views vs Copies & In-Place Mutation Trap",badge:"Views vs Copies",code:pe,summary:"Demonstrates how basic slices share memory (.base), why mutating slices corrupts parent data, and how to use .copy()."},{id:"part3",fileName:"03_ellipsis_and_axis_slicing.py",title:"3. Ellipsis (...) & Tensor Slicing",badge:"Ellipsis (...)",code:xe,summary:"Uses Ellipsis (...) across 3D time-series and 4D image tensors to extract specific channels and timestamps with clean syntax."},{id:"part4",fileName:"04_ml_dataset_splitting_and_feature_target_extraction.py",title:"4. ML Dataset Splitting & X/y Extraction",badge:"ML Data Split",code:he,summary:"Extracts feature matrix X and target labels y with data[:, :-1] and data[:, -1], performing an 80/20 train/test split."}],be=[{student:"Debangshu",marks:[75,82,90,68]},{student:"Susmita",marks:[88,94,91,85]},{student:"Swadeep",marks:[62,70,74,60]},{student:"Tuhina",marks:[92,89,96,95]}],ge=[{id:"full",label:"Full Matrix [:, :]",rStart:0,rEnd:4,cStart:0,cEnd:4,syntax:"mat[:, :]",shape:"(4, 4)",desc:"Selects all 4 students and all 4 subjects."},{id:"susmita",label:"Susmita Row [1:2, :]",rStart:1,rEnd:2,cStart:0,cEnd:4,syntax:"mat[1:2, :]",shape:"(1, 4)",desc:"Preserves 2D matrix shape for a single student row."},{id:"math_col",label:"Math Column [:, 2:3]",rStart:0,rEnd:4,cStart:2,cEnd:3,syntax:"mat[:, 2:3]",shape:"(4, 1)",desc:"2D column feature for Math across all students."},{id:"top_left_2x2",label:"Top-Left 2x2 Submatrix [0:2, 0:2]",rStart:0,rEnd:2,cStart:0,cEnd:2,syntax:"mat[0:2, 0:2]",shape:"(2, 2)",desc:"Debangshu & Susmita for Sub 1 & Sub 2."},{id:"bottom_right_2x2",label:"Bottom-Right 2x2 [2:4, 2:4]",rStart:2,rEnd:4,cStart:2,cEnd:4,syntax:"mat[2:4, 2:4]",shape:"(2, 2)",desc:"Swadeep & Tuhina for Sub 3 & Sub 4."}],fe=()=>{const[o,T]=l.useState("visual_grid"),[N,A]=l.useState("part1"),b=q.find(t=>t.id===N)||q[0],[m,g]=l.useState(0),[x,w]=l.useState(2),[d,y]=l.useState(0),[h,r]=l.useState(2),[i,S]=l.useState([[10,20,30],[40,50,60]]),[_,a]=l.useState([[10,20],[40,50]]),u=t=>{g(t.rStart),w(t.rEnd),y(t.cStart),r(t.cEnd)},p=Math.max(0,x-m),j=Math.max(0,h-d),s=p*j,c=(t,n)=>t>=m&&t<x&&n>=d&&n<h,C=t=>{const n=i.map(f=>[...f]);n[0][0]=t,S(n)},v=()=>{S([[10,20,30],[40,50,60]]),a([[10,20],[40,50]])};return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 7"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"🔪 Indexing and Slicing Arrays"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:"arr[start:stop:step] • mat[r, c] • X = data[:, :-1]"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering multi-axis slicing, zero-copy views, feature/target matrix extraction, and image tensor cropping."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"visual_grid",label:"📐 Interactive 2D Slicing Grid",icon:"🎛️"},{id:"views_vs_copies",label:"🧬 Slices are Views (Zero-Copy)",icon:"⚡"},{id:"ml_feature_split",label:"🤖 ML Feature / Target Split (X & y)",icon:"🎯"},{id:"strided_reversals",label:"🔁 Strided Slices & Array Reversal",icon:"⏳"}].map(t=>e.jsxs("button",{onClick:()=>T(t.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${o===t.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:t.icon}),e.jsx("span",{children:t.label})]},t.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[o==="visual_grid"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🎛️ Interactive 2D Matrix Slicing Visualizer"})}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Adjust the slice boundaries below or pick a preset to see exactly which cells in the 4×4 student marks matrix are selected in real time."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:ge.map(t=>e.jsx("button",{onClick:()=>u(t),className:"px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-300 border border-slate-700 hover:border-emerald-500 hover:text-emerald-300 transition-all",children:t.label},t.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Row Start (",e.jsxs("code",{className:"text-emerald-400",children:["r_start = ",m]}),"):"]}),e.jsx("input",{type:"range",min:"0",max:"4",value:m,onChange:t=>{const n=parseInt(t.target.value,10);g(n),n>=x&&w(Math.min(4,n+1))},className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Row Stop (",e.jsxs("code",{className:"text-emerald-400",children:["r_stop = ",x]}),"):"]}),e.jsx("input",{type:"range",min:"0",max:"4",value:x,onChange:t=>{const n=parseInt(t.target.value,10);w(n),n<=m&&g(Math.max(0,n-1))},className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Col Start (",e.jsxs("code",{className:"text-blue-400",children:["c_start = ",d]}),"):"]}),e.jsx("input",{type:"range",min:"0",max:"4",value:d,onChange:t=>{const n=parseInt(t.target.value,10);y(n),n>=h&&r(Math.min(4,n+1))},className:"w-full accent-blue-500"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Col Stop (",e.jsxs("code",{className:"text-blue-400",children:["c_stop = ",h]}),"):"]}),e.jsx("input",{type:"range",min:"0",max:"4",value:h,onChange:t=>{const n=parseInt(t.target.value,10);r(n),n<=d&&y(Math.max(0,n-1))},className:"w-full accent-blue-500"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-3 py-1 rounded-md text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-mono",children:["Slice: marks[",m,":",x,", ",d,":",h,"]"]}),e.jsxs("span",{className:"text-xs text-slate-300",children:["Resulting Shape: ",e.jsxs("strong",{className:"text-white",children:["(",p,", ",j,")"]})," • Elements:"," ",e.jsx("strong",{className:"text-emerald-400",children:s})]})]}),e.jsxs("code",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded border border-slate-800",children:["submatrix = marks[",m,":",x,", ",d,":",h,"]"]})]}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-6 overflow-x-auto",children:e.jsxs("div",{className:"min-w-[500px] flex flex-col gap-3",children:[e.jsx("div",{className:"flex gap-3 pl-28",children:["Sub 1 (ML)","Sub 2 (Python)","Sub 3 (Math)","Sub 4 (Stats)"].map((t,n)=>e.jsxs("div",{className:`flex-1 text-center text-xs font-mono py-1 rounded border ${n>=d&&n<h?"bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold":"text-slate-500 border-transparent"}`,children:["col ",n,": ",t]},n))}),be.map((t,n)=>e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:`w-28 text-xs font-mono py-2 px-2 rounded border text-right truncate ${n>=m&&n<x?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold":"text-slate-500 border-transparent"}`,children:["r",n,": ",t.student]}),e.jsx("div",{className:"flex-1 flex gap-3",children:t.marks.map((f,I)=>{const z=c(n,I);return e.jsxs("div",{className:`flex-1 h-12 rounded-lg flex flex-col items-center justify-center font-mono text-sm font-bold transition-all shadow ${z?"bg-gradient-to-br from-emerald-600/30 to-blue-600/30 border-2 border-emerald-400 text-white scale-105 shadow-emerald-950/50":"bg-slate-900 border border-slate-800 text-slate-500 opacity-60"}`,children:[e.jsx("span",{children:f}),e.jsxs("span",{className:"text-[9px] text-slate-400 font-normal",children:["[",n,",",I,"]"]})]},I)})})]},n))]})})]})}),o==="views_vs_copies"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧬 Critical NumPy Concept: Slices are Zero-Copy Views"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["Unlike Python lists where slicing creates an independent copy, NumPy slices return a ",e.jsx("strong",{children:"VIEW"})," that points to the exact same RAM buffer."]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-bold text-emerald-400 font-mono",children:"1. Slice View: sub_view = grid[0:2, 0:2]"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"sub_view.base is grid: True"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Click a value to mutate ",e.jsx("code",{className:"text-emerald-300",children:"sub_view[0, 0]"})," and watch the parent ",e.jsx("code",{className:"text-white",children:"grid[0, 0]"})," change simultaneously!"]}),e.jsxs("div",{className:"flex gap-2",children:[[999,500,10].map(t=>e.jsxs("button",{onClick:()=>C(t),className:"px-3 py-1.5 bg-slate-900 border border-emerald-500/50 text-emerald-300 rounded text-xs font-mono hover:bg-emerald-500 hover:text-slate-950 font-bold transition-all",children:["Set sub_view[0, 0] = ",t]},t)),e.jsx("button",{onClick:v,className:"px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-400 rounded text-xs font-mono hover:text-white",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:[e.jsx("p",{className:"text-slate-500 font-semibold mb-1",children:"Parent Master Grid in RAM:"}),e.jsxs("p",{className:"text-emerald-400 font-bold",children:["Row 0: [",i[0][0],", ",i[0][1],", ",i[0][2],"]"]}),e.jsxs("p",{className:"text-slate-400",children:["Row 1: [",i[1][0],", ",i[1][1],", ",i[1][2],"]"]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-blue-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-bold text-blue-400 font-mono",children:"2. Safe Copy: safe_copy = grid[0:2, 0:2].copy()"}),e.jsx("span",{className:"text-[10px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30",children:"safe_copy.base is grid: False"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Explicitly calling ",e.jsx("code",{className:"text-blue-300",children:".copy()"})," allocates a brand new memory block. Mutating it never harms the original master dataset."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-2",children:[e.jsxs("p",{className:"text-slate-400",children:["safe_copy[0, 1] = 888 ",e.jsx("span",{className:"text-slate-500",children:"# Modifies copy only"})]}),e.jsxs("p",{className:"text-emerald-400",children:["grid[0, 1] remains: 20 ",e.jsx("span",{className:"text-slate-500",children:"# Untouched and safe!"})]})]})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs text-left text-slate-300 border border-slate-800 rounded-xl overflow-hidden",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Language / Operation"}),e.jsx("th",{className:"p-3",children:"Memory Structure"}),e.jsx("th",{className:"p-3",children:"Mutation Effect"}),e.jsx("th",{className:"p-3",children:"Speed & Overhead"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 bg-slate-900/50 font-mono",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-white font-bold",children:"Python List Slicing (list[1:3])"}),e.jsx("td",{className:"p-3 text-blue-400",children:"Shallow Copy"}),e.jsx("td",{className:"p-3 text-slate-400",children:"Independent list created"}),e.jsx("td",{className:"p-3 text-slate-400",children:"O(K) memory allocation"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"NumPy Array Slicing (arr[1:3])"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Zero-Copy View"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"Mutates original array!"}),e.jsx("td",{className:"p-3 text-emerald-400",children:"Instant O(1) stride update"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3 text-purple-400 font-bold",children:"NumPy Explicit Copy (arr[1:3].copy())"}),e.jsx("td",{className:"p-3 text-purple-400",children:"Deep Memory Copy"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Safely isolated"}),e.jsx("td",{className:"p-3 text-slate-400",children:"O(K) buffer allocation"})]})]})]})})]})}),o==="ml_feature_split"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🤖 The Standard ML Dataset Splitting Pattern: X and y"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["In every Machine Learning workflow, 2D tabular matrices are split into input feature matrix ",e.jsx("code",{className:"text-blue-400",children:"X"})," and target label vector ",e.jsx("code",{className:"text-emerald-400",children:"y"}),"."]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6",children:[e.jsx("div",{className:"text-xs uppercase tracking-widest text-slate-400 font-semibold",children:"Original Tabular Dataset: dataset.shape = (5, 4)"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"lg:col-span-3 bg-blue-950/20 border-2 border-dashed border-blue-500/50 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-bold text-blue-400 font-mono",children:"X = dataset[:, :-1]"}),e.jsx("span",{className:"text-xs font-mono bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30",children:"Feature Matrix X: shape (5, 3) [2D]"})]}),e.jsxs("div",{className:"space-y-1 font-mono text-xs",children:[e.jsxs("div",{className:"text-slate-500 flex justify-between px-2 border-b border-slate-800 pb-1",children:[e.jsx("span",{children:"Age"}),e.jsx("span",{children:"Study Hours"}),e.jsx("span",{children:"Attendance %"})]}),[[21,5.5,92],[22,2,65],[20,8,98],[23,3.5,78],[21,6,88]].map((t,n)=>e.jsxs("div",{className:"flex justify-between px-2 py-1 bg-slate-900/60 rounded text-slate-200",children:[e.jsxs("span",{children:[t[0]," yrs"]}),e.jsxs("span",{children:[t[1]," hrs"]}),e.jsxs("span",{children:[t[2],"%"]})]},n))]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border-2 border-dashed border-emerald-500/50 rounded-xl p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-bold text-emerald-400 font-mono",children:"y = dataset[:, -1]"}),e.jsx("span",{className:"text-xs font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"Target y: (5,) [1D]"})]}),e.jsxs("div",{className:"space-y-1 font-mono text-xs",children:[e.jsx("div",{className:"text-slate-500 text-center border-b border-slate-800 pb-1",children:"Pass / Fail"}),[1,0,1,0,1].map((t,n)=>e.jsx("div",{className:`text-center py-1 rounded font-bold ${t===1?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-rose-500/20 text-rose-300 border border-rose-500/30"}`,children:t===1?"1 (Pass)":"0 (Fail)"},n))]})]})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg font-mono text-xs text-slate-300 border border-slate-800",children:[e.jsx("p",{className:"text-slate-500",children:"# Standard Scikit-learn Model Training Flow"}),e.jsxs("p",{className:"text-blue-400",children:["X = dataset[:, :-1] ",e.jsx("span",{className:"text-slate-500",children:"# 2D feature matrix (N, 3)"})]}),e.jsxs("p",{className:"text-emerald-400",children:["y = dataset[:, -1]  ",e.jsx("span",{className:"text-slate-500",children:"# 1D target labels (N,)"})]}),e.jsx("p",{className:"pt-2 text-white",children:"model = LogisticRegression()"}),e.jsxs("p",{className:"text-emerald-300",children:["model.fit(X, y) ",e.jsx("span",{className:"text-slate-500",children:"# ✅ Fits perfectly without shape mismatch errors!"})]})]})]})]})}),o==="strided_reversals"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"⏳ Advanced Step Slicing, Reversals, and Ellipsis"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Explore powerful strided indexing, negative step flips, and multi-dimensional tensor ellipsis operators."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-emerald-400 font-mono",children:"arr[::-1] (Array Reverse)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Reverses array elements in O(1) time by flipping the stride multiplier to -1 without reallocating elements."}),e.jsx("div",{className:"bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["arr = np.array([10, 20, 30, 40])",e.jsx("br",{}),"rev = arr[::-1]",e.jsx("br",{}),"# Output: [40, 30, 20, 10]"]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-blue-400 font-mono",children:"mat[::2, ::2] (Sub-Grid)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Subsamples every second row and column. Widely used for downsampling feature maps or grid coordinates."}),e.jsx("div",{className:"bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# Subsamples 2x downscaled grid",e.jsx("br",{}),"small_grid = mat[::2, ::2]"]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-purple-400 font-mono",children:"tensor[..., 0] (Ellipsis)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["The Ellipsis ",e.jsx("code",{className:"text-purple-300",children:"..."})," expands across all preceding axes, such as extracting the Red channel from a 4D image batch."]}),e.jsx("div",{className:"bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# tensor (Batch, H, W, C)",e.jsx("br",{}),"red_channel = tensor[..., 0]"]})})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect 1D/2D slicing, views vs copies, ellipsis indexing, or ML dataset splits"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:q.map(t=>e.jsxs("button",{onClick:()=>A(t.id),className:`p-3 rounded-xl border text-left transition-all ${N===t.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${N===t.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:t.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:t.title})]},t.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:b.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:b.summary})]})}),e.jsx(P,{fileModule:b.code,title:b.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Indexing & Slicing Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. Forgetting that Slices are Views"}),e.jsxs("p",{children:["Modifying a slice directly changes the original array. If you need an isolated test set or feature slice, always append ",e.jsx("code",{className:"text-emerald-400",children:".copy()"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. Dimension Reduction with Integer Indexing"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"mat[0, :]"})," returns shape ",e.jsx("code",{className:"text-white",children:"(N,)"})," (1D vector). If Scikit-learn requires a 2D row matrix, write ",e.jsx("code",{className:"text-blue-300",children:"mat[0:1, :]"})," to preserve shape ",e.jsx("code",{className:"text-white",children:"(1, N)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Exclusive Stop Index Off-by-One Error"}),e.jsxs("p",{children:["Remember that ",e.jsx("code",{className:"text-white",children:"arr[0:5]"})," only gives 5 items (indices 0, 1, 2, 3, 4). Index 5 is never included!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Scalar Indexing IndexError vs Slicing Graceful Clamping"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"arr[100]"})," raises ",e.jsx("code",{className:"text-rose-300",children:"IndexError"})," if the array has only 10 elements, but ",e.jsx("code",{className:"text-white",children:"arr[0:100]"})," safely clamps and returns all 10 elements."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, why did my original master dataset change when I only normalized a small slice `sub_train = X[:100]`?",answer:"Debangshu, that is the classic 'Slices are Views' trap! Because NumPy arrays are contiguous C-buffers, slicing creates a view sharing the same RAM addresses. To normalize safely without corrupting `X`, always do `sub_train = X[:100].copy()`!"},{student:"Swadeep",avatar:"👨‍🎓",question:"What is the fastest way to extract the test labels from our student exam dataset with 10 features and 1 label at the end?",answer:"Swadeep, simply use `y = dataset[:, -1]`! The colon `:` grabs every student row, and `-1` grabs the last column as a 1D target vector in O(1) time."},{student:"Susmita",avatar:"👩‍💻",question:"How do I extract a 50x50 face region from a 1080x1920 color photograph in NumPy?",answer:"Susmita, 3D images have axes (Height, Width, Channels). Slicing `face = photo[ymin:ymax, xmin:xmax, :]` crops the rectangle across all 3 RGB color channels instantly!"}].map((t,n)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:t.avatar}),e.jsxs("span",{children:[t.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',t.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:t.answer})]})]},n))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[V.length," Questions & Answers"]})]}),e.jsx(M,{questions:V})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic7_note.txt"})]}),e.jsx(R,{text:ue,fileName:"topic7_note.txt"})]}),e.jsx(F,{})]})]})},Xe=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})),ye=`"""\r
================================================================================\r
Topic 8 - Script 01: Boolean Mask Generation & 1D/2D Filtering\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Creating boolean masks via relational operators (>, <, ==, !=, >=, <=)\r
- Passing boolean masks as indices: arr[mask]\r
- Fundamental rule: Boolean indexing collapses multidimensional arrays into a 1D copy\r
- Counting matching elements with np.sum(mask) or np.count_nonzero(mask)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_boolean_filtering():\r
    print("=" * 65)\r
    print("1. 1D BOOLEAN MASKING & ELEMENT FILTERING")\r
    print("=" * 65)\r
\r
    scores = np.array([45, 88, 72, 35, 91, 58, 80])\r
    print("Original Scores:", scores)\r
\r
    # Generate boolean mask for passing grades (>= 60)\r
    pass_mask = scores >= 60\r
    print("Pass Mask (scores >= 60):", pass_mask)\r
    print(f"Total Passing Students   : {np.sum(pass_mask)} out of {len(scores)}")\r
\r
    # Apply mask\r
    passing_scores = scores[pass_mask]\r
    print("Filtered Passing Scores  :", passing_scores)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. 2D MATRIX MASKING & 1D FLATTENING BEHAVIOR")\r
    print("=" * 65)\r
    \r
    # 3 students x 3 exam marks\r
    marks_matrix = np.array([\r
        [75, 82, 55],\r
        [92, 48, 89],\r
        [60, 78, 85]\r
    ])\r
    print("Marks Matrix (3x3):\\n", marks_matrix)\r
\r
    # Filter all exam scores >= 80 across the entire table\r
    high_score_mask = marks_matrix >= 80\r
    print("\\nHigh Score Mask (>= 80):\\n", high_score_mask)\r
\r
    extracted_elements = marks_matrix[high_score_mask]\r
    print("\\nResult of marks_matrix[marks_matrix >= 80]:")\r
    print(extracted_elements)\r
    print("Shape:", extracted_elements.shape, "<- Notice: Always collapses to 1D copy!")\r
\r
if __name__ == "__main__":\r
    demonstrate_boolean_filtering()\r
`,Ne=`"""\r
================================================================================\r
Topic 8 - Script 02: Compound Logical Conditions & Bitwise Operators\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Bitwise operators: & (AND), | (OR), ~ (NOT), ^ (XOR)\r
- Why Python's keywords 'and'/'or' fail with ValueError: truth value of array is ambiguous\r
- The critical necessity of parentheses around each condition due to operator precedence\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_compound_conditions():\r
    print("=" * 65)\r
    print("1. COMPOUND CONDITIONS WITH BITWISE & (AND) AND | (OR)")\r
    print("=" * 65)\r
\r
    # Student study hours\r
    hours = np.array([1.5, 4.0, 7.5, 2.0, 9.0, 5.5, 8.0])\r
    # Student test scores\r
    scores = np.array([45, 78, 88, 52, 95, 82, 91])\r
\r
    print("Hours :", hours)\r
    print("Scores:", scores)\r
\r
    # Find students who studied > 3 hours AND scored > 80\r
    # NOTE: Parentheses around (hours > 3) and (scores > 80) are MANDATORY!\r
    hardworking_pass_mask = (hours > 3) & (scores > 80)\r
    print("\\nMask ((hours > 3) & (scores > 80)):", hardworking_pass_mask)\r
    print("Matching Scores                   :", scores[hardworking_pass_mask])\r
\r
    # Find students who studied < 2 hours OR scored < 50 (Needs academic support)\r
    at_risk_mask = (hours < 2) | (scores < 50)\r
    print("\\nAt-Risk Mask ((hours < 2) | (scores < 50)):", at_risk_mask)\r
    print("At-Risk Scores                            :", scores[at_risk_mask])\r
\r
    print("\\n" + "=" * 65)\r
    print("2. INVERSION WITH ~ (NOT)")\r
    print("=" * 65)\r
    not_at_risk = ~at_risk_mask\r
    print("Not at-risk mask (~at_risk_mask):", not_at_risk)\r
\r
if __name__ == "__main__":\r
    demonstrate_compound_conditions()\r
`,we=`"""\r
================================================================================\r
Topic 8 - Script 03: Conditional In-Place Mutation & Implementing Neural ReLU\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- In-place mutation using boolean masking: arr[mask] = new_value\r
- Implementing ReLU (Rectified Linear Unit): x[x < 0] = 0\r
- Value clipping and threshold capping (np.clip vs mask assignment)\r
- np.where(condition, x, y) for branchless ternary selection\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_conditional_mutation():\r
    print("=" * 65)\r
    print("1. IMPLEMENTING NEURAL NETWORK ReLU ACTIVATION")\r
    print("=" * 65)\r
\r
    # Simulated pre-activation raw layer outputs (logits with negative values)\r
    raw_logits = np.array([\r
        [-2.5,  1.4, -0.8,  3.2],\r
        [ 0.5, -4.1,  2.0, -1.1]\r
    ], dtype=np.float32)\r
    print("Raw Logits (Before ReLU):\\n", raw_logits)\r
\r
    # Fast in-place ReLU: replace all negative numbers with 0\r
    relu_out = raw_logits.copy()\r
    relu_out[relu_out < 0] = 0.0\r
    print("\\nAfter In-Place ReLU (relu_out[relu_out < 0] = 0.0):\\n", relu_out)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. TERNARY SELECTION WITH np.where()")\r
    print("=" * 65)\r
    \r
    # Binary classification thresholding: Pass (1) if score >= 60 else Fail (0)\r
    final_scores = np.array([78, 45, 92, 59, 83])\r
    predicted_classes = np.where(final_scores >= 60, 1, 0)\r
    \r
    print("Scores            :", final_scores)\r
    print("Predicted Classes :", predicted_classes)\r
\r
if __name__ == "__main__":\r
    demonstrate_conditional_mutation()\r
`,je=`"""\r
================================================================================\r
Topic 8 - Script 04: ML Outlier Filtering, NaN Cleaning & Batch Pruning\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Detecting and filtering Missing / NaN values using np.isnan()\r
- Row-level boolean masking: keeping only rows where all features are valid (~np.isnan(X).any(axis=1))\r
- Outlier filtering using Z-Score statistical thresholds (|z| <= 3.0)\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_ml_data_cleaning():\r
    print("=" * 65)\r
    print("1. CLEANING MISSING VALUES (NaN REMOVAL)")\r
    print("=" * 65)\r
\r
    # 5 student records with 2 features (Study Hours, Attendance)\r
    # Student 1 has NaN hours, Student 3 has NaN attendance\r
    X_raw = np.array([\r
        [4.0, 85.0],\r
        [np.nan, 90.0],\r
        [6.5, 95.0],\r
        [3.0, np.nan],\r
        [8.0, 98.0]\r
    ])\r
    y_raw = np.array([1, 1, 1, 0, 1])\r
\r
    print("Raw Feature Matrix with NaNs:\\n", X_raw)\r
\r
    # Boolean mask: Which rows contain ANY NaN?\r
    has_nan_row = np.isnan(X_raw).any(axis=1)\r
    valid_rows_mask = ~has_nan_row\r
\r
    print("\\nValid Rows Mask (~np.isnan(X).any(axis=1)):", valid_rows_mask)\r
    \r
    # Filter both X and y synchronously\r
    X_clean = X_raw[valid_rows_mask]\r
    y_clean = y_raw[valid_rows_mask]\r
\r
    print(f"\\nCleaned Feature Matrix X (Shape {X_clean.shape}):\\n", X_clean)\r
    print("Cleaned Target Labels y:", y_clean)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. STATISTICAL OUTLIER FILTERING (Z-SCORE MASK)")\r
    print("=" * 65)\r
    # Salary / income features with extreme erroneous sensor reading (e.g. 99999)\r
    incomes = np.array([25000, 28000, 31000, 27000, 29000, 999999, 26000], dtype=np.float64)\r
    mu = np.mean(incomes)\r
    sigma = np.std(incomes)\r
    \r
    z_scores = np.abs((incomes - mu) / sigma)\r
    non_outliers_mask = z_scores < 2.0 # Keep points within 2 standard deviations\r
\r
    print("Raw Incomes        :", incomes)\r
    print("Non-Outliers Mask  :", non_outliers_mask)\r
    print("Pruned Clean Incomes:", incomes[non_outliers_mask])\r
\r
if __name__ == "__main__":\r
    demonstrate_ml_data_cleaning()\r
`,ve=`========================================================\r
NUMPY ESSENTIALS — TOPIC 8: BOOLEAN INDEXING (MASKING)\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9 • Module 1\r
========================================================\r
\r
1. WHAT IS BOOLEAN INDEXING?\r
-----------------------------\r
Boolean indexing (masking) selects elements from an ndarray based on\r
a boolean condition (True/False mask) evaluated element-by-element.\r
\r
2. CREATING A BOOLEAN MASK:\r
----------------------------\r
Vectorized relational operators return a boolean array of identical shape:\r
  scores = np.array([75, 42, 88, 35, 90])\r
  mask = scores >= 50\r
  # mask is: array([True, False, True, False, True])\r
\r
3. FILTERING WITH A MASK:\r
--------------------------\r
Passing the boolean mask inside square brackets extracts only True items:\r
  passed = scores[scores >= 50]\r
  # passed is: array([75, 88, 90])\r
  *NOTE: Filtering a 2D/3D array with a boolean mask always returns a 1D vector!\r
\r
4. COMBINING MULTIPLE CONDITIONS:\r
----------------------------------\r
Use bitwise operators:\r
  &  -> Element-wise AND\r
  |  -> Element-wise OR\r
  ~  -> Element-wise NOT / Invert\r
\r
⚠️ PARENTHESES RULE (MANDATORY):\r
  You MUST enclose each condition in parentheses:\r
  valid = scores[(scores >= 40) & (scores <= 90)]\r
  *Using Python 'and' or 'or' raises: ValueError (ambiguous truth value).\r
\r
5. CONDITIONAL ASSIGNMENT & np.where():\r
----------------------------------------\r
1. Direct Mask Assignment (In-Place Mutation):\r
   # ReLU Activation function implementation\r
   arr[arr < 0] = 0  # Replaces all negative values with 0\r
\r
2. np.where(condition, x_if_true, y_if_false):\r
   # Ternary operator preserving original array shape\r
   labels = np.where(scores >= 50, "PASS", "FAIL")\r
\r
6. BOOLEAN AGGREGATIONS & UTILITIES:\r
-------------------------------------\r
  - Count matching items: np.sum(scores >= 50) or np.count_nonzero(scores >= 50)\r
  - Check if any match:   np.any(scores < 40)  -> True/False\r
  - Check if all match:   np.all(scores >= 40) -> True/False\r
  - Find matching indices: np.nonzero(scores >= 50) or np.where(scores >= 50)\r
\r
7. MACHINE LEARNING APPLICATIONS:\r
----------------------------------\r
1. Subsetting Positive Class Samples:\r
   X_positive = X[y == 1]\r
2. Outlier Removal / Capping:\r
   clean_X = X[np.abs(X - mean) <= 3 * std]\r
3. Missing Data / NaN Filtering:\r
   clean_data = data[~np.isnan(data)]\r
4. Thresholding Probabilities:\r
   predictions = (probabilities >= 0.5).astype(int)\r
\r
8. QUICK REVISION CHECKLIST:\r
-----------------------------\r
  □ Vectorized conditions produce boolean masks\r
  □ arr[mask] extracts True elements as a 1D vector\r
  □ Use &, |, ~ with parentheses for compound conditions\r
  □ Never use Python 'and' / 'or' with ndarrays\r
  □ arr[mask] = val updates matching elements in-place\r
  □ np.where(cond, x, y) applies if-else without flattening\r
  □ np.sum(mask) counts the number of True occurrences\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,U=[{id:1,question:"What is Boolean Indexing (Masking) in NumPy?",options:["A technique that uses an array of True/False boolean values to select or modify specific elements of an ndarray","A sorting algorithm based on Boolean logic gates","A method to convert all numerical numbers into binary strings '0' and '1'","A way to encrypt NumPy arrays with boolean passwords"],correctAnswer:0,explanation:"Boolean indexing (also called masking) creates a boolean array of True/False values by evaluating a condition element-wise. Passing this mask inside brackets `arr[mask]` selects only the elements where the mask evaluates to True."},{id:2,question:"What does the expression `scores >= 50` return when `scores = np.array([35, 72, 48, 90])`?",options:["A single boolean value `True`","A boolean ndarray: `array([False, True, False, True])`","A Python list `[72, 90]`","An integer count `2`"],correctAnswer:1,explanation:"Relational operators on NumPy arrays are vectorized. The comparison `scores >= 50` evaluates element-by-element, returning a boolean ndarray of the exact same shape containing `[False, True, False, True]`."},{id:3,question:"What is the shape of the result when filtering a 2D matrix of shape (4, 5) with a boolean mask `mat[mat > 50]`?",options:["Always a 2D matrix of shape (4, 5)","A 1D vector of shape (k,) where k is the count of True elements","A tuple containing row and column indices","A scalar number"],correctAnswer:1,explanation:"Because different rows in a 2D matrix generally have different numbers of matching elements, NumPy cannot return a rectangular 2D matrix. Therefore, boolean indexing on multidimensional arrays always flattens the matching elements into a 1D vector."},{id:4,question:"Which operators must be used to combine multiple boolean conditions on NumPy arrays?",options:["`and`, `or`, `not`","`&` (AND), `|` (OR), `~` (NOT)","`&&`, `||`, `!`","`AND()`, `OR()`, `NOT()`"],correctAnswer:1,explanation:"In NumPy, you must use bitwise operators `&` (element-wise AND), `|` (element-wise OR), and `~` (element-wise NOT/Inversion). Standard Python keywords `and`/`or` evaluate truthiness of the entire array object, which fails."},{id:5,question:"Why does `scores > 40 and scores < 80` raise a ValueError in Python?",options:["Because Python doesn't support the 'and' keyword","Because Python's 'and' expects a single scalar boolean, but `scores > 40` is an array of booleans, causing 'The truth value of an array with more than one element is ambiguous'","Because scores must be sorted before using 'and'","Because Python converts 'and' into addition"],correctAnswer:1,explanation:"Python's logical `and` evaluates whether the operand as a whole is truthy by calling `bool(operand)`. Because an array contains multiple boolean items, NumPy cannot decide if the entire array is True or False, raising `ValueError: The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()`."},{id:6,question:"Why must parentheses enclose each sub-condition, as in `(scores > 40) & (scores < 80)`?",options:["Because parentheses are optional stylistic syntax in Python","Because bitwise `&` has higher operator precedence than comparison operators (`>`, `<`), causing `40 & scores` to be evaluated first without parentheses","Because NumPy requires all numbers to be in tuples","Because without parentheses, Python executes code in Fortran order"],correctAnswer:1,explanation:"In Python's operator precedence table, `&` binds tighter than `<` and `>`. Writing `scores > 40 & scores < 80` is evaluated as `scores > (40 & scores) < 80`, which causes a TypeError or logical error. Parentheses are strictly mandatory!"},{id:7,question:"How do you implement the Neural Network ReLU (Rectified Linear Unit) activation function on an array in one line using boolean indexing?",options:["arr[arr < 0] = 0","arr = arr.relu()","arr[arr > 0] = 0","np.relu_mask(arr)"],correctAnswer:0,explanation:"The ReLU activation function is defined as f(x) = max(0, x). In NumPy, writing `arr[arr < 0] = 0` finds all negative values and replaces them with 0 in-place."},{id:8,question:"How does `np.where(condition, x, y)` differ from boolean indexing `arr[condition]`?",options:["`np.where(condition, x, y)` acts as a vectorized ternary if-else operator and preserves the original multidimensional shape, whereas `arr[condition]` returns a flattened 1D array","`np.where()` only works on strings","`np.where()` is slower and always deletes unmatched cells","They are identical in all aspects"],correctAnswer:0,explanation:"`np.where(cond, x, y)` evaluates each element: if True it selects `x`, if False it selects `y`. It preserves the exact shape and dimensions of the input array without collapsing or flattening it into 1D."},{id:9,question:"How can you count the total number of students who scored 75 or higher in a 1D array `scores`?",options:["np.sum(scores >= 75) or np.count_nonzero(scores >= 75)","len(scores >= 75)","scores.count(75)","scores.sum_if(75)"],correctAnswer:0,explanation:"In Python/NumPy, `True` evaluates to 1 and `False` to 0 in arithmetic contexts. Thus, `np.sum(scores >= 75)` sums the 1s, directly yielding the count. `np.count_nonzero(scores >= 75)` is an equally fast and explicit alternative."},{id:10,question:"What does `np.any(errors > 0.05)` return?",options:["An array of all errors greater than 0.05","A single boolean `True` if AT LEAST ONE element in `errors` is greater than 0.05, otherwise `False`","A single boolean `True` only if ALL elements are greater than 0.05","The index of the first error"],correctAnswer:1,explanation:"`np.any()` tests whether any element along a given axis evaluates to True. It returns a single scalar boolean `True` if at least one element meets the condition."},{id:11,question:"What does `np.all(accuracies >= 0.90)` return?",options:["A scalar boolean `True` only if EVERY SINGLE element in `accuracies` is >= 0.90, otherwise `False`","A count of all accuracies >= 0.90","A filtered array containing numbers >= 0.90","A string 'ALL PASS'"],correctAnswer:0,explanation:"`np.all()` tests whether all elements evaluate to True. It returns `True` only if every element in the array satisfies the condition."},{id:12,question:"In Machine Learning classification, how do you extract all feature rows from matrix `X` where target label `y == 1`?",options:["X_positive = X[y == 1]","X_positive = X.filter(y == 1)","X_positive = X[:, y == 1]","X_positive = X[y = 1]"],correctAnswer:0,explanation:"`y == 1` produces a 1D boolean mask of shape `(n_samples,)`. Applying `X[y == 1]` indexes along axis 0 (the sample rows) of matrix `X`, extracting all samples belonging to the positive class."},{id:13,question:"How do you filter out NaN (missing) values from a 1D dataset `raw_data`?",options:["clean = raw_data[raw_data != np.nan]","clean = raw_data[~np.isnan(raw_data)]","clean = raw_data.drop_nan()","clean = raw_data[raw_data.not_null()]"],correctAnswer:1,explanation:"Under IEEE 754 floating point standards, `np.nan == np.nan` evaluates to `False`, so `raw_data != np.nan` does NOT work! You must use `np.isnan(raw_data)` and invert it with `~` to select non-NaN elements: `raw_data[~np.isnan(raw_data)]`."},{id:14,question:"How do you cap all outlier values in `arr` that exceed 100 so that no value is greater than 100?",options:["arr[arr > 100] = 100","arr[100] = arr[arr > 100]","arr.cap(100)","arr = arr > 100"],correctAnswer:0,explanation:"`arr[arr > 100] = 100` uses boolean mask assignment to update all elements strictly greater than 100 to the scalar value 100 in-place."},{id:15,question:"What does `(probabilities >= 0.5).astype(int)` do in a binary classification pipeline?",options:["Converts predicted probability floats into discrete binary class labels 0 and 1","Multiplies all probabilities by 50","Throws an error because booleans cannot be cast to integers","Rounds probabilities to 2 decimal places"],correctAnswer:0,explanation:"The condition `probabilities >= 0.5` generates a boolean mask (`True` for >= 0.5, `False` for < 0.5). Calling `.astype(int)` converts `True` -> 1 and `False` -> 0, producing standard binary class predictions."},{id:16,question:"What function returns the tuple of coordinate indices where a boolean mask is True?",options:["np.nonzero(mask) or np.where(mask)","np.indices_of(mask)","mask.get_coordinates()","np.find(mask)"],correctAnswer:0,explanation:"When called with only a condition (no `x` and `y` arguments), `np.where(condition)` is equivalent to `np.nonzero(condition)`. It returns a tuple of index arrays indicating where the condition is True."},{id:17,question:"What does `~` (tilde) do to a boolean mask array `mask`?",options:["It inverts the mask: True becomes False, and False becomes True","It deletes all False elements","It calculates the bitwise average","It shifts the array by one position"],correctAnswer:0,explanation:"The `~` operator performs element-wise logical NOT inversion. For example, `~np.array([True, False])` produces `array([False, True])`."},{id:18,question:"How do you select all elements in `arr` that are divisible by 3 and greater than 20?",options:["arr[(arr % 3 == 0) & (arr > 20)]","arr[arr % 3 == 0 and arr > 20]","arr[arr % 3 == 0, arr > 20]","arr((arr % 3 == 0) && (arr > 20))"],correctAnswer:0,explanation:"`arr % 3 == 0` checks divisibility by 3, `arr > 20` checks magnitude. Combining them with bitwise `&` and wrapping in parentheses yields `arr[(arr % 3 == 0) & (arr > 20)]`."},{id:19,question:"What happens if a boolean mask has a shape of (5,) but the array being indexed has a shape of (6,)?",options:["NumPy automatically pads the mask with False","NumPy raises an IndexError: boolean index did not match indexed array along dimension 0; dimension is 6 but corresponding boolean dimension is 5","NumPy ignores the 6th element silently","NumPy repeats the mask"],correctAnswer:1,explanation:"Boolean mask dimensions must match the indexed dimension exactly (or be broadcastable). A mismatch in axis length raises an `IndexError`."},{id:20,question:"How do you replace all NaN values in an array `data` with the mean of the non-NaN values?",options:["mean_val = np.nanmean(data); data[np.isnan(data)] = mean_val","data[data == np.nan] = data.mean()","data.fillna(data.mean())","data[np.isnan(data)] = np.nan"],correctAnswer:0,explanation:"`np.nanmean(data)` computes the mean ignoring NaNs. Then, boolean mask assignment `data[np.isnan(data)] = mean_val` replaces all NaN entries with the calculated mean in-place."},{id:21,question:"If `arr = np.array([10, 20, 30, 40, 50])`, what is `arr[np.array([True, False, True, False, True])]`?",options:["`array([10, 30, 50])`","`array([20, 40])`","`array([True, True, True])`","`array([10, 20, 30, 40, 50])`"],correctAnswer:0,explanation:"The boolean mask has `True` at index 0, 2, and 4. Indexing `arr` with this mask extracts elements at those indices: `[10, 30, 50]`."},{id:22,question:"How does boolean indexing compare in speed to Python list comprehensions `[x for x in lst if x > 50]`?",options:["NumPy boolean indexing runs 50x-100x faster in compiled C without Python interpreter overhead or dynamic type checking","List comprehensions are faster because they don't use masks","They have identical performance","List comprehensions use GPU acceleration"],correctAnswer:0,explanation:"NumPy performs vectorized boolean evaluations and element extractions in compiled C loops with contiguous memory buffers and CPU SIMD instructions, making it orders of magnitude faster than Python bytecode loops."},{id:23,question:"What is the result of `np.sum(np.array([True, True, False, True, False]))`?",options:["3","5","True","TypeError"],correctAnswer:0,explanation:"In numerical aggregations, NumPy treats `True` as integer 1 and `False` as integer 0. The sum of 3 Trues and 2 Falses is 1 + 1 + 0 + 1 + 0 = 3."},{id:24,question:"How do you extract all elements in matrix `mat` that fall within 2 standard deviations of the mean (Z-score outlier filtering)?",options:["mat[np.abs(mat - np.mean(mat)) <= 2 * np.std(mat)]","mat[mat.z_score() <= 2]","mat[mat.mean() +- 2 * mat.std()]","np.filter_outliers(mat, 2)"],correctAnswer:0,explanation:"The 2-sigma rule filters elements where the absolute deviation from the mean `|x - mu|` is less than or equal to `2 * sigma`. In NumPy, this is expressed as `mat[np.abs(mat - np.mean(mat)) <= 2 * np.std(mat)]`."},{id:25,question:"What is Sukanta Hui's golden rule when combining multiple filtering criteria in Barrackpore student data processing?",options:["Always wrap each condition in parentheses `(cond1) & (cond2)` and never use `and` / `or`","Always convert the array to strings first","Always filter one condition per for-loop","Never filter more than 100 rows at a time"],correctAnswer:0,explanation:"To avoid the fatal operator precedence trap where bitwise `&` binds tighter than comparisons, always enclose every individual comparison in parentheses `(scores >= 40) & (scores <= 100)` and strictly avoid Python's `and`/`or` keywords."}],W=[{id:"part1",fileName:"01_boolean_mask_generation_and_filtering.py",title:"1. Boolean Masking & 1D Collapsing Rule",badge:"Masks & Filtering",code:ye,summary:"Demonstrates comparison predicate vectors, element counting, and why 2D matrix masking returns a 1D copy."},{id:"part2",fileName:"02_compound_logical_conditions_and_bitwise.py",title:"2. Compound Bitwise &, |, ~ Conditions",badge:"Bitwise Operators",code:Ne,summary:"Covers & / | / ~ operators, mandatory parentheses, and explains why Python keywords 'and'/'or' throw ambiguous truth errors."},{id:"part3",fileName:"03_conditional_mutation_and_relu.py",title:"3. In-Place Mutation & Neural ReLU",badge:"ReLU & np.where",code:we,summary:"Implements in-place ReLU activation (x[x < 0] = 0) and branchless ternary selection using np.where()."},{id:"part4",fileName:"04_ml_outlier_filtering_and_nan_removal.py",title:"4. ML Outlier & NaN Data Cleaning",badge:"ML Data Cleaning",code:je,summary:"Cleans dirty datasets with np.isnan(), synchronized row filtering of X and y, and Z-Score outlier removal."}],E=[{name:"Debangshu",score:78,attendance:92,status:"Pass"},{name:"Susmita",score:42,attendance:65,status:"Fail"},{name:"Swadeep",score:91,attendance:95,status:"Pass"},{name:"Tuhina",score:35,attendance:50,status:"Fail"},{name:"Sachin",score:88,attendance:88,status:"Pass"},{name:"Mahima",score:59,attendance:76,status:"Pass"},{name:"Abhronila",score:95,attendance:98,status:"Pass"},{name:"Rohan",score:48,attendance:62,status:"Fail"},{name:"Priyanka",score:83,attendance:84,status:"Pass"}],_e=[{id:"pass",label:"Pass (Score >= 50)",minScore:50,maxScore:100,syntax:"scores >= 50"},{id:"distinction",label:"Distinction (Score >= 75)",minScore:75,maxScore:100,syntax:"scores >= 75"},{id:"remedial",label:"Remedial (Score < 50)",minScore:0,maxScore:49,syntax:"scores < 50"},{id:"mid_range",label:"Mid-Range (60 <= Score <= 85)",minScore:60,maxScore:85,syntax:"(scores >= 60) & (scores <= 85)"}],Se=()=>{const[o,T]=l.useState("interactive_masker"),[N,A]=l.useState("part1"),b=W.find(a=>a.id===N)||W[0],[m,g]=l.useState(50),[x,w]=l.useState(100),[d,y]=l.useState([-3.2,4.5,-.8,6.1,-2,1.4]),h=a=>{g(a.minScore),w(a.maxScore)},r=a=>a>=m&&a<=x,i=E.filter(a=>r(a.score));E.map(a=>r(a.score));const S=d.map(a=>a<0?0:a),_=(a,u)=>{const p=[...d];p[a]=parseFloat(u)||0,y(p)};return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 8"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"🎭 Boolean Indexing & Masking"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:"arr[mask] • (a > 50) & (b < 90) • arr[arr < 0] = 0"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering vectorized boolean masks, bitwise compound logic, in-place ReLU activation, and ML outlier filtering."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"interactive_masker",label:"🎛️ Interactive Boolean Masker",icon:"🎭"},{id:"relu_simulator",label:"⚡ In-Place Mutation & ReLU",icon:"🧠"},{id:"compound_bitwise",label:"📏 Compound Logic (&, |, ~)",icon:"🧩"},{id:"ml_data_cleaning",label:"🤖 ML Cleaning & Class Subsetting",icon:"🧹"}].map(a=>e.jsxs("button",{onClick:()=>T(a.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${o===a.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:a.icon}),e.jsx("span",{children:a.label})]},a.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[o==="interactive_masker"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🎛️ Interactive Student Exam Score Filter & Boolean Mask Generator"})}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Adjust score boundaries to see how NumPy generates a boolean array of True/False and filters the matching elements in real time."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:_e.map(a=>e.jsx("button",{onClick:()=>h(a),className:"px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-300 border border-slate-700 hover:border-emerald-500 hover:text-emerald-300 transition-all",children:a.label},a.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Minimum Score Threshold (",e.jsxs("code",{className:"text-emerald-400",children:[">= ",m]}),"):"]}),e.jsx("input",{type:"range",min:"0",max:"100",value:m,onChange:a=>g(Math.min(x,parseInt(a.target.value,10))),className:"w-full accent-emerald-500"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-400 mb-1",children:["Maximum Score Threshold (",e.jsxs("code",{className:"text-blue-400",children:["<= ",x]}),"):"]}),e.jsx("input",{type:"range",min:"0",max:"100",value:x,onChange:a=>w(Math.max(m,parseInt(a.target.value,10))),className:"w-full accent-blue-500"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-3 py-1 rounded-md text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-mono",children:["mask = (scores >= ",m,") & (scores <= ",x,")"]}),e.jsxs("span",{className:"text-xs text-slate-300",children:["Matches: ",e.jsx("strong",{className:"text-emerald-400",children:i.length})," of"," ",e.jsx("strong",{className:"text-white",children:E.length})," students (",Math.round(i.length/E.length*100),"%)"]})]}),e.jsx("code",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded border border-slate-800",children:"filtered = scores[mask]"})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6",children:E.map((a,u)=>{const p=r(a.score);return e.jsxs("div",{className:`p-3 rounded-xl border transition-all ${p?"bg-emerald-950/20 border-emerald-500/50 shadow-md shadow-emerald-950/30":"bg-slate-950/60 border-slate-800/80 opacity-50"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"text-xs font-bold text-white",children:a.name}),e.jsxs("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${p?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800 text-slate-500"}`,children:["mask[",u,"] = ",p?"True":"False"]})]}),e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[e.jsxs("span",{children:["Score: ",e.jsx("strong",{className:p?"text-emerald-300":"text-slate-400",children:a.score})]}),e.jsxs("span",{children:["Att: ",a.attendance,"%"]})]})]},u)})}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs uppercase font-bold tracking-wider text-slate-400",children:"Resulting 1D Vector: scores[mask]"}),e.jsxs("span",{className:"text-xs font-mono text-emerald-400",children:["shape: (",i.length,",) • ndim: 1"]})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:i.length>0?i.map((a,u)=>e.jsxs("span",{className:"px-3 py-1 bg-gradient-to-r from-emerald-600/30 to-blue-600/30 border border-emerald-500/40 rounded-lg text-xs font-mono font-bold text-white",children:[a.name,": ",a.score]},u)):e.jsx("span",{className:"text-xs text-slate-500 italic",children:"No student scores matched this criteria."})})]})]})}),o==="relu_simulator"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧠 In-Place Conditional Mutation: Neural Network ReLU Activation"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["In deep learning, the Rectified Linear Unit (ReLU) activation ",e.jsx("code",{className:"text-emerald-400",children:"f(x) = max(0, x)"})," replaces all negative values with 0. In NumPy, this is executed in-place via ",e.jsx("code",{className:"text-white font-mono",children:"arr[arr < 0] = 0"}),"."]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6",children:d.map((a,u)=>e.jsxs("div",{className:"bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono block",children:["Neuron x[",u,"]"]}),e.jsx("input",{type:"number",step:"0.5",value:a,onChange:p=>_(u,p.target.value),className:`w-full bg-slate-900 border rounded px-2 py-1 text-xs font-mono font-bold text-center focus:outline-none ${a<0?"border-rose-500/50 text-rose-300":"border-emerald-500/50 text-emerald-300"}`}),e.jsx("div",{className:"text-[10px] text-center font-mono",children:a<0?e.jsx("span",{className:"text-rose-400 font-semibold",children:"Negative ➔ 0"}):e.jsxs("span",{className:"text-emerald-400 font-semibold",children:["Kept: ",a]})})]},u))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"1. Pre-Activation Tensor (Raw Logits)"}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["raw_x = np.array([",d.join(", "),"])"]})}),e.jsx("div",{className:"flex flex-wrap gap-2",children:d.map((a,u)=>e.jsx("span",{className:`px-2.5 py-1 rounded text-xs font-mono ${a<0?"bg-rose-500/20 text-rose-300 border border-rose-500/40":"bg-slate-800 text-slate-300 border border-slate-700"}`,children:a},u))})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider",children:"2. Post-Activation (After arr[arr < 0] = 0)"}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-emerald-300 border border-slate-800",children:e.jsx("code",{children:"raw_x[raw_x < 0] = 0 # In-place zero clamping!"})}),e.jsx("div",{className:"flex flex-wrap gap-2",children:S.map((a,u)=>e.jsx("span",{className:`px-2.5 py-1 rounded text-xs font-mono font-bold ${a===0&&d[u]<0?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/50":"bg-slate-800 text-slate-300 border border-slate-700"}`,children:a},u))})]})]})]})}),o==="compound_bitwise"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"📏 Compound Boolean Expressions & Operator Precedence"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["Learn why bitwise operators (",e.jsx("code",{className:"text-emerald-400",children:"&"}),", ",e.jsx("code",{className:"text-blue-400",children:"|"}),", ",e.jsx("code",{className:"text-purple-400",children:"~"}),") are mandatory in NumPy and how the parentheses rule prevents catastrophic syntax errors."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm font-mono font-bold text-emerald-300 bg-slate-800 px-2 py-1 rounded",children:"& (Bitwise AND)"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Element-wise AND"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Evaluates to ",e.jsx("code",{className:"text-emerald-400",children:"True"})," only when BOTH conditions are met simultaneously."]}),e.jsx("div",{className:"bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsx("code",{children:"(scores >= 50) & (scores <= 80)"})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm font-mono font-bold text-blue-300 bg-slate-800 px-2 py-1 rounded",children:"| (Bitwise OR)"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Element-wise OR"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Evaluates to ",e.jsx("code",{className:"text-blue-400",children:"True"})," if AT LEAST ONE condition is satisfied."]}),e.jsx("div",{className:"bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsx("code",{children:"(scores < 40) | (scores > 90)"})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm font-mono font-bold text-purple-300 bg-slate-800 px-2 py-1 rounded",children:"~ (Bitwise NOT)"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Inversion / Negation"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Flips True to False and False to True across the entire boolean array."}),e.jsx("div",{className:"bg-slate-950 p-2.5 rounded font-mono text-[11px] text-slate-300 border border-slate-800",children:e.jsx("code",{children:"non_failed = scores[~(scores < 50)]"})})]})]}),e.jsxs("div",{className:"bg-rose-950/30 border border-rose-500/50 rounded-xl p-5 space-y-3",children:[e.jsx("h3",{className:"text-sm font-bold text-rose-300 flex items-center gap-2",children:e.jsx("span",{children:"🚨 The Mandatory Parentheses Rule"})}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["In Python, the bitwise operator ",e.jsx("code",{className:"text-rose-300",children:"&"})," has a higher precedence than comparison operators (",e.jsx("code",{className:"text-white",children:">"}),", ",e.jsx("code",{className:"text-white",children:"<"}),")."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-3 bg-slate-900/80 rounded border border-rose-500/40 text-rose-300",children:[e.jsx("p",{className:"text-slate-500 font-sans font-bold",children:"❌ Fatal Error (Without Parentheses):"}),e.jsx("p",{className:"mt-1",children:"scores > 50 & scores < 80"}),e.jsx("p",{className:"text-[10px] text-slate-400 font-sans mt-1",children:"Evaluated as: scores > (50 & scores) < 80 ➔ Crashes!"})]}),e.jsxs("div",{className:"p-3 bg-slate-900/80 rounded border border-emerald-500/40 text-emerald-300",children:[e.jsx("p",{className:"text-slate-500 font-sans font-bold",children:"✅ Correct Form (With Parentheses):"}),e.jsx("p",{className:"mt-1",children:"(scores > 50) & (scores < 80)"}),e.jsx("p",{className:"text-[10px] text-slate-400 font-sans mt-1",children:"Evaluates both sub-masks first, then performs element-wise AND."})]})]})]})]})}),o==="ml_data_cleaning"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🤖 4 Essential Machine Learning Use Cases"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"From outlier elimination to missing value filtering, boolean indexing is the backbone of ML data preparation."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"📊"}),e.jsx("h3",{className:"text-sm font-bold text-emerald-400",children:"1. Statistical Outlier Removal (3-Sigma Rule)"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Filter out anomalous data points located more than 3 standard deviations away from the mean."}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["mu = np.mean(X)",e.jsx("br",{}),"sigma = np.std(X)",e.jsx("br",{}),"clean_X = X[np.abs(X - mu) <= 3 * sigma]"]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"🩹"}),e.jsx("h3",{className:"text-sm font-bold text-blue-400",children:"2. Missing Value / NaN Filtering"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Never use ",e.jsx("code",{className:"text-white",children:"x != np.nan"}),"! Always use ",e.jsx("code",{className:"text-blue-300",children:"~np.isnan()"})," to remove corrupted float NaNs."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# Select non-NaN rows only",e.jsx("br",{}),"valid_data = raw_data[~np.isnan(raw_data)]"]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"🎯"}),e.jsx("h3",{className:"text-sm font-bold text-purple-400",children:"3. Class-Specific Feature Subsetting"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:["Extract all sample feature rows in matrix ",e.jsx("code",{className:"text-white",children:"X"})," belonging to class 1 for visualization or balancing."]}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["# y is 1D array of target labels",e.jsx("br",{}),"X_positive = X[y == 1]",e.jsx("br",{}),"X_negative = X[y == 0]"]})})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"⚖️"}),e.jsx("h3",{className:"text-sm font-bold text-amber-400",children:"4. Binary Classification Thresholding"})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Convert model probabilities into discrete 0/1 predictions using vectorized comparison and dtype casting."}),e.jsx("div",{className:"bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["probs = model.predict_proba(X_test)[:, 1]",e.jsx("br",{}),"preds = (probs >= 0.5).astype(int)"]})})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect boolean filtering, compound bitwise conditions, ReLU mutation, or ML outlier cleaning"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:W.map(a=>e.jsxs("button",{onClick:()=>A(a.id),className:`p-3 rounded-xl border text-left transition-all ${N===a.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${N===a.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:a.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:a.title})]},a.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:b.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:b.summary})]})}),e.jsx(P,{fileModule:b.code,title:b.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Boolean Indexing Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. Using Python `and` / `or` Keywords"}),e.jsxs("p",{children:["Writing ",e.jsx("code",{className:"text-white",children:"a > 0 and a < 10"})," crashes with ",e.jsx("code",{className:"text-rose-300",children:"ValueError: The truth value of an array is ambiguous"}),". Always use ",e.jsx("code",{className:"text-emerald-400",children:"(a > 0) & (a < 10)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. Comparing Directly with NaN: `x == np.nan`"}),e.jsxs("p",{children:["By IEEE 754 standard, ",e.jsx("code",{className:"text-white",children:"np.nan == np.nan"})," is ",e.jsx("code",{className:"text-rose-300",children:"False"}),". Therefore, ",e.jsx("code",{className:"text-white",children:"arr[arr == np.nan]"})," matches NOTHING! Always use ",e.jsx("code",{className:"text-blue-300",children:"np.isnan(arr)"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Expecting 2D Output from 2D Boolean Masking"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"mat[mat > 50]"})," always returns a 1D vector because the count of True items per row varies. Use ",e.jsx("code",{className:"text-purple-300",children:"np.where(mat > 50, mat, 0)"})," if you must preserve 2D shape."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Boolean Mask Dimension Mismatch"}),e.jsxs("p",{children:["Indexing an array of length 10 with a boolean mask of length 9 raises an ",e.jsx("code",{className:"text-rose-300",children:"IndexError"}),". Ensure masks match the target axis dimension."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, why does NumPy give an error when I use 'and' between two conditions on an array of marks?",answer:"Debangshu, Python's 'and' keyword tries to evaluate the entire array as a single boolean entity. Since an array has many booleans, Python complains that its truth value is ambiguous! To check element-by-element, we must use the bitwise '&' operator wrapped in parentheses: (marks >= 40) & (marks <= 80)."},{student:"Susmita",avatar:"👩‍💻",question:"How does NumPy count the number of passed students with np.sum(scores >= 50)?",answer:"Susmita, in Python and NumPy, boolean True is mathematically treated as 1, and False as 0! When np.sum() adds up all the True (1) and False (0) values in the mask, it gives the exact count of students who passed."},{student:"Swadeep",avatar:"👨‍🎓",question:"If I want to replace all negative numbers in my neural network weights with 0, is arr[arr < 0] = 0 faster than a Python for-loop?",answer:"Infinitely faster, Swadeep! arr[arr < 0] = 0 executes entirely inside compiled C without Python interpreter overhead. On a 1-million weight tensor, it runs in under 1 millisecond compared to 200+ milliseconds with a Python loop."}].map((a,u)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:a.avatar}),e.jsxs("span",{children:[a.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',a.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:a.answer})]})]},u))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[U.length," Questions & Answers"]})]}),e.jsx(M,{questions:U})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic8_note.txt"})]}),e.jsx(R,{text:ve,fileName:"topic8_note.txt"})]}),e.jsx(F,{})]})]})},Be=Object.freeze(Object.defineProperty({__proto__:null,default:Se},Symbol.toStringTag,{value:"Module"})),Te=`"""\r
================================================================================\r
Topic 9 - Script 01: Integer Array (Fancy) Indexing Basics & Copy Proof\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Passing arrays/lists of integer indices: arr[[idx1, idx2, idx3]]\r
- Arbitrary ordering, repetitions, and negative index wrapping\r
- Golden NumPy Rule: Fancy Indexing ALWAYS creates a COPY (never a view)\r
- Verifying memory independence via arr.base is None\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_fancy_basics():\r
    print("=" * 65)\r
    print("1. 1D INTEGER ARRAY INDEXING")\r
    print("=" * 65)\r
\r
    arr = np.array([10, 20, 30, 40, 50, 60, 70, 80])\r
    print("Original Vector:", arr)\r
\r
    # Select specific indices in arbitrary order\r
    indices = [0, 4, 2, 7]\r
    selected = arr[indices]\r
    print(f"arr[{indices}] ->", selected)\r
\r
    # Duplicated indices\r
    dup_indices = [1, 1, 3, 3]\r
    print(f"arr[{dup_indices}] ->", arr[dup_indices])\r
\r
    print("\\n" + "=" * 65)\r
    print("2. PROOF THAT FANCY INDEXING CREATES A NEW COPY (NOT A VIEW)")\r
    print("=" * 65)\r
\r
    extracted_copy = arr[[0, 1, 2]]\r
    print("extracted_copy.base is None:", extracted_copy.base is None, "(Allocated independent RAM!)")\r
\r
    # Mutating extracted copy\r
    extracted_copy[0] = 9999\r
    print("Mutated copy      :", extracted_copy)\r
    print("Original Vector   :", arr, " (Safe & Unaltered!)")\r
\r
if __name__ == "__main__":\r
    demonstrate_fancy_basics()\r
`,Ae=`"""\r
================================================================================\r
Topic 9 - Script 02: Paired Coordinates vs Rectangular Subgrids (np.ix_)\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- The Paired Coordinates Rule: arr[[r1, r2], [c1, c2]] extracts (r1, c1) and (r2, c2)\r
- Common beginner pitfall: expecting a 2x2 matrix instead of a 1D vector of pairs\r
- Using np.ix_(rows, cols) to properly extract rectangular sub-matrices\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_paired_vs_mesh():\r
    print("=" * 65)\r
    print("1. THE PAIRED COORDINATES BEHAVIOR (ZIP MATCHING)")\r
    print("=" * 65)\r
\r
    # 4x4 matrix\r
    matrix = np.array([\r
        [10, 11, 12, 13],\r
        [20, 21, 22, 23],\r
        [30, 31, 32, 33],\r
        [40, 41, 42, 43]\r
    ])\r
    print("Master Matrix (4x4):\\n", matrix)\r
\r
    # When passing two index arrays [0, 2] and [1, 3]:\r
    # NumPy pairs them as points: (row 0, col 1) -> 11, and (row 2, col 3) -> 33\r
    paired_result = matrix[[0, 2], [1, 3]]\r
    print("\\nmatrix[[0, 2], [1, 3]]:", paired_result)\r
    print("Notice: Shape is (2,) because it extracted coordinates (0,1) and (2,3)!")\r
\r
    print("\\n" + "=" * 65)\r
    print("2. RECTANGULAR SUB-MATRIX EXTRACTION WITH np.ix_()")\r
    print("=" * 65)\r
    \r
    # What if Debangshu wants the full 2x2 sub-matrix at rows (0, 2) and cols (1, 3)?\r
    # We use np.ix_() to create an open 2D mesh!\r
    sub_matrix = matrix[np.ix_([0, 2], [1, 3])]\r
    print("matrix[np.ix_([0, 2], [1, 3])]:\\n", sub_matrix)\r
    print("Shape:", sub_matrix.shape, "<- Proper 2x2 rectangular sub-matrix!")\r
\r
if __name__ == "__main__":\r
    demonstrate_paired_vs_mesh()\r
`,Ie=`"""\r
================================================================================\r
Topic 9 - Script 03: In-Place Modification & Repeated Index Buffering (np.add.at)\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Mutating original arrays via fancy assignment: arr[indices] = new_values\r
- The Repeated Index Race Condition: arr[[1, 1, 1]] += 1 only increments ONCE\r
- Using np.add.at(arr, indices, values) for unbuffered histogram accumulation\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_fancy_mutations():\r
    print("=" * 65)\r
    print("1. DIRECT IN-PLACE FANCY ASSIGNMENT")\r
    print("=" * 65)\r
\r
    arr = np.zeros(6, dtype=int)\r
    print("Initial Array:", arr)\r
\r
    # Overwrite indices 0, 2, 4 with 100, 200, 300\r
    arr[[0, 2, 4]] = [100, 200, 300]\r
    print("After arr[[0, 2, 4]] = [100, 200, 300]:", arr)\r
\r
    print("\\n" + "=" * 65)\r
    print("2. THE REPEATED INDEX RACE CONDITION TRAP")\r
    print("=" * 65)\r
    \r
    counts = np.zeros(5, dtype=int)\r
    # Sachin tries to increment index 1 three times:\r
    counts[[1, 1, 1]] += 1\r
    print("counts[[1, 1, 1]] += 1 Result:", counts)\r
    print("TRAP EXPLANATION: Standard Python buffered evaluation reads counts[1]=0 once,")\r
    print("adds 1, and writes 1 back three times. Final value is 1, NOT 3!")\r
\r
    print("\\n" + "=" * 65)\r
    print("3. THE FIX: np.add.at() FOR UNBUFFERED ACCUMULATION")\r
    print("=" * 65)\r
    \r
    correct_counts = np.zeros(5, dtype=int)\r
    np.add.at(correct_counts, [1, 1, 1, 3], 1)\r
    print("np.add.at(correct_counts, [1, 1, 1, 3], 1) Result:", correct_counts)\r
    print("Index 1 was correctly incremented 3 times -> value is 3!")\r
\r
if __name__ == "__main__":\r
    demonstrate_fancy_mutations()\r
`,De=`"""\r
================================================================================\r
Topic 9 - Script 04: Stochastic Mini-Batch Sampling & Dataset Shuffling\r
================================================================================\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
Students: Debangshu, Susmita, Swadeep, Tuhina, Sachin, Mahima, Abhronila\r
\r
Key Concepts Covered:\r
- Stochastic Gradient Descent (SGD) mini-batch extraction using fancy indexing\r
- Generating random index permutations with np.random.permutation(n)\r
- Shuffling feature matrix X and target labels y in perfect synchrony\r
================================================================================\r
"""\r
\r
import numpy as np\r
\r
def demonstrate_sgd_sampling():\r
    print("=" * 65)\r
    print("ML PIPELINE: Stochastic Mini-Batch Extraction & Shuffling")\r
    print("=" * 65)\r
\r
    np.random.seed(42)\r
    n_samples = 10\r
    n_features = 3\r
\r
    # Generate student feature dataset X and target labels y\r
    X = np.random.randint(50, 100, size=(n_samples, n_features))\r
    y = np.array([0, 1, 1, 0, 1, 0, 1, 1, 0, 0])\r
\r
    print("Master Feature Matrix X (10 samples):\\n", X)\r
    print("Master Labels y:", y)\r
\r
    print("\\n" + "=" * 65)\r
    print("1. SHUFFLING X AND y SYNCHRONOUSLY")\r
    print("=" * 65)\r
    \r
    # Generate random permutation of indices 0 to 9\r
    shuffled_indices = np.random.permutation(n_samples)\r
    print("Shuffled Index Order:", shuffled_indices)\r
\r
    # Apply permutation to both X and y simultaneously\r
    X_shuffled = X[shuffled_indices]\r
    y_shuffled = y[shuffled_indices]\r
\r
    print("\\nShuffled X (Top 3 rows):\\n", X_shuffled[:3])\r
    print("Shuffled y (Top 3 items):", y_shuffled[:3])\r
\r
    print("\\n" + "=" * 65)\r
    print("2. EXTRACTING RANDOM MINI-BATCH (BATCH_SIZE = 4)")\r
    print("=" * 65)\r
    \r
    batch_size = 4\r
    batch_indices = np.random.choice(n_samples, size=batch_size, replace=False)\r
    print("Sampled Batch Indices:", batch_indices)\r
\r
    X_batch = X[batch_indices]\r
    y_batch = y[batch_indices]\r
\r
    print(f"X_batch Shape {X_batch.shape}:\\n", X_batch)\r
    print(f"y_batch Shape {y_batch.shape}:", y_batch)\r
\r
if __name__ == "__main__":\r
    demonstrate_sgd_sampling()\r
`,ke=`========================================================\r
NUMPY ESSENTIALS — TOPIC 9: FANCY INDEXING (INTEGER ARRAYS)\r
Coder & AccoTax | Sukanta Hui | Barrackpore, West Bengal\r
Subject: Machine Learning (BCAC701B) | Segment 9 • Module 1\r
========================================================\r
\r
1. WHAT IS FANCY INDEXING?\r
---------------------------\r
Fancy indexing means passing an array or list of integer indices to\r
access or modify multiple non-sequential elements simultaneously.\r
\r
2. 1D FANCY INDEXING:\r
----------------------\r
  arr = np.array([10, 20, 30, 40, 50, 60])\r
  indices = [1, 4, 2]\r
  selected = arr[indices]  # array([20, 50, 30])\r
  *Rule: The output array inherits the shape of the index array!\r
  arr[np.array([[0, 1], [2, 3]])] -> returns a (2, 2) array!\r
\r
3. 2D FANCY INDEXING & COORDINATE PAIRING:\r
-------------------------------------------\r
1. Selecting Specific Rows:\r
   mat[[0, 2, 3]]       -> Extracts rows 0, 2, and 3\r
\r
2. Element-Wise Coordinate Pairing:\r
   mat[[0, 2], [1, 3]]  -> Extracts elements at (0, 1) and (2, 3)\r
   *It does NOT return a 2x2 grid!\r
\r
3. Rectangular Subgrid Selection (np.ix_):\r
   mat[np.ix_([0, 2], [1, 3])] -> Returns a 2x2 submatrix\r
\r
4. Feature Column Selection:\r
   X[:, [0, 2, 4]]      -> All rows, but only features 0, 2, and 4\r
\r
4. CRITICAL RULE: FANCY INDEXING ALWAYS RETURNS A COPY!\r
--------------------------------------------------------\r
  - Slicing (arr[1:4])       -> Zero-copy VIEW (shares RAM)\r
  - Fancy Indexing (arr[[1, 3]]) -> ALWAYS allocates a new COPY in RAM!\r
  - Check: arr[[0, 1]].base is None (Owns its own memory buffer)\r
\r
5. IN-PLACE ASSIGNMENT & REPEATED INDEX TRAP:\r
----------------------------------------------\r
  arr[[1, 3]] = 999     # Updates elements 1 and 3 in-place\r
  arr[[0, 0]] += 1      # ⚠️ TRAP: Only increments once!\r
  # To accumulate repeated indices correctly, use:\r
  np.add.at(arr, [0, 0], 1)  # Increments arr[0] twice!\r
\r
6. MACHINE LEARNING APPLICATIONS:\r
----------------------------------\r
1. Mini-Batch Sampling for SGD:\r
   batch_idx = np.random.choice(len(X), size=32, replace=False)\r
   X_batch, y_batch = X[batch_idx], y[batch_idx]\r
\r
2. Dataset Shuffling:\r
   perm = np.random.permutation(len(X))\r
   X_shuffled, y_shuffled = X[perm], y[perm]\r
\r
3. Extracting True Class Logits (Cross-Entropy Loss):\r
   loss_probs = probs[np.arange(batch_size), true_labels]\r
\r
4. Selecting Important Features:\r
   X_filtered = X[:, top_k_feature_indices]\r
\r
7. QUICK REVISION CHECKLIST:\r
-----------------------------\r
  □ Pass lists/arrays of integers to index non-contiguous items\r
  □ Result shape matches the index array's shape\r
  □ Paired indices arr[[r1, r2], [c1, c2]] extract coordinates (r1,c1), (r2,c2)\r
  □ Use np.ix_() or [rows][:, cols] to extract 2D cross-product grids\r
  □ Fancy indexing creates a COPY (modifying it won't affect original)\r
  □ In-place assignment arr[idx] = val mutates original array\r
  □ Essential for ML mini-batches, shuffling, and feature subsets\r
\r
========================================================\r
Coder & AccoTax | www.codernaccotax.co.in\r
========================================================\r
`,G=[{id:1,question:"What is Fancy Indexing in NumPy?",options:["Passing arrays or lists of integer indices to access or modify multiple elements at arbitrary positions simultaneously","Formatting arrays with custom CSS colors and fonts","Indexing arrays using floating point decimals","Using complex numbers to access imaginary dimensions"],correctAnswer:0,explanation:"Fancy indexing is the term for indexing NumPy arrays using integer arrays, Python lists, or tuples of indices. It allows you to select arbitrary subsets of elements in any desired order and repetition."},{id:2,question:"What is the critical memory difference between standard slicing and fancy indexing?",options:["Slicing returns a zero-copy VIEW, while fancy indexing ALWAYS creates and returns a brand-new COPY in memory","Fancy indexing returns a VIEW, while slicing returns a COPY","Both slicing and fancy indexing always create deep copies","Both slicing and fancy indexing always return zero-copy views"],correctAnswer:0,explanation:"Standard slicing (e.g. `arr[1:4]`) creates a zero-copy view sharing the original memory buffer. Fancy indexing (e.g. `arr[[1, 3, 5]]`) ALWAYS allocates a new independent array in RAM (so `result.base` is `None`)."},{id:3,question:"What determines the shape of the array returned by fancy indexing?",options:["The shape of the index array, NOT the shape of the indexed array","The original shape of the array being indexed","It is always a 1D vector regardless of the index shape","It always matches the total size of the original array"],correctAnswer:0,explanation:"In NumPy fancy indexing, the output array reflects the exact shape and dimensionality of the integer index array. For example, indexing a 1D array of 10 items with a (2, 2) index array `arr[np.array([[0, 1], [2, 3]])]` yields a 2D array of shape (2, 2)."},{id:4,question:"What does `mat[[0, 2], [1, 3]]` return on a 4x4 matrix `mat`?",options:["A 1D array of 2 elements: `[mat[0, 1], mat[2, 3]]` (paired coordinates)","A 2x2 rectangular submatrix containing rows 0,2 and cols 1,3","A 4x4 boolean mask","An IndexError"],correctAnswer:0,explanation:"When you pass two 1D integer arrays of equal length to a 2D matrix, NumPy pairs them up coordinate-by-coordinate: element 1 is `(0, 1)` and element 2 is `(2, 3)`. The result is a 1D array of length 2, NOT a 2x2 grid!"},{id:5,question:"How do you extract a full 2x2 rectangular submatrix for rows [0, 2] and columns [1, 3] using fancy indexing?",options:["`mat[np.ix_([0, 2], [1, 3])]` or `mat[[0, 2]][:, [1, 3]]`","`mat[[0, 2], [1, 3]]`","`mat[[0, 2] * [1, 3]]`","`mat.grid([0, 2], [1, 3])`"],correctAnswer:0,explanation:"`np.ix_([0, 2], [1, 3])` constructs an open 2D mesh of indices that selects the Cartesian product / cross-grid of rows and columns, correctly returning a 2x2 rectangular submatrix."},{id:6,question:"How do you select specific feature columns 0, 2, and 4 from a 2D dataset matrix `X`?",options:["X[:, [0, 2, 4]]","X[[0, 2, 4], :]","X[[0, 2, 4]]","X.columns([0, 2, 4])"],correctAnswer:0,explanation:"`X[:, [0, 2, 4]]` uses a colon `:` for axis 0 (keeping all rows/samples) and the integer list `[0, 2, 4]` for axis 1 to select only features at column indices 0, 2, and 4."},{id:7,question:"If `sub = arr[[1, 2]]` and you execute `sub[0] = 999`, what happens to `arr[1]`?",options:["It remains completely unchanged because `sub` is an independent COPY","It changes to 999","It raises a ReadOnlyError","The entire array is reset to 0"],correctAnswer:0,explanation:"Because fancy indexing creates an independent copy, mutating `sub` has zero effect on the original `arr`. To verify this, check `sub.base is None`."},{id:8,question:"Does direct in-place fancy index assignment like `arr[[0, 3]] = 999` mutate the original array?",options:["Yes, in-place fancy index assignment modifies elements 0 and 3 in the original array","No, it creates a copy and discards the assignment","It raises a SyntaxError","Only if `arr` is 2-dimensional"],correctAnswer:0,explanation:"When fancy indexing appears on the left side of an assignment operator (`arr[indices] = values`), NumPy directly modifies the target elements in-place within the original array buffer."},{id:9,question:"What happens if you execute `arr = np.zeros(5); arr[[0, 0, 0]] += 1`?",options:["`arr[0]` becomes 1 (incremented only once due to buffered assignment)","`arr[0]` becomes 3 (incremented 3 times)","NumPy raises a DuplicateIndexError","`arr[0]` becomes 0"],correctAnswer:0,explanation:"This is a famous NumPy trap! In `arr[idx] += 1`, Python extracts `arr[idx]` into a temporary buffer, increments it, and writes it back once. Since index 0 is extracted as 0, adding 1 and writing it back results in 1, not 3!"},{id:10,question:"Which NumPy ufunc method correctly performs repeated in-place additions at duplicate indices?",options:["np.add.at(arr, [0, 0, 0], 1)","np.accumulate(arr, [0, 0, 0])","arr.sum_at([0, 0, 0], 1)","np.repeat_add(arr, [0, 0, 0])"],correctAnswer:0,explanation:"`np.add.at(arr, indices, values)` performs unbuffered in-place addition. It increments the target index every time it appears, so `np.add.at(arr, [0, 0, 0], 1)` correctly increments `arr[0]` by 3."},{id:11,question:"How do you randomly sample a mini-batch of 32 samples without replacement from a dataset `X` of 1000 samples for Stochastic Gradient Descent (SGD)?",options:["batch_idx = np.random.choice(len(X), size=32, replace=False); X_batch = X[batch_idx]","X_batch = X[:32]","X_batch = np.sample(X, 32)","X_batch = X[32]"],correctAnswer:0,explanation:"`np.random.choice(len(X), size=32, replace=False)` generates 32 unique random integer indices. Passing `X[batch_idx]` uses fancy indexing to extract those 32 rows as the training mini-batch."},{id:12,question:"How do you perform synchronized dataset shuffling of feature matrix `X` and label vector `y`?",options:["perm = np.random.permutation(len(X)); X = X[perm]; y = y[perm]","X = np.shuffle(X); y = np.shuffle(y)","X = X[::-1]; y = y[::-1]","X, y = np.random.shuffle_pair(X, y)"],correctAnswer:0,explanation:"`np.random.permutation(len(X))` generates a random permutation of row indices `0` to `len(X)-1`. Applying this identical permutation array to both `X[perm]` and `y[perm]` guarantees that each sample's features remain strictly aligned with its correct label."},{id:13,question:"In neural network cross-entropy loss calculation, how do you extract the predicted probability for the true class of each sample in a batch of size 4?",options:["true_probs = predicted_probs[np.arange(4), true_labels]","true_probs = predicted_probs[:, true_labels]","true_probs = predicted_probs[true_labels]","true_probs = np.extract(predicted_probs, true_labels)"],correctAnswer:0,explanation:"`np.arange(4)` provides the sample row coordinates `[0, 1, 2, 3]`, and `true_labels` provides the target column coordinates. `predicted_probs[np.arange(4), true_labels]` extracts the predicted probability assigned to the ground-truth class for every sample in the batch."},{id:14,question:"How do you extract the indices that would sort an array `scores` in descending order?",options:["sorted_indices = np.argsort(scores)[::-1]","sorted_indices = np.sort_indices(scores, reverse=True)","sorted_indices = scores.sort_keys()","sorted_indices = np.reverse_sort(scores)"],correctAnswer:0,explanation:"`np.argsort(scores)` returns the integer indices that sort the array in ascending order. Appending `[::-1]` reverses these indices, giving descending order indices ready for fancy indexing: `top_scores = scores[sorted_indices]`."},{id:15,question:"Can negative integer indices be used inside a fancy indexing list?",options:["Yes, negative numbers count from the end of the array (e.g. `arr[[-1, -2]]` extracts the last and second-to-last elements)","No, negative numbers always raise a ValueError in fancy indexing","Only if the array dtype is signed integer","Negative indices invert the sign of the numbers"],correctAnswer:0,explanation:"Just like standard Python indexing, negative indices in fancy indexing count backwards from the end of the array. `arr[[-1, -2]]` extracts the last and second-to-last elements."},{id:16,question:"What error occurs if an index in a fancy indexing list exceeds array bounds, e.g. `arr = np.array([10, 20]); arr[[5]]`?",options:["IndexError: index 5 is out of bounds for axis 0 with size 2","NumPy returns None","NumPy inserts 0 at index 5","ValueError: size mismatch"],correctAnswer:0,explanation:"Fancy indexing does NOT clamp out-of-bounds indices (unlike slice ranges `arr[0:5]`). Any index that is out of bounds strictly raises an `IndexError`."},{id:17,question:"What is the result of `arr[[2, 2, 2]]` on `arr = np.array([10, 20, 30, 40])`?",options:["`array([30, 30, 30])`","`array([30])`","ValueError: duplicate indices not allowed","`array([20, 20, 20])`"],correctAnswer:0,explanation:"Fancy indexing allows repeated indices. Index 2 (value 30) is repeated three times, producing `array([30, 30, 30])`."},{id:18,question:"How can you combine fancy indexing with standard slicing, e.g., `mat[1:3, [0, 2]]`?",options:["It extracts rows 1 and 2 (via slice) and only columns 0 and 2 (via fancy index), returning a (2, 2) array","NumPy forbids mixing slicing and fancy indexing","It flattens the entire matrix into 1D","It produces a 4D tensor"],correctAnswer:0,explanation:"NumPy seamlessly combines slicing and fancy indexing. `mat[1:3, [0, 2]]` slices rows 1 to 2 and picks columns 0 and 2, yielding a (2, 2) submatrix."},{id:19,question:"What function in NumPy is an explicit equivalent to 1D fancy indexing along a specified axis?",options:["np.take(arr, indices, axis=...)","np.select_indices(arr, indices)","np.extract_axis(arr, indices)","np.gather(arr, indices)"],correctAnswer:0,explanation:"`np.take(arr, indices, axis=0)` takes elements from an array along an axis using integer indices, providing a functional equivalent to `arr[indices]`."},{id:20,question:"What happens if Debangshu passes a boolean array `[True, False, True]` where NumPy expects integer fancy indices?",options:["NumPy treats it as Boolean Indexing (Masking), not integer indexing","NumPy converts True to 1 and False to 0 and selects indices 1, 0, 1","NumPy crashes with a TypeError","NumPy converts the array into strings"],correctAnswer:0,explanation:"If the index array has dtype `bool`, NumPy triggers Boolean Indexing (masking) and selects elements corresponding to `True` entries."},{id:21,question:"Why should you avoid excessive fancy indexing inside tight Python loops during real-time inference?",options:["Because fancy indexing allocates new memory copies on the heap every iteration, causing memory fragmentation and GC overhead","Because fancy indexing disables CPU cache lines","Because fancy indexing only works in single-threaded mode","Because fancy indexing truncates floating point precision"],correctAnswer:0,explanation:"Because fancy indexing always allocates a fresh memory copy in RAM, calling it millions of times inside a loop increases heap allocations and garbage collection overhead. Where possible, use continuous slices or pre-allocated destination buffers."},{id:22,question:"How do you reorder the columns of a 2D matrix `mat` in reverse order using fancy indexing?",options:["mat[:, [3, 2, 1, 0]] (for a matrix with 4 columns)","mat[[3, 2, 1, 0], :]","mat.reverse_cols()","mat[:, -1]"],correctAnswer:0,explanation:"Passing `[3, 2, 1, 0]` as the column index array rearranges the columns into reverse order."},{id:23,question:"What is `arr[np.array([1, 0, 3])]` if `arr = np.array(['A', 'B', 'C', 'D'])`?",options:["`array(['B', 'A', 'D'], dtype='<U1')`","`array(['A', 'B', 'C'])`","`array(['B', 'A', 'C'])`","`array(['D', 'C', 'B'])`"],correctAnswer:0,explanation:"Index 1 is 'B', index 0 is 'A', and index 3 is 'D'. The result is `array(['B', 'A', 'D'])`."},{id:24,question:"How do you assign new values to specific columns [1, 3] across all rows of matrix `mat`?",options:["mat[:, [1, 3]] = 0","mat[[1, 3], :] = 0","mat[[1, 3]] = 0","mat.set_cols([1, 3], 0)"],correctAnswer:0,explanation:"`mat[:, [1, 3]] = 0` selects columns 1 and 3 across all rows and assigns 0 to all of them in-place."},{id:25,question:"What is Sukanta Hui's golden rule for preparing training mini-batches with fancy indexing in Barrackpore ML labs?",options:["Always generate a random permutation of row indices and apply the SAME index array to both feature matrix X and label vector y: `X_batch, y_batch = X[idx], y[idx]`","Always shuffle X and y independently with separate random calls","Never use fancy indexing for datasets larger than 100 samples","Always convert NumPy matrices to Python lists before batching"],correctAnswer:0,explanation:"To preserve the strict 1-to-1 correspondence between features and target labels, you MUST generate a single index array (e.g. via `np.random.permutation` or `np.random.choice`) and apply it simultaneously to both `X` and `y`."}],L=[{id:"part1",fileName:"01_integer_array_indexing_basics.py",title:"1. Integer Array Indexing & Copy Proof",badge:"Fancy Basics",code:Te,summary:"Demonstrates 1D index lists, arbitrary ordering, index repetition, and confirms fancy indexing returns a memory-independent copy."},{id:"part2",fileName:"02_multidimensional_paired_coords_vs_open_mesh.py",title:"2. Paired Coordinates vs np.ix_() Subgrids",badge:"Paired vs np.ix_",code:Ae,summary:"Explains the zip-pairing rule of multi-axis index arrays and how to use np.ix_() to extract rectangular 2D sub-matrices."},{id:"part3",fileName:"03_in_place_fancy_modification_and_np_add_at.py",title:"3. In-Place Mutation & np.add.at()",badge:"np.add.at()",code:Ie,summary:"Reveals the repeated index += 1 buffering trap and demonstrates how np.add.at() performs safe unbuffered histogram accumulation."},{id:"part4",fileName:"04_ml_stochastic_batch_sampling_and_shuffling.py",title:"4. ML Stochastic Mini-Batch Sampling",badge:"SGD Sampling",code:De,summary:"Implements SGD mini-batch extraction, dataset shuffling with np.random.permutation, and synchronous feature/label permuting."}],k=[{id:0,name:"Debangshu",marks:[75,82,90],total:247},{id:1,name:"Susmita",marks:[88,94,91],total:273},{id:2,name:"Swadeep",marks:[62,70,74],total:206},{id:3,name:"Tuhina",marks:[92,89,96],total:277},{id:4,name:"Sachin",marks:[85,80,88],total:253},{id:5,name:"Mahima",marks:[79,85,82],total:246}],Ce=[{id:"top_rankers",label:"Top Rankers [3, 1, 4]",indices:[3,1,4]},{id:"even_rows",label:"Even Rows [0, 2, 4]",indices:[0,2,4]},{id:"odd_rows",label:"Odd Rows [1, 3, 5]",indices:[1,3,5]},{id:"reverse_all",label:"Reversed [5, 4, 3, 2, 1, 0]",indices:[5,4,3,2,1,0]}],Ee=()=>{const[o,T]=l.useState("visual_picker"),[N,A]=l.useState("part1"),b=L.find(s=>s.id===N)||L[0],[m,g]=l.useState([3,1,4]),[x,w]=l.useState([65,78,92,54,88]),[d,y]=l.useState([78,54]),[h,r]=l.useState(3),[i,S]=l.useState([1,3,4]),_=s=>{m.includes(s)?g(m.filter(c=>c!==s)):g([...m,s])},a=()=>{const c=[...[0,1,2,3,4,5]].sort(()=>.5-Math.random());S(c.slice(0,h))},u=()=>{y([999,d[1]])},p=()=>{w([65,78,92,54,88]),y([78,54])},j=m.filter(s=>s>=0&&s<k.length).map(s=>k[s]);return e.jsxs("div",{className:"min-h-screen bg-slate-900 text-slate-200",children:[e.jsx("header",{className:"border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",children:"BCAC701B • Segment 9"}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30",children:"Module 1 • Topic 9"})]}),e.jsxs("h1",{className:"text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3",children:[e.jsx("span",{children:"🎯 Fancy Indexing (Integer Arrays)"}),e.jsx("span",{className:"text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700",children:"arr[[0, 2, 5]] • mat[np.ix_()] • X[batch_idx]"})]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Mastering non-sequential element selection, deep memory copies, paired coordinate indexing, and ML mini-batch sampling."})]}),e.jsx("div",{className:"text-right",children:e.jsxs("span",{className:"inline-block text-xs font-mono px-3 py-1 bg-slate-800/80 rounded-full border border-slate-700 text-slate-400",children:["Mentor: ",e.jsx("strong",{className:"text-emerald-400",children:"Sukanta Hui"})," • Barrackpore"]})})]})})}),e.jsx("nav",{className:"bg-slate-950 border-b border-slate-800/80 sticky top-[73px] z-30 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:e.jsx("div",{className:"flex overflow-x-auto space-x-1 py-2 scrollbar-thin scrollbar-thumb-slate-700",children:[{id:"visual_picker",label:"🎛️ Interactive Index Picker",icon:"🎯"},{id:"copy_vs_view_proof",label:"🧬 Copy vs View Memory Proof",icon:"⚡"},{id:"paired_vs_grid",label:"📐 Paired Coordinates vs np.ix_()",icon:"🧩"},{id:"ml_minibatch_sampler",label:"🤖 SGD Mini-Batch Sampler",icon:"🎲"}].map(s=>e.jsxs("button",{onClick:()=>T(s.id),className:`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${o===s.id?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`,children:[e.jsx("span",{children:s.icon}),e.jsx("span",{children:s.label})]},s.id))})})}),e.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10",children:[o==="visual_picker"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🎛️ Interactive Integer Array (Fancy) Index Selector"})}),e.jsxs("p",{className:"text-sm text-slate-400 mt-1",children:["Click any student row to add or remove its integer index from the index list ",e.jsxs("code",{className:"text-emerald-400",children:["indices = [",m.join(", "),"]"]}),"."]})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:Ce.map(s=>e.jsx("button",{onClick:()=>g(s.indices),className:"px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-300 border border-slate-700 hover:border-emerald-500 hover:text-emerald-300 transition-all",children:s.label},s.id))})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-3 py-1 rounded-md text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-mono",children:["selected = data[[",m.join(", "),"]]"]}),e.jsxs("span",{className:"text-xs text-slate-300",children:["Output Shape: ",e.jsxs("strong",{className:"text-white",children:["(",m.length,", 3)"]})," • Type:"," ",e.jsx("strong",{className:"text-emerald-400",children:"Deep Memory Copy"})]})]}),e.jsxs("code",{className:"text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded border border-slate-800",children:["subset = marks_table[[",m.join(", "),"]]"]})]}),e.jsxs("div",{className:"space-y-2 mb-6",children:[e.jsx("span",{className:"text-xs uppercase tracking-wider font-bold text-slate-400 block mb-2",children:"Master Student Table (Click to Select / Deselect Indices):"}),k.map(s=>{const c=m.includes(s.id);return e.jsxs("button",{onClick:()=>_(s.id),className:`w-full p-3 rounded-xl border flex items-center justify-between transition-all text-left ${c?"bg-emerald-950/30 border-emerald-500/60 shadow-md shadow-emerald-950/20 scale-[1.01]":"bg-slate-950/60 border-slate-800 hover:bg-slate-900"}`,children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("span",{className:`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center border ${c?"bg-emerald-500 text-slate-950 border-emerald-400":"bg-slate-800 text-slate-400 border-slate-700"}`,children:s.id}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-bold text-white",children:s.name}),e.jsxs("p",{className:"text-xs text-slate-400 font-mono",children:["Sub 1: ",s.marks[0]," | Sub 2: ",s.marks[1]," | Sub 3: ",s.marks[2]]})]})]}),e.jsxs("div",{className:"text-right font-mono",children:[e.jsxs("span",{className:"text-xs font-bold text-emerald-300",children:[s.total," pts"]}),e.jsx("span",{className:"block text-[10px] text-slate-500",children:c?"✅ Selected":"Click to Add"})]})]},s.id)})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs uppercase font-bold tracking-wider text-slate-400",children:["Extracted Resulting Matrix: data[[",m.join(", "),"]]"]}),e.jsxs("span",{className:"text-xs font-mono text-emerald-400",children:["shape: (",j.length,", 3)"]})]}),j.length>0?e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:j.map((s,c)=>e.jsxs("p",{children:["Row ",c," (Original #",s.id," - ",s.name,"): [",s.marks.join(", "),"]"]},c))}):e.jsx("p",{className:"text-xs text-slate-500 italic",children:"No indices selected."})]})]})}),o==="copy_vs_view_proof"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"🧬 Memory Truth: Fancy Indexing ALWAYS Returns a COPY!"})}),e.jsxs("p",{className:"text-sm text-slate-400 mb-6",children:["While slicing (",e.jsx("code",{className:"text-blue-400",children:"arr[1:3]"}),") returns a zero-copy view, fancy indexing (",e.jsx("code",{className:"text-emerald-400",children:"arr[[1, 3]]"}),") always allocates a brand new memory block on the heap."]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-bold text-emerald-400 font-mono",children:"fancy_sub = arr[[1, 3]]"}),e.jsx("span",{className:"text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30",children:"fancy_sub.base is None: True (Independent Copy!)"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Click below to mutate ",e.jsx("code",{className:"text-emerald-300",children:"fancy_sub[0] = 999"}),". Notice that the parent ",e.jsx("code",{className:"text-white",children:"arr[1]"})," stays completely untouched at ",e.jsx("strong",{className:"text-white",children:"78"}),"!"]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:u,className:"px-3 py-1.5 bg-emerald-600/30 border border-emerald-500 text-emerald-300 rounded text-xs font-mono font-bold hover:bg-emerald-500 hover:text-slate-950 transition-all",children:"Set fancy_sub[0] = 999"}),e.jsx("button",{onClick:p,className:"px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-400 rounded text-xs font-mono hover:text-white",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500 font-semibold",children:"fancy_sub Content in RAM:"}),e.jsxs("p",{className:"text-emerald-300 font-bold",children:["[",d.join(", "),"]"]})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-bold text-white font-mono",children:"Master Array in RAM (arr)"}),e.jsx("span",{className:"text-[10px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30",children:"Shape: (5,)"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["The master array buffer is completely isolated from modifications to ",e.jsx("code",{className:"text-emerald-300",children:"fancy_sub"}),"."]}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800 space-y-1",children:[e.jsx("p",{className:"text-slate-500 font-semibold",children:"arr Content:"}),e.jsxs("p",{className:"text-white font-bold",children:["[",x.join(", "),"]"]}),e.jsxs("p",{className:"text-xs text-emerald-400 pt-1",children:["arr[1] remains ",x[1]," (Safe & Untouched)"]})]})]})]})]})}),o==="paired_vs_grid"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2 mb-2",children:e.jsx("span",{children:"📐 Paired Coordinates vs Rectangular Subgrid (np.ix_)"})}),e.jsx("p",{className:"text-sm text-slate-400 mb-6",children:"Understand the classic NumPy distinction between pairing indices element-by-element vs taking the full Cartesian cross-product grid."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-base font-bold text-blue-400 font-mono",children:"1. Paired Coordinates: mat[[0, 2], [1, 2]]"}),e.jsx("span",{className:"text-xs px-2 py-0.5 bg-blue-500/10 text-blue-300 rounded border border-blue-500/30",children:"Returns (2,) [1D Vector]"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["NumPy pairs index arrays element-by-element:",e.jsx("br",{}),"• Point 1: Row 0, Col 1 ➔ ",e.jsx("code",{className:"text-emerald-400",children:"82"}),e.jsx("br",{}),"• Point 2: Row 2, Col 2 ➔ ",e.jsx("code",{className:"text-emerald-400",children:"74"})]}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-300 border border-slate-800",children:e.jsxs("code",{children:["result = mat[[0, 2], [1, 2]]",e.jsx("br",{}),"print(result) # Output: array([82, 74])"]})})]}),e.jsxs("div",{className:"bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-base font-bold text-emerald-400 font-mono",children:"2. Submatrix Grid: mat[np.ix_([0, 2], [1, 2])]"}),e.jsx("span",{className:"text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-300 rounded border border-emerald-500/30",children:"Returns (2, 2) [2D Submatrix]"})]}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("code",{className:"text-emerald-300",children:"np.ix_()"})," forms an open mesh to compute the Cartesian cross-product, extracting all 4 intersections into a 2×2 submatrix."]}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-emerald-300 border border-slate-800",children:e.jsxs("code",{children:["subgrid = mat[np.ix_([0, 2], [1, 2])]",e.jsx("br",{}),"# Output (2x2 Matrix):",e.jsx("br",{}),"# [[82, 90],",e.jsx("br",{}),"#  [70, 74]]"]})})]})]})]})}),o==="ml_minibatch_sampler"&&e.jsx("section",{className:"space-y-6",children:e.jsxs("div",{className:"bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"🎲 Stochastic Gradient Descent (SGD) Mini-Batch Sampler"})}),e.jsxs("p",{className:"text-sm text-slate-400 mt-1",children:["See how fancy indexing extracts random mini-batches during neural network training epochs while keeping ",e.jsx("code",{className:"text-blue-400",children:"X"})," and ",e.jsx("code",{className:"text-emerald-400",children:"y"})," strictly synchronized."]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Batch Size:"}),[2,3,4].map(s=>e.jsxs("button",{onClick:()=>{r(s),S([0,1,2,3,4,5].slice(0,s))},className:`px-2.5 py-1 rounded text-xs font-mono font-bold border transition-all ${h===s?"bg-emerald-500 text-slate-950 border-emerald-400":"bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"}`,children:[s," samples"]},s)),e.jsx("button",{onClick:a,className:"px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-bold rounded-lg text-xs hover:opacity-90 shadow-md",children:"🎲 Draw Random Batch"})]})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-emerald-400",children:["batch_idx = np.random.choice(6, size=",h,", replace=False) ➔ [",i.join(", "),"]"]}),e.jsxs("span",{className:"text-xs text-slate-400",children:["X_batch.shape: (",h,", 3) • y_batch.shape: (",h,",)"]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-blue-500/40 rounded-xl p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold text-blue-300 font-mono",children:"X_batch = X[batch_idx]"}),e.jsx("div",{className:"space-y-1 font-mono text-xs",children:i.map((s,c)=>e.jsxs("div",{className:"flex justify-between p-2 bg-slate-950 rounded text-slate-200",children:[e.jsxs("span",{className:"text-slate-400",children:["#",s," ",k[s].name]}),e.jsxs("span",{children:["[",k[s].marks.join(", "),"]"]})]},c))})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-emerald-500/40 rounded-xl p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-300 font-mono",children:"y_batch = y[batch_idx]"}),e.jsx("div",{className:"space-y-1 font-mono text-xs",children:i.map((s,c)=>e.jsxs("div",{className:"flex justify-between p-2 bg-slate-950 rounded text-slate-200",children:[e.jsxs("span",{className:"text-slate-400",children:["#",s," Total"]}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[k[s].total," pts"]})]},c))})]})]}),e.jsx("div",{className:"bg-slate-900 p-3 rounded font-mono text-xs text-slate-400 border border-slate-800",children:e.jsxs("code",{children:["# Pass mini-batch to Neural Network optimizer",e.jsx("br",{}),"loss = model.train_on_batch(X_batch, y_batch)"]})})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"💻"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Python Code Demonstration Suite (4 Focused Scripts)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select a script below to inspect integer indexing, paired coords vs np.ix_, np.add.at(), or SGD mini-batch sampling"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:L.map(s=>e.jsxs("button",{onClick:()=>A(s.id),className:`p-3 rounded-xl border text-left transition-all ${N===s.id?"bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-950/40 scale-[1.02]":"bg-slate-950/70 border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:[e.jsx("div",{className:"flex items-center justify-between mb-1",children:e.jsx("span",{className:`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${N===s.id?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":"bg-slate-800 text-slate-500 border-slate-700"}`,children:s.badge})}),e.jsx("p",{className:"text-xs font-bold text-white truncate",children:s.title})]},s.id))}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400",children:b.fileName})}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:b.summary})]})}),e.jsx(P,{fileModule:b.code,title:b.fileName})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsx("h2",{className:"text-lg font-bold text-rose-400 flex items-center gap-2",children:e.jsx("span",{children:"⚠️ Fancy Indexing Pitfalls & How to Avoid Them"})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"1. The Repeated Index In-Place Increment Trap"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"arr[[0, 0]] += 1"})," only increments index 0 ONCE because buffered assignment extracts the value once and writes it back once. Use ",e.jsx("code",{className:"text-emerald-400",children:"np.add.at(arr, [0, 0], 1)"})," for repeated increments!"]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"2. Assuming Paired Coordinates Return a 2D Grid"}),e.jsxs("p",{children:[e.jsx("code",{className:"text-white",children:"mat[[0, 2], [1, 3]]"})," returns a 1D vector of 2 paired points, NOT a 2x2 matrix. Use ",e.jsx("code",{className:"text-blue-300",children:"mat[np.ix_([0, 2], [1, 3])]"})," for a 2x2 grid."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"3. Expecting Fancy Indexing to Share Memory (View)"}),e.jsx("p",{children:"Unlike slicing, fancy indexing ALWAYS creates a copy. Modifying a fancy-indexed slice will not mutate the parent array."})]}),e.jsxs("div",{className:"p-4 bg-slate-900/70 rounded-xl border border-rose-500/20 space-y-2",children:[e.jsx("strong",{className:"text-rose-300 font-bold block",children:"4. Shuffling X and y Independently in ML"}),e.jsxs("p",{children:["Never call ",e.jsx("code",{className:"text-white",children:"np.random.shuffle(X)"})," and ",e.jsx("code",{className:"text-white",children:"np.random.shuffle(y)"})," separately! Generate one permutation array ",e.jsx("code",{className:"text-emerald-400",children:"perm = np.random.permutation(N)"})," and apply ",e.jsx("code",{className:"text-emerald-400",children:"X[perm], y[perm]"}),"."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"💬 Barrackpore Classroom Q&A"})}),e.jsx("span",{className:"text-xs text-emerald-400 font-mono",children:"Coder & AccoTax Live Session"})]}),e.jsx("div",{className:"space-y-3",children:[{student:"Debangshu",avatar:"👨‍💻",question:"Sir, why did arr[[0, 0]] += 1 only add 1 instead of 2 to arr[0]?",answer:"Debangshu, that is NumPy's famous buffered assignment trap! Python extracts arr[[0, 0]] as a temporary array [0, 0], increments both to [1, 1], and then writes 1 back into arr[0] twice. The second write simply overwrites the first! To accumulate repeated indices properly, always use np.add.at(arr, [0, 0], 1)."},{student:"Susmita",avatar:"👩‍💻",question:"If I want to extract the top 3 students by score from a 100-student array, how do I do it with fancy indexing?",answer:"Susmita, combine np.argsort() with fancy indexing! np.argsort(scores)[-3:][::-1] gives the indices of the top 3 scores. Then top_students = scores[top_indices] extracts them directly in descending order!"},{student:"Swadeep",avatar:"👨‍🎓",question:"Why does fancy indexing allocate a copy instead of a view like normal slicing?",answer:"Swadeep, normal slicing follows a constant step/stride (e.g. hop every 4 bytes). But fancy indexing picks arbitrary non-contiguous memory locations (e.g. index 1, then 100, then 4). A single stride formula cannot represent arbitrary scattered addresses, so NumPy must copy those selected bytes into a fresh contiguous buffer!"}].map((s,c)=>e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-blue-300",children:[e.jsx("span",{children:s.avatar}),e.jsxs("span",{children:[s.student," asks:"]})]}),e.jsxs("p",{className:"text-xs text-slate-300 italic pl-6",children:['"',s.question,'"']}),e.jsxs("div",{className:"flex items-start gap-2 pt-2 border-t border-slate-800 text-xs text-emerald-300",children:[e.jsx("span",{className:"font-bold text-emerald-400 whitespace-nowrap",children:"Sukanta Sir:"}),e.jsx("p",{className:"text-slate-300",children:s.answer})]})]},c))})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"❓ Frequently Asked Questions & Practice Problems"})}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[G.length," Questions & Answers"]})]}),e.jsx(M,{questions:G})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-bold text-white flex items-center gap-2",children:e.jsx("span",{children:"📄 Printable Topic Summary Note"})}),e.jsx("span",{className:"text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700",children:"topic9_note.txt"})]}),e.jsx(R,{text:ke,fileName:"topic9_note.txt"})]}),e.jsx(F,{})]})]})},Oe=Object.freeze(Object.defineProperty({__proto__:null,default:Ee},Symbol.toStringTag,{value:"Module"}));export{Fe as T,ze as a,Xe as b,Be as c,Oe as d};
