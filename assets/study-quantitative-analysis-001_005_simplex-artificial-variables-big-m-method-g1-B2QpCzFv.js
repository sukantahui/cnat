import{b as n,j as e,a9 as y}from"./vendor-react-core-ChRuzK86.js";import{F as H,P as O,T as B}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const q=[{question:"What is the initial simplex tableau?",shortAnswer:"A table representing the LP problem in standard form, used as the starting point for the Simplex Method.",explanation:"The tableau organizes all coefficients of constraints and the objective function into a matrix format that enables row operations.",hint:"Starting point for Simplex iterations.",level:"basic",codeExample:"Tableau with B, variable columns, and RHS"},{question:"What are the parts of a simplex tableau?",shortAnswer:"Basic variables column, variable columns, RHS column, and objective row.",explanation:"The tableau has: B (basic variables), columns for each variable, RHS (right-hand side), and the Z row (objective function).",hint:"B, variables, RHS, Z row.",level:"basic",codeExample:"B | x | y | s₁ | s₂ | RHS"},{question:"What are basic variables in the initial tableau?",shortAnswer:"Slack variables (and artificial variables if used) that form the initial basic feasible solution.",explanation:"In the initial tableau, basic variables are the slack variables (for ≤ constraints) and artificial variables (for ≥ and = constraints).",hint:"Initial basic variables.",level:"intermediate",codeExample:"s₁, s₂ (slack variables)"},{question:"How do you write the Z row in the initial tableau?",shortAnswer:"For maximization, use negative coefficients of the objective function.",explanation:"The Z row is written as Z - c₁x₁ - c₂x₂ = 0, so the coefficients are -c₁, -c₂, ...",hint:"Negative coefficients for maximization.",level:"intermediate",codeExample:"Z row: [-3, -2, 0, 0, 0] for Z = 3x + 2y"},{question:"What do the coefficients in the constraint rows represent?",shortAnswer:"The amount of each variable used in that constraint.",explanation:"Each coefficient shows how much of a variable contributes to the constraint's left-hand side.",hint:"Variable usage coefficients.",level:"basic",codeExample:"Row: [2, 1, 1, 0, 10] → 2x + y + s₁ = 10"},{question:"What is the RHS column in the tableau?",shortAnswer:"The right-hand side values of the constraints.",explanation:"The RHS column contains the b values from the standard form equations a₁x₁ + a₂x₂ + ... = b.",hint:"Right-hand side values.",level:"basic",codeExample:"RHS: 10, 8"},{question:"How do you identify basic variables from the tableau?",shortAnswer:"They have a column with a single 1 and all other entries 0.",explanation:"Basic variables form an identity matrix in the tableau. Each basic variable has a 1 in its row and 0s elsewhere.",hint:"Identity matrix columns.",level:"intermediate",codeExample:"s₁: [1, 0]ᵀ, s₂: [0, 1]ᵀ form identity"},{question:"What is the value of basic variables in the initial tableau?",shortAnswer:"They equal the corresponding RHS values.",explanation:"In the initial tableau, basic variables (slack variables) have values equal to the RHS of their rows.",hint:"Basic variables = RHS values.",level:"intermediate",codeExample:"s₁ = 10, s₂ = 8"},{question:"What is the value of non-basic variables in the initial tableau?",shortAnswer:"Zero.",explanation:"Non-basic variables are set to zero in the initial basic feasible solution.",hint:"Non-basic variables = 0.",level:"intermediate",codeExample:"x = 0, y = 0"},{question:"What is the objective value in the initial tableau?",shortAnswer:"Zero (since all original variables are zero).",explanation:"With all non-basic variables at zero, the objective function value is 0.",hint:"Z = 0 initially.",level:"basic",codeExample:"Z = 0"},{question:"How do you handle artificial variables in the tableau?",shortAnswer:"They become basic variables with a penalty in the Z row.",explanation:"Artificial variables are added for ≥ and = constraints and penalized with M in the objective row.",hint:"Artificials with penalty M.",level:"advanced",codeExample:"Z row: [-4, -3, 0, 0, M, M, 0]"},{question:"What does the identity matrix in the tableau represent?",shortAnswer:"The basic feasible solution.",explanation:"The identity matrix columns correspond to basic variables, showing that each basic variable appears in only one equation.",hint:"Identity = basic variables.",level:"advanced",codeExample:"Columns for s₁ and s₂ form identity matrix"},{question:"Why is the Z row written with negative coefficients?",shortAnswer:"To set up the tableau for the Simplex Method's pivot operations.",explanation:"Writing Z - c₁x₁ - c₂x₂ = 0 allows the Simplex Method to identify entering variables by negative coefficients.",hint:"Negative coefficients for pivot selection.",level:"advanced",codeExample:"Z - 3x - 2y = 0 → [-3, -2, 0, 0, 0]"},{question:"What is the difference between basic and non-basic variables?",shortAnswer:"Basic variables are in the basis (positive values); non-basic variables are zero.",explanation:"Basic variables form the identity matrix and have positive values. Non-basic variables are set to zero.",hint:"In basis vs. not in basis.",level:"intermediate",codeExample:"Basic: s₁, s₂; Non-basic: x, y"},{question:"How many rows does the initial tableau have?",shortAnswer:"One row for each constraint plus one Z row.",explanation:"The tableau has m + 1 rows, where m is the number of constraints.",hint:"Constraints + 1 row.",level:"basic",codeExample:"2 constraints → 3 rows (s₁, s₂, Z)"},{question:"How many columns does the initial tableau have?",shortAnswer:"One column for each variable plus one for RHS.",explanation:"The tableau has n + 1 columns, where n is the number of variables (including slack/artificial).",hint:"Variables + RHS column.",level:"basic",codeExample:"4 variables → 5 columns (x, y, s₁, s₂, RHS)"}],L=`TOPIC 5: INITIAL SIMPLEX TABLEAU\r
================================\r
\r
INTRODUCTION\r
------------\r
The initial simplex tableau is the starting point for the Simplex \r
Method. It organizes the LP problem in standard form into a table \r
that enables row operations.\r
\r
WHAT IS THE INITIAL TABLEAU?\r
---------------------------\r
The initial tableau is a matrix representation of the LP problem:\r
- Rows: constraints + objective function\r
- Columns: variables + RHS\r
- Basic variables: identity matrix columns\r
\r
TABLEAU STRUCTURE\r
-----------------\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │  s₁ │  s₂ │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│ s₁  │  a  │  b  │  1  │  0  │  b₁ │\r
│ s₂  │  c  │  d  │  0  │  1  │  b₂ │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │ -c₁ │ -c₂ │  0  │  0  │  0  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
HOW TO BUILD THE TABLEAU\r
------------------------\r
Step 1: Convert to Standard Form\r
- Maximization objective\r
- Equality constraints\r
- Non-negative variables\r
\r
Step 2: Identify Variables\r
- Decision variables (x, y)\r
- Slack variables (s₁, s₂, ...)\r
- Artificial variables (a₁, a₂, ...)\r
\r
Step 3: Write Constraint Rows\r
- One row per constraint\r
- Coefficients for each variable\r
- RHS value\r
\r
Step 4: Write Z Row\r
- Negative objective coefficients\r
- Zero for slack variables\r
- M for artificial variables (Big-M)\r
\r
EXAMPLE\r
-------\r
Problem: Maximize Z = 3x + 2y\r
Constraints: 2x + y ≤ 10, x + 2y ≤ 8\r
\r
Standard Form:\r
Max Z = 3x + 2y + 0s₁ + 0s₂\r
2x + y + s₁ = 10\r
x + 2y + s₂ = 8\r
\r
Initial Tableau:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│ s₁  │  2  │  1  │  1  │  0  │ 10  │\r
│ s₂  │  1  │  2  │  0  │  1  │  8  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │ -3  │ -2  │  0  │  0  │  0  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
KEY ELEMENTS\r
------------\r
• B: Basic variables (s₁, s₂)\r
• Variable Columns: x, y, s₁, s₂\r
• RHS: 10, 8\r
• Z Row: [-3, -2, 0, 0, 0]\r
\r
INITIAL SOLUTION\r
----------------\r
Basic Variables: s₁ = 10, s₂ = 8\r
Non-Basic Variables: x = 0, y = 0\r
Z = 0\r
\r
COMMON MISTAKES\r
---------------\r
1. Wrong signs in Z row\r
2. Forgetting slack variables\r
3. Incorrect basic variable identification\r
4. Misplacing coefficients\r
\r
BEST PRACTICES\r
--------------\r
1. List variables in consistent order\r
2. Double-check all coefficients\r
3. Verify basic variables form identity matrix\r
4. Check RHS values are non-negative\r
\r
TEACHER'S NOTE\r
--------------\r
The initial tableau is like setting up a chess board - every piece \r
must be placed correctly. Practice building tableaus until it \r
becomes second nature."`,U=()=>{const[d,w]=n.useState("concept"),[v,j]=n.useState({}),[g,N]=n.useState(null),[b,k]=n.useState(null),S=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],Z=[{id:1,title:"Example 1: Basic Simplex Tableau",problem:`Construct the initial simplex tableau for:
Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x, y ≥ 0`,solution:`Initial tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │  s₁ │  s₂ │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  1  │  1  │  0  │ 10  │
│ s₂  │  1  │  2  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -3  │ -2  │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘`,detailedSolution:`Step 1: Convert to standard form
Maximize Z = 3x + 2y + 0s₁ + 0s₂
Subject to:
2x + y + s₁ = 10
x + 2y + s₂ = 8
x, y, s₁, s₂ ≥ 0

Step 2: Identify variables
Decision variables: x, y
Slack variables: s₁, s₂

Step 3: Set up tableau columns
Columns: Basic variables (B), x, y, s₁, s₂, RHS

Step 4: Write constraint rows
Row 1 (s₁): 2x + 1y + 1s₁ + 0s₂ = 10
Row 2 (s₂): 1x + 2y + 0s₁ + 1s₂ = 8

Step 5: Write Z row
Z - 3x - 2y = 0
Z row: [-3, -2, 0, 0, 0]

Step 6: Identify basic variables
Basic variables: s₁ = 10, s₂ = 8`},{id:2,title:"Example 2: Tableau with Minimization",problem:`Construct the initial simplex tableau for:
Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x, y ≥ 0

(Use Big-M Method)`,solution:`Initial tableau with Big-M:
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  1  │  1  │ -1  │  0  │  1  │  0  │  6  │
│ a₂  │  2  │  1  │  0  │ -1  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -4  │ -3  │  0  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘`,detailedSolution:`Step 1: Convert to standard form
Min Z = 4x + 3y → Max Z' = -4x - 3y

Step 2: Add surplus and artificial variables
x + y - s₁ + a₁ = 6
2x + y - s₂ + a₂ = 8

Step 3: Objective with Big-M
Max Z' = -4x - 3y - M a₁ - M a₂

Step 4: Set up tableau
Columns: B, x, y, s₁, s₂, a₁, a₂, RHS

Step 5: Constraint rows
Row 1 (a₁): x + y - s₁ + a₁ = 6
Row 2 (a₂): 2x + y - s₂ + a₂ = 8

Step 6: Z row
Z' + 4x + 3y + M a₁ + M a₂ = 0
Z row: [-4, -3, 0, 0, M, M, 0]`},{id:3,title:"Example 3: Tableau with Mixed Constraints",problem:`Construct the initial simplex tableau for:
Maximize Z = 5x + 7y
Subject to:
3x + 2y ≤ 18
2x + 4y ≥ 20
x + 3y = 15
x, y ≥ 0`,solution:`Initial tableau with Big-M:
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  3  │  2  │  1  │  0  │  0  │  0  │ 18  │
│ a₁  │  2  │  4  │  0  │ -1  │  1  │  0  │ 20  │
│ a₂  │  1  │  3  │  0  │  0  │  0  │  1  │ 15  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -5  │ -7  │  0  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘`,detailedSolution:`Step 1: Identify constraint types
- 3x + 2y ≤ 18 → slack (s₁)
- 2x + 4y ≥ 20 → surplus + artificial (s₂, a₁)
- x + 3y = 15 → artificial (a₂)

Step 2: Convert to standard form
3x + 2y + s₁ = 18
2x + 4y - s₂ + a₁ = 20
x + 3y + a₂ = 15

Step 3: Objective with Big-M
Max Z = 5x + 7y - M a₁ - M a₂

Step 4: Set up tableau
Basic variables: s₁, a₁, a₂

Step 5: Z row
Z - 5x - 7y + M a₁ + M a₂ = 0
Z row: [-5, -7, 0, 0, M, M, 0]`},{id:4,title:"Example 4: Real-World Tableau Construction",problem:`A factory produces chairs (x) and tables (y).
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120 (Labor)
3x + 2y ≤ 90 (Wood)
x ≥ 0, y ≥ 0

Construct the initial simplex tableau.`,solution:`Initial tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  3  │  1  │  0  │ 120 │
│ s₂  │  3  │  2  │  0  │  1  │  90 │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -40 │ -50 │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘`,detailedSolution:`Step 1: Convert to standard form
Maximize Z = 40x + 50y + 0s₁ + 0s₂
Subject to:
2x + 3y + s₁ = 120
3x + 2y + s₂ = 90
x, y, s₁, s₂ ≥ 0

Step 2: Identify variables
Decision variables: x (chairs), y (tables)
Slack variables: s₁ (labor slack), s₂ (wood slack)

Step 3: Set up tableau
Columns: B, x, y, s₁, s₂, RHS

Step 4: Constraint rows
Row 1 (s₁): 2x + 3y + 1s₁ + 0s₂ = 120
Row 2 (s₂): 3x + 2y + 0s₁ + 1s₂ = 90

Step 5: Z row
Z - 40x - 50y = 0
Z row: [-40, -50, 0, 0, 0]

Step 6: Initial basic variables
s₁ = 120, s₂ = 90
Z = 0`}],E=[{id:1,title:"Construct Tableau",problem:`Construct the initial simplex tableau for:
Maximize Z = 2x + 3y
Subject to:
4x + y ≤ 12
x + 3y ≤ 9
x, y ≥ 0`,hint:"Add slack variables and set up the tableau with basic variables.",solution:`Tableau:
B | x | y | s₁ | s₂ | RHS
s₁| 4 | 1 | 1 | 0 | 12
s₂| 1 | 3 | 0 | 1 | 9
Z |-2 |-3 | 0 | 0 | 0`},{id:2,title:"Tableau with Minimization",problem:`Construct the initial simplex tableau (Big-M) for:
Minimize Z = 5x + 4y
Subject to:
x + 2y ≥ 10
3x + y ≥ 12
x, y ≥ 0`,hint:"Convert to maximization, add surplus and artificial variables.",solution:`Tableau with Big-M:
B | x | y | s₁ | s₂ | a₁ | a₂ | RHS
a₁| 1 | 2 |-1 | 0 | 1 | 0 | 10
a₂| 3 | 1 | 0 |-1 | 0 | 1 | 12
Z |-5 |-4 | 0 | 0 | M | M | 0`},{id:3,title:"Tableau with Mixed Constraints",problem:`Construct the initial simplex tableau for:
Maximize Z = 6x + 8y
Subject to:
2x + 3y ≤ 24
x + 5y ≥ 15
x + 2y = 10
x, y ≥ 0`,hint:"Use slack for ≤, surplus+artificial for ≥, artificial for =.",solution:`Tableau with Big-M:
B | x | y | s₁ | s₂ | a₁ | a₂ | RHS
s₁| 2 | 3 | 1 | 0 | 0 | 0 | 24
a₁| 1 | 5 | 0 |-1 | 1 | 0 | 15
a₂| 1 | 2 | 0 | 0 | 0 | 1 | 10
Z |-6 |-8 | 0 | 0 | M | M | 0`}],T=t=>{j(c=>({...c,[t]:!c[t]}))},R=()=>{const[t,c]=n.useState(2),[i,M]=n.useState(1),[x,I]=n.useState(10),[u,C]=n.useState(1),[p,s]=n.useState(2),[a,r]=n.useState(8),[l,o]=n.useState(3),[h,A]=n.useState(2);return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Tableau Builder"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Constraint 1: ",t,"x + ",i,"y ≤ ",x]}),e.jsx("input",{type:"range",min:"1",max:"10",value:t,onChange:f=>c(Number(f.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Constraint 2: ",u,"x + ",p,"y ≤ ",a]}),e.jsx("input",{type:"range",min:"1",max:"10",value:u,onChange:f=>C(Number(f.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Objective: Z = ",l,"x + ",h,"y"]}),e.jsx("input",{type:"range",min:"1",max:"10",value:l,onChange:f=>o(Number(f.target.value)),className:"w-full"}),e.jsx("input",{type:"range",min:"1",max:"10",value:h,onChange:f=>A(Number(f.target.value)),className:"w-full"})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 overflow-x-auto",children:[e.jsx("h5",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Initial Simplex Tableau"}),e.jsxs("table",{className:"w-full text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-gray-600 dark:text-gray-400",children:[e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"B"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"x"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"y"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"s₁"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"s₂"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"RHS"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:"s₁"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:t}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:i}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"1"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:x})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:"s₂"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:u}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:p}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"1"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:a})]}),e.jsxs("tr",{className:"bg-yellow-50 dark:bg-yellow-900/20",children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:"Z"}),e.jsxs("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:["-",l]}),e.jsxs("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:["-",h]}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"}),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"})]})]})]})]}),e.jsxs("div",{className:"mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-xs text-gray-600 dark:text-gray-400",children:["Basic variables: s₁ = ",x,", s₂ = ",a,", Z = 0"]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Initial Simplex Tableau"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to construct the initial simplex tableau, the starting point for the Simplex Method algorithm."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:S.map(t=>e.jsx("button",{onClick:()=>w(t.id),className:y("px-6 py-2 rounded-lg font-medium transition-all duration-300",d===t.id?"bg-purple-600 text-white shadow-lg shadow-purple-200 dark:shadow-purple-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[d==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Initial Simplex Tableau?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The initial simplex tableau is a structured table that represents the LP problem in standard form. It organizes all coefficients of the constraints and objective function into a matrix format that can be manipulated through row operations. The tableau is the starting point for the Simplex Method iterations."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Tableau Structure"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Columns for each variable"}),e.jsx("li",{children:"Rows for each constraint"}),e.jsx("li",{children:"Basic variables column (B)"}),e.jsx("li",{children:"Right-hand side (RHS) column"}),e.jsx("li",{children:"Objective function row (Z)"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Organizes the problem systematically"}),e.jsx("li",{children:"Enables row operations"}),e.jsx("li",{children:"Shows initial basic feasible solution"}),e.jsx("li",{children:"Foundation for all iterations"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Build the Initial Tableau"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📝"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Convert to standard form"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify basic variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📊"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Write constraint rows"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"💰"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Write Z row"})]})]})]}),e.jsx(R,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Tableau Layout Guide"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gray-100 dark:bg-gray-700",children:[e.jsx("th",{className:"px-4 py-2 border dark:border-gray-600 text-left",children:"Part"}),e.jsx("th",{className:"px-4 py-2 border dark:border-gray-600 text-left",children:"Description"}),e.jsx("th",{className:"px-4 py-2 border dark:border-gray-600 text-left",children:"Example"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-medium",children:"B Column"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600",children:"Basic variables (initial: slack/artificial)"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-mono",children:"s₁, s₂"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-medium",children:"Variable Columns"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600",children:"Coefficients for each variable"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-mono",children:"x, y, s₁, s₂"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-medium",children:"RHS Column"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600",children:"Right-hand side values"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-mono",children:"10, 8"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-medium",children:"Z Row"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600",children:"Objective coefficients (negative for max)"}),e.jsx("td",{className:"px-4 py-2 border dark:border-gray-600 font-mono",children:"-3, -2, 0, 0, 0"})]})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Building Tableaus"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"List variables in consistent order"}),e.jsx("li",{children:"Use clear notation for basic variables"}),e.jsx("li",{children:"Double-check all coefficients"}),e.jsx("li",{children:"Verify Z row signs (negative for max)"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Wrong signs in Z row"}),e.jsx("li",{children:"Forgetting slack variables"}),e.jsx("li",{children:"Incorrect basic variable identification"}),e.jsx("li",{children:"Misplacing coefficients"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Problem in standard form"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All variables identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Basic variables correct"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Constraint rows complete"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Z row correct signs"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Initial solution feasible"})]})]})]})]}),d==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:Z.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Initial Tableau"}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>T(t.id),className:"px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300",children:v[t.id]?"Hide Construction Steps":"Show Construction Steps"})}),v[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Construction Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),d==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:E.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>N(g===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:g===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>k(b===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:b===t.id?"Hide Hint":"Show Hint"})]}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),g===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-800",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"💡 Tips for Building Tableaus"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Be systematic:"})," Follow the steps in order"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check signs:"})," Z row uses negative coefficients for maximization"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Verify basic variables:"})," They should form an identity matrix"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Double-check RHS:"})," All values should be non-negative"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(H,{title:"Initial Simplex Tableau FAQs",questions:q})}),e.jsx("div",{className:"mt-8",children:e.jsx(O,{content:L,title:"Initial Simplex Tableau",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic5_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(B,{note:"The initial simplex tableau is where the Simplex Method truly begins. I tell my students that constructing the tableau is like setting up a chess board - you need to place every piece correctly before you can start playing. The key is to be meticulous: one wrong coefficient or sign can lead to incorrect results. I encourage students to practice building tableaus until they can do it quickly and accurately."})})]})})},ne=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),V=[{question:"What is the entering variable in the Simplex Method?",shortAnswer:"The non-basic variable that enters the basis to improve the objective value.",explanation:"The entering variable is chosen based on the most negative coefficient in the Z row (for maximization). It will increase the objective value.",hint:"Variable that enters the basis.",level:"intermediate",codeExample:"Z row: [-3, -2, 0, 0] → x enters (most negative: -3)"},{question:"What is the leaving variable in the Simplex Method?",shortAnswer:"The basic variable that leaves the basis to maintain feasibility.",explanation:"The leaving variable is chosen using the minimum ratio test. It ensures the solution remains feasible after the pivot operation.",hint:"Variable that leaves the basis.",level:"intermediate",codeExample:"Min ratio: 10/2=5, 8/1=8 → s₁ leaves (min ratio: 5)"},{question:"How do you choose the entering variable?",shortAnswer:"Choose the variable with the most negative coefficient in the Z row (for maximization).",explanation:"The most negative coefficient indicates the greatest potential improvement in the objective function per unit increase.",hint:"Most negative Z coefficient.",level:"basic",codeExample:"Z row: [-5, -3, 0, 0] → x enters (-5 is most negative)"},{question:"How do you choose the leaving variable?",shortAnswer:"Use the minimum ratio test: RHS / coefficient in entering column, choose smallest positive ratio.",explanation:"For each row with a positive coefficient in the entering column, compute RHS/coefficient. The row with the smallest ratio leaves the basis.",hint:"Minimum ratio test.",level:"intermediate",codeExample:"Row 1: 10/2=5, Row 2: 8/1=8 → Row 1 leaves"},{question:"What is the pivot element?",shortAnswer:"The intersection of the entering column and leaving row.",explanation:"The pivot element is used in row operations to transform the tableau. It must be positive.",hint:"Intersection of entering column and leaving row.",level:"intermediate",codeExample:"If x enters and s₁ leaves, pivot = coefficient in s₁ row, x column"},{question:"What happens if there is a tie in the ratio test?",shortAnswer:"Either row can be chosen (tie-breaking rule needed).",explanation:"Ties may lead to degeneracy. Use a consistent rule like choosing the first row or using Bland's rule.",hint:"Tie-breaking needed.",level:"advanced",codeExample:"Row 1: 10/2=5, Row 2: 20/4=5 → tie"},{question:"What if all coefficients in the entering column are negative?",shortAnswer:"The problem is unbounded (no finite optimal solution).",explanation:"If all coefficients are negative, the entering variable can increase indefinitely without violating constraints, leading to an unbounded solution.",hint:"All negative → unbounded.",level:"advanced",codeExample:"Entering column: [-2, -3, -1] → unbounded"},{question:"What if there are no negative coefficients in the Z row?",shortAnswer:"The current solution is optimal.",explanation:"For maximization, if all Z row coefficients are ≥ 0, the current basic feasible solution is optimal.",hint:"No negatives → optimal.",level:"intermediate",codeExample:"Z row: [0, 2, 3, 0] → optimal"},{question:"What is the ratio test used for?",shortAnswer:"To determine which variable leaves the basis.",explanation:"The ratio test ensures that the new solution remains feasible by finding the tightest constraint on the entering variable.",hint:"Determines leaving variable.",level:"intermediate",codeExample:"RHS / coefficient in entering column"},{question:"Why must the pivot element be positive?",shortAnswer:"To maintain feasibility of the basic solution.",explanation:"A positive pivot ensures that the ratio test gives a valid leaving variable and the new solution remains non-negative.",hint:"Positive for feasibility.",level:"advanced",codeExample:"Pivot = 2 (positive) → valid"},{question:"What is the difference between entering and leaving variables?",shortAnswer:"Entering goes from non-basic to basic; leaving goes from basic to non-basic.",explanation:"Entering variable increases from 0 to positive; leaving variable decreases from positive to 0.",hint:"Non-basic → basic vs. basic → non-basic.",level:"intermediate",codeExample:"x enters (non-basic → basic), s₁ leaves (basic → non-basic)"},{question:"How does the entering variable affect the objective value?",shortAnswer:"It increases the objective value (for maximization).",explanation:"The entering variable has a negative coefficient in the Z row, so increasing it improves (increases) the objective value.",hint:"Improves Z value.",level:"intermediate",codeExample:"x coefficient: -3 → increasing x by 1 increases Z by 3"},{question:"What is Bland's rule?",shortAnswer:"A tie-breaking rule that chooses the smallest index variable.",explanation:"Bland's rule prevents cycling in degenerate cases by always choosing the smallest-index entering and leaving variable.",hint:"Smallest index tie-breaking.",level:"advanced",codeExample:"Among ties, choose variable with smallest index"},{question:"What is degeneracy in the Simplex Method?",shortAnswer:"A situation where a basic variable has value 0.",explanation:"Degeneracy occurs when the ratio test gives a tie or a basic variable becomes zero. It can cause cycling in the Simplex Method.",hint:"Basic variable = 0.",level:"advanced",codeExample:"s₁ = 0 at optimal → degenerate"},{question:"How do you choose the entering variable in minimization?",shortAnswer:"Choose the variable with the most positive coefficient in the Z row.",explanation:"For minimization, we want to reduce the objective value. The most positive coefficient indicates the greatest potential reduction.",hint:"Most positive for minimization.",level:"advanced",codeExample:"Z row: [3, 2, 0, 0] → x enters (3 is most positive)"},{question:"What is the role of the pivot operation?",shortAnswer:"To transform the tableau and exchange the entering and leaving variables.",explanation:"The pivot operation uses row operations to make the pivot element 1 and all other entries in the pivot column 0.",hint:"Exchange variables via row operations.",level:"advanced",codeExample:"Make pivot = 1, column = identity"},{question:"Can a variable enter and leave in the same iteration?",shortAnswer:"No, a variable cannot both enter and leave in the same iteration.",explanation:"The entering variable becomes basic and the leaving variable becomes non-basic. They exchange places.",hint:"Exchange, not both.",level:"intermediate",codeExample:"x enters, s₁ leaves (exchange)"}],D=`TOPIC 6: ENTERING AND LEAVING VARIABLES\r
=======================================\r
\r
INTRODUCTION\r
------------\r
In each iteration of the Simplex Method, one non-basic variable \r
enters the basis and one basic variable leaves. This exchange \r
improves the objective value while maintaining feasibility.\r
\r
ENTERING VARIABLE\r
-----------------\r
The entering variable is chosen from the Z row:\r
- Maximization: most negative coefficient\r
- Minimization: most positive coefficient\r
\r
Why: It gives the greatest improvement in Z per unit.\r
\r
LEAVING VARIABLE\r
----------------\r
The leaving variable is chosen using the ratio test:\r
1. For each row with positive coefficient in entering column:\r
   Ratio = RHS / coefficient\r
