import{b as g,j as e,a9 as x}from"./vendor-react-core-ChRuzK86.js";import{J as v}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as A,P as N,T as I}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const M=`/**\r
 * Topic 0: Declaration and Memory Representation of 2D Arrays\r
 * ICSE Class X Computer Applications - BlueJ Compatible\r
 * \r
 * Author: Sukanta Hui (Coder & AccoTax)\r
 * Location: Barrackpore, West Bengal\r
 */\r
\r
public class MatrixDeclarationDemo {\r
\r
    public static void main(String[] args) {\r
        // Method 1: Dynamic Allocation using new operator (3 rows x 3 columns)\r
        // In Java, Heap allocates 1 primary array of 3 references + 3 sub-arrays of integers\r
        int[][] dynamicMatrix = new int[3][3];\r
\r
        // Method 2: Direct Literal Initializer (Pre-populated values)\r
        int[][] literalMatrix = {\r
            {10, 20, 30},\r
            {40, 50, 60},\r
            {70, 80, 90}\r
        };\r
\r
        System.out.println("==================================================");\r
        System.out.println("  ICSE CLASS X: 2D ARRAY DECLARATION & MEMORY DEMO");\r
        System.out.println("==================================================");\r
\r
        // Printing dimension information using .length property\r
        System.out.println("Literal Matrix Dimensions:");\r
        System.out.println("Number of Rows (matrix.length):       " + literalMatrix.length);\r
        System.out.println("Number of Columns (matrix[0].length): " + literalMatrix[0].length);\r
        System.out.println("Total Element Cells:                  " + (literalMatrix.length * literalMatrix[0].length));\r
        System.out.println();\r
\r
        // Traversing and printing literal matrix in tabular format\r
        System.out.println("--- Tabular Grid Output (Row-Wise) ---");\r
        for (int i = 0; i < literalMatrix.length; i++) {\r
            for (int j = 0; j < literalMatrix[i].length; j++) {\r
                System.out.print(literalMatrix[i][j] + "\\t");\r
            }\r
            System.out.println(); // Newline after each row\r
        }\r
        System.out.println();\r
\r
        // Inspecting Default Values in Dynamic Matrix\r
        System.out.println("--- Default Values in Dynamic Matrix (int[3][3]) ---");\r
        for (int i = 0; i < dynamicMatrix.length; i++) {\r
            for (int j = 0; j < dynamicMatrix[i].length; j++) {\r
                System.out.print(dynamicMatrix[i][j] + "\\t"); // Default is 0 for int\r
            }\r
            System.out.println();\r
        }\r
        System.out.println();\r
\r
        // Demonstrating Jagged Array Concept (Array of Arrays with variable row sizes)\r
        int[][] jaggedArray = new int[3][];\r
        jaggedArray[0] = new int[2]; // Row 0 has 2 elements\r
        jaggedArray[1] = new int[4]; // Row 1 has 4 elements\r
        jaggedArray[2] = new int[3]; // Row 2 has 3 elements\r
\r
        System.out.println("--- Jagged Array Row Sizes (Array of Arrays) ---");\r
        for (int i = 0; i < jaggedArray.length; i++) {\r
            System.out.println("Row " + i + " length (jaggedArray[" + i + "].length): " + jaggedArray[i].length);\r
        }\r
        System.out.println("==================================================");\r
    }\r
}\r
\r
/*\r
 * ============================================================================\r
 * VARIABLE DESCRIPTION TABLE (ICSE BOARD STANDARD DOCUMENTATION)\r
 * ============================================================================\r
 * Variable Name   Data Type   Purpose\r
 * ----------------------------------------------------------------------------\r
 * dynamicMatrix   int[][]     Stores dynamically allocated 3x3 2D array\r
 * literalMatrix   int[][]     Stores pre-initialized 3x3 matrix values\r
 * jaggedArray     int[][]     Demonstrates array of arrays with different row lengths\r
 * i               int         Loop counter for row traversal\r
 * j               int         Loop counter for column traversal\r
 * ============================================================================\r
 */`,E=`/**
 * Topic 0 - Example 2: Matrix Dimensions and Memory Architecture
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. matrix.length (rows) vs matrix[i].length (columns)
 * 2. Array of Arrays memory addresses & object references
 * 3. Default element initialization across primitive and reference types
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class MatrixDimensionsAndMemoryDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 0 · EXAMPLE 2: 2D ARRAY DIMENSIONS & MEMORY REFS");
        System.out.println("============================================================");

        // 1. Instantiating a rectangular 3x4 integer matrix
        int rows = 3;
        int cols = 4;
        int[][] grid = new int[rows][cols];

        // 2. Proving "Array of Arrays" structure
        System.out.println("1. Memory Reference Hierarchy:");
        System.out.println("   grid reference (Stack -> Heap row pointer):  " + grid);
        System.out.println("   grid[0] reference (Heap -> Row 0 1D array): " + grid[0]);
        System.out.println("   grid[1] reference (Heap -> Row 1 1D array): " + grid[1]);
        System.out.println("   grid[2] reference (Heap -> Row 2 1D array): " + grid[2]);
        System.out.println();

        // 3. Dimension Inspection using .length property
        System.out.println("2. Dimension Inspection via .length Property:");
        System.out.println("   Outer array length (grid.length = Number of Rows):    " + grid.length);
        for (int r = 0; r < grid.length; r++) {
            System.out.println("   Row " + r + " length (grid[" + r + "].length = Columns in Row " + r + "): " + grid[r].length);
        }
        System.out.println("   Total elements (Rows x Cols): " + (grid.length * grid[0].length));
        System.out.println();

        // 4. Default initialization across different primitive types
        System.out.println("3. Default Values in Uninitialized 2D Arrays:");
        double[][] floatMat = new double[2][2];
        boolean[][] boolMat = new boolean[2][2];
        String[][] strMat   = new String[2][2];

        System.out.println("   int default cell value:     " + grid[0][0]);
        System.out.println("   double default cell value:  " + floatMat[0][0]);
        System.out.println("   boolean default cell value: " + boolMat[0][0]);
        System.out.println("   String default cell value:  " + strMat[0][0]);
        System.out.println();

        // 5. Demonstrating that changing a row changes the reference
        int[] replacementRow = {99, 88, 77, 66};
        grid[1] = replacementRow; // Point row 1 to a completely new 1D array
        System.out.println("4. After Reassigning grid[1] to a New 1D Array:");
        System.out.println("   New grid[1] reference: " + grid[1]);
        System.out.print("   Row 1 values: ");
        for (int val : grid[1]) {
            System.out.print(val + " ");
        }
        System.out.println("\\n============================================================");
    }
}
`,T=`/**
 * Topic 0 - Example 3: Jagged (Ragged) Array Declaration & Traversal
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Allocating 2D arrays with varying row lengths
 * 2. Pascal-style triangular array allocation
 * 3. Safe traversal using dynamic row lengths (jagged[i].length)
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class JaggedArrayDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 0 · EXAMPLE 3: JAGGED (RAGGED) ARRAYS IN JAVA");
        System.out.println("============================================================");

        // Step 1: Declare outer array with 4 rows, leaving column dimension unspecified
        int[][] jagged = new int[4][];

        // Step 2: Dynamically allocate each individual row with a different size
        jagged[0] = new int[2]; // Row 0 has 2 columns
        jagged[1] = new int[4]; // Row 1 has 4 columns
        jagged[2] = new int[3]; // Row 2 has 3 columns
        jagged[3] = new int[5]; // Row 3 has 5 columns

        // Step 3: Populate each cell with a generated value (row * 10 + col)
        for (int i = 0; i < jagged.length; i++) {
            for (int j = 0; j < jagged[i].length; j++) {
                jagged[i][j] = (i + 1) * 10 + (j + 1);
            }
        }

        // Step 4: Display each row's size and contents
        System.out.println("1. Traversing Non-Uniform Jagged Array:");
        for (int i = 0; i < jagged.length; i++) {
            System.out.print("Row " + i + " (Length " + jagged[i].length + "): \\t");
            for (int j = 0; j < jagged[i].length; j++) {
                System.out.print(jagged[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();

        // Step 5: Triangular Array (Pascal Triangle structure preview)
        int levels = 5;
        int[][] triangle = new int[levels][];
        for (int i = 0; i < levels; i++) {
            triangle[i] = new int[i + 1]; // Row i has i+1 elements
            for (int j = 0; j <= i; j++) {
                if (j == 0 || j == i) {
                    triangle[i][j] = 1; // Boundary 1s
                } else {
                    triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
                }
            }
        }

        System.out.println("2. Pascal's Triangle (Constructed via Jagged Allocation):");
        for (int i = 0; i < triangle.length; i++) {
            // Indent for pyramidal visualization
            for (int s = 0; s < levels - i; s++) {
                System.out.print("  ");
            }
            for (int j = 0; j < triangle[i].length; j++) {
                System.out.print(triangle[i][j] + "   ");
            }
            System.out.println();
        }
        System.out.println("============================================================");
    }
}
`,D=`/**
 * Topic 0 - Example 4: 2D Arrays with Non-Integer Data Types
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. char[][] 2D array for Tic-Tac-Toe / Game Boards
 * 2. double[][] 2D array for decimal coordinates / temperature logs
 * 3. String[][] 2D array for classroom seating charts / student tables
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class DifferentDataTypesMatrixDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 0 · EXAMPLE 4: 2D ARRAYS OF DIFFERENT DATA TYPES");
        System.out.println("============================================================");

        // 1. Character Matrix: Tic-Tac-Toe Game Board
        char[][] board = {
            {'X', 'O', 'X'},
            {'O', 'X', ' '},
            {'O', ' ', 'X'}
        };

        System.out.println("1. char[][] Matrix (Tic-Tac-Toe Game Board):");
        for (int i = 0; i < board.length; i++) {
            System.out.print("   ");
            for (int j = 0; j < board[i].length; j++) {
                System.out.print(" " + board[i][j] + " ");
                if (j < board[i].length - 1) System.out.print("|");
            }
            System.out.println();
            if (i < board.length - 1) {
                System.out.println("   ---+---+---");
            }
        }
        System.out.println();

        // 2. Double Matrix: Temperature Readings (3 Cities across 4 Days)
        double[][] temperatures = {
            {28.5, 29.2, 31.0, 30.4}, // Kolkata
            {22.0, 21.5, 23.8, 24.1}, // Darjeeling
            {34.6, 35.0, 36.2, 35.8}  // Asansol
        };
        String[] cities = {"Kolkata", "Darjeeling", "Asansol"};

        System.out.println("2. double[][] Matrix (Temperature Readings in Celsius):");
        System.out.println("   City         \\tDay 1\\tDay 2\\tDay 3\\tDay 4");
        for (int i = 0; i < temperatures.length; i++) {
            System.out.printf("   %-12s\\t", cities[i]);
            for (int j = 0; j < temperatures[i].length; j++) {
                System.out.printf("%.1f°C\\t", temperatures[i][j]);
            }
            System.out.println();
        }
        System.out.println();

        // 3. String Matrix: Classroom Seating Chart (Barrackpore Lab)
        String[][] seatingChart = {
            {"Debangshu", "Swadeep", "Priyanka"},
            {"Ananya", "Rohan", "Siddhartha"},
            {"Sneha", "Subhashree", "Arpan"}
        };

        System.out.println("3. String[][] Matrix (Student Lab Seating Plan):");
        for (int i = 0; i < seatingChart.length; i++) {
            System.out.print("   Row " + i + ": ");
            for (int j = 0; j < seatingChart[i].length; j++) {
                System.out.printf("[Col %d: %-10s] ", j, seatingChart[i][j]);
            }
            System.out.println();
        }
        System.out.println("============================================================");
    }
}
`,R=`================================================================================\r
CODER & ACCOTAX - ICSE CLASS X COMPUTER APPLICATIONS MASTER STUDY NOTE\r
MODULE 003_001: Two Dimensional Array Concepts\r
TOPIC 0: Declaration and Memory Representation of 2D Arrays\r
Educator: Sukanta Hui | Barrackpore, Shyamnagar, Naihati (West Bengal)\r
================================================================================\r
\r
1. WHAT IS A 2D ARRAY IN JAVA?\r
--------------------------------------------------------------------------------\r
- A 2D array is a tabular collection of homogeneous elements arranged in rows\r
  and columns.\r
- Unlike languages like C/C++ where 2D arrays occupy a single contiguous block,\r
  Java implements 2D arrays as an "Array of Arrays".\r
- The master reference variable (in Stack memory) points to a primary 1D array\r
  of row references on the Heap.\r
- Each row reference points to its own independent 1D array of primitive values\r
  or object references on the Heap.\r
\r
2. SYNTAX & DECLARATION VARIATIONS\r
--------------------------------------------------------------------------------\r
a) Dynamic Allocation (using 'new'):\r
   int[][] matrix = new int[3][4];\r
   - Allocates 3 rows and 4 columns (Total 12 elements).\r
   - Default value for all integer cells is 0.\r
\r
b) Direct Literal Initializer:\r
   int[][] matrix = {\r
       {10, 20, 30},\r
       {40, 50, 60},\r
       {70, 80, 90}\r
   };\r
\r
c) Other Valid Java Declaration Syntaxes:\r
   int[][] arr1 = new int[3][3]; // Standard & Preferred\r
   int arr2[][] = new int[3][3]; // Valid C-style\r
   int[] arr3[] = new int[3][3]; // Valid Java-style\r
\r
3. HEAP MEMORY ARCHITECTURE ("ARRAY OF ARRAYS")\r
--------------------------------------------------------------------------------\r
Stack Memory:\r
  [ matrix ] ---> Pointer @0x7A1B\r
\r
Heap Memory:\r
  @0x7A1B (Master Array of Row Pointers, length = 3)\r
   +----------+----------+----------+\r
   |  Row 0   |  Row 1   |  Row 2   |\r
   | @0x8B01  | @0x8B02  | @0x8B03  |\r
   +----------+----------+----------+\r
        |          |          |\r
        v          v          v\r
   +---------+ +---------+ +---------+\r
   | 10 | 20 | | 30 | 40 | | 50 | 60 |  (Sub-arrays of data)\r
   +---------+ +---------+ +---------+\r
\r
4. DIMENSION FORMULAS & PROPERTIES\r
--------------------------------------------------------------------------------\r
- Number of Rows:                matrix.length\r
- Number of Columns in Row i:    matrix[i].length\r
- Total Element Count:           matrix.length * matrix[0].length (for rectangular)\r
- First Cell Index:              matrix[0][0]\r
- Last Cell Index (M x N):       matrix[M - 1][N - 1]\r
\r
5. JAGGED / RAGGED ARRAYS\r
--------------------------------------------------------------------------------\r
- When row sub-arrays have different lengths:\r
    int[][] jagged = new int[3][];\r
    jagged[0] = new int[2]; // Row 0 has 2 columns\r
    jagged[1] = new int[4]; // Row 1 has 4 columns\r
    jagged[2] = new int[1]; // Row 2 has 1 column\r
\r
6. NESTED LOOP TRAVERSAL TEMPLATE (ROW-MAJOR)\r
--------------------------------------------------------------------------------\r
for (int i = 0; i < matrix.length; i++) {           // Outer loop for rows\r
    for (int j = 0; j < matrix[i].length; j++) {    // Inner loop for columns\r
        System.out.print(matrix[i][j] + "\\t");\r
    }\r
    System.out.println();                           // Advance to next line\r
}\r
\r
7. COMMON ICSE BOARD PITFALLS & MISTAKES\r
--------------------------------------------------------------------------------\r
[!] Error: for(int i = 0; i <= matrix.length; i++)\r
    Reason: Using '<=' leads to ArrayIndexOutOfBoundsException at i = length.\r
    Fix: Always use strict '<' (i < matrix.length).\r
\r
[!] Error: Confusing matrix.length and matrix[0].length\r
    Remember: matrix.length = Total Rows, matrix[0].length = Total Columns.\r
\r
[!] Error: int[][] a = new int[][3];\r
    Reason: Row dimension is mandatory when allocating 2D arrays in Java.\r
\r
8. ICSE SECTION B CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Class name in PascalCase (e.g., MatrixDemo).\r
[✓] Imported java.util.Scanner if keyboard input is required.\r
[✓] Proper matrix formatting with '\\t' and System.out.println().\r
[✓] Complete Variable Description Table at the end of the program.\r
\r
================================================================================\r
Teacher's Tip (Sukanta Hui):\r
"Always draw a small 3x3 index grid on the rough sheet during your ICSE exam.\r
Label row indices (0, 1, 2) on the left and column indices (0, 1, 2) on top.\r
This prevents indexing blunders in 15-mark Section B questions!"\r
================================================================================`,k=[{id:1,question:"What is a Two-Dimensional (2D) array in Java, and how does Java structure it in memory?",shortAnswer:"A 2D array is an 'Array of Arrays' where a reference points to an array of row references, and each row reference points to a 1D array of elements on the Heap.",explanation:"In Java, multi-dimensional arrays are not stored as single continuous flat blocks in memory (unlike C/C++). A 2D array variable (e.g., int[][] arr) resides in the Stack memory and holds a reference to a primary 1D array of references in the Heap. Each element of this primary array holds a reference pointing to an independent 1D array of primitive values or objects.",hint:"Think of it as a master list where each entry holds the memory address of another individual list.",level:"basic",options:["A 2D array is an 'Array of Arrays' where a reference points to an array of row references, and each row reference points to a 1D array of elements on the Heap.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] arr = new int[3][4];
// arr points to 1D array of size 3 (rows)
// arr[0], arr[1], arr[2] each point to 1D arrays of size 4`},{id:2,question:"What are the valid syntax forms to declare a 2D integer array in Java for ICSE Board exams?",shortAnswer:"1) int[][] a; 2) int a[][]; 3) int[] a[]; 4) int [][]a;",explanation:"Java permits square brackets to be placed immediately after the data type, after the variable name, or split between them. For ICSE Board programs, 'int[][] arr' is the standard modern Java convention and is highly recommended.",hint:"Brackets can appear with the data type or with the identifier.",level:"basic",options:["1) int[][] a; 2) int a[][]; 3) int[] a[]; 4) int [][]a;","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] arr1 = new int[3][3]; // Recommended
int arr2[][] = new int[3][3]; // Valid
int[] arr3[] = new int[3][3]; // Valid`},{id:3,question:"How do you calculate the total number of element cells in a rectangular matrix declared as int[][] mat = new int[4][5]?",shortAnswer:"Total cells = rows * columns = 4 * 5 = 20 elements.",explanation:"In a rectangular matrix with M rows and N columns, the total capacity is M * N. Here, with 4 rows and 5 columns, there are 20 individual integer storage slots.",hint:"Multiply row dimension by column dimension.",level:"basic",options:["Total cells = rows * columns = 4 * 5 = 20 elements.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] mat = new int[4][5];
int totalCells = mat.length * mat[0].length; // 4 * 5 = 20`},{id:4,question:"What is the difference between mat.length and mat[0].length in a 2D array?",shortAnswer:"mat.length returns the number of rows, while mat[0].length returns the number of columns in row 0.",explanation:"Because a 2D array is an array of row arrays, mat.length measures the length of the master array (how many row references exist). mat[0].length accesses the first row sub-array and measures its length (how many columns/elements it contains).",hint:"mat is the parent array; mat[0] is the first child array.",level:"basic",options:["mat.length returns the number of rows, while mat[0].length returns the number of columns in row 0.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] mat = new int[3][5];
System.out.println(mat.length);    // Output: 3 (rows)
System.out.println(mat[0].length); // Output: 5 (columns)`},{id:5,question:"What are the default values assigned to 2D array elements upon dynamic allocation with the new operator?",shortAnswer:"Numeric arrays (int, double, etc.) get 0 or 0.0, boolean gets false, char gets '\\u0000', and object/String references get null.",explanation:"When you instantiate a 2D array with 'new', Java initializes the primary reference array and all sub-arrays on the Heap, zeroing out all memory bits by default.",hint:"Java always initializes Heap-allocated objects to their type-specific zero state.",level:"basic",options:["Numeric arrays (int, double, etc.) get 0 or 0.0, boolean gets false, char gets '\\u0000', and object/String references get null.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] nums = new int[2][2];       // nums[0][0] is 0
boolean[][] flags = new boolean[2][2]; // flags[0][0] is false
String[][] words = new String[2][2];   // words[0][0] is null`},{id:6,question:"What happens if you try to access mat[3][2] in a matrix declared as int[][] mat = new int[3][3]?",shortAnswer:"An ArrayIndexOutOfBoundsException is thrown at runtime.",explanation:"For an array with 3 rows, valid row indices are 0, 1, and 2. Attempting to access row index 3 exceeds the upper bound, causing Java's runtime environment to throw an ArrayIndexOutOfBoundsException.",hint:"Array indices in Java are 0-indexed and run from 0 to length - 1.",level:"basic",options:["An ArrayIndexOutOfBoundsException is thrown at runtime.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] mat = new int[3][3];
// System.out.println(mat[3][2]); 
// Throws java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3`},{id:7,question:"How do you declare and initialize a 2D matrix using a direct literal initializer?",shortAnswer:"Use nested curly braces: int[][] mat = {{1, 2}, {3, 4}, {5, 6}};",explanation:"A literal initializer allocates the master array and each row array in a single statement, directly assigning the values specified in inner comma-separated braces.",hint:"Outer curly braces hold the collection of inner curly braces representing each row.",level:"basic",options:["Use nested curly braces: int[][] mat = {{1, 2}, {3, 4}, {5, 6}};","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] matrix = {
    {10, 20, 30},
    {40, 50, 60}
}; // 2 rows x 3 cols`},{id:8,question:"What is a 'Jagged Array' (or Ragged Array) in Java?",shortAnswer:"A 2D array where different rows have different numbers of columns (unequal row lengths).",explanation:"Since Java stores a 2D array as independent 1D arrays referenced by a master array, each row array can be instantiated with a different size.",hint:"Jagged means uneven rows.",level:"intermediate",options:["A 2D array where different rows have different numbers of columns (unequal row lengths).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] jagged = new int[3][];
jagged[0] = new int[2]; // 2 elements
jagged[1] = new int[5]; // 5 elements
jagged[2] = new int[3]; // 3 elements`},{id:9,question:"Can you omit the row size during dynamic allocation, e.g., int[][] a = new int[][4]?",shortAnswer:"No, this produces a compile-time error. The first dimension (row size) is mandatory.",explanation:"Java needs to allocate the master array of references first. Therefore, the first dimension (number of rows) must be specified. Omitting the row dimension while specifying the column dimension is illegal in Java syntax.",hint:"Java must know how many row reference pointers to create first.",level:"intermediate",options:["No, this produces a compile-time error. The first dimension (row size) is mandatory.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// int[][] a = new int[][4]; // COMPILE ERROR: ']' expected
int[][] b = new int[3][];    // VALID (allocates master array of 3 row references)`},{id:10,question:"What is the memory size in bytes of a 2D primitive integer array of dimensions 3x4 in standard 32-bit slot calculations for ICSE theory?",shortAnswer:"Total primitive integer data size is 3 * 4 * 4 bytes = 48 bytes (excluding object headers and reference overhead).",explanation:"Each int in Java occupies 4 bytes (32 bits). With 3 rows and 4 columns, there are 12 integer elements. Thus, 12 * 4 = 48 bytes of primitive data payload.",hint:"1 int = 4 bytes. Total bytes = Total elements * 4.",level:"intermediate",options:["Total primitive integer data size is 3 * 4 * 4 bytes = 48 bytes (excluding object headers and reference overhead).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// 3 rows * 4 columns = 12 elements
// 12 * 4 bytes = 48 bytes`},{id:11,question:"How do you traverse and print all elements of an M x N 2D array in row-major order?",shortAnswer:"Use two nested for loops: the outer loop runs from i = 0 to M - 1, and the inner loop runs from j = 0 to N - 1.",explanation:"In row-major traversal, the outer loop fixes the row index i, while the inner loop visits every column j from 0 to N-1 before advancing to the next row.",hint:"Outer loop is row (i), inner loop is column (j).",level:"basic",options:["Use two nested for loops: the outer loop runs from i = 0 to M - 1, and the inner loop runs from j = 0 to N - 1.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < mat.length; i++) {
    for (int j = 0; j < mat[i].length; j++) {
        System.out.print(mat[i][j] + "\\t");
    }
    System.out.println();
}`},{id:12,question:"How do you traverse a 2D matrix in Column-Major order?",shortAnswer:"Place the column loop on the outside (j = 0 to cols - 1) and the row loop on the inside (i = 0 to rows - 1).",explanation:"Column-major traversal processes an entire vertical column from top to bottom before moving to the next column on the right.",hint:"Outer loop controls j (columns), inner loop controls i (rows).",level:"intermediate",options:["Place the column loop on the outside (j = 0 to cols - 1) and the row loop on the inside (i = 0 to rows - 1).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int j = 0; j < mat[0].length; j++) {
    for (int i = 0; i < mat.length; i++) {
        System.out.print(mat[i][j] + " ");
    }
    System.out.println(); // Prints each column on a new line
}`},{id:13,question:"What is stored in the variable 'matrix' in the statement: int[][] matrix = new int[2][3]?",shortAnswer:"A reference (memory address pointer) to the primary array object in Heap memory.",explanation:"In Java, array variables are reference types. The variable 'matrix' on the Stack frame contains a 32-bit or 64-bit reference address pointing to the master 1D array object on the Heap.",hint:"Non-primitives in Java are reference variables, not value containers.",level:"intermediate",options:["A reference (memory address pointer) to the primary array object in Heap memory.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] matrix = new int[2][3];
System.out.println(matrix); // Outputs object reference like [[I@7a81197d`},{id:14,question:"What does the type descriptor '[[I' indicate when printing a 2D integer array object reference?",shortAnswer:"'[[' denotes a 2D array, and 'I' denotes the primitive integer type.",explanation:"Java runtime uses internal JVM class name signatures: '[' represents a single dimension, '[[' represents two dimensions, and 'I' stands for primitive type int.",hint:"Each bracket represents one array dimension.",level:"advanced",options:["'[[' denotes a 2D array, and 'I' denotes the primitive integer type.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] a = new int[2][2];
System.out.println(a.getClass().getName()); // Output: [[I`},{id:15,question:"What is the index of the bottom-right corner element in an M x N matrix named 'grid'?",shortAnswer:"grid[M - 1][N - 1] or grid[grid.length - 1][grid[0].length - 1]",explanation:"Since indices in both dimensions start at 0 and end at length - 1, the bottom-most row is M-1 and the right-most column is N-1.",hint:"Subtract 1 from both maximum row and column dimensions.",level:"basic",options:["grid[M - 1][N - 1] or grid[grid.length - 1][grid[0].length - 1]","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int M = grid.length;
int N = grid[0].length;
int bottomRight = grid[M - 1][N - 1];`},{id:16,question:"Can you change the size of an already declared 2D array dynamically in Java?",shortAnswer:"No, array sizes in Java are fixed once instantiated on the Heap.",explanation:"Once an array object is allocated on the Heap, its length cannot be expanded or shrunk. To store more elements, you must create a new array with larger dimensions and copy the existing elements.",hint:"Arrays in Java are fixed-size data structures.",level:"basic",options:["No, array sizes in Java are fixed once instantiated on the Heap.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] a = new int[3][3];
// To expand, create new 4x4 array and copy elements`},{id:17,question:`What is the output of the following snippet?
int[][] a = {{1, 2}, {3, 4, 5}};
System.out.println(a.length + "," + a[1].length);`,shortAnswer:"2,3",explanation:"a.length is the number of rows (2 rows). a[1] is the second row ({3, 4, 5}), whose length is 3.",hint:"Count the number of inner sets for a.length and items in the second inner set for a[1].length.",level:"basic",options:["2,3","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] a = {{1, 2}, {3, 4, 5}};
System.out.println(a.length + "," + a[1].length); // Output: 2,3`},{id:18,question:"If int[][] arr = new int[3][]; what is the value of arr[0] before it is instantiated?",shortAnswer:"null",explanation:"The master array arr holds references to row arrays. Because reference variables default to null in Heap memory, arr[0], arr[1], and arr[2] are all null until explicitly assigned new int[cols].",hint:"Uninitialized object references are always null.",level:"intermediate",options:["null","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] arr = new int[3][];
System.out.println(arr[0]); // Output: null
// System.out.println(arr[0][0]); // Throws NullPointerException!`},{id:19,question:"What exception occurs if you execute arr[0][0] when int[][] arr = new int[3][]?",shortAnswer:"NullPointerException",explanation:"arr[0] is null because the row sub-array has not yet been allocated with 'new'. Attempting to de-reference a null reference to access index 0 results in a NullPointerException.",hint:"Accessing a member or index of a null reference causes NullPointerException.",level:"intermediate",options:["NullPointerException","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] arr = new int[3][];
// arr[0][0] = 10; // RUNTIME ERROR: NullPointerException`},{id:20,question:"What is the difference between a square matrix and a rectangular matrix?",shortAnswer:"In a square matrix, rows == columns (M == N). In a rectangular matrix, rows != columns (M != N).",explanation:"A square matrix has equal dimensions (e.g., 3x3, 4x4) and possesses well-defined primary and secondary diagonals. A rectangular matrix has differing row and column counts (e.g., 3x5).",hint:"Square means equal width and height.",level:"basic",options:["In a square matrix, rows == columns (M == N). In a rectangular matrix, rows != columns (M != N).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] sq = new int[3][3];   // Square matrix (3x3)
int[][] rect = new int[2][4]; // Rectangular matrix (2x4)`},{id:21,question:"How do you clone or perform a shallow copy of a 2D array in Java?",shortAnswer:"Calling matrix.clone() clones only the primary array of row references; the individual row arrays are shared.",explanation:"In a shallow copy (such as clone()), the new master array receives copied reference addresses pointing to the exact same Heap sub-arrays. Modifying an element in the cloned array modifies the original.",hint:"Shallow copy copies reference pointers, not the sub-arrays themselves.",level:"advanced",options:["Calling matrix.clone() clones only the primary array of row references; the individual row arrays are shared.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] original = {{1, 2}, {3, 4}};
int[][] shallow = original.clone();
shallow[0][0] = 99;
System.out.println(original[0][0]); // Output: 99 (affected!)`},{id:22,question:"How do you create a true Deep Copy of a 2D matrix in Java?",shortAnswer:"Instantiate a new 2D array of the same dimensions and manually copy every individual element using nested loops or row.clone().",explanation:"A deep copy creates completely new sub-arrays in Heap memory so that modifying the copy has zero effect on the original array.",hint:"Copy each element cell-by-cell into a newly allocated matrix.",level:"advanced",options:["Instantiate a new 2D array of the same dimensions and manually copy every individual element using nested loops or row.clone().","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] copy = new int[orig.length][orig[0].length];
for(int i = 0; i < orig.length; i++) {
    for(int j = 0; j < orig[0].length; j++) {
        copy[i][j] = orig[i][j];
    }
}`},{id:23,question:"Why does ICSE Board exam Section B require a Variable Description Table for 2D array programs?",shortAnswer:"To document the name, data type, and algorithmic purpose of each variable used, earning 2-3 marks in the marking scheme.",explanation:"The ICSE Board marking scheme allocates specific marks for documentation. A standard table listing variable names (e.g., matrix, i, j, r, c), data types (int[][], int), and clear descriptions ensures full marks.",hint:"Always include the variable table at the end of your answer in Section B.",level:"board-hot",options:["To document the name, data type, and algorithmic purpose of each variable used, earning 2-3 marks in the marking scheme.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`/*
 * VARIABLE DESCRIPTION TABLE:
 * Variable Name | Data Type | Purpose
 * arr           | int[][]   | Stores the 3x3 input matrix
 * i             | int       | Loop index for rows
 * j             | int       | Loop index for columns
 */`},{id:24,question:"What is the effect of writing 'for(int i = 0; i <= arr.length; i++)' when traversing a 2D array?",shortAnswer:"It causes an ArrayIndexOutOfBoundsException on the final iteration when i == arr.length.",explanation:"Because row indexing is 0 to arr.length - 1, using '<=' causes the loop to attempt accessing index arr.length, which is out of bounds.",hint:"Always use strict inequality (<) with .length.",level:"basic",options:["It causes an ArrayIndexOutOfBoundsException on the final iteration when i == arr.length.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// WRONG: i <= arr.length
// CORRECT: i < arr.length`},{id:25,question:"Can a 2D array in Java store mixed data types, such as integers in row 0 and doubles in row 1?",shortAnswer:"No, Java arrays are homogeneous; all elements must be of the declared data type (or assignable subtypes in object arrays).",explanation:"Java is strongly typed. An int[][] can only store 32-bit primitive integers across all its rows and columns.",hint:"Homogeneous means all elements share the exact same data type.",level:"basic",options:["No, Java arrays are homogeneous; all elements must be of the declared data type (or assignable subtypes in object arrays).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] a = new int[2][2];
// a[0][0] = 5.5; // COMPILE ERROR: incompatible types: possible lossy conversion from double to int`}],O=()=>{const[n,p]=g.useState({r:0,c:0}),[t,s]=g.useState("rectangular"),l=t==="rectangular"?[[10,20,30],[40,50,60],[70,80,90]]:[[5,15],[25,35,45,55],[65]];return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 bg-slate-950 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Layout Model:"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>{s("rectangular"),p({r:0,c:0})},className:x("px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200",t==="rectangular"?"bg-sky-500 text-white shadow-md shadow-sky-500/20":"bg-slate-900 text-slate-400 hover:text-slate-200"),children:"Rectangular Matrix (3x3)"}),e.jsx("button",{onClick:()=>{s("jagged"),p({r:0,c:0})},className:x("px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200",t==="jagged"?"bg-indigo-500 text-white shadow-md shadow-indigo-500/20":"bg-slate-900 text-slate-400 hover:text-slate-200"),children:"Jagged Array (Unequal Rows)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-xl border border-sky-500/30 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse"}),e.jsx("h4",{className:"text-sm font-bold text-sky-400 uppercase tracking-wider",children:"Stack Memory"})]}),e.jsx("p",{className:"text-xs text-slate-400 mb-4",children:"Local reference variable stored on the execution stack frame."}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1 font-mono text-xs",children:[e.jsx("div",{className:"text-amber-400 font-semibold",children:"int[][] matrix"}),e.jsxs("div",{className:"text-slate-400 text-[11px]",children:["Ref Pointer: ",e.jsx("span",{className:"text-emerald-400",children:"@0x7a89b"})]})]})]}),e.jsx("div",{className:"mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400",children:"Points to row array object on Heap."})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-xl border border-indigo-500/30 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-indigo-400"}),e.jsx("h4",{className:"text-sm font-bold text-indigo-400 uppercase tracking-wider",children:"Heap: Row Array Object"})]}),e.jsx("p",{className:"text-xs text-slate-400 mb-4",children:"Primary 1D array holding references to each row array."}),e.jsx("div",{className:"space-y-2 font-mono text-xs",children:l.map((a,m)=>e.jsxs("div",{onClick:()=>p({r:m,c:0}),className:x("p-2.5 rounded-lg border transition-all cursor-pointer flex justify-between items-center",n.r===m?"bg-indigo-500/20 border-indigo-500/50 text-indigo-300":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsxs("span",{children:["matrix[",m,"]"]}),e.jsxs("span",{className:"text-[11px] text-emerald-400",children:["@row_",m]})]},m))})]}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400",children:["Array of length = ",l.length]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-xl border border-emerald-500/30",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-400"}),e.jsx("h4",{className:"text-sm font-bold text-emerald-400 uppercase tracking-wider",children:"Heap: Primitive Element Rows"})]}),e.jsx("p",{className:"text-xs text-slate-400 mb-4",children:"Click any cell to inspect its row-column index and value."}),e.jsx("div",{className:"space-y-3 font-mono text-xs",children:l.map((a,m)=>e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"text-[11px] text-slate-400 flex items-center justify-between",children:[e.jsxs("span",{children:["Row ",m," (",a.length," items)"]}),e.jsxs("span",{className:"text-emerald-400/80",children:["@row_",m]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:a.map((h,o)=>{const i=n.r===m&&n.c===o;return e.jsx("button",{onClick:()=>p({r:m,c:o}),className:x("px-3 py-2 rounded-lg border text-xs font-semibold transition-all duration-200 min-w-[48px] text-center",i?"bg-amber-500 text-slate-950 border-amber-400 ring-2 ring-amber-400/30 scale-105":"bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700"),children:h},o)})})]},m))})]})]}),e.jsxs("div",{className:"bg-slate-950/90 p-4 rounded-xl border border-amber-500/30 flex flex-wrap items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-mono rounded",children:["matrix[",n.r,"][",n.c,"]"]}),e.jsxs("span",{className:"text-sm text-slate-300",children:["Value: ",e.jsx("strong",{className:"text-amber-300 font-mono text-base",children:l[n.r]?.[n.c]??"N/A"})]})]}),e.jsxs("div",{className:"text-xs text-slate-400",children:["Row index ",e.jsxs("code",{className:"text-sky-300",children:["i = ",n.r]})," | Column index ",e.jsxs("code",{className:"text-indigo-300",children:["j = ",n.c]})]})]})]})},J=()=>{const n=[[10,20],[30,40]],p=n.length,t=n[0].length,s=p*t,[c,y]=g.useState(0),[l,a]=g.useState(!1);g.useEffect(()=>{let i;return l&&(i=setInterval(()=>{y(d=>(d+1)%s)},1200)),()=>clearInterval(i)},[l,s]);const m=Math.floor(c/t),h=c%t,o=n[m][h];return e.jsxs("div",{className:"bg-slate-950/80 p-6 rounded-2xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"🔄 Interactive Nested Loop Step-by-Step Tracer"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Watch outer row loop (i) and inner column loop (j) execute step-by-step."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>y(i=>i>0?i-1:s-1),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:"◀ Prev Step"}),e.jsx("button",{onClick:()=>a(!l),className:x("px-4 py-1.5 text-xs font-bold rounded-lg shadow-md transition-all",l?"bg-amber-500 text-slate-950 hover:bg-amber-400":"bg-emerald-500 text-white hover:bg-emerald-400"),children:l?"⏸ Pause":"▶ Play Auto Trace"}),e.jsx("button",{onClick:()=>y(i=>(i+1)%s),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 transition-all",children:"Next Step ▶"}),e.jsx("button",{onClick:()=>{y(0),a(!1)},className:"px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs rounded-lg border border-slate-800",children:"🔄 Reset"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"2D Array Grid (2x2 Matrix)"}),e.jsx("div",{className:"grid grid-cols-2 gap-3 p-4 bg-slate-900 rounded-xl border border-slate-800",children:n.map((i,d)=>i.map((r,u)=>{const b=d===m&&u===h;return e.jsxs("div",{className:x("p-4 rounded-xl border text-center transition-all duration-300 font-mono",b?"bg-sky-500/20 border-sky-400 text-white ring-2 ring-sky-400/40 scale-105 shadow-lg shadow-sky-500/10":"bg-slate-950 border-slate-800 text-slate-400"),children:[e.jsxs("div",{className:"text-[10px] text-slate-500 mb-1",children:["[",d,"][",u,"]"]}),e.jsx("div",{className:"text-lg font-bold",children:r})]},`${d}-${u}`)}))})]}),e.jsxs("div",{className:"space-y-3 font-mono text-xs",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Live Trace Table State"}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-slate-400",children:"Step Progress:"}),e.jsxs("span",{className:"text-amber-400 font-bold",children:["Step ",c+1," of ",s]})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-400",children:"Outer Loop (Row i):"}),e.jsxs("span",{className:"text-sky-300 font-bold",children:["i = ",m]})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-400",children:"Inner Loop (Col j):"}),e.jsxs("span",{className:"text-indigo-300 font-bold",children:["j = ",h]})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-slate-400",children:"Accessed Cell:"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:["matrix[",m,"][",h,"] = ",o]})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-800 text-[11px] text-slate-300 leading-relaxed font-sans",children:["💡 ",e.jsx("span",{className:"font-semibold",children:"Execution note:"})," For ",e.jsxs("code",{className:"text-sky-300",children:["i = ",m]}),", inner loop ",e.jsxs("code",{className:"text-indigo-300",children:["j = ",h]})," accesses cell value ",e.jsx("strong",{className:"text-amber-300",children:o}),"."]})]})]})]})]})},B=()=>{const[n,p]=g.useState(0),t=[{id:"decl-basic",title:"1. Core Declarations",file:"MatrixDeclarationDemo.java",description:"Dynamic allocation using new int[3][3], direct literal initializers, dimension calculation, and default value inspection.",code:M,highlights:[12,14,17,21,29,30,31,38,48]},{id:"mem-dims",title:"2. Memory & References",file:"MatrixDimensionsAndMemoryDemo.java",description:"Stack reference pointer, Heap row reference array, row length inspection, and reassigning entire row arrays.",code:E,highlights:[16,21,22,23,24,28,30,48]},{id:"ragged-jagged",title:"3. Jagged Arrays",file:"JaggedArrayDemo.java",description:"Declaring arrays with non-uniform row lengths, per-row memory allocation, and Pascal's triangle construction.",code:T,highlights:[15,18,19,20,21,30,43,44]},{id:"mixed-types",title:"4. Various Data Types",file:"DifferentDataTypesMatrixDemo.java",description:"Practical matrices of char[][] (game boards), double[][] (temperatures/coordinates), and String[][] (student seating chart).",code:D,highlights:[16,17,18,37,38,39,56,57,58]}];return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 md:px-6 lg:px-8 space-y-12",children:[e.jsx("style",{children:`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 pt-2 sm:pt-4 animate-fade-in",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"2D Array Concepts"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:"Declaration & Memory Representation of 2D Arrays"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:`Mastering row-column indexing, Heap memory allocation, and Java's "Array of Arrays" architecture for ICSE Board Exams.`})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Concept Overview: What is a 2D Array in Java?"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:["A ",e.jsx("strong",{children:"Two-Dimensional (2D) Array"})," in Java is a collection of elements organized in a grid of ",e.jsx("strong",{children:"rows"})," and ",e.jsx("strong",{children:"columns"}),". Unlike C or C++ where 2D arrays are stored in a contiguous block of memory, Java treats a 2D array as an ",e.jsx("strong",{children:'"Array of Arrays"'}),"."]}),e.jsxs("div",{className:"p-4 bg-slate-950/60 rounded-xl border-l-4 border-sky-500 text-slate-300",children:[e.jsx("p",{className:"font-semibold text-sky-300 mb-1",children:"Classroom Scenario (Barrackpore Lab):"}),e.jsxs("p",{className:"text-sm",children:["Sukanta Hui asks Debangshu and Swadeep to visualize their classroom seating arrangement in Barrackpore. Row 0 has 3 students, Row 1 has 3 students, and Row 2 has 3 students. To find Swadeep at desk ",e.jsx("code",{className:"text-amber-300 font-mono",children:"[1][2]"}),", you go to ",e.jsx("strong",{children:"Row 1"})," and count to ",e.jsx("strong",{children:"Column 2"}),"!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"🧠"}),' Interactive Memory Model: "Array of Arrays" Architecture']}),e.jsx(O,{})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Technical Syntax & Declaration Variations"]}),e.jsxs("div",{className:"space-y-4 text-slate-300",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("h3",{className:"font-semibold text-sky-300 mb-2",children:["1. Dynamic Allocation (using ",e.jsx("code",{className:"text-xs",children:"new"}),")"]}),e.jsx("code",{className:"text-xs text-amber-300 font-mono bg-slate-900 p-2 rounded block mb-2",children:"int[][] matrix = new int[3][4];"}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Allocates 3 rows and 4 columns on the Heap. All 12 integer cells are initialized to default value ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"0"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-sky-300 mb-2",children:"2. Direct Literal Initializer"}),e.jsxs("code",{className:"text-xs text-amber-300 font-mono bg-slate-900 p-2 rounded block mb-2",children:["int[][] matrix = ","{{10, 20}, {30, 40}}",";"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Creates a 2x2 matrix pre-populated with specified integer values."})]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800",children:[e.jsx("h4",{className:"font-semibold text-emerald-400 mb-2 text-sm",children:"Valid Syntax Options in ICSE Exams:"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1.5 text-xs font-mono text-slate-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"text-amber-300",children:"int[][] arr = new int[3][3];"})," (Standard & Recommended)"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-amber-300",children:"int arr[][] = new int[3][3];"})," (Valid C-style syntax)"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-amber-300",children:"int[] arr[] = new int[3][3];"})," (Valid Java syntax)"]})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Live Loop Tracer & Execution Engine"]}),e.jsx(J,{})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Code Studio: 2D Array Foundations"]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Explore 4 comprehensive, runnable BlueJ-compatible Java programs illustrating core declaration, memory layout, and jagged arrays."})]}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"4 ICSE Examples"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:t.map((s,c)=>e.jsxs("button",{onClick:()=>p(c),className:x("p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between",n===c?"bg-emerald-500/10 border-emerald-500/40 text-white shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/30":"bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 mb-1",children:s.title}),e.jsx("div",{className:"font-mono text-[11px] text-slate-400 truncate",children:s.file})]},s.id))}),e.jsxs("div",{className:"p-4 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"font-semibold text-emerald-300 text-sm",children:t[n].title}),e.jsx("span",{className:"font-mono text-xs text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-800/50",children:t[n].file})]}),e.jsx("p",{className:"text-slate-400 text-xs leading-relaxed",children:t[n].description})]}),e.jsx(v,{fileModule:t[n].code,title:t[n].file,highlightLines:t[n].highlights})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Best Practices in ICSE Exams"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-rose-300 mb-2",children:"Common Board Exam Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-4 space-y-1.5 text-xs text-slate-400",children:[e.jsxs("li",{children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"matrix[3][3]"})," for a 3x3 array (Index ranges from 0 to 2; causes ",e.jsx("code",{className:"text-rose-300 font-mono",children:"ArrayIndexOutOfBoundsException"}),")."]}),e.jsxs("li",{children:["Confusing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"matrix.length"})," (Number of rows) with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"matrix[0].length"})," (Number of columns)."]})]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-emerald-300 mb-2",children:"ICSE Best Practices"}),e.jsxs("ul",{className:"list-disc pl-4 space-y-1.5 text-xs text-slate-400",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"matrix.length"})," for outer loop bound and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"matrix[i].length"})," for inner loop bound."]}),e.jsxs("li",{children:["Format matrix output using tab ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"\\t"})," and newline ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"System.out.println()"})," after completing inner loop."]})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-sky-950/40 p-6 md:p-8 rounded-2xl border border-sky-800/60 shadow-lg",children:[e.jsxs("h3",{className:"text-lg font-semibold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💭"})," Think About This..."]}),e.jsxs("ul",{className:"space-y-2 text-sky-200 text-sm",children:[e.jsx("li",{children:"• Why does Java allow rows in a 2D array to have different lengths (Jagged arrays)?"}),e.jsxs("li",{children:["• What is stored in ",e.jsx("code",{className:"text-sky-300 font-mono",children:"matrix[0]"}),"? (It stores a reference address to the first 1D array row!)"]})]})]}),e.jsx("section",{className:"space-y-5",children:e.jsx(A,{title:"Declaration & Memory Representation FAQs",questions:k})}),e.jsx("section",{className:"space-y-5",children:e.jsx(N,{content:R,title:"Module 003_001 Topic 0: Declaration & Memory Representation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic0_note.txt"})}),e.jsx("section",{className:"space-y-5",children:e.jsx(I,{note:"Always remember that matrix[i][j] means row i, column j. Draw out your 2D grid table on scratch paper during ICSE Section B programming exams! — Sukanta Hui"})})]})},fe=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),V=`/**\r
 * Topic 1: Matrix Input and Output using Nested Loops\r
 * ICSE Class X Computer Applications - BlueJ Compatible\r
 * \r
 * Author: Sukanta Hui (Coder & AccoTax)\r
 * Location: Barrackpore, West Bengal\r
 */\r
\r
import java.util.Scanner;\r
\r
public class MatrixInputOutputDemo {\r
\r
    public static void main(String[] args) {\r
        Scanner sc = new Scanner(System.in);\r
\r
        System.out.println("==================================================");\r
        System.out.println("  ICSE CLASS X: MATRIX INPUT & OUTPUT DEMO");\r
        System.out.println("==================================================");\r
\r
        // Step 1: Input dimensions\r
        System.out.print("Enter number of rows (M): ");\r
        int m = sc.nextInt();\r
        System.out.print("Enter number of columns (N): ");\r
        int n = sc.nextInt();\r
\r
        // Validate positive dimensions\r
        if (m <= 0 || n <= 0) {\r
            System.out.println("Error: Dimensions must be positive integers.");\r
            sc.close();\r
            return;\r
        }\r
\r
        // Step 2: Declare and instantiate the 2D array\r
        int[][] matrix = new int[m][n];\r
\r
        // Step 3: Input matrix elements using nested loops (Row-Major Order)\r
        System.out.println("\\nEnter " + (m * n) + " elements row by row:");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print("Enter element at [" + i + "][" + j + "]: ");\r
                matrix[i][j] = sc.nextInt();\r
            }\r
        }\r
\r
        // Step 4: Display matrix in proper tabular grid format\r
        System.out.println("\\n--- Displaying Matrix (" + m + " x " + n + ") ---");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                // Using \\t (tab space) for clean column alignment\r
                System.out.print(matrix[i][j] + "\\t");\r
            }\r
            // Essential: Newline after every row completion\r
            System.out.println();\r
        }\r
\r
        System.out.println("==================================================");\r
        sc.close();\r
    }\r
}\r
\r
/*\r
 * ============================================================================\r
 * VARIABLE DESCRIPTION TABLE (ICSE BOARD STANDARD DOCUMENTATION)\r
 * ============================================================================\r
 * Variable Name   Data Type   Purpose\r
 * ----------------------------------------------------------------------------\r
 * sc              Scanner     Object of Scanner class to accept user input\r
 * m               int         Stores the number of rows in the matrix\r
 * n               int         Stores the number of columns in the matrix\r
 * matrix          int[][]     Stores 2D array elements entered by user\r
 * i               int         Outer loop index for row traversal (0 to m - 1)\r
 * j               int         Inner loop index for column traversal (0 to n - 1)\r
 * ============================================================================\r
 */`,q=`/**
 * Topic 1 - Example 2: Column-Major Matrix Traversal
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Column-by-Column traversal (Outer loop cols j, Inner loop rows i)
 * 2. Contrasting Row-Major vs Column-Major output order
 * 3. Processing matrices oriented by columns
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

import java.util.Scanner;

public class ColumnMajorTraversalDemo {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("============================================================");
        System.out.println("  TOPIC 1 · EXAMPLE 2: COLUMN-MAJOR TRAVERSAL DEMO");
        System.out.println("============================================================");

        // Pre-populated 3x4 Matrix for clear visualization
        int[][] matrix = {
            {11, 12, 13, 14},
            {21, 22, 23, 24},
            {31, 32, 33, 34}
        };

        int rows = matrix.length;       // 3
        int cols = matrix[0].length;    // 4

        // 1. Standard Tabular Grid Output (Row-Major)
        System.out.println("1. Standard Grid Layout (Row-Major Order):");
        for (int i = 0; i < rows; i++) {
            System.out.print("   Row " + i + ":\\t");
            for (int j = 0; j < cols; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();

        // 2. Column-Major Traversal: Outer loop j (0 to cols-1), Inner loop i (0 to rows-1)
        System.out.println("2. Traversing Column-by-Column (Column-Major Order):");
        for (int j = 0; j < cols; j++) {
            System.out.print("   Column " + j + " elements: ");
            for (int i = 0; i < rows; i++) {
                System.out.print(matrix[i][j] + "  ");
            }
            System.out.println();
        }
        System.out.println();

        // 3. Linear Sequence Comparison
        System.out.println("3. Linear Output Comparison:");
        System.out.print("   Row-Major Stream:    ");
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                System.out.print(matrix[i][j] + " ");
            }
        }
        System.out.println();

        System.out.print("   Column-Major Stream: ");
        for (int j = 0; j < cols; j++) {
            for (int i = 0; i < rows; i++) {
                System.out.print(matrix[i][j] + " ");
            }
        }
        System.out.println("\\n============================================================");
        sc.close();
    }
}
`,P=`/**
 * Topic 1 - Example 3: Professional Matrix Formatted Printing
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Formatted output using System.out.printf with width specifiers (%4d, %6s)
 * 2. Boxed ASCII frame border rendering around matrices
 * 3. Handling uneven multi-digit numbers and negative integers neatly
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class PrettyMatrixFormattingDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 1 · EXAMPLE 3: PRETTY MATRIX FORMATTING");
        System.out.println("============================================================");

        // Matrix containing positive, negative, and varying digit lengths
        int[][] data = {
            {5, -12, 1024, 0},
            {256, 3, -7, 88},
            {-999, 45, 12, 7}
        };

        int rows = data.length;
        int cols = data[0].length;

        // 1. Unformatted raw print showing why formatting is needed
        System.out.println("1. Problem with Unformatted Output (Misaligned Columns):");
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                System.out.print(data[i][j] + " ");
            }
            System.out.println();
        }
        System.out.println();

        // 2. Formatted with printf specifier %6d
        System.out.println("2. Aligned with System.out.printf(\\"%6d\\", val):");
        System.out.print("       ");
        for (int j = 0; j < cols; j++) {
            System.out.printf(" Col %d", j);
        }
        System.out.println();

        for (int i = 0; i < rows; i++) {
            System.out.printf("Row %d: ", i);
            for (int j = 0; j < cols; j++) {
                System.out.printf("%6d", data[i][j]);
            }
            System.out.println();
        }
        System.out.println();

        // 3. Professional ASCII Box Matrix Output
        System.out.println("3. Boxed Grid Framing Output:");
        printHorizontalDivider(cols);
        for (int i = 0; i < rows; i++) {
            System.out.print("| ");
            for (int j = 0; j < cols; j++) {
                System.out.printf("%5d | ", data[i][j]);
            }
            System.out.println();
            printHorizontalDivider(cols);
        }
        System.out.println("============================================================");
    }

    private static void printHorizontalDivider(int cols) {
        System.out.print("+");
        for (int j = 0; j < cols; j++) {
            System.out.print("-------+");
        }
        System.out.println();
    }
}
`,L=`/**
 * Topic 1 - Example 4: Linear Search & Frequency Count in a 2D Matrix
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Searching for an element K in a 2D array
 * 2. Recording and printing all coordinate pairs (row, col) where K occurs
 * 3. Counting total frequency and displaying "Not Found" message if absent
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

import java.util.Scanner;

public class MatrixSearchAndCountDemo {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("============================================================");
        System.out.println("  TOPIC 1 · EXAMPLE 4: 2D MATRIX SEARCH & FREQUENCY COUNT");
        System.out.println("============================================================");

        int[][] grid = {
            {15, 23, 42, 15},
            {88, 15, 60, 71},
            {42, 90, 15, 33}
        };

        int rows = grid.length;
        int cols = grid[0].length;

        // Display current matrix
        System.out.println("Current Matrix (" + rows + " x " + cols + "):");
        for (int i = 0; i < rows; i++) {
            System.out.print("   ");
            for (int j = 0; j < cols; j++) {
                System.out.print(grid[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();

        // Target key to search
        int target = 15;
        System.out.println("Searching for target key: " + target);

        int count = 0;
        boolean found = false;

        System.out.println("\\nSearch Findings:");
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == target) {
                    count++;
                    found = true;
                    System.out.println("   -> Match #" + count + " found at Row " + i + ", Column " + j + " (index [" + i + "][" + j + "])");
                }
            }
        }

        if (found) {
            System.out.println("\\nResult: Element " + target + " was found " + count + " time(s) in the matrix.");
        } else {
            System.out.println("\\nResult: Element " + target + " does NOT exist in the matrix.");
        }

        // Search for an absent key to demonstrate failure path
        int absentKey = 999;
        System.out.println("\\nSearching for absent key: " + absentKey);
        boolean foundAbsent = false;
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == absentKey) {
                    foundAbsent = true;
                    break;
                }
            }
            if (foundAbsent) break;
        }

        if (!foundAbsent) {
            System.out.println("Result: Key " + absentKey + " not found (Successfully confirmed absent).");
        }
        System.out.println("============================================================");
        sc.close();
    }
}
`,F=`================================================================================\r
CODER & ACCOTAX - ICSE CLASS X COMPUTER APPLICATIONS MASTER STUDY NOTE\r
MODULE 003_001: Two Dimensional Array Concepts\r
TOPIC 1: Matrix Input and Output Using Nested Loops\r
Educator: Sukanta Hui | Barrackpore, Shyamnagar, Naihati (West Bengal)\r
================================================================================\r
\r
1. CORE CONCEPT: NESTED LOOPS FOR 2D ARRAYS\r
--------------------------------------------------------------------------------\r
- A 2D array contains elements at coordinates (i, j), where:\r
    i = Row Index (0 to Rows - 1)\r
    j = Column Index (0 to Columns - 1)\r
- Traversal requires two nested loops:\r
    * Outer Loop (i): Controls the active row.\r
    * Inner Loop (j): Traverses each column in that active row.\r
- Total iterations = Rows * Columns.\r
\r
2. SCANNER INPUT TEMPLATE (ROW-MAJOR ORDER)\r
--------------------------------------------------------------------------------\r
Scanner sc = new Scanner(System.in);\r
System.out.print("Enter rows: ");\r
int m = sc.nextInt();\r
System.out.print("Enter cols: ");\r
int n = sc.nextInt();\r
\r
int[][] matrix = new int[m][n];\r
\r
System.out.println("Enter " + (m * n) + " elements:");\r
for (int i = 0; i < m; i++) {\r
    for (int j = 0; j < n; j++) {\r
        System.out.print("matrix[" + i + "][" + j + "]: ");\r
        matrix[i][j] = sc.nextInt();\r
    }\r
}\r
\r
3. FORMATTED TABULAR OUTPUT TEMPLATE\r
--------------------------------------------------------------------------------\r
System.out.println("--- Formatted Matrix Grid ---");\r
for (int i = 0; i < m; i++) {\r
    for (int j = 0; j < n; j++) {\r
        System.out.print(matrix[i][j] + "\\t");   // '\\t' provides column alignment\r
    }\r
    System.out.println();                       // Essential: new line after row\r
}\r
\r
4. ROW-MAJOR VS COLUMN-MAJOR TRAVERSAL\r
--------------------------------------------------------------------------------\r
Row-Major Traversal (Standard):\r
  - Loop i (0 to m-1) on outer, Loop j (0 to n-1) on inner.\r
  - Visited order: (0,0), (0,1), (0,2) ... (1,0), (1,1), (1,2) ...\r
\r
Column-Major Traversal:\r
  - Loop j (0 to n-1) on outer, Loop i (0 to m-1) on inner.\r
  - Visited order: (0,0), (1,0), (2,0) ... (0,1), (1,1), (2,1) ...\r
\r
5. EXECUTION TRACE TABLE (2x2 Matrix)\r
--------------------------------------------------------------------------------\r
Outer (i) | Inner (j) | Accessed Cell | Output Display\r
----------+-----------+---------------+-----------------\r
    0     |     0     |  mat[0][0]=10 | 10\\t\r
    0     |     1     |  mat[0][1]=20 | 10\\t 20\\t \\n\r
----------+-----------+---------------+-----------------\r
    1     |     0     |  mat[1][0]=30 | 30\\t\r
    1     |     1     |  mat[1][1]=40 | 30\\t 40\\t \\n\r
--------------------------------------------------------------------------------\r
\r
6. COMMON BOARD EXAM PITFALLS\r
--------------------------------------------------------------------------------\r
[!] Error: Using System.out.println() inside the inner loop.\r
    Result: Every number prints on its own line vertically.\r
\r
[!] Error: Forgetting System.out.println() after inner loop.\r
    Result: Entire matrix prints in a single long horizontal line.\r
\r
[!] Error: Swapping loop limits for non-square matrices.\r
    In a 3x5 matrix: outer loop must be i < 3, inner loop must be j < 5.\r
\r
7. ICSE SECTION B CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Prompting the user clearly before reading input.\r
[✓] Using tab space '\\t' for neat alignment.\r
[✓] Complete Variable Description Table attached at the bottom.\r
\r
================================================================================\r
Teacher's Tip (Sukanta Hui):\r
"In ICSE Board Exams, presentation matters! Always ensure your matrix output\r
looks like a real mathematical grid using '\\\\t' and a clean newline after\r
each row!"\r
================================================================================`,H=[{id:1,question:"Why are nested loops required to input and display a 2D matrix in Java?",shortAnswer:"Because a 2D matrix has two independent coordinate dimensions (rows and columns); an outer loop iterates through rows, and an inner loop iterates through columns.",explanation:"A single loop can only vary one variable at a time (linear traversal). To visit every cell in a 2D grid, the outer loop fixes row index i, while the inner loop scans column index j through all valid column values 0 to n - 1.",hint:"Two dimensions require two nested control loops.",level:"basic",options:["Because a 2D matrix has two independent coordinate dimensions (rows and columns); an outer loop iterates through rows, and an inner loop iterates through columns.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        matrix[i][j] = sc.nextInt();
    }
}`},{id:2,question:"What is the critical difference between System.out.print() and System.out.println() when printing a 2D matrix?",shortAnswer:"System.out.print() outputs elements of the same row on the same line, while System.out.println() (placed outside the inner loop) moves the cursor to the next line after completing a row.",explanation:"If you use System.out.println() inside the inner loop, each element prints on a new vertical line. To achieve a grid format, print each element with a space or tab using print(), and issue a single println() after the inner loop finishes.",hint:"Print horizontally inside the inner loop; drop to the next line after the inner loop completes.",level:"basic",options:["System.out.print() outputs elements of the same row on the same line, while System.out.println() (placed outside the inner loop) moves the cursor to the next line after completing a row.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        System.out.print(arr[i][j] + "\\t"); // Same line
    }
    System.out.println(); // New row
}`},{id:3,question:"What is Row-Major Order versus Column-Major Order during matrix input?",shortAnswer:"In Row-Major order, elements are processed row-by-row (Row 0 elements, then Row 1, etc.). In Column-Major order, elements are processed column-by-column (Col 0 elements, then Col 1, etc.).",explanation:"Standard matrix entry in Java uses row-major: outer loop i (rows) and inner loop j (columns). In column-major entry, outer loop j (columns) and inner loop i (rows) fill each vertical column first.",hint:"Row-Major: row changes slowly, col changes rapidly. Column-Major: col changes slowly, row changes rapidly.",level:"basic",options:["In Row-Major order, elements are processed row-by-row (Row 0 elements, then Row 1, etc.). In Column-Major order, elements are processed column-by-column (Col 0 elements, then Col 1, etc.).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// Row-Major: arr[0][0], arr[0][1], arr[0][2], arr[1][0]...
// Column-Major: arr[0][0], arr[1][0], arr[2][0], arr[0][1]...`},{id:4,question:"How many total iterations execute during the nested loop traversal of an M x N matrix?",shortAnswer:"Total iterations = M * N.",explanation:"The outer loop runs M times. For each iteration of the outer loop, the inner loop runs N times. Therefore, the body of the inner loop executes M * N times in total.",hint:"Multiply outer loop count by inner loop count.",level:"basic",options:["Total iterations = M * N.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// If M = 3 and N = 4: Total iterations = 3 * 4 = 12"},{id:5,question:"Why is the tab character ('\\t') preferred over a single space (' ') when printing matrices in ICSE programs?",shortAnswer:"The tab character '\\t' ensures uniform column alignment even when matrix elements have varying numbers of digits (e.g., 5 vs 150).",explanation:"Spaces can cause columns to become misaligned when single-digit and multi-digit numbers appear in the same column. The tab character aligns numbers to standard tab stops (usually 4 or 8 characters).",hint:"Tab stops create clean vertical columns.",level:"basic",options:["The tab character '\\t' ensures uniform column alignment even when matrix elements have varying numbers of digits (e.g., 5 vs 150).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:'System.out.print(matrix[i][j] + "\\t");'},{id:6,question:"What is the trace table sequence of (i, j) index pairs for a 2x3 matrix during standard nested loop execution?",shortAnswer:"(0,0) -> (0,1) -> (0,2) -> (1,0) -> (1,1) -> (1,2)",explanation:"Starting with i=0, j iterates through 0, 1, 2. When j reaches 3, the inner loop terminates. The outer loop increments i to 1, and j resets to 0 and iterates through 0, 1, 2 again.",hint:"Trace row 0 completely, then trace row 1 completely.",level:"basic",options:["(0,0) -> (0,1) -> (0,2) -> (1,0) -> (1,1) -> (1,2)","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`/* Execution Trace:
Step 1: i=0, j=0
Step 2: i=0, j=1
Step 3: i=0, j=2
Step 4: i=1, j=0
Step 5: i=1, j=1
Step 6: i=1, j=2 */`},{id:7,question:"How do you accept matrix input using Scanner in BlueJ without hardcoding array dimensions?",shortAnswer:"Prompt the user for rows 'm' and columns 'n' first, then instantiate: int[][] arr = new int[m][n];",explanation:"Dynamic sizing allows your program to handle any valid matrix size provided by the user or required by the ICSE question paper.",hint:"Read dimensions into variables first, then create the array using those variables.",level:"basic",options:["Prompt the user for rows 'm' and columns 'n' first, then instantiate: int[][] arr = new int[m][n];","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int m = sc.nextInt();
int n = sc.nextInt();
int[][] arr = new int[m][n];`},{id:8,question:"What occurs if a student writes 'for (int j = 0; j < cols; i++)' inside the inner loop?",shortAnswer:"An infinite loop occurs because j is never incremented, and i keeps increasing until it causes an ArrayIndexOutOfBoundsException.",explanation:"This is a common typo where the programmer mistakenly increments the outer loop counter 'i' instead of the inner loop counter 'j'.",hint:"Watch out for accidentally writing i++ in the inner j loop.",level:"intermediate",options:["An infinite loop occurs because j is never incremented, and i keeps increasing until it causes an ArrayIndexOutOfBoundsException.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// BUG:
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; i++) { // BUG: i++ instead of j++
        System.out.print(arr[i][j]);
    }
}`},{id:9,question:"How do you display a 2D matrix in reverse row-major order (from bottom-right to top-left)?",shortAnswer:"Run the outer loop backwards from i = rows - 1 down to 0, and the inner loop backwards from j = cols - 1 down to 0.",explanation:"Starting indices at length - 1 and decrementing with i-- and j-- visits cells in reverse order: [M-1][N-1], [M-1][N-2] ... down to [0][0].",hint:"Initialize loops at length - 1, condition >= 0, step --.",level:"intermediate",options:["Run the outer loop backwards from i = rows - 1 down to 0, and the inner loop backwards from j = cols - 1 down to 0.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = rows - 1; i >= 0; i--) {
    for (int j = cols - 1; j >= 0; j--) {
        System.out.print(arr[i][j] + "\\t");
    }
    System.out.println();
}`},{id:10,question:"How do you search for an element X in an M x N matrix and print its row and column coordinates?",shortAnswer:"Traverse the matrix using nested loops; if matrix[i][j] == X, print the coordinates (i, j) and set a boolean flag.",explanation:"Linear search on a 2D array checks each cell sequentially. If found, report the exact indices. If the loops finish and the flag remains false, report 'Element not found'.",hint:"Compare matrix[i][j] with search target X.",level:"intermediate",options:["Traverse the matrix using nested loops; if matrix[i][j] == X, print the coordinates (i, j) and set a boolean flag.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`boolean found = false;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i][j] == key) {
            System.out.println("Found at Row: " + i + ", Col: " + j);
            found = true;
            break;
        }
    }
}
if (!found) System.out.println("Not found");`},{id:11,question:"How do you break out of both nested loops immediately upon finding a search element?",shortAnswer:"Use a labeled break statement (e.g., 'break searchLoop;') or a boolean flag combined with break.",explanation:"A standard 'break;' only terminates the innermost loop. A labeled break in Java can exit both the inner and outer loops simultaneously.",hint:"Place a label before the outer loop and target it with break labelName;.",level:"advanced",options:["Use a labeled break statement (e.g., 'break searchLoop;') or a boolean flag combined with break.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`searchLoop:
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i][j] == key) {
            System.out.println("Found at [" + i + "][" + j + "]");
            break searchLoop;
        }
    }
}`},{id:12,question:"What is the time complexity of inputting and displaying an N x N square matrix?",shortAnswer:"O(N^2) quadratic time complexity.",explanation:"Because the outer loop runs N times and the inner loop runs N times for every outer step, the total number of basic operations is N * N = N^2.",hint:"N rows * N columns = N^2 operations.",level:"intermediate",options:["O(N^2) quadratic time complexity.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// For N = 100: 10,000 cell operations -> O(N^2)"},{id:13,question:"Can an enhanced for-each loop be used to input elements into a 2D matrix?",shortAnswer:"No, the enhanced for-each loop cannot modify primitive array elements during input.",explanation:"In Java's for-each loop (for (int val : row)), 'val' is a copy of the element value, not a reference to the array slot. Assigning to 'val' does not write into the matrix. Traditional indexed for loops must be used for input.",hint:"For-each loops are read-only for primitives.",level:"intermediate",options:["No, the enhanced for-each loop cannot modify primitive array elements during input.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// CANNOT DO THIS FOR INPUT:
// for (int[] row : matrix) {
//     for (int val : row) { val = sc.nextInt(); } // Fails!
// }`},{id:14,question:"Can an enhanced for-each loop be used to display a 2D matrix?",shortAnswer:"Yes, for-each is ideal for read-only traversal and printing.",explanation:"Outer loop iterates through each 1D row array (int[] row : matrix), and inner loop iterates through each integer in that row (int val : row).",hint:"Outer type is int[], inner type is int.",level:"intermediate",options:["Yes, for-each is ideal for read-only traversal and printing.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int[] row : matrix) {
    for (int val : row) {
        System.out.print(val + "\\t");
    }
    System.out.println();
}`},{id:15,question:"What happens if the user enters fewer inputs than required (e.g. 8 numbers for a 3x3 matrix)?",shortAnswer:"Scanner.nextInt() blocks and waits for the user to provide the remaining input.",explanation:"Scanner's nextInt() method is a blocking call. It will wait indefinitely on standard input until a token is available or an EOF/InputMismatchException occurs.",hint:"Scanner waits until all requested tokens are supplied.",level:"basic",options:["Scanner.nextInt() blocks and waits for the user to provide the remaining input.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// 3x3 matrix needs exactly 9 integer inputs"},{id:16,question:"What exception is thrown if the user enters a non-integer string like 'hello' during matrix integer input?",shortAnswer:"java.util.InputMismatchException",explanation:"Scanner.nextInt() expects a valid integer token. If the input cannot be parsed into a 32-bit signed integer, an InputMismatchException is thrown.",hint:"Input type does not match the method type.",level:"basic",options:["java.util.InputMismatchException","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Entering 'abc' when sc.nextInt() is called -> InputMismatchException"},{id:17,question:"How do you count the total number of even numbers and odd numbers in an M x N matrix?",shortAnswer:"Initialize evenCount = 0 and oddCount = 0; inside the nested loops, test if (arr[i][j] % 2 == 0) evenCount++ else oddCount++.",explanation:"Traverse every cell in row-major order and check divisibility by 2 using the modulus operator '%'.",hint:"Use num % 2 == 0 for even check.",level:"basic",options:["Initialize evenCount = 0 and oddCount = 0; inside the nested loops, test if (arr[i][j] % 2 == 0) evenCount++ else oddCount++.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int even = 0, odd = 0;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i][j] % 2 == 0) even++;
        else odd++;
    }
}`},{id:18,question:"How do you find the maximum and minimum element in a 2D matrix?",shortAnswer:"Initialize max = arr[0][0] and min = arr[0][0]; iterate through all cells and update max/min whenever a larger/smaller element is encountered.",explanation:"Never initialize max to 0 or arbitrary values because matrix elements might all be negative. Always seed with arr[0][0].",hint:"Always initialize max and min with the first matrix element arr[0][0].",level:"basic",options:["Initialize max = arr[0][0] and min = arr[0][0]; iterate through all cells and update max/min whenever a larger/smaller element is encountered.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int max = arr[0][0], min = arr[0][0];
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i][j] > max) max = arr[i][j];
        if (arr[i][j] < min) min = arr[i][j];
    }
}`},{id:19,question:"In an ICSE Board exam question, what must be written before calling sc.nextInt() for matrix elements?",shortAnswer:'A descriptive prompt message such as System.out.println("Enter elements:"); or System.out.print("Enter element at [" + i + "][" + j + "]:");',explanation:"Good user prompts improve readability and make programs user-friendly, adhering to ICSE programming standards.",hint:"Always prompt before reading input.",level:"basic",options:['A descriptive prompt message such as System.out.println("Enter elements:"); or System.out.print("Enter element at [" + i + "][" + j + "]:");',"Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`System.out.print("Enter value for [" + i + "][" + j + "]: ");
mat[i][j] = sc.nextInt();`},{id:20,question:"What is the output if you forget the System.out.println() after the inner loop?",shortAnswer:"All elements of the entire matrix will print consecutively on a single horizontal line.",explanation:"Without the newline statement, the console cursor never moves down, destroying the 2D grid structure.",hint:"The inner loop prints a single row; println() ends that row.",level:"basic",options:["All elements of the entire matrix will print consecutively on a single horizontal line.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// Without println(): 10 20 30 40 50 60
// With println():
// 10 20 30
// 40 50 60`},{id:21,question:"How do you input a matrix of floating point numbers (double)?",shortAnswer:"Declare double[][] mat = new double[m][n]; and read elements using sc.nextDouble().",explanation:"The data type double accommodates decimal values. The Scanner method nextDouble() parses floating-point tokens.",hint:"Use double data type with nextDouble().",level:"basic",options:["Declare double[][] mat = new double[m][n]; and read elements using sc.nextDouble().","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`double[][] mat = new double[3][3];
mat[i][j] = sc.nextDouble();`},{id:22,question:"How do you count the frequency of a particular number K in a 2D matrix?",shortAnswer:"Initialize count = 0; traverse the matrix with nested loops and execute count++ whenever matrix[i][j] == K.",explanation:"Linear check of every cell against the target K tallies all occurrences.",hint:"Increment counter when element matches K.",level:"basic",options:["Initialize count = 0; traverse the matrix with nested loops and execute count++ whenever matrix[i][j] == K.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int count = 0;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (arr[i][j] == K) count++;
    }
}`},{id:23,question:"Why should we close the Scanner object (sc.close()) at the end of the program?",shortAnswer:"To prevent resource leaks by closing the underlying input stream.",explanation:"While not strictly penalized in ICSE class 10, closing system resources is good programming practice in Java.",hint:"Free system resources when done with input.",level:"intermediate",options:["To prevent resource leaks by closing the underlying input stream.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"sc.close();"},{id:24,question:"What is the effect of writing 'for (int i = 0; i < n; i++)' for rows and 'for (int j = 0; j < m; j++)' for columns when m != n?",shortAnswer:"An ArrayIndexOutOfBoundsException will occur because dimensions m and n are swapped.",explanation:"Outer loop index i goes up to row dimension m (arr.length), and inner loop index j goes up to column dimension n (arr[0].length). Swapping them in a non-square matrix causes index out of range.",hint:"Rows go with M, Columns go with N.",level:"intermediate",options:["An ArrayIndexOutOfBoundsException will occur because dimensions m and n are swapped.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// In a 2x4 matrix: arr has 2 rows and 4 cols.
// If i < 4 and accesses arr[3][0], crash occurs!`},{id:25,question:"How do you write the Variable Description Table for a Matrix Input/Output program in Section B of the ICSE exam?",shortAnswer:"Include all variables: sc (Scanner), m (int - row count), n (int - col count), arr (int[][] - matrix), i (int - outer loop index), j (int - inner loop index).",explanation:"A complete table lists every identifier declared, its exact data type, and its functional purpose in the solution.",hint:"Document every variable declared in your code.",level:"board-hot",options:["Include all variables: sc (Scanner), m (int - row count), n (int - col count), arr (int[][] - matrix), i (int - outer loop index), j (int - inner loop index).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`/*
 * VARIABLE TABLE:
 * sc   | Scanner | For keyboard input
 * m    | int     | Number of rows
 * n    | int     | Number of columns
 * arr  | int[][] | 2D matrix to store numbers
 * i    | int     | Row index counter
 * j    | int     | Column index counter
 */`}],W=()=>{const[n,p]=g.useState(3),[t,s]=g.useState(3),[c,y]=g.useState([[12,25,34],[41,56,62],[78,89,90]]),[l,a]=g.useState("rowMajor"),m=(o,i)=>{const d=Math.max(1,Math.min(4,o)),r=Math.max(1,Math.min(4,i));p(d),s(r);const u=[];for(let b=0;b<d;b++){const j=[];for(let f=0;f<r;f++)j.push(c[b]?.[f]??(b+1)*10+(f+1));u.push(j)}y(u)},h=(o,i,d)=>{const r=parseInt(d,10),u=c.map((b,j)=>b.map((f,S)=>j===o&&S===i?isNaN(r)?0:r:f));y(u)};return e.jsxs("div",{className:"bg-slate-950/90 p-6 rounded-2xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"🧮 Interactive 2D Matrix Input & Format Simulator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Adjust matrix dimensions, edit cell input values, and view formatted console output."})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Rows (R):"}),e.jsx("div",{className:"flex bg-slate-900 border border-slate-800 rounded-lg p-0.5",children:[2,3,4].map(o=>e.jsx("button",{onClick:()=>m(o,t),className:x("px-2.5 py-1 text-xs font-mono rounded transition-all",n===o?"bg-sky-500 text-white font-bold":"text-slate-400 hover:text-slate-200"),children:o},o))})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Cols (C):"}),e.jsx("div",{className:"flex bg-slate-900 border border-slate-800 rounded-lg p-0.5",children:[2,3,4].map(o=>e.jsx("button",{onClick:()=>m(n,o),className:x("px-2.5 py-1 text-xs font-mono rounded transition-all",t===o?"bg-indigo-500 text-white font-bold":"text-slate-400 hover:text-slate-200"),children:o},o))})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider",children:[e.jsx("span",{children:"2D Input Cells [i][j]"}),e.jsxs("span",{className:"text-sky-400 font-mono",children:[n," x ",t," (",n*t," Total Elements)"]})]}),e.jsx("div",{className:"bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2",children:c.map((o,i)=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-xs font-mono text-slate-500 w-12",children:["Row ",i,":"]}),e.jsx("div",{className:"flex gap-2 flex-1",children:o.map((d,r)=>e.jsxs("div",{className:"flex-1",children:[e.jsx("input",{type:"number",value:d,onChange:u=>h(i,r,u.target.value),className:"w-full text-center bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg py-2 text-xs font-mono text-amber-300 outline-none transition-all"}),e.jsxs("div",{className:"text-[9px] text-center text-slate-500 mt-0.5",children:["[",i,"][",r,"]"]})]},r))})]},i))})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Terminal Output Preview"}),e.jsxs("div",{className:"flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800",children:[e.jsx("button",{onClick:()=>a("rowMajor"),className:x("px-2 py-0.5 text-[11px] font-medium rounded transition-all",l==="rowMajor"?"bg-emerald-500 text-white":"text-slate-400 hover:text-slate-200"),children:"Row-Major"}),e.jsx("button",{onClick:()=>a("colMajor"),className:x("px-2 py-0.5 text-[11px] font-medium rounded transition-all",l==="colMajor"?"bg-indigo-500 text-white":"text-slate-400 hover:text-slate-200"),children:"Column-Major"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 space-y-2",children:[e.jsx("div",{className:"text-slate-500 text-[11px]",children:'// Java Output (using System.out.print(matrix[i][j] + "\\t"))'}),e.jsx("div",{className:"p-3 bg-slate-900 rounded-lg border border-slate-800/80 space-y-1 overflow-x-auto",children:l==="rowMajor"?c.map((o,i)=>e.jsx("div",{className:"text-emerald-400 flex gap-6",children:o.map((d,r)=>e.jsx("span",{className:"w-8 text-right inline-block",children:d},r))},i)):Array.from({length:t}).map((o,i)=>e.jsx("div",{className:"text-indigo-400 flex gap-6",children:c.map((d,r)=>e.jsx("span",{className:"w-8 text-right inline-block",children:d[i]},r))},i))}),e.jsx("div",{className:"text-[11px] text-slate-400 pt-1",children:l==="rowMajor"?"▶ Outer loop iterates rows (i = 0..R-1), inner loop prints columns (j = 0..C-1).":"▶ Outer loop iterates columns (j = 0..C-1), inner loop prints rows (i = 0..R-1)."})]})]})]})]})},U=()=>{const[n,p]=g.useState(0),t=[{id:"input-output-basic",title:"1. Scanner Input & Output",file:"MatrixInputOutputDemo.java",description:"Standard ICSE Class 10 row-major input loop with user prompts and tabbed grid printing with println() linebreaks.",code:V,highlights:[14,21,23,34,38,39,41,47,50,53]},{id:"col-major",title:"2. Column-Major Traversal",file:"ColumnMajorTraversalDemo.java",description:"Traversing column-by-column (outer loop cols j, inner loop rows i), contrasting row-major and column-major element streams.",code:q,highlights:[25,27,28,37,39,40,56,64]},{id:"pretty-format",title:"3. Formatted Matrix Display",file:"PrettyMatrixFormattingDemo.java",description:'Professional matrix layout with System.out.printf("%6d"), index column headers, and boxed ASCII border frames.',code:P,highlights:[22,23,38,39,47,49,58,67]},{id:"search-count",title:"4. Search & Frequency Count",file:"MatrixSearchAndCountDemo.java",description:"Linear search across 2D matrix cells, recording matching row-column coordinate pairs, and counting total key frequency.",code:L,highlights:[29,39,40,41,42,49,58]}];return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 md:px-6 lg:px-8 space-y-12",children:[e.jsx("style",{children:`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"2D Array Concepts"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:"Matrix Input & Output Using Nested Loops"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Reading 2D array elements from users via Scanner or BufferedReader and displaying formatted matrix grids using nested ",e.jsx("code",{className:"text-amber-300 font-mono",children:"for"})," loops."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Concept Overview: The Nested Loop Traversal Rule"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:["To process a 2D matrix in Java, you need ",e.jsx("strong",{children:"two nested loops"}),":"]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm text-slate-300",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Outer Loop (",e.jsx("code",{className:"text-amber-300 font-mono",children:"i"}),"):"]})," Controls the current ",e.jsx("strong",{children:"row index"})," from ",e.jsx("code",{className:"text-sky-300 font-mono",children:"0"})," to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"rows - 1"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Inner Loop (",e.jsx("code",{className:"text-amber-300 font-mono",children:"j"}),"):"]})," Controls the current ",e.jsx("strong",{children:"column index"})," from ",e.jsx("code",{className:"text-sky-300 font-mono",children:"0"})," to ",e.jsx("code",{className:"text-sky-300 font-mono",children:"cols - 1"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/60 rounded-xl border-l-4 border-sky-500 text-slate-300",children:[e.jsx("p",{className:"font-semibold text-sky-300 mb-1",children:"Classroom Analogy (Shyamnagar Center):"}),e.jsx("p",{className:"text-sm",children:"Sukanta Hui asks Swadeep to enter test scores for 3 subjects across 4 students. Swadeep inputs Row 0 (Student 1's scores), then Row 1 (Student 2's scores), and so on. Each row requires an inner loop pass across all subject columns!"})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Interactive Matrix Builder & Formatting Tool"]}),e.jsx(W,{})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Technical Breakdown: Input vs Output Execution Steps"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-sky-300 text-base",children:"1. Matrix Input Phase"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Reading user elements into cell locations:"}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"for (int i = 0; i < rows; i++) {"}),e.jsx("div",{className:"pl-4",children:"for (int j = 0; j < cols; j++) {"}),e.jsx("div",{className:"pl-8 text-emerald-400",children:"matrix[i][j] = sc.nextInt();"}),e.jsx("div",{className:"pl-4",children:"}"}),e.jsx("div",{children:"}"})]}),e.jsx("ul",{className:"list-disc pl-4 space-y-1 text-xs text-slate-400",children:e.jsxs("li",{children:["Populates each cell ",e.jsx("code",{className:"text-sky-300 font-mono",children:"matrix[i][j]"})," sequentially in row-major order."]})})]}),e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-base",children:"2. Formatted Output Phase"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Printing cells as a neat 2D grid:"}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"for (int i = 0; i < rows; i++) {"}),e.jsx("div",{className:"pl-4",children:"for (int j = 0; j < cols; j++) {"}),e.jsx("div",{className:"pl-8 text-emerald-400",children:'System.out.print(matrix[i][j] + "\\t");'}),e.jsx("div",{className:"pl-4",children:"}"}),e.jsx("div",{className:"pl-4 text-indigo-400",children:"System.out.println(); // Newline per row"}),e.jsx("div",{children:"}"})]}),e.jsxs("ul",{className:"list-disc pl-4 space-y-1 text-xs text-slate-400",children:[e.jsxs("li",{children:["Use tab ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"\\t"})," to separate column values."]}),e.jsxs("li",{children:["Call ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"System.out.println()"})," after completing each row."]})]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Code Studio: Input, Output & Traversal"]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Explore 4 practical BlueJ-compatible Java programs covering row-major input, column traversal, neat grid formatting, and matrix search."})]}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"4 ICSE Examples"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:t.map((s,c)=>e.jsxs("button",{onClick:()=>p(c),className:x("p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between",n===c?"bg-emerald-500/10 border-emerald-500/40 text-white shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/30":"bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 mb-1",children:s.title}),e.jsx("div",{className:"font-mono text-[11px] text-slate-400 truncate",children:s.file})]},s.id))}),e.jsxs("div",{className:"p-4 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"font-semibold text-emerald-300 text-sm",children:t[n].title}),e.jsx("span",{className:"font-mono text-xs text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-800/50",children:t[n].file})]}),e.jsx("p",{className:"text-slate-400 text-xs leading-relaxed",children:t[n].description})]}),e.jsx(v,{fileModule:t[n].code,title:t[n].file,highlightLines:t[n].highlights})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & ICSE Board Guidelines"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-rose-300 mb-2",children:"Common Exam Pitfall"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Forgetting to place ",e.jsx("code",{className:"text-rose-300 font-mono",children:"System.out.println();"})," after the inner loop. Without it, all matrix elements will print in a single horizontal line instead of a grid!"]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-emerald-300 mb-2",children:"ICSE Best Practice"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Always print user prompt messages like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"Enter element [" + i + "][" + j + "]: "'})," so users know which cell value they are entering in BlueJ terminal."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-sky-950/40 p-6 md:p-8 rounded-2xl border border-sky-800/60 shadow-lg",children:[e.jsxs("h3",{className:"text-lg font-semibold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💭"})," Think About This..."]}),e.jsxs("ul",{className:"space-y-2 text-sky-200 text-sm",children:[e.jsx("li",{children:"• What happens if you swap the inner and outer loops when printing a non-square matrix (e.g. 2x4)?"}),e.jsx("li",{children:"• How can you print a 2D matrix in reverse row order (from bottom row to top row)?"})]})]}),e.jsx("section",{className:"space-y-5",children:e.jsx(A,{title:"Matrix Input & Output FAQs",questions:H})}),e.jsx("section",{className:"space-y-5",children:e.jsx(N,{content:F,title:"Module 003_001 Topic 1: Matrix Input and Output Using Nested Loops",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic1_note.txt"})}),e.jsx("section",{className:"space-y-5",children:e.jsx(I,{note:"Remember: inner loop prints columns across the current row, outer loop moves down to the next row. Never forget System.out.println() after closing inner loop! — Sukanta Hui"})})]})},be=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),z=`/**\r
 * Topic 2: Row Sum and Column Sum Calculation\r
 * ICSE Class X Computer Applications - BlueJ Compatible\r
 * \r
 * Author: Sukanta Hui (Coder & AccoTax)\r
 * Location: Barrackpore, West Bengal\r
 */\r
\r
import java.util.Scanner;\r
\r
public class MatrixRowColSumDemo {\r
\r
    public static void main(String[] args) {\r
        Scanner sc = new Scanner(System.in);\r
\r
        System.out.println("==================================================");\r
        System.out.println("  ICSE CLASS X: MATRIX ROW & COLUMN SUM DEMO");\r
        System.out.println("==================================================");\r
\r
        System.out.print("Enter number of rows (M): ");\r
        int m = sc.nextInt();\r
        System.out.print("Enter number of columns (N): ");\r
        int n = sc.nextInt();\r
\r
        int[][] matrix = new int[m][n];\r
\r
        // Step 1: Input matrix elements\r
        System.out.println("\\nEnter " + (m * n) + " elements row by row:");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print("Element [" + i + "][" + j + "]: ");\r
                matrix[i][j] = sc.nextInt();\r
            }\r
        }\r
\r
        // Step 2: Display original matrix\r
        System.out.println("\\n--- Entered Matrix (" + m + " x " + n + ") ---");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print(matrix[i][j] + "\\t");\r
            }\r
            System.out.println();\r
        }\r