2. Choose the row with the smallest positive ratio\r
\r
Why: It ensures the solution remains feasible.\r
\r
THE RATIO TEST\r
--------------\r
Purpose: Determines which constraint limits the entering variable.\r
\r
Steps:\r
1. Identify entering column\r
2. For each row with coefficient > 0:\r
   Ratio = RHS / coefficient\r
3. Select row with minimum ratio\r
\r
PIVOT ELEMENT\r
-------------\r
The pivot element is:\r
- Located at intersection of entering column and leaving row\r
- Must be positive\r
- Used in row operations to transform the tableau\r
\r
EXAMPLE\r
-------\r
Tableau:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│ s₁  │  2  │  1  │  1  │  0  │ 10  │\r
│ s₂  │  1  │  2  │  0  │  1  │  8  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │ -3  │ -2  │  0  │  0  │  0  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
Entering Variable:\r
Z row: [-3, -2, 0, 0]\r
Most negative: -3 → x enters\r
\r
Leaving Variable:\r
Ratio test:\r
s₁: 10/2 = 5\r
s₂: 8/1 = 8\r
Minimum: 5 → s₁ leaves\r
\r
Pivot Element: 2 (s₁ row, x column)\r
\r
SPECIAL CASES\r
-------------\r
1. Tie in Ratio Test:\r
   - Either row can leave\r
   - Use tie-breaking rule\r
   - May lead to degeneracy\r
\r
2. All Negative Coefficients:\r
   - Problem is unbounded\r
   - No finite optimal solution\r
\r
3. No Negative Coefficients:\r
   - Optimal solution reached\r
   - Stop the algorithm\r
\r
COMMON MISTAKES\r
---------------\r
1. Choosing wrong sign for entering variable\r
2. Using negative denominators in ratio test\r
3. Ignoring ties in ratio test\r
4. Forgetting to check optimality first\r
\r
BEST PRACTICES\r
--------------\r
1. Always check Z row first\r
2. Use exact fractions for ratios\r
3. Handle ties consistently\r
4. Verify pivot element is positive\r
\r
TEACHER'S NOTE\r
--------------\r
Selecting entering and leaving variables is the heart of each \r
Simplex iteration. The rules are clear: most negative Z coefficient \r
enters, minimum ratio test determines who leaves. Be systematic \r
and careful with the ratio test."`,_=()=>{const[d,w]=n.useState("concept"),[v,j]=n.useState({}),[g,N]=n.useState(null),[b,k]=n.useState(null),S=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],Z=[{id:1,title:"Example 1: Basic Entering and Leaving Variables",problem:`Given the tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  1  │  1  │  0  │ 10  │
│ s₂  │  1  │  2  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -3  │ -2  │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Identify the entering and leaving variables.`,solution:`Entering variable: x (most negative Z row: -3)
Leaving variable: s₂ (minimum ratio: 8/1 = 8)`,detailedSolution:`Step 1: Identify entering variable
Look at the Z row for the most negative coefficient
Z row: [-3, -2, 0, 0, 0]
Most negative: -3 (column x)
Entering variable: x

Step 2: Identify leaving variable
Use ratio test: RHS / coefficient in entering column
For s₁: 10/2 = 5
For s₂: 8/1 = 8
Minimum ratio: 5 (row s₁)
Leaving variable: s₁

Step 3: Verify
Entering: x (improves Z by 3 per unit)
Leaving: s₁ (will become non-basic)
Pivot element: 2 (intersection of x column and s₁ row)`},{id:2,title:"Example 2: Multiple Entering Candidates",problem:`Given the tableau with Z row: [-5, -3, 0, 0, 0]
and constraints:
Row 1: 3, 1, 1, 0, 12
Row 2: 2, 4, 0, 1, 16

Identify the entering and leaving variables.`,solution:`Entering variable: x (most negative: -5)
Leaving variable: s₁ (minimum ratio: 12/3 = 4)`,detailedSolution:`Step 1: Identify entering variable
Z row coefficients: [-5, -3, 0, 0, 0]
Most negative: -5 (column x)
Entering variable: x

Step 2: Identify leaving variable
Ratio test:
Row 1 (s₁): 12/3 = 4
Row 2 (s₂): 16/2 = 8
Minimum ratio: 4 (row s₁)
Leaving variable: s₁

Step 3: Check
If x enters, Z increases by 5 per unit
s₁ leaves (becomes 0) when x reaches 4`},{id:3,title:"Example 3: Tie in Ratio Test",problem:`Given the tableau with constraints:
Row 1: 2, 1, 1, 0, 10
Row 2: 4, 2, 0, 1, 20
Z row: [-6, -4, 0, 0, 0]

Identify the entering and leaving variables.`,solution:`Entering variable: x (most negative: -6)
Leaving variable: s₁ (ratio test: 10/2 = 5, 20/4 = 5 → tie)`,detailedSolution:`Step 1: Identify entering variable
Z row: [-6, -4, 0, 0, 0]
Most negative: -6 (column x)
Entering variable: x

Step 2: Identify leaving variable
Ratio test:
Row 1 (s₁): 10/2 = 5
Row 2 (s₂): 20/4 = 5
Tie! Both give ratio 5

Step 3: Handle tie
Either row can leave (tie-breaking rule)
Choose s₁ (first row) to leave
Leaving variable: s₁

Step 4: Note
Ties may lead to degeneracy
Pivot element: 2`},{id:4,title:"Example 4: Real-World Simplex Iteration",problem:`A factory produces chairs (x) and tables (y). Current tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  3  │  1  │  0  │ 120 │
│ s₂  │  3  │  2  │  0  │  1  │ 90  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -40 │ -50 │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Identify the entering and leaving variables.`,solution:`Entering variable: y (most negative: -50)
Leaving variable: s₂ (minimum ratio: 90/2 = 45)`,detailedSolution:`Step 1: Entering variable
Z row: [-40, -50, 0, 0, 0]
Most negative: -50 (column y)
Entering: y (tables)

Step 2: Leaving variable
Ratio test:
Row 1 (s₁): 120/3 = 40
Row 2 (s₂): 90/2 = 45
Minimum ratio: 40 (row s₁)
Leaving: s₁

Step 3: Interpret
Producing tables increases profit by ₹50/unit
Labor (s₁) is the limiting factor
Will produce tables until labor is fully used`}],E=[{id:1,title:"Find Entering Variable",problem:`Z row: [-4, -6, 0, 0, 0]
Which variable enters the basis?`,hint:"Look for the most negative coefficient in the Z row.",solution:"y enters (coefficient -6 is most negative)"},{id:2,title:"Find Leaving Variable",problem:`Constraints:
Row 1: 2, 3, 1, 0, 18
Row 2: 4, 1, 0, 1, 12
Entering variable: x
Which variable leaves?`,hint:"Use the ratio test: RHS / coefficient of entering variable.",solution:"Row 1: 18/2 = 9, Row 2: 12/4 = 3 → s₂ leaves"},{id:3,title:"Complete Selection",problem:`Tableau:
B | x | y | s₁ | s₂ | RHS
s₁| 1 | 2 | 1 | 0 | 8
s₂| 3 | 1 | 0 | 1 | 6
Z |-2 |-5 | 0 | 0 | 0