\r
        // Step 3: Compute and Display Row Sums\r
        System.out.println("\\n--- Row-wise Sums ---");\r
        int grandTotal = 0;\r
        for (int i = 0; i < m; i++) {\r
            int rowSum = 0; // Reset row sum accumulator for each new row\r
            for (int j = 0; j < n; j++) {\r
                rowSum += matrix[i][j];\r
            }\r
            grandTotal += rowSum;\r
            System.out.println("Sum of Row " + i + " = " + rowSum);\r
        }\r
\r
        // Step 4: Compute and Display Column Sums\r
        System.out.println("\\n--- Column-wise Sums ---");\r
        for (int j = 0; j < n; j++) {\r
            int colSum = 0; // Reset column sum accumulator for each new column\r
            for (int i = 0; i < m; i++) {\r
                colSum += matrix[i][j];\r
            }\r
            System.out.println("Sum of Column " + j + " = " + colSum);\r
        }\r
\r
        // Step 5: Display Grand Total\r
        System.out.println("\\nGrand Total of all elements = " + grandTotal);\r
        System.out.println("==================================================");\r
\r
        sc.close();\r
    }\r
}\r
\r
/*\r
 * ============================================================================\r
 * VARIABLE DESCRIPTION TABLE (ICSE BOARD STANDARD DOCUMENTATION)\r
 * ============================================================================\r
 * Variable Name   Data Type   Purpose\r
 * ----------------------------------------------------------------------------\r
 * sc              Scanner     Object of Scanner class to accept input\r
 * m               int         Stores the number of rows in the matrix\r
 * n               int         Stores the number of columns in the matrix\r
 * matrix          int[][]     Stores 2D array elements\r
 * i               int         Outer loop index for row traversal\r
 * j               int         Inner loop index for column traversal\r
 * rowSum          int         Accumulates the sum of elements of the current row\r
 * colSum          int         Accumulates the sum of elements of the current column\r
 * grandTotal      int         Accumulates the total sum of all matrix elements\r
 * ============================================================================\r
 */`,X=`/**
 * Topic 2 - Example 2: Row-wise and Column-wise Maxima & Minima
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Finding the maximum and minimum element in each row
 * 2. Finding the maximum and minimum element in each column
 * 3. Finding overall matrix max & min with coordinates (row, col)
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class MatrixRowColExtremesDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 2 · EXAMPLE 2: ROW & COLUMN MAXIMA AND MINIMA");
        System.out.println("============================================================");

        int[][] mat = {
            {28, 65, 12, 89},
            {45, 19, 73, 34},
            {92, 51, 38, 60}
        };

        int m = mat.length;
        int n = mat[0].length;

        // Display Matrix
        System.out.println("Matrix Grid (" + m + " x " + n + "):");
        for (int i = 0; i < m; i++) {
            System.out.print("   Row " + i + ":\\t");
            for (int j = 0; j < n; j++) {
                System.out.print(mat[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();

        // 1. Finding Row-wise Max and Min
        System.out.println("1. Row-wise Maximum and Minimum:");
        for (int i = 0; i < m; i++) {
            int rowMax = mat[i][0];
            int rowMin = mat[i][0];
            for (int j = 1; j < n; j++) {
                if (mat[i][j] > rowMax) rowMax = mat[i][j];
                if (mat[i][j] < rowMin) rowMin = mat[i][j];
            }
            System.out.println("   Row " + i + " -> Max: " + rowMax + ", Min: " + rowMin);
        }
        System.out.println();

        // 2. Finding Column-wise Max and Min
        System.out.println("2. Column-wise Maximum and Minimum:");
        for (int j = 0; j < n; j++) {
            int colMax = mat[0][j];
            int colMin = mat[0][j];
            for (int i = 1; i < m; i++) {
                if (mat[i][j] > colMax) colMax = mat[i][j];
                if (mat[i][j] < colMin) colMin = mat[i][j];
            }
            System.out.println("   Col " + j + " -> Max: " + colMax + ", Min: " + colMin);
        }
        System.out.println();

        // 3. Overall Matrix Max and Min with Exact Indices
        int overallMax = mat[0][0], maxR = 0, maxC = 0;
        int overallMin = mat[0][0], minR = 0, minC = 0;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (mat[i][j] > overallMax) {
                    overallMax = mat[i][j];
                    maxR = i;
                    maxC = j;
                }
                if (mat[i][j] < overallMin) {
                    overallMin = mat[i][j];
                    minR = i;
                    minC = j;
                }
            }
        }

        System.out.println("3. Overall Matrix Extremes:");
        System.out.println("   Overall Maximum = " + overallMax + " located at [" + maxR + "][" + maxC + "]");
        System.out.println("   Overall Minimum = " + overallMin + " located at [" + minR + "][" + minC + "]");
        System.out.println("============================================================");
    }
}
`,G=`/**
 * Topic 2 - Example 3: Tabular Student Marks Grade Sheet
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Practical 2D array: Rows represent students, Columns represent subjects
 * 2. Row sums -> Total marks and percentage for each student
 * 3. Column sums -> Class average for each academic subject
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class StudentMarksReportDemo {

    public static void main(String[] args) {
        System.out.println("========================================================================");
        System.out.println("  TOPIC 2 · EXAMPLE 3: STUDENT MARKS & SUBJECT PERFORMANCE REPORT");
        System.out.println("========================================================================");

        String[] students = {"Debangshu", "Swadeep", "Priyanka", "Ananya"};
        String[] subjects = {"English", "Maths", "Science", "Computers"};

        // Marks out of 100 for 4 students across 4 subjects
        int[][] marks = {
            {88, 94, 91, 98}, // Debangshu
            {76, 85, 82, 90}, // Swadeep
            {92, 98, 95, 100}, // Priyanka
            {81, 79, 88, 92}  // Ananya
        };

        int numStudents = marks.length;
        int numSubjects = marks[0].length;

        // Print Tabular Heading
        System.out.printf("%-12s", "Student");
        for (String sub : subjects) {
            System.out.printf("%-10s", sub);
        }
        System.out.printf("%-8s%-8s\\n", "Total", "%age");
        System.out.println("------------------------------------------------------------------------");

        int[] studentTotals = new int[numStudents];
        int[] subjectTotals = new int[numSubjects];

        // Calculating Row Sums (Student Totals)
        for (int i = 0; i < numStudents; i++) {
            int total = 0;
            System.out.printf("%-12s", students[i]);
            for (int j = 0; j < numSubjects; j++) {
                System.out.printf("%-10d", marks[i][j]);
                total += marks[i][j];
                subjectTotals[j] += marks[i][j]; // Accumulate into subject column total
            }
            studentTotals[i] = total;
            double pct = (double) total / numSubjects;
            System.out.printf("%-8d%6.1f%%\\n", total, pct);
        }

        System.out.println("------------------------------------------------------------------------");

        // Display Column Sums & Subject Averages
        System.out.printf("%-12s", "Sub Avg");
        for (int j = 0; j < numSubjects; j++) {
            double avg = (double) subjectTotals[j] / numStudents;
            System.out.printf("%-10.1f", avg);
        }
        System.out.println();
        System.out.println("========================================================================");

        // Highest Scorer Announcement
        int topStudentIdx = 0;
        for (int i = 1; i < numStudents; i++) {
            if (studentTotals[i] > studentTotals[topStudentIdx]) {
                topStudentIdx = i;
            }
        }
        System.out.println("★ Batch Topper: " + students[topStudentIdx] + 
                           " with " + studentTotals[topStudentIdx] + "/" + (numSubjects * 100) + 
                           " (" + String.format("%.1f", (double) studentTotals[topStudentIdx] / numSubjects) + "%)");
        System.out.println("========================================================================");
    }
}
`,$=`/**
 * Topic 2 - Example 4: Matrix Grand Total, Averages & Deviation
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Accumulating all elements to find Matrix Grand Total & Overall Mean
 * 2. Calculating per-row averages
 * 3. Counting elements strictly greater than and less than the overall mean
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class GrandTotalAndAveragesDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 2 · EXAMPLE 4: GRAND TOTAL, AVERAGES & STATS");
        System.out.println("============================================================");

        int[][] grid = {
            {20, 45, 30},
            {15, 60, 25},
            {50, 10, 35}
        };

        int rows = grid.length;
        int cols = grid[0].length;
        int totalCells = rows * cols;

        int grandTotal = 0;

        // 1. Grid display and Grand Sum calculation
        System.out.println("Matrix Table (" + rows + " x " + cols + "):");
        for (int i = 0; i < rows; i++) {
            System.out.print("   Row " + i + ":\\t");
            int rowSum = 0;
            for (int j = 0; j < cols; j++) {
                System.out.print(grid[i][j] + "\\t");
                rowSum += grid[i][j];
                grandTotal += grid[i][j];
            }
            double rowAvg = (double) rowSum / cols;
            System.out.printf("[Sum: %d | Avg: %.2f]\\n", rowSum, rowAvg);
        }
        System.out.println();

        double overallMean = (double) grandTotal / totalCells;

        System.out.println("Summary Statistics:");
        System.out.println("   Total Cells:   " + totalCells);
        System.out.println("   Grand Total:   " + grandTotal);
        System.out.printf("   Overall Mean:  %.2f\\n", overallMean);
        System.out.println();

        // 2. Classifying elements above and below mean
        int aboveCount = 0;
        int belowCount = 0;
        int equalCount = 0;

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] > overallMean) aboveCount++;
                else if (grid[i][j] < overallMean) belowCount++;
                else equalCount++;
            }
        }

        System.out.println("Distribution relative to Mean (" + String.format("%.2f", overallMean) + "):");
        System.out.println("   Elements > Mean: " + aboveCount);
        System.out.println("   Elements < Mean: " + belowCount);
        System.out.println("   Elements = Mean: " + equalCount);
        System.out.println("============================================================");
    }
}
`,_=`================================================================================\r
CODER & ACCOTAX - ICSE CLASS X COMPUTER APPLICATIONS MASTER STUDY NOTE\r
MODULE 003_001: Two Dimensional Array Concepts\r
TOPIC 2: Row Sum and Column Sum Calculation\r
Educator: Sukanta Hui | Barrackpore, Shyamnagar, Naihati (West Bengal)\r
================================================================================\r
\r
1. CORE MATHEMATICAL & ALGORITHMIC RULES\r
--------------------------------------------------------------------------------\r
Given an M x N Matrix 'A':\r
- Row Sum for Row i (R_i)     = Sum of A[i][j] for j from 0 to N - 1\r
- Column Sum for Column j (C_j)= Sum of A[i][j] for i from 0 to M - 1\r
- Grand Total (Total Sum)     = Sum of all R_i = Sum of all C_j\r
\r
2. ALGORITHM FOR ROW SUMS\r
--------------------------------------------------------------------------------\r
Step 1: Loop i from 0 to M - 1 (Outer Loop for Rows)\r
Step 2:   Set rowSum = 0 (CRITICAL: Reset accumulator for each new row)\r
Step 3:   Loop j from 0 to N - 1 (Inner Loop for Columns)\r
Step 4:     rowSum = rowSum + A[i][j]\r
Step 5:   End inner loop\r
Step 6:   Display "Sum of Row " + i + " = " + rowSum\r
Step 7: End outer loop\r
\r
3. ALGORITHM FOR COLUMN SUMS (LOOP INVERSION)\r
--------------------------------------------------------------------------------\r
Step 1: Loop j from 0 to N - 1 (Outer Loop for Columns)\r
Step 2:   Set colSum = 0 (CRITICAL: Reset accumulator for each new column)\r
Step 3:   Loop i from 0 to M - 1 (Inner Loop for Rows)\r
Step 4:     colSum = colSum + A[i][j]\r
Step 5:   End inner loop\r
Step 6:   Display "Sum of Column " + j + " = " + colSum\r
Step 7: End outer loop\r
\r
4. VISUAL CALCULATION MATRIX (3x3 Example)\r
--------------------------------------------------------------------------------\r
              Col 0   Col 1   Col 2  |  Row Sum (R_i)\r
            +-------+-------+-------+|\r
     Row 0  |  10   |  15   |  20   ||  --> 10 + 15 + 20 = 45\r
            +-------+-------+-------+|\r
     Row 1  |  25   |  30   |  35   ||  --> 25 + 30 + 35 = 90\r
            +-------+-------+-------+|\r
     Row 2  |  40   |  45   |  50   ||  --> 40 + 45 + 50 = 135\r
            +-------+-------+-------+|\r
    ---------------------------------+\r
    Col Sum |  75   |  90   | 105   ||  GRAND TOTAL = 270\r
    (C_j)   | (10+25| (15+30| (20+35||\r
            |  +40) |  +45) |  +50) ||\r
\r
5. COMMON BOARD EXAM PITFALLS\r
--------------------------------------------------------------------------------\r
[!] Error: Declaring 'int rowSum = 0;' outside the outer row loop.\r
    Effect: Produces cumulative totals across rows instead of separate sums.\r
\r
[!] Error: Using 'i' on outer loop and 'j' on inner loop for Column Sums.\r
    Remember: Column sums REQUIRE outer loop 'j' (0 to N-1) and inner loop 'i' (0 to M-1).\r
\r
[!] Error: Forgetting to cast to double when calculating row averages.\r
    Fix: double avg = (double) rowSum / cols;\r
\r
6. ICSE SECTION B CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Prompt user for dimensions and matrix elements.\r
[✓] Display original entered matrix in grid format.\r
[✓] Print clean row sum and column sum results.\r
[✓] Include comprehensive Variable Description Table.\r
\r
================================================================================\r
Teacher's Tip (Sukanta Hui):\r
"Notice how in Row Sum, index 'i' is fixed on outer loop, but in Column Sum,\r
index 'j' is fixed on outer loop! Memorize this inverted pattern for full\r
marks in ICSE Class 10!"\r
================================================================================`,Y=[{id:1,question:"Why must the 'rowSum' accumulator variable be reset to 0 inside the outer loop when calculating row sums?",shortAnswer:"To ensure that each row's sum starts afresh from zero and does not accumulate values from previously processed rows.",explanation:"If 'rowSum' is declared and initialized outside the outer loop, Row 1 will add to Row 0's sum, Row 2 will add to Row 1's sum, producing cumulative running totals instead of independent row sums.",hint:"Each row is an independent calculation; reset the accumulator before starting its column loop.",level:"basic",options:["To ensure that each row's sum starts afresh from zero and does not accumulate values from previously processed rows.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    int rowSum = 0; // Reset for each new row!
    for (int j = 0; j < n; j++) {
        rowSum += matrix[i][j];
    }
    System.out.println("Row " + i + " Sum = " + rowSum);
}`},{id:2,question:"How do loop structures differ between calculating Row Sums and Column Sums?",shortAnswer:"Row sum uses row index 'i' on the outer loop and column index 'j' on the inner loop. Column sum inverts this by placing column index 'j' on the outer loop and row index 'i' on the inner loop.",explanation:"To calculate the sum of Column j, you must hold column index j constant while iterating row index i through all rows from 0 to m - 1. Thus, the outer loop is 'j' and the inner loop is 'i'.",hint:"For column sums, the outer loop iterates over columns (j) and the inner loop iterates over rows (i).",level:"basic",options:["Row sum uses row index 'i' on the outer loop and column index 'j' on the inner loop. Column sum inverts this by placing column index 'j' on the outer loop and row index 'i' on the inner loop.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// Column Sums:
for (int j = 0; j < cols; j++) {
    int colSum = 0;
    for (int i = 0; i < rows; i++) {
        colSum += matrix[i][j];
    }
    System.out.println("Col " + j + " Sum = " + colSum);
}`},{id:3,question:"Can both Row Sums and Column Sums be calculated simultaneously in a single pass of nested loops?",shortAnswer:"Yes, by maintaining 1D accumulator arrays 'int[] rowSums = new int[m]' and 'int[] colSums = new int[n]' and accumulating both inside the same nested loop.",explanation:"Inside the nested loops (i from 0 to m-1, j from 0 to n-1), you can execute rowSums[i] += matrix[i][j]; and colSums[j] += matrix[i][j]; in a single pass O(M*N).",hint:"Use 1D arrays to hold ongoing sums for all rows and columns.",level:"intermediate",options:["Yes, by maintaining 1D accumulator arrays 'int[] rowSums = new int[m]' and 'int[] colSums = new int[n]' and accumulating both inside the same nested loop.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[] rSum = new int[m];
int[] cSum = new int[n];
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        rSum[i] += matrix[i][j];
        cSum[j] += matrix[i][j];
    }
}`},{id:4,question:"How do you find the index of the row with the Maximum Row Sum in a matrix?",shortAnswer:"Track maxSum and maxRowIndex; compare each row's calculated sum against maxSum and update both if a higher sum is found.",explanation:"Initialize maxSum to Integer.MIN_VALUE or the first row's sum. For every row i, calculate rowSum. If rowSum > maxSum, set maxSum = rowSum and maxRowIndex = i.",hint:"Compare rowSum with a running maxSum variable.",level:"intermediate",options:["Track maxSum and maxRowIndex; compare each row's calculated sum against maxSum and update both if a higher sum is found.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int maxSum = Integer.MIN_VALUE, bestRow = 0;
for (int i = 0; i < m; i++) {
    int rSum = 0;
    for (int j = 0; j < n; j++) rSum += arr[i][j];
    if (rSum > maxSum) {
        maxSum = rSum;
        bestRow = i;
    }
}
System.out.println("Row with max sum: " + bestRow + " (Sum = " + maxSum + ")");`},{id:5,question:"How do you calculate the Grand Total (sum of all elements) in a 2D matrix?",shortAnswer:"Declare a grandTotal accumulator outside all loops, initialize it to 0, and add matrix[i][j] (or rowSum) during traversal.",explanation:"Grand total is the sum of all M * N cells. It can be accumulated cell-by-cell or by adding each rowSum to grandTotal.",hint:"Grand total sums all rows together.",level:"basic",options:["Declare a grandTotal accumulator outside all loops, initialize it to 0, and add matrix[i][j] (or rowSum) during traversal.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int grandTotal = 0;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        grandTotal += matrix[i][j];
    }
}`},{id:6,question:"What happens if a matrix has negative numbers when calculating row sums?",shortAnswer:"Negative numbers decrease the sum algebraically (e.g., 10 + (-4) + 5 = 11).",explanation:"The addition operator '+' in Java handles signed integer arithmetic naturally, adding positive and negative integers correctly.",hint:"Standard addition handles positive and negative signs.",level:"basic",options:["Negative numbers decrease the sum algebraically (e.g., 10 + (-4) + 5 = 11).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"int sum = 10 + (-4) + 5; // sum is 11"},{id:7,question:"How do you calculate the average of elements in each individual row?",shortAnswer:"Divide the row's total sum by the number of columns: double rowAvg = (double) rowSum / cols;",explanation:"Casting rowSum to (double) before division prevents integer truncation and yields accurate decimal averages.",hint:"Cast to double to prevent integer division truncation.",level:"basic",options:["Divide the row's total sum by the number of columns: double rowAvg = (double) rowSum / cols;","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    int rSum = 0;
    for (int j = 0; j < n; j++) rSum += arr[i][j];
    double avg = (double) rSum / n;
    System.out.println("Row " + i + " Average: " + avg);
}`},{id:8,question:"In a 3x4 matrix, what are the loop boundaries for calculating the sum of column 2 specifically?",shortAnswer:"Set j = 2 and loop i from 0 to 2 (i < 3).",explanation:"To sum a single specific column, no outer loop is needed. Fix j = 2 and iterate row index i from 0 to rows - 1.",hint:"Only row index i needs to vary when column j is fixed.",level:"basic",options:["Set j = 2 and loop i from 0 to 2 (i < 3).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int sumCol2 = 0;
for (int i = 0; i < 3; i++) {
    sumCol2 += matrix[i][2];
}`},{id:9,question:"How do you store the sums of all rows into a 1D array?",shortAnswer:"Create 'int[] rSums = new int[m];' and assign rSums[i] = rowSum after the inner loop finishes.",explanation:"An array of size m stores one integer per row, capturing all row sums for subsequent processing or sorting.",hint:"Array size equals the number of rows.",level:"basic",options:["Create 'int[] rSums = new int[m];' and assign rSums[i] = rowSum after the inner loop finishes.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[] rSums = new int[m];
for (int i = 0; i < m; i++) {
    int sum = 0;
    for (int j = 0; j < n; j++) sum += arr[i][j];
    rSums[i] = sum;
}`},{id:10,question:"How do you store the sums of all columns into a 1D array?",shortAnswer:"Create 'int[] cSums = new int[n];' and assign cSums[j] = colSum after the inner loop finishes.",explanation:"An array of size n stores one integer per column, capturing all column totals.",hint:"Array size equals the number of columns.",level:"basic",options:["Create 'int[] cSums = new int[n];' and assign cSums[j] = colSum after the inner loop finishes.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[] cSums = new int[n];
for (int j = 0; j < n; j++) {
    int sum = 0;
    for (int i = 0; i < m; i++) sum += arr[i][j];
    cSums[j] = sum;
}`},{id:11,question:"What is a 'Magic Square' in ICSE matrix programming?",shortAnswer:"A square matrix where the sum of every row, every column, and both diagonals are all equal to the same constant sum.",explanation:"To verify a magic square: 1) Check if all row sums equal target sum; 2) Check if all column sums equal target sum; 3) Check primary diagonal sum; 4) Check secondary diagonal sum.",hint:"All rows, columns, and both diagonals must yield identical sums.",level:"advanced",options:["A square matrix where the sum of every row, every column, and both diagonals are all equal to the same constant sum.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// Magic square check snippet:
// int target = primaryDiagonalSum;
// Verify rowSums[i] == target && colSums[j] == target && secDiagSum == target`},{id:12,question:"What is the time complexity of calculating all row sums and column sums in an M x N matrix?",shortAnswer:"O(M * N) time complexity.",explanation:"Row sum calculation inspects M * N elements, and column sum calculation inspects N * M elements. Total time is proportional to 2 * (M * N), which simplifies to O(M * N).",hint:"Linear with respect to the total number of cells.",level:"intermediate",options:["O(M * N) time complexity.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// For a 3x3 matrix: 9 operations for rows + 9 for cols = 18 total steps"},{id:13,question:"How do you calculate the sum of only the even elements in each row?",shortAnswer:"Inside the inner column loop, add a condition: if (matrix[i][j] % 2 == 0) rowEvenSum += matrix[i][j];",explanation:"The modulo operator % 2 filters for even numbers before adding to the row accumulator.",hint:"Use an if condition inside the inner loop.",level:"basic",options:["Inside the inner column loop, add a condition: if (matrix[i][j] % 2 == 0) rowEvenSum += matrix[i][j];","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    int evenSum = 0;
    for (int j = 0; j < n; j++) {
        if (arr[i][j] % 2 == 0) evenSum += arr[i][j];
    }
    System.out.println("Row " + i + " Even Sum = " + evenSum);
}`},{id:14,question:"What will happen if you initialize 'colSum = 0' inside the inner loop when calculating column sums?",shortAnswer:"colSum will be reset on every row iteration, resulting in only the last row's element being retained.",explanation:"The accumulator for Column j must be reset outside the inner loop (in the outer column loop) so it can sum across all rows for that column.",hint:"Reset the column accumulator before entering the row loop, not inside it.",level:"intermediate",options:["colSum will be reset on every row iteration, resulting in only the last row's element being retained.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// WRONG:
// for (int j=0; j<n; j++) {
//     for (int i=0; i<m; i++) { int colSum = 0; colSum += arr[i][j]; }
// }`},{id:15,question:"How do you find the Column with the Minimum Column Sum in a matrix?",shortAnswer:"Maintain minSum = Integer.MAX_VALUE and minColIdx = 0; compare each column's calculated total and update.",explanation:"Iterate outer loop j (columns), calculate colSum across rows i. If colSum < minSum, update minSum and minColIdx.",hint:"Track running minimum across all column sums.",level:"intermediate",options:["Maintain minSum = Integer.MAX_VALUE and minColIdx = 0; compare each column's calculated total and update.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int minSum = Integer.MAX_VALUE, bestCol = 0;
for (int j = 0; j < n; j++) {
    int cSum = 0;
    for (int i = 0; i < m; i++) cSum += arr[i][j];
    if (cSum < minSum) {
        minSum = cSum;
        bestCol = j;
    }
}
System.out.println("Column with min sum: " + bestCol);`},{id:16,question:"How do you display a 2D matrix alongside its Row Sums on the right of each row?",shortAnswer:"Inside the row loop, print each element with '\\t'; after the inner loop, print the row's sum on the same line before calling println().",explanation:"This creates a neat report layout where each row displays its data followed by its total: [ 10  20  30 | Sum = 60 ].",hint:"Print the row sum before calling System.out.println().",level:"basic",options:["Inside the row loop, print each element with '\\t'; after the inner loop, print the row's sum on the same line before calling println().","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    int rSum = 0;
    for (int j = 0; j < n; j++) {
        System.out.print(arr[i][j] + "\\t");
        rSum += arr[i][j];
    }
    System.out.println("| Sum = " + rSum);
}`},{id:17,question:"What is the sum of row 1 in the matrix: {{5, 10, 15}, {20, 25, 30}, {35, 40, 45}}?",shortAnswer:"75 (Row 1 contains elements 20, 25, 30; 20 + 25 + 30 = 75).",explanation:"Row 0 is {5, 10, 15} (Sum=30). Row 1 is {20, 25, 30} (Sum=75). Row 2 is {35, 40, 45} (Sum=120).",hint:"Remember row indices are 0, 1, 2. Row 1 is the middle row.",level:"basic",options:["75 (Row 1 contains elements 20, 25, 30; 20 + 25 + 30 = 75).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Row 1 sum = 20 + 25 + 30 = 75"},{id:18,question:"What is the sum of column 0 in the matrix: {{5, 10, 15}, {20, 25, 30}, {35, 40, 45}}?",shortAnswer:"60 (Column 0 contains elements 5, 20, 35; 5 + 20 + 35 = 60).",explanation:"Column 0 elements are arr[0][0] = 5, arr[1][0] = 20, arr[2][0] = 35. Total = 60.",hint:"Look at the first vertical column: 5 + 20 + 35.",level:"basic",options:["60 (Column 0 contains elements 5, 20, 35; 5 + 20 + 35 = 60).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Col 0 sum = 5 + 20 + 35 = 60"},{id:19,question:"How can integer overflow occur during row sum calculations in Java?",shortAnswer:"If matrix elements are very large positive integers whose sum exceeds Integer.MAX_VALUE (2,147,483,647), causing the sum to wrap around to negative numbers.",explanation:"To prevent overflow with large values, use the 'long' data type for accumulator variables: long rowSum = 0L;.",hint:"Use long instead of int to prevent overflow with large integers.",level:"advanced",options:["If matrix elements are very large positive integers whose sum exceeds Integer.MAX_VALUE (2,147,483,647), causing the sum to wrap around to negative numbers.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`long rowSum = 0L;
for (int j = 0; j < n; j++) {
    rowSum += matrix[i][j];
}`},{id:20,question:"How do you calculate the product of elements in each row instead of the sum?",shortAnswer:"Initialize rowProduct = 1 (multiplicative identity), and multiply inside the inner loop: rowProduct *= matrix[i][j];",explanation:"Unlike summation where the neutral identity is 0, multiplication requires initializing the accumulator to 1 (initializing to 0 would always produce 0).",hint:"Product accumulators must start at 1, not 0.",level:"basic",options:["Initialize rowProduct = 1 (multiplicative identity), and multiply inside the inner loop: rowProduct *= matrix[i][j];","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    int prod = 1;
    for (int j = 0; j < n; j++) prod *= arr[i][j];
    System.out.println("Row " + i + " Product = " + prod);
}`},{id:21,question:"What is the effect of writing 'for (int i = 0; i < cols; i++)' when calculating row sums of a 2x4 matrix?",shortAnswer:"ArrayIndexOutOfBoundsException when i >= 2.",explanation:"In a 2x4 matrix, rows = 2 and cols = 4. If the outer row loop tests i < 4, when i = 2 or 3, matrix[i] does not exist.",hint:"Row loop must bound against row dimension (matrix.length).",level:"basic",options:["ArrayIndexOutOfBoundsException when i >= 2.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Matrix has 2 rows. i < 4 attempts matrix[2][0], which crashes!"},{id:22,question:"How do you check if all rows in a matrix have equal sums?",shortAnswer:"Calculate the sum of Row 0 as a baseline; iterate through rows 1 to m - 1 and verify if each row's sum equals the baseline.",explanation:"If any row's sum differs from the baseline, set a boolean flag allEqual = false and break.",hint:"Compare every subsequent row sum against row 0's sum.",level:"intermediate",options:["Calculate the sum of Row 0 as a baseline; iterate through rows 1 to m - 1 and verify if each row's sum equals the baseline.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int target = 0;
for (int j = 0; j < n; j++) target += arr[0][j];
boolean equal = true;
for (int i = 1; i < m; i++) {
    int rSum = 0;
    for (int j = 0; j < n; j++) rSum += arr[i][j];
    if (rSum != target) { equal = false; break; }
}`},{id:23,question:"How do you calculate row sums in a Jagged Array where each row has a different number of columns?",shortAnswer:"Use 'matrix[i].length' as the inner loop limit for each row: for (int j = 0; j < matrix[i].length; j++).",explanation:"Because jagged arrays have varying column counts per row, hardcoding a fixed column size causes errors. Using matrix[i].length adapts dynamically to each row's specific length.",hint:"matrix[i].length dynamically measures row i's length.",level:"intermediate",options:["Use 'matrix[i].length' as the inner loop limit for each row: for (int j = 0; j < matrix[i].length; j++).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < jagged.length; i++) {
    int sum = 0;
    for (int j = 0; j < jagged[i].length; j++) {
        sum += jagged[i][j];
    }
    System.out.println("Row " + i + " Sum: " + sum);
}`},{id:24,question:"Why should we display the original matrix before printing the row/column sum results in ICSE exams?",shortAnswer:"To provide a complete, clear output transcript demonstrating that the calculations match the input grid.",explanation:"ICSE Board evaluators award marks for clarity and complete test case output, including displaying the input matrix in grid form.",hint:"Always display the input grid first, then your results.",level:"board-hot",options:["To provide a complete, clear output transcript demonstrating that the calculations match the input grid.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// 1. Print Matrix Grid
// 2. Print Row Sums
// 3. Print Column Sums
// 4. Print Grand Total`},{id:25,question:"What variables must be documented in the Variable Description Table for a Row/Col sum program in ICSE Section B?",shortAnswer:"sc (Scanner), m (int), n (int), matrix (int[][]), i (int), j (int), rowSum (int), colSum (int), grandTotal (int).",explanation:"Listing all declared variables with their precise data types and descriptions ensures maximum documentation marks.",hint:"Include loop indices, dimension variables, matrix, and accumulators.",level:"board-hot",options:["sc (Scanner), m (int), n (int), matrix (int[][]), i (int), j (int), rowSum (int), colSum (int), grandTotal (int).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`/*
 * VARIABLE TABLE:
 * rowSum    | int | Stores sum of current row elements
 * colSum    | int | Stores sum of current column elements
 * grandTotal| int | Stores overall total sum
 */`}],K=()=>{const[n,p]=g.useState([[10,15,20],[25,30,35],[40,45,50]]),t=(l,a,m)=>{const h=parseInt(m,10),o=n.map((i,d)=>i.map((r,u)=>d===l&&u===a?isNaN(h)?0:h:r));p(o)},s=n.map(l=>l.reduce((a,m)=>a+m,0)),c=[0,1,2].map(l=>n.reduce((a,m)=>a+(m[l]||0),0)),y=s.reduce((l,a)=>l+a,0);return e.jsxs("div",{className:"bg-slate-950/90 p-6 rounded-2xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"📊 Real-Time Row Sum & Column Sum Calculator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Edit cell values below to observe live row totals, column totals, and grand total calculations."})]}),e.jsxs("div",{className:"text-xs text-amber-400 font-mono bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800",children:["Grand Total = ",e.jsx("strong",{className:"text-white text-sm",children:y})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("div",{className:"min-w-[420px] max-w-xl mx-auto space-y-3 font-mono",children:[e.jsxs("div",{className:"grid grid-cols-5 gap-3 text-center text-xs text-slate-400 font-semibold",children:[e.jsx("span",{}),e.jsx("span",{children:"Col 0"}),e.jsx("span",{children:"Col 1"}),e.jsx("span",{children:"Col 2"}),e.jsx("span",{className:"text-sky-400",children:"Row Sums"})]}),n.map((l,a)=>e.jsxs("div",{className:"grid grid-cols-5 gap-3 items-center",children:[e.jsxs("span",{className:"text-xs font-semibold text-slate-400 text-right pr-2",children:["Row ",a]}),l.map((m,h)=>e.jsx("input",{type:"number",value:m,onChange:o=>t(a,h,o.target.value),className:"text-center bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg py-2.5 text-xs font-mono text-amber-300 outline-none transition-all shadow-inner"},h)),e.jsx("div",{className:"bg-sky-500/10 border border-sky-500/30 text-sky-300 font-bold text-center py-2.5 rounded-lg text-xs",children:s[a]})]},a)),e.jsxs("div",{className:"grid grid-cols-5 gap-3 items-center pt-2 border-t border-slate-800",children:[e.jsx("span",{className:"text-xs font-semibold text-indigo-400 text-right pr-2",children:"Col Sums"}),c.map((l,a)=>e.jsx("div",{className:"bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold text-center py-2.5 rounded-lg text-xs",children:l},a)),e.jsx("div",{className:"bg-amber-500/20 border border-amber-500/50 text-amber-300 font-bold text-center py-2.5 rounded-lg text-xs",children:y})]})]})})]})},Q=()=>{const[n,p]=g.useState(0),t=[{id:"row-col-sum-basic",title:"1. Row & Column Sums",file:"MatrixRowColSumDemo.java",description:"Standard calculation of individual row totals and column totals with proper accumulator resets and loop scoping.",code:z,highlights:[18,19,21,27,28,30,48,51,60,63]},{id:"row-col-extremes",title:"2. Row & Col Max / Min",file:"MatrixRowColExtremesDemo.java",description:"Finding maximum and minimum values per row, per column, and overall matrix extremes with their row and column index coordinates.",code:X,highlights:[31,33,34,45,47,48,62,67]},{id:"student-marks",title:"3. Student Marks Grade Sheet",file:"StudentMarksReportDemo.java",description:"Real-world ICSE Board problem: Student x Subject 2D array, computing student totals and percentages alongside subject averages.",code:G,highlights:[16,21,37,43,44,47,56]},{id:"grand-total-avg",title:"4. Grand Total & Averages",file:"GrandTotalAndAveragesDemo.java",description:"Accumulating grand sum, overall matrix mean, per-row averages, and counting elements above and below the mean.",code:$,highlights:[25,30,31,34,38,50,51]}];return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 md:px-6 lg:px-8 space-y-12",children:[e.jsx("style",{children:`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"2D Array Concepts"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:"Row Sum & Column Sum Calculation"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Calculating individual row totals and column totals in 2D matrices by positioning accumulator variables inside outer vs inner loop scopes."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Concept Overview: Accumulator Reset Rule"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:["When calculating ",e.jsx("strong",{children:"Row Sums"})," or ",e.jsx("strong",{children:"Column Sums"})," in ICSE Board Java programs, the most critical rule is ",e.jsx("strong",{children:"where you reset your sum accumulator variable to 0"}),":"]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm text-slate-300",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Row Sum (",e.jsx("code",{className:"text-sky-300 font-mono",children:"rowSum = 0"}),"):"]})," Must be reset to ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"0"})," ",e.jsx("em",{children:"inside the outer row loop"})," before traversing each row's columns."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Column Sum (",e.jsx("code",{className:"text-indigo-300 font-mono",children:"colSum = 0"}),"):"]})," Must be reset to ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"0"})," ",e.jsx("em",{children:"inside the outer column loop"})," before traversing each column's rows."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/60 rounded-xl border-l-4 border-sky-500 text-slate-300",children:[e.jsx("p",{className:"font-semibold text-sky-300 mb-1",children:"Classroom Analogy (Ichapur Center):"}),e.jsx("p",{className:"text-sm",children:"In Ichapur, Tuhina analyzes sales figures across 3 store branches (rows) and 3 product categories (columns). To find total sales for Branch 0, she resets her calculator to 0 before adding up Branch 0's items. If she forgets to reset to 0 for Branch 1, Branch 0's total gets added to Branch 1!"})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Interactive Row & Column Sum Calculator"]}),e.jsx(K,{})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Technical Breakdown: Loop Scoping Comparison"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-sky-300 text-base",children:"1. Row Sum Execution Pattern"}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"for (int i = 0; i < rows; i++) {"}),e.jsx("div",{className:"pl-4 text-emerald-400 font-bold",children:"int rowSum = 0; // RESET FOR EACH ROW"}),e.jsx("div",{className:"pl-4",children:"for (int j = 0; j < cols; j++) {"}),e.jsx("div",{className:"pl-8 text-slate-300",children:"rowSum += matrix[i][j];"}),e.jsx("div",{className:"pl-4",children:"}"}),e.jsx("div",{className:"pl-4 text-sky-300",children:'System.out.println("Row " + i + " = " + rowSum);'}),e.jsx("div",{children:"}"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:[e.jsx("code",{className:"text-emerald-300 font-mono",children:"rowSum"})," is zeroed out before starting column additions for row ",e.jsx("code",{className:"text-sky-300 font-mono",children:"i"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-indigo-300 text-base",children:"2. Column Sum Execution Pattern"}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"for (int j = 0; j < cols; j++) { // OUTER COL LOOP"}),e.jsx("div",{className:"pl-4 text-emerald-400 font-bold",children:"int colSum = 0; // RESET FOR EACH COL"}),e.jsx("div",{className:"pl-4",children:"for (int i = 0; i < rows; i++) { // INNER ROW LOOP"}),e.jsx("div",{className:"pl-8 text-slate-300",children:"colSum += matrix[i][j];"}),e.jsx("div",{className:"pl-4",children:"}"}),e.jsx("div",{className:"pl-4 text-indigo-300",children:'System.out.println("Col " + j + " = " + colSum);'}),e.jsx("div",{children:"}"})]}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Outer loop runs over columns ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"j"}),", inner loop adds elements across rows ",e.jsx("code",{className:"text-sky-300 font-mono",children:"i"}),"."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Code Studio: Row & Column Aggregations"]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Explore 4 practical BlueJ-compatible Java programs covering row sums, column sums, row/column extremes, student grade sheets, and matrix averages."})]}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"4 ICSE Examples"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:t.map((s,c)=>e.jsxs("button",{onClick:()=>p(c),className:x("p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between",n===c?"bg-emerald-500/10 border-emerald-500/40 text-white shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/30":"bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 mb-1",children:s.title}),e.jsx("div",{className:"font-mono text-[11px] text-slate-400 truncate",children:s.file})]},s.id))}),e.jsxs("div",{className:"p-4 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"font-semibold text-emerald-300 text-sm",children:t[n].title}),e.jsx("span",{className:"font-mono text-xs text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-800/50",children:t[n].file})]}),e.jsx("p",{className:"text-slate-400 text-xs leading-relaxed",children:t[n].description})]}),e.jsx(v,{fileModule:t[n].code,title:t[n].file,highlightLines:t[n].highlights})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & ICSE Board Exam Guidelines"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-rose-300 mb-2",children:"Common Board Exam Pitfall"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Declaring ",e.jsx("code",{className:"text-rose-300 font-mono",children:"int sum = 0;"})," ",e.jsx("strong",{children:"BEFORE"})," the outer loop. This causes previous row totals to accumulate continuously, yielding incorrect values for subsequent rows!"]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-emerald-300 mb-2",children:"ICSE Best Practice"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Always declare accumulator variables inside the outer loop body (e.g., ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"int rowSum = 0;"})," right after ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"for(int i=0;...)"}),")."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-sky-950/40 p-6 md:p-8 rounded-2xl border border-sky-800/60 shadow-lg",children:[e.jsxs("h3",{className:"text-lg font-semibold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💭"})," Think About This..."]}),e.jsxs("ul",{className:"space-y-2 text-sky-200 text-sm",children:[e.jsxs("li",{children:["• Can you calculate both row sums AND column sums in a single pass of nested loops? (Hint: Use a 1D array ",e.jsx("code",{className:"text-sky-300 font-mono",children:"int[] colSums = new int[cols];"}),")"]}),e.jsx("li",{children:"• How would you find the row index with the highest row sum?"})]})]}),e.jsx("section",{className:"space-y-5",children:e.jsx(A,{title:"Row Sum & Column Sum FAQs",questions:Y})}),e.jsx("section",{className:"space-y-5",children:e.jsx(N,{content:_,title:"Module 003_001 Topic 2: Row Sum and Column Sum Calculation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic2_note.txt"})}),e.jsx("section",{className:"space-y-5",children:e.jsx(I,{note:"Scope matters! Always double check where rowSum = 0 is initialized in ICSE Section B programs. If it's outside the outer loop, you lose marks! — Sukanta Hui"})})]})},je=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),Z=`/**\r
 * Topic 3: Primary and Secondary Diagonal Elements\r
 * ICSE Class X Computer Applications - BlueJ Compatible\r
 * \r
 * Author: Sukanta Hui (Coder & AccoTax)\r
 * Location: Barrackpore, West Bengal\r
 */\r
\r
import java.util.Scanner;\r
\r
public class MatrixDiagonalsDemo {\r
\r
    public static void main(String[] args) {\r
        Scanner sc = new Scanner(System.in);\r
\r
        System.out.println("==================================================");\r
        System.out.println("  ICSE CLASS X: MATRIX DIAGONAL ELEMENTS DEMO");\r
        System.out.println("==================================================");\r
\r
        // Diagonals exist only in square matrices (N x N)\r
        System.out.print("Enter size of square matrix (N): ");\r
        int n = sc.nextInt();\r
\r
        if (n <= 0) {\r
            System.out.println("Error: Size must be a positive integer.");\r
            sc.close();\r
            return;\r
        }\r
\r
        int[][] mat = new int[n][n];\r
\r
        // Step 1: Input square matrix elements\r
        System.out.println("\\nEnter " + (n * n) + " elements row by row:");\r
        for (int i = 0; i < n; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print("Element [" + i + "][" + j + "]: ");\r
                mat[i][j] = sc.nextInt();\r
            }\r
        }\r
\r
        // Step 2: Display original matrix\r
        System.out.println("\\n--- Entered Matrix (" + n + " x " + n + ") ---");\r
        for (int i = 0; i < n; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print(mat[i][j] + "\\t");\r
            }\r
            System.out.println();\r
        }\r
\r
        // Step 3: Traverse and calculate Left (Primary) Diagonal (i == j)\r
        int primarySum = 0;\r
        System.out.print("\\nLeft / Primary Diagonal elements: ");\r
        for (int i = 0; i < n; i++) {\r
            System.out.print(mat[i][i] + " ");\r
            primarySum += mat[i][i];\r
        }\r
        System.out.println("\\nSum of Primary Diagonal = " + primarySum);\r
\r
        // Step 4: Traverse and calculate Right (Secondary) Diagonal (i + j == n - 1)\r
        int secondarySum = 0;\r
        System.out.print("\\nRight / Secondary Diagonal elements: ");\r
        for (int i = 0; i < n; i++) {\r
            int j = n - 1 - i;\r
            System.out.print(mat[i][j] + " ");\r
            secondarySum += mat[i][j];\r
        }\r
        System.out.println("\\nSum of Secondary Diagonal = " + secondarySum);\r
\r
        // Step 5: Combined Diagonal Sum (Handling intersection for odd N)\r
        int combinedSum = primarySum + secondarySum;\r
        if (n % 2 != 0) {\r
            int center = n / 2;\r
            combinedSum -= mat[center][center]; // Deduct duplicate central element\r
            System.out.println("\\n(Odd N = " + n + ": Central element mat[" + center + "][" + center + "] = " \r
                               + mat[center][center] + " counted once)");\r
        }\r
        System.out.println("Combined Diagonal Sum (without center duplication) = " + combinedSum);\r
\r
        // Step 6: Display Diagonal Pattern (X-shape)\r
        System.out.println("\\n--- Diagonal Matrix Visualization (X-Pattern) ---");\r
        for (int i = 0; i < n; i++) {\r
            for (int j = 0; j < n; j++) {\r
                if (i == j || i + j == n - 1) {\r
                    System.out.print(mat[i][j] + "\\t");\r
                } else {\r
                    System.out.print(" \\t"); // Blank space for non-diagonal cells\r
                }\r
            }\r
            System.out.println();\r
        }\r
\r
        System.out.println("==================================================");\r
        sc.close();\r
    }\r
}\r
\r
/*\r
 * ============================================================================\r
 * VARIABLE DESCRIPTION TABLE (ICSE BOARD STANDARD DOCUMENTATION)\r
 * ============================================================================\r
 * Variable Name   Data Type   Purpose\r
 * ----------------------------------------------------------------------------\r
 * sc              Scanner     Object of Scanner class for reading input\r
 * n               int         Dimension size of the square matrix (N x N)\r
 * mat             int[][]     Stores 2D square matrix elements\r
 * i               int         Outer loop index for row traversal\r
 * j               int         Inner loop index / derived column index (n - 1 - i)\r
 * primarySum      int         Accumulates sum of Left/Principal diagonal elements\r
 * secondarySum    int         Accumulates sum of Right/Secondary diagonal elements\r
 * combinedSum     int         Stores combined diagonal sum without center double-counting\r
 * center          int         Stores coordinate index of the central intersection element\r
 * ============================================================================\r
 */`,ee=`/**
 * Topic 3 - Example 2: Optimal Single-Loop Diagonal Traversal O(N)
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Single loop O(N) calculation for both Left & Right diagonals
 * 2. Primary diagonal at [i][i], Secondary diagonal at [i][N - 1 - i]
 * 3. Avoiding double-counting the center element in odd-sized matrices (3x3, 5x5)
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class SingleLoopDiagonalsDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 3 · EXAMPLE 2: SINGLE-LOOP O(N) DIAGONAL TRAVERSAL");
        System.out.println("============================================================");

        int[][] mat = {
            {1,  2,  3},
            {4,  5,  6},
            {7,  8,  9}
        };

        int n = mat.length; // 3 (Odd dimension: center element exists at [1][1])

        System.out.println("Input 3x3 Matrix:");
        for (int i = 0; i < n; i++) {
            System.out.print("   ");
            for (int j = 0; j < n; j++) {
                System.out.print(mat[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();

        int primarySum = 0;
        int secondarySum = 0;

        System.out.println("Single-Loop O(N) Execution Trace (i from 0 to " + (n - 1) + "):");
        for (int i = 0; i < n; i++) {
            int primVal = mat[i][i];
            int secVal  = mat[i][n - 1 - i];

            primarySum += primVal;
            secondarySum += secVal;

            System.out.printf("   Pass i = %d: Primary mat[%d][%d] = %d | Secondary mat[%d][%d] = %d\\n",
                    i, i, i, primVal, i, (n - 1 - i), secVal);
        }
        System.out.println();

        System.out.println("Primary Diagonal Sum (Left-to-Right):   " + primarySum);
        System.out.println("Secondary Diagonal Sum (Right-to-Left): " + secondarySum);

        // Combined Diagonal Sum (Correct handling of center element for odd N)
        int combinedSum = primarySum + secondarySum;
        if (n % 2 != 0) {
            int centerIdx = n / 2;
            int centerVal = mat[centerIdx][centerIdx];
            combinedSum -= centerVal; // Subtract once because center was added to both diagonals!
            System.out.println("Notice: For odd N=" + n + ", center element mat[" + centerIdx + "][" + centerIdx + "] (" + centerVal + ") belongs to BOTH diagonals!");
            System.out.println("Total Distinct Diagonal Sum (Primary + Secondary - Center): " + combinedSum);
        } else {
            System.out.println("Total Diagonal Sum (Even N=" + n + "): " + combinedSum);
        }
        System.out.println("============================================================");
    }
}
`,ne=`/**
 * Topic 3 - Example 3: Diagonal 'X' Shape Display & Non-Diagonal Sum
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Printing only diagonal elements in an 'X' shape (blanks elsewhere)
 * 2. Summing elements that DO NOT lie on either diagonal
 * 3. Frequent ICSE Board exam question pattern
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class DiagonalDisplayAndNonDiagonalsDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 3 · EXAMPLE 3: 'X' PATTERN & NON-DIAGONAL SUM");
        System.out.println("============================================================");

        int[][] mat = {
            {5,  2,  8, 1},
            {9,  3,  6, 4},
            {7,  1,  4, 2},
            {8,  5,  3, 9}
        };

        int n = mat.length; // 4x4 matrix

        System.out.println("1. Original 4x4 Matrix:");
        for (int i = 0; i < n; i++) {
            System.out.print("   ");
            for (int j = 0; j < n; j++) {
                System.out.print(mat[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();

        // 2. Printing in 'X' Pattern (Only Primary and Secondary Diagonals)
        System.out.println("2. 'X' Shape Display (Diagonal Elements Only):");
        for (int i = 0; i < n; i++) {
            System.out.print("   ");
            for (int j = 0; j < n; j++) {
                if (i == j || i + j == n - 1) {
                    System.out.print(mat[i][j] + "\\t");
                } else {
                    System.out.print(" \\t"); // Blank space for non-diagonal positions
                }
            }
            System.out.println();
        }
        System.out.println();

        // 3. Calculating Non-Diagonal (Off-Diagonal) Elements Sum
        int nonDiagonalSum = 0;
        int nonDiagonalCount = 0;

        System.out.print("3. Non-Diagonal Elements: ");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i != j && i + j != n - 1) {
                    System.out.print(mat[i][j] + " ");
                    nonDiagonalSum += mat[i][j];
                    nonDiagonalCount++;
                }
            }
        }
        System.out.println();
        System.out.println("   Non-Diagonal Count: " + nonDiagonalCount);
        System.out.println("   Non-Diagonal Sum:   " + nonDiagonalSum);
        System.out.println("============================================================");
    }
}
`,te=`/**
 * Topic 3 - Example 4: Interchanging Primary and Secondary Diagonals
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Swapping elements of the Left (Primary) and Right (Secondary) diagonals
 * 2. In-place matrix modification using single loop:
 *    temp = mat[i][i];
 *    mat[i][i] = mat[i][n - 1 - i];
 *    mat[i][n - 1 - i] = temp;
 * 3. Popular ICSE Board practical problem
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class DiagonalInterchangeDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 3 · EXAMPLE 4: INTERCHANGE LEFT & RIGHT DIAGONALS");
        System.out.println("============================================================");

        int[][] mat = {
            {10, 20, 30, 40},
            {50, 60, 70, 80},
            {15, 25, 35, 45},
            {55, 65, 75, 85}
        };

        int n = mat.length; // 4x4 matrix

        // 1. Display matrix before swap
        System.out.println("1. Matrix BEFORE Diagonal Swap:");
        printMatrix(mat);

        // 2. Perform diagonal interchange using single loop
        System.out.println("2. Performing Swap Steps:");
        for (int i = 0; i < n; i++) {
            int leftCol = i;
            int rightCol = n - 1 - i;

            int temp = mat[i][leftCol];
            mat[i][leftCol] = mat[i][rightCol];
            mat[i][rightCol] = temp;

            System.out.println("   Row " + i + ": Swapped mat[" + i + "][" + leftCol + "] with mat[" + i + "][" + rightCol + "]");
        }
        System.out.println();

        // 3. Display matrix after swap
        System.out.println("3. Matrix AFTER Diagonal Swap:");
        printMatrix(mat);
        System.out.println("============================================================");
    }

    private static void printMatrix(int[][] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print("   ");
            for (int j = 0; j < arr[i].length; j++) {
                System.out.print(arr[i][j] + "\\t");
            }
            System.out.println();
        }
        System.out.println();
    }
}
`,re=`================================================================================\r
CODER & ACCOTAX - ICSE CLASS X COMPUTER APPLICATIONS MASTER STUDY NOTE\r
MODULE 003_001: Two Dimensional Array Concepts\r
TOPIC 3: Primary and Secondary Diagonal Elements\r
Educator: Sukanta Hui | Barrackpore, Shyamnagar, Naihati (West Bengal)\r
================================================================================\r
\r
1. MATHEMATICAL CRITERIA FOR DIAGONALS (SQUARE MATRIX N x N)\r
--------------------------------------------------------------------------------\r
a) Primary (Left / Principal / Main) Diagonal:\r
   - Extends from Top-Left [0][0] to Bottom-Right [N-1][N-1]\r
   - Condition: i == j (Row index equals Column index)\r
   - Elements (3x3): [0][0], [1][1], [2][2]\r
\r
b) Secondary (Right / Anti / Opposite) Diagonal:\r
   - Extends from Top-Right [0][N-1] to Bottom-Left [N-1][0]\r
   - Condition: i + j == N - 1 (or Column index j = N - 1 - i)\r
   - Elements (3x3): [0][2], [1][1], [2][0]\r
\r
2. MATRIX REGION CLASSIFICATION MAP (3x3 Example)\r
--------------------------------------------------------------------------------\r
                  Col 0           Col 1           Col 2\r
             +---------------+---------------+---------------+\r
     Row 0   |   [0][0]      |    [0][1]     |    [0][2]     |\r
             | PRIMARY DIAG  |  UPPER TRI    | SECONDRY DIAG |\r
             |   (i == j)    |   (i < j)     | (i+j == N-1)  |\r
             +---------------+---------------+---------------+\r
     Row 1   |   [1][0]      |    [1][1]     |    [1][2]     |\r
             |  LOWER TRI    |  CENTER CELL  |  UPPER TRI    |\r
             |   (i > j)     | (BOTH DIAGS)  |   (i < j)     |\r
             +---------------+---------------+---------------+\r
     Row 2   |   [2][0]      |    [2][1]     |    [2][2]     |\r
             | SECONDRY DIAG |  LOWER TRI    | PRIMARY DIAG  |\r
             | (i+j == N-1)  |   (i > j)     |   (i == j)    |\r
             +---------------+---------------+---------------+\r
\r
3. EFFICIENT O(N) LINEAR TRAVERSAL ALGORITHMS\r
--------------------------------------------------------------------------------\r
// Primary Diagonal Sum (O(N)):\r
int primarySum = 0;\r
for (int i = 0; i < n; i++) {\r
    primarySum += mat[i][i];\r
}\r
\r
// Secondary Diagonal Sum (O(N)):\r
int secondarySum = 0;\r
for (int i = 0; i < n; i++) {\r
    secondarySum += mat[i][n - 1 - i];\r
}\r
\r
4. THE ODD-ORDER MATRIX INTERSECTION RULE\r
--------------------------------------------------------------------------------\r
- When N is odd (e.g. N = 3, 5, 7), the central cell lies on BOTH diagonals:\r
    Coordinate: [N / 2][N / 2]  (e.g., [1][1] in 3x3)\r
- If you compute Combined Diagonal Sum by (primarySum + secondarySum), the\r
  center element is counted TWICE.\r
- Deduplication formula:\r
    int combinedSum = primarySum + secondarySum;\r
    if (n % 2 != 0) {\r
        combinedSum -= mat[n / 2][n / 2]; // Subtract duplicate once\r
    }\r
\r
5. MATRIX TYPES SUMMARY\r
--------------------------------------------------------------------------------\r
- Diagonal Matrix:  mat[i][j] == 0 for all i != j\r
- Scalar Matrix:    Diagonal matrix where all mat[i][i] are equal\r
- Identity Matrix:  Scalar matrix where all mat[i][i] == 1 and all mat[i][j] == 0 (i != j)\r
- Trace of Matrix:  Sum of all primary diagonal elements (mat[0][0] + ... + mat[N-1][N-1])\r
\r
6. COMMON BOARD EXAM PITFALLS\r
--------------------------------------------------------------------------------\r
[!] Error: Using mat[i][n - i] for secondary diagonal.\r
    When i = 0, accesses mat[0][n] -> ArrayIndexOutOfBoundsException!\r
    Fix: Always use mat[i][n - 1 - i].\r
\r
[!] Error: Double-counting the central element in 3x3 diagonal sum questions.\r
    Remember to subtract mat[N/2][N/2] when N is odd!\r
\r
7. ICSE SECTION B CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Square matrix size input validation (N > 0).\r
[✓] Correct diagonal condition formulas: (i == j) and (i + j == n - 1).\r
[✓] Clean output for primary, secondary, and combined sums.\r
[✓] Complete Variable Description Table.\r
\r
================================================================================\r
Teacher's Tip (Sukanta Hui):\r
"Always remember: Primary is (i == j), Secondary is (i + j == N - 1)!\r
For odd N, subtract the middle element mat[N/2][N/2] to avoid double counting!"\r
================================================================================`,oe=[{id:1,question:"What is the mathematical condition for an element at (i, j) to belong to the Primary (Left/Principal) Diagonal of a square matrix?",shortAnswer:"i == j (Row index equals Column index).",explanation:"The Primary Diagonal stretches from the top-left corner [0][0] to the bottom-right corner [N-1][N-1]. Across this diagonal, the row index is always identical to the column index: [0][0], [1][1], [2][2], etc.",hint:"Both index values are equal.",level:"basic",options:["i == j (Row index equals Column index).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (i == j) {
    System.out.println("Primary diagonal element: " + mat[i][j]);
}`},{id:2,question:"What is the mathematical condition for an element at (i, j) to belong to the Secondary (Right/Anti) Diagonal of an N x N square matrix?",shortAnswer:"i + j == N - 1 or j == N - 1 - i.",explanation:"The Secondary Diagonal extends from top-right [0][N-1] to bottom-left [N-1][0]. In an N x N matrix, the sum of row index and column index is always constant and equal to N - 1.",hint:"Row index plus column index equals matrix dimension minus 1.",level:"basic",options:["i + j == N - 1 or j == N - 1 - i.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (i + j == n - 1) {
    System.out.println("Secondary diagonal element: " + mat[i][j]);
}`},{id:3,question:"Do non-square (rectangular) matrices have standard primary and secondary diagonals in ICSE syllabus?",shortAnswer:"No, standard diagonal concepts apply strictly to square matrices (N x N) where row count equals column count.",explanation:"Diagonals connect opposite corners of a quadrilateral. In rectangular matrices (e.g. 2x4), a continuous corner-to-corner main diagonal spanning all rows and columns does not exist.",hint:"Diagonals are only defined for square matrices (M == N).",level:"basic",options:["No, standard diagonal concepts apply strictly to square matrices (N x N) where row count equals column count.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// int[][] rect = new int[2][4]; // Diagonals not applicable"},{id:4,question:"How can you traverse the Primary Diagonal in O(N) linear time using a single for loop?",shortAnswer:"Use a single loop: for (int i = 0; i < n; i++) { int elem = mat[i][i]; }",explanation:"Since row and column indices are equal on the primary diagonal (i == j), you do not need nested loops. Accessing mat[i][i] in a single loop visits all N diagonal elements in O(N) time.",hint:"Pass the same loop variable 'i' into both index brackets: mat[i][i].",level:"basic",options:["Use a single loop: for (int i = 0; i < n; i++) { int elem = mat[i][i]; }","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int primarySum = 0;
for (int i = 0; i < n; i++) {
    primarySum += mat[i][i];
}`},{id:5,question:"How can you traverse the Secondary Diagonal in O(N) linear time using a single for loop?",shortAnswer:"Use a single loop: for (int i = 0; i < n; i++) { int elem = mat[i][n - 1 - i]; }",explanation:"Because j is always derived as n - 1 - i on the secondary diagonal, a single loop over i can access every secondary diagonal element directly.",hint:"Column index is calculated as n - 1 - i.",level:"basic",options:["Use a single loop: for (int i = 0; i < n; i++) { int elem = mat[i][n - 1 - i]; }","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int secondarySum = 0;
for (int i = 0; i < n; i++) {
    secondarySum += mat[i][n - 1 - i];
}`},{id:6,question:"What is the center element overlap issue when calculating the combined sum of both diagonals for an odd-order matrix (e.g., 3x3 or 5x5)?",shortAnswer:"The central element (at [N/2][N/2]) lies on BOTH diagonals and gets added twice if primary and secondary diagonal sums are simply added together.",explanation:"In a 3x3 matrix, cell [1][1] satisfies both i == j (1==1) and i + j == N - 1 (1+1==2). Adding primarySum + secondarySum double-counts mat[1][1]. You must subtract mat[1][1] once to get the true sum.",hint:"Odd-dimension matrices have a central intersection cell counted by both diagonals.",level:"intermediate",options:["The central element (at [N/2][N/2]) lies on BOTH diagonals and gets added twice if primary and secondary diagonal sums are simply added together.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int combinedSum = primarySum + secondarySum;
if (n % 2 != 0) {
    int mid = n / 2;
    combinedSum -= mat[mid][mid]; // Subtract once
}`},{id:7,question:"In a 4x4 even-order matrix, is there a single central intersection element shared by both diagonals?",shortAnswer:"No, even-order square matrices (2x2, 4x4, 6x6) do not have a single shared intersection cell; the diagonals cross between cells.",explanation:"Because N is even, no cell satisfies both i == j and i + j == N - 1 simultaneously. Thus, no deduction is required for combined diagonal sum.",hint:"Even dimensions do not have an exact middle element.",level:"intermediate",options:["No, even-order square matrices (2x2, 4x4, 6x6) do not have a single shared intersection cell; the diagonals cross between cells.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// For N = 4: primary elements are [0][0], [1][1], [2][2], [3][3]
// secondary elements are [0][3], [1][2], [2][1], [3][0] (All disjoint!)`},{id:8,question:"What is the condition for elements lying Strictly Above the Primary Diagonal (Upper Triangular region)?",shortAnswer:"i < j (Row index is strictly less than Column index).",explanation:"In upper triangular elements, the column position is ahead of the row position (e.g., [0][1], [0][2], [1][2]).",hint:"Row index is smaller than column index.",level:"intermediate",options:["i < j (Row index is strictly less than Column index).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (i < j) {
    System.out.println("Upper triangle element: " + mat[i][j]);
}`},{id:9,question:"What is the condition for elements lying Strictly Below the Primary Diagonal (Lower Triangular region)?",shortAnswer:"i > j (Row index is strictly greater than Column index).",explanation:"In lower triangular elements, the row position is greater than the column position (e.g., [1][0], [2][0], [2][1]).",hint:"Row index is greater than column index.",level:"intermediate",options:["i > j (Row index is strictly greater than Column index).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (i > j) {
    System.out.println("Lower triangle element: " + mat[i][j]);
}`},{id:10,question:"What is the condition for an element that lies on NEITHER the primary NOR the secondary diagonal (Non-Diagonal Element)?",shortAnswer:"i != j && i + j != n - 1",explanation:"An element is non-diagonal if it fails both the primary diagonal condition (i == j) and the secondary diagonal condition (i + j == n - 1).",hint:"Use logical AND (&&) with the negation of both diagonal conditions.",level:"intermediate",options:["i != j && i + j != n - 1","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (i != j && i + j != n - 1) {
    nonDiagSum += mat[i][j];
}`},{id:11,question:"How do you print the matrix in an 'X-shape' pattern (only diagonal elements with spaces for the rest)?",shortAnswer:"Inside nested loops, if (i == j || i + j == n - 1) print mat[i][j] + '\\t' else print '\\t'; followed by println() after the row.",explanation:"This displays only the diagonal elements in their natural grid coordinates while leaving all other cells blank.",hint:"Print the element if it meets either diagonal condition, otherwise print a space or tab.",level:"intermediate",options:["Inside nested loops, if (i == j || i + j == n - 1) print mat[i][j] + '\\t' else print '\\t'; followed by println() after the row.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == j || i + j == n - 1)
            System.out.print(mat[i][j] + "\\t");
        else
            System.out.print("\\t");
    }
    System.out.println();
}`},{id:12,question:"Given a 3x3 matrix: {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, what are the elements of the Primary Diagonal?",shortAnswer:"1, 5, 9 (Sum = 15)",explanation:"mat[0][0] = 1, mat[1][1] = 5, mat[2][2] = 9. Total sum = 1 + 5 + 9 = 15.",hint:"Top-left to bottom-right elements.",level:"basic",options:["1, 5, 9 (Sum = 15)","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Primary: mat[0][0]=1, mat[1][1]=5, mat[2][2]=9"},{id:13,question:"Given a 3x3 matrix: {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, what are the elements of the Secondary Diagonal?",shortAnswer:"3, 5, 7 (Sum = 15)",explanation:"mat[0][2] = 3, mat[1][1] = 5, mat[2][0] = 7. Total sum = 3 + 5 + 7 = 15.",hint:"Top-right to bottom-left elements.",level:"basic",options:["3, 5, 7 (Sum = 15)","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Secondary: mat[0][2]=3, mat[1][1]=5, mat[2][0]=7"},{id:14,question:"What is the result of the combined diagonal sum (without center duplication) for the matrix: {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}?",shortAnswer:"25 (1 + 5 + 9 + 3 + 7 = 25; 5 is counted only once).",explanation:"Primary sum = 15, Secondary sum = 15. Center element 5 is shared. Combined = 15 + 15 - 5 = 25.",hint:"Add both sums and subtract the center element 5.",level:"basic",options:["25 (1 + 5 + 9 + 3 + 7 = 25; 5 is counted only once).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Combined sum = 15 + 15 - 5 = 25"},{id:15,question:"How do you find the highest (maximum) element on the primary diagonal?",shortAnswer:"Initialize max = mat[0][0]; loop i from 1 to n - 1 and update if (mat[i][i] > max) max = mat[i][i];",explanation:"Inspect only the primary diagonal cells mat[i][i] in a single loop to find the largest value.",hint:"Check mat[i][i] across a single loop.",level:"basic",options:["Initialize max = mat[0][0]; loop i from 1 to n - 1 and update if (mat[i][i] > max) max = mat[i][i];","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int max = mat[0][0];
for (int i = 1; i < n; i++) {
    if (mat[i][i] > max) max = mat[i][i];
}`},{id:16,question:"How do you swap the Primary Diagonal elements with the Secondary Diagonal elements row by row?",shortAnswer:"In a single loop i from 0 to n - 1, swap mat[i][i] with mat[i][n - 1 - i] using a temporary variable.",explanation:"At each row i, the primary diagonal element is at (i, i) and secondary is at (i, n - 1 - i). Swapping these exchanges the diagonals.",hint:"Use temp = mat[i][i]; mat[i][i] = mat[i][n-1-i]; mat[i][n-1-i] = temp;.",level:"intermediate",options:["In a single loop i from 0 to n - 1, swap mat[i][i] with mat[i][n - 1 - i] using a temporary variable.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < n; i++) {
    int temp = mat[i][i];
    mat[i][i] = mat[i][n - 1 - i];
    mat[i][n - 1 - i] = temp;
}`},{id:17,question:"What is a 'Diagonal Matrix' in Mathematics and Java programming?",shortAnswer:"A square matrix in which all non-diagonal elements are zero (i.e., mat[i][j] == 0 for all i != j).",explanation:"To check if a matrix is a diagonal matrix, verify that every cell where i != j contains the value 0.",hint:"All elements off the primary diagonal are zero.",level:"intermediate",options:["A square matrix in which all non-diagonal elements are zero (i.e., mat[i][j] == 0 for all i != j).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`boolean isDiagonal = true;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i != j && mat[i][j] != 0) {
            isDiagonal = false;
            break;
        }
    }
}`},{id:18,question:"What is a 'Scalar Matrix'?",shortAnswer:"A diagonal matrix whose primary diagonal elements are all equal to each other (and non-diagonal elements are 0).",explanation:"A scalar matrix is a diagonal matrix where mat[0][0] == mat[1][1] == ... == mat[n-1][n-1] = k.",hint:"Diagonal matrix where all diagonal values are identical.",level:"intermediate",options:["A diagonal matrix whose primary diagonal elements are all equal to each other (and non-diagonal elements are 0).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Scalar Matrix check: mat[i][j]==0 (i!=j) and mat[i][i] == mat[0][0] (i==j)"},{id:19,question:"What is an 'Identity Matrix' (Unit Matrix)?",shortAnswer:"A scalar matrix whose primary diagonal elements are all 1, and all non-diagonal elements are 0.",explanation:"For an identity matrix: mat[i][j] == 1 when i == j, and mat[i][j] == 0 when i != j.",hint:"1 on primary diagonal, 0 everywhere else.",level:"basic",options:["A scalar matrix whose primary diagonal elements are all 1, and all non-diagonal elements are 0.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`boolean isIdentity = true;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == j && mat[i][j] != 1) isIdentity = false;
        if (i != j && mat[i][j] != 0) isIdentity = false;
    }
}`},{id:20,question:"How do you calculate the sum of elements above the secondary diagonal?",shortAnswer:"Condition: i + j < n - 1.",explanation:"Cells strictly above the secondary diagonal have row and column indices whose sum is strictly less than n - 1.",hint:"Sum of indices i + j is strictly less than n - 1.",level:"advanced",options:["Condition: i + j < n - 1.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int sum = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i + j < n - 1) sum += mat[i][j];
    }
}`},{id:21,question:"How do you calculate the sum of elements below the secondary diagonal?",shortAnswer:"Condition: i + j > n - 1.",explanation:"Cells strictly below the secondary diagonal have row and column indices whose sum is strictly greater than n - 1.",hint:"Sum of indices i + j is strictly greater than n - 1.",level:"advanced",options:["Condition: i + j > n - 1.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int sum = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i + j > n - 1) sum += mat[i][j];
    }
}`},{id:22,question:"Why does traversing diagonals with single loops take O(N) instead of O(N^2)?",shortAnswer:"Because there are only N elements on each diagonal; a single loop from 0 to N - 1 visits every diagonal element exactly once without checking all N^2 cells.",explanation:"Nested loops visit all N * N = N^2 cells. Direct indexing with mat[i][i] and mat[i][N-1-i] accesses only the relevant N elements directly.",hint:"Single loop has N iterations; nested loops have N^2 iterations.",level:"intermediate",options:["Because there are only N elements on each diagonal; a single loop from 0 to N - 1 visits every diagonal element exactly once without checking all N^2 cells.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// O(N) loop: runs N times
for (int i = 0; i < n; i++) { sum += mat[i][i]; }`},{id:23,question:"What is the trace of a matrix in Linear Algebra and ICSE programming?",shortAnswer:"The sum of the primary diagonal elements of a square matrix: Trace = Sum of mat[i][i] for i = 0 to N - 1.",explanation:"In mathematics and computer science, the 'Trace' of an N x N matrix is defined as the sum of its main diagonal entries.",hint:"Trace = Primary diagonal sum.",level:"intermediate",options:["The sum of the primary diagonal elements of a square matrix: Trace = Sum of mat[i][i] for i = 0 to N - 1.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int trace = 0;
for (int i = 0; i < n; i++) trace += mat[i][i];`},{id:24,question:"What is the effect of writing 'mat[i][n - i]' instead of 'mat[i][n - 1 - i]' for secondary diagonal?",shortAnswer:"When i = 0, n - 0 = n, which accesses index n and throws an ArrayIndexOutOfBoundsException.",explanation:"Array indices run from 0 to n - 1. When i = 0, n - i evaluates to n, which is out of bounds.",hint:"Subtract 1 because array indices are 0-based: n - 1 - i.",level:"basic",options:["When i = 0, n - 0 = n, which accesses index n and throws an ArrayIndexOutOfBoundsException.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// WRONG: mat[i][n - i]  (When i=0, accesses mat[0][n] -> CRASH!)
// CORRECT: mat[i][n - 1 - i]`},{id:25,question:"What documentation must be provided in the Variable Description Table for a Diagonal Program in Section B of the ICSE exam?",shortAnswer:"Document sc (Scanner), n (int - matrix size), mat (int[][] - square matrix), i (int - loop counter), primarySum (int), secondarySum (int), combinedSum (int).",explanation:"Providing a complete variable table with correct types and descriptions secures all documentation marks in ICSE Section B.",hint:"Document all variables and loop counters clearly.",level:"board-hot",options:["Document sc (Scanner), n (int - matrix size), mat (int[][] - square matrix), i (int - loop counter), primarySum (int), secondarySum (int), combinedSum (int).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`/*
 * VARIABLE TABLE:
 * n            | int     | Size of square matrix
 * mat          | int[][] | 2D square matrix
 * primarySum   | int     | Sum of Left diagonal (i == j)
 * secondarySum | int     | Sum of Right diagonal (i + j == n - 1)
 */`}],ie=()=>{const[n,p]=g.useState(3),[t,s]=g.useState("primary"),l=n===3?[[12,45,67],[23,89,34],[56,78,91]]:[[10,20,30,40],[15,25,35,45],[50,60,70,80],[55,65,75,85]],a=l.length,m=(r,u)=>r===u,h=(r,u)=>r+u===a-1;let o=0,i=0;for(let r=0;r<a;r++)o+=l[r][r],i+=l[r][a-1-r];let d=o+i;if(a%2===1){const r=Math.floor(a/2);d-=l[r][r]}return e.jsxs("div",{className:"bg-slate-950/90 p-6 rounded-2xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"📐 Interactive Diagonal Element Inspector"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Select diagonal mode to highlight matrix cells and observe Mathematical index formulas."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Size N:"}),e.jsx("div",{className:"flex bg-slate-900 border border-slate-800 rounded-lg p-0.5",children:[3,4].map(r=>e.jsxs("button",{onClick:()=>p(r),className:x("px-2.5 py-1 text-xs font-mono rounded transition-all",n===r?"bg-amber-500 text-slate-950 font-bold":"text-slate-400 hover:text-slate-200"),children:[r,"x",r]},r))})]}),e.jsxs("div",{className:"flex flex-wrap gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>s("primary"),className:x("px-2.5 py-1 rounded transition-all font-medium",t==="primary"?"bg-emerald-500 text-white":"text-slate-400 hover:text-slate-200"),children:"Primary (i == j)"}),e.jsx("button",{onClick:()=>s("secondary"),className:x("px-2.5 py-1 rounded transition-all font-medium",t==="secondary"?"bg-sky-500 text-white":"text-slate-400 hover:text-slate-200"),children:"Secondary (i + j == N - 1)"}),e.jsx("button",{onClick:()=>s("both"),className:x("px-2.5 py-1 rounded transition-all font-medium",t==="both"?"bg-indigo-500 text-white":"text-slate-400 hover:text-slate-200"),children:"Both Diagonals"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"flex flex-col items-center justify-center p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:[a,"x",a," Square Matrix Grid"]}),e.jsx("div",{className:"grid gap-2",style:{gridTemplateColumns:`repeat(${a}, minmax(0, 1fr))`},children:l.map((r,u)=>r.map((b,j)=>{const f=m(u,j),S=h(u,j);let w="bg-slate-950 text-slate-400 border-slate-800";return t==="primary"&&f?w="bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30 font-bold scale-105 shadow-md shadow-emerald-500/10":t==="secondary"&&S?w="bg-sky-500/20 border-sky-400 text-sky-300 ring-2 ring-sky-400/30 font-bold scale-105 shadow-md shadow-sky-500/10":t==="both"&&(f&&S?w="bg-amber-500/30 border-amber-400 text-amber-200 ring-2 ring-amber-400/50 font-bold scale-110 shadow-lg shadow-amber-500/20":f?w="bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold":S&&(w="bg-sky-500/20 border-sky-400 text-sky-300 font-bold")),e.jsxs("div",{className:x("w-14 h-14 rounded-xl border flex flex-col items-center justify-center transition-all duration-300 font-mono",w),children:[e.jsxs("span",{className:"text-[9px] opacity-60",children:["[",u,"][",j,"]"]}),e.jsx("span",{className:"text-sm",children:b})]},`${u}-${j}`)}))})]}),e.jsxs("div",{className:"space-y-4 font-mono text-xs",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Live Diagonal Calculation Metrics"}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-emerald-400 font-semibold",children:"Primary Diagonal Sum (i == j):"}),e.jsx("span",{className:"text-emerald-300 font-bold text-sm",children:o})]}),e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-sky-400 font-semibold",children:"Secondary Diagonal Sum (i + j == N - 1):"}),e.jsx("span",{className:"text-sky-300 font-bold text-sm",children:i})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-amber-400 font-semibold",children:"Combined Diagonal Sum (No Double Count):"}),e.jsx("span",{className:"text-amber-300 font-bold text-sm",children:d})]})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 text-slate-300 font-sans text-xs",children:[e.jsxs("div",{className:"font-semibold text-sky-300",children:["Mathematical Index Rules for N = ",a,":"]}),e.jsxs("ul",{className:"space-y-1 text-slate-400 font-mono text-[11px]",children:[e.jsxs("li",{children:["• Primary Cell condition: ",e.jsx("code",{className:"text-emerald-400",children:"row == col (i == j)"})]}),e.jsxs("li",{children:["• Secondary Cell condition: ",e.jsxs("code",{className:"text-sky-400",children:["i + j == ",a-1," (j == ",a," - 1 - i)"]})]}),a%2===1&&e.jsxs("li",{className:"text-amber-300",children:["• Center Intersection Cell: ",e.jsxs("code",{className:"text-amber-300",children:["[",Math.floor(a/2),"][",Math.floor(a/2),"]"]})]})]})]})]})]})]})},ae=()=>{const[n,p]=g.useState(0),t=[{id:"diagonals-basic",title:"1. Primary & Secondary Diagonals",file:"MatrixDiagonalsDemo.java",description:"Standard nested loops detecting primary diagonal (i == j) and secondary diagonal (i + j == n - 1) sums with boundary checks.",code:Z,highlights:[20,21,26,27,53,54,55,63,64]},{id:"single-loop-diagonals",title:"2. Optimal O(N) Traversal",file:"SingleLoopDiagonalsDemo.java",description:"Traversing both diagonals simultaneously in a single O(N) loop and correctly avoiding double-counting the center element for odd N.",code:ee,highlights:[33,34,35,36,45,48,50]},{id:"x-pattern-non-diagonals",title:"3. 'X' Pattern & Off-Diagonals",file:"DiagonalDisplayAndNonDiagonalsDemo.java",description:"Printing diagonal elements in an 'X' shape with spacing, and accumulating the sum and count of all non-diagonal cells.",code:ne,highlights:[27,28,29,31,44,45,46]},{id:"diagonal-swap",title:"4. Interchanging Diagonals",file:"DiagonalInterchangeDemo.java",description:"Classic ICSE Board practical question: Swapping elements of Left and Right diagonals in an N x N matrix using a single loop.",code:te,highlights:[23,24,26,27,28]}];return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 md:px-6 lg:px-8 space-y-12",children:[e.jsx("style",{children:`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"2D Array Concepts"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:"Primary & Secondary Diagonal Elements"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Identifying left-to-right (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"i == j"}),") and right-to-left (",e.jsx("code",{className:"text-sky-400 font-mono",children:"i + j == N - 1"}),") matrix diagonals in square matrices."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Concept Overview: Square Matrix Diagonals"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:["In ICSE Computer Applications, diagonal algorithms only apply to ",e.jsx("strong",{children:"Square Matrices"})," (where rows == columns, i.e., ",e.jsx("code",{className:"text-amber-300 font-mono",children:"N x N"}),")."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-2",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-bold text-emerald-400 mb-1",children:"1. Primary (Main) Diagonal"}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Runs from top-left corner to bottom-right corner. Condition: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"i == j"})," (e.g., [0][0], [1][1], [2][2])."]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-bold text-sky-400 mb-1",children:"2. Secondary (Anti) Diagonal"}),e.jsxs("p",{className:"text-xs text-slate-400",children:["Runs from top-right corner to bottom-left corner. Condition: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"i + j == N - 1"})," (or ",e.jsx("code",{className:"text-sky-300 font-mono",children:"j == N - 1 - i"}),")."]})]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/60 rounded-xl border-l-4 border-sky-500 text-slate-300",children:[e.jsx("p",{className:"font-semibold text-sky-300 mb-1",children:"Classroom Scenario (Naihati Lab):"}),e.jsxs("p",{className:"text-sm",children:["In Naihati, Sukanta Hui shows Abhronila that on a 3x3 chessboard, the primary diagonal entries have identical row and column numbers ([0][0], [1][1], [2][2]), while the secondary diagonal indices always sum up to ",e.jsx("code",{className:"text-amber-300 font-mono",children:"2"})," (3 - 1)!"]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Interactive Diagonal Inspector Tool"]}),e.jsx(ie,{})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Algorithmic Efficiency: $O(N^2)$ vs $O(N)$ Single-Loop Optimization"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-base",children:"Standard Nested Loop ($O(N^2)$)"}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 space-y-1",children:[e.jsx("div",{children:"for (int i = 0; i < n; i++) {"}),e.jsx("div",{className:"pl-4",children:"for (int j = 0; j < n; j++) {"}),e.jsx("div",{className:"pl-8 text-emerald-400",children:"if (i == j) {"}),e.jsx("div",{className:"pl-12 text-slate-300",children:"sum += mat[i][j];"}),e.jsx("div",{className:"pl-8",children:"}"}),e.jsx("div",{className:"pl-4",children:"}"}),e.jsx("div",{children:"}"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Checks all $N^2$ cells using nested loops and conditional checks."})]}),e.jsxs("div",{className:"bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("h3",{className:"font-bold text-emerald-400 text-base",children:"Optimized Single Loop ($O(N)$)"}),e.jsxs("div",{className:"bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-emerald-400 space-y-1",children:[e.jsx("div",{children:"for (int i = 0; i < n; i++) {"}),e.jsx("div",{className:"pl-4 text-emerald-300 font-bold",children:"primarySum += mat[i][i]; // Primary"}),e.jsx("div",{className:"pl-4 text-sky-300 font-bold",children:"secondarySum += mat[i][n - 1 - i]; // Secondary"}),e.jsx("div",{children:"}"})]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Traverses only $N$ steps directly accessing diagonal cells!"})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Code Studio: Matrix Diagonals"]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Explore 4 practical BlueJ-compatible Java programs covering standard diagonals, optimal O(N) single-loop traversal, X-patterns, and diagonal interchange."})]}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"4 ICSE Examples"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:t.map((s,c)=>e.jsxs("button",{onClick:()=>p(c),className:x("p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between",n===c?"bg-emerald-500/10 border-emerald-500/40 text-white shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/30":"bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 mb-1",children:s.title}),e.jsx("div",{className:"font-mono text-[11px] text-slate-400 truncate",children:s.file})]},s.id))}),e.jsxs("div",{className:"p-4 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"font-semibold text-emerald-300 text-sm",children:t[n].title}),e.jsx("span",{className:"font-mono text-xs text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-800/50",children:t[n].file})]}),e.jsx("p",{className:"text-slate-400 text-xs leading-relaxed",children:t[n].description})]}),e.jsx(v,{fileModule:t[n].code,title:t[n].file,highlightLines:t[n].highlights})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & ICSE Board Exam Rules"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-rose-300 mb-2",children:"Common Board Exam Pitfall"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"mat[i][n - i]"})," for secondary diagonal. This causes an immediate ",e.jsx("code",{className:"text-rose-300 font-mono",children:"ArrayIndexOutOfBoundsException"})," when ",e.jsx("code",{className:"text-rose-300 font-mono",children:"i = 0"})," because ",e.jsx("code",{className:"text-rose-300 font-mono",children:"mat[0][n]"})," is out of bounds! The correct expression is ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"mat[i][n - 1 - i]"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-emerald-300 mb-2",children:"ICSE Best Practice"}),e.jsx("p",{className:"text-slate-400 text-xs leading-relaxed",children:"When calculating the sum of BOTH diagonals in an odd-sized matrix (e.g. 3x3 or 5x5), remember to subtract the center element once so it isn't double-counted!"})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-sky-950/40 p-6 md:p-8 rounded-2xl border border-sky-800/60 shadow-lg",children:[e.jsxs("h3",{className:"text-lg font-semibold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💭"})," Think About This..."]}),e.jsxs("ul",{className:"space-y-2 text-sky-200 text-sm",children:[e.jsxs("li",{children:["• What index condition identifies elements ABOVE the primary diagonal? (",e.jsx("code",{className:"text-sky-300 font-mono",children:"i < j"}),")"]}),e.jsxs("li",{children:["• What index condition identifies elements BELOW the primary diagonal? (",e.jsx("code",{className:"text-sky-300 font-mono",children:"i > j"}),")"]})]})]}),e.jsx("section",{className:"space-y-5",children:e.jsx(A,{title:"Primary & Secondary Diagonal FAQs",questions:oe})}),e.jsx("section",{className:"space-y-5",children:e.jsx(N,{content:re,title:"Module 003_001 Topic 3: Primary and Secondary Diagonal Elements",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic3_note.txt"})}),e.jsx("section",{className:"space-y-5",children:e.jsx(I,{note:"Remember the golden formula: Primary is i == j, Secondary is i + j == N - 1. For secondary diagonal in a single loop, use mat[i][N - 1 - i]! — Sukanta Hui"})})]})},we=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})),se=`/**\r
 * Topic 4: Matrix Addition and Subtraction\r
 * ICSE Class X Computer Applications - BlueJ Compatible\r
 * \r
 * Author: Sukanta Hui (Coder & AccoTax)\r
 * Location: Barrackpore, West Bengal\r
 */\r
\r
import java.util.Scanner;\r
\r
public class MatrixAdditionSubtractionDemo {\r
\r
    public static void main(String[] args) {\r
        Scanner sc = new Scanner(System.in);\r
\r
        System.out.println("==================================================");\r
        System.out.println("  ICSE CLASS X: MATRIX ADDITION & SUBTRACTION");\r
        System.out.println("==================================================");\r
\r
        // Input dimensions\r
        System.out.print("Enter number of rows (M): ");\r
        int m = sc.nextInt();\r
        System.out.print("Enter number of columns (N): ");\r
        int n = sc.nextInt();\r
\r
        if (m <= 0 || n <= 0) {\r
            System.out.println("Error: Dimensions must be positive integers.");\r
            sc.close();\r
            return;\r
        }\r
\r
        // Both matrices MUST have identical dimensions M x N for addition/subtraction\r
        int[][] a = new int[m][n];\r
        int[][] b = new int[m][n];\r
        int[][] sum = new int[m][n];\r
        int[][] diff = new int[m][n];\r
\r
        // Step 1: Input elements for Matrix A\r
        System.out.println("\\nEnter " + (m * n) + " elements for Matrix A:");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print("A[" + i + "][" + j + "]: ");\r
                a[i][j] = sc.nextInt();\r
            }\r
        }\r
\r
        // Step 2: Input elements for Matrix B\r
        System.out.println("\\nEnter " + (m * n) + " elements for Matrix B:");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print("B[" + i + "][" + j + "]: ");\r
                b[i][j] = sc.nextInt();\r
            }\r
        }\r
\r
        // Step 3: Compute Matrix Addition (A + B) and Subtraction (A - B)\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                sum[i][j] = a[i][j] + b[i][j];   // Element-wise sum\r
                diff[i][j] = a[i][j] - b[i][j];  // Element-wise difference\r
            }\r
        }\r
\r
        // Step 4: Display Resultant Sum Matrix\r
        System.out.println("\\n--- Resultant Sum Matrix (A + B) ---");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print(sum[i][j] + "\\t");\r
            }\r
            System.out.println();\r
        }\r
\r
        // Step 5: Display Resultant Difference Matrix\r
        System.out.println("\\n--- Resultant Difference Matrix (A - B) ---");\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                System.out.print(diff[i][j] + "\\t");\r
            }\r
            System.out.println();\r
        }\r
\r
        System.out.println("==================================================");\r
        sc.close();\r
    }\r
}\r
\r
/*\r
 * ============================================================================\r
 * VARIABLE DESCRIPTION TABLE (ICSE BOARD STANDARD DOCUMENTATION)\r
 * ============================================================================\r
 * Variable Name   Data Type   Purpose\r
 * ----------------------------------------------------------------------------\r
 * sc              Scanner     Object of Scanner class for user input\r
 * m               int         Stores the number of rows in both matrices\r
 * n               int         Stores the number of columns in both matrices\r
 * a               int[][]     First 2D input matrix\r
 * b               int[][]     Second 2D input matrix\r
 * sum             int[][]     Stores element-wise sum of A and B\r
 * diff            int[][]     Stores element-wise difference of A and B\r
 * i               int         Outer loop index for row traversal\r
 * j               int         Inner loop index for column traversal\r
 * ============================================================================\r
 */`,le=`/**
 * Topic 4 - Example 2: Scalar Multiplication & Linear Combinations
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Multiplying an M x N matrix by an integer scalar k: C[i][j] = k * A[i][j]
 * 2. Evaluating a linear matrix combination: Result = 2*A - 3*B
 * 3. In-place modification vs creating a new resultant matrix
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class ScalarMultiplicationDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 4 · EXAMPLE 2: SCALAR MULTIPLICATION OF MATRICES");
        System.out.println("============================================================");

        int[][] a = {
            {3, 7, 2},
            {5, 1, 9}
        };

        int[][] b = {
            {1, 4, 0},
            {2, 3, 5}
        };

        int m = a.length;
        int n = a[0].length;

        System.out.println("Matrix A (2x3):");
        printMatrix(a);

        System.out.println("Matrix B (2x3):");
        printMatrix(b);

        // 1. Scalar multiplication: C = 3 * A
        int scalarK = 3;
        int[][] scaledA = new int[m][n];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                scaledA[i][j] = scalarK * a[i][j];
            }
        }
        System.out.println("1. Scaled Matrix (3 * A):");
        printMatrix(scaledA);

        // 2. Linear Combination: Result = 2*A - 3*B
        int[][] combination = new int[m][n];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                combination[i][j] = (2 * a[i][j]) - (3 * b[i][j]);
            }
        }
        System.out.println("2. Linear Combination (2*A - 3*B):");
        printMatrix(combination);

        System.out.println("============================================================");
    }

    private static void printMatrix(int[][] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print("   ");
            for (int j = 0; j < arr[i].length; j++) {
                System.out.printf("%5d", arr[i][j]);
            }
            System.out.println();
        }
        System.out.println();
    }
}
`,ce=`/**
 * Topic 4 - Example 3: Matrix Transposition (Rectangular & Square In-Place)
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Transposing rectangular matrix M x N into transposed matrix N x M:
 *    transposed[j][i] = original[i][j]
 * 2. In-place transpose for N x N square matrix (swapping upper and lower triangles)
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class MatrixTransposeDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 4 · EXAMPLE 3: MATRIX TRANSPOSE (M x N & IN-PLACE)");
        System.out.println("============================================================");

        // 1. Rectangular Matrix Transpose (2 rows x 4 columns -> 4 rows x 2 columns)
        int[][] rect = {
            {10, 20, 30, 40},
            {50, 60, 70, 80}
        };

        int r = rect.length;     // 2
        int c = rect[0].length;  // 4

        System.out.println("1. Original Rectangular Matrix (2 x 4):");
        printMatrix(rect);

        int[][] transposed = new int[c][r]; // Dimensions flipped: 4 rows x 2 columns
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                transposed[j][i] = rect[i][j];
            }
        }

        System.out.println("Transposed Matrix (4 x 2):");
        printMatrix(transposed);

        // 2. Square Matrix In-Place Transpose (3x3)
        int[][] sq = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        int n = sq.length;

        System.out.println("2. Square Matrix (3x3) BEFORE In-Place Transpose:");
        printMatrix(sq);

        // Only swap for j > i to avoid swapping twice and leaving it unchanged!
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = sq[i][j];
                sq[i][j] = sq[j][i];
                sq[j][i] = temp;
            }
        }

        System.out.println("Square Matrix (3x3) AFTER In-Place Transpose:");
        printMatrix(sq);
        System.out.println("============================================================");
    }

    private static void printMatrix(int[][] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print("   ");
            for (int j = 0; j < arr[i].length; j++) {
                System.out.printf("%4d", arr[i][j]);
            }
            System.out.println();
        }
        System.out.println();
    }
}
`,de=`/**
 * Topic 4 - Example 4: Testing for Symmetric and Skew-Symmetric Matrices
 * ICSE Class X Computer Applications - BlueJ Compatible
 * 
 * Demonstrates:
 * 1. Symmetric matrix criterion: A == A^T (mat[i][j] == mat[j][i] for all i, j)
 * 2. Skew-Symmetric matrix criterion: mat[i][j] == -mat[j][i] and diagonal = 0
 * 3. Efficient verification with early termination on mismatch
 * 
 * Author: Sukanta Hui (Coder & AccoTax)
 * Location: Barrackpore, West Bengal
 */

public class SymmetricMatrixCheckDemo {

    public static void main(String[] args) {
        System.out.println("============================================================");
        System.out.println("  TOPIC 4 · EXAMPLE 4: SYMMETRIC & SKEW-SYMMETRIC TEST");
        System.out.println("============================================================");

        // Matrix 1: Symmetric Matrix
        int[][] symMatrix = {
            {1, 7, 3},
            {7, 4, -5},
            {3, -5, 6}
        };

        // Matrix 2: Non-Symmetric Matrix
        int[][] nonSymMatrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        // 1. Testing First Matrix
        System.out.println("1. Testing Matrix 1:");
        printMatrix(symMatrix);
        boolean isSym1 = checkSymmetric(symMatrix);
        System.out.println("   Result: " + (isSym1 ? "Matrix IS Symmetric (A = A^T)" : "Matrix is NOT Symmetric"));
        System.out.println();

        // 2. Testing Second Matrix
        System.out.println("2. Testing Matrix 2:");
        printMatrix(nonSymMatrix);
        boolean isSym2 = checkSymmetric(nonSymMatrix);
        System.out.println("   Result: " + (isSym2 ? "Matrix IS Symmetric (A = A^T)" : "Matrix is NOT Symmetric"));
        System.out.println();

        // 3. Testing Skew-Symmetric Matrix
        int[][] skewMatrix = {
            { 0,  2, -5},
            {-2,  0,  4},
            { 5, -4,  0}
        };
        System.out.println("3. Testing Matrix 3 (Skew-Symmetric Candidate):");
        printMatrix(skewMatrix);
        boolean isSkew = checkSkewSymmetric(skewMatrix);
        System.out.println("   Result: " + (isSkew ? "Matrix IS Skew-Symmetric (A^T = -A)" : "Matrix is NOT Skew-Symmetric"));
        System.out.println("============================================================");
    }

    public static boolean checkSymmetric(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (mat[i][j] != mat[j][i]) {
                    return false; // Found asymmetry, terminate immediately
                }
            }
        }
        return true;
    }

    public static boolean checkSkewSymmetric(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            if (mat[i][i] != 0) return false; // Main diagonal elements MUST be zero
            for (int j = i + 1; j < n; j++) {
                if (mat[i][j] != -mat[j][i]) {
                    return false;
                }
            }
        }
        return true;
    }

    private static void printMatrix(int[][] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print("   ");
            for (int j = 0; j < arr[i].length; j++) {
                System.out.printf("%4d", arr[i][j]);
            }
            System.out.println();
        }
    }
}
`,me=`================================================================================\r
CODER & ACCOTAX - ICSE CLASS X COMPUTER APPLICATIONS MASTER STUDY NOTE\r
MODULE 003_001: Two Dimensional Array Concepts\r
TOPIC 4: Matrix Addition and Subtraction\r
Educator: Sukanta Hui | Barrackpore, Shyamnagar, Naihati (West Bengal)\r
================================================================================\r
\r
1. MATHEMATICAL PRE-CONDITION FOR MATRIX ADDITION / SUBTRACTION\r
--------------------------------------------------------------------------------\r
- Two matrices A and B can be added or subtracted IF AND ONLY IF they have the\r
  exact same dimensions (same number of rows M and same number of columns N).\r
- Order of Matrix A: M x N\r
- Order of Matrix B: M x N\r
- Order of Resultant Matrix: M x N\r
\r
2. ELEMENT-WISE FORMULAS\r
--------------------------------------------------------------------------------\r
- Addition:     Sum[i][j]  = A[i][j] + B[i][j]\r
- Subtraction:  Diff[i][j] = A[i][j] - B[i][j]\r
\r
3. PROPERTIES OF MATRIX ADDITION\r
--------------------------------------------------------------------------------\r
a) Commutative Law:      A + B = B + A\r
b) Associative Law:      (A + B) + C = A + (B + C)\r
c) Additive Identity:    A + O = A  (where O is the Zero/Null Matrix)\r
d) Additive Inverse:     A + (-A) = O\r
e) Subtraction:          Non-commutative (A - B != B - A)\r
\r
4. STEP-BY-STEP ALGORITHM (ICSE BLUEJ STANDARD)\r
--------------------------------------------------------------------------------\r
Step 1: Input dimensions M (rows) and N (columns).\r
Step 2: Declare matrices:\r
        int[][] a = new int[m][n];\r
        int[][] b = new int[m][n];\r
        int[][] sum = new int[m][n];\r
        int[][] diff = new int[m][n];\r
Step 3: Read (M * N) elements for Matrix A using nested loops (i, j).\r
Step 4: Read (M * N) elements for Matrix B using nested loops (i, j).\r
Step 5: Compute addition and subtraction using nested loops:\r
        for (int i = 0; i < m; i++) {\r
            for (int j = 0; j < n; j++) {\r
                sum[i][j] = a[i][j] + b[i][j];\r
                diff[i][j] = a[i][j] - b[i][j];\r
            }\r
        }\r
Step 6: Display Matrix A, Matrix B, Sum, and Difference in clean grid layouts.\r
\r
5. 2x2 CALCULATION EXAMPLE\r
--------------------------------------------------------------------------------\r
      Matrix A           Matrix B             Resultant (A + B)\r
   +-----+-----+      +-----+-----+        +-------------+-------------+\r
   |  2  |  4  |  +   |  1  |  3  |   =    |  2+1 = 3    |  4+3 = 7    |\r
   +-----+-----+      +-----+-----+        +-------------+-------------+\r
   |  6  |  8  |      |  5  |  7  |        |  6+5 = 11   |  8+7 = 15   |\r
   +-----+-----+      +-----+-----+        +-------------+-------------+\r
\r
6. COMMON BOARD EXAM PITFALLS\r
--------------------------------------------------------------------------------\r
[!] Error: Trying to add matrices of different dimensions (e.g., 2x3 and 3x2).\r
    Causes: ArrayIndexOutOfBoundsException at runtime.\r
\r
[!] Error: Reusing the same matrix reference for both operands.\r
    Always instantiate distinct arrays for A, B, and the Result matrix!\r
\r
7. ICSE SECTION B CHECKLIST\r
--------------------------------------------------------------------------------\r
[✓] Prompt for dimensions (M and N) and check positive values.\r
[✓] Input Matrix A and Matrix B separately with clear prompts.\r
[✓] Calculate sum[i][j] = a[i][j] + b[i][j].\r
[✓] Display matrices with '\\t' and System.out.println().\r
[✓] Include comprehensive Variable Description Table.\r
\r
================================================================================\r
Teacher's Tip (Sukanta Hui):\r
"Matrix Addition is one of the easiest 15-mark questions in ICSE Section B!\r
Make sure to check dimensions, create separate sum[][] arrays, and format your\r
outputs neatly!"\r
================================================================================`,ue=[{id:1,question:"What is the mandatory mathematical condition for adding or subtracting two matrices?",shortAnswer:"Both matrices must have the exact same dimensions (equal number of rows and equal number of columns: M1 == M2 and N1 == N2).",explanation:"Matrix addition and subtraction are element-wise operations (C[i][j] = A[i][j] +/- B[i][j]). If dimensions differ (e.g. 2x3 and 3x2), corresponding elements do not exist and addition is mathematically undefined.",hint:"Matrices of different orders cannot be added or subtracted.",level:"basic",options:["Both matrices must have the exact same dimensions (equal number of rows and equal number of columns: M1 == M2 and N1 == N2).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (a.length != b.length || a[0].length != b[0].length) {
    System.out.println("Addition not possible: Dimensions do not match!");
}`},{id:2,question:"What is the mathematical formula for element-wise Matrix Addition?",shortAnswer:"C[i][j] = A[i][j] + B[i][j] for all valid row indices i and column indices j.",explanation:"Each element in the resultant matrix C is obtained by adding the element at position (i, j) in matrix A to the element at position (i, j) in matrix B.",hint:"Add elements sharing the same coordinate indices.",level:"basic",options:["C[i][j] = A[i][j] + B[i][j] for all valid row indices i and column indices j.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] c = new int[rows][cols];
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        c[i][j] = a[i][j] + b[i][j];
    }
}`},{id:3,question:"What is the mathematical formula for element-wise Matrix Subtraction?",shortAnswer:"D[i][j] = A[i][j] - B[i][j] for all valid row indices i and column indices j.",explanation:"Each element in the resultant matrix D is calculated by subtracting B[i][j] from A[i][j]. Notice that unlike addition, subtraction is non-commutative: A - B != B - A.",hint:"Subtract the second matrix element from the first matrix element.",level:"basic",options:["D[i][j] = A[i][j] - B[i][j] for all valid row indices i and column indices j.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"diff[i][j] = a[i][j] - b[i][j];"},{id:4,question:"Is Matrix Addition commutative in Java programming (i.e. A + B == B + A)?",shortAnswer:"Yes, because integer addition is commutative: a[i][j] + b[i][j] == b[i][j] + a[i][j].",explanation:"Since every individual element is computed via standard integer addition, the resultant matrix for A + B is identical to B + A in both dimensions and cell values.",hint:"Order does not matter in addition.",level:"basic",options:["Yes, because integer addition is commutative: a[i][j] + b[i][j] == b[i][j] + a[i][j].","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// a[i][j] + b[i][j] produces the same value as b[i][j] + a[i][j]"},{id:5,question:"Is Matrix Subtraction commutative (i.e. does A - B equal B - A)?",shortAnswer:"No, A - B != B - A (in fact, B - A = -(A - B)).",explanation:"Integer subtraction is anti-symmetric: 5 - 2 = 3, but 2 - 5 = -3. Therefore, reversing the operand matrices produces negated values in the resulting matrix.",hint:"Subtraction order changes signs of all elements.",level:"basic",options:["No, A - B != B - A (in fact, B - A = -(A - B)).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// If a[0][0] = 10, b[0][0] = 4:
// a - b = 6
// b - a = -6`},{id:6,question:"What is the time complexity of adding two M x N matrices?",shortAnswer:"O(M * N) linear time with respect to the total number of element cells.",explanation:"Every cell (i, j) is visited exactly once to perform one addition operation. For M rows and N columns, exactly M * N additions occur.",hint:"One addition per cell across the grid.",level:"intermediate",options:["O(M * N) linear time with respect to the total number of element cells.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// 3 rows * 3 cols = 9 addition operations -> O(M*N)"},{id:7,question:"What is the space complexity of storing the result of matrix addition?",shortAnswer:"O(M * N) auxiliary space to store the resultant sum array C.",explanation:"A new 2D array of size M x N is instantiated on the Heap to hold the calculated sum values.",hint:"Resultant array requires M * N memory slots.",level:"intermediate",options:["O(M * N) auxiliary space to store the resultant sum array C.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"int[][] c = new int[m][n]; // Allocates M * N slots"},{id:8,question:"Can matrix addition be performed 'in-place' without allocating a third matrix C?",shortAnswer:"Yes, by adding elements directly into Matrix A: a[i][j] += b[i][j];",explanation:"In-place addition mutates Matrix A directly, saving O(M * N) auxiliary heap memory. However, the original values of Matrix A are overwritten.",hint:"Use the compound addition assignment operator += on matrix a.",level:"intermediate",options:["Yes, by adding elements directly into Matrix A: a[i][j] += b[i][j];","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        a[i][j] += b[i][j]; // In-place update
    }
}`},{id:9,question:"What is Scalar Multiplication of a matrix by a constant factor 'k'?",shortAnswer:"Multiplying every individual element of the matrix by the scalar integer 'k': Result[i][j] = k * A[i][j].",explanation:"Scalar multiplication scales the entire matrix uniformly. For example, multiplying a matrix by 2 doubles every entry.",hint:"Multiply each cell by the scalar multiplier.",level:"basic",options:["Multiplying every individual element of the matrix by the scalar integer 'k': Result[i][j] = k * A[i][j].","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int k = 3;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        scaled[i][j] = k * a[i][j];
    }
}`},{id:10,question:"What is a 'Null Matrix' (Zero Matrix) in matrix algebra?",shortAnswer:"A matrix in which all elements are zero (A[i][j] == 0 for all i, j).",explanation:"A null matrix acts as the additive identity: A + O = A, where O is the zero matrix of the same dimension.",hint:"Every element in a null matrix is 0.",level:"basic",options:["A matrix in which all elements are zero (A[i][j] == 0 for all i, j).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"int[][] nullMat = new int[3][3]; // All cells are 0 by default in Java"},{id:11,question:"How do you check if two matrices A and B are identical (equal in dimensions and values)?",shortAnswer:"Check that both row and column dimensions match, then verify that a[i][j] == b[i][j] for every cell.",explanation:"If any single cell differs or dimensions do not match, the matrices are not equal. Use a boolean flag and break immediately upon mismatch.",hint:"All corresponding cells must be strictly equal.",level:"intermediate",options:["Check that both row and column dimensions match, then verify that a[i][j] == b[i][j] for every cell.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`boolean areEqual = true;
if (a.length != b.length || a[0].length != b[0].length) {
    areEqual = false;
} else {
    for (int i = 0; i < a.length; i++) {
        for (int j = 0; j < a[0].length; j++) {
            if (a[i][j] != b[i][j]) { areEqual = false; break; }
        }
    }
}`},{id:12,question:"Given Matrix A = {{2, 4}, {6, 8}} and Matrix B = {{1, 3}, {5, 7}}, what is A + B?",shortAnswer:"{{3, 7}, {11, 15}}",explanation:"Sum[0][0] = 2+1=3, Sum[0][1] = 4+3=7, Sum[1][0] = 6+5=11, Sum[1][1] = 8+7=15.",hint:"Add corresponding pairs: 2+1, 4+3, 6+5, 8+7.",level:"basic",options:["{{3, 7}, {11, 15}}","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Result: [[3, 7], [11, 15]]"},{id:13,question:"Given Matrix A = {{10, 20}, {30, 40}} and Matrix B = {{3, 5}, {7, 9}}, what is A - B?",shortAnswer:"{{7, 15}, {23, 31}}",explanation:"Diff[0][0] = 10-3=7, Diff[0][1] = 20-5=15, Diff[1][0] = 30-7=23, Diff[1][1] = 40-9=31.",hint:"Subtract: 10-3, 20-5, 30-7, 40-9.",level:"basic",options:["{{7, 15}, {23, 31}}","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// Result: [[7, 15], [23, 31]]"},{id:14,question:"What is the difference between Matrix Addition and Matrix Multiplication?",shortAnswer:"Matrix addition is element-wise (A[i][j] + B[i][j]) requiring equal dimensions M x N. Matrix multiplication computes row-by-column dot products (requiring cols(A) == rows(B)).",explanation:"Matrix addition simply pairs corresponding cells. Matrix multiplication multiplies row vectors of A by column vectors of B and sums them, requiring column dimension of A to match row dimension of B.",hint:"Addition is element-by-element; multiplication is dot product of rows and columns.",level:"intermediate",options:["Matrix addition is element-wise (A[i][j] + B[i][j]) requiring equal dimensions M x N. Matrix multiplication computes row-by-column dot products (requiring cols(A) == rows(B)).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// Addition: c[i][j] = a[i][j] + b[i][j];
// Multiplication: c[i][j] += a[i][k] * b[k][j];`},{id:15,question:"How do you compute 2A + 3B for two matrices A and B in Java?",shortAnswer:"result[i][j] = 2 * a[i][j] + 3 * b[i][j]; inside the nested loops.",explanation:"Linear combination applies scalar coefficients directly to each element before summation.",hint:"Combine scalar multiplications and addition in the loop body.",level:"intermediate",options:["result[i][j] = 2 * a[i][j] + 3 * b[i][j]; inside the nested loops.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] res = new int[m][n];
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        res[i][j] = 2 * a[i][j] + 3 * b[i][j];
    }
}`},{id:16,question:"What happens if a student attempts to add a 2x3 matrix and a 3x2 matrix in Java?",shortAnswer:"An ArrayIndexOutOfBoundsException occurs when loop indices attempt to access non-existent rows or columns.",explanation:"A 2x3 array has 2 rows and 3 cols. A 3x2 array has 3 rows and 2 cols. Accessing b[i][j] when j = 2 crashes because b[i] only has indices 0 and 1.",hint:"Differing dimensions will exceed the sub-array length.",level:"basic",options:["An ArrayIndexOutOfBoundsException occurs when loop indices attempt to access non-existent rows or columns.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// a is 2x3, b is 3x2
// Accessing b[0][2] throws ArrayIndexOutOfBoundsException`},{id:17,question:"What is the additive inverse of a matrix A?",shortAnswer:"The negative matrix -A, where each element is -A[i][j], such that A + (-A) = Zero Matrix.",explanation:"Negating each element produces a matrix that, when added to A, results in all zero elements.",hint:"Negate every cell: -1 * A[i][j].",level:"intermediate",options:["The negative matrix -A, where each element is -A[i][j], such that A + (-A) = Zero Matrix.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int[][] inv = new int[m][n];
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        inv[i][j] = -a[i][j];
    }
}`},{id:18,question:"How do you display Matrix A, Matrix B, and their Sum side-by-side on the console?",shortAnswer:"In a single row loop, print row i of Matrix A, followed by ' + ', row i of Matrix B, followed by ' = ', and row i of Sum Matrix.",explanation:"Formatting equations horizontally enhances presentation in terminal outputs and reports.",hint:"Print parts of all three matrices on each line before calling println().",level:"advanced",options:["In a single row loop, print row i of Matrix A, followed by ' + ', row i of Matrix B, followed by ' = ', and row i of Sum Matrix.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`for (int i = 0; i < m; i++) {
    // Print row i of A
    for (int j = 0; j < n; j++) System.out.print(a[i][j] + " ");
    System.out.print(i == m/2 ? " +  " : "    ");
    // Print row i of B
    for (int j = 0; j < n; j++) System.out.print(b[i][j] + " ");
    System.out.print(i == m/2 ? " =  " : "    ");
    // Print row i of Sum
    for (int j = 0; j < n; j++) System.out.print(sum[i][j] + " ");
    System.out.println();
}`},{id:19,question:"How do you calculate the sum of all elements in the Resultant Sum Matrix?",shortAnswer:"Sum all elements of Matrix A and Matrix B: TotalSum(A + B) = TotalSum(A) + TotalSum(B).",explanation:"By linearity of addition, the grand total of matrix (A + B) is simply the sum of grand totals of A and B.",hint:"Sum of resultant matrix equals the sum of individual grand totals.",level:"basic",options:["Sum all elements of Matrix A and Matrix B: TotalSum(A + B) = TotalSum(A) + TotalSum(B).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`int grandSum = 0;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        grandSum += sum[i][j];
    }
}`},{id:20,question:"Can matrix addition be applied to double precision floating-point arrays?",shortAnswer:"Yes, declare double[][] a, double[][] b, double[][] sum and perform sum[i][j] = a[i][j] + b[i][j];",explanation:"The logic is identical regardless of numeric primitive data type (byte, short, int, long, float, double).",hint:"Works identically for double arrays.",level:"basic",options:["Yes, declare double[][] a, double[][] b, double[][] sum and perform sum[i][j] = a[i][j] + b[i][j];","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`double[][] sum = new double[m][n];
sum[i][j] = a[i][j] + b[i][j];`},{id:21,question:"How do you check if Matrix B is the transpose of Matrix A during addition?",shortAnswer:"Check if A is square and b[i][j] == a[j][i] for all i, j.",explanation:"The transpose flips rows and columns. If B is the transpose of A, then A + B produces a symmetric matrix.",hint:"Transpose swaps row and column indices: a[j][i].",level:"intermediate",options:["Check if A is square and b[i][j] == a[j][i] for all i, j.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// A + A^T is always a symmetric matrix!"},{id:22,question:"Why should we validate that user-entered dimensions m and n are positive before creating matrices?",shortAnswer:"Passing zero or negative numbers to array constructor throws a NegativeArraySizeException at runtime.",explanation:"Array dimensions must be non-negative integers. Validating input ensures robust, error-free program execution.",hint:"Negative sizes cause NegativeArraySizeException.",level:"basic",options:["Passing zero or negative numbers to array constructor throws a NegativeArraySizeException at runtime.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`if (m <= 0 || n <= 0) {
    System.out.println("Invalid dimension: Must be > 0");
}`},{id:23,question:"How many nested loops are required to input two matrices and compute their sum?",shortAnswer:"Three separate pairs of nested loops (one pair for Matrix A input, one pair for Matrix B input, and one pair for computing/displaying the sum) or can be combined.",explanation:"Modular coding separates input of A, input of B, computation of sum, and output for clarity and readability.",hint:"Input A, Input B, Compute Sum, Display Result.",level:"basic",options:["Three separate pairs of nested loops (one pair for Matrix A input, one pair for Matrix B input, and one pair for computing/displaying the sum) or can be combined.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`// Loop 1: Input A
// Loop 2: Input B
// Loop 3: Compute & Display Sum`},{id:24,question:"What is the associative property of matrix addition?",shortAnswer:"(A + B) + C = A + (B + C) for matrices of identical dimensions.",explanation:"Grouping does not change the result of adding three or more matrices.",hint:"Parentheses grouping does not affect the final matrix sum.",level:"intermediate",options:["(A + B) + C = A + (B + C) for matrices of identical dimensions.","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:"// (A + B) + C == A + (B + C)"},{id:25,question:"What variables must be documented in the Variable Description Table for a Matrix Addition program in Section B of the ICSE exam?",shortAnswer:"Document sc (Scanner), m (int - row count), n (int - col count), a (int[][] - first matrix), b (int[][] - second matrix), sum (int[][] - resultant matrix), i (int - row index), j (int - col index).",explanation:"A complete table covering all inputs, arrays, loop indices, and output matrices guarantees full documentation marks.",hint:"List all matrices, dimensions, and loop indices.",level:"board-hot",options:["Document sc (Scanner), m (int - row count), n (int - col count), a (int[][] - first matrix), b (int[][] - second matrix), sum (int[][] - resultant matrix), i (int - row index), j (int - col index).","Incorrect: Violates Java syntax and JVM runtime execution rules.","Incorrect: Compiler error occurs due to improper type conversion.","Incorrect: Fall-through or out of bounds exception is triggered."],correctAnswer:0,codeExample:`/*
 * VARIABLE TABLE:
 * m    | int     | Number of rows
 * n    | int     | Number of columns
 * a    | int[][] | First operand matrix
 * b    | int[][] | Second operand matrix
 * sum  | int[][] | Stores element-wise sum (a[i][j] + b[i][j])
 */`}],pe=()=>{const[n,p]=g.useState("add"),[t,s]=g.useState(2),[c,y]=g.useState([[10,20,30],[40,50,60]]),[l,a]=g.useState([[5,12,15],[20,25,30]]),m=(o,i,d,r)=>{const u=parseInt(r,10),b=isNaN(u)?0:u;o==="A"?y(j=>j.map((f,S)=>f.map((w,C)=>S===i&&C===d?b:w))):a(j=>j.map((f,S)=>f.map((w,C)=>S===i&&C===d?b:w)))},h=c.map((o,i)=>o.map((d,r)=>{const u=l[i]?.[r]??0;return n==="add"?d+u:n==="subtract"?d-u:d*t}));return e.jsxs("div",{className:"bg-slate-950/90 p-6 rounded-2xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"🧪 Interactive Dual-Matrix Operations Laboratory"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Edit elements in Matrix A and Matrix B to observe real-time element-wise C[i][j] calculations."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{onClick:()=>p("add"),className:x("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",n==="add"?"bg-emerald-500 text-white shadow-md shadow-emerald-500/20":"bg-slate-900 text-slate-400 hover:text-slate-200"),children:"Addition (A + B)"}),e.jsx("button",{onClick:()=>p("subtract"),className:x("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",n==="subtract"?"bg-sky-500 text-white shadow-md shadow-sky-500/20":"bg-slate-900 text-slate-400 hover:text-slate-200"),children:"Subtraction (A - B)"}),e.jsx("button",{onClick:()=>p("scalar"),className:x("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",n==="scalar"?"bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20":"bg-slate-900 text-slate-400 hover:text-slate-200"),children:"Scalar (k · A)"})]})]}),n==="scalar"&&e.jsxs("div",{className:"flex items-center gap-4 bg-slate-900 p-3 rounded-xl border border-slate-800",children:[e.jsxs("span",{className:"text-xs text-amber-400 font-mono font-semibold",children:["Scalar Multiplier k = ",t]}),e.jsx("input",{type:"range",min:"1",max:"10",value:t,onChange:o=>s(parseInt(o.target.value,10)),className:"flex-1 accent-amber-500 cursor-pointer"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 items-center",children:[e.jsxs("div",{className:"space-y-2 bg-slate-900/80 p-4 rounded-xl border border-sky-500/30",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold text-sky-400",children:[e.jsx("span",{children:"Matrix A (2x3)"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Term 1 Scores"})]}),e.jsx("div",{className:"space-y-2",children:c.map((o,i)=>e.jsx("div",{className:"flex gap-2",children:o.map((d,r)=>e.jsx("input",{type:"number",value:d,onChange:u=>m("A",i,r,u.target.value),className:"w-full text-center bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg py-2 text-xs font-mono text-sky-300 outline-none"},r))},i))})]}),n!=="scalar"?e.jsxs("div",{className:"space-y-2 bg-slate-900/80 p-4 rounded-xl border border-indigo-500/30",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold text-indigo-400",children:[e.jsx("span",{children:"Matrix B (2x3)"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Term 2 Scores"})]}),e.jsx("div",{className:"space-y-2",children:l.map((o,i)=>e.jsx("div",{className:"flex gap-2",children:o.map((d,r)=>e.jsx("input",{type:"number",value:d,onChange:u=>m("B",i,r,u.target.value),className:"w-full text-center bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-lg py-2 text-xs font-mono text-indigo-300 outline-none"},r))},i))})]}):e.jsxs("div",{className:"p-4 bg-slate-900/50 rounded-xl border border-amber-500/30 flex flex-col items-center justify-center text-center space-y-2",children:[e.jsxs("div",{className:"text-2xl font-bold text-amber-400 font-mono",children:["× ",t]}),e.jsxs("div",{className:"text-xs text-slate-400",children:["Each element of A is multiplied by ",t]})]}),e.jsxs("div",{className:"space-y-2 bg-slate-900/90 p-4 rounded-xl border border-emerald-500/40",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-bold text-emerald-400",children:[e.jsx("span",{children:"Result Matrix C (2x3)"}),e.jsx("span",{className:"text-[10px] text-emerald-500/80",children:"C[i][j]"})]}),e.jsx("div",{className:"space-y-2 font-mono",children:h.map((o,i)=>e.jsx("div",{className:"flex gap-2",children:o.map((d,r)=>e.jsx("div",{className:"w-full text-center bg-emerald-500/10 border border-emerald-500/40 rounded-lg py-2 text-xs font-bold text-emerald-300",children:d},r))},i))})]})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 flex items-center justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Element Formula for cell [0][0]:"}),e.jsxs("span",{className:"text-emerald-400 font-bold",children:[n==="add"&&`C[0][0] = A[0][0] + B[0][0] -> ${c[0][0]} + ${l[0][0]} = ${h[0][0]}`,n==="subtract"&&`C[0][0] = A[0][0] - B[0][0] -> ${c[0][0]} - ${l[0][0]} = ${h[0][0]}`,n==="scalar"&&`C[0][0] = ${t} * A[0][0] -> ${t} * ${c[0][0]} = ${h[0][0]}`]})]})]})},xe=()=>{const[n,p]=g.useState(0),t=[{id:"matrix-add-sub",title:"1. Addition & Subtraction",file:"MatrixAdditionSubtractionDemo.java",description:"Element-wise matrix addition (A + B) and subtraction (A - B) for identical dimensions M x N, validating compatibility.",code:se,highlights:[22,23,24,33,34,35,59,60]},{id:"scalar-mult",title:"2. Scalar Multiplication",file:"ScalarMultiplicationDemo.java",description:"Multiplying each element by scalar k, evaluating linear matrix combinations (2*A - 3*B), and formatted grid display.",code:le,highlights:[31,33,40,42,49,51]},{id:"matrix-transpose",title:"3. Matrix Transposition",file:"MatrixTransposeDemo.java",description:"Rectangular dimension flipping (M x N to N x M) and in-place transpose for N x N square matrices without extra memory.",code:ce,highlights:[26,28,29,44,46,47,48]},{id:"symmetric-matrix",title:"4. Symmetric Matrix Test",file:"SymmetricMatrixCheckDemo.java",description:"Efficient verification of symmetric (A == A^T) and skew-symmetric (A^T == -A) matrices with early termination on mismatch.",code:de,highlights:[24,30,36,44,46,56,57]}];return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 md:px-6 lg:px-8 space-y-12",children:[e.jsx("style",{children:`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"2D Array Concepts"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight",children:"Matrix Addition & Subtraction"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Performing element-wise matrix arithmetic ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"C[i][j] = A[i][j] ± B[i][j]"})," on matching matrix dimensions."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Concept Overview: The Dimension Compatibility Rule"]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed",children:[e.jsxs("p",{children:["To perform Matrix Addition or Subtraction in Java, ",e.jsx("strong",{children:"both matrices must have identical dimensions"})," ($R \\times C$)."]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm text-slate-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Addition:"})," ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"C[i][j] = A[i][j] + B[i][j]"})," for all $i \\in [0, R-1]$ and $j \\in [0, C-1]$."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Subtraction:"})," ",e.jsx("code",{className:"text-sky-400 font-mono",children:"C[i][j] = A[i][j] - B[i][j]"})," for all $i \\in [0, R-1]$ and $j \\in [0, C-1]$."]})]}),e.jsxs("div",{className:"p-4 bg-slate-950/60 rounded-xl border-l-4 border-sky-500 text-slate-300",children:[e.jsx("p",{className:"font-semibold text-sky-300 mb-1",children:"Classroom Scenario (Barrackpore Center):"}),e.jsx("p",{className:"text-sm",children:"Sukanta Hui combines Swadeep's Term 1 exam scores (Matrix A) and Term 2 exam scores (Matrix B) for 2 students across 3 subjects. Since both term reports have 2 rows and 3 columns, student scores add up cell-by-cell into Total Scores (Matrix C)!"})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Interactive Dual-Matrix Operations Laboratory"]}),e.jsx(pe,{})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-amber-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Technical Breakdown: Nested Loop Execution Pattern"]}),e.jsxs("div",{className:"bg-slate-950/60 p-6 rounded-xl border border-slate-800 space-y-4 text-slate-300",children:[e.jsx("p",{className:"font-semibold text-sky-300 text-sm",children:"Java Nested Loop Implementation for Matrix Addition:"}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 space-y-1",children:[e.jsx("div",{children:"int[][] c = new int[rows][cols]; // Resultant matrix"}),e.jsx("div",{className:"pt-2",children:"for (int i = 0; i < rows; i++) {"}),e.jsx("div",{className:"pl-4",children:"for (int j = 0; j < cols; j++) {"}),e.jsx("div",{className:"pl-8 text-emerald-400 font-bold",children:"c[i][j] = a[i][j] + b[i][j]; // Element-wise sum"}),e.jsx("div",{className:"pl-4",children:"}"}),e.jsx("div",{children:"}"})]}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-1.5 text-xs text-slate-400",children:[e.jsxs("li",{children:["Resultant matrix ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"c"})," must be instantiated with dimensions ",e.jsx("code",{className:"text-amber-300 font-mono",children:"new int[rows][cols]"}),"."]}),e.jsxs("li",{children:["Both matrices ",e.jsx("code",{className:"text-sky-300 font-mono",children:"a"})," and ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"b"})," are accessed using the same loop indices ",e.jsx("code",{className:"text-amber-300 font-mono",children:"[i][j]"}),"."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Code Studio: Matrix Arithmetic & Transpose"]}),e.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Explore 4 practical BlueJ-compatible Java programs covering matrix addition, scalar operations, matrix transposition, and symmetry testing."})]}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"4 ICSE Examples"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:t.map((s,c)=>e.jsxs("button",{onClick:()=>p(c),className:x("p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between",n===c?"bg-emerald-500/10 border-emerald-500/40 text-white shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/30":"bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 mb-1",children:s.title}),e.jsx("div",{className:"font-mono text-[11px] text-slate-400 truncate",children:s.file})]},s.id))}),e.jsxs("div",{className:"p-4 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"font-semibold text-emerald-300 text-sm",children:t[n].title}),e.jsx("span",{className:"font-mono text-xs text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-800/50",children:t[n].file})]}),e.jsx("p",{className:"text-slate-400 text-xs leading-relaxed",children:t[n].description})]}),e.jsx(v,{fileModule:t[n].code,title:t[n].file,highlightLines:t[n].highlights})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-all duration-300",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & ICSE Board Exam Rules"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-rose-300 mb-2",children:"Common Board Exam Pitfall"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Attempting matrix addition on matrices of unequal dimensions (e.g., Matrix A is 2x3 and Matrix B is 3x2). This causes an immediate ",e.jsx("code",{className:"text-rose-300 font-mono",children:"ArrayIndexOutOfBoundsException"})," during loop execution!"]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsx("h3",{className:"font-semibold text-emerald-300 mb-2",children:"ICSE Best Practice"}),e.jsxs("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Always verify that ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"a.length == b.length"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"a[0].length == b[0].length"})," before running matrix addition or subtraction loops."]})]})]})]}),e.jsxs("section",{className:"space-y-5 bg-sky-950/40 p-6 md:p-8 rounded-2xl border border-sky-800/60 shadow-lg",children:[e.jsxs("h3",{className:"text-lg font-semibold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"💭"})," Think About This..."]}),e.jsxs("ul",{className:"space-y-2 text-sky-200 text-sm",children:[e.jsx("li",{children:"• Is matrix addition commutative? That is, does $A + B == B + A$? (Yes!)"}),e.jsx("li",{children:"• Is matrix subtraction commutative? Does $A - B == B - A$? (No, $A - B == -(B - A)$!)"})]})]}),e.jsx("section",{className:"space-y-5",children:e.jsx(A,{title:"Matrix Addition & Subtraction FAQs",questions:ue})}),e.jsx("section",{className:"space-y-5",children:e.jsx(N,{content:me,title:"Module 003_001 Topic 4: Matrix Addition and Subtraction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic4_note.txt"})}),e.jsx("section",{className:"space-y-5",children:e.jsx(I,{note:"In Section B matrix programs, always instantiate the third result matrix C with the same dimensions as A and B before entering the nested loops! — Sukanta Hui"})})]})},Se=Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"}));export{fe as T,be as a,je as b,we as c,Se as d};