Identify entering and leaving variables.`,hint:"Find most negative Z coefficient, then use ratio test.",solution:"Entering: y (-5), Leaving: s₁ (8/2=4, 6/1=6 → min 4)"}],T=t=>{j(c=>({...c,[t]:!c[t]}))},R=()=>{const[t,c]=n.useState({rows:[{basic:"s₁",coefficients:[2,1,1,0],rhs:10},{basic:"s₂",coefficients:[1,2,0,1],rhs:8}],zRow:[-3,-2,0,0,0]}),[i,M]=n.useState(null),[x,I]=n.useState(null),u=()=>{const a=t.zRow;let r=0,l=-1;for(let o=0;o<a.length-1;o++)a[o]<r&&(r=a[o],l=o);return l},C=a=>{if(a===-1)return-1;let r=1/0,l=-1;for(let o=0;o<t.rows.length;o++){const h=t.rows[o].coefficients[a];if(h>0){const A=t.rows[o].rhs/h;A<r&&(r=A,l=o)}}return l},p=()=>{const a=u(),r=C(a);M(a),I(r)},s=["x","y","s₁","s₂"];return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Variable Selector"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-gray-600 dark:text-gray-400",children:[e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"B"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"x"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"y"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"s₁"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"s₂"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"RHS"})]})}),e.jsxs("tbody",{children:[t.rows.map((a,r)=>e.jsxs("tr",{className:x===r?"bg-red-100 dark:bg-red-900/30":"",children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:a.basic}),a.coefficients.map((l,o)=>e.jsx("td",{className:y("px-2 py-1 border dark:border-gray-600 text-center",i===o&&"bg-green-100 dark:bg-green-900/30 font-bold"),children:l},o)),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:a.rhs})]},r)),e.jsxs("tr",{className:"bg-yellow-50 dark:bg-yellow-900/20",children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:"Z"}),t.zRow.map((a,r)=>e.jsx("td",{className:y("px-2 py-1 border dark:border-gray-600 text-center",i===r&&"bg-green-100 dark:bg-green-900/30 font-bold"),children:a},r)),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"})]})]})]})}),e.jsx("button",{onClick:p,className:"mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 w-full",children:"Find Entering & Leaving Variables"})]}),e.jsxs("div",{children:[i!==null&&i!==-1&&e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 mb-3",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400",children:"Entering Variable"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-bold",children:s[i]})," ","will enter the basis (most negative Z coefficient)"]})]}),x!==null&&x!==-1&&e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 mb-3",children:[e.jsx("h5",{className:"font-semibold text-red-700 dark:text-red-400",children:"Leaving Variable"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-bold",children:t.rows[x].basic})," ","will leave the basis (minimum ratio test)"]})]}),i!==null&&i!==-1&&x!==null&&x!==-1&&e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h5",{className:"font-semibold text-purple-700 dark:text-purple-400",children:"Pivot Information"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Pivot Element: ",t.rows[x].coefficients[i]]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Pivot Row: ",t.rows[x].basic]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Pivot Column: ",s[i]]})]}),i===-1&&e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:"No negative coefficients in Z row. Optimal solution reached!"})})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Entering and Leaving Variables"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to identify which variable enters the basis and which leaves during each iteration of the Simplex Method."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:S.map(t=>e.jsx("button",{onClick:()=>w(t.id),className:y("px-6 py-2 rounded-lg font-medium transition-all duration-300",d===t.id?"bg-cyan-600 text-white shadow-lg shadow-cyan-200 dark:shadow-cyan-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[d==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Entering and Leaving Variables?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"In each iteration of the Simplex Method, one non-basic variable enters the basis (entering variable) and one basic variable leaves the basis (leaving variable). This exchange improves the objective function value while maintaining feasibility. The entering variable is chosen based on the most negative coefficient in the Z row, and the leaving variable is chosen using the minimum ratio test."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Entering variable: non-basic variable that enters the basis"}),e.jsx("li",{children:"Leaving variable: basic variable that leaves the basis"}),e.jsx("li",{children:"Pivot element: intersection of entering column and leaving row"}),e.jsx("li",{children:"Exchange improves Z while maintaining feasibility"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Drives the Simplex iteration"}),e.jsx("li",{children:"Improves objective value"}),e.jsx("li",{children:"Maintains feasibility"}),e.jsx("li",{children:"Moves to adjacent corner point"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Select Entering and Leaving Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Entering Variable"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Look at the Z row coefficients"}),e.jsxs("li",{children:["Find the ",e.jsx("span",{className:"font-bold",children:"most negative"})," coefficient"]}),e.jsx("li",{children:"Its column is the entering variable"}),e.jsx("li",{children:"For maximization: most negative"}),e.jsx("li",{children:"For minimization: most positive"})]}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["Z row: [-3, -2, 0, 0, 0]",e.jsx("br",{}),"Most negative: -3 → x enters"]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"Leaving Variable"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsxs("li",{children:["Use the ",e.jsx("span",{className:"font-bold",children:"minimum ratio test"})]}),e.jsx("li",{children:"For each row: RHS / coefficient in entering column"}),e.jsxs("li",{children:["Choose the row with the ",e.jsx("span",{className:"font-bold",children:"smallest positive ratio"})]}),e.jsx("li",{children:"Its basic variable leaves the basis"}),e.jsx("li",{children:"Ensure denominator > 0"})]}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["Row 1: 10/2 = 5",e.jsx("br",{}),"Row 2: 8/1 = 8",e.jsx("br",{}),"Min ratio: 5 → s₁ leaves"]})]})]})]}),e.jsx(R,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Selecting Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always check Z row for negative coefficients"}),e.jsx("li",{children:"Use exact fractions for ratio test"}),e.jsx("li",{children:"Handle ties with a consistent rule"}),e.jsx("li",{children:"Verify pivot element is positive"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Choosing wrong sign for entering variable"}),e.jsx("li",{children:"Using negative denominators in ratio test"}),e.jsx("li",{children:"Ignoring ties in ratio test"}),e.jsx("li",{children:"Forgetting to check optimality first"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Z row checked for negative coefficients"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Most negative coefficient identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Ratio test performed correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Minimum positive ratio identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot element is positive"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Feasibility maintained"})]})]})]})]}),d==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:Z.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>T(t.id),className:"px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-all duration-300",children:v[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),v[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),d==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:E.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>N(g===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:g===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>k(b===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:b===t.id?"Hide Hint":"Show Hint"})]}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),g===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-6 border border-cyan-200 dark:border-cyan-800",children:[e.jsx("h4",{className:"font-semibold text-cyan-700 dark:text-cyan-400 mb-2",children:"💡 Tips for Selecting Variables"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Entering variable:"})," Most negative in Z row (maximization)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Leaving variable:"})," Minimum ratio test (RHS / entering column)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check positivity:"})," Only use positive denominators in ratio test"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Handle ties:"})," Use a consistent tie-breaking rule"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(H,{title:"Entering and Leaving Variables FAQs",questions:V})}),e.jsx("div",{className:"mt-8",children:e.jsx(O,{content:D,title:"Entering and Leaving Variables",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic6_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(B,{note:"Selecting entering and leaving variables is the heart of each Simplex iteration. I tell my students that this is like choosing which player to bring onto the field (entering) and which to take off (leaving). The rules are clear: the most negative Z coefficient enters, and the minimum ratio test determines who leaves. The key is to be systematic and careful with the ratio test - one wrong calculation can derail the entire solution."})})]})})},re=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})),$=[{question:"What is a pivot element in the Simplex Method?",shortAnswer:"The element at the intersection of the entering column and leaving row.",explanation:"The pivot element is the key number used to transform the tableau. It must be positive and is used in row operations to exchange variables.",hint:"Intersection of entering column and leaving row.",level:"intermediate",codeExample:"Pivot = 2 at (s₁, x) in the tableau"},{question:"Why must the pivot element be positive?",shortAnswer:"To maintain feasibility of the basic solution.",explanation:"A positive pivot ensures that the ratio test gives a valid leaving variable and the new solution remains non-negative.",hint:"Positive for feasibility.",level:"advanced",codeExample:"Pivot = 2 (positive) → valid"},{question:"How do you find the pivot element?",shortAnswer:"Find entering variable (most negative Z), then leaving variable (min ratio), pivot is at their intersection.",explanation:"Step 1: Entering variable from Z row. Step 2: Leaving variable from ratio test. Step 3: Pivot is coefficient at intersection.",hint:"Entering column + leaving row.",level:"intermediate",codeExample:"Pivot = 2 at row s₁, column x"},{question:"What is the first step in a pivot operation?",shortAnswer:"Divide the pivot row by the pivot element to make it 1.",explanation:"Normalizing the pivot row makes the pivot element 1, which simplifies subsequent row operations.",hint:"Make pivot = 1.",level:"intermediate",codeExample:"Row ÷ pivot → pivot becomes 1"},{question:"What is the second step in a pivot operation?",shortAnswer:"Eliminate the pivot column in all other rows.",explanation:"Use row operations to make all other entries in the pivot column zero, creating an identity column.",hint:"Make pivot column identity.",level:"intermediate",codeExample:"Row = Row - (coeff) × Pivot Row"},{question:"What happens to the Z row during a pivot operation?",shortAnswer:"The Z row is updated using the same row operation.",explanation:"Apply the same elimination operation to the Z row to maintain the relationship between variables and the objective.",hint:"Z row updated too.",level:"advanced",codeExample:"Z = Z - (Z coeff) × Pivot Row"},{question:"What happens to the basic variables after a pivot?",shortAnswer:"The leaving variable is replaced by the entering variable.",explanation:"The entering variable becomes basic and the leaving variable becomes non-basic. This exchange is recorded in the B column.",hint:"Exchange variables.",level:"intermediate",codeExample:"B: s₁ → x (s₁ leaves, x enters)"},{question:"What if the pivot element is zero?",shortAnswer:"The ratio test would not select that row.",explanation:"A zero pivot means the entering variable has no effect on that constraint. The ratio test only considers positive coefficients.",hint:"Zero not used.",level:"advanced",codeExample:"Coefficient = 0 → ignore in ratio test"},{question:"What if the pivot element is negative?",shortAnswer:"It cannot be used as a pivot.",explanation:"A negative pivot would make the basic variable negative, violating feasibility. Only positive pivots are valid.",hint:"Negative not valid.",level:"advanced",codeExample:"Pivot = -2 → invalid"},{question:"What is the role of the pivot element in row operations?",shortAnswer:"It is used to transform the tableau and exchange variables.",explanation:"The pivot element is the focus of row operations that make it 1 and all other entries in its column 0.",hint:"Focus of row operations.",level:"intermediate",codeExample:"Make pivot = 1, column = identity"},{question:"What does a completed pivot operation achieve?",shortAnswer:"A new basic feasible solution with improved objective value.",explanation:"After a pivot operation, the entering variable is in the basis, the leaving variable is out, and the objective value has improved.",hint:"New improved solution.",level:"intermediate",codeExample:"New basic variables: x, s₂; Z increased"},{question:"How many pivot operations are typically needed?",shortAnswer:"Until all Z row coefficients are non-negative (for maximization).",explanation:"The number of pivots depends on the problem size. Each pivot moves to a better corner point until optimality is reached.",hint:"Until optimality.",level:"intermediate",codeExample:"Usually 2-5 pivots for small problems"},{question:"What is the significance of the pivot element's value?",shortAnswer:"It determines how much the entering variable increases.",explanation:"The pivot value determines the step size for the entering variable. A larger pivot means a smaller increase.",hint:"Determines step size.",level:"advanced",codeExample:"Pivot = 2 → x increases by 5"},{question:"Can the pivot element be non-integer?",shortAnswer:"Yes, pivots can be fractional.",explanation:"After row operations, pivot elements can become fractions. The Simplex Method handles fractional values.",hint:"Fractions are fine.",level:"intermediate",codeExample:"Pivot = 0.5 (fractional)"},{question:"What is the relationship between pivot and ratio test?",shortAnswer:"The ratio test determines which row becomes the pivot row.",explanation:"The ratio test finds the leaving variable, which determines the pivot row. The pivot column is determined by the entering variable.",hint:"Ratio test → pivot row.",level:"intermediate",codeExample:"Min ratio → leaving row → pivot row"},{question:"What happens if two rows have the same minimum ratio?",shortAnswer:"Either row can be chosen (tie-breaking).",explanation:"Ties in the ratio test can lead to degeneracy. Use a consistent tie-breaking rule like choosing the first row.",hint:"Tie-breaking needed.",level:"advanced",codeExample:"Both rows give ratio 5 → tie"},{question:"What is the impact of a bad pivot choice?",shortAnswer:"It could lead to cycling or incorrect results.",explanation:"Choosing the wrong pivot (e.g., negative or zero) would violate feasibility. Ties without proper handling could cause cycling.",hint:"Bad pivot = wrong results.",level:"advanced",codeExample:"Choosing negative pivot → infeasible"},{question:"How do you verify a correct pivot operation?",shortAnswer:"Check that the pivot column is an identity column.",explanation:"After the pivot operation, verify that the pivot column has a 1 at the pivot row and 0s everywhere else.",hint:"Check identity column.",level:"intermediate",codeExample:"Pivot column: [0, 1, 0]ᵀ"}],K=`TOPIC 7: PIVOT ELEMENT\r
======================\r
\r
INTRODUCTION\r
------------\r
The pivot element is the key number in the simplex tableau that \r
enables the exchange of entering and leaving variables. It is \r
the focus of row operations in each iteration.\r
\r
WHAT IS A PIVOT ELEMENT?\r
------------------------\r
The pivot element is:\r
- Located at the intersection of the entering column and leaving row\r
- Must be positive\r
- Used to transform the tableau\r
- Enables variable exchange\r
\r
HOW TO FIND THE PIVOT\r
---------------------\r
Step 1: Find entering variable\r
- Look at Z row\r
- Most negative coefficient (maximization)\r
\r
Step 2: Find leaving variable\r
- Use ratio test\r
- Smallest positive RHS/coefficient\r
\r
Step 3: Identify pivot element\r
- Coefficient at intersection of entering column and leaving row\r
\r
PIVOT OPERATION\r
---------------\r
Step 1: Normalize Pivot Row\r
- Divide entire pivot row by pivot element\r
- Pivot becomes 1\r
\r
Step 2: Eliminate Pivot Column\r
- Make all other entries in pivot column zero\r
- Row = Row - (coefficient) × Pivot Row\r
\r
Step 3: Update Z Row\r
- Apply same operation to Z row\r
\r
Step 4: Update Basic Variables\r
- Replace leaving variable with entering variable in B column\r
\r
EXAMPLE\r
-------\r
Tableau:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│ s₁  │  2  │  1  │  1  │  0  │ 10  │\r
│ s₂  │  1  │  2  │  0  │  1  │  8  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │ -3  │ -2  │  0  │  0  │  0  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
Pivot Element:\r
- Entering: x (-3)\r
- Leaving: s₁ (min ratio 5)\r
- Pivot: 2 (s₁, x)\r
\r
After Pivot:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │\r
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
KEY RULES\r
---------\r
1. Pivot must be positive\r
2. Normalize pivot row first\r
3. Eliminate pivot column\r
4. Update Z row\r
5. Update basic variables\r
\r
COMMON MISTAKES\r
---------------\r
1. Using non-positive pivot\r
2. Incorrect row operations\r
3. Forgetting to update Z row\r
4. Not updating basic variables\r
\r
BEST PRACTICES\r
--------------\r
1. Check pivot positivity\r
2. Use exact fractions\r
3. Verify row operations\r
4. Confirm pivot column is identity\r
\r
TEACHER'S NOTE\r
--------------\r
The pivot element is the engine of the Simplex Method. Finding the \r
pivot correctly and performing row operations carefully is essential \r
for success."`,Y=()=>{const[d,w]=n.useState("concept"),[v,j]=n.useState({}),[g,N]=n.useState(null),[b,k]=n.useState(null),S=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],Z=[{id:1,title:"Example 1: Basic Pivot Element",problem:`Given the tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  1  │  1  │  0  │ 10  │
│ s₂  │  1  │  2  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -3  │ -2  │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Identify the pivot element.`,solution:`Entering: x (most negative -3)
Leaving: s₁ (min ratio 10/2=5)
Pivot: 2 (row s₁, column x)`,detailedSolution:`Step 1: Identify entering variable
Z row: [-3, -2, 0, 0]
Most negative: -3 → x enters

Step 2: Identify leaving variable
Ratio test:
s₁: 10/2 = 5
s₂: 8/1 = 8
Minimum: 5 → s₁ leaves

Step 3: Find pivot element
Pivot is at intersection of leaving row and entering column
Row: s₁, Column: x
Pivot element: 2

Step 4: Verify
Pivot is positive (2 > 0)`},{id:2,title:"Example 2: Pivot with Different Values",problem:`Given the tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  3  │  1  │  1  │  0  │ 15  │
│ s₂  │  2  │  4  │  0  │  1  │ 20  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -5  │ -6  │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Find the pivot element.`,solution:`Entering: y (most negative -6)
Leaving: s₂ (min ratio 20/4=5)
Pivot: 4 (row s₂, column y)`,detailedSolution:`Step 1: Identify entering variable
Z row: [-5, -6, 0, 0]
Most negative: -6 → y enters

Step 2: Identify leaving variable
Ratio test:
s₁: 15/1 = 15
s₂: 20/4 = 5
Minimum: 5 → s₂ leaves

Step 3: Find pivot element
Row: s₂, Column: y
Pivot element: 4

Step 4: Interpretation
Pivot = 4 means to make y basic, divide row s₂ by 4`},{id:3,title:"Example 3: Pivot Row Operations",problem:`Using the pivot element from Example 1 (pivot = 2 at row s₁, column x),
perform the pivot operation to transform the tableau.`,solution:`New tableau after pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │
└─────┴─────┴─────┴─────┴─────┴─────┘`,detailedSolution:`Step 1: Identify pivot
Pivot = 2 at (s₁, x)

Step 2: Make pivot 1 (divide pivot row by 2)
Row 1: [2, 1, 1, 0, 10] ÷ 2
→ [1, 0.5, 0.5, 0, 5]

Step 3: Eliminate pivot column in other rows
Row 2 (s₂): [1, 2, 0, 1, 8] - 1 × Row 1
→ [0, 1.5, -0.5, 1, 3]

Step 4: Update Z row
Z row: [-3, -2, 0, 0, 0] + 3 × Row 1
→ [0, -0.5, 1.5, 0, 15]

Step 5: New basic variables
x = 5, s₂ = 3, Z = 15`},{id:4,title:"Example 4: Real-World Pivot Operation",problem:`A factory produces chairs (x) and tables (y). Current tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  3  │  1  │  0  │ 120 │
│ s₂  │  3  │  2  │  0  │  1  │ 90  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -40 │ -50 │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Perform the pivot operation.`,solution:`Pivot: y enters (most negative -50), s₁ leaves (min ratio 120/3=40)
Pivot element: 3`,detailedSolution:`Step 1: Identify entering variable
Z row: [-40, -50, 0, 0]
Most negative: -50 → y enters

Step 2: Identify leaving variable
Ratio test:
s₁: 120/3 = 40
s₂: 90/2 = 45
Minimum: 40 → s₁ leaves

Step 3: Pivot element
Pivot = 3 at (s₁, y)

Step 4: Make pivot 1
Row 1: [2, 3, 1, 0, 120] ÷ 3
→ [2/3, 1, 1/3, 0, 40]

Step 5: Eliminate pivot column
Row 2: [3, 2, 0, 1, 90] - 2 × Row 1
→ [5/3, 0, -2/3, 1, 10]

Step 6: Update Z row
Z: [-40, -50, 0, 0, 0] + 50 × Row 1
→ [-20/3, 0, 50/3, 0, 2000]

Step 7: New tableau
New basic: y = 40, s₂ = 10, Z = 2000`}],E=[{id:1,title:"Find the Pivot Element",problem:`Tableau:
B | x | y | s₁ | s₂ | RHS
s₁| 2 | 1 | 1 | 0 | 6
s₂| 4 | 3 | 0 | 1 | 12
Z |-3 |-5 | 0 | 0 | 0

Find the pivot element.`,hint:"Find entering variable (most negative Z), then leaving variable (min ratio).",solution:`Entering: y (-5), Leaving: s₁ (6/1=6, 12/3=4 → s₂ leaves)
Pivot: 3 (row s₂, column y)`},{id:2,title:"Perform Pivot Operation",problem:`Using the pivot element from Problem 1 (pivot = 3 at row s₂, column y),
perform the pivot operation to transform the tableau.`,hint:"Divide pivot row by 3, then eliminate other rows.",solution:`After pivot:
B | x | y | s₁ | s₂ | RHS
s₁| 0.67 | 0 | 1 | -0.33 | 2
y | 1.33 | 1 | 0 | 0.33 | 4
Z | 3.67 | 0 | 0 | 1.67 | 20`},{id:3,title:"Complete Pivot Selection",problem:`Tableau:
B | x | y | s₁ | s₂ | RHS
s₁| 3 | 2 | 1 | 0 | 18
s₂| 1 | 4 | 0 | 1 | 16
Z |-4 |-6 | 0 | 0 | 0

Find pivot element and perform pivot operation.`,hint:"Entering variable: y (-6). Leaving variable: min ratio test.",solution:`Pivot: 4 (row s₂, column y)
After pivot: new basic variables: s₁ = 10, y = 4, Z = 24`}],T=t=>{j(c=>({...c,[t]:!c[t]}))},R=()=>{const[t,c]=n.useState({rows:[{basic:"s₁",coefficients:[2,1,1,0],rhs:10},{basic:"s₂",coefficients:[1,2,0,1],rhs:8}],zRow:[-3,-2,0,0,0]}),[i,M]=n.useState(null),[x,I]=n.useState(null),[u,C]=n.useState(null),p=()=>{let a=0,r=-1;for(let h=0;h<t.zRow.length-1;h++)t.zRow[h]<a&&(a=t.zRow[h],r=h);if(r===-1)return;let l=1/0,o=-1;for(let h=0;h<t.rows.length;h++){const A=t.rows[h].coefficients[r];if(A>0){const f=t.rows[h].rhs/A;f<l&&(l=f,o=h)}}o!==-1&&(M(o),I(r),C(t.rows[o].coefficients[r]))},s=["x","y","s₁","s₂"];return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Pivot Element Visualizer"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-gray-600 dark:text-gray-400",children:[e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"B"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"x"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"y"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"s₁"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"s₂"}),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"RHS"})]})}),e.jsxs("tbody",{children:[t.rows.map((a,r)=>e.jsxs("tr",{className:i===r?"bg-red-100 dark:bg-red-900/30":"",children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:a.basic}),a.coefficients.map((l,o)=>e.jsx("td",{className:y("px-2 py-1 border dark:border-gray-600 text-center",i===r&&x===o&&"bg-yellow-300 dark:bg-yellow-600 font-bold text-black"),children:l},o)),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:a.rhs})]},r)),e.jsxs("tr",{className:"bg-yellow-50 dark:bg-yellow-900/20",children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:"Z"}),t.zRow.map((a,r)=>e.jsx("td",{className:y("px-2 py-1 border dark:border-gray-600 text-center",x===r&&"bg-green-100 dark:bg-green-900/30"),children:a},r)),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:"0"})]})]})]})}),e.jsx("button",{onClick:p,className:"mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 w-full",children:"Find Pivot Element"})]}),e.jsx("div",{children:i!==null&&x!==null&&u!==null&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 mb-3",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400",children:"Entering Variable"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[s[x]," enters the basis"]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 mb-3",children:[e.jsx("h5",{className:"font-semibold text-red-700 dark:text-red-400",children:"Leaving Variable"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[t.rows[i].basic," leaves the basis"]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400",children:"Pivot Element"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Value: ",e.jsx("span",{className:"font-bold text-lg",children:u})]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Location: Row ",t.rows[i].basic,", Column ",s[x]]})]})]})})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Pivot Element"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn about the pivot element, its identification, and its crucial role in transforming the simplex tableau during each iteration."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:S.map(t=>e.jsx("button",{onClick:()=>w(t.id),className:y("px-6 py-2 rounded-lg font-medium transition-all duration-300",d===t.id?"bg-yellow-600 text-white shadow-lg shadow-yellow-200 dark:shadow-yellow-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[d==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is a Pivot Element?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The pivot element is the key number in the simplex tableau that determines how the entering and leaving variables are exchanged. It is located at the intersection of the entering variable's column and the leaving variable's row. The pivot element must be positive and is used in row operations to transform the tableau."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Properties"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Intersection of entering column and leaving row"}),e.jsx("li",{children:"Must be positive"}),e.jsx("li",{children:"Used in row operations"}),e.jsx("li",{children:"Determines the exchange of variables"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Enables variable exchange"}),e.jsx("li",{children:"Transforms the tableau"}),e.jsx("li",{children:"Improves objective value"}),e.jsx("li",{children:"Maintains feasibility"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Find the Pivot Element"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📊"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Find entering variable (most negative Z coefficient)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📏"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Find leaving variable (minimum ratio test)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"🎯"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Pivot = coefficient at intersection"})]})]})]}),e.jsx(R,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Steps for Pivot Operation"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 1: Normalize Pivot Row"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Divide entire pivot row by the pivot element to make it 1."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Row ÷ pivot → pivot becomes 1"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 2: Eliminate Pivot Column"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Make all other entries in the pivot column zero."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Row = Row - (coefficient) × Pivot Row"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 3: Update Z Row"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Apply the same operation to the Z row."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Z = Z - (Z coefficient) × Pivot Row"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 4: Update Basic Variables"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Replace leaving variable with entering variable in B column."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"B: s₁ → x"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Pivot Operations"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always check pivot is positive"}),e.jsx("li",{children:"Use exact fractions for accuracy"}),e.jsx("li",{children:"Verify row operations carefully"}),e.jsx("li",{children:"Check pivot column becomes identity"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Using non-positive pivot"}),e.jsx("li",{children:"Incorrect row operations"}),e.jsx("li",{children:"Forgetting to update Z row"}),e.jsx("li",{children:"Not updating basic variables"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Entering variable identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Leaving variable identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot element is positive"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot row normalized correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot column eliminated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Basic variables updated"})]})]})]})]}),d==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:Z.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>T(t.id),className:"px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-all duration-300",children:v[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),v[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),d==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:E.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>N(g===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:g===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>k(b===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:b===t.id?"Hide Hint":"Show Hint"})]}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),g===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6 border border-yellow-200 dark:border-yellow-800",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"💡 Tips for Pivot Operations"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Find pivot:"})," Entering column + leaving row"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Normalize:"})," Divide pivot row by pivot value"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Eliminate:"})," Make pivot column identity"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Update:"})," Replace basic variable in B column"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Verify:"})," Check pivot column has 1 and 0s"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(H,{title:"Pivot Element FAQs",questions:$})}),e.jsx("div",{className:"mt-8",children:e.jsx(O,{content:K,title:"Pivot Element",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic7_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(B,{note:"The pivot element is the engine of the Simplex Method. I tell my students that finding the pivot is like finding the 'center of gravity' for the next iteration. The pivot must be positive, and the row operations around it transform the tableau. The key is to be methodical: identify entering and leaving variables first, then perform the pivot operation carefully. One mistake in row operations can lead to incorrect results."})})]})})},se=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),G=[{question:"What is the iteration procedure in the Simplex Method?",shortAnswer:"The step-by-step process of moving from one tableau to the next until optimality.",explanation:"Each iteration improves the objective value and moves to an adjacent corner point. The procedure repeats until all Z coefficients are non-negative.",hint:"Moving from tableau to tableau.",level:"basic",codeExample:"Iteration 1 → Iteration 2 → ... → Optimal"},{question:"How many steps are in a complete Simplex iteration?",shortAnswer:"8 steps: find entering, find leaving, pivot, normalize, eliminate, update Z, update B, check optimality.",explanation:"Each iteration follows a systematic 8-step procedure that transforms the tableau and improves the solution.",hint:"8 steps total.",level:"intermediate",codeExample:"Step 1-8: Entering → Leaving → Pivot → Normalize → Eliminate → Update Z → Update B → Check"},{question:"What is the first step in each iteration?",shortAnswer:"Find the entering variable (most negative Z coefficient).",explanation:"The entering variable is chosen from the Z row to maximize improvement in the objective function.",hint:"Most negative Z coefficient.",level:"basic",codeExample:"Z row: [-3, -2, 0, 0] → x enters"},{question:"What is the second step in each iteration?",shortAnswer:"Find the leaving variable using the minimum ratio test.",explanation:"The leaving variable is determined by the ratio test to maintain feasibility.",hint:"Minimum ratio test.",level:"intermediate",codeExample:"Ratios: 10/2=5, 8/1=8 → s₁ leaves"},{question:"What is the third step in each iteration?",shortAnswer:"Identify the pivot element at the intersection of entering column and leaving row.",explanation:"The pivot element is the focus of row operations and must be positive.",hint:"Intersection of entering column and leaving row.",level:"intermediate",codeExample:"Pivot = 2 at (s₁, x)"},{question:"What is the fourth step in each iteration?",shortAnswer:"Normalize the pivot row by dividing by the pivot element.",explanation:"Making the pivot element 1 simplifies subsequent row operations.",hint:"Make pivot = 1.",level:"intermediate",codeExample:"Row ÷ pivot → pivot becomes 1"},{question:"What is the fifth step in each iteration?",shortAnswer:"Eliminate the pivot column in all other rows.",explanation:"Make all other entries in the pivot column zero using row operations.",hint:"Make pivot column identity.",level:"intermediate",codeExample:"Row = Row - coeff × Pivot Row"},{question:"What is the sixth step in each iteration?",shortAnswer:"Update the Z row using the same row operations.",explanation:"The Z row must be transformed consistently with the constraint rows.",hint:"Update Z row.",level:"intermediate",codeExample:"Z = Z - Zcoeff × Pivot Row"},{question:"What is the seventh step in each iteration?",shortAnswer:"Update the basic variables in the B column.",explanation:"Replace the leaving variable with the entering variable in the B column.",hint:"Exchange variables.",level:"intermediate",codeExample:"B: s₁ → x"},{question:"What is the eighth step in each iteration?",shortAnswer:"Check for optimality (all Z coefficients ≥ 0).",explanation:"If all Z coefficients are non-negative, the current solution is optimal. Otherwise, continue iterations.",hint:"Check all Z ≥ 0.",level:"basic",codeExample:"Z row: [0, 0, 1.5, 0.5] → optimal"},{question:"How do you know when to stop iterating?",shortAnswer:"When all coefficients in the Z row are non-negative (for maximization).",explanation:"If any Z coefficient is negative, further improvement is possible. Stop only when all are ≥ 0.",hint:"All Z ≥ 0.",level:"basic",codeExample:"Z row: [0, 2, 3, 0] → stop"},{question:"What happens to the objective value after each iteration?",shortAnswer:"It improves (increases for maximization, decreases for minimization).",explanation:"Each iteration moves to a better corner point, improving the objective value.",hint:"Z improves each time.",level:"intermediate",codeExample:"Z: 0 → 15 → 16"},{question:"How many iterations are typically needed?",shortAnswer:"Depends on the problem size, usually 2-5 for small problems.",explanation:"The number of iterations equals the number of corner points visited before reaching optimality.",hint:"2-5 for small problems.",level:"basic",codeExample:"2 variables → usually 2-3 iterations"},{question:"What is the role of the pivot element in the iteration?",shortAnswer:"It is the focal point for row operations that transform the tableau.",explanation:"The pivot element determines how the tableau is transformed to exchange variables.",hint:"Focus of row operations.",level:"intermediate",codeExample:"Pivot = 2 → divide row by 2"},{question:"What happens if the ratio test gives a tie?",shortAnswer:"Either row can be chosen (tie-breaking rule needed).",explanation:"Ties in the ratio test can lead to degeneracy. Use a consistent tie-breaking rule.",hint:"Tie-breaking needed.",level:"advanced",codeExample:"Both rows give ratio 5 → tie"},{question:"What happens if no positive coefficients in entering column?",shortAnswer:"The problem is unbounded (no finite optimal solution).",explanation:"If all coefficients are negative or zero, the entering variable can increase indefinitely.",hint:"All non-positive → unbounded.",level:"advanced",codeExample:"Entering column: [-2, -3, -1] → unbounded"},{question:"What is the difference between iteration and iteration procedure?",shortAnswer:"Iteration is one cycle; the procedure is the complete process.",explanation:"An iteration is a single cycle of the 8 steps. The procedure is the entire process of repeating iterations until optimality.",hint:"One cycle vs. entire process.",level:"intermediate",codeExample:"One iteration = 8 steps, procedure = all iterations"},{question:"Why is it important to check optimality after each iteration?",shortAnswer:"To know when to stop and avoid unnecessary iterations.",explanation:"Checking optimality prevents wasted effort on unnecessary iterations and ensures the correct solution.",hint:"Stop at optimality.",level:"basic",codeExample:"Check Z row after each iteration"}],Q=`TOPIC 8: ITERATION PROCEDURE\r
============================\r
\r
INTRODUCTION\r
------------\r
The iteration procedure is the step-by-step process of the Simplex \r
Method. Each iteration transforms the tableau and improves the \r
objective value until optimality is reached.\r
\r
THE 8-STEP ITERATION PROCEDURE\r
------------------------------\r
Step 1: Find Entering Variable\r
- Look at Z row\r
- Most negative coefficient (maximization)\r
\r
Step 2: Find Leaving Variable\r
- Use ratio test\r
- Minimum positive RHS/coefficient\r
\r
Step 3: Identify Pivot Element\r
- Intersection of entering column and leaving row\r
- Must be positive\r
\r
Step 4: Normalize Pivot Row\r
- Divide entire pivot row by pivot element\r
- Pivot becomes 1\r
\r
Step 5: Eliminate Pivot Column\r
- Make all other entries in pivot column zero\r
- Row = Row - coefficient × Pivot Row\r
\r
Step 6: Update Z Row\r
- Apply same elimination to Z row\r
\r
Step 7: Update Basic Variables\r
- Replace leaving with entering in B column\r
\r
Step 8: Check Optimality\r
- All Z coefficients ≥ 0 → optimal\r
- If negative coefficients remain → continue\r
\r
EXAMPLE\r
-------\r
Maximize Z = 3x + 2y\r
2x + y ≤ 10\r
x + 2y ≤ 8\r
\r
Initial Tableau:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│ s₁  │  2  │  1  │  1  │  0  │ 10  │\r
│ s₂  │  1  │  2  │  0  │  1  │  8  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │ -3  │ -2  │  0  │  0  │  0  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
Iteration 1:\r
Step 1: x enters (-3)\r
Step 2: s₁ leaves (min ratio 5)\r
Step 3: Pivot = 2\r
Step 4-7: Row operations\r
Step 8: Not optimal (Z has -0.5)\r
\r
After Iteration 1:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │\r
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
Iteration 2:\r
Step 1: y enters (-0.5)\r
Step 2: s₂ leaves (min ratio 2)\r
Step 3: Pivot = 1.5\r
Step 4-7: Row operations\r
Step 8: Optimal! (all Z ≥ 0)\r
\r
Final Tableau:\r
┌─────┬─────┬─────┬─────┬─────┬─────┐\r
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  x  │  1  │  0  │0.667│-0.333│  4  │\r
│  y  │  0  │  1  │-0.333│0.667│  2  │\r
├─────┼─────┼─────┼─────┼─────┼─────┤\r
│  Z  │  0  │  0  │1.333│0.333│ 16  │\r
└─────┴─────┴─────┴─────┴─────┴─────┘\r
\r
Optimal Solution: x = 4, y = 2, Z = 16\r
\r
KEY RULES\r
---------\r
1. Follow steps in order\r
2. Pivot must be positive\r
3. Check optimality after each iteration\r
4. Stop when all Z ≥ 0\r
\r
COMMON MISTAKES\r
---------------\r
1. Skipping steps\r
2. Incorrect row operations\r
3. Forgetting to check optimality\r
4. Not updating basic variables correctly\r
\r
BEST PRACTICES\r
--------------\r
1. Be systematic\r
2. Use exact fractions\r
3. Verify pivot column is identity\r
4. Check Z improves each iteration\r
\r
TEACHER'S NOTE\r
--------------\r
Each iteration is like a step in a journey - you know you're \r
making progress because Z keeps increasing. Be methodical and \r
check your work at each step."`,X=()=>{const[d,w]=n.useState("concept"),[v,j]=n.useState({}),[g,N]=n.useState(null),[b,k]=n.useState(null),S=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],Z=[{id:1,title:"Example 1: Complete Iteration",problem:`Perform one complete Simplex iteration on:
Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x, y ≥ 0`,solution:`After iteration:
x = 5, s₂ = 3, Z = 15
Next entering variable: y (coefficient -0.5)`,detailedSolution:`Step 1: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  1  │  1  │  0  │ 10  │
│ s₂  │  1  │  2  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -3  │ -2  │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 2: Entering variable
Z row: [-3, -2, 0, 0]
Most negative: -3 → x enters

Step 3: Leaving variable
Ratio test:
s₁: 10/2 = 5
s₂: 8/1 = 8
Minimum: 5 → s₁ leaves

Step 4: Pivot element
Pivot = 2 (s₁ row, x column)

Step 5: Normalize pivot row
Row 1: [2, 1, 1, 0, 10] ÷ 2
→ [1, 0.5, 0.5, 0, 5]

Step 6: Eliminate pivot column
Row 2: [1, 2, 0, 1, 8] - 1 × Row 1
→ [0, 1.5, -0.5, 1, 3]

Step 7: Update Z row
Z: [-3, -2, 0, 0, 0] + 3 × Row 1
→ [0, -0.5, 1.5, 0, 15]

Step 8: Update basic variables
B: s₁ → x

Step 9: New tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 10: Check optimality
Z row has negative coefficient (-0.5) → not optimal`},{id:2,title:"Example 2: Multiple Iterations",problem:"Starting from the tableau in Example 1, perform the second iteration.",solution:`After second iteration:
x = 4, y = 2, Z = 16 (optimal)`,detailedSolution:`Step 1: Current tableau from Example 1
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 2: Entering variable
Z row: [0, -0.5, 1.5, 0]
Most negative: -0.5 → y enters

Step 3: Leaving variable
Ratio test:
x row: 5/0.5 = 10
s₂ row: 3/1.5 = 2
Minimum: 2 → s₂ leaves

Step 4: Pivot element
Pivot = 1.5 (s₂ row, y column)

Step 5: Normalize pivot row
Row 2: [0, 1.5, -0.5, 1, 3] ÷ 1.5
→ [0, 1, -0.333, 0.667, 2]

Step 6: Eliminate pivot column
Row 1: [1, 0.5, 0.5, 0, 5] - 0.5 × Row 2
→ [1, 0, 0.667, -0.333, 4]

Step 7: Update Z row
Z: [0, -0.5, 1.5, 0, 15] + 0.5 × Row 2
→ [0, 0, 1.333, 0.333, 16]

Step 8: Update basic variables
B: s₂ → y

Step 9: New tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │  0  │0.667│-0.333│  4  │
│  y  │  0  │  1  │-0.333│0.667│  2  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │  0  │1.333│0.333│ 16  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 10: Check optimality
All Z row coefficients ≥ 0 → Optimal!
Optimal solution: x = 4, y = 2, Z = 16`},{id:3,title:"Example 3: Iteration with Big-M Method",problem:`Perform one iteration of the Simplex Method with Big-M:
Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x, y ≥ 0`,solution:"After iteration: a₁ = 2, a₂ = 0, Z' = -6M - 8",detailedSolution:`Step 1: Initial tableau with Big-M
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  1  │  1  │ -1  │  0  │  1  │  0  │  6  │
│ a₂  │  2  │  1  │  0  │ -1  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -4  │ -3  │  0  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 2: Entering variable
Z row: [-4, -3, 0, 0, M, M]
Most negative: -4 → x enters

Step 3: Leaving variable
Ratio test:
a₁: 6/1 = 6
a₂: 8/2 = 4
Minimum: 4 → a₂ leaves

Step 4: Pivot element
Pivot = 2 (a₂ row, x column)

Step 5: Normalize pivot row
Row 2: [2, 1, 0, -1, 0, 1, 8] ÷ 2
→ [1, 0.5, 0, -0.5, 0, 0.5, 4]

Step 6: Eliminate pivot column
Row 1: [1, 1, -1, 0, 1, 0, 6] - 1 × Row 2
→ [0, 0.5, -1, 0.5, 1, -0.5, 2]

Step 7: Update Z row
Z: [-4, -3, 0, 0, M, M, 0] + 4 × Row 2
→ [0, -1, 0, -2, M, M+2, 16]

Step 8: Update basic variables
B: a₂ → x`},{id:4,title:"Example 4: Real-World Iteration",problem:`A factory produces chairs (x) and tables (y).
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120
3x + 2y ≤ 90
x, y ≥ 0

Perform the first iteration.`,solution:`After first iteration:
y = 40, s₂ = 10, Z = 2000
Next entering variable: x`,detailedSolution:`Step 1: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  3  │  1  │  0  │ 120 │
│ s₂  │  3  │  2  │  0  │  1  │  90 │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -40 │ -50 │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 2: Entering variable
Z row: [-40, -50, 0, 0]
Most negative: -50 → y enters

Step 3: Leaving variable
Ratio test:
s₁: 120/3 = 40
s₂: 90/2 = 45
Minimum: 40 → s₁ leaves

Step 4: Pivot element
Pivot = 3 (s₁ row, y column)

Step 5: Normalize pivot row
Row 1: [2, 3, 1, 0, 120] ÷ 3
→ [2/3, 1, 1/3, 0, 40]

Step 6: Eliminate pivot column
Row 2: [3, 2, 0, 1, 90] - 2 × Row 1
→ [5/3, 0, -2/3, 1, 10]

Step 7: Update Z row
Z: [-40, -50, 0, 0, 0] + 50 × Row 1
→ [-20/3, 0, 50/3, 0, 2000]

Step 8: Update basic variables
B: s₁ → y

Step 9: New tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  y  │ 2/3 │  1  │ 1/3 │  0  │ 40  │
│ s₂  │ 5/3 │  0  │-2/3 │  1  │ 10  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │-20/3│  0  │50/3 │  0  │2000 │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 10: Continue iterations
Z row has negative coefficient -20/3 → not optimal`}],E=[{id:1,title:"Complete One Iteration",problem:`Perform one complete Simplex iteration:
Maximize Z = 2x + 3y
Subject to:
4x + y ≤ 12
x + 3y ≤ 9
x, y ≥ 0`,hint:"Find entering variable (most negative Z), leaving variable (min ratio), then pivot.",solution:`After iteration: y = 3, s₁ = 9, Z = 9
Next entering variable: x`},{id:2,title:"Multiple Iterations",problem:"Continue from Problem 1. Perform the second iteration.",hint:"Use the tableau from Problem 1 and repeat the process.",solution:"After second iteration: x = 2, y = 1, Z = 7 (optimal)"},{id:3,title:"Complete Iteration with Fractions",problem:`Perform one complete iteration:
Maximize Z = 5x + 4y
Subject to:
3x + 2y ≤ 18
x + 4y ≤ 16
x, y ≥ 0`,hint:"Entering variable: x (most negative -5). Leaving variable: min ratio test.",solution:"After iteration: x = 6, s₂ = 10, Z = 30"}],T=t=>{j(c=>({...c,[t]:!c[t]}))},R=()=>{const[t,c]=n.useState(0),[i,M]=n.useState({rows:[{basic:"s₁",coefficients:[2,1,1,0],rhs:10},{basic:"s₂",coefficients:[1,2,0,1],rhs:8}],zRow:[-3,-2,0,0,0],basicVars:["s₁","s₂"]}),[x,I]=n.useState(!1),u=()=>{let s=0,a=-1;for(let m=0;m<i.zRow.length-1;m++)i.zRow[m]<s&&(s=i.zRow[m],a=m);if(a===-1){I(!0);return}let r=1/0,l=-1;for(let m=0;m<i.rows.length;m++){const z=i.rows[m].coefficients[a];if(z>0){const P=i.rows[m].rhs/z;P<r&&(r=P,l=m)}}if(l===-1){alert("Unbounded solution!");return}const o=i.rows[l].coefficients[a],h=i.rows.map((m,z)=>{if(z===l)return{basic:["x","y","s₁","s₂"][a],coefficients:m.coefficients.map(P=>P/o),rhs:m.rhs/o};{const P=m.coefficients[a];return{basic:m.basic,coefficients:m.coefficients.map((F,W)=>F-P*h[l].coefficients[W]),rhs:m.rhs-P*h[l].rhs}}}),A=i.zRow[a],f=i.zRow.map((m,z)=>m-A*h[l].coefficients[z]);M({rows:h,zRow:f,basicVars:h.map(m=>m.basic)}),c(t+1),I(!1)},C=()=>{M({rows:[{basic:"s₁",coefficients:[2,1,1,0],rhs:10},{basic:"s₂",coefficients:[1,2,0,1],rhs:8}],zRow:[-3,-2,0,0,0],basicVars:["s₁","s₂"]}),c(0),I(!1)},p=["x","y","s₁","s₂"];return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Iteration Simulator"}),e.jsxs("div",{className:"flex justify-between items-center mb-4",children:[e.jsxs("span",{className:"text-sm font-medium text-gray-700 dark:text-gray-300",children:["Iteration: ",t]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:u,disabled:x,className:y("px-4 py-2 rounded-lg font-medium transition-all duration-300",x?"bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed":"bg-blue-600 text-white hover:bg-blue-700"),children:"Next Iteration"}),e.jsx("button",{onClick:C,className:"px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300",children:"Reset"})]})]}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-gray-600 dark:text-gray-400",children:[e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"B"}),p.map(s=>e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:s},s)),e.jsx("th",{className:"px-2 py-1 border dark:border-gray-600",children:"RHS"})]})}),e.jsxs("tbody",{children:[i.rows.map((s,a)=>e.jsxs("tr",{children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:s.basic}),s.coefficients.map((r,l)=>e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:Number.isInteger(r)?r:r.toFixed(3)},l)),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:Number.isInteger(s.rhs)?s.rhs:s.rhs.toFixed(3)})]},a)),e.jsxs("tr",{className:"bg-yellow-50 dark:bg-yellow-900/20",children:[e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 font-medium",children:"Z"}),i.zRow.map((s,a)=>e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:Number.isInteger(s)?s:s.toFixed(3)},a)),e.jsx("td",{className:"px-2 py-1 border dark:border-gray-600 text-center",children:i.zRow[i.zRow.length-1]})]})]})]})}),x&&e.jsxs("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:[e.jsx("p",{className:"text-sm font-semibold text-green-700 dark:text-green-400",children:"✅ Optimal Solution Reached!"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Z = ",i.zRow[i.zRow.length-1]]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Iteration Procedure"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn the complete iterative process of the Simplex Method, from one tableau to the next, until optimality is reached."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:S.map(t=>e.jsx("button",{onClick:()=>w(t.id),className:y("px-6 py-2 rounded-lg font-medium transition-all duration-300",d===t.id?"bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[d==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Iteration Procedure?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The iteration procedure is the step-by-step process of moving from one simplex tableau to the next. Each iteration improves the objective value and moves the solution closer to optimality. The procedure continues until no further improvement is possible (all Z row coefficients are non-negative for maximization)."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Features"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Systematic and algorithmic"}),e.jsx("li",{children:"Improves Z each iteration"}),e.jsx("li",{children:"Moves to adjacent corner point"}),e.jsx("li",{children:"Stops at optimality"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Drives the Simplex Method"}),e.jsx("li",{children:"Finds optimal solution"}),e.jsx("li",{children:"Handles any LP problem"}),e.jsx("li",{children:"Foundation for optimization"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"The 8-Step Iteration Procedure"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📊"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Find entering variable (most negative Z)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📏"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Find leaving variable (minimum ratio test)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"🎯"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify pivot element"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Normalize pivot row"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✏️"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 5"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Eliminate pivot column"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"💰"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 6"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Update Z row"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"🔄"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 7"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Update basic variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 8"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Check optimality (all Z ≥ 0)"})]})]})]}),e.jsx(R,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Iteration Procedure"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Be systematic - follow steps in order"}),e.jsx("li",{children:"Use exact fractions for accuracy"}),e.jsx("li",{children:"Check pivot column becomes identity"}),e.jsx("li",{children:"Verify Z improves each iteration"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Skipping steps in the procedure"}),e.jsx("li",{children:"Incorrect row operations"}),e.jsx("li",{children:"Forgetting to check optimality"}),e.jsx("li",{children:"Not updating basic variables correctly"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Entering variable found"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Leaving variable found"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot element identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot row normalized"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Pivot column eliminated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Optimality checked"})]})]})]})]}),d==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:Z.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Result"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>T(t.id),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300",children:v[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),v[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),d==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:E.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>N(g===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:g===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>k(b===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:b===t.id?"Hide Hint":"Show Hint"})]}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),g===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"💡 Tips for Iteration Procedure"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Follow the 8 steps:"})," Don't skip any step"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Be precise:"})," Use fractions for accuracy"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check your work:"})," Verify pivot column is identity"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Stop at optimality:"})," All Z coefficients ≥ 0"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(H,{title:"Iteration Procedure FAQs",questions:G})}),e.jsx("div",{className:"mt-8",children:e.jsx(O,{content:Q,title:"Iteration Procedure",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic8_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(B,{note:"The iteration procedure is the engine of the Simplex Method. I tell my students that each iteration is like a 'step' in a journey - you know you're making progress because Z keeps increasing. The key is to be methodical and check your work at each step. The most common mistake is rushing through row operations. Take your time and verify that the pivot column becomes an identity column after each iteration."})})]})})},oe=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})),J=[{question:"What is the optimality condition in the Simplex Method?",shortAnswer:"The rule that determines when to stop the algorithm.",explanation:"For maximization: all Z coefficients ≥ 0. For minimization: all Z coefficients ≤ 0. When this condition is met, the current solution is optimal.",hint:"Stop condition for the algorithm.",level:"basic",codeExample:"Z row: [0, 0, 1, 1, 16] → optimal ✓"},{question:"What is the optimality condition for maximization?",shortAnswer:"All coefficients in the Z row must be ≥ 0.",explanation:"If any Z coefficient is negative, the objective can be improved by increasing that variable. Stop only when all are non-negative.",hint:"All Z ≥ 0.",level:"basic",codeExample:"Z row: [0, 2, 3, 0, 25] → optimal"},{question:"What is the optimality condition for minimization?",shortAnswer:"All coefficients in the Z row must be ≤ 0.",explanation:"If any Z coefficient is positive, the objective can be improved by increasing that variable. Stop only when all are non-positive.",hint:"All Z ≤ 0.",level:"basic",codeExample:"Z row: [0, -2, -3, 0, 25] → optimal"},{question:"What happens if a Z coefficient is negative in maximization?",shortAnswer:"The solution is not optimal; continue iterations.",explanation:"A negative Z coefficient means the corresponding variable can increase the objective value. It should enter the basis.",hint:"Not optimal, continue.",level:"intermediate",codeExample:"Z row: [0, -3, 2, 0, 18] → continue"},{question:"What happens if a Z coefficient is positive in minimization?",shortAnswer:"The solution is not optimal; continue iterations.",explanation:"A positive Z coefficient in minimization means the objective can be decreased by increasing that variable.",hint:"Not optimal, continue.",level:"intermediate",codeExample:"Z row: [0, 3, -2, 0, 18] → continue"},{question:"What do zero coefficients in the Z row indicate?",shortAnswer:"The variable doesn't affect the objective value.",explanation:"Zero coefficients mean increasing that variable doesn't change Z. This can indicate multiple optimal solutions.",hint:"No effect on Z.",level:"advanced",codeExample:"Z row: [0, 0, 0, 1, 25] → multiple optima"},{question:"Can the optimality condition be checked at any time?",shortAnswer:"Yes, after each iteration before continuing.",explanation:"The optimality condition should be checked at the end of each iteration. If met, stop. If not, perform another iteration.",hint:"Check after each iteration.",level:"intermediate",codeExample:"Check → stop or continue"},{question:"What is the difference between max and min optimality conditions?",shortAnswer:"Max: all Z ≥ 0; Min: all Z ≤ 0.",explanation:"The direction is reversed because maximization and minimization have opposite goals. Zero coefficients are allowed in both.",hint:"≥ for max, ≤ for min.",level:"basic",codeExample:"Max: [0, 2, 3, 0], Min: [0, -2, -3, 0]"},{question:"What does it mean if all Z coefficients are non-negative?",shortAnswer:"The current solution is optimal for maximization.",explanation:"No variable can improve the objective value. The Simplex Method stops.",hint:"Optimal found.",level:"basic",codeExample:"Z row: [0, 1, 2, 3, 20] → optimal"},{question:"What does it mean if all Z coefficients are non-positive?",shortAnswer:"The current solution is optimal for minimization.",explanation:"No variable can improve the objective value. The Simplex Method stops.",hint:"Optimal found.",level:"basic",codeExample:"Z row: [0, -1, -2, -3, 20] → optimal"},{question:"What if the Z row has both positive and negative coefficients?",shortAnswer:"The solution is not optimal (for either max or min).",explanation:"Mixed signs mean the solution is not optimal for maximization (negative coefficients exist) nor minimization (positive coefficients exist).",hint:"Not optimal.",level:"intermediate",codeExample:"Z row: [0, -3, 2, -1, 18] → not optimal"},{question:"How do you know which variable to enter from the Z row?",shortAnswer:"Choose the most negative (for max) or most positive (for min).",explanation:"For maximization, the most negative coefficient gives the greatest improvement. For minimization, the most positive coefficient gives the greatest reduction.",hint:"Most negative for max, most positive for min.",level:"advanced",codeExample:"Max: [-5, -3, 0, 0] → x enters (-5)"},{question:"What is the relationship between optimality and basic variables?",shortAnswer:"Optimality is checked on the Z row, not on basic variables.",explanation:"The Z row coefficients (reduced costs) determine optimality. Basic variable values only affect feasibility.",hint:"Z row determines optimality.",level:"intermediate",codeExample:"Basic variables: x=4, y=2; Z row determines optimality"},{question:"What happens if the optimality condition is met but Z is negative?",shortAnswer:"For maximization, Z should be non-negative. If Z is negative, there's an error.",explanation:"In maximization, Z represents the objective value and should be ≥ 0. Negative Z indicates a problem with the formulation or arithmetic.",hint:"Z should be ≥ 0 for max.",level:"advanced",codeExample:"Z = -5 (max) → check for errors"},{question:"What is the role of reduced costs in optimality?",shortAnswer:"They are the coefficients in the Z row.",explanation:"Reduced costs (Z row coefficients) indicate how much the objective would change if a non-basic variable entered the basis.",hint:"Z coefficients = reduced costs.",level:"advanced",codeExample:"Reduced cost = -3 means Z increases by 3 if variable enters"},{question:"Can the optimality condition be used for both max and min?",shortAnswer:"Yes, but with opposite conditions.",explanation:"The same Z row is used, but the stopping rule depends on the problem type: ≥ 0 for max, ≤ 0 for min.",hint:"Yes, but different rules.",level:"intermediate",codeExample:"Max: ≥ 0, Min: ≤ 0"},{question:"What is the significance of the optimality condition?",shortAnswer:"It proves that no better solution exists.",explanation:"The optimality condition provides a mathematical guarantee that the current solution is the best possible.",hint:"Guarantees optimality.",level:"basic",codeExample:"All Z ≥ 0 → no improvement possible"},{question:"How many times should you check the optimality condition?",shortAnswer:"After every iteration.",explanation:"Check at the end of each iteration before deciding whether to continue. This prevents unnecessary iterations.",hint:"Check every iteration.",level:"basic",codeExample:"After pivot → check optimality → stop or continue"}],ee=`TOPIC 9: OPTIMALITY CONDITION\r
=============================\r
\r
INTRODUCTION\r
------------\r
The optimality condition is the rule that determines when to stop \r
the Simplex Method. It tells us when the current solution is the \r
best possible.\r
\r
WHAT IS THE OPTIMALITY CONDITION?\r
---------------------------------\r
The optimality condition checks the Z row coefficients:\r
\r
Maximization: All Z coefficients ≥ 0 → STOP\r
Minimization: All Z coefficients ≤ 0 → STOP\r
\r
If the condition is not met, continue with another iteration.\r
\r
WHY IT WORKS\r
------------\r
- Negative Z coefficient (max) means variable can increase Z\r
- Positive Z coefficient (min) means variable can decrease Z\r
- No negative/positive coefficients → no improvement possible\r
- Mathematical guarantee of optimality\r
\r
EXAMPLES\r
--------\r
Maximization Optimal:\r
Z row: [0, 2, 3, 0, 25]\r
All coefficients ≥ 0 → OPTIMAL ✓\r
\r
Maximization Not Optimal:\r
Z row: [0, -3, 2, -1, 18]\r
Negative coefficients exist → CONTINUE\r
\r
Minimization Optimal:\r
Z row: [0, -2, -3, 0, 25]\r
All coefficients ≤ 0 → OPTIMAL ✓\r
\r
Minimization Not Optimal:\r
Z row: [0, 3, -2, 1, 18]\r
Positive coefficients exist → CONTINUE\r
\r
WHAT TO CHECK\r
-------------\r
1. Problem type (max or min)\r
2. Z row coefficients\r
3. All coefficients satisfy condition\r
4. If not, find entering variable\r
\r
ZERO COEFFICIENTS\r
-----------------\r
Zero coefficients in the Z row indicate:\r
- The variable doesn't affect Z\r
- Possible multiple optimal solutions\r
- Allowed in both max and min\r
\r
COMMON MISTAKES\r
---------------\r
1. Confusing max and min conditions\r
2. Missing negative coefficients\r
3. Stopping too early\r
4. Not checking all coefficients\r
\r
BEST PRACTICES\r
--------------\r
1. Check after every iteration\r
2. Verify the problem type\r
3. Look at all coefficients\r
4. If negative remains → continue\r
5. If all satisfy → stop\r
\r
KEY TAKEAWAYS\r
------------\r
✓ Maximization: all Z ≥ 0\r
✓ Minimization: all Z ≤ 0\r
✓ Check after each iteration\r
✓ Zero coefficients are allowed\r
✓ Negative coefficients → continue\r
✓ Positive (min) → continue\r
✓ Condition proves optimality\r
\r
TEACHER'S NOTE\r
--------------\r
The optimality condition is the 'stop sign' of the Simplex Method. \r
Always check carefully - stopping too early or too late can both \r
lead to incorrect results."`,te=()=>{const[d,w]=n.useState("concept"),[v,j]=n.useState({}),[g,N]=n.useState(null),[b,k]=n.useState(null),S=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],Z=[{id:1,title:"Example 1: Optimal Solution Found",problem:`Check optimality of the tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │  0  │ 0.5 │ -0.5│  4  │
│  y  │  0  │  1  │-0.5 │ 0.5 │  2  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │  0  │  1  │  1  │ 16  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Is this optimal?`,solution:"Yes, optimal. All Z coefficients are ≥ 0 (0, 0, 1, 1).",detailedSolution:`Step 1: Check Z row coefficients
Z row: [0, 0, 1, 1, 16]

Step 2: Apply optimality condition
For maximization: All Z coefficients must be ≥ 0
Coefficients: 0 ≥ 0 ✓, 0 ≥ 0 ✓, 1 ≥ 0 ✓, 1 ≥ 0 ✓

Step 3: Conclusion
All coefficients are non-negative → OPTIMAL

Step 4: Read solution
Basic variables: x = 4, y = 2
Z = 16`},{id:2,title:"Example 2: Not Yet Optimal",problem:`Check optimality of the tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Is this optimal?`,solution:"Not optimal. Negative coefficient -0.5 in Z row (column y).",detailedSolution:`Step 1: Check Z row coefficients
Z row: [0, -0.5, 1.5, 0, 15]

Step 2: Apply optimality condition
For maximization: All Z coefficients must be ≥ 0
Coefficients: 0 ≥ 0 ✓, -0.5 ≥ 0 ✗, 1.5 ≥ 0 ✓, 0 ≥ 0 ✓

Step 3: Conclusion
Negative coefficient found (-0.5 at column y)
→ NOT OPTIMAL

Step 4: Next step
y should enter the basis (most negative coefficient)`},{id:3,title:"Example 3: Minimization Optimality",problem:`Check optimality of the tableau for minimization:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │  0  │ 0.5 │ -0.5│  4  │
│  y  │  0  │  1  │-0.5 │ 0.5 │  2  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │  0  │  1  │  1  │ 16  │
└─────┴─────┴─────┴─────┴─────┴─────┘

This is for minimization. Is it optimal?`,solution:"For minimization, check if all Z coefficients are ≤ 0. Here they are ≥ 0, so not optimal.",detailedSolution:`Step 1: Identify problem type
This is a minimization problem.

Step 2: Apply optimality condition
For minimization: All Z coefficients must be ≤ 0
Z row: [0, 0, 1, 1, 16]
Coefficients: 0 ≤ 0 ✓, 0 ≤ 0 ✓, 1 ≤ 0 ✗, 1 ≤ 0 ✗

Step 3: Conclusion
Positive coefficients found (1, 1)
→ NOT OPTIMAL

Step 4: Note
For minimization, the optimality condition is reversed:
- Maximization: all Z ≥ 0
- Minimization: all Z ≤ 0`},{id:4,title:"Example 4: Real-World Optimality Check",problem:`A factory production problem tableau:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  y  │ 2/3 │  1  │ 1/3 │  0  │ 40  │
│ s₂  │ 5/3 │  0  │-2/3 │  1  │ 10  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │-20/3│  0  │50/3 │  0  │2000 │
└─────┴─────┴─────┴─────┴─────┴─────┘

Is this optimal? If not, what should be done?`,solution:"Not optimal. Z has -20/3 in x column. x should enter the basis.",detailedSolution:`Step 1: Check Z row coefficients
Z row: [-20/3, 0, 50/3, 0, 2000]

Step 2: Apply optimality condition
For maximization: All Z coefficients must be ≥ 0
-20/3 ≥ 0 ✗ (negative)

Step 3: Conclusion
Negative coefficient in x column
→ NOT OPTIMAL

Step 4: Next step
x should enter the basis (most negative coefficient: -20/3)
Use ratio test to find leaving variable

Step 5: Interpretation
Producing more chairs (x) would increase profit
Need to continue iterations`}],E=[{id:1,title:"Check Optimality",problem:`Z row: [0, 2, 3, 0, 25]
Is this optimal for maximization?`,hint:"Check if all coefficients in Z row are ≥ 0.",solution:"Yes, optimal. All Z coefficients ≥ 0."},{id:2,title:"Optimality for Minimization",problem:`Z row: [0, -1, -2, 0, 12]
Is this optimal for minimization?`,hint:"For minimization, check if all coefficients are ≤ 0.",solution:"Yes, optimal for minimization. All Z coefficients ≤ 0."},{id:3,title:"Identify Entering Variable",problem:`Z row: [0, -3, 2, -1, 18]
Which variable should enter for maximization?`,hint:"Find the most negative coefficient in the Z row.",solution:"y enters (coefficient -3 is most negative)."}],T=t=>{j(c=>({...c,[t]:!c[t]}))},R=()=>{const[t,c]=n.useState("max"),[i,M]=n.useState([0,-3,-2,0,0,0]),x=["x","y","s₁","s₂","RHS"],u=(()=>{const p=i.slice(0,-1);return t==="max"?p.every(s=>s>=0):p.every(s=>s<=0)})(),C=(p,s)=>{const a=[...i];a[p]=Number(s),M(a)};return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Optimality Checker"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Problem Type"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>c("max"),className:y("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",t==="max"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"Maximization"}),e.jsx("button",{onClick:()=>c("min"),className:y("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",t==="min"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"Minimization"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"text-sm font-medium text-gray-700 dark:text-gray-300",children:"Z Row Coefficients:"}),i.slice(0,-1).map((p,s)=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-sm font-mono text-gray-600 dark:text-gray-400 w-8",children:[x[s],":"]}),e.jsx("input",{type:"number",value:p,onChange:a=>C(s,a.target.value),className:"w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200"})]},s)),e.jsxs("div",{className:"flex items-center gap-2 mt-2",children:[e.jsx("span",{className:"text-sm font-mono text-gray-600 dark:text-gray-400",children:"RHS:"}),e.jsx("span",{className:"text-sm font-mono text-gray-800 dark:text-gray-200",children:i[i.length-1]})]})]})]}),e.jsx("div",{children:e.jsxs("div",{className:y("rounded-lg p-4 border-l-4",u?"bg-green-50 dark:bg-green-900/20 border-green-500":"bg-red-50 dark:bg-red-900/20 border-red-500"),children:[e.jsx("h5",{className:y("font-semibold mb-2",u?"text-green-700 dark:text-green-400":"text-red-700 dark:text-red-400"),children:u?"✅ Optimal Solution":"❌ Not Optimal"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t==="max"?"Condition: All Z coefficients ≥ 0":"Condition: All Z coefficients ≤ 0"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mt-2",children:["Z row: [",i.slice(0,-1).join(", "),", ",i[i.length-1],"]"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mt-2",children:["Status: ",u?"Optimal reached ✓":"Continue iterations →"]}),!u&&t==="max"&&e.jsxs("p",{className:"text-sm text-red-600 dark:text-red-400 mt-2",children:["Negative coefficients found: ",i.slice(0,-1).filter(p=>p<0).join(", ")]}),!u&&t==="min"&&e.jsxs("p",{className:"text-sm text-red-600 dark:text-red-400 mt-2",children:["Positive coefficients found: ",i.slice(0,-1).filter(p=>p>0).join(", ")]})]})})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Optimality Condition"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to determine when the Simplex Method has reached the optimal solution using the optimality condition."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:S.map(t=>e.jsx("button",{onClick:()=>w(t.id),className:y("px-6 py-2 rounded-lg font-medium transition-all duration-300",d===t.id?"bg-green-600 text-white shadow-lg shadow-green-200 dark:shadow-green-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[d==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Optimality Condition?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The optimality condition is the rule that tells us when to stop the Simplex Method. For maximization problems, the solution is optimal when all coefficients in the Z row are non-negative (≥ 0). For minimization problems, the solution is optimal when all coefficients in the Z row are non-positive (≤ 0). When this condition is met, no further improvement is possible."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Maximization: all Z coefficients ≥ 0"}),e.jsx("li",{children:"Minimization: all Z coefficients ≤ 0"}),e.jsx("li",{children:"Stops the algorithm"}),e.jsx("li",{children:"Confirms optimality"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Prevents unnecessary iterations"}),e.jsx("li",{children:"Confirms optimal solution"}),e.jsx("li",{children:"Proves no better solution exists"}),e.jsx("li",{children:"Mathematical guarantee"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Optimality Conditions Summary"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Maximization"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Condition:"})," All Z coefficients ≥ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Meaning:"})," No variable can improve Z"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Action:"})," Stop - optimal found"]})]}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Z row: [0, 2, 3, 0, 25] → Optimal ✓"})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Minimization"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-2",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Condition:"})," All Z coefficients ≤ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Meaning:"})," No variable can improve Z"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Action:"})," Stop - optimal found"]})]}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Z row: [0, -2, -3, 0, 25] → Optimal ✓"})]})]})]}),e.jsx(R,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Checking Optimality"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Check Z row after every iteration"}),e.jsx("li",{children:"Remember the direction (max vs min)"}),e.jsx("li",{children:"Zero coefficients are allowed"}),e.jsx("li",{children:"If negative remains, continue"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Confusing max and min conditions"}),e.jsx("li",{children:"Missing negative coefficients"}),e.jsx("li",{children:"Stopping too early"}),e.jsx("li",{children:"Not checking all coefficients"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Problem type identified (max/min)"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Z row coefficients checked"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All coefficients satisfy condition"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Optimal solution confirmed"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Solution values read correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Optimal Z value correct"})]})]})]})]}),d==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:Z.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Result"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>T(t.id),className:"px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300",children:v[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),v[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),d==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:E.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>N(g===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:g===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>k(b===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:b===t.id?"Hide Hint":"Show Hint"})]}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),g===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"💡 Tips for Checking Optimality"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Maximization:"})," All Z coefficients ≥ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Minimization:"})," All Z coefficients ≤ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Zero coefficients:"})," Allowed, may indicate multiple optima"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Negative coefficients:"})," Continue iterations"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(H,{title:"Optimality Condition FAQs",questions:J})}),e.jsx("div",{className:"mt-8",children:e.jsx(O,{content:ee,title:"Optimality Condition",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic9_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(B,{note:"The optimality condition is the 'stop sign' of the Simplex Method. I tell my students that checking optimality is like checking if you've reached the top of a hill - if you can still go up, you keep going. The condition is simple but powerful: for maximization, if any Z coefficient is negative, there's still room for improvement. I encourage students to always check optimality carefully - stopping too early or too late can both lead to incorrect results."})})]})})},le=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));export{ne as T,re as a,se as b,oe as c,le as d};
